var Scena=(()=>{var fa=Object.defineProperty;var of=Object.getOwnPropertyDescriptor;var af=Object.getOwnPropertyNames;var cf=Object.prototype.hasOwnProperty;var lf=(i,t)=>{for(var e in t)fa(i,e,{get:t[e],enumerable:!0})},hf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of af(t))!cf.call(i,s)&&s!==e&&fa(i,s,{get:()=>t[s],enumerable:!(n=of(t,s))||n.enumerable});return i};var uf=i=>hf(fa({},"__esModule",{value:!0}),i);var x_={};lf(x_,{crea:()=>__});var ol="170";var ff=0,Yl=1,df=2;var $o=1,Kh=2,Mi=3,ii=0,Un=1,Yn=2,Gi=0,Js=1,Zl=2,$l=3,Jl=4,pf=5,ls=100,mf=101,gf=102,_f=103,xf=104,vf=200,yf=201,Mf=202,Sf=203,Wa=204,Xa=205,bf=206,Ef=207,wf=208,Tf=209,Af=210,Rf=211,Cf=212,Pf=213,If=214,qa=0,Dr=1,Ya=2,tr=3,Za=4,$a=5,Ja=6,Ka=7,al=0,Lf=1,Df=2,ni=0,Uf=1,Nf=2,Ff=3,Of=4,Bf=5,zf=6,kf=7;var Qh=300,er=301,nr=302,Qa=303,ja=304,Jo=306,tc=1e3,fs=1001,ec=1002,Gn=1003,Vf=1004;var io=1005;var Vn=1006,da=1007;var ds=1008;var Ti=1009,jh=1010,tu=1011,Ur=1012,cl=1013,Ai=1014,pi=1015,ys=1016,ll=1017,hl=1018,ir=1020,eu=35902,nu=1021,iu=1022,Hn=1023,su=1024,ru=1025,Ks=1026,sr=1027,zr=1028,ul=1029,ou=1030,fl=1031;var dl=1033,Ao=33776,Ro=33777,Co=33778,Po=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,cc=37496,lc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,_c=37816,xc=37817,vc=37818,yc=37819,Mc=37820,Sc=37821,Io=36492,bc=36494,Ec=36495,au=36283,wc=36284,Tc=36285,Ac=36286;var Lo=2300,Rc=2301,pa=2302,Kl=2400,Ql=2401,jl=2402;var Hf=3200,Gf=3201;var cu=0,Wf=1,Hi="",yn="srgb",dr="srgb-linear",Ko="linear",Ge="srgb";var Ds=7680;var th=519,Xf=512,qf=513,Yf=514,lu=515,Zf=516,$f=517,Jf=518,Kf=519,eh=35044;var nh="300 es",Ei=2e3,Do=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ma=Math.PI/180,Cc=180/Math.PI;function kr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function Rn(i,t,e){return Math.max(t,Math.min(e,i))}function Qf(i,t){return(i%t+t)%t}function ga(i,t,e){return(1-e)*i+e*t}function br(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],d=n[2],_=n[5],y=n[8],A=s[0],g=s[3],u=s[6],U=s[1],C=s[4],S=s[7],W=s[2],F=s[5],G=s[8];return r[0]=o*A+a*U+c*W,r[3]=o*g+a*C+c*F,r[6]=o*u+a*S+c*G,r[1]=l*A+h*U+p*W,r[4]=l*g+h*C+p*F,r[7]=l*u+h*S+p*G,r[2]=d*A+_*U+y*W,r[5]=d*g+_*C+y*F,r[8]=d*u+_*S+y*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,d=a*c-h*r,_=l*r-o*c,y=e*p+n*d+s*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/y;return t[0]=p*A,t[1]=(s*l-h*n)*A,t[2]=(a*n-s*o)*A,t[3]=d*A,t[4]=(h*e-s*c)*A,t[5]=(s*r-a*e)*A,t[6]=_*A,t[7]=(n*c-l*e)*A,t[8]=(o*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_a=new Ee;function hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){let i=Uo("canvas");return i.style.display="block",i}var ih={};function Pr(i){i in ih||(ih[i]=!0,console.warn(i))}function td(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ed(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Fe={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ge&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ge&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?Ko:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sh=[.64,.33,.3,.6,.15,.06],rh=[.2126,.7152,.0722],oh=[.3127,.329],ah=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Fe.define({[dr]:{primaries:sh,whitePoint:oh,transfer:Ko,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:rh,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:sh,whitePoint:oh,transfer:Ge,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:rh,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}});var Us,Pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=Uo("canvas")),Us.width=t.width,Us.height=t.height;let n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},id=0,No=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sd=0,Wn=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fs,s=fs,r=Vn,o=ds,a=Hn,c=Ti,l=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=kr(),this.name="",this.source=new No(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tc:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tc:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Qh;Wn.DEFAULT_ANISOTROPY=1;var Je=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],p=c[8],d=c[1],_=c[5],y=c[9],A=c[2],g=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(p-A)<.01&&Math.abs(y-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+A)<.1&&Math.abs(y+g)<.1&&Math.abs(l+_+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(l+1)/2,S=(_+1)/2,W=(u+1)/2,F=(h+d)/4,G=(p+A)/4,J=(y+g)/4;return C>S&&C>W?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=F/n,r=G/n):S>W?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=F/s,r=J/s):W<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),n=G/r,s=J/r),this.set(n,s,r,e),this}let U=Math.sqrt((g-y)*(g-y)+(p-A)*(p-A)+(d-h)*(d-h));return Math.abs(U)<.001&&(U=1),this.x=(g-y)/U,this.y=(p-A)/U,this.z=(d-h)/U,this.w=Math.acos((l+_+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends Wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new No(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fo=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lc=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],d=r[o+0],_=r[o+1],y=r[o+2],A=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=d,t[e+1]=_,t[e+2]=y,t[e+3]=A;return}if(p!==A||c!==d||l!==_||h!==y){let g=1-a,u=c*d+l*_+h*y+p*A,U=u>=0?1:-1,C=1-u*u;if(C>Number.EPSILON){let W=Math.sqrt(C),F=Math.atan2(W,u*U);g=Math.sin(g*F)/W,a=Math.sin(a*F)/W}let S=a*U;if(c=c*g+d*S,l=l*g+_*S,h=h*g+y*S,p=p*g+A*S,g===1-a){let W=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=W,l*=W,h*=W,p*=W}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],d=r[o+1],_=r[o+2],y=r[o+3];return t[e]=a*y+h*p+c*_-l*d,t[e+1]=c*y+h*d+l*p-a*_,t[e+2]=l*y+h*_+a*d-c*p,t[e+3]=h*y-a*p-c*d-l*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),d=c(n/2),_=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=d*h*p+l*_*y,this._y=l*_*p-d*h*y,this._z=l*h*y+d*_*p,this._w=l*h*p-d*_*y;break;case"YXZ":this._x=d*h*p+l*_*y,this._y=l*_*p-d*h*y,this._z=l*h*y-d*_*p,this._w=l*h*p+d*_*y;break;case"ZXY":this._x=d*h*p-l*_*y,this._y=l*_*p+d*h*y,this._z=l*h*y+d*_*p,this._w=l*h*p-d*_*y;break;case"ZYX":this._x=d*h*p-l*_*y,this._y=l*_*p+d*h*y,this._z=l*h*y-d*_*p,this._w=l*h*p+d*_*y;break;case"YZX":this._x=d*h*p+l*_*y,this._y=l*_*p+d*h*y,this._z=l*h*y-d*_*p,this._w=l*h*p-d*_*y;break;case"XZY":this._x=d*h*p-l*_*y,this._y=l*_*p-d*h*y,this._z=l*h*y+d*_*p,this._w=l*h*p+d*_*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],d=n+a+p;if(d>0){let _=.5/Math.sqrt(d+1);this._w=.25/_,this._x=(h-c)*_,this._y=(r-l)*_,this._z=(o-s)*_}else if(n>a&&n>p){let _=2*Math.sqrt(1+n-a-p);this._w=(h-c)/_,this._x=.25*_,this._y=(s+o)/_,this._z=(r+l)/_}else if(a>p){let _=2*Math.sqrt(1+a-n-p);this._w=(r-l)/_,this._x=(s+o)/_,this._y=.25*_,this._z=(c+h)/_}else{let _=2*Math.sqrt(1+p-n-a);this._w=(o-s)/_,this._x=(r+l)/_,this._y=(c+h)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Rn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let _=1-e;return this._w=_*o+e*this._w,this._x=_*n+e*this._x,this._y=_*s+e*this._y,this._z=_*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),p=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*p+this._w*d,this._x=n*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lt=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return va.copy(this).projectOnVector(t),this.sub(va)}reflect(t){return this.sub(va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},va=new lt,lh=new Xi,Ri=class{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),ro.subVectors(this.max,Er),Ns.subVectors(t.a,Er),Fs.subVectors(t.b,Er),Os.subVectors(t.c,Er),Fi.subVectors(Fs,Ns),Oi.subVectors(Os,Fs),ns.subVectors(Ns,Os);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-ns.z,ns.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,ns.z,0,-ns.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-ns.y,ns.x,0];return!ya(e,Ns,Fs,Os,ro)||(e=[1,0,0,0,1,0,0,0,1],!ya(e,Ns,Fs,Os,ro))?!1:(oo.crossVectors(Fi,Oi),e=[oo.x,oo.y,oo.z],ya(e,Ns,Fs,Os,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gi=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],jn=new lt,so=new Ri,Ns=new lt,Fs=new lt,Os=new lt,Fi=new lt,Oi=new lt,ns=new lt,Er=new lt,ro=new lt,oo=new lt,is=new lt;function ya(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=t.dot(is),l=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var rd=new Ri,wr=new lt,Ma=new lt,ps=class{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(Ma)),this.expandByPoint(wr.copy(t.center).sub(Ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new lt,Sa=new lt,ao=new lt,Bi=new lt,ba=new lt,co=new lt,Ea=new lt,Dc=class{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sa.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ao),a=Bi.dot(this.direction),c=-Bi.dot(ao),l=Bi.lengthSq(),h=Math.abs(1-o*o),p,d,_,y;if(h>0)if(p=o*c-a,d=o*a-c,y=r*h,p>=0)if(d>=-y)if(d<=y){let A=1/h;p*=A,d*=A,_=p*(p+o*d+2*a)+d*(o*p+d+2*c)+l}else d=r,p=Math.max(0,-(o*d+a)),_=-p*p+d*(d+2*c)+l;else d=-r,p=Math.max(0,-(o*d+a)),_=-p*p+d*(d+2*c)+l;else d<=-y?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-c),r),_=-p*p+d*(d+2*c)+l):d<=y?(p=0,d=Math.min(Math.max(-r,-c),r),_=d*(d+2*c)+l):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-c),r),_=-p*p+d*(d+2*c)+l);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),_=-p*p+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Sa).addScaledVector(ao,d),_}intersectSphere(t,e){_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,c=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,c=(t.min.z-d.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){ba.subVectors(e,t),co.subVectors(n,t),Ea.crossVectors(ba,co);let o=this.direction.dot(Ea),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let c=a*this.direction.dot(co.crossVectors(Bi,co));if(c<0)return null;let l=a*this.direction.dot(ba.cross(Bi));if(l<0||c+l>o)return null;let h=-a*Bi.dot(Ea);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class i{constructor(t,e,n,s,r,o,a,c,l,h,p,d,_,y,A,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,d,_,y,A,g)}set(t,e,n,s,r,o,a,c,l,h,p,d,_,y,A,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=p,u[14]=d,u[3]=_,u[7]=y,u[11]=A,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*h,_=o*p,y=a*h,A=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=_+y*l,e[5]=d-A*l,e[9]=-a*c,e[2]=A-d*l,e[6]=y+_*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,_=c*p,y=l*h,A=l*p;e[0]=d+A*a,e[4]=y*a-_,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=_*a-y,e[6]=A+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,_=c*p,y=l*h,A=l*p;e[0]=d-A*a,e[4]=-o*p,e[8]=y+_*a,e[1]=_+y*a,e[5]=o*h,e[9]=A-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,_=o*p,y=a*h,A=a*p;e[0]=c*h,e[4]=y*l-_,e[8]=d*l+A,e[1]=c*p,e[5]=A*l+d,e[9]=_*l-y,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,_=o*l,y=a*c,A=a*l;e[0]=c*h,e[4]=A-d*p,e[8]=y*p+_,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=_*p+y,e[10]=d-A*p}else if(t.order==="XZY"){let d=o*c,_=o*l,y=a*c,A=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=d*p+A,e[5]=o*h,e[9]=_*p-y,e[2]=y*p-_,e[6]=a*h,e[10]=A*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(od,t,ad)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),zi.crossVectors(n,Bn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),zi.crossVectors(n,Bn)),zi.normalize(),lo.crossVectors(Bn,zi),s[0]=zi.x,s[4]=lo.x,s[8]=Bn.x,s[1]=zi.y,s[5]=lo.y,s[9]=Bn.y,s[2]=zi.z,s[6]=lo.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],d=n[9],_=n[13],y=n[2],A=n[6],g=n[10],u=n[14],U=n[3],C=n[7],S=n[11],W=n[15],F=s[0],G=s[4],J=s[8],E=s[12],x=s[1],Q=s[5],et=s[9],at=s[13],gt=s[2],St=s[6],xt=s[10],It=s[14],mt=s[3],Vt=s[7],Yt=s[11],ce=s[15];return r[0]=o*F+a*x+c*gt+l*mt,r[4]=o*G+a*Q+c*St+l*Vt,r[8]=o*J+a*et+c*xt+l*Yt,r[12]=o*E+a*at+c*It+l*ce,r[1]=h*F+p*x+d*gt+_*mt,r[5]=h*G+p*Q+d*St+_*Vt,r[9]=h*J+p*et+d*xt+_*Yt,r[13]=h*E+p*at+d*It+_*ce,r[2]=y*F+A*x+g*gt+u*mt,r[6]=y*G+A*Q+g*St+u*Vt,r[10]=y*J+A*et+g*xt+u*Yt,r[14]=y*E+A*at+g*It+u*ce,r[3]=U*F+C*x+S*gt+W*mt,r[7]=U*G+C*Q+S*St+W*Vt,r[11]=U*J+C*et+S*xt+W*Yt,r[15]=U*E+C*at+S*It+W*ce,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],d=t[10],_=t[14],y=t[3],A=t[7],g=t[11],u=t[15];return y*(+r*c*p-s*l*p-r*a*d+n*l*d+s*a*_-n*c*_)+A*(+e*c*_-e*l*d+r*o*d-s*o*_+s*l*h-r*c*h)+g*(+e*l*p-e*a*_-r*o*p+n*o*_+r*a*h-n*l*h)+u*(-s*a*h-e*c*p+e*a*d+s*o*p-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],d=t[10],_=t[11],y=t[12],A=t[13],g=t[14],u=t[15],U=p*g*l-A*d*l+A*c*_-a*g*_-p*c*u+a*d*u,C=y*d*l-h*g*l-y*c*_+o*g*_+h*c*u-o*d*u,S=h*A*l-y*p*l+y*a*_-o*A*_-h*a*u+o*p*u,W=y*p*c-h*A*c-y*a*d+o*A*d+h*a*g-o*p*g,F=e*U+n*C+s*S+r*W;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return t[0]=U*G,t[1]=(A*d*r-p*g*r-A*s*_+n*g*_+p*s*u-n*d*u)*G,t[2]=(a*g*r-A*c*r+A*s*l-n*g*l-a*s*u+n*c*u)*G,t[3]=(p*c*r-a*d*r-p*s*l+n*d*l+a*s*_-n*c*_)*G,t[4]=C*G,t[5]=(h*g*r-y*d*r+y*s*_-e*g*_-h*s*u+e*d*u)*G,t[6]=(y*c*r-o*g*r-y*s*l+e*g*l+o*s*u-e*c*u)*G,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*_+e*c*_)*G,t[8]=S*G,t[9]=(y*p*r-h*A*r-y*n*_+e*A*_+h*n*u-e*p*u)*G,t[10]=(o*A*r-y*a*r+y*n*l-e*A*l-o*n*u+e*a*u)*G,t[11]=(h*a*r-o*p*r-h*n*l+e*p*l+o*n*_-e*a*_)*G,t[12]=W*G,t[13]=(h*A*s-y*p*s+y*n*d-e*A*d-h*n*g+e*p*g)*G,t[14]=(y*a*s-o*A*s-y*n*c+e*A*c+o*n*g-e*a*g)*G,t[15]=(o*p*s-h*a*s+h*n*c-e*p*c-o*n*d+e*a*d)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,d=r*l,_=r*h,y=r*p,A=o*h,g=o*p,u=a*p,U=c*l,C=c*h,S=c*p,W=n.x,F=n.y,G=n.z;return s[0]=(1-(A+u))*W,s[1]=(_+S)*W,s[2]=(y-C)*W,s[3]=0,s[4]=(_-S)*F,s[5]=(1-(d+u))*F,s[6]=(g+U)*F,s[7]=0,s[8]=(y+C)*G,s[9]=(g-U)*G,s[10]=(1-(d+A))*G,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let l=1/r,h=1/o,p=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=p,ti.elements[9]*=p,ti.elements[10]*=p,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ei){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),_,y;if(a===Ei)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Do)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ei){let c=this.elements,l=1/(e-t),h=1/(n-s),p=1/(o-r),d=(e+t)*l,_=(n+s)*h,y,A;if(a===Ei)y=(o+r)*p,A=-2*p;else if(a===Do)y=r*p,A=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-_,c[2]=0,c[6]=0,c[10]=A,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new lt,ti=new Ke,od=new lt(0,0,0),ad=new lt(1,1,1),zi=new lt,lo=new lt,Bn=new lt,hh=new Ke,uh=new Xi,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],d=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(Rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,_),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,_),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-Rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cd=0,fh=new lt,zs=new Xi,xi=new Ke,ho=new lt,Tr=new lt,ld=new lt,hd=new Xi,dh=new lt(1,0,0),ph=new lt(0,1,0),mh=new lt(0,0,1),gh={type:"added"},ud={type:"removed"},ks={type:"childadded",child:null},wa={type:"childremoved",child:null},Cn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new lt,e=new mi,n=new Xi,s=new lt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ee}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(dh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Tr,ho,this.up):xi.lookAt(ho,Tr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(xi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),_=o(t.animations),y=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),_.length>0&&(n.animations=_),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Cn.DEFAULT_UP=new lt(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new lt,vi=new lt,Ta=new lt,yi=new lt,Vs=new lt,Hs=new lt,_h=new lt,Aa=new lt,Ra=new lt,Ca=new lt,Pa=new Je,Ia=new Je,La=new Je,hs=class i{constructor(t=new lt,e=new lt,n=new lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),vi.subVectors(n,e),Ta.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(vi),c=ei.dot(Ta),l=vi.dot(vi),h=vi.dot(Ta),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,_=(l*c-a*h)*d,y=(o*h-a*c)*d;return r.set(1-_-y,y,_)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pa.setScalar(0),Ia.setScalar(0),La.setScalar(0),Pa.fromBufferAttribute(t,e),Ia.fromBufferAttribute(t,n),La.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pa,r.x),o.addScaledVector(Ia,r.y),o.addScaledVector(La,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),vi.subVectors(t,e),ei.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),ei.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,n),Hs.subVectors(r,n),Aa.subVectors(t,n);let c=Vs.dot(Aa),l=Hs.dot(Aa);if(c<=0&&l<=0)return e.copy(n);Ra.subVectors(t,s);let h=Vs.dot(Ra),p=Hs.dot(Ra);if(h>=0&&p<=h)return e.copy(s);let d=c*p-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Vs,o);Ca.subVectors(t,r);let _=Vs.dot(Ca),y=Hs.dot(Ca);if(y>=0&&_<=y)return e.copy(r);let A=_*l-c*y;if(A<=0&&l>=0&&y<=0)return a=l/(l-y),e.copy(n).addScaledVector(Hs,a);let g=h*y-_*p;if(g<=0&&p-h>=0&&_-y>=0)return _h.subVectors(r,s),a=(p-h)/(p-h+(_-y)),e.copy(s).addScaledVector(_h,a);let u=1/(g+A+d);return o=A*u,a=d*u,e.copy(n).addScaledVector(Vs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},uo={h:0,s:0,l:0};function Da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ye=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Qf(t,1),e=Rn(e,0,1),n=Rn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Da(o,r,t+1/3),this.g=Da(o,r,t),this.b=Da(o,r,t-1/3)}return Fe.toWorkingColorSpace(this,s),this}setStyle(t,e=yn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return Fe.fromWorkingColorSpace(bn.copy(this),t),Math.round(Rn(bn.r*255,0,255))*65536+Math.round(Rn(bn.g*255,0,255))*256+Math.round(Rn(bn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.fromWorkingColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=yn){Fe.fromWorkingColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(uo);let n=ga(ki.h,uo.h,e),s=ga(ki.s,uo.s,e),r=ga(ki.l,uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new ye;ye.NAMES=uu;var fd=0,ms=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=kr(),this.name="",this.blending=Js,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rr=class extends ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bi=dd();function dd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(l&8388608);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function pd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Rn(i,-65504,65504),bi.floatView[0]=i;let t=bi.uint32View[0],e=t>>23&511;return bi.baseTable[e]+((t&8388607)>>bi.shiftTable[e])}function md(i){let t=i>>10;return bi.uint32View[0]=bi.mantissaTable[bi.offsetTable[t]+(i&1023)]+bi.exponentTable[t],bi.floatView[0]}var fu={toHalfFloat:pd,fromHalfFloat:md},an=new lt,fo=new Pe,Qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=br(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=br(e,this.array)),e}setX(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=br(e,this.array)),e}setY(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=br(e,this.array)),e}setW(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Dn(e,this.array),n=Dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Dn(e,this.array),n=Dn(n,this.array),s=Dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Dn(e,this.array),n=Dn(n,this.array),s=Dn(s,this.array),r=Dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eh&&(t.usage=this.usage),t}};var Bo=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zo=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var cn=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},gd=0,qn=new Ke,Ua=new Cn,Gs=new lt,zn=new Ri,Ar=new Ri,vn=new lt,En=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?zo:Bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return Ua.lookAt(t),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new cn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(zn.min,Ar.min),zn.expandByPoint(vn),vn.addVectors(zn.max,Ar.max),zn.expandByPoint(vn)):(zn.expandByPoint(Ar.min),zn.expandByPoint(Ar.max))}zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)vn.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(t,l),vn.add(Gs)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let J=0;J<n.count;J++)a[J]=new lt,c[J]=new lt;let l=new lt,h=new lt,p=new lt,d=new Pe,_=new Pe,y=new Pe,A=new lt,g=new lt;function u(J,E,x){l.fromBufferAttribute(n,J),h.fromBufferAttribute(n,E),p.fromBufferAttribute(n,x),d.fromBufferAttribute(r,J),_.fromBufferAttribute(r,E),y.fromBufferAttribute(r,x),h.sub(l),p.sub(l),_.sub(d),y.sub(d);let Q=1/(_.x*y.y-y.x*_.y);isFinite(Q)&&(A.copy(h).multiplyScalar(y.y).addScaledVector(p,-_.y).multiplyScalar(Q),g.copy(p).multiplyScalar(_.x).addScaledVector(h,-y.x).multiplyScalar(Q),a[J].add(A),a[E].add(A),a[x].add(A),c[J].add(g),c[E].add(g),c[x].add(g))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let J=0,E=U.length;J<E;++J){let x=U[J],Q=x.start,et=x.count;for(let at=Q,gt=Q+et;at<gt;at+=3)u(t.getX(at+0),t.getX(at+1),t.getX(at+2))}let C=new lt,S=new lt,W=new lt,F=new lt;function G(J){W.fromBufferAttribute(s,J),F.copy(W);let E=a[J];C.copy(E),C.sub(W.multiplyScalar(W.dot(E))).normalize(),S.crossVectors(F,E);let Q=S.dot(c[J])<0?-1:1;o.setXYZW(J,C.x,C.y,C.z,Q)}for(let J=0,E=U.length;J<E;++J){let x=U[J],Q=x.start,et=x.count;for(let at=Q,gt=Q+et;at<gt;at+=3)G(t.getX(at+0)),G(t.getX(at+1)),G(t.getX(at+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,_=n.count;d<_;d++)n.setXYZ(d,0,0,0);let s=new lt,r=new lt,o=new lt,a=new lt,c=new lt,l=new lt,h=new lt,p=new lt;if(t)for(let d=0,_=t.count;d<_;d+=3){let y=t.getX(d+0),A=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,A),o.fromBufferAttribute(e,g),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,_=e.count;d<_;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,p=a.normalized,d=new l.constructor(c.length*h),_=0,y=0;for(let A=0,g=c.length;A<g;A++){a.isInterleavedBufferAttribute?_=c[A]*a.data.stride+a.offset:_=c[A]*h;for(let u=0;u<h;u++)d[y++]=l[_++]}return new Qe(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let d=l[h],_=t(d,n);c.push(_)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,d=l.length;p<d;p++){let _=l[p];h.push(_.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],p=r[l];for(let d=0,_=p.length;d<_;d++)h.push(p[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xh=new Ke,ss=new Dc,po=new ps,vh=new lt,mo=new lt,go=new lt,_o=new lt,Na=new lt,xo=new lt,yh=new lt,vo=new lt,Mn=class extends Cn{constructor(t=new En,e=new rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(Na.fromBufferAttribute(p,t),o?xo.addScaledVector(Na,h):xo.addScaledVector(Na.sub(e),h))}e.add(xo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(po.containsPoint(ss.origin)===!1&&(ss.intersectSphere(po,vh)===null||ss.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(xh.copy(r).invert(),ss.copy(t.ray).applyMatrix4(xh),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,_=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,A=d.length;y<A;y++){let g=d[y],u=o[g.materialIndex],U=Math.max(g.start,_.start),C=Math.min(a.count,Math.min(g.start+g.count,_.start+_.count));for(let S=U,W=C;S<W;S+=3){let F=a.getX(S),G=a.getX(S+1),J=a.getX(S+2);s=yo(this,u,t,n,l,h,p,F,G,J),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,_.start),A=Math.min(a.count,_.start+_.count);for(let g=y,u=A;g<u;g+=3){let U=a.getX(g),C=a.getX(g+1),S=a.getX(g+2);s=yo(this,o,t,n,l,h,p,U,C,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,A=d.length;y<A;y++){let g=d[y],u=o[g.materialIndex],U=Math.max(g.start,_.start),C=Math.min(c.count,Math.min(g.start+g.count,_.start+_.count));for(let S=U,W=C;S<W;S+=3){let F=S,G=S+1,J=S+2;s=yo(this,u,t,n,l,h,p,F,G,J),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,_.start),A=Math.min(c.count,_.start+_.count);for(let g=y,u=A;g<u;g+=3){let U=g,C=g+1,S=g+2;s=yo(this,o,t,n,l,h,p,U,C,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function _d(i,t,e,n,s,r,o,a){let c;if(t.side===Un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ii,a),c===null)return null;vo.copy(a),vo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vo);return l<e.near||l>e.far?null:{distance:l,point:vo.clone(),object:i}}function yo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,mo),i.getVertexPosition(c,go),i.getVertexPosition(l,_o);let h=_d(i,t,e,n,mo,go,_o,yh);if(h){let p=new lt;hs.getBarycoord(yh,mo,go,_o,p),s&&(h.uv=hs.getInterpolatedAttribute(s,a,c,l,p,new Pe)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,c,l,p,new Pe)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,c,l,p,new lt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new lt,materialIndex:0};hs.getNormal(mo,go,_o,d.normal),h.face=d,h.barycoord=p}return h}var Nr=class i extends En{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],d=0,_=0;y("z","y","x",-1,-1,n,e,t,o,r,0),y("z","y","x",1,-1,n,e,-t,o,r,1),y("x","z","y",1,1,t,n,e,s,o,2),y("x","z","y",1,-1,t,n,-e,s,o,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new cn(l,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(p,2));function y(A,g,u,U,C,S,W,F,G,J,E){let x=S/G,Q=W/J,et=S/2,at=W/2,gt=F/2,St=G+1,xt=J+1,It=0,mt=0,Vt=new lt;for(let Yt=0;Yt<xt;Yt++){let ce=Yt*Q-at;for(let we=0;we<St;we++){let ze=we*x-et;Vt[A]=ze*U,Vt[g]=ce*C,Vt[u]=gt,l.push(Vt.x,Vt.y,Vt.z),Vt[A]=0,Vt[g]=0,Vt[u]=F>0?1:-1,h.push(Vt.x,Vt.y,Vt.z),p.push(we/G),p.push(1-Yt/J),It+=1}}for(let Yt=0;Yt<J;Yt++)for(let ce=0;ce<G;ce++){let we=d+ce+St*Yt,ze=d+ce+St*(Yt+1),_t=d+(ce+1)+St*(Yt+1),Lt=d+(ce+1)+St*Yt;c.push(we,ze,Lt),c.push(ze,_t,Lt),mt+=6}a.addGroup(_,mt,E),_+=mt,d+=It}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function xd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var vd={clone:or,merge:An},yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ko=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new lt,Mh=new Pe,Sh=new Pe,kn=class extends ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Mh,Sh),e.subVectors(Sh,Mh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ma*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,Uc=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new kn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let o=new kn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let a=new kn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let c=new kn(Ws,Xs,t,e);c.layers=this.layers,this.add(c);let l=new kn(Ws,Xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=A,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(p,d,_),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Vo=class extends Wn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nc=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nr(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Gi});r.uniforms.tEquirect.value=e;let o=new Mn(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=Vn),new Uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fa=new lt,Sd=new lt,bd=new Ee,Si=class{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fa.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bd.getNormalMatrix(t),s=this.coplanarPoint(Fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new ps,Mo=new lt,Fr=class{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],p=s[6],d=s[7],_=s[8],y=s[9],A=s[10],g=s[11],u=s[12],U=s[13],C=s[14],S=s[15];if(n[0].setComponents(c-r,d-l,g-_,S-u).normalize(),n[1].setComponents(c+r,d+l,g+_,S+u).normalize(),n[2].setComponents(c+o,d+h,g+y,S+U).normalize(),n[3].setComponents(c-o,d-h,g-y,S-U).normalize(),n[4].setComponents(c-a,d-p,g-A,S-C).normalize(),e===Ei)n[5].setComponents(c+a,d+p,g+A,S+C).normalize();else if(e===Do)n[5].setComponents(a,p,A,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ed(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,p=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let _;if(l instanceof Float32Array)_=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)_=i.SHORT;else if(l instanceof Uint32Array)_=i.UNSIGNED_INT;else if(l instanceof Int32Array)_=i.INT;else if(l instanceof Int8Array)_=i.BYTE;else if(l instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:_,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,h);else{p.sort((_,y)=>_.start-y.start);let d=0;for(let _=1;_<p.length;_++){let y=p[d],A=p[_];A.start<=y.start+y.count+1?y.count=Math.max(y.count,A.start+A.count-y.start):(++d,p[d]=A)}p.length=d+1;for(let _=0,y=p.length;_<y;_++){let A=p[_];i.bufferSubData(l,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var gs=class i extends En{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,d=e/c,_=[],y=[],A=[],g=[];for(let u=0;u<h;u++){let U=u*d-o;for(let C=0;C<l;C++){let S=C*p-r;y.push(S,-U,0),A.push(0,0,1),g.push(C/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let U=0;U<a;U++){let C=U+l*u,S=U+l*(u+1),W=U+1+l*(u+1),F=U+1+l*u;_.push(C,S,F),_.push(S,W,F)}this.setIndex(_),this.setAttribute("position",new cn(y,3)),this.setAttribute("normal",new cn(A,3)),this.setAttribute("uv",new cn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,zd=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,$d=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,bp=`struct PhysicalMaterial {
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
}`,Ep=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define NORMAL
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
}`,qm=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,Zm=`#define STANDARD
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
}`,$m=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,Km=`#define TOON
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
}`,Qm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 color;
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
}`,n0=`uniform float rotation;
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
}`,i0=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:wd,alphahash_pars_fragment:Td,alphamap_fragment:Ad,alphamap_pars_fragment:Rd,alphatest_fragment:Cd,alphatest_pars_fragment:Pd,aomap_fragment:Id,aomap_pars_fragment:Ld,batching_pars_vertex:Dd,batching_vertex:Ud,begin_vertex:Nd,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:zd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Gd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:qd,color_vertex:Yd,common:Zd,cube_uv_reflection_fragment:$d,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Kd,displacementmap_vertex:Qd,emissivemap_fragment:jd,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:op,envmap_physical_pars_fragment:_p,envmap_vertex:ap,fog_vertex:cp,fog_pars_vertex:lp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:fp,lightmap_pars_fragment:dp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:xp,lights_toon_pars_fragment:vp,lights_phong_fragment:yp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:bp,lights_fragment_begin:Ep,lights_fragment_maps:wp,lights_fragment_end:Tp,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:Pp,map_fragment:Ip,map_pars_fragment:Lp,map_particle_fragment:Dp,map_particle_pars_fragment:Up,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Fp,morphinstance_vertex:Op,morphcolor_vertex:Bp,morphnormal_vertex:zp,morphtarget_pars_vertex:kp,morphtarget_vertex:Vp,normal_fragment_begin:Hp,normal_fragment_maps:Gp,normal_pars_fragment:Wp,normal_pars_vertex:Xp,normal_vertex:qp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:Kp,opaque_fragment:Qp,packing:jp,premultiplied_alpha_fragment:tm,project_vertex:em,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:om,shadowmap_pars_vertex:am,shadowmap_vertex:cm,shadowmask_pars_fragment:lm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:fm,skinnormal_vertex:dm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:_m,transmission_fragment:xm,transmission_pars_fragment:vm,uv_pars_fragment:ym,uv_pars_vertex:Mm,uv_vertex:Sm,worldpos_vertex:bm,background_vert:Em,background_frag:wm,backgroundCube_vert:Tm,backgroundCube_frag:Am,cube_vert:Rm,cube_frag:Cm,depth_vert:Pm,depth_frag:Im,distanceRGBA_vert:Lm,distanceRGBA_frag:Dm,equirect_vert:Um,equirect_frag:Nm,linedashed_vert:Fm,linedashed_frag:Om,meshbasic_vert:Bm,meshbasic_frag:zm,meshlambert_vert:km,meshlambert_frag:Vm,meshmatcap_vert:Hm,meshmatcap_frag:Gm,meshnormal_vert:Wm,meshnormal_frag:Xm,meshphong_vert:qm,meshphong_frag:Ym,meshphysical_vert:Zm,meshphysical_frag:$m,meshtoon_vert:Jm,meshtoon_frag:Km,points_vert:Qm,points_frag:jm,shadow_vert:t0,shadow_frag:e0,sprite_vert:n0,sprite_frag:i0},kt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},di={basic:{uniforms:An([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:An([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:An([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:An([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:An([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:An([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:An([kt.points,kt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:An([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:An([kt.common,kt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:An([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:An([kt.sprite,kt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:An([kt.common,kt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:An([kt.lights,kt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};di.physical={uniforms:An([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var So={r:0,b:0,g:0},os=new mi,s0=new Ke;function r0(i,t,e,n,s,r,o){let a=new ye(0),c=r===!0?0:1,l,h,p=null,d=0,_=null;function y(U){let C=U.isScene===!0?U.background:null;return C&&C.isTexture&&(C=(U.backgroundBlurriness>0?e:t).get(C)),C}function A(U){let C=!1,S=y(U);S===null?u(a,c):S&&S.isColor&&(u(S,1),C=!0);let W=i.xr.getEnvironmentBlendMode();W==="additive"?n.buffers.color.setClear(0,0,0,1,o):W==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(U,C){let S=y(C);S&&(S.isCubeTexture||S.mapping===Jo)?(h===void 0&&(h=new Mn(new Nr(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:or(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(W,F,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),os.copy(C.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(os)),h.material.toneMapped=Fe.getTransfer(S.colorSpace)!==Ge,(p!==S||d!==S.version||_!==i.toneMapping)&&(h.material.needsUpdate=!0,p=S,d=S.version,_=i.toneMapping),h.layers.enableAll(),U.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Mn(new gs(2,2),new Pn({name:"BackgroundMaterial",uniforms:or(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(S.colorSpace)!==Ge,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||d!==S.version||_!==i.toneMapping)&&(l.material.needsUpdate=!0,p=S,d=S.version,_=i.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null))}function u(U,C){U.getRGB(So,du(i)),n.buffers.color.setClear(So.r,So.g,So.b,C,o)}return{getClearColor:function(){return a},setClearColor:function(U,C=1){a.set(U),c=C,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(U){c=U,u(a,c)},render:A,addToRenderList:g}}function o0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(x,Q,et,at,gt){let St=!1,xt=p(at,et,Q);r!==xt&&(r=xt,l(r.object)),St=_(x,at,et,gt),St&&y(x,at,et,gt),gt!==null&&t.update(gt,i.ELEMENT_ARRAY_BUFFER),(St||o)&&(o=!1,S(x,Q,et,at),gt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(gt).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function p(x,Q,et){let at=et.wireframe===!0,gt=n[x.id];gt===void 0&&(gt={},n[x.id]=gt);let St=gt[Q.id];St===void 0&&(St={},gt[Q.id]=St);let xt=St[at];return xt===void 0&&(xt=d(c()),St[at]=xt),xt}function d(x){let Q=[],et=[],at=[];for(let gt=0;gt<e;gt++)Q[gt]=0,et[gt]=0,at[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:et,attributeDivisors:at,object:x,attributes:{},index:null}}function _(x,Q,et,at){let gt=r.attributes,St=Q.attributes,xt=0,It=et.getAttributes();for(let mt in It)if(It[mt].location>=0){let Yt=gt[mt],ce=St[mt];if(ce===void 0&&(mt==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),mt==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor)),Yt===void 0||Yt.attribute!==ce||ce&&Yt.data!==ce.data)return!0;xt++}return r.attributesNum!==xt||r.index!==at}function y(x,Q,et,at){let gt={},St=Q.attributes,xt=0,It=et.getAttributes();for(let mt in It)if(It[mt].location>=0){let Yt=St[mt];Yt===void 0&&(mt==="instanceMatrix"&&x.instanceMatrix&&(Yt=x.instanceMatrix),mt==="instanceColor"&&x.instanceColor&&(Yt=x.instanceColor));let ce={};ce.attribute=Yt,Yt&&Yt.data&&(ce.data=Yt.data),gt[mt]=ce,xt++}r.attributes=gt,r.attributesNum=xt,r.index=at}function A(){let x=r.newAttributes;for(let Q=0,et=x.length;Q<et;Q++)x[Q]=0}function g(x){u(x,0)}function u(x,Q){let et=r.newAttributes,at=r.enabledAttributes,gt=r.attributeDivisors;et[x]=1,at[x]===0&&(i.enableVertexAttribArray(x),at[x]=1),gt[x]!==Q&&(i.vertexAttribDivisor(x,Q),gt[x]=Q)}function U(){let x=r.newAttributes,Q=r.enabledAttributes;for(let et=0,at=Q.length;et<at;et++)Q[et]!==x[et]&&(i.disableVertexAttribArray(et),Q[et]=0)}function C(x,Q,et,at,gt,St,xt){xt===!0?i.vertexAttribIPointer(x,Q,et,gt,St):i.vertexAttribPointer(x,Q,et,at,gt,St)}function S(x,Q,et,at){A();let gt=at.attributes,St=et.getAttributes(),xt=Q.defaultAttributeValues;for(let It in St){let mt=St[It];if(mt.location>=0){let Vt=gt[It];if(Vt===void 0&&(It==="instanceMatrix"&&x.instanceMatrix&&(Vt=x.instanceMatrix),It==="instanceColor"&&x.instanceColor&&(Vt=x.instanceColor)),Vt!==void 0){let Yt=Vt.normalized,ce=Vt.itemSize,we=t.get(Vt);if(we===void 0)continue;let ze=we.buffer,_t=we.type,Lt=we.bytesPerElement,ne=_t===i.INT||_t===i.UNSIGNED_INT||Vt.gpuType===cl;if(Vt.isInterleavedBufferAttribute){let Ht=Vt.data,ie=Ht.stride,de=Vt.offset;if(Ht.isInstancedInterleavedBuffer){for(let se=0;se<mt.locationSize;se++)u(mt.location+se,Ht.meshPerAttribute);x.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let se=0;se<mt.locationSize;se++)g(mt.location+se);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let se=0;se<mt.locationSize;se++)C(mt.location+se,ce/mt.locationSize,_t,Yt,ie*Lt,(de+ce/mt.locationSize*se)*Lt,ne)}else{if(Vt.isInstancedBufferAttribute){for(let Ht=0;Ht<mt.locationSize;Ht++)u(mt.location+Ht,Vt.meshPerAttribute);x.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=Vt.meshPerAttribute*Vt.count)}else for(let Ht=0;Ht<mt.locationSize;Ht++)g(mt.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let Ht=0;Ht<mt.locationSize;Ht++)C(mt.location+Ht,ce/mt.locationSize,_t,Yt,ce*Lt,ce/mt.locationSize*Ht*Lt,ne)}}else if(xt!==void 0){let Yt=xt[It];if(Yt!==void 0)switch(Yt.length){case 2:i.vertexAttrib2fv(mt.location,Yt);break;case 3:i.vertexAttrib3fv(mt.location,Yt);break;case 4:i.vertexAttrib4fv(mt.location,Yt);break;default:i.vertexAttrib1fv(mt.location,Yt)}}}}U()}function W(){J();for(let x in n){let Q=n[x];for(let et in Q){let at=Q[et];for(let gt in at)h(at[gt].object),delete at[gt];delete Q[et]}delete n[x]}}function F(x){if(n[x.id]===void 0)return;let Q=n[x.id];for(let et in Q){let at=Q[et];for(let gt in at)h(at[gt].object),delete at[gt];delete Q[et]}delete n[x.id]}function G(x){for(let Q in n){let et=n[Q];if(et[x.id]===void 0)continue;let at=et[x.id];for(let gt in at)h(at[gt].object),delete at[gt];delete et[x.id]}}function J(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:J,resetDefaultState:E,dispose:W,releaseStatesOfGeometry:F,releaseStatesOfProgram:G,initAttributes:A,enableAttribute:g,disableUnusedAttributes:U}}function a0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,p){p!==0&&(i.drawArraysInstanced(n,l,h,p),e.update(h,n,p))}function a(l,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,p);let _=0;for(let y=0;y<p;y++)_+=h[y];e.update(_,n,1)}function c(l,h,p,d){if(p===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let y=0;y<l.length;y++)o(l[y],h[y],d[y]);else{_.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,p);let y=0;for(let A=0;A<p;A++)y+=h[A]*d[A];e.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function c0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let G=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(G){return!(G!==Hn&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(G){let J=G===ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(G!==Ti&&n.convert(G)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==pi&&!J)}function c(G){if(G==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),U=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),W=y>0,F=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reverseDepthBuffer:d,maxTextures:_,maxVertexTextures:y,maxTextureSize:A,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:U,maxVaryings:C,maxFragmentUniforms:S,vertexTextures:W,maxSamples:F}}function l0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Si,a=new Ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let _=p.length!==0||d||n!==0||s;return s=d,n=p.length,_},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,_){let y=p.clippingPlanes,A=p.clipIntersection,g=p.clipShadows,u=i.get(p);if(!s||y===null||y.length===0||r&&!g)r?h(null):l();else{let U=r?0:n,C=U*4,S=u.clippingState||null;c.value=S,S=h(y,d,C,_);for(let W=0;W!==C;++W)S[W]=e[W];u.clippingState=S,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=U}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,d,_,y){let A=p!==null?p.length:0,g=null;if(A!==0){if(g=c.value,y!==!0||g===null){let u=_+A*4,U=d.matrixWorldInverse;a.getNormalMatrix(U),(g===null||g.length<u)&&(g=new Float32Array(u));for(let C=0,S=_;C!==A;++C,S+=4)o.copy(p[C]).applyMatrix4(U,a),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}function h0(i){let t=new WeakMap;function e(o,a){return a===Qa?o.mapping=er:a===ja&&(o.mapping=nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qa||a===ja)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Nc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ar=class extends ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zs=4,bh=[.125,.215,.35,.446,.526,.582],us=20,Oa=new ar,Eh=new ye,Ba=null,za=0,ka=0,Va=!1,cs=(1+Math.sqrt(5))/2,qs=1/cs,wh=[new lt(-cs,qs,0),new lt(cs,qs,0),new lt(-qs,0,cs),new lt(qs,0,cs),new lt(0,cs,-qs),new lt(0,cs,qs),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)],Ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,za,ka),this._renderer.xr.enabled=Va,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:ys,format:Hn,colorSpace:dr,depthBuffer:!1},s=Th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u0(r)),this._blurMaterial=f0(r,t,e)}return s}_compileMaterial(t){let e=new Mn(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,s){let a=new kn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(Eh),h.toneMapping=ni,h.autoClear=!1;let _=new rr({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),y=new Mn(new Nr,_),A=!1,g=t.background;g?g.isColor&&(_.color.copy(g),t.background=null,A=!0):(_.color.copy(Eh),A=!0);for(let u=0;u<6;u++){let U=u%3;U===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):U===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let C=this._cubeSize;bo(s,U*C,u>2?C:0,C,C),h.setRenderTarget(s),A&&h.render(y,a),h.render(t,a)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=d,h.autoClear=p,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;bo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Oa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wh[(s-r-1)%wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new Mn(this._lodPlanes[s],l),d=l.uniforms,_=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*us-1),A=r/y,g=isFinite(r)?1+Math.floor(h*A):us;g>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${us}`);let u=[],U=0;for(let G=0;G<us;++G){let J=G/A,E=Math.exp(-J*J/2);u.push(E),G===0?U+=E:G<g&&(U+=2*E)}for(let G=0;G<u.length;G++)u[G]=u[G]/U;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:C}=this;d.dTheta.value=y,d.mipInt.value=C-n;let S=this._sizeLods[s],W=3*S*(s>C-Zs?s-C+Zs:0),F=4*(this._cubeSize-S);bo(e,W,F,3*S,2*S),c.setRenderTarget(e),c.render(p,Oa)}};function u0(i){let t=[],e=[],n=[],s=i,r=i-Zs+1+bh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Zs?c=bh[o-i+Zs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,p=1+l,d=[h,h,p,h,p,p,h,h,p,p,h,p],_=6,y=6,A=3,g=2,u=1,U=new Float32Array(A*y*_),C=new Float32Array(g*y*_),S=new Float32Array(u*y*_);for(let F=0;F<_;F++){let G=F%3*2/3-1,J=F>2?0:-1,E=[G,J,0,G+2/3,J,0,G+2/3,J+1,0,G,J,0,G+2/3,J+1,0,G,J+1,0];U.set(E,A*y*F),C.set(d,g*y*F);let x=[F,F,F,F,F,F];S.set(x,u*y*F)}let W=new En;W.setAttribute("position",new Qe(U,A)),W.setAttribute("uv",new Qe(C,g)),W.setAttribute("faceIndex",new Qe(S,u)),t.push(W),s>Zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Th(i,t,e){let n=new si(i,t,e);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function f0(i,t,e){let n=new Float32Array(us),s=new lt(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Ah(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Rh(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function pl(){return`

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
	`}function d0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qa||c===ja,h=c===er||c===nr;if(l||h){let p=t.get(a),d=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ho(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let _=a.image;return l&&_&&_.height>0||h&&_&&s(_)?(e===null&&(e=new Ho(i)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function p0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m0(i,t,e,n){let s={},r=new WeakMap;function o(p){let d=p.target;d.index!==null&&t.remove(d.index);for(let y in d.attributes)t.remove(d.attributes[y]);for(let y in d.morphAttributes){let A=d.morphAttributes[y];for(let g=0,u=A.length;g<u;g++)t.remove(A[g])}d.removeEventListener("dispose",o),delete s[d.id];let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(p,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(p){let d=p.attributes;for(let y in d)t.update(d[y],i.ARRAY_BUFFER);let _=p.morphAttributes;for(let y in _){let A=_[y];for(let g=0,u=A.length;g<u;g++)t.update(A[g],i.ARRAY_BUFFER)}}function l(p){let d=[],_=p.index,y=p.attributes.position,A=0;if(_!==null){let U=_.array;A=_.version;for(let C=0,S=U.length;C<S;C+=3){let W=U[C+0],F=U[C+1],G=U[C+2];d.push(W,F,F,G,G,W)}}else if(y!==void 0){let U=y.array;A=y.version;for(let C=0,S=U.length/3-1;C<S;C+=3){let W=C+0,F=C+1,G=C+2;d.push(W,F,F,G,G,W)}}else return;let g=new(hu(d)?zo:Bo)(d,1);g.version=A;let u=r.get(p);u&&t.remove(u),r.set(p,g)}function h(p){let d=r.get(p);if(d){let _=p.index;_!==null&&d.version<_.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:h}}function g0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,_){i.drawElements(n,_,r,d*o),e.update(_,n,1)}function l(d,_,y){y!==0&&(i.drawElementsInstanced(n,_,r,d*o,y),e.update(_,n,y))}function h(d,_,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,r,d,0,y);let g=0;for(let u=0;u<y;u++)g+=_[u];e.update(g,n,1)}function p(d,_,y,A){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<d.length;u++)l(d[u]/o,_[u],A[u]);else{g.multiDrawElementsInstancedWEBGL(n,_,0,r,d,0,A,0,y);let u=0;for(let U=0;U<y;U++)u+=_[U]*A[U];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function _0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x0(i,t,e){let n=new WeakMap,s=new Je;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let E=function(){G.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let _=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],U=a.morphAttributes.color||[],C=0;_===!0&&(C=1),y===!0&&(C=2),A===!0&&(C=3);let S=a.attributes.position.count*C,W=1;S>t.maxTextureSize&&(W=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let F=new Float32Array(S*W*4*p),G=new Fo(F,S,W,p);G.type=pi,G.needsUpdate=!0;let J=C*4;for(let x=0;x<p;x++){let Q=g[x],et=u[x],at=U[x],gt=S*W*4*x;for(let St=0;St<Q.count;St++){let xt=St*J;_===!0&&(s.fromBufferAttribute(Q,St),F[gt+xt+0]=s.x,F[gt+xt+1]=s.y,F[gt+xt+2]=s.z,F[gt+xt+3]=0),y===!0&&(s.fromBufferAttribute(et,St),F[gt+xt+4]=s.x,F[gt+xt+5]=s.y,F[gt+xt+6]=s.z,F[gt+xt+7]=0),A===!0&&(s.fromBufferAttribute(at,St),F[gt+xt+8]=s.x,F[gt+xt+9]=s.y,F[gt+xt+10]=s.z,F[gt+xt+11]=at.itemSize===4?s.w:1)}}d={count:p,texture:G,size:new Pe(S,W)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let A=0;A<l.length;A++)_+=l[A];let y=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function v0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,p=t.get(c,h);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return p}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var cr=class extends Wn{constructor(t,e,n,s,r,o,a,c,l,h=Ks){if(h!==Ks&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ks&&(n=Ai),n===void 0&&h===sr&&(n=ir),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Gn,this.minFilter=c!==void 0?c:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mu=new Wn,Ch=new cr(1,1),gu=new Fo,_u=new Lc,xu=new Vo,Ph=[],Ih=[],Lh=new Float32Array(16),Dh=new Float32Array(9),Uh=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ph[s];if(r===void 0&&(r=new Float32Array(s),Ph[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qo(i,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function E0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Uh.set(n),i.uniformMatrix2fv(this.addr,!1,Uh),dn(e,n)}}function w0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),dn(e,n)}}function T0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),dn(e,n)}}function A0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function I0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function N0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ch.compareFunction=lu,r=Ch):r=mu,e.setTexture2D(t||r,s)}function F0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_u,s)}function O0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xu,s)}function B0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gu,s)}function z0(i){switch(i){case 5126:return y0;case 35664:return M0;case 35665:return S0;case 35666:return b0;case 35674:return E0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}function k0(i,t){i.uniform1fv(this.addr,t)}function V0(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function H0(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function G0(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function W0(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X0(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q0(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y0(i,t){i.uniform1iv(this.addr,t)}function Z0(i,t){i.uniform2iv(this.addr,t)}function $0(i,t){i.uniform3iv(this.addr,t)}function J0(i,t){i.uniform4iv(this.addr,t)}function K0(i,t){i.uniform1uiv(this.addr,t)}function Q0(i,t){i.uniform2uiv(this.addr,t)}function j0(i,t){i.uniform3uiv(this.addr,t)}function tg(i,t){i.uniform4uiv(this.addr,t)}function eg(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mu,r[o])}function ng(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_u,r[o])}function ig(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xu,r[o])}function sg(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gu,r[o])}function rg(i){switch(i){case 5126:return k0;case 35664:return V0;case 35665:return H0;case 35666:return G0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return $0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return Q0;case 36295:return j0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}var Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z0(e.type)}},Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}},Bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ha=/(\w+)(\])?(\[|\.)?/g;function Nh(i,t){i.seq.push(t),i.map[t.id]=t}function og(i,t,e){let n=i.name,s=n.length;for(Ha.lastIndex=0;;){let r=Ha.exec(n),o=Ha.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nh(e,l===void 0?new Fc(a,i,t):new Oc(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Bc(a),Nh(e,p)),e=p}}}var js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);og(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ag=37297,cg=0;function lg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Oh=new Ee;function hg(i){Fe._getMatrix(Oh,Fe.workingColorSpace,i);let t=`mat3( ${Oh.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Ko:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+lg(i.getShaderSource(t),o)}else return s}function ug(i,t){let e=hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fg(i,t){let e;switch(t){case Uf:e="Linear";break;case Nf:e="Reinhard";break;case Ff:e="Cineon";break;case Of:e="ACESFilmic";break;case zf:e="AgX";break;case kf:e="Neutral";break;case Bf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eo=new lt;function dg(){Fe.getLuminanceCoefficients(Eo);let i=Eo.x.toFixed(4),t=Eo.y.toFixed(4),e=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function mg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ir(i){return i!==""}function zh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(_g,vg)}var xg=new Map;function vg(i,t){let e=Ae[t];if(e===void 0){let n=xg.get(t);if(n!==void 0)e=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zc(e)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(yg,Mg)}function Mg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Sg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$o?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Eg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case nr:t="ENVMAP_MODE_REFRACTION";break}return t}function wg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case al:t="ENVMAP_BLENDING_MULTIPLY";break;case Lf:t="ENVMAP_BLENDING_MIX";break;case Df:t="ENVMAP_BLENDING_ADD";break}return t}function Tg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ag(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Sg(e),l=bg(e),h=Eg(e),p=wg(e),d=Tg(e),_=pg(e),y=mg(r),A=s.createProgram(),g,u,U=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ir).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ir).join(`
`),u.length>0&&(u+=`
`)):(g=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),u=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Ae.tonemapping_pars_fragment:"",e.toneMapping!==ni?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),o=zc(o),o=zh(o,e),o=kh(o,e),a=zc(a),a=zh(a,e),a=kh(a,e),o=Vh(o),a=Vh(a),e.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,g=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let C=U+g+o,S=U+u+a,W=Fh(s,s.VERTEX_SHADER,C),F=Fh(s,s.FRAGMENT_SHADER,S);s.attachShader(A,W),s.attachShader(A,F),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function G(Q){if(i.debug.checkShaderErrors){let et=s.getProgramInfoLog(A).trim(),at=s.getShaderInfoLog(W).trim(),gt=s.getShaderInfoLog(F).trim(),St=!0,xt=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(St=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,W,F);else{let It=Bh(s,W,"vertex"),mt=Bh(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+Q.name+`
Material Type: `+Q.type+`

Program Info Log: `+et+`
`+It+`
`+mt)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(at===""||gt==="")&&(xt=!1);xt&&(Q.diagnostics={runnable:St,programLog:et,vertexShader:{log:at,prefix:g},fragmentShader:{log:gt,prefix:u}})}s.deleteShader(W),s.deleteShader(F),J=new js(s,A),E=gg(s,A)}let J;this.getUniforms=function(){return J===void 0&&G(this),J};let E;this.getAttributes=function(){return E===void 0&&G(this),E};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(A,ag)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=W,this.fragmentShader=F,this}var Rg=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vc(t),e.set(t,n)),n}},Vc=class{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}};function Cg(i,t,e,n,s,r,o){let a=new Oo,c=new kc,l=new Set,h=[],p=s.logarithmicDepthBuffer,d=s.vertexTextures,_=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,x,Q,et,at){let gt=et.fog,St=at.geometry,xt=E.isMeshStandardMaterial?et.environment:null,It=(E.isMeshStandardMaterial?e:t).get(E.envMap||xt),mt=It&&It.mapping===Jo?It.image.height:null,Vt=y[E.type];E.precision!==null&&(_=s.getMaxPrecision(E.precision),_!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",_,"instead."));let Yt=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,ce=Yt!==void 0?Yt.length:0,we=0;St.morphAttributes.position!==void 0&&(we=1),St.morphAttributes.normal!==void 0&&(we=2),St.morphAttributes.color!==void 0&&(we=3);let ze,_t,Lt,ne;if(Vt){let Ne=di[Vt];ze=Ne.vertexShader,_t=Ne.fragmentShader}else ze=E.vertexShader,_t=E.fragmentShader,c.update(E),Lt=c.getVertexShaderID(E),ne=c.getFragmentShaderID(E);let Ht=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),de=at.isInstancedMesh===!0,se=at.isBatchedMesh===!0,Ce=!!E.map,Qt=!!E.matcap,He=!!It,rt=!!E.aoMap,nn=!!E.lightMap,Re=!!E.bumpMap,Jt=!!E.normalMap,ae=!!E.displacementMap,Bt=!!E.emissiveMap,he=!!E.metalnessMap,z=!!E.roughnessMap,M=E.anisotropy>0,st=E.clearcoat>0,vt=E.dispersion>0,wt=E.iridescence>0,yt=E.sheen>0,re=E.transmission>0,Gt=M&&!!E.anisotropyMap,qt=st&&!!E.clearcoatMap,Te=st&&!!E.clearcoatNormalMap,Ct=st&&!!E.clearcoatRoughnessMap,$t=wt&&!!E.iridescenceMap,ee=wt&&!!E.iridescenceThicknessMap,le=yt&&!!E.sheenColorMap,Zt=yt&&!!E.sheenRoughnessMap,pe=!!E.specularMap,be=!!E.specularColorMap,ke=!!E.specularIntensityMap,it=re&&!!E.transmissionMap,Ut=re&&!!E.thicknessMap,pt=!!E.gradientMap,Et=!!E.alphaMap,Ot=E.alphaTest>0,Wt=!!E.alphaHash,ve=!!E.extensions,Xe=ni;E.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let hn={shaderID:Vt,shaderType:E.type,shaderName:E.name,vertexShader:ze,fragmentShader:_t,defines:E.defines,customVertexShaderID:Lt,customFragmentShaderID:ne,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:_,batching:se,batchingColor:se&&at._colorsTexture!==null,instancing:de,instancingColor:de&&at.instanceColor!==null,instancingMorph:de&&at.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:dr,alphaToCoverage:!!E.alphaToCoverage,map:Ce,matcap:Qt,envMap:He,envMapMode:He&&It.mapping,envMapCubeUVHeight:mt,aoMap:rt,lightMap:nn,bumpMap:Re,normalMap:Jt,displacementMap:d&&ae,emissiveMap:Bt,normalMapObjectSpace:Jt&&E.normalMapType===Wf,normalMapTangentSpace:Jt&&E.normalMapType===cu,metalnessMap:he,roughnessMap:z,anisotropy:M,anisotropyMap:Gt,clearcoat:st,clearcoatMap:qt,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ct,dispersion:vt,iridescence:wt,iridescenceMap:$t,iridescenceThicknessMap:ee,sheen:yt,sheenColorMap:le,sheenRoughnessMap:Zt,specularMap:pe,specularColorMap:be,specularIntensityMap:ke,transmission:re,transmissionMap:it,thicknessMap:Ut,gradientMap:pt,opaque:E.transparent===!1&&E.blending===Js&&E.alphaToCoverage===!1,alphaMap:Et,alphaTest:Ot,alphaHash:Wt,combine:E.combine,mapUv:Ce&&A(E.map.channel),aoMapUv:rt&&A(E.aoMap.channel),lightMapUv:nn&&A(E.lightMap.channel),bumpMapUv:Re&&A(E.bumpMap.channel),normalMapUv:Jt&&A(E.normalMap.channel),displacementMapUv:ae&&A(E.displacementMap.channel),emissiveMapUv:Bt&&A(E.emissiveMap.channel),metalnessMapUv:he&&A(E.metalnessMap.channel),roughnessMapUv:z&&A(E.roughnessMap.channel),anisotropyMapUv:Gt&&A(E.anisotropyMap.channel),clearcoatMapUv:qt&&A(E.clearcoatMap.channel),clearcoatNormalMapUv:Te&&A(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&A(E.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&A(E.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&A(E.iridescenceThicknessMap.channel),sheenColorMapUv:le&&A(E.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&A(E.sheenRoughnessMap.channel),specularMapUv:pe&&A(E.specularMap.channel),specularColorMapUv:be&&A(E.specularColorMap.channel),specularIntensityMapUv:ke&&A(E.specularIntensityMap.channel),transmissionMapUv:it&&A(E.transmissionMap.channel),thicknessMapUv:Ut&&A(E.thicknessMap.channel),alphaMapUv:Et&&A(E.alphaMap.channel),vertexTangents:!!St.attributes.tangent&&(Jt||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,pointsUvs:at.isPoints===!0&&!!St.attributes.uv&&(Ce||Et),fog:!!gt,useFog:E.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:ie,skinning:at.isSkinnedMesh===!0,morphTargets:St.morphAttributes.position!==void 0,morphNormals:St.morphAttributes.normal!==void 0,morphColors:St.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:we,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Ce&&E.map.isVideoTexture===!0&&Fe.getTransfer(E.map.colorSpace)===Ge,decodeVideoTextureEmissive:Bt&&E.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(E.emissiveMap.colorSpace)===Ge,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Yn,flipSided:E.side===Un,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ve&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&E.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return hn.vertexUv1s=l.has(1),hn.vertexUv2s=l.has(2),hn.vertexUv3s=l.has(3),l.clear(),hn}function u(E){let x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(let Q in E.defines)x.push(Q),x.push(E.defines[Q]);return E.isRawShaderMaterial===!1&&(U(x,E),C(x,E),x.push(i.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function U(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function C(E,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),E.push(a.mask)}function S(E){let x=y[E.type],Q;if(x){let et=di[x];Q=vd.clone(et.uniforms)}else Q=E.uniforms;return Q}function W(E,x){let Q;for(let et=0,at=h.length;et<at;et++){let gt=h[et];if(gt.cacheKey===x){Q=gt,++Q.usedTimes;break}}return Q===void 0&&(Q=new Ag(i,x,E,r),h.push(Q)),Q}function F(E){if(--E.usedTimes===0){let x=h.indexOf(E);h[x]=h[h.length-1],h.pop(),E.destroy()}}function G(E){c.remove(E)}function J(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:S,acquireProgram:W,releaseProgram:F,releaseShaderCache:G,programs:h,dispose:J}}function Pg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ig(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,d,_,y,A,g){let u=i[t];return u===void 0?(u={id:p.id,object:p,geometry:d,material:_,groupOrder:y,renderOrder:p.renderOrder,z:A,group:g},i[t]=u):(u.id=p.id,u.object=p,u.geometry=d,u.material=_,u.groupOrder=y,u.renderOrder=p.renderOrder,u.z=A,u.group=g),t++,u}function a(p,d,_,y,A,g){let u=o(p,d,_,y,A,g);_.transmission>0?n.push(u):_.transparent===!0?s.push(u):e.push(u)}function c(p,d,_,y,A,g){let u=o(p,d,_,y,A,g);_.transmission>0?n.unshift(u):_.transparent===!0?s.unshift(u):e.unshift(u)}function l(p,d){e.length>1&&e.sort(p||Ig),n.length>1&&n.sort(d||Gh),s.length>1&&s.sort(d||Gh)}function h(){for(let p=t,d=i.length;p<d;p++){let _=i[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Lg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wh,i.set(n,[o])):s>=r.length?(o=new Wh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new lt,color:new ye};break;case"SpotLight":e={position:new lt,direction:new lt,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return i[t.id]=e,e}}}function Ug(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ng=0;function Fg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Og(i){let t=new Dg,e=Ug(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new lt);let s=new lt,r=new Ke,o=new Ke;function a(l){let h=0,p=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let _=0,y=0,A=0,g=0,u=0,U=0,C=0,S=0,W=0,F=0,G=0;l.sort(Fg);for(let E=0,x=l.length;E<x;E++){let Q=l[E],et=Q.color,at=Q.intensity,gt=Q.distance,St=Q.shadow&&Q.shadow.map?Q.shadow.map.texture:null;if(Q.isAmbientLight)h+=et.r*at,p+=et.g*at,d+=et.b*at;else if(Q.isLightProbe){for(let xt=0;xt<9;xt++)n.probe[xt].addScaledVector(Q.sh.coefficients[xt],at);G++}else if(Q.isDirectionalLight){let xt=t.get(Q);if(xt.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){let It=Q.shadow,mt=e.get(Q);mt.shadowIntensity=It.intensity,mt.shadowBias=It.bias,mt.shadowNormalBias=It.normalBias,mt.shadowRadius=It.radius,mt.shadowMapSize=It.mapSize,n.directionalShadow[_]=mt,n.directionalShadowMap[_]=St,n.directionalShadowMatrix[_]=Q.shadow.matrix,U++}n.directional[_]=xt,_++}else if(Q.isSpotLight){let xt=t.get(Q);xt.position.setFromMatrixPosition(Q.matrixWorld),xt.color.copy(et).multiplyScalar(at),xt.distance=gt,xt.coneCos=Math.cos(Q.angle),xt.penumbraCos=Math.cos(Q.angle*(1-Q.penumbra)),xt.decay=Q.decay,n.spot[A]=xt;let It=Q.shadow;if(Q.map&&(n.spotLightMap[W]=Q.map,W++,It.updateMatrices(Q),Q.castShadow&&F++),n.spotLightMatrix[A]=It.matrix,Q.castShadow){let mt=e.get(Q);mt.shadowIntensity=It.intensity,mt.shadowBias=It.bias,mt.shadowNormalBias=It.normalBias,mt.shadowRadius=It.radius,mt.shadowMapSize=It.mapSize,n.spotShadow[A]=mt,n.spotShadowMap[A]=St,S++}A++}else if(Q.isRectAreaLight){let xt=t.get(Q);xt.color.copy(et).multiplyScalar(at),xt.halfWidth.set(Q.width*.5,0,0),xt.halfHeight.set(0,Q.height*.5,0),n.rectArea[g]=xt,g++}else if(Q.isPointLight){let xt=t.get(Q);if(xt.color.copy(Q.color).multiplyScalar(Q.intensity),xt.distance=Q.distance,xt.decay=Q.decay,Q.castShadow){let It=Q.shadow,mt=e.get(Q);mt.shadowIntensity=It.intensity,mt.shadowBias=It.bias,mt.shadowNormalBias=It.normalBias,mt.shadowRadius=It.radius,mt.shadowMapSize=It.mapSize,mt.shadowCameraNear=It.camera.near,mt.shadowCameraFar=It.camera.far,n.pointShadow[y]=mt,n.pointShadowMap[y]=St,n.pointShadowMatrix[y]=Q.shadow.matrix,C++}n.point[y]=xt,y++}else if(Q.isHemisphereLight){let xt=t.get(Q);xt.skyColor.copy(Q.color).multiplyScalar(at),xt.groundColor.copy(Q.groundColor).multiplyScalar(at),n.hemi[u]=xt,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let J=n.hash;(J.directionalLength!==_||J.pointLength!==y||J.spotLength!==A||J.rectAreaLength!==g||J.hemiLength!==u||J.numDirectionalShadows!==U||J.numPointShadows!==C||J.numSpotShadows!==S||J.numSpotMaps!==W||J.numLightProbes!==G)&&(n.directional.length=_,n.spot.length=A,n.rectArea.length=g,n.point.length=y,n.hemi.length=u,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=U,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=S+W-F,n.spotLightMap.length=W,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=G,J.directionalLength=_,J.pointLength=y,J.spotLength=A,J.rectAreaLength=g,J.hemiLength=u,J.numDirectionalShadows=U,J.numPointShadows=C,J.numSpotShadows=S,J.numSpotMaps=W,J.numLightProbes=G,n.version=Ng++)}function c(l,h){let p=0,d=0,_=0,y=0,A=0,g=h.matrixWorldInverse;for(let u=0,U=l.length;u<U;u++){let C=l[u];if(C.isDirectionalLight){let S=n.directional[p];S.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(C.isSpotLight){let S=n.spot[_];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),_++}else if(C.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(C.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(C.width*.5,0,0),S.halfHeight.set(0,C.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(C.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(g),d++}else if(C.isHemisphereLight){let S=n.hemi[A];S.direction.setFromMatrixPosition(C.matrixWorld),S.direction.transformDirection(g),A++}}}return{setup:a,setupView:c,state:n}}function Xh(i){let t=new Og(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Bg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xh(i),t.set(s,[a])):r>=o.length?(a=new Xh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hc=class extends ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function Vg(i,t,e){let n=new Fr,s=new Pe,r=new Pe,o=new Je,a=new Hc({depthPacking:Gf}),c=new Gc,l={},h=e.maxTextureSize,p={[ii]:Un,[Un]:ii,[Yn]:Yn},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:zg,fragmentShader:kg}),_=d.clone();_.defines.HORIZONTAL_PASS=1;let y=new En;y.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Mn(y,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let u=this.type;this.render=function(F,G,J){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||F.length===0)return;let E=i.getRenderTarget(),x=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),et=i.state;et.setBlending(Gi),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let at=u!==Mi&&this.type===Mi,gt=u===Mi&&this.type!==Mi;for(let St=0,xt=F.length;St<xt;St++){let It=F[St],mt=It.shadow;if(mt===void 0){console.warn("THREE.WebGLShadowMap:",It,"has no shadow.");continue}if(mt.autoUpdate===!1&&mt.needsUpdate===!1)continue;s.copy(mt.mapSize);let Vt=mt.getFrameExtents();if(s.multiply(Vt),r.copy(mt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Vt.x),s.x=r.x*Vt.x,mt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Vt.y),s.y=r.y*Vt.y,mt.mapSize.y=r.y)),mt.map===null||at===!0||gt===!0){let ce=this.type!==Mi?{minFilter:Gn,magFilter:Gn}:{};mt.map!==null&&mt.map.dispose(),mt.map=new si(s.x,s.y,ce),mt.map.texture.name=It.name+".shadowMap",mt.camera.updateProjectionMatrix()}i.setRenderTarget(mt.map),i.clear();let Yt=mt.getViewportCount();for(let ce=0;ce<Yt;ce++){let we=mt.getViewport(ce);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),et.viewport(o),mt.updateMatrices(It,ce),n=mt.getFrustum(),S(G,J,mt.camera,It,this.type)}mt.isPointLightShadow!==!0&&this.type===Mi&&U(mt,J),mt.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(E,x,Q)};function U(F,G){let J=t.update(A);d.defines.VSM_SAMPLES!==F.blurSamples&&(d.defines.VSM_SAMPLES=F.blurSamples,_.defines.VSM_SAMPLES=F.blurSamples,d.needsUpdate=!0,_.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new si(s.x,s.y)),d.uniforms.shadow_pass.value=F.map.texture,d.uniforms.resolution.value=F.mapSize,d.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(G,null,J,d,A,null),_.uniforms.shadow_pass.value=F.mapPass.texture,_.uniforms.resolution.value=F.mapSize,_.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(G,null,J,_,A,null)}function C(F,G,J,E){let x=null,Q=J.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(Q!==void 0)x=Q;else if(x=J.isPointLight===!0?c:a,i.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0){let et=x.uuid,at=G.uuid,gt=l[et];gt===void 0&&(gt={},l[et]=gt);let St=gt[at];St===void 0&&(St=x.clone(),gt[at]=St,G.addEventListener("dispose",W)),x=St}if(x.visible=G.visible,x.wireframe=G.wireframe,E===Mi?x.side=G.shadowSide!==null?G.shadowSide:G.side:x.side=G.shadowSide!==null?G.shadowSide:p[G.side],x.alphaMap=G.alphaMap,x.alphaTest=G.alphaTest,x.map=G.map,x.clipShadows=G.clipShadows,x.clippingPlanes=G.clippingPlanes,x.clipIntersection=G.clipIntersection,x.displacementMap=G.displacementMap,x.displacementScale=G.displacementScale,x.displacementBias=G.displacementBias,x.wireframeLinewidth=G.wireframeLinewidth,x.linewidth=G.linewidth,J.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let et=i.properties.get(x);et.light=J}return x}function S(F,G,J,E,x){if(F.visible===!1)return;if(F.layers.test(G.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&x===Mi)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,F.matrixWorld);let at=t.update(F),gt=F.material;if(Array.isArray(gt)){let St=at.groups;for(let xt=0,It=St.length;xt<It;xt++){let mt=St[xt],Vt=gt[mt.materialIndex];if(Vt&&Vt.visible){let Yt=C(F,Vt,E,x);F.onBeforeShadow(i,F,G,J,at,Yt,mt),i.renderBufferDirect(J,null,at,Yt,F,mt),F.onAfterShadow(i,F,G,J,at,Yt,mt)}}}else if(gt.visible){let St=C(F,gt,E,x);F.onBeforeShadow(i,F,G,J,at,St,null),i.renderBufferDirect(J,null,at,St,F,null),F.onAfterShadow(i,F,G,J,at,St,null)}}let et=F.children;for(let at=0,gt=et.length;at<gt;at++)S(et[at],G,J,E,x)}function W(F){F.target.removeEventListener("dispose",W);for(let J in l){let E=l[J],x=F.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}var Hg={[qa]:Dr,[Ya]:Ja,[Za]:Ka,[tr]:$a,[Dr]:qa,[Ja]:Ya,[Ka]:Za,[$a]:tr};function Gg(i,t){function e(){let it=!1,Ut=new Je,pt=null,Et=new Je(0,0,0,0);return{setMask:function(Ot){pt!==Ot&&!it&&(i.colorMask(Ot,Ot,Ot,Ot),pt=Ot)},setLocked:function(Ot){it=Ot},setClear:function(Ot,Wt,ve,Xe,hn){hn===!0&&(Ot*=Xe,Wt*=Xe,ve*=Xe),Ut.set(Ot,Wt,ve,Xe),Et.equals(Ut)===!1&&(i.clearColor(Ot,Wt,ve,Xe),Et.copy(Ut))},reset:function(){it=!1,pt=null,Et.set(-1,0,0,0)}}}function n(){let it=!1,Ut=!1,pt=null,Et=null,Ot=null;return{setReversed:function(Wt){if(Ut!==Wt){let ve=t.get("EXT_clip_control");Ut?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT);let Xe=Ot;Ot=null,this.setClear(Xe)}Ut=Wt},getReversed:function(){return Ut},setTest:function(Wt){Wt?Ht(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(Wt){pt!==Wt&&!it&&(i.depthMask(Wt),pt=Wt)},setFunc:function(Wt){if(Ut&&(Wt=Hg[Wt]),Et!==Wt){switch(Wt){case qa:i.depthFunc(i.NEVER);break;case Dr:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Wt}},setLocked:function(Wt){it=Wt},setClear:function(Wt){Ot!==Wt&&(Ut&&(Wt=1-Wt),i.clearDepth(Wt),Ot=Wt)},reset:function(){it=!1,pt=null,Et=null,Ot=null,Ut=!1}}}function s(){let it=!1,Ut=null,pt=null,Et=null,Ot=null,Wt=null,ve=null,Xe=null,hn=null;return{setTest:function(Ne){it||(Ne?Ht(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Ne){Ut!==Ne&&!it&&(i.stencilMask(Ne),Ut=Ne)},setFunc:function(Ne,In,Ln){(pt!==Ne||Et!==In||Ot!==Ln)&&(i.stencilFunc(Ne,In,Ln),pt=Ne,Et=In,Ot=Ln)},setOp:function(Ne,In,Ln){(Wt!==Ne||ve!==In||Xe!==Ln)&&(i.stencilOp(Ne,In,Ln),Wt=Ne,ve=In,Xe=Ln)},setLocked:function(Ne){it=Ne},setClear:function(Ne){hn!==Ne&&(i.clearStencil(Ne),hn=Ne)},reset:function(){it=!1,Ut=null,pt=null,Et=null,Ot=null,Wt=null,ve=null,Xe=null,hn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},p={},d=new WeakMap,_=[],y=null,A=!1,g=null,u=null,U=null,C=null,S=null,W=null,F=null,G=new ye(0,0,0),J=0,E=!1,x=null,Q=null,et=null,at=null,gt=null,St=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xt=!1,It=0,mt=i.getParameter(i.VERSION);mt.indexOf("WebGL")!==-1?(It=parseFloat(/^WebGL (\d)/.exec(mt)[1]),xt=It>=1):mt.indexOf("OpenGL ES")!==-1&&(It=parseFloat(/^OpenGL ES (\d)/.exec(mt)[1]),xt=It>=2);let Vt=null,Yt={},ce=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),ze=new Je().fromArray(ce),_t=new Je().fromArray(we);function Lt(it,Ut,pt,Et){let Ot=new Uint8Array(4),Wt=i.createTexture();i.bindTexture(it,Wt),i.texParameteri(it,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(it,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<pt;ve++)it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(Ut+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Wt}let ne={};ne[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ht(i.DEPTH_TEST),o.setFunc(tr),Re(!1),Jt(Yl),Ht(i.CULL_FACE),rt(Gi);function Ht(it){h[it]!==!0&&(i.enable(it),h[it]=!0)}function ie(it){h[it]!==!1&&(i.disable(it),h[it]=!1)}function de(it,Ut){return p[it]!==Ut?(i.bindFramebuffer(it,Ut),p[it]=Ut,it===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Ut),it===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Ut),!0):!1}function se(it,Ut){let pt=_,Et=!1;if(it){pt=d.get(Ut),pt===void 0&&(pt=[],d.set(Ut,pt));let Ot=it.textures;if(pt.length!==Ot.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Wt=0,ve=Ot.length;Wt<ve;Wt++)pt[Wt]=i.COLOR_ATTACHMENT0+Wt;pt.length=Ot.length,Et=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(pt)}function Ce(it){return y!==it?(i.useProgram(it),y=it,!0):!1}let Qt={[ls]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};Qt[_f]=i.MIN,Qt[xf]=i.MAX;let He={[vf]:i.ZERO,[yf]:i.ONE,[Mf]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[Af]:i.SRC_ALPHA_SATURATE,[wf]:i.DST_COLOR,[bf]:i.DST_ALPHA,[Sf]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[Tf]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[Cf]:i.ONE_MINUS_CONSTANT_COLOR,[Pf]:i.CONSTANT_ALPHA,[If]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(it,Ut,pt,Et,Ot,Wt,ve,Xe,hn,Ne){if(it===Gi){A===!0&&(ie(i.BLEND),A=!1);return}if(A===!1&&(Ht(i.BLEND),A=!0),it!==pf){if(it!==g||Ne!==E){if((u!==ls||S!==ls)&&(i.blendEquation(i.FUNC_ADD),u=ls,S=ls),Ne)switch(it){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}else switch(it){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}U=null,C=null,W=null,F=null,G.set(0,0,0),J=0,g=it,E=Ne}return}Ot=Ot||Ut,Wt=Wt||pt,ve=ve||Et,(Ut!==u||Ot!==S)&&(i.blendEquationSeparate(Qt[Ut],Qt[Ot]),u=Ut,S=Ot),(pt!==U||Et!==C||Wt!==W||ve!==F)&&(i.blendFuncSeparate(He[pt],He[Et],He[Wt],He[ve]),U=pt,C=Et,W=Wt,F=ve),(Xe.equals(G)===!1||hn!==J)&&(i.blendColor(Xe.r,Xe.g,Xe.b,hn),G.copy(Xe),J=hn),g=it,E=!1}function nn(it,Ut){it.side===Yn?ie(i.CULL_FACE):Ht(i.CULL_FACE);let pt=it.side===Un;Ut&&(pt=!pt),Re(pt),it.blending===Js&&it.transparent===!1?rt(Gi):rt(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),o.setFunc(it.depthFunc),o.setTest(it.depthTest),o.setMask(it.depthWrite),r.setMask(it.colorWrite);let Et=it.stencilWrite;a.setTest(Et),Et&&(a.setMask(it.stencilWriteMask),a.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),a.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),Bt(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?Ht(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(it){x!==it&&(it?i.frontFace(i.CW):i.frontFace(i.CCW),x=it)}function Jt(it){it!==ff?(Ht(i.CULL_FACE),it!==Q&&(it===Yl?i.cullFace(i.BACK):it===df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),Q=it}function ae(it){it!==et&&(xt&&i.lineWidth(it),et=it)}function Bt(it,Ut,pt){it?(Ht(i.POLYGON_OFFSET_FILL),(at!==Ut||gt!==pt)&&(i.polygonOffset(Ut,pt),at=Ut,gt=pt)):ie(i.POLYGON_OFFSET_FILL)}function he(it){it?Ht(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function z(it){it===void 0&&(it=i.TEXTURE0+St-1),Vt!==it&&(i.activeTexture(it),Vt=it)}function M(it,Ut,pt){pt===void 0&&(Vt===null?pt=i.TEXTURE0+St-1:pt=Vt);let Et=Yt[pt];Et===void 0&&(Et={type:void 0,texture:void 0},Yt[pt]=Et),(Et.type!==it||Et.texture!==Ut)&&(Vt!==pt&&(i.activeTexture(pt),Vt=pt),i.bindTexture(it,Ut||ne[it]),Et.type=it,Et.texture=Ut)}function st(){let it=Yt[Vt];it!==void 0&&it.type!==void 0&&(i.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function vt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function yt(){try{i.texSubImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function re(){try{i.texSubImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function qt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Te(){try{i.texStorage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Ct(){try{i.texStorage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function $t(){try{i.texImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function ee(){try{i.texImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function le(it){ze.equals(it)===!1&&(i.scissor(it.x,it.y,it.z,it.w),ze.copy(it))}function Zt(it){_t.equals(it)===!1&&(i.viewport(it.x,it.y,it.z,it.w),_t.copy(it))}function pe(it,Ut){let pt=l.get(Ut);pt===void 0&&(pt=new WeakMap,l.set(Ut,pt));let Et=pt.get(it);Et===void 0&&(Et=i.getUniformBlockIndex(Ut,it.name),pt.set(it,Et))}function be(it,Ut){let Et=l.get(Ut).get(it);c.get(Ut)!==Et&&(i.uniformBlockBinding(Ut,Et,it.__bindingPointIndex),c.set(Ut,Et))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Vt=null,Yt={},p={},d=new WeakMap,_=[],y=null,A=!1,g=null,u=null,U=null,C=null,S=null,W=null,F=null,G=new ye(0,0,0),J=0,E=!1,x=null,Q=null,et=null,at=null,gt=null,ze.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ht,disable:ie,bindFramebuffer:de,drawBuffers:se,useProgram:Ce,setBlending:rt,setMaterial:nn,setFlipSided:Re,setCullFace:Jt,setLineWidth:ae,setPolygonOffset:Bt,setScissorTest:he,activeTexture:z,bindTexture:M,unbindTexture:st,compressedTexImage2D:vt,compressedTexImage3D:wt,texImage2D:$t,texImage3D:ee,updateUBOMapping:pe,uniformBlockBinding:be,texStorage2D:Te,texStorage3D:Ct,texSubImage2D:yt,texSubImage3D:re,compressedTexSubImage2D:Gt,compressedTexSubImage3D:qt,scissor:le,viewport:Zt,reset:ke}}function qh(i,t,e,n){let s=Wg(n);switch(e){case nu:return i*t;case su:return i*t;case ru:return i*t*2;case zr:return i*t/s.components*s.byteLength;case ul:return i*t/s.components*s.byteLength;case ou:return i*t*2/s.components*s.byteLength;case fl:return i*t*2/s.components*s.byteLength;case iu:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case dl:return i*t*4/s.components*s.byteLength;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(t,8)/2;case oc:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case bc:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case au:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wg(i){switch(i){case Ti:case jh:return{byteLength:1,components:1};case Ur:case tu:case ys:return{byteLength:2,components:1};case ll:case hl:return{byteLength:2,components:4};case Ai:case cl:case pi:return{byteLength:4,components:1};case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,h=new WeakMap,p,d=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,M){return _?new OffscreenCanvas(z,M):Uo("canvas")}function A(z,M,st){let vt=1,wt=he(z);if((wt.width>st||wt.height>st)&&(vt=st/Math.max(wt.width,wt.height)),vt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let yt=Math.floor(vt*wt.width),re=Math.floor(vt*wt.height);p===void 0&&(p=y(yt,re));let Gt=M?y(yt,re):p;return Gt.width=yt,Gt.height=re,Gt.getContext("2d").drawImage(z,0,0,yt,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+yt+"x"+re+")."),Gt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),z;return z}function g(z){return z.generateMipmaps}function u(z){i.generateMipmap(z)}function U(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(z,M,st,vt,wt=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let yt=M;if(M===i.RED&&(st===i.FLOAT&&(yt=i.R32F),st===i.HALF_FLOAT&&(yt=i.R16F),st===i.UNSIGNED_BYTE&&(yt=i.R8)),M===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(yt=i.R8UI),st===i.UNSIGNED_SHORT&&(yt=i.R16UI),st===i.UNSIGNED_INT&&(yt=i.R32UI),st===i.BYTE&&(yt=i.R8I),st===i.SHORT&&(yt=i.R16I),st===i.INT&&(yt=i.R32I)),M===i.RG&&(st===i.FLOAT&&(yt=i.RG32F),st===i.HALF_FLOAT&&(yt=i.RG16F),st===i.UNSIGNED_BYTE&&(yt=i.RG8)),M===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(yt=i.RG8UI),st===i.UNSIGNED_SHORT&&(yt=i.RG16UI),st===i.UNSIGNED_INT&&(yt=i.RG32UI),st===i.BYTE&&(yt=i.RG8I),st===i.SHORT&&(yt=i.RG16I),st===i.INT&&(yt=i.RG32I)),M===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),st===i.UNSIGNED_INT&&(yt=i.RGB32UI),st===i.BYTE&&(yt=i.RGB8I),st===i.SHORT&&(yt=i.RGB16I),st===i.INT&&(yt=i.RGB32I)),M===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),st===i.UNSIGNED_INT&&(yt=i.RGBA32UI),st===i.BYTE&&(yt=i.RGBA8I),st===i.SHORT&&(yt=i.RGBA16I),st===i.INT&&(yt=i.RGBA32I)),M===i.RGB&&st===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),M===i.RGBA){let re=wt?Ko:Fe.getTransfer(vt);st===i.FLOAT&&(yt=i.RGBA32F),st===i.HALF_FLOAT&&(yt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(yt=re===Ge?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function S(z,M){let st;return z?M===null||M===Ai||M===ir?st=i.DEPTH24_STENCIL8:M===pi?st=i.DEPTH32F_STENCIL8:M===Ur&&(st=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===ir?st=i.DEPTH_COMPONENT24:M===pi?st=i.DEPTH_COMPONENT32F:M===Ur&&(st=i.DEPTH_COMPONENT16),st}function W(z,M){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==Gn&&z.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?M.mipmaps.length:1}function F(z){let M=z.target;M.removeEventListener("dispose",F),J(M),M.isVideoTexture&&h.delete(M)}function G(z){let M=z.target;M.removeEventListener("dispose",G),x(M)}function J(z){let M=n.get(z);if(M.__webglInit===void 0)return;let st=z.source,vt=d.get(st);if(vt){let wt=vt[M.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&E(z),Object.keys(vt).length===0&&d.delete(st)}n.remove(z)}function E(z){let M=n.get(z);i.deleteTexture(M.__webglTexture);let st=z.source,vt=d.get(st);delete vt[M.__cacheKey],o.memory.textures--}function x(z){let M=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(M.__webglFramebuffer[vt]))for(let wt=0;wt<M.__webglFramebuffer[vt].length;wt++)i.deleteFramebuffer(M.__webglFramebuffer[vt][wt]);else i.deleteFramebuffer(M.__webglFramebuffer[vt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[vt])}else{if(Array.isArray(M.__webglFramebuffer))for(let vt=0;vt<M.__webglFramebuffer.length;vt++)i.deleteFramebuffer(M.__webglFramebuffer[vt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let vt=0;vt<M.__webglColorRenderbuffer.length;vt++)M.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[vt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let st=z.textures;for(let vt=0,wt=st.length;vt<wt;vt++){let yt=n.get(st[vt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(st[vt])}n.remove(z)}let Q=0;function et(){Q=0}function at(){let z=Q;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),Q+=1,z}function gt(z){let M=[];return M.push(z.wrapS),M.push(z.wrapT),M.push(z.wrapR||0),M.push(z.magFilter),M.push(z.minFilter),M.push(z.anisotropy),M.push(z.internalFormat),M.push(z.format),M.push(z.type),M.push(z.generateMipmaps),M.push(z.premultiplyAlpha),M.push(z.flipY),M.push(z.unpackAlignment),M.push(z.colorSpace),M.join()}function St(z,M){let st=n.get(z);if(z.isVideoTexture&&ae(z),z.isRenderTargetTexture===!1&&z.version>0&&st.__version!==z.version){let vt=z.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_t(st,z,M);return}}e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+M)}function xt(z,M){let st=n.get(z);if(z.version>0&&st.__version!==z.version){_t(st,z,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+M)}function It(z,M){let st=n.get(z);if(z.version>0&&st.__version!==z.version){_t(st,z,M);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+M)}function mt(z,M){let st=n.get(z);if(z.version>0&&st.__version!==z.version){Lt(st,z,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+M)}let Vt={[tc]:i.REPEAT,[fs]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},Yt={[Gn]:i.NEAREST,[Vf]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[da]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},ce={[Xf]:i.NEVER,[Kf]:i.ALWAYS,[qf]:i.LESS,[lu]:i.LEQUAL,[Yf]:i.EQUAL,[Jf]:i.GEQUAL,[Zf]:i.GREATER,[$f]:i.NOTEQUAL};function we(z,M){if(M.type===pi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Vn||M.magFilter===da||M.magFilter===io||M.magFilter===ds||M.minFilter===Vn||M.minFilter===da||M.minFilter===io||M.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Vt[M.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Vt[M.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Vt[M.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Yt[M.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Yt[M.minFilter]),M.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,ce[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gn||M.minFilter!==io&&M.minFilter!==ds||M.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ze(z,M){let st=!1;z.__webglInit===void 0&&(z.__webglInit=!0,M.addEventListener("dispose",F));let vt=M.source,wt=d.get(vt);wt===void 0&&(wt={},d.set(vt,wt));let yt=gt(M);if(yt!==z.__cacheKey){wt[yt]===void 0&&(wt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,st=!0),wt[yt].usedTimes++;let re=wt[z.__cacheKey];re!==void 0&&(wt[z.__cacheKey].usedTimes--,re.usedTimes===0&&E(M)),z.__cacheKey=yt,z.__webglTexture=wt[yt].texture}return st}function _t(z,M,st){let vt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(vt=i.TEXTURE_3D);let wt=ze(z,M),yt=M.source;e.bindTexture(vt,z.__webglTexture,i.TEXTURE0+st);let re=n.get(yt);if(yt.version!==re.__version||wt===!0){e.activeTexture(i.TEXTURE0+st);let Gt=Fe.getPrimaries(Fe.workingColorSpace),qt=M.colorSpace===Hi?null:Fe.getPrimaries(M.colorSpace),Te=M.colorSpace===Hi||Gt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ct=A(M.image,!1,s.maxTextureSize);Ct=Bt(M,Ct);let $t=r.convert(M.format,M.colorSpace),ee=r.convert(M.type),le=C(M.internalFormat,$t,ee,M.colorSpace,M.isVideoTexture);we(vt,M);let Zt,pe=M.mipmaps,be=M.isVideoTexture!==!0,ke=re.__version===void 0||wt===!0,it=yt.dataReady,Ut=W(M,Ct);if(M.isDepthTexture)le=S(M.format===sr,M.type),ke&&(be?e.texStorage2D(i.TEXTURE_2D,1,le,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,le,Ct.width,Ct.height,0,$t,ee,null));else if(M.isDataTexture)if(pe.length>0){be&&ke&&e.texStorage2D(i.TEXTURE_2D,Ut,le,pe[0].width,pe[0].height);for(let pt=0,Et=pe.length;pt<Et;pt++)Zt=pe[pt],be?it&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Zt.width,Zt.height,$t,ee,Zt.data):e.texImage2D(i.TEXTURE_2D,pt,le,Zt.width,Zt.height,0,$t,ee,Zt.data);M.generateMipmaps=!1}else be?(ke&&e.texStorage2D(i.TEXTURE_2D,Ut,le,Ct.width,Ct.height),it&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct.width,Ct.height,$t,ee,Ct.data)):e.texImage2D(i.TEXTURE_2D,0,le,Ct.width,Ct.height,0,$t,ee,Ct.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){be&&ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,le,pe[0].width,pe[0].height,Ct.depth);for(let pt=0,Et=pe.length;pt<Et;pt++)if(Zt=pe[pt],M.format!==Hn)if($t!==null)if(be){if(it)if(M.layerUpdates.size>0){let Ot=qh(Zt.width,Zt.height,M.format,M.type);for(let Wt of M.layerUpdates){let ve=Zt.data.subarray(Wt*Ot/Zt.data.BYTES_PER_ELEMENT,(Wt+1)*Ot/Zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Wt,Zt.width,Zt.height,1,$t,ve)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Zt.width,Zt.height,Ct.depth,$t,Zt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,le,Zt.width,Zt.height,Ct.depth,0,Zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?it&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Zt.width,Zt.height,Ct.depth,$t,ee,Zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,le,Zt.width,Zt.height,Ct.depth,0,$t,ee,Zt.data)}else{be&&ke&&e.texStorage2D(i.TEXTURE_2D,Ut,le,pe[0].width,pe[0].height);for(let pt=0,Et=pe.length;pt<Et;pt++)Zt=pe[pt],M.format!==Hn?$t!==null?be?it&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Zt.width,Zt.height,$t,Zt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,le,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?it&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Zt.width,Zt.height,$t,ee,Zt.data):e.texImage2D(i.TEXTURE_2D,pt,le,Zt.width,Zt.height,0,$t,ee,Zt.data)}else if(M.isDataArrayTexture)if(be){if(ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,le,Ct.width,Ct.height,Ct.depth),it)if(M.layerUpdates.size>0){let pt=qh(Ct.width,Ct.height,M.format,M.type);for(let Et of M.layerUpdates){let Ot=Ct.data.subarray(Et*pt/Ct.data.BYTES_PER_ELEMENT,(Et+1)*pt/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,Ct.width,Ct.height,1,$t,ee,Ot)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,$t,ee,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,le,Ct.width,Ct.height,Ct.depth,0,$t,ee,Ct.data);else if(M.isData3DTexture)be?(ke&&e.texStorage3D(i.TEXTURE_3D,Ut,le,Ct.width,Ct.height,Ct.depth),it&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,$t,ee,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,le,Ct.width,Ct.height,Ct.depth,0,$t,ee,Ct.data);else if(M.isFramebufferTexture){if(ke)if(be)e.texStorage2D(i.TEXTURE_2D,Ut,le,Ct.width,Ct.height);else{let pt=Ct.width,Et=Ct.height;for(let Ot=0;Ot<Ut;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,le,pt,Et,0,$t,ee,null),pt>>=1,Et>>=1}}else if(pe.length>0){if(be&&ke){let pt=he(pe[0]);e.texStorage2D(i.TEXTURE_2D,Ut,le,pt.width,pt.height)}for(let pt=0,Et=pe.length;pt<Et;pt++)Zt=pe[pt],be?it&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,$t,ee,Zt):e.texImage2D(i.TEXTURE_2D,pt,le,$t,ee,Zt);M.generateMipmaps=!1}else if(be){if(ke){let pt=he(Ct);e.texStorage2D(i.TEXTURE_2D,Ut,le,pt.width,pt.height)}it&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$t,ee,Ct)}else e.texImage2D(i.TEXTURE_2D,0,le,$t,ee,Ct);g(M)&&u(vt),re.__version=yt.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version}function Lt(z,M,st){if(M.image.length!==6)return;let vt=ze(z,M),wt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+st);let yt=n.get(wt);if(wt.version!==yt.__version||vt===!0){e.activeTexture(i.TEXTURE0+st);let re=Fe.getPrimaries(Fe.workingColorSpace),Gt=M.colorSpace===Hi?null:Fe.getPrimaries(M.colorSpace),qt=M.colorSpace===Hi||re===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Te=M.isCompressedTexture||M.image[0].isCompressedTexture,Ct=M.image[0]&&M.image[0].isDataTexture,$t=[];for(let Et=0;Et<6;Et++)!Te&&!Ct?$t[Et]=A(M.image[Et],!0,s.maxCubemapSize):$t[Et]=Ct?M.image[Et].image:M.image[Et],$t[Et]=Bt(M,$t[Et]);let ee=$t[0],le=r.convert(M.format,M.colorSpace),Zt=r.convert(M.type),pe=C(M.internalFormat,le,Zt,M.colorSpace),be=M.isVideoTexture!==!0,ke=yt.__version===void 0||vt===!0,it=wt.dataReady,Ut=W(M,ee);we(i.TEXTURE_CUBE_MAP,M);let pt;if(Te){be&&ke&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,pe,ee.width,ee.height);for(let Et=0;Et<6;Et++){pt=$t[Et].mipmaps;for(let Ot=0;Ot<pt.length;Ot++){let Wt=pt[Ot];M.format!==Hn?le!==null?be?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot,0,0,Wt.width,Wt.height,le,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot,pe,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot,0,0,Wt.width,Wt.height,le,Zt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot,pe,Wt.width,Wt.height,0,le,Zt,Wt.data)}}}else{if(pt=M.mipmaps,be&&ke){pt.length>0&&Ut++;let Et=he($t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,pe,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Ct){be?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,$t[Et].width,$t[Et].height,le,Zt,$t[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,pe,$t[Et].width,$t[Et].height,0,le,Zt,$t[Et].data);for(let Ot=0;Ot<pt.length;Ot++){let ve=pt[Ot].image[Et].image;be?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot+1,0,0,ve.width,ve.height,le,Zt,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot+1,pe,ve.width,ve.height,0,le,Zt,ve.data)}}else{be?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,le,Zt,$t[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,pe,le,Zt,$t[Et]);for(let Ot=0;Ot<pt.length;Ot++){let Wt=pt[Ot];be?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot+1,0,0,le,Zt,Wt.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot+1,pe,le,Zt,Wt.image[Et])}}}g(M)&&u(i.TEXTURE_CUBE_MAP),yt.__version=wt.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version}function ne(z,M,st,vt,wt,yt){let re=r.convert(st.format,st.colorSpace),Gt=r.convert(st.type),qt=C(st.internalFormat,re,Gt,st.colorSpace),Te=n.get(M),Ct=n.get(st);if(Ct.__renderTarget=M,!Te.__hasExternalTextures){let $t=Math.max(1,M.width>>yt),ee=Math.max(1,M.height>>yt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,yt,qt,$t,ee,M.depth,0,re,Gt,null):e.texImage2D(wt,yt,qt,$t,ee,0,re,Gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),Jt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,wt,Ct.__webglTexture,0,Re(M)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,wt,Ct.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(z,M,st){if(i.bindRenderbuffer(i.RENDERBUFFER,z),M.depthBuffer){let vt=M.depthTexture,wt=vt&&vt.isDepthTexture?vt.type:null,yt=S(M.stencilBuffer,wt),re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=Re(M);Jt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt,yt,M.width,M.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,yt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,yt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,z)}else{let vt=M.textures;for(let wt=0;wt<vt.length;wt++){let yt=vt[wt],re=r.convert(yt.format,yt.colorSpace),Gt=r.convert(yt.type),qt=C(yt.internalFormat,re,Gt,yt.colorSpace),Te=Re(M);st&&Jt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,qt,M.width,M.height):Jt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,qt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,qt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(z,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let vt=n.get(M.depthTexture);vt.__renderTarget=M,(!vt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),St(M.depthTexture,0);let wt=vt.__webglTexture,yt=Re(M);if(M.depthTexture.format===Ks)Jt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0);else if(M.depthTexture.format===sr)Jt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function de(z){let M=n.get(z),st=z.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==z.depthTexture){let vt=z.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),vt){let wt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,vt.removeEventListener("dispose",wt)};vt.addEventListener("dispose",wt),M.__depthDisposeCallback=wt}M.__boundDepthTexture=vt}if(z.depthTexture&&!M.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");ie(M.__webglFramebuffer,z)}else if(st){M.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[vt]),M.__webglDepthbuffer[vt]===void 0)M.__webglDepthbuffer[vt]=i.createRenderbuffer(),Ht(M.__webglDepthbuffer[vt],z,!1);else{let wt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=M.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,yt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ht(M.__webglDepthbuffer,z,!1);else{let vt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(z,M,st){let vt=n.get(z);M!==void 0&&ne(vt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&de(z)}function Ce(z){let M=z.texture,st=n.get(z),vt=n.get(M);z.addEventListener("dispose",G);let wt=z.textures,yt=z.isWebGLCubeRenderTarget===!0,re=wt.length>1;if(re||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=M.version,o.memory.textures++),yt){st.__webglFramebuffer=[];for(let Gt=0;Gt<6;Gt++)if(M.mipmaps&&M.mipmaps.length>0){st.__webglFramebuffer[Gt]=[];for(let qt=0;qt<M.mipmaps.length;qt++)st.__webglFramebuffer[Gt][qt]=i.createFramebuffer()}else st.__webglFramebuffer[Gt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){st.__webglFramebuffer=[];for(let Gt=0;Gt<M.mipmaps.length;Gt++)st.__webglFramebuffer[Gt]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(re)for(let Gt=0,qt=wt.length;Gt<qt;Gt++){let Te=n.get(wt[Gt]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Jt(z)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Gt=0;Gt<wt.length;Gt++){let qt=wt[Gt];st.__webglColorRenderbuffer[Gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[Gt]);let Te=r.convert(qt.format,qt.colorSpace),Ct=r.convert(qt.type),$t=C(qt.internalFormat,Te,Ct,qt.colorSpace,z.isXRRenderTarget===!0),ee=Re(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,$t,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,st.__webglColorRenderbuffer[Gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(st.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),we(i.TEXTURE_CUBE_MAP,M);for(let Gt=0;Gt<6;Gt++)if(M.mipmaps&&M.mipmaps.length>0)for(let qt=0;qt<M.mipmaps.length;qt++)ne(st.__webglFramebuffer[Gt][qt],z,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,qt);else ne(st.__webglFramebuffer[Gt],z,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0);g(M)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(re){for(let Gt=0,qt=wt.length;Gt<qt;Gt++){let Te=wt[Gt],Ct=n.get(Te);e.bindTexture(i.TEXTURE_2D,Ct.__webglTexture),we(i.TEXTURE_2D,Te),ne(st.__webglFramebuffer,z,Te,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,0),g(Te)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let Gt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Gt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Gt,vt.__webglTexture),we(Gt,M),M.mipmaps&&M.mipmaps.length>0)for(let qt=0;qt<M.mipmaps.length;qt++)ne(st.__webglFramebuffer[qt],z,M,i.COLOR_ATTACHMENT0,Gt,qt);else ne(st.__webglFramebuffer,z,M,i.COLOR_ATTACHMENT0,Gt,0);g(M)&&u(Gt),e.unbindTexture()}z.depthBuffer&&de(z)}function Qt(z){let M=z.textures;for(let st=0,vt=M.length;st<vt;st++){let wt=M[st];if(g(wt)){let yt=U(z),re=n.get(wt).__webglTexture;e.bindTexture(yt,re),u(yt),e.unbindTexture()}}}let He=[],rt=[];function nn(z){if(z.samples>0){if(Jt(z)===!1){let M=z.textures,st=z.width,vt=z.height,wt=i.COLOR_BUFFER_BIT,yt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(z),Gt=M.length>1;if(Gt)for(let qt=0;qt<M.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let qt=0;qt<M.length;qt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),Gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[qt]);let Te=n.get(M[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,st,vt,0,0,st,vt,wt,i.NEAREST),c===!0&&(He.length=0,rt.length=0,He.push(i.COLOR_ATTACHMENT0+qt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(He.push(yt),rt.push(yt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Gt)for(let qt=0;qt<M.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,re.__webglColorRenderbuffer[qt]);let Te=n.get(M[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,Te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let M=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Re(z){return Math.min(s.maxSamples,z.samples)}function Jt(z){let M=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ae(z){let M=o.render.frame;h.get(z)!==M&&(h.set(z,M),z.update())}function Bt(z,M){let st=z.colorSpace,vt=z.format,wt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||st!==dr&&st!==Hi&&(Fe.getTransfer(st)===Ge?(vt!==Hn||wt!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),M}function he(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=at,this.resetTextureUnits=et,this.setTexture2D=St,this.setTexture2DArray=xt,this.setTexture3D=It,this.setTextureCube=mt,this.rebindTextures=se,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Jt}function qg(i,t){function e(n,s=Hi){let r,o=Fe.getTransfer(s);if(n===Ti)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return i.BYTE;if(n===tu)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===ys)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===Hn)return i.RGBA;if(n===su)return i.LUMINANCE;if(n===ru)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===zr)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===ou)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===Ao||n===Ro||n===Co||n===Po)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===ac||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===ac)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===yc||n===Mc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===bc||n===Ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===au||n===wc||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$s=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,n),u=this._getHandJoint(l,A);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],d=h.position.distanceTo(p.position),_=.02,y=.005;l.inputState.pinching&&d>_+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=_-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $s;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$g=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:Zg,fragmentShader:$g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mn(new gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,d=null,_=null,y=null,A=new Xc,g=e.getContextAttributes(),u=null,U=null,C=[],S=[],W=new Pe,F=null,G=new kn;G.viewport=new Je;let J=new kn;J.viewport=new Je;let E=[G,J],x=new Wc,Q=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_t){let Lt=C[_t];return Lt===void 0&&(Lt=new Lr,C[_t]=Lt),Lt.getTargetRaySpace()},this.getControllerGrip=function(_t){let Lt=C[_t];return Lt===void 0&&(Lt=new Lr,C[_t]=Lt),Lt.getGripSpace()},this.getHand=function(_t){let Lt=C[_t];return Lt===void 0&&(Lt=new Lr,C[_t]=Lt),Lt.getHandSpace()};function at(_t){let Lt=S.indexOf(_t.inputSource);if(Lt===-1)return;let ne=C[Lt];ne!==void 0&&(ne.update(_t.inputSource,_t.frame,l||o),ne.dispatchEvent({type:_t.type,data:_t.inputSource}))}function gt(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",gt),s.removeEventListener("inputsourceschange",St);for(let _t=0;_t<C.length;_t++){let Lt=S[_t];Lt!==null&&(S[_t]=null,C[_t].disconnect(Lt))}Q=null,et=null,A.reset(),t.setRenderTarget(u),_=null,d=null,p=null,s=null,U=null,ze.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(W.width,W.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_t){r=_t,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_t){a=_t,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(_t){l=_t},this.getBaseLayer=function(){return d!==null?d:_},this.getBinding=function(){return p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(_t){if(s=_t,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",gt),s.addEventListener("inputsourceschange",St),g.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(W),s.renderState.layers===void 0){let Lt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),U=new si(_.framebufferWidth,_.framebufferHeight,{format:Hn,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Lt=null,ne=null,Ht=null;g.depth&&(Ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=g.stencil?sr:Ks,ne=g.stencil?ir:Ai);let ie={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};p=new XRWebGLBinding(s,e),d=p.createProjectionLayer(ie),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),U=new si(d.textureWidth,d.textureHeight,{format:Hn,type:Ti,depthTexture:new cr(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function St(_t){for(let Lt=0;Lt<_t.removed.length;Lt++){let ne=_t.removed[Lt],Ht=S.indexOf(ne);Ht>=0&&(S[Ht]=null,C[Ht].disconnect(ne))}for(let Lt=0;Lt<_t.added.length;Lt++){let ne=_t.added[Lt],Ht=S.indexOf(ne);if(Ht===-1){for(let de=0;de<C.length;de++)if(de>=S.length){S.push(ne),Ht=de;break}else if(S[de]===null){S[de]=ne,Ht=de;break}if(Ht===-1)break}let ie=C[Ht];ie&&ie.connect(ne)}}let xt=new lt,It=new lt;function mt(_t,Lt,ne){xt.setFromMatrixPosition(Lt.matrixWorld),It.setFromMatrixPosition(ne.matrixWorld);let Ht=xt.distanceTo(It),ie=Lt.projectionMatrix.elements,de=ne.projectionMatrix.elements,se=ie[14]/(ie[10]-1),Ce=ie[14]/(ie[10]+1),Qt=(ie[9]+1)/ie[5],He=(ie[9]-1)/ie[5],rt=(ie[8]-1)/ie[0],nn=(de[8]+1)/de[0],Re=se*rt,Jt=se*nn,ae=Ht/(-rt+nn),Bt=ae*-rt;if(Lt.matrixWorld.decompose(_t.position,_t.quaternion,_t.scale),_t.translateX(Bt),_t.translateZ(ae),_t.matrixWorld.compose(_t.position,_t.quaternion,_t.scale),_t.matrixWorldInverse.copy(_t.matrixWorld).invert(),ie[10]===-1)_t.projectionMatrix.copy(Lt.projectionMatrix),_t.projectionMatrixInverse.copy(Lt.projectionMatrixInverse);else{let he=se+ae,z=Ce+ae,M=Re-Bt,st=Jt+(Ht-Bt),vt=Qt*Ce/z*he,wt=He*Ce/z*he;_t.projectionMatrix.makePerspective(M,st,vt,wt,he,z),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert()}}function Vt(_t,Lt){Lt===null?_t.matrixWorld.copy(_t.matrix):_t.matrixWorld.multiplyMatrices(Lt.matrixWorld,_t.matrix),_t.matrixWorldInverse.copy(_t.matrixWorld).invert()}this.updateCamera=function(_t){if(s===null)return;let Lt=_t.near,ne=_t.far;A.texture!==null&&(A.depthNear>0&&(Lt=A.depthNear),A.depthFar>0&&(ne=A.depthFar)),x.near=J.near=G.near=Lt,x.far=J.far=G.far=ne,(Q!==x.near||et!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),Q=x.near,et=x.far),G.layers.mask=_t.layers.mask|2,J.layers.mask=_t.layers.mask|4,x.layers.mask=G.layers.mask|J.layers.mask;let Ht=_t.parent,ie=x.cameras;Vt(x,Ht);for(let de=0;de<ie.length;de++)Vt(ie[de],Ht);ie.length===2?mt(x,G,J):x.projectionMatrix.copy(G.projectionMatrix),Yt(_t,x,Ht)};function Yt(_t,Lt,ne){ne===null?_t.matrix.copy(Lt.matrixWorld):(_t.matrix.copy(ne.matrixWorld),_t.matrix.invert(),_t.matrix.multiply(Lt.matrixWorld)),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.updateMatrixWorld(!0),_t.projectionMatrix.copy(Lt.projectionMatrix),_t.projectionMatrixInverse.copy(Lt.projectionMatrixInverse),_t.isPerspectiveCamera&&(_t.fov=Cc*2*Math.atan(1/_t.projectionMatrix.elements[5]),_t.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&_===null))return c},this.setFoveation=function(_t){c=_t,d!==null&&(d.fixedFoveation=_t),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=_t)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(x)};let ce=null;function we(_t,Lt){if(h=Lt.getViewerPose(l||o),y=Lt,h!==null){let ne=h.views;_!==null&&(t.setRenderTargetFramebuffer(U,_.framebuffer),t.setRenderTarget(U));let Ht=!1;ne.length!==x.cameras.length&&(x.cameras.length=0,Ht=!0);for(let de=0;de<ne.length;de++){let se=ne[de],Ce=null;if(_!==null)Ce=_.getViewport(se);else{let He=p.getViewSubImage(d,se);Ce=He.viewport,de===0&&(t.setRenderTargetTextures(U,He.colorTexture,d.ignoreDepthValues?void 0:He.depthStencilTexture),t.setRenderTarget(U))}let Qt=E[de];Qt===void 0&&(Qt=new kn,Qt.layers.enable(de),Qt.viewport=new Je,E[de]=Qt),Qt.matrix.fromArray(se.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(se.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),de===0&&(x.matrix.copy(Qt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Ht===!0&&x.cameras.push(Qt)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")){let de=p.getDepthInformation(ne[0]);de&&de.isValid&&de.texture&&A.init(t,de,s.renderState)}}for(let ne=0;ne<C.length;ne++){let Ht=S[ne],ie=C[ne];Ht!==null&&ie!==void 0&&ie.update(Ht,Lt,l||o)}ce&&ce(_t,Lt),Lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Lt}),y=null}let ze=new pu;ze.setAnimationLoop(we),this.setAnimationLoop=function(_t){ce=_t},this.dispose=function(){}}},as=new mi,Jg=new Ke;function Kg(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,du(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,U,C,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),p(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),d(g,u),u.isMeshPhysicalMaterial&&_(g,u,S)):u.isMeshMatcapMaterial?(r(g,u),y(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),A(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,U,C):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Un&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Un&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let U=t.get(u),C=U.envMap,S=U.envMapRotation;C&&(g.envMap.value=C,as.copy(S),as.x*=-1,as.y*=-1,as.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),g.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(as)),g.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,U,C){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*U,g.scale.value=C*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function p(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function _(g,u,U){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Un&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=U.texture,g.transmissionSamplerSize.value.set(U.width,U.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,u){u.matcap&&(g.matcap.value=u.matcap)}function A(g,u){let U=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(U.matrixWorld),g.nearDistance.value=U.shadow.camera.near,g.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(U,C){let S=C.program;n.uniformBlockBinding(U,S)}function l(U,C){let S=s[U.id];S===void 0&&(y(U),S=h(U),s[U.id]=S,U.addEventListener("dispose",g));let W=C.program;n.updateUBOMapping(U,W);let F=t.render.frame;r[U.id]!==F&&(d(U),r[U.id]=F)}function h(U){let C=p();U.__bindingPointIndex=C;let S=i.createBuffer(),W=U.__size,F=U.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,W,F),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,S),S}function p(){for(let U=0;U<a;U++)if(o.indexOf(U)===-1)return o.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(U){let C=s[U.id],S=U.uniforms,W=U.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let F=0,G=S.length;F<G;F++){let J=Array.isArray(S[F])?S[F]:[S[F]];for(let E=0,x=J.length;E<x;E++){let Q=J[E];if(_(Q,F,E,W)===!0){let et=Q.__offset,at=Array.isArray(Q.value)?Q.value:[Q.value],gt=0;for(let St=0;St<at.length;St++){let xt=at[St],It=A(xt);typeof xt=="number"||typeof xt=="boolean"?(Q.__data[0]=xt,i.bufferSubData(i.UNIFORM_BUFFER,et+gt,Q.__data)):xt.isMatrix3?(Q.__data[0]=xt.elements[0],Q.__data[1]=xt.elements[1],Q.__data[2]=xt.elements[2],Q.__data[3]=0,Q.__data[4]=xt.elements[3],Q.__data[5]=xt.elements[4],Q.__data[6]=xt.elements[5],Q.__data[7]=0,Q.__data[8]=xt.elements[6],Q.__data[9]=xt.elements[7],Q.__data[10]=xt.elements[8],Q.__data[11]=0):(xt.toArray(Q.__data,gt),gt+=It.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,et,Q.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(U,C,S,W){let F=U.value,G=C+"_"+S;if(W[G]===void 0)return typeof F=="number"||typeof F=="boolean"?W[G]=F:W[G]=F.clone(),!0;{let J=W[G];if(typeof F=="number"||typeof F=="boolean"){if(J!==F)return W[G]=F,!0}else if(J.equals(F)===!1)return J.copy(F),!0}return!1}function y(U){let C=U.uniforms,S=0,W=16;for(let G=0,J=C.length;G<J;G++){let E=Array.isArray(C[G])?C[G]:[C[G]];for(let x=0,Q=E.length;x<Q;x++){let et=E[x],at=Array.isArray(et.value)?et.value:[et.value];for(let gt=0,St=at.length;gt<St;gt++){let xt=at[gt],It=A(xt),mt=S%W,Vt=mt%It.boundary,Yt=mt+Vt;S+=Vt,Yt!==0&&W-Yt<It.storage&&(S+=W-Yt),et.__data=new Float32Array(It.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=S,S+=It.storage}}}let F=S%W;return F>0&&(S+=W-F),U.__size=S,U.__cache={},this}function A(U){let C={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(C.boundary=4,C.storage=4):U.isVector2?(C.boundary=8,C.storage=8):U.isVector3||U.isColor?(C.boundary=16,C.storage=12):U.isVector4?(C.boundary=16,C.storage=16):U.isMatrix3?(C.boundary=48,C.storage=48):U.isMatrix4?(C.boundary=64,C.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),C}function g(U){let C=U.target;C.removeEventListener("dispose",g);let S=o.indexOf(C.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function u(){for(let U in s)i.deleteBuffer(s[U]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Or=class{constructor(t={}){let{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let y=new Uint32Array(4),A=new Int32Array(4),g=null,u=null,U=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=ni,this.toneMappingExposure=1;let S=this,W=!1,F=0,G=0,J=null,E=-1,x=null,Q=new Je,et=new Je,at=null,gt=new ye(0),St=0,xt=e.width,It=e.height,mt=1,Vt=null,Yt=null,ce=new Je(0,0,xt,It),we=new Je(0,0,xt,It),ze=!1,_t=new Fr,Lt=!1,ne=!1,Ht=new Ke,ie=new Ke,de=new lt,se=new Je,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function He(){return J===null?mt:1}let rt=n;function nn(f,v){return e.getContext(f,v)}try{let f={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ol}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),rt===null){let v="webgl2";if(rt=nn(v,f),rt===null)throw nn(v)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(f){throw console.error("THREE.WebGLRenderer: "+f.message),f}let Re,Jt,ae,Bt,he,z,M,st,vt,wt,yt,re,Gt,qt,Te,Ct,$t,ee,le,Zt,pe,be,ke,it;function Ut(){Re=new p0(rt),Re.init(),be=new qg(rt,Re),Jt=new c0(rt,Re,t,be),ae=new Gg(rt,Re),Jt.reverseDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),Bt=new _0(rt),he=new Pg,z=new Xg(rt,Re,ae,he,Jt,be,Bt),M=new h0(S),st=new d0(S),vt=new Ed(rt),ke=new o0(rt,vt),wt=new m0(rt,vt,Bt,ke),yt=new v0(rt,wt,vt,Bt),le=new x0(rt,Jt,z),Ct=new l0(he),re=new Cg(S,M,st,Re,Jt,ke,Ct),Gt=new Kg(S,he),qt=new Lg,Te=new Bg(Re),ee=new r0(S,M,st,ae,yt,_,c),$t=new Vg(S,yt,Jt),it=new Qg(rt,Bt,Jt,ae),Zt=new a0(rt,Re,Bt),pe=new g0(rt,Re,Bt),Bt.programs=re.programs,S.capabilities=Jt,S.extensions=Re,S.properties=he,S.renderLists=qt,S.shadowMap=$t,S.state=ae,S.info=Bt}Ut();let pt=new qc(S,rt);this.xr=pt,this.getContext=function(){return rt},this.getContextAttributes=function(){return rt.getContextAttributes()},this.forceContextLoss=function(){let f=Re.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=Re.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(f){f!==void 0&&(mt=f,this.setSize(xt,It,!1))},this.getSize=function(f){return f.set(xt,It)},this.setSize=function(f,v,L=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}xt=f,It=v,e.width=Math.floor(f*mt),e.height=Math.floor(v*mt),L===!0&&(e.style.width=f+"px",e.style.height=v+"px"),this.setViewport(0,0,f,v)},this.getDrawingBufferSize=function(f){return f.set(xt*mt,It*mt).floor()},this.setDrawingBufferSize=function(f,v,L){xt=f,It=v,mt=L,e.width=Math.floor(f*L),e.height=Math.floor(v*L),this.setViewport(0,0,f,v)},this.getCurrentViewport=function(f){return f.copy(Q)},this.getViewport=function(f){return f.copy(ce)},this.setViewport=function(f,v,L,N){f.isVector4?ce.set(f.x,f.y,f.z,f.w):ce.set(f,v,L,N),ae.viewport(Q.copy(ce).multiplyScalar(mt).round())},this.getScissor=function(f){return f.copy(we)},this.setScissor=function(f,v,L,N){f.isVector4?we.set(f.x,f.y,f.z,f.w):we.set(f,v,L,N),ae.scissor(et.copy(we).multiplyScalar(mt).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(f){ae.setScissorTest(ze=f)},this.setOpaqueSort=function(f){Vt=f},this.setTransparentSort=function(f){Yt=f},this.getClearColor=function(f){return f.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(f=!0,v=!0,L=!0){let N=0;if(f){let b=!1;if(J!==null){let j=J.texture.format;b=j===dl||j===fl||j===ul}if(b){let j=J.texture.type,tt=j===Ti||j===Ai||j===Ur||j===ir||j===ll||j===hl,ot=ee.getClearColor(),ft=ee.getClearAlpha(),Mt=ot.r,Tt=ot.g,ut=ot.b;tt?(y[0]=Mt,y[1]=Tt,y[2]=ut,y[3]=ft,rt.clearBufferuiv(rt.COLOR,0,y)):(A[0]=Mt,A[1]=Tt,A[2]=ut,A[3]=ft,rt.clearBufferiv(rt.COLOR,0,A))}else N|=rt.COLOR_BUFFER_BIT}v&&(N|=rt.DEPTH_BUFFER_BIT),L&&(N|=rt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),qt.dispose(),Te.dispose(),he.dispose(),M.dispose(),st.dispose(),yt.dispose(),ke.dispose(),it.dispose(),re.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Ss),pt.removeEventListener("sessionend",Wr),wn.stop()};function Et(f){f.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;let f=Bt.autoReset,v=$t.enabled,L=$t.autoUpdate,N=$t.needsUpdate,b=$t.type;Ut(),Bt.autoReset=f,$t.enabled=v,$t.autoUpdate=L,$t.needsUpdate=N,$t.type=b}function Wt(f){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function ve(f){let v=f.target;v.removeEventListener("dispose",ve),Xe(v)}function Xe(f){hn(f),he.remove(f)}function hn(f){let v=he.get(f).programs;v!==void 0&&(v.forEach(function(L){re.releaseProgram(L)}),f.isShaderMaterial&&re.releaseShaderCache(f))}this.renderBufferDirect=function(f,v,L,N,b,j){v===null&&(v=Ce);let tt=b.isMesh&&b.matrixWorld.determinant()<0,ot=B(f,v,L,N,b);ae.setMaterial(N,tt);let ft=L.index,Mt=1;if(N.wireframe===!0){if(ft=wt.getWireframeAttribute(L),ft===void 0)return;Mt=2}let Tt=L.drawRange,ut=L.attributes.position,Xt=Tt.start*Mt,te=(Tt.start+Tt.count)*Mt;j!==null&&(Xt=Math.max(Xt,j.start*Mt),te=Math.min(te,(j.start+j.count)*Mt)),ft!==null?(Xt=Math.max(Xt,0),te=Math.min(te,ft.count)):ut!=null&&(Xt=Math.max(Xt,0),te=Math.min(te,ut.count));let Me=te-Xt;if(Me<0||Me===1/0)return;ke.setup(b,N,ot,L,ft);let zt,Pt=Zt;if(ft!==null&&(zt=vt.get(ft),Pt=pe,Pt.setIndex(zt)),b.isMesh)N.wireframe===!0?(ae.setLineWidth(N.wireframeLinewidth*He()),Pt.setMode(rt.LINES)):Pt.setMode(rt.TRIANGLES);else if(b.isLine){let dt=N.linewidth;dt===void 0&&(dt=1),ae.setLineWidth(dt*He()),b.isLineSegments?Pt.setMode(rt.LINES):b.isLineLoop?Pt.setMode(rt.LINE_LOOP):Pt.setMode(rt.LINE_STRIP)}else b.isPoints?Pt.setMode(rt.POINTS):b.isSprite&&Pt.setMode(rt.TRIANGLES);if(b.isBatchedMesh)if(b._multiDrawInstances!==null)Pt.renderMultiDrawInstances(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount,b._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))Pt.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else{let dt=b._multiDrawStarts,me=b._multiDrawCounts,xe=b._multiDrawCount,je=ft?vt.get(ft).bytesPerElement:1,tn=he.get(N).currentProgram.getUniforms();for(let Ve=0;Ve<xe;Ve++)tn.setValue(rt,"_gl_DrawID",Ve),Pt.render(dt[Ve]/je,me[Ve])}else if(b.isInstancedMesh)Pt.renderInstances(Xt,Me,b.count);else if(L.isInstancedBufferGeometry){let dt=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,me=Math.min(L.instanceCount,dt);Pt.renderInstances(Xt,Me,me)}else Pt.render(Xt,Me)};function Ne(f,v,L){f.transparent===!0&&f.side===Yn&&f.forceSinglePass===!1?(f.side=Un,f.needsUpdate=!0,O(f,v,L),f.side=ii,f.needsUpdate=!0,O(f,v,L),f.side=Yn):O(f,v,L)}this.compile=function(f,v,L=null){L===null&&(L=f),u=Te.get(L),u.init(v),C.push(u),L.traverseVisible(function(b){b.isLight&&b.layers.test(v.layers)&&(u.pushLight(b),b.castShadow&&u.pushShadow(b))}),f!==L&&f.traverseVisible(function(b){b.isLight&&b.layers.test(v.layers)&&(u.pushLight(b),b.castShadow&&u.pushShadow(b))}),u.setupLights();let N=new Set;return f.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let j=b.material;if(j)if(Array.isArray(j))for(let tt=0;tt<j.length;tt++){let ot=j[tt];Ne(ot,L,b),N.add(ot)}else Ne(j,L,b),N.add(j)}),C.pop(),u=null,N},this.compileAsync=function(f,v,L=null){let N=this.compile(f,v,L);return new Promise(b=>{function j(){if(N.forEach(function(tt){he.get(tt).currentProgram.isReady()&&N.delete(tt)}),N.size===0){b(f);return}setTimeout(j,10)}Re.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let In=null;function Ln(f){In&&In(f)}function Ss(){wn.stop()}function Wr(){wn.start()}let wn=new pu;wn.setAnimationLoop(Ln),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(f){In=f,pt.setAnimationLoop(f),f===null?wn.stop():wn.start()},pt.addEventListener("sessionstart",Ss),pt.addEventListener("sessionend",Wr),this.render=function(f,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(v),v=pt.getCamera()),f.isScene===!0&&f.onBeforeRender(S,f,v,J),u=Te.get(f,C.length),u.init(v),C.push(u),ie.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),_t.setFromProjectionMatrix(ie),ne=this.localClippingEnabled,Lt=Ct.init(this.clippingPlanes,ne),g=qt.get(f,U.length),g.init(),U.push(g),pt.enabled===!0&&pt.isPresenting===!0){let j=S.xr.getDepthSensingMesh();j!==null&&bs(j,v,-1/0,S.sortObjects)}bs(f,v,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(Vt,Yt),Qt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Qt&&ee.addToRenderList(g,f),this.info.render.frame++,Lt===!0&&Ct.beginShadows();let L=u.state.shadowsArray;$t.render(L,f,v),Lt===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let N=g.opaque,b=g.transmissive;if(u.setupLights(),v.isArrayCamera){let j=v.cameras;if(b.length>0)for(let tt=0,ot=j.length;tt<ot;tt++){let ft=j[tt];Xr(N,b,f,ft)}Qt&&ee.render(f);for(let tt=0,ot=j.length;tt<ot;tt++){let ft=j[tt];Es(g,f,ft,ft.viewport)}}else b.length>0&&Xr(N,b,f,v),Qt&&ee.render(f),Es(g,f,v);J!==null&&(z.updateMultisampleRenderTarget(J),z.updateRenderTargetMipmap(J)),f.isScene===!0&&f.onAfterRender(S,f,v),ke.resetDefaultState(),E=-1,x=null,C.pop(),C.length>0?(u=C[C.length-1],Lt===!0&&Ct.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,U.pop(),U.length>0?g=U[U.length-1]:g=null};function bs(f,v,L,N){if(f.visible===!1)return;if(f.layers.test(v.layers)){if(f.isGroup)L=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(v);else if(f.isLight)u.pushLight(f),f.castShadow&&u.pushShadow(f);else if(f.isSprite){if(!f.frustumCulled||_t.intersectsSprite(f)){N&&se.setFromMatrixPosition(f.matrixWorld).applyMatrix4(ie);let tt=yt.update(f),ot=f.material;ot.visible&&g.push(f,tt,ot,L,se.z,null)}}else if((f.isMesh||f.isLine||f.isPoints)&&(!f.frustumCulled||_t.intersectsObject(f))){let tt=yt.update(f),ot=f.material;if(N&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),se.copy(f.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),se.copy(tt.boundingSphere.center)),se.applyMatrix4(f.matrixWorld).applyMatrix4(ie)),Array.isArray(ot)){let ft=tt.groups;for(let Mt=0,Tt=ft.length;Mt<Tt;Mt++){let ut=ft[Mt],Xt=ot[ut.materialIndex];Xt&&Xt.visible&&g.push(f,tt,Xt,L,se.z,ut)}}else ot.visible&&g.push(f,tt,ot,L,se.z,null)}}let j=f.children;for(let tt=0,ot=j.length;tt<ot;tt++)bs(j[tt],v,L,N)}function Es(f,v,L,N){let b=f.opaque,j=f.transmissive,tt=f.transparent;u.setupLightsView(L),Lt===!0&&Ct.setGlobalState(S.clippingPlanes,L),N&&ae.viewport(Q.copy(N)),b.length>0&&m(b,v,L),j.length>0&&m(j,v,L),tt.length>0&&m(tt,v,L),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Xr(f,v,L,N){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[N.id]===void 0&&(u.state.transmissionRenderTarget[N.id]=new si(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?ys:Ti,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));let j=u.state.transmissionRenderTarget[N.id],tt=N.viewport||Q;j.setSize(tt.z,tt.w);let ot=S.getRenderTarget();S.setRenderTarget(j),S.getClearColor(gt),St=S.getClearAlpha(),St<1&&S.setClearColor(16777215,.5),S.clear(),Qt&&ee.render(L);let ft=S.toneMapping;S.toneMapping=ni;let Mt=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),u.setupLightsView(N),Lt===!0&&Ct.setGlobalState(S.clippingPlanes,N),m(f,L,N),z.updateMultisampleRenderTarget(j),z.updateRenderTargetMipmap(j),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ut=0,Xt=v.length;ut<Xt;ut++){let te=v[ut],Me=te.object,zt=te.geometry,Pt=te.material,dt=te.group;if(Pt.side===Yn&&Me.layers.test(N.layers)){let me=Pt.side;Pt.side=Un,Pt.needsUpdate=!0,T(Me,L,N,zt,Pt,dt),Pt.side=me,Pt.needsUpdate=!0,Tt=!0}}Tt===!0&&(z.updateMultisampleRenderTarget(j),z.updateRenderTargetMipmap(j))}S.setRenderTarget(ot),S.setClearColor(gt,St),Mt!==void 0&&(N.viewport=Mt),S.toneMapping=ft}function m(f,v,L){let N=v.isScene===!0?v.overrideMaterial:null;for(let b=0,j=f.length;b<j;b++){let tt=f[b],ot=tt.object,ft=tt.geometry,Mt=N===null?tt.material:N,Tt=tt.group;ot.layers.test(L.layers)&&T(ot,v,L,ft,Mt,Tt)}}function T(f,v,L,N,b,j){f.onBeforeRender(S,v,L,N,b,j),f.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),b.onBeforeRender(S,v,L,N,f,j),b.transparent===!0&&b.side===Yn&&b.forceSinglePass===!1?(b.side=Un,b.needsUpdate=!0,S.renderBufferDirect(L,v,N,b,f,j),b.side=ii,b.needsUpdate=!0,S.renderBufferDirect(L,v,N,b,f,j),b.side=Yn):S.renderBufferDirect(L,v,N,b,f,j),f.onAfterRender(S,v,L,N,b,j)}function O(f,v,L){v.isScene!==!0&&(v=Ce);let N=he.get(f),b=u.state.lights,j=u.state.shadowsArray,tt=b.state.version,ot=re.getParameters(f,b.state,j,v,L),ft=re.getProgramCacheKey(ot),Mt=N.programs;N.environment=f.isMeshStandardMaterial?v.environment:null,N.fog=v.fog,N.envMap=(f.isMeshStandardMaterial?st:M).get(f.envMap||N.environment),N.envMapRotation=N.environment!==null&&f.envMap===null?v.environmentRotation:f.envMapRotation,Mt===void 0&&(f.addEventListener("dispose",ve),Mt=new Map,N.programs=Mt);let Tt=Mt.get(ft);if(Tt!==void 0){if(N.currentProgram===Tt&&N.lightsStateVersion===tt)return R(f,ot),Tt}else ot.uniforms=re.getUniforms(f),f.onBeforeCompile(ot,S),Tt=re.acquireProgram(ot,ft),Mt.set(ft,Tt),N.uniforms=ot.uniforms;let ut=N.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(ut.clippingPlanes=Ct.uniform),R(f,ot),N.needsLights=$(f),N.lightsStateVersion=tt,N.needsLights&&(ut.ambientLightColor.value=b.state.ambient,ut.lightProbe.value=b.state.probe,ut.directionalLights.value=b.state.directional,ut.directionalLightShadows.value=b.state.directionalShadow,ut.spotLights.value=b.state.spot,ut.spotLightShadows.value=b.state.spotShadow,ut.rectAreaLights.value=b.state.rectArea,ut.ltc_1.value=b.state.rectAreaLTC1,ut.ltc_2.value=b.state.rectAreaLTC2,ut.pointLights.value=b.state.point,ut.pointLightShadows.value=b.state.pointShadow,ut.hemisphereLights.value=b.state.hemi,ut.directionalShadowMap.value=b.state.directionalShadowMap,ut.directionalShadowMatrix.value=b.state.directionalShadowMatrix,ut.spotShadowMap.value=b.state.spotShadowMap,ut.spotLightMatrix.value=b.state.spotLightMatrix,ut.spotLightMap.value=b.state.spotLightMap,ut.pointShadowMap.value=b.state.pointShadowMap,ut.pointShadowMatrix.value=b.state.pointShadowMatrix),N.currentProgram=Tt,N.uniformsList=null,Tt}function H(f){if(f.uniformsList===null){let v=f.currentProgram.getUniforms();f.uniformsList=js.seqWithValue(v.seq,f.uniforms)}return f.uniformsList}function R(f,v){let L=he.get(f);L.outputColorSpace=v.outputColorSpace,L.batching=v.batching,L.batchingColor=v.batchingColor,L.instancing=v.instancing,L.instancingColor=v.instancingColor,L.instancingMorph=v.instancingMorph,L.skinning=v.skinning,L.morphTargets=v.morphTargets,L.morphNormals=v.morphNormals,L.morphColors=v.morphColors,L.morphTargetsCount=v.morphTargetsCount,L.numClippingPlanes=v.numClippingPlanes,L.numIntersection=v.numClipIntersection,L.vertexAlphas=v.vertexAlphas,L.vertexTangents=v.vertexTangents,L.toneMapping=v.toneMapping}function B(f,v,L,N,b){v.isScene!==!0&&(v=Ce),z.resetTextureUnits();let j=v.fog,tt=N.isMeshStandardMaterial?v.environment:null,ot=J===null?S.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:dr,ft=(N.isMeshStandardMaterial?st:M).get(N.envMap||tt),Mt=N.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,Tt=!!L.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),ut=!!L.morphAttributes.position,Xt=!!L.morphAttributes.normal,te=!!L.morphAttributes.color,Me=ni;N.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Me=S.toneMapping);let zt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Pt=zt!==void 0?zt.length:0,dt=he.get(N),me=u.state.lights;if(Lt===!0&&(ne===!0||f!==x)){let qe=f===x&&N.id===E;Ct.setState(N,f,qe)}let xe=!1;N.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==me.state.version||dt.outputColorSpace!==ot||b.isBatchedMesh&&dt.batching===!1||!b.isBatchedMesh&&dt.batching===!0||b.isBatchedMesh&&dt.batchingColor===!0&&b.colorTexture===null||b.isBatchedMesh&&dt.batchingColor===!1&&b.colorTexture!==null||b.isInstancedMesh&&dt.instancing===!1||!b.isInstancedMesh&&dt.instancing===!0||b.isSkinnedMesh&&dt.skinning===!1||!b.isSkinnedMesh&&dt.skinning===!0||b.isInstancedMesh&&dt.instancingColor===!0&&b.instanceColor===null||b.isInstancedMesh&&dt.instancingColor===!1&&b.instanceColor!==null||b.isInstancedMesh&&dt.instancingMorph===!0&&b.morphTexture===null||b.isInstancedMesh&&dt.instancingMorph===!1&&b.morphTexture!==null||dt.envMap!==ft||N.fog===!0&&dt.fog!==j||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==Ct.numPlanes||dt.numIntersection!==Ct.numIntersection)||dt.vertexAlphas!==Mt||dt.vertexTangents!==Tt||dt.morphTargets!==ut||dt.morphNormals!==Xt||dt.morphColors!==te||dt.toneMapping!==Me||dt.morphTargetsCount!==Pt)&&(xe=!0):(xe=!0,dt.__version=N.version);let je=dt.currentProgram;xe===!0&&(je=O(N,v,b));let tn=!1,Ve=!1,pn=!1,Le=je.getUniforms(),Ye=dt.uniforms;if(ae.useProgram(je.program)&&(tn=!0,Ve=!0,pn=!0),N.id!==E&&(E=N.id,Ve=!0),tn||x!==f){ae.buffers.depth.getReversed()?(Ht.copy(f.projectionMatrix),ed(Ht),nd(Ht),Le.setValue(rt,"projectionMatrix",Ht)):Le.setValue(rt,"projectionMatrix",f.projectionMatrix),Le.setValue(rt,"viewMatrix",f.matrixWorldInverse);let gn=Le.map.cameraPosition;gn!==void 0&&gn.setValue(rt,de.setFromMatrixPosition(f.matrixWorld)),Jt.logarithmicDepthBuffer&&Le.setValue(rt,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Le.setValue(rt,"isOrthographic",f.isOrthographicCamera===!0),x!==f&&(x=f,Ve=!0,pn=!0)}if(b.isSkinnedMesh){Le.setOptional(rt,b,"bindMatrix"),Le.setOptional(rt,b,"bindMatrixInverse");let qe=b.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Le.setValue(rt,"boneTexture",qe.boneTexture,z))}b.isBatchedMesh&&(Le.setOptional(rt,b,"batchingTexture"),Le.setValue(rt,"batchingTexture",b._matricesTexture,z),Le.setOptional(rt,b,"batchingIdTexture"),Le.setValue(rt,"batchingIdTexture",b._indirectTexture,z),Le.setOptional(rt,b,"batchingColorTexture"),b._colorsTexture!==null&&Le.setValue(rt,"batchingColorTexture",b._colorsTexture,z));let mn=L.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&le.update(b,L,je),(Ve||dt.receiveShadow!==b.receiveShadow)&&(dt.receiveShadow=b.receiveShadow,Le.setValue(rt,"receiveShadow",b.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(Ye.envMap.value=ft,Ye.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&v.environment!==null&&(Ye.envMapIntensity.value=v.environmentIntensity),Ve&&(Le.setValue(rt,"toneMappingExposure",S.toneMappingExposure),dt.needsLights&&I(Ye,pn),j&&N.fog===!0&&Gt.refreshFogUniforms(Ye,j),Gt.refreshMaterialUniforms(Ye,N,mt,It,u.state.transmissionRenderTarget[f.id]),js.upload(rt,H(dt),Ye,z)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(js.upload(rt,H(dt),Ye,z),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Le.setValue(rt,"center",b.center),Le.setValue(rt,"modelViewMatrix",b.modelViewMatrix),Le.setValue(rt,"normalMatrix",b.normalMatrix),Le.setValue(rt,"modelMatrix",b.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){let qe=N.uniformsGroups;for(let gn=0,Xn=qe.length;gn<Xn;gn++){let Zi=qe[gn];it.update(Zi,je),it.bind(Zi,je)}}return je}function I(f,v){f.ambientLightColor.needsUpdate=v,f.lightProbe.needsUpdate=v,f.directionalLights.needsUpdate=v,f.directionalLightShadows.needsUpdate=v,f.pointLights.needsUpdate=v,f.pointLightShadows.needsUpdate=v,f.spotLights.needsUpdate=v,f.spotLightShadows.needsUpdate=v,f.rectAreaLights.needsUpdate=v,f.hemisphereLights.needsUpdate=v}function $(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(f,v,L){he.get(f.texture).__webglTexture=v,he.get(f.depthTexture).__webglTexture=L;let N=he.get(f);N.__hasExternalTextures=!0,N.__autoAllocateDepthBuffer=L===void 0,N.__autoAllocateDepthBuffer||Re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(f,v){let L=he.get(f);L.__webglFramebuffer=v,L.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(f,v=0,L=0){J=f,F=v,G=L;let N=!0,b=null,j=!1,tt=!1;if(f){let ft=he.get(f);if(ft.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(rt.FRAMEBUFFER,null),N=!1;else if(ft.__webglFramebuffer===void 0)z.setupRenderTarget(f);else if(ft.__hasExternalTextures)z.rebindTextures(f,he.get(f.texture).__webglTexture,he.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let ut=f.depthTexture;if(ft.__boundDepthTexture!==ut){if(ut!==null&&he.has(ut)&&(f.width!==ut.image.width||f.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(f)}}let Mt=f.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(tt=!0);let Tt=he.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(Tt[v])?b=Tt[v][L]:b=Tt[v],j=!0):f.samples>0&&z.useMultisampledRTT(f)===!1?b=he.get(f).__webglMultisampledFramebuffer:Array.isArray(Tt)?b=Tt[L]:b=Tt,Q.copy(f.viewport),et.copy(f.scissor),at=f.scissorTest}else Q.copy(ce).multiplyScalar(mt).floor(),et.copy(we).multiplyScalar(mt).floor(),at=ze;if(ae.bindFramebuffer(rt.FRAMEBUFFER,b)&&N&&ae.drawBuffers(f,b),ae.viewport(Q),ae.scissor(et),ae.setScissorTest(at),j){let ft=he.get(f.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_CUBE_MAP_POSITIVE_X+v,ft.__webglTexture,L)}else if(tt){let ft=he.get(f.texture),Mt=v||0;rt.framebufferTextureLayer(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,ft.__webglTexture,L||0,Mt)}E=-1},this.readRenderTargetPixels=function(f,v,L,N,b,j,tt){if(!(f&&f.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=he.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&tt!==void 0&&(ot=ot[tt]),ot){ae.bindFramebuffer(rt.FRAMEBUFFER,ot);try{let ft=f.texture,Mt=ft.format,Tt=ft.type;if(!Jt.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=f.width-N&&L>=0&&L<=f.height-b&&rt.readPixels(v,L,N,b,be.convert(Mt),be.convert(Tt),j)}finally{let ft=J!==null?he.get(J).__webglFramebuffer:null;ae.bindFramebuffer(rt.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(f,v,L,N,b,j,tt){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=he.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&tt!==void 0&&(ot=ot[tt]),ot){let ft=f.texture,Mt=ft.format,Tt=ft.type;if(!Jt.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(v>=0&&v<=f.width-N&&L>=0&&L<=f.height-b){ae.bindFramebuffer(rt.FRAMEBUFFER,ot);let ut=rt.createBuffer();rt.bindBuffer(rt.PIXEL_PACK_BUFFER,ut),rt.bufferData(rt.PIXEL_PACK_BUFFER,j.byteLength,rt.STREAM_READ),rt.readPixels(v,L,N,b,be.convert(Mt),be.convert(Tt),0);let Xt=J!==null?he.get(J).__webglFramebuffer:null;ae.bindFramebuffer(rt.FRAMEBUFFER,Xt);let te=rt.fenceSync(rt.SYNC_GPU_COMMANDS_COMPLETE,0);return rt.flush(),await td(rt,te,4),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,ut),rt.getBufferSubData(rt.PIXEL_PACK_BUFFER,0,j),rt.deleteBuffer(ut),rt.deleteSync(te),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(f,v=null,L=0){f.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),v=arguments[0]||null,f=arguments[1]);let N=Math.pow(2,-L),b=Math.floor(f.image.width*N),j=Math.floor(f.image.height*N),tt=v!==null?v.x:0,ot=v!==null?v.y:0;z.setTexture2D(f,0),rt.copyTexSubImage2D(rt.TEXTURE_2D,L,0,0,tt,ot,b,j),ae.unbindTexture()},this.copyTextureToTexture=function(f,v,L=null,N=null,b=0){f.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),N=arguments[0]||null,f=arguments[1],v=arguments[2],b=arguments[3]||0,L=null);let j,tt,ot,ft,Mt,Tt,ut,Xt,te,Me=f.isCompressedTexture?f.mipmaps[b]:f.image;L!==null?(j=L.max.x-L.min.x,tt=L.max.y-L.min.y,ot=L.isBox3?L.max.z-L.min.z:1,ft=L.min.x,Mt=L.min.y,Tt=L.isBox3?L.min.z:0):(j=Me.width,tt=Me.height,ot=Me.depth||1,ft=0,Mt=0,Tt=0),N!==null?(ut=N.x,Xt=N.y,te=N.z):(ut=0,Xt=0,te=0);let zt=be.convert(v.format),Pt=be.convert(v.type),dt;v.isData3DTexture?(z.setTexture3D(v,0),dt=rt.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(z.setTexture2DArray(v,0),dt=rt.TEXTURE_2D_ARRAY):(z.setTexture2D(v,0),dt=rt.TEXTURE_2D),rt.pixelStorei(rt.UNPACK_FLIP_Y_WEBGL,v.flipY),rt.pixelStorei(rt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),rt.pixelStorei(rt.UNPACK_ALIGNMENT,v.unpackAlignment);let me=rt.getParameter(rt.UNPACK_ROW_LENGTH),xe=rt.getParameter(rt.UNPACK_IMAGE_HEIGHT),je=rt.getParameter(rt.UNPACK_SKIP_PIXELS),tn=rt.getParameter(rt.UNPACK_SKIP_ROWS),Ve=rt.getParameter(rt.UNPACK_SKIP_IMAGES);rt.pixelStorei(rt.UNPACK_ROW_LENGTH,Me.width),rt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,Me.height),rt.pixelStorei(rt.UNPACK_SKIP_PIXELS,ft),rt.pixelStorei(rt.UNPACK_SKIP_ROWS,Mt),rt.pixelStorei(rt.UNPACK_SKIP_IMAGES,Tt);let pn=f.isDataArrayTexture||f.isData3DTexture,Le=v.isDataArrayTexture||v.isData3DTexture;if(f.isRenderTargetTexture||f.isDepthTexture){let Ye=he.get(f),mn=he.get(v),qe=he.get(Ye.__renderTarget),gn=he.get(mn.__renderTarget);ae.bindFramebuffer(rt.READ_FRAMEBUFFER,qe.__webglFramebuffer),ae.bindFramebuffer(rt.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let Xn=0;Xn<ot;Xn++)pn&&rt.framebufferTextureLayer(rt.READ_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,he.get(f).__webglTexture,b,Tt+Xn),f.isDepthTexture?(Le&&rt.framebufferTextureLayer(rt.DRAW_FRAMEBUFFER,rt.COLOR_ATTACHMENT0,he.get(v).__webglTexture,b,te+Xn),rt.blitFramebuffer(ft,Mt,j,tt,ut,Xt,j,tt,rt.DEPTH_BUFFER_BIT,rt.NEAREST)):Le?rt.copyTexSubImage3D(dt,b,ut,Xt,te+Xn,ft,Mt,j,tt):rt.copyTexSubImage2D(dt,b,ut,Xt,te+Xn,ft,Mt,j,tt);ae.bindFramebuffer(rt.READ_FRAMEBUFFER,null),ae.bindFramebuffer(rt.DRAW_FRAMEBUFFER,null)}else Le?f.isDataTexture||f.isData3DTexture?rt.texSubImage3D(dt,b,ut,Xt,te,j,tt,ot,zt,Pt,Me.data):v.isCompressedArrayTexture?rt.compressedTexSubImage3D(dt,b,ut,Xt,te,j,tt,ot,zt,Me.data):rt.texSubImage3D(dt,b,ut,Xt,te,j,tt,ot,zt,Pt,Me):f.isDataTexture?rt.texSubImage2D(rt.TEXTURE_2D,b,ut,Xt,j,tt,zt,Pt,Me.data):f.isCompressedTexture?rt.compressedTexSubImage2D(rt.TEXTURE_2D,b,ut,Xt,Me.width,Me.height,zt,Me.data):rt.texSubImage2D(rt.TEXTURE_2D,b,ut,Xt,j,tt,zt,Pt,Me);rt.pixelStorei(rt.UNPACK_ROW_LENGTH,me),rt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,xe),rt.pixelStorei(rt.UNPACK_SKIP_PIXELS,je),rt.pixelStorei(rt.UNPACK_SKIP_ROWS,tn),rt.pixelStorei(rt.UNPACK_SKIP_IMAGES,Ve),b===0&&v.generateMipmaps&&rt.generateMipmap(dt),ae.unbindTexture()},this.copyTextureToTexture3D=function(f,v,L=null,N=null,b=0){return f.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),L=arguments[0]||null,N=arguments[1]||null,f=arguments[2],v=arguments[3],b=arguments[4]||0),Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(f,v,L,N,b)},this.initRenderTarget=function(f){he.get(f).__webglFramebuffer===void 0&&z.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?z.setTextureCube(f,0):f.isData3DTexture?z.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?z.setTexture2DArray(f,0):z.setTexture2D(f,0),ae.unbindTexture()},this.resetState=function(){F=0,G=0,J=null,ae.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var lr=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hr=class extends Wn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Gn,h=Gn,p,d){super(null,o,a,c,l,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new Ke,Yh=new Ke,wo=[],Zh=new Ri,jg=new Ke,Rr=new Mn,Cr=new ps,_s=class extends Mn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Zh.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Cr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Yh.multiplyMatrices(n,Ys),Rr.matrixWorld=Yh,Rr.raycast(t,wo);for(let o=0,a=wo.length;o<a;o++){let c=wo[o];c.instanceId=r,c.object=this,e.push(c)}wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,zr,pi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Go=class i extends En{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new lt,h=new Pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){let _=n+p/e*s;l.x=t*Math.cos(_),l.y=t*Math.sin(_),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new cn(o,3)),this.setAttribute("normal",new cn(a,3)),this.setAttribute("uv",new cn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Yc=class i extends En{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new cn(r,3)),this.setAttribute("normal",new cn(r.slice(),3)),this.setAttribute("uv",new cn(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(U){let C=new lt,S=new lt,W=new lt;for(let F=0;F<e.length;F+=3)_(e[F+0],C),_(e[F+1],S),_(e[F+2],W),c(C,S,W,U)}function c(U,C,S,W){let F=W+1,G=[];for(let J=0;J<=F;J++){G[J]=[];let E=U.clone().lerp(S,J/F),x=C.clone().lerp(S,J/F),Q=F-J;for(let et=0;et<=Q;et++)et===0&&J===F?G[J][et]=E:G[J][et]=E.clone().lerp(x,et/Q)}for(let J=0;J<F;J++)for(let E=0;E<2*(F-J)-1;E++){let x=Math.floor(E/2);E%2===0?(d(G[J][x+1]),d(G[J+1][x]),d(G[J][x])):(d(G[J][x+1]),d(G[J+1][x+1]),d(G[J+1][x]))}}function l(U){let C=new lt;for(let S=0;S<r.length;S+=3)C.x=r[S+0],C.y=r[S+1],C.z=r[S+2],C.normalize().multiplyScalar(U),r[S+0]=C.x,r[S+1]=C.y,r[S+2]=C.z}function h(){let U=new lt;for(let C=0;C<r.length;C+=3){U.x=r[C+0],U.y=r[C+1],U.z=r[C+2];let S=g(U)/2/Math.PI+.5,W=u(U)/Math.PI+.5;o.push(S,1-W)}y(),p()}function p(){for(let U=0;U<o.length;U+=6){let C=o[U+0],S=o[U+2],W=o[U+4],F=Math.max(C,S,W),G=Math.min(C,S,W);F>.9&&G<.1&&(C<.2&&(o[U+0]+=1),S<.2&&(o[U+2]+=1),W<.2&&(o[U+4]+=1))}}function d(U){r.push(U.x,U.y,U.z)}function _(U,C){let S=U*3;C.x=t[S+0],C.y=t[S+1],C.z=t[S+2]}function y(){let U=new lt,C=new lt,S=new lt,W=new lt,F=new Pe,G=new Pe,J=new Pe;for(let E=0,x=0;E<r.length;E+=9,x+=6){U.set(r[E+0],r[E+1],r[E+2]),C.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),F.set(o[x+0],o[x+1]),G.set(o[x+2],o[x+3]),J.set(o[x+4],o[x+5]),W.copy(U).add(C).add(S).divideScalar(3);let Q=g(W);A(F,x+0,U,Q),A(G,x+2,C,Q),A(J,x+4,S,Q)}}function A(U,C,S,W){W<0&&U.x===1&&(o[C]=U.x-1),S.x===0&&S.z===0&&(o[C]=W/2/Math.PI+.5)}function g(U){return Math.atan2(U.z,-U.x)}function u(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Wo=class i extends Yc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ur=class extends ms{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function To(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function t_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zc=class extends fr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:r=t,a=2*e-n;break;case jl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ql:o=t,c=2*n-e;break;case jl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,_=this._weightNext,y=(n-e)/(s-e),A=y*y,g=A*y,u=-d*g+2*d*A-d*y,U=(1+d)*g+(-1.5-2*d)*A+(-.5+d)*y+1,C=(-1-_)*g+(1.5+_)*A+.5*y,S=_*g-_*A;for(let W=0;W!==a;++W)r[W]=u*o[h+W]+U*o[l+W]+C*o[c+W]+S*o[p+W];return r}},$c=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),p=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*p+o[c+d]*h;return r}},Jc=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=To(e,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:To(t.times,Array),values:To(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case Rc:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&t_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,d=p-n,_=p+n;for(let y=0;y!==n;++y){let A=e[p+y];if(A!==e[d+y]||A!==e[_+y]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,d=o*n;for(let _=0;_!==n;++_)e[d+_]=e[p+_]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Rc;var xs=class extends ri{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Lo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends ri{};Kc.prototype.ValueTypeName="color";var Qc=class extends ri{};Qc.prototype.ValueTypeName="number";var jc=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Xi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xo=class extends ri{InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ri{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Lo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends ri{};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=l.length;p<d;p+=2){let _=l[p],y=l[p+1];if(_.global&&(_.lastIndex=0),_.test(h))return y}return null}}},e_=new el,nl=class{constructor(t){this.manager=t!==void 0?t:e_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var qo=class extends Cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Yo=class extends qo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ga=new Ke,$h=new lt,Jh=new lt,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$h.setFromMatrixPosition(t.matrixWorld),e.position.copy($h),Jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jh),e.updateMatrixWorld(),Ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var sl=class extends il{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new sl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zo=class extends En{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ml="\\[\\]\\.:\\/",n_=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",i_="[^"+ml.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",gl),r_=/(WCOD+)?/.source.replace("WCOD",i_),o_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),a_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),c_=new RegExp("^"+s_+r_+o_+a_+"$"),l_=["material","materials","bones","map"],rl=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(t){let e=c_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=rl;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ol);var _l=48*Math.PI/180,xl=new lt(-.64,.72,.46).normalize();function vl(i,t=!1){let e=new Br(t?10336488:16773074,t?.9:2.6);e.position.copy(xl);let n=new Yo(t?3229803:12637426,t?1776934:15978912,t?.9:1.75),s=new Br(16773340,t?.1:.6);return s.position.set(.35,.21,1),i.add(e,e.target,n,s,s.target),{sole:e,cielo:n,fronte:s}}var h_=[0,2,4,7,9],yl=i=>146.83*2**((h_[(i%5+5)%5]+12*Math.floor(i/5))/12),yu="valle_suono",Vr=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));function u_(i,t){let e=i.sampleRate,n=Math.floor(e*t),s=Math.floor(e*.6),r=i.createBuffer(2,n,e),o=20261207;for(let a=0;a<2;a++){let c=r.getChannelData(a),l=new Float32Array(n+s),h=0,p=0,d=0;for(let _=0;_<n+s;_++){o=o*16807%2147483647;let y=o/10737418235e-1-1;h=.99765*h+y*.099046,p=.963*p+y*.2965164,d=.57*d+y*1.0526913,l[_]=(h+p+d+y*.1848)*.16}for(let _=0;_<n;_++){let y=_/s;c[_]=_<s?l[_]*Math.sqrt(y)+l[n+_]*Math.sqrt(1-y):l[_]}}return r}function f_(i){let t=i.sampleRate,e=Math.floor(t*6.3),n=i.createBuffer(2,e,t);for(let s=0;s<2;s++){let r=n.getChannelData(s),o=s?4310:3980,a=s?.9:.7;for(let c=0;c*a<6;c++)for(let l=0;l<3;l++){let h=c*a+l*.052+(s?.21:0),p=Math.floor(h*t),d=Math.floor(.034*t);if(!(c%7===5||p+d>=e))for(let _=0;_<d;_++)r[p+_]+=Math.sin(Math.PI*_/d)**2*Math.sin(2*Math.PI*o*_/t)*(.8+.1*l)}}return n}function d_(i,t){let e=u_(i,7.3),n=(W,F)=>{let G=i.createGain();return G.gain.value=W,G.connect(F),G},s=(W,F,G,J)=>{let E=i.createBiquadFilter();return E.type=W,E.frequency.value=F,E.Q.value=G,E.connect(J),E},r=(W,F,G=1,J=0)=>{let E=i.createBufferSource();return E.buffer=W,E.loop=!0,E.playbackRate.value=G,E.connect(F),E.start(0,J),E},o=(W,F,G)=>{let J=i.createOscillator(),E=n(F,G);J.frequency.value=W,J.connect(E),J.start()},a={};{a.vento=n(0,t);let W=n(.68,a.vento),F=s("bandpass",380,.7,W);o(.071,.2,W.gain),o(.187,.1,W.gain),o(.053,130,F.frequency),r(e,F,.8)}{a.fiume=n(0,t);let W=s("bandpass",1150,.6,n(.5,a.fiume)),F=[[330,.61,1.43,4.1],[540,.97,2.3,.6],[830,.43,1.87,2.9]];o(.21,200,W.frequency),r(e,W,1.13,1.7);for(let[G,J,E,x]of F){let Q=n(.4,a.fiume);o(J,.15,Q.gain),o(E,.12,Q.gain),r(e,s("bandpass",G,2,Q),.94+G/9e3,x)}}{a.mare=n(0,t);let W=n(.55,a.mare),F=s("lowpass",900,.3,s("highpass",150,.5,W));o(.125,.4,W.gain),o(.125,420,F.frequency),r(e,F,.9,3)}a.grilli=n(0,t),r(f_(i),a.grilli);let c=W=>{if(!i.createStereoPanner)return t;let F=i.createStereoPanner();return F.pan.value=Vr(W,-.8,.8),F.connect(t),F},l=(W,F,G,J,E,x="sine",Q=.003)=>{let et=i.createOscillator(),at=i.createGain();return et.type=x,et.frequency.setValueAtTime(F,W),at.gain.setValueAtTime(0,W),at.gain.linearRampToValueAtTime(G,W+Q),at.gain.exponentialRampToValueAtTime(1e-4,W+Q+J),et.connect(at),at.connect(E),et.start(W),et.stop(W+Q+J+.05),et},h=(W,F,G,J,E,x,Q=.002)=>{let et=i.createBufferSource(),at=i.createGain(),gt=s("bandpass",F,G,at);et.buffer=e,at.gain.setValueAtTime(0,W),at.gain.linearRampToValueAtTime(J,W+Q),at.gain.exponentialRampToValueAtTime(1e-4,W+Q+E),at.connect(x),et.connect(gt),et.start(W,Math.random()*5),et.stop(W+Q+E+.05)},p={martello(W,F,G,J=0){let E=c(G),x=yl(10+J);l(W,x,.5*F,.2,E),l(W,x*2.76,.2*F,.1,E),l(W,x*5.4,.07*F,.05,E),h(W,2600,1.2,.5*F,.018,E)},bolla(W,F,G){let J=Math.random(),E=380*2**(2.2*J);l(W,E,F*(1-.5*J),.1-.06*J,c(G)).frequency.exponentialRampToValueAtTime(E*(1.25+.4*Math.random()),W+.1-.05*J)},uccello(W,F,G){let J=c(G),E=2700+1500*Math.random(),x=2+Math.floor(Math.random()*5),Q=Math.random()<.5,et=.05+.05*Math.random();for(let at=0;at<x;at++){let gt=W+at*et*(1.5+.2*Math.random()),St=E*(1+.07*(at%2));l(gt,St*(Q?1.25:.85),F*(.6+.4*Math.random()),et,J,"sine",.01).frequency.exponentialRampToValueAtTime(St*(Q?.85:1.2),gt+et)}},gabbiano(W,F,G){let J=s("bandpass",1700,.8,c(G)),E=2+Math.floor(Math.random()*3),x=1250+250*Math.random();for(let Q=0;Q<E;Q++){let et=W+Q*(.34+.03*Q),at=l(et,x,F*(1-.18*Q),.26,J,"triangle",.04);at.frequency.linearRampToValueAtTime(x*1.42,et+.07),at.frequency.exponentialRampToValueAtTime(x*.82,et+.3)}},fischio(W,F,G){let J=c(G);for(let[E,x]of[[0,.35],[.55,1.1]]){for(let Q of[10,12,13]){let et=yl(Q),at=i.createOscillator(),gt=i.createGain();at.type="triangle",at.frequency.setValueAtTime(et*.94,W+E),at.frequency.linearRampToValueAtTime(et,W+E+.1),gt.gain.setValueAtTime(0,W+E),gt.gain.linearRampToValueAtTime(.3*F,W+E+.06),gt.gain.setValueAtTime(.3*F,W+E+x*.7),gt.gain.linearRampToValueAtTime(0,W+E+x),at.connect(gt),gt.connect(J),at.start(W+E),at.stop(W+E+x+.05)}h(W+E,1500,.8,.5*F,x,J,.05)}},campana(W,F,G){let J=c(G),E=yl(5);for(let x=0;x<3;x++)[[.5,.4,5],[1,.6,4],[1.19,.4,2.8],[1.5,.22,2.2],[2,.42,1.9],[2.51,.16,1.2],[3.01,.12,.8],[4.1,.08,.5]].forEach(([Q,et,at])=>l(W+x*1.7,E*Q,et*F*(1-.15*x),at,J,"sine",.004))}},d=0,_=0,y=0,A=0,g=[],u=(W,F,G,J=i.currentTime+.03,E)=>{g=g.filter(x=>x>J-1.2),!(g.length>=9||F<.002)&&(W!=="bolla"&&g.push(J),p[W](J,F,G,E))},U={k:1,fiume:99,mare:99,alto:0,lavoro:0,mese:5,corre:!1};function C(W,F){U=W;let G=Vr((Math.log2(Math.max(1,W.k))+.7)/2.6),J=[0,0,0,0,.15,.7,1,1,.45,0,0,0][W.mese]||0,E=(x,Q)=>{F?x.gain.value=Q:x.gain.setTargetAtTime(Q,i.currentTime,.7)};U.vF=G*Math.exp(-Math.max(0,W.fiume)/9),U.vM=(.25+.75*G)*Math.exp(-Math.max(0,W.mare)/16),E(a.vento,.25+.07*(1-G)+.42*Vr((W.alto-2.5)/7)*(.4+.6*G)),E(a.fiume,.36*U.vF),E(a.mare,.62*U.vM),E(a.grilli,.075*J*G*(1-.8*Math.exp(-Math.max(0,W.mare)/5))*(W.alto>8?.2:1))}function S(W){for(_<i.currentTime&&(_=i.currentTime+.05);_<W;_+=.3125,d++){let F=_,G=Vr((Math.log2(Math.max(1,U.k))+.7)/2.6);if(U.vF>.15)for(let J=0;J<5;J++)Math.random()<.8*U.vF&&u("bolla",.32*U.vF*(.65+.35*Math.sin(F*1.9)*Math.sin(F*.7))*Math.random()**2,Math.random()*1.2-.6,F+Math.random()*.3);if(U.corre&&U.lavoro>.2){let J=Vr(.1+.05*U.lavoro,0,.5)*[1,.35,.8,.35,.9,.35,.8,.6][d%8],E=0;for(let x=0;x<4;x++)Math.sin(F*.37+x*1.9)>-.1&&Math.random()<J*(x<1+U.lavoro/2?.75:0)&&u("martello",(.035+.075*G)*(.55+.45*Math.random()),[-.45,.3,.6,-.15][x]+(U.pan||0),F+E++*(.05+.04*Math.random())+.012*Math.random(),[0,2,3,-1][x])}if(F>A){let J=[.1,.25,.8,1,1,.8,.35,.25,.5,.4,.15,.1][U.mese]||0;if(A&&G>.25&&U.alto<6&&U.mare>4&&Math.random()<J){let E=Math.random()*1.4-.7;u("uccello",.03*G*(.4+.6*Math.random()),E,F),Math.random()<.4&&u("uccello",.014*G,-E,F+.7+.5*Math.random())}A=F+1.5+5*Math.random()}U.vM>.25&&F>y&&(y&&u("gabbiano",.16*U.vM,Math.random()*1.4-.7,F),y=F+5+15*Math.random())}}return{segue:C,batti:S,fatto:u,L:a}}var Hr=(()=>{if(typeof window>"u")return null;if(window.Suono&&window.Suono.segue)return window.Suono;let i=null,t=null,e=!1,n=null,s=0,r=null,o=0,a=window.AudioContext||window.webkitAudioContext,c=()=>{try{return localStorage.getItem(yu)}catch{return null}},l=S=>{try{localStorage.setItem(yu,S)}catch{}},h=()=>document.getElementById("suono"),p=()=>{let S=h();S&&S.setAttribute("aria-pressed",String(e)),window.dispatchEvent(new CustomEvent("suono",{detail:e}))};function d(){i=new a;let S=i.createDynamicsCompressor();S.threshold.value=-16,S.ratio.value=8,S.connect(i.destination),n=i.createGain(),n.gain.value=0,n.connect(S),t=d_(i,n),r&&t.segue(r,!0)}let _=()=>{let S=i.resume();S&&S.catch&&S.catch(()=>{})};addEventListener("click",()=>{e&&i.state!=="running"&&!document.hidden&&_()},!0);function y(S=!0){if(!a)return!1;try{i||d(),_()}catch{return!1}e=!0,S!==!1&&l("1");let W=i.currentTime;return n.gain.cancelScheduledValues(W),n.gain.setTargetAtTime(.8,W,S===!1?1.8:.35),clearInterval(s),s=setInterval(()=>{i.state==="running"&&t.batti(i.currentTime+.5)},200),p(),!0}function A(S=!0){if(S!==!1&&l("0"),e=!1,clearInterval(s),i){let W=i.currentTime;n.gain.cancelScheduledValues(W),n.gain.setTargetAtTime(0,W,.12),setTimeout(()=>{e||i.suspend()},700)}p()}let g=S=>{if(e||c()==="0")return u();let W=h();!W||W.hidden||(u(),S.target&&S.target.closest&&S.target.closest("#suono")||y(!1))},u=()=>{for(let S of["pointerdown","keydown"])window.removeEventListener(S,g,!0)};for(let S of["pointerdown","keydown"])window.addEventListener(S,g,!0);document.addEventListener("visibilitychange",()=>{!i||!e||(document.hidden?i.suspend():_())}),addEventListener("keydown",S=>{(S.key==="m"||S.key==="M")&&!S.repeat&&!S.ctrlKey&&!S.metaKey&&!S.altKey&&!(S.target.closest&&S.target.closest("input,textarea,select"))&&(e?A():y())});let U=()=>{let S=h(),W=document.documentElement.lang==="en",F=W?"Sound \xB7 M":"Il suono \xB7 M";if(!(S&&!S.hidden)){if(!S){let G=document.getElementById("aiuto-btn");if(!G)return;S=document.createElement("button"),S.id="suono",S.type="button",S.style.cssText="background:none;border:0;cursor:pointer;padding:0",S.innerHTML='<span class="tasto"><svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 7v4h2.8l4 3.2V3.8l-4 3.2z"/><path class="onde" d="M12 6.6a3.6 3.6 0 0 1 0 4.8M14.2 4.6a6.4 6.4 0 0 1 0 8.8"/><path class="muto" d="M12.4 7.2l3.6 3.6M16 7.2l-3.6 3.6"/></svg></span>';let J=document.createElement("style");J.textContent='#suono[aria-pressed="false"] .onde,#suono[aria-pressed="true"] .muto{display:none}',document.head.append(J),G.before(S)}S.title=F,S.setAttribute("aria-label",F),S.setAttribute("aria-pressed",String(e)),S.hidden=!1,S.addEventListener("click",()=>e?A():y())}},C=()=>setTimeout(U,400);return document.readyState==="complete"?C():addEventListener("load",C),window.Suono={acceso:()=>e,accendi:y,spegni:A,segue:S=>{r=S,e&&t.segue(S)},fatto:(S,W,F)=>{if(!e||document.hidden)return;let G=performance.now();S==="fischio"&&G-o<12e3||(S==="fischio"&&(o=G),t.fatto(S,W,F))}}})();var Yi=Math.sin(_l),Ms=Math.cos(_l),ge=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),_e=(i,t,e)=>i+(t-i)*e,De=(i,t,e)=>{let n=ge((e-i)/(t-i));return n*n*(3-2*n)},Ci=i=>Math.exp(-i*i);function ue(i,t=0,e=0){let n=Math.imul(i|0,73856093)^Math.imul(t|0,19349663)^Math.imul(e|0,83492791)|0;return n=Math.imul(n^n>>>15,2246822519),n=Math.imul(n^n>>>13,3266489917),((n^n>>>16)>>>0)/4294967296}var Pi=i=>{let t=7;for(let e=0;e<i.length;e++)t=Math.imul(t,31)+i.charCodeAt(e)|0;return t},Be=(()=>{let i=new Uint8Array(512),t=[...Array(256).keys()],e=11;for(let r=255;r>0;r--){e=e*16807%2147483647;let o=e%(r+1);[t[r],t[o]]=[t[o],t[r]]}for(let r=0;r<512;r++)i[r]=t[r&255];let n=(r,o)=>i[i[r&255]+o&511]/255,s=(r,o)=>{let a=Math.floor(r),c=Math.floor(o),l=r-a,h=o-c,p=l*l*(3-2*l),d=h*h*(3-2*h);return _e(_e(n(a,c),n(a+1,c),p),_e(n(a,c+1),n(a+1,c+1),p),d)};return(r,o,a=3)=>{let c=0,l=1,h=.5,p=0;for(let d=0;d<a;d++)c+=h*s(r*l+d*17.3,o*l-d*9.1),p+=h,l*=2.03,h*=.5;return c/p}})(),Ue=-200,Sl=460,Ie=-250,Gr=240,We=.5,Se=Math.round((Sl-Ue)/We)+1,ln=Math.round((Gr-Ie)/We)+1,en=(i,t)=>{let e=Math.round((i-Ue)/We),n=Math.round((t-Ie)/We);return e<0||n<0||e>=Se||n>=ln?-1:n*Se+e},Mu=(i,t,e)=>new ye().setRGB(i/255,t/255,e/255,yn),p_=(i,t,e)=>{let n=Mu(i,t,e);return`vec3(${n.r.toFixed(4)},${n.g.toFixed(4)},${n.b.toFixed(4)})`},Ml=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fb(vec2 p){ return .55 * vn(p) + .3 * vn(p * 2.1 + 7.3) + .15 * vn(p * 4.3 + 3.1); }
float netto(float a, float x){ float w = max(fwidth(x), .0001); return clamp((x - a) / w + .5, 0., 1.); }
`;function m_(i,t){let e={};for(let[n,s]of Object.entries(t.pezzi)){let r=new Int16Array(i,s.o,s.v*4),o=new Int8Array(i,s.o+s.v*8,s.v*4),a=new Float32Array(s.v*3),c=s.max/32e3;for(let g=0;g<s.v;g++)a[g*3]=r[g*4]*c,a[g*3+1]=r[g*4+1]*c,a[g*3+2]=r[g*4+2]*c;let l=new Qe(a,3),h=new Qe(o,4,!0),p=new Qe(new Uint16Array(i,s.o+s.v*12+s.varianti*s.v*4,s.i),1),d=[];for(let g=0;g<s.varianti;g++){let u=new En;u.setAttribute("position",l),u.setAttribute("normal",h),u.setAttribute("tinta",new Qe(new Uint8Array(i,s.o+s.v*12+g*s.v*4,s.v*4),4,!0)),u.setIndex(p),d.push(u)}let _=0,y=-1,A=0;for(let g=0;g<s.v;g++)a[g*3+1]>y&&(_=a[g*3],y=a[g*3+1],A=a[g*3+2]);e[n]={nome:n,geo:d,bb:s.bb,w:s.bb[3]-s.bb[0],d:s.bb[4]-s.bb[1],h:s.bb[5],tri:s.tri,cima:[_,y,A]}}return e}var g_={barca_grano:"chiatta_grano",isolato_paese_b:"isolato_paese",isolato_citta:"isolato_paese",isolato_colle:"isolato_paese",isolato_oasi:"isolato_paese",isolato_paese:"casa",casolare_b:"casolare",casolare_chiuso:"casolare",casolare:"casa",casa_campagna:"casa",casa_piccola:"casa",officina_b:"officina",ferriera:"officina",segheria:"officina",abete_b:"abete",abete:"quercia",quercia_b:"quercia",faggio:"quercia_b",pioppo:"cipresso",cipresso:"abete",pino_marittimo:"quercia_b",olivo:"quercia_b",palma:"quercia_b",frutteto_albero:"quercia_b",nave_mercantile:"nave",peschereccio:"nave",ufficio:"isolato_citta",carretto:"furgone_grano_b",furgone_grano_b:"furgone_grano",camion_grano:"furgone_grano",camion_minerale:"camion_grano",camion_casse:"camion_grano",camion_legno:"camion_grano",chiatta_minerale:"chiatta_grano",chiatta_casse:"chiatta_grano",chiatta_legno:"chiatta_grano",roccia_b:"roccia",vagone_grano:"camion_grano",vagone_minerale:"vagone_grano",vagone_casse:"vagone_grano",locomotiva:"camion_casse"};function __(i){let{tela:t,pezzi:e,indice:n}=i,s=i.D,r=!!i.notte,o=!0,a=m_(e,n),c={},l=m=>{let T=m,O=0;for(;T&&!a[T]&&O++<6;)T=g_[T];return a[T]||null},h=(m,T,O,H=0)=>{let R=Mu(m,T,O);return[Math.sqrt(R.r)*255,Math.sqrt(R.g)*255,Math.sqrt(R.b)*255,H?255:0]};function p(m,T){let O=[],H=[],R=[],B=[],I=[1e9,1e9,0,-1e9,-1e9,0];for(let[f,v]of T){let[L,N,b]=f,j=N.map((Tt,ut)=>Tt-L[ut]),tt=b.map((Tt,ut)=>Tt-L[ut]),ot=[j[1]*tt[2]-j[2]*tt[1],j[2]*tt[0]-j[0]*tt[2],j[0]*tt[1]-j[1]*tt[0]],ft=Math.hypot(...ot)||1,Mt=O.length/3;for(let Tt of f){O.push(...Tt),H.push(ot[0]/ft,ot[1]/ft,ot[2]/ft);let ut=Tt[1]<.2?.84:1;R.push(v[0]*ut,v[1]*ut,v[2]*ut,v[3]),I[0]=Math.min(I[0],Tt[0]),I[3]=Math.max(I[3],Tt[0]),I[1]=Math.min(I[1],-Tt[2]),I[4]=Math.max(I[4],-Tt[2]),I[5]=Math.max(I[5],Tt[1])}for(let Tt=2;Tt<f.length;Tt++)B.push(Mt,Mt+Tt-1,Mt+Tt)}let $=new En;$.setAttribute("position",new cn(O,3)),$.setAttribute("normal",new cn(H,3)),$.setAttribute("tinta",new Qe(new Uint8Array(R),4,!0)),$.setIndex(B),a[m]?a[m].geo.push($):a[m]={nome:m,geo:[$],bb:I,w:I[3]-I[0],d:I[4]-I[1],h:I[5],tri:B.length/3,cima:[0,I[5],0]}}let d=(m,T,O,H,R,B,I)=>[[[[m,O,B],[T,O,B],[T,H,B],[m,H,B]],I],[[[T,O,R],[m,O,R],[m,H,R],[T,H,R]],I],[[[T,O,B],[T,O,R],[T,H,R],[T,H,B]],I],[[[m,O,R],[m,O,B],[m,H,B],[m,H,R]],I],[[[m,H,B],[T,H,B],[T,H,R],[m,H,R]],I]];for(let[m,T,O]of[[[104,96,92],[196,160,116],[70,98,82]],[[158,108,82],[222,210,184],[120,70,52]],[[126,122,116],[176,138,98],[64,88,112]]]){let H=[...d(-8,8,0,2.7,-3,3,h(...T))],R=m.map(I=>I*1.1);for(let I of[-8,8])H.push([I<0?[[I,2.7,-3],[I,2.7,3],[I,4.7,0]]:[[I,2.7,3],[I,2.7,-3],[I,4.7,0]],h(...T)]);for(let I=0;I<8;I++){let $=-8.7+I*2.175,f=$+2.175,v=h(...I&1?R:m);H.push([[[$,2.3,3.8],[f,2.3,3.8],[f,4.95,0],[$,4.95,0]],v],[[[f,2.3,-3.8],[$,2.3,-3.8],[$,4.95,0],[f,4.95,0]],v])}let B=(I,$,f,v,L,N)=>H.push([[[I,f,L],[$,f,L],[$,v,L],[I,v,L]],N]);for(let I of[-6,-3.2,3.4,6.2])B(I-.75,I+.75,.85,2.15,3.03,h(238,230,212)),B(I-.5,I+.5,1.02,1.98,3.06,h(78,92,104,1));B(-.75,.75,0,2.1,3.04,h(...O)),H.push(...d(4.6,5.15,3.6,6.7,-1.6,-1.05,h(70,66,64)),...d(8.1,9.5,0,1.3,-1.4,1.6,h(150,112,74))),p("baracca",H)}{let m=[];for(let[O,H,R,B,I]of[[0,0,9.4,6.6,1],[8.2,2.6,6,4,2]]){let $=(f,v)=>{let L=f/15*6.2832,N=1+.16*(ue(f%15,I,81)-.5)+.1*(ue(f%15,v+I*5,85)-.5),b=[1,.52,.1][v]*R*N;return[O+b*Math.cos(L)*1.12,B*[0,.47,.95][v],H+b*Math.sin(L)]};for(let f=0;f<15;f++){for(let v=0;v<2;v++){let L=.92+.26*ue(f,v+I*3,82)+v*.12;m.push([[$(f+1,v),$(f,v),$(f,v+1),$(f+1,v+1)],h(142*L,108*L,86*L)])}m.push([[$(f+1,2),$(f,2),[O,B,H]],h(176,136,108)])}}p("discarica",m)}if(p("paletto",[...d(-.28,.28,0,2.6,-.28,.28,h(226,208,168)),...d(-.3,.3,2.6,3.7,-.3,.3,h(206,66,44))]),p("palo",[...d(-.26,.26,0,9.6,-.26,.26,h(112,88,66)),...d(-1.7,1.7,8.3,8.7,-.2,.2,h(112,88,66)),...d(-1.6,-1.2,8.7,9.3,-.2,.2,h(236,232,220)),...d(1.2,1.6,8.7,9.3,-.2,.2,h(236,232,220))]),a.miniera){let m=a.miniera.geo[0],T=["position","normal","tinta"].map(H=>m.attributes[H]),O={pozzo:[[],[],[]],miniera_base:[[],[],[]]};for(let H=0;H<m.index.count;H+=3){let R=[0,1,2].map(N=>m.index.getX(H+N)),B=N=>(N(R[0])+N(R[1])+N(R[2]))/3,I=B(N=>T[0].getX(N)),$=B(N=>T[0].getY(N)),f=B(N=>T[0].getZ(N)),v=I<-4.9&&f<3&&$>.25||I<-2.5&&$>11,L=O[v?"pozzo":"miniera_base"];for(let N of R){{let j=T[0].getY(N);L[0].push(T[0].getX(N),!v&&j>7.4?7.4+(j-7.4)*.42:j,T[0].getZ(N))}L[1].push(T[1].getX(N),T[1].getY(N),T[1].getZ(N));let b=[0,1,2,3].map(j=>T[2].array[N*4+j]);if(v){let j=Math.min(b[0],b[1],b[2]);$>12.9?b=[98,84,78,0]:j>120&&(b=[b[0]*.98,b[1]*.88,b[2]*.74,0])}else if(!b[3]){let j=b[0]-b[2],tt=(b[0]+b[1]+b[2])/3;j<46&&tt>70&&b[0]>=b[1]-4?b=[tt*1.12,tt*.84,tt*.66,0]:b[0]>b[1]*1.55?b=[tt*1.34,tt*.86,tt*.64,0]:j>60&&(b=[b[0]*.84,b[1]*.8,b[2]*.82,0])}L[2].push(...b)}}for(let H in O){let[R,B,I]=O[H],$=[1e9,1e9,0,-1e9,-1e9,0];for(let N=0;N<R.length;N+=3)$[0]=Math.min($[0],R[N]),$[3]=Math.max($[3],R[N]),$[1]=Math.min($[1],-R[N+2]),$[4]=Math.max($[4],-R[N+2]),$[5]=Math.max($[5],R[N+1]);let f=($[0]+$[3])/2,v=-($[1]+$[4])/2;for(let N=0;N<R.length;N+=3)R[N]-=f,R[N+2]-=v;let L=new En;L.setAttribute("position",new cn(R,3)),L.setAttribute("normal",new cn(B,3)),L.setAttribute("tinta",new Qe(new Uint8Array(I),4,!0)),a[H]={nome:H,geo:[L],bb:$,w:$[3]-$[0],d:$[4]-$[1],h:$[5],tri:R.length/9,cima:[0,$[5],0]}}c.pozzo=[a.pozzo,a.miniera_base].map(H=>[H.w,H.d,H.h,H.tri].map(R=>+R.toFixed(1)))}let _={};for(let m in s.P)_[m]={u:s.P[m].u0??s.P[m].u,v:s.P[m].v0??s.P[m].v};let y=[_.porto.v-23,_.porto.v-1.5],A=287.5,g=[];{let m=[[A+1.2,y[0]-1.5],[A+5,y[0]-1.6],[A+10,y[0]+1],[A+12.4,y[0]+6],[A+12.8,y[0]+12.5]],T=R=>{let B=Math.min(m.length-2,Math.floor(R)),I=R-B,$=[m[Math.max(0,B-1)],m[B],m[B+1],m[Math.min(m.length-1,B+2)]];return[0,1].map(f=>.5*(2*$[1][f]+($[2][f]-$[0][f])*I+(2*$[0][f]-5*$[1][f]+4*$[2][f]-$[3][f])*I*I+(3*$[1][f]-$[0][f]-3*$[2][f]+$[3][f])*I*I*I))},O=T(0),H=O;for(let R=.01;R<=4;R+=.01)H=T(R),Math.hypot(H[0]-O[0],H[1]-O[1])>=2.3&&(g.push([(O[0]+H[0])/2,(O[1]+H[1])/2,Math.atan2(H[1]-O[1],H[0]-O[0])]),O=H);g.push([H[0],H[1],0])}let u=m=>290-5.5*Ci((m+5)/10)+8*Ci((m+35)/9)+7*Ci((m-25)/10)+20*(Be(m/62+3,1.7,2)-.5)+5*(Be(m/17,8.2,2)-.5)+1.6*(Be(m/5,4.4,2)-.5),U=m=>_e(u(m),A,De(y[0]-2.5,y[0],m)*(1-De(y[1],y[1]+7,m))),C=i.fiume.filter(m=>m[0]>-4).map(m=>[m[0],m[1]]);{let m=[];for(let T=1;T<C.length;T++){let O=C[T-1],H=C[T],R=Math.max(1,Math.round(Math.hypot(H[0]-O[0],H[1]-O[1])/.9));for(let B=0;B<R;B++)m.push([_e(O[0],H[0],B/R),_e(O[1],H[1],B/R)])}m.push(C[C.length-1]),C=m;for(let T=0;T<14;T++)C=C.map((O,H)=>H&&H<C.length-1?[(C[H-1][0]+2*O[0]+C[H+1][0])/4,(C[H-1][1]+2*O[1]+C[H+1][1])/4]:O)}{let m=C[0],T=[[-10,m[1]+1.6],[-17.5,m[1]-3],[-21.5,-18],[-18,-31],[-22,-45],[-14.5,-60],[-18,-76],[-9,-92],[-13,-112],[-4,-136],[-10,-190]],O=[[C[2][0],C[2][1]],m,...T,[-12,-240]],H=[];for(let R=1;R<O.length-2;R++)for(let B=R===1?1:0;B<12;B++){let I=B/12,$=[0,1].map(f=>{let[v,L,N,b]=[O[R-1][f],O[R][f],O[R+1][f],O[R+2][f]];return .5*(2*L+(N-v)*I+(2*v-5*L+4*N-b)*I*I+(3*L-v-3*N+b)*I*I*I)});H.push([$[0]+.9*Math.sin(H.length*.62)*Math.min(1,H.length/20),$[1]])}for(let R of H)C.unshift(R)}let S=(m,T)=>ge((-9-T)/110)*De(22,-5,m),W=(m,T=0)=>_e(1.6+4.4*Math.pow(ge(m/285),.75),.6,S(m,T))+5.5*Math.pow(ge((m-278)/14),2),F=(m,T=0)=>1.9*ge((286-m)/290)+6.5*S(m,T),G=new Float32Array(Se*ln).fill(1e9);for(let m=1;m<C.length;m++){let T=C[m-1],O=C[m],H=Math.ceil(Math.hypot(O[0]-T[0],O[1]-T[1])/.2);for(let R=0;R<=H;R++){let B=en(_e(T[0],O[0],R/H),_e(T[1],O[1],R/H));B>=0&&(G[B]=0)}}{let m=G,T=We,O=We*1.4142;for(let H=0;H<ln;H++)for(let R=0;R<Se;R++){let B=H*Se+R,I=m[B];R&&(I=Math.min(I,m[B-1]+T)),H&&(I=Math.min(I,m[B-Se]+T),R&&(I=Math.min(I,m[B-Se-1]+O)),R<Se-1&&(I=Math.min(I,m[B-Se+1]+O))),m[B]=I}for(let H=ln-1;H>=0;H--)for(let R=Se-1;R>=0;R--){let B=H*Se+R,I=m[B];R<Se-1&&(I=Math.min(I,m[B+1]+T)),H<ln-1&&(I=Math.min(I,m[B+Se]+T),R<Se-1&&(I=Math.min(I,m[B+Se+1]+O)),R&&(I=Math.min(I,m[B+Se-1]+O))),m[B]=I}}{let m=new Float32Array(Se*ln).fill(1e9),T=9;for(let O=1;O<C.length;O++){let H=C[O-1],R=C[O],B=R[0]-H[0],I=R[1]-H[1],$=B*B+I*I||1,f=Math.max(0,Math.ceil((Math.min(H[0],R[0])-T-Ue)/We)),v=Math.min(Se-1,Math.floor((Math.max(H[0],R[0])+T-Ue)/We)),L=Math.max(0,Math.ceil((Math.min(H[1],R[1])-T-Ie)/We)),N=Math.min(ln-1,Math.floor((Math.max(H[1],R[1])+T-Ie)/We));for(let b=L;b<=N;b++)for(let j=f;j<=v;j++){let tt=Ue+j*We-H[0],ot=Ie+b*We-H[1],ft=ge((tt*B+ot*I)/$),Mt=(tt-B*ft)*(tt-B*ft)+(ot-I*ft)*(ot-I*ft),Tt=b*Se+j;Mt<m[Tt]&&(m[Tt]=Mt)}}for(let O=0;O<m.length;O++){let H=Math.sqrt(m[O]);H<T&&(G[O]=_e(H,G[O],De(7,9,H)))}}let J=(m,T,O)=>{let H=ge((T-Ue)/We,0,Se-1.001),R=ge((O-Ie)/We,0,ln-1.001),B=H|0,I=R|0,$=H-B,f=R-I,v=I*Se+B;return _e(_e(m[v],m[v+1],$),_e(m[v+Se],m[v+Se+1],$),f)},E=(m,T)=>J(G,m,T),x=(m,T)=>E(m,T)-W(m,T)/2,Q={mezzavalle:1},et={},at=["altofiume","gualdo","mezzavalle","soglia","ripa"],gt=.228;for(let m in _){let T=_[m];if(m==="capitale"||m==="colle"||m==="oasi"){et[m]=[T.u,T.v-(m==="capitale"?2:0),0];continue}let O=Q[m]||-1,H=m==="porto",R=H?4.8:O>0?12.1:11.3,B=null,I=1e9;for(let v=-12;v<=12;v++)for(let L=1;L<=24;L++){let N=T.u+v*.8+(H?-4:0),b=T.v+O*L*.8,j=x(N,b),tt=Math.abs(j-R)*4+Math.hypot((N-T.u)*1.2,(b-T.v)*.6);tt<I&&(I=tt,B=[N,b])}let $=C.filter(v=>v[0]>-6&&Math.abs(v[0]-B[0])<13),f=0;if($.length>2){let v=$[0],L=$[$.length-1];f=Math.atan2(L[1]-v[1],L[0]-v[0])}et[m]=[B[0],B[1],H?0:ge(f,-.28,.28)]}let St=et.colle,xt=et.soglia,It=m=>{let T=ge((m-St[1])/(xt[1]-St[1]));return _e(St[0],xt[0],De(0,1,T))+7*Math.sin(T*7.5)*Math.sin(Math.PI*T)},mt=(m,T)=>T<St[1]-2?0:Ci((m-It(T))/(T<-78?13:11))*De(St[1]-16,St[1]-2,T),Vt=[],Yt=(m,T)=>{let O=T[0]-m[0],H=T[1]-m[1],R=5+.95*Math.max(m[2],T[2]);Vt.push({u:m[0],v:m[1],du:O,dv:H,l2:O*O+H*H||1,a:m[2],b:T[2],x0:Math.min(m[0],T[0])-R,x1:Math.max(m[0],T[0])+R,y0:Math.min(m[1],T[1])-R,y1:Math.max(m[1],T[1])+R})},ce=(m,T,O,H,R)=>{let B=[m[0]+Math.cos(T)*O*.5,m[1]+Math.sin(T)*O*.5,m[2]*.5*H],I=T+(R-.5)*.9;Yt([m[0],m[1],m[2]*H],B),Yt(B,[B[0]+Math.cos(I)*O*.55,B[1]+Math.sin(I)*O*.55,m[2]*.1])};[[[6,-72,8],[27,-93,16],[52,-86,13],[80,-104,19],[108,-126,21]],[[108,-126,21],[139,-139,25],[172,-128,19],[206,-143,23],[243,-130,14],[268,-138,7]],[[173,-80,8],[194,-97,15],[221,-89,12],[247,-105,14],[270,-98,6]],[[4,-126,18],[38,-143,23],[76,-150,22],[108,-126,21]],[[-88,-8,8],[-60,-40,14],[-47,-76,18],[-52,-112,21],[-36,-148,23]],[[-70,-182,24],[-20,-190,22],[40,-180,26],[100,-186,25],[160,-178,26],[220,-186,22],[262,-178,12]],[[-150,-60,20],[-110,-90,24],[-100,-150,26],[-130,-200,24]]].forEach((m,T)=>{for(let O=0;O<m.length;O++){let H=m[O],R=m[O+1]||m[O],B=m[O-1]||m[O],I=Math.atan2(R[1]-B[1],R[0]-B[0]),$=H[2];for(let b of[-1,1])for(let j=0;j<2;j++){let tt=ue(O*7+j,T,b+5),ot=I+b*(j?1.05:1.95)+(tt-.5)*.5;ce(H,ot,$*(1.15+.5*tt),.86,tt*7%1)}if(R===H)continue;let f=Math.hypot(R[0]-H[0],R[1]-H[1]),v=ue(O,T,11),L=(v-.5)*f*.4,N=[(H[0]+R[0])/2-(R[1]-H[1])/f*L,(H[1]+R[1])/2+(R[0]-H[0])/f*L,Math.min($,R[2])*(.6+.2*v)];Yt(H,N),Yt(N,R);for(let b of[-1,1])ce(N,I+b*(1.5+(v-.5)*.6),N[2]*(1.1+.5*v),.8,(v*5+(b>0?.4:0))%1)}});let we=(m,T)=>{let O=m+3.4*(Be(m/12+3,T/12,2)-.5),H=T+3.4*(Be(m/12+60,T/12+9,2)-.5),R=0;for(let B of Vt){if(O<B.x0||O>B.x1||H<B.y0||H>B.y1)continue;let I=ge(((O-B.u)*B.du+(H-B.v)*B.dv)/B.l2),$=O-B.u-B.du*I,f=H-B.v-B.dv*I,v=B.a+(B.b-B.a)*I,L=2.4+v*.94,N=$*$+f*f;N<L*L&&(R=Math.max(R,v*Math.pow(1-Math.sqrt(N)/L,1.1)))}return R*De(0,14,u(T)-m)},ze=(m,T)=>De(.4,8,we(m,T)),_t=[],Lt=(m,T)=>{let O=E(m,T),H=F(m,T),R=U(T)-m,B=Be(m/38+5,T/38,3)-.5;if(R<0)return-ge(-R*.5,0,3);let I=H+.02*ge(O-4,0,14)+(1.1+2.6*De(.38,.72,Be(m/17+40,T/13,3)))*De(17,33,O),$=De(62,88,T+22*B);if($>0){let v=Math.pow(1-Math.abs(2*Be(m/15+3+T/60,T/34-m/90,2)-1),3),L=De(.585,.64,Be(m/36+70,T/25,3));I=_e(I,1.3+1.5*v*(1-L)+3.3*L+.8*Be(m/9,T/9,2)-1*Ci(ne(m,T)/2.6),$)}let f=1-.9*mt(m,T);return I+=we(m,T)*f*De(.8,7,O),I+=4.4*De(-58,-90,T)*(1-De(.2,.9,ze(m,T)))*Ci((m-It(T))/24),I+=2.6*Ci(Math.hypot((m-U(-35))/7,(T+35)/6))+1.8*Ci(Math.hypot((m-U(25))/8,(T-25)/7)),I*_e(De(0,3+5*ge(Be(T/14,3.3,2)*2-.5),R),De(.1,1.7,R),De(y[0]-2,y[0],T)*(1-De(y[1],y[1]+6,T)))+.1*De(0,1.2,R)},ne=(m,T)=>{let O=m-60;return O<0?1e3:Math.abs(T-(101-.06*O+7*Math.sin(O/19)+3*Math.sin(O/7.3+1)))*.9},Ht=(m,T)=>{let O=Lt(m,T);for(let R of _t){let B=Math.hypot(m-R[0],(T-R[1])*(R[4]||1))/R[2];B<1.6&&(O=_e(R[3],O,De(.75,1.5,B)))}let H=x(m,T);return H<4.5?Math.min(O,_e(F(m,T),O,De(.8,4.5,H))):O};_t.push([St[0],St[1],18,5,1.3]),_t.push([St[0]+19,St[1]+13,10,4.7,1.15]),_t.push([et.oasi[0],et.oasi[1],18,1.3,1.1]),_t.push([et.capitale[0]-4,et.capitale[1]-10,36,F(255)+.5,1.1]);for(let m of[...at,"porto"])_t.push([et[m][0],et[m][1],15.5,F(et[m][0])+.12,1.15]);let ie=[];for(let m=0;m<14;m++){let T=0,O=0,H=5;for(;m>=O+H;)O+=H,T++,H=T>1?4:5;let R=m-O,B=18.5+T*8,I=-Math.PI/2+(R-(H-1)/2)*(2.9/H)*(T?.8:1)+(ue(m,5)-.5)*.1,$=St[0]+Math.cos(I)*B*1.25,f=St[1]+2+Math.sin(I)*B*.86;ie.push([$,f,0]),_t.push([$,f,5,5.4+T*2.4+.9*ue(m,8),1])}let de=2.4,se=Math.round((Sl-110-Ue)/de)+1,Ce=Math.round((Gr-Ie)/de)+1,Qt=new Float32Array(se*Ce*3),He=new Float32Array(se*Ce*4),rt=new Float32Array(se*Ce),nn=new Uint32Array((se-1)*(Ce-1)*6);for(let m=0;m<Ce;m++)for(let T=0;T<se;T++){let O=m*se+T,H=T&&m&&T<se-1&&m<Ce-1?.62:0,R=Ue+(T+H*(ue(T,m,11)-.5))*de,B=Ie+(m+H*(ue(T,m,12)-.5))*de;Qt[O*3]=R,Qt[O*3+1]=Ht(R,B),Qt[O*3+2]=B,rt[O]=U(B)-R,rt[O]<.4&&B>y[0]-2&&B<y[1]+2&&(Qt[O*3+1]=-1.2)}for(let m=0,T=0;m<Ce-1;m++)for(let O=0;O<se-1;O++){let H=m*se+O,R=H+1,B=H+se,I=B+1,$=f=>Qt[f*3+1];Math.abs($(H)-$(I))<Math.abs($(R)-$(B))?nn.set([H,B,I,H,I,R],T):nn.set([H,B,R,R,B,I],T),T+=6}let Re=new Float32Array(Se*ln).fill(-3);for(let m=0;m<nn.length;m+=3){let T=nn[m]*3,O=nn[m+1]*3,H=nn[m+2]*3,R=Qt[T],B=Qt[T+2],I=Qt[O],$=Qt[O+2],f=Qt[H],v=Qt[H+2],L=(I-R)*(v-B)-(f-R)*($-B);if(Math.abs(L)<1e-6)continue;let N=Math.max(0,Math.ceil((Math.min(R,I,f)-Ue)/We)),b=Math.min(Se-1,Math.floor((Math.max(R,I,f)-Ue)/We)),j=Math.max(0,Math.ceil((Math.min(B,$,v)-Ie)/We)),tt=Math.min(ln-1,Math.floor((Math.max(B,$,v)-Ie)/We));for(let ot=j;ot<=tt;ot++)for(let ft=N;ft<=b;ft++){let Mt=Ue+ft*We-R,Tt=Ie+ot*We-B,ut=(Mt*(v-B)-(f-R)*Tt)/L,Xt=((I-R)*Tt-Mt*($-B))/L;ut>=-1e-4&&Xt>=-1e-4&&ut+Xt<=1.0001&&(Re[ot*Se+ft]=Qt[T+1]+ut*(Qt[O+1]-Qt[T+1])+Xt*(Qt[H+1]-Qt[T+1]))}}let Jt=(m,T)=>Math.max(J(Re,m,T),0),ae=(m,T,O=1.2)=>Math.hypot(Jt(m+O,T)-Jt(m-O,T),Jt(m,T+O)-Jt(m,T-O))/(2*O);for(let m=0;m<Ce;m++)for(let T=0;T<se;T++){let O=m*se+T,H=Qt[O*3],R=Qt[O*3+2],B=Qt[O*3+1],I=Be(H/38+5,R/38,3)-.5,$=0,f=0;for(let[v,L]of[[-2,0],[2,0],[0,-2],[0,2],[-1,-1],[1,1],[1,-1],[-1,1]]){let N=T+v,b=m+L;N<0||b<0||N>=se||b>=Ce||($+=Qt[(b*se+N)*3+1],f++)}He[O*4]=ze(H,R),He[O*4+1]=Math.exp(-E(H,R)/(13+9*ge(H/280))),He[O*4+2]=De(16,60,R+30*I),He[O*4+3]=ge(.5+(B-$/f)*.17)}let Bt=new Uint8Array(Se*ln);for(let m=0;m<ln;m++)for(let T=0;T<Se;T++){let O=Ue+T*We,H=Ie+m*We;G[m*Se+T]-W(O,H)/2<.55&&(Bt[m*Se+T]=1)}for(let m=0;m<ln;m++){let T=U(Ie+m*We)-1.1;for(let O=Math.max(0,Math.ceil((T-Ue)/We));O<Se;O++)Bt[m*Se+O]=1}let he=(m,T,O,H,R,B)=>{let I=Math.cos(R),$=Math.sin(R);for(let f=-O/2;f<=O/2+.01;f+=Math.min(.45,O/2))for(let v=-H/2;v<=H/2+.01;v+=Math.min(.45,H/2))if(B(en(m+f*I-v*$,T+f*$+v*I))===!1)return!1;return!0},z=(m,T,O,H,R,B=0)=>he(m,T,O,H,R,I=>I>=0&&(Bt[I]===0||Bt[I]===B)),M=(m,T,O,H,R,B)=>he(m,T,O,H,R,I=>{I>=0&&(Bt[I]===0||B<Bt[I])&&(Bt[I]=B)}),st={},vt={},wt=Object.keys(et),yt=(m,T)=>U(T)-m>2,re=[[32.5,21,8,0],[31.5,-15,-84,1],[-3,-29,182,0],[-36.5,-21,12,1],[-33,12,96,0],[-37,45,30,1]],Gt=[[24,47,160],[34,-41,20],[-61,-4,100],[61,3,-80],[-12,-55,5]],qt={altofiume:[1,[1,2,0,4,3,5]],gualdo:[-1,[4,0,2,3,1,5]],mezzavalle:[1,[3,2,4,1,0,5]],soglia:[-1,[1,0,2,4,3,5]],ripa:[1,[0,4,2,1,5,3]],colle:[-1,[1,4,0,3,2,5]]},Te={};for(let m in qt){let[T,O,H]=et[m],[R,B]=qt[m],I=m==="colle"?.165:gt,$=Pi(m),f=m==="colle",v=Math.cos(H)*I,L=Math.sin(H)*I,N=(ft,Mt)=>[T+R*ft*v+Mt*L,O+R*ft*L-Mt*v],b=ft=>H-R*ft*Math.PI/180,j=N(-3,31.5),tt=vt[m]=[],ot=($>>>4)%6;st[m+"/piazza"]=[T,O,H,I],st[m+"/chiesa"]=[j[0],j[1],H,I*1.12],M(T,O,30*I,26*I,H,3),M(j[0],j[1],27*I,32*I,H,3),B.forEach((ft,Mt)=>{let[Tt,ut,Xt,te]=re[ft],Me=N(Tt,ut),zt=b(Xt);if(!z(Me[0],Me[1],30*I,22*I,zt,3))return;M(Me[0],Me[1],36*I,27*I,zt,3);let Pt=Mt;(tt[Pt]=tt[Pt]||[]).push([f?"isolato_colle":te?"isolato_paese_b":"isolato_paese",ot+ft,Me[0],Me[1],zt,I])}),Gt.slice(0,f?0:4).forEach(([ft,Mt,Tt],ut)=>{let Xt=N(ft,Mt),te=b(Tt);z(Xt[0],Xt[1],18*I,15*I,te)&&(M(Xt[0],Xt[1],19*I,16*I,te,3),(tt[ut%4]=tt[ut%4]||[]).push(["casa_piccola",ot+ut,Xt[0],Xt[1],te,I]))}),Te[m]={est:[N(R*53,5*R),N(R*19,4.5*R)],ovest:[N(-R*55,-5*R),N(-R*20,-4.5*R)],sud:[N(16.5,-50),N(14,-15)],nord:[N(12.5,57),N(11.5,13)]}}let Ct=[],$t={};for(let m of at){let T=Te[m][Q[m]?"nord":"sud"][0],O=1,H=1e9;C.forEach((ot,ft)=>{let Mt=Math.hypot(ot[0]-T[0],ot[1]-T[1]);Mt<H&&ft>2&&ft<C.length-3&&(H=Mt,O=ft)});let R=C[O-2],B=C[O+2],I=Math.hypot(B[0]-R[0],B[1]-R[1]),$=[-(B[1]-R[1])/I,(B[0]-R[0])/I],f=C[O],v=$[0]*(T[0]-f[0])+$[1]*(T[1]-f[1])>0?1:-1,L=W(f[0],f[1]),N=Math.max(.1,(L+.5)/22),b=20*N+.3,j=[f[0]+v*$[0]*b,f[1]+v*$[1]*b],tt=[f[0]-v*$[0]*b,f[1]-v*$[1]*b];$t[m]={A:j,B:tt,c:f,n:[v*$[0],v*$[1]]},Ct.push([f[0],f[1],Math.atan2(tt[1]-j[1],tt[0]-j[0]),N]);for(let ot=0;ot<=1;ot+=.04)for(let ft of[-.7,0,.7]){let Mt=en(_e(j[0],tt[0],ot)-$[1]*ft,_e(j[1],tt[1],ot)+$[0]*ft);Mt>=0&&(Bt[Mt]=2)}}let ee=2,le=Math.round((360-Ue)/ee)+1,Zt=Math.round((Gr-Ie)/ee)+1,pe={},be=[];for(let m=-3;m<=3;m++)for(let T=-3;T<=3;T++)(m||T)&&(Math.abs(m)<=1&&Math.abs(T)<=1||Math.abs(m)+Math.abs(T)===3||Math.abs(m)+Math.abs(T)===4&&Math.abs(m)!==2)&&be.push([m,T]);let ke=m=>Te[m]?Object.values(Te[m]).filter(([T])=>x(T[0],T[1])>.6).map(([T,O])=>[T,O,et[m]]):m==="oasi"?[[[et.oasi[0]+2.4,et.oasi[1]-12.5],[et.oasi[0]+2.8,et.oasi[1]-8.6],[et.oasi[0]+3.4,et.oasi[1]-5.6]]]:[[et[m]]];function it(m,T,O){let H=O==="ferrovia",R=zt=>ge(Math.round((zt-Ue)/ee),0,le-1),B=zt=>ge(Math.round((zt-Ie)/ee),0,Zt-1),I=zt=>B(zt[1])*le+R(zt[0]),$=ke(m),f=ke(T),v=et[T],L=new Float32Array(le*Zt).fill(1e9),N=new Int32Array(le*Zt).fill(-1),b=new Map(f.map(zt=>[I(zt[0]),zt])),j=new Map($.map(zt=>[I(zt[0]),zt])),tt=[],ot=Te[T]?10:T==="oasi"?13:0,ft=-1,Mt=zt=>{tt.push(zt);let Pt=tt.length-1;for(;Pt;){let dt=Pt-1>>1;if(tt[dt][0]<=tt[Pt][0])break;[tt[dt],tt[Pt]]=[tt[Pt],tt[dt]],Pt=dt}},Tt=()=>{let zt=tt[0],Pt=tt.pop();if(tt.length){tt[0]=Pt;let dt=0;for(;;){let me=2*dt+1;if(me>=tt.length||(me+1<tt.length&&tt[me+1][0]<tt[me][0]&&me++,tt[dt][0]<=tt[me][0]))break;[tt[me],tt[dt]]=[tt[dt],tt[me]],dt=me}}return zt};for(let zt of j.keys())L[zt]=0,Mt([0,zt]);for(;tt.length;){let[,zt]=Tt();if(b.has(zt)){ft=zt;break}let Pt=zt%le,dt=zt/le|0,me=Ue+Pt*ee,xe=Ie+dt*ee,je=Jt(me,xe);for(let[tn,Ve]of be){let pn=Pt+tn,Le=dt+Ve;if(pn<0||Le<0||pn>=le||Le>=Zt)continue;let Ye=Le*le+pn,mn=Ue+pn*ee,qe=Ie+Le*ee,gn=Math.hypot(tn,Ve)*ee;if(U(qe)-mn<2.5)continue;let Xn=Math.abs(Jt(mn,qe)-je)/gn,Zi=(me+mn)/2,$i=(xe+qe)/2,oi=x(Zi,$i)<gn/2+.6?Math.ceil(gn/.6):2,Ji=gn*(1+Math.pow(Xn*(H?12:8),2))*(H?1:.8+.9*Be(Zi/9+50,$i/9,2)),mr=0;for(let Ii=1;Ii<=oi;Ii++){let Zn=en(_e(me,mn,Ii/oi),_e(xe,qe,Ii/oi)),ai=Zn<0?0:Bt[Zn];ai===1?mr=1:ai===3?Ji+=(H?40:24)/oi:ai===4?Ji+=1/oi:ai===2?Ji+=(H?1.6:-.35)*gn/oi:ai===6&&(Ji-=.35*gn/oi)}let Ki=L[zt]+Math.max(.2,Ji+mr*(H?14:400));Ki<L[Ye]-1e-4&&(L[Ye]=Ki,N[Ye]=zt,Mt([Ki+Math.max(0,Math.hypot(mn-v[0],qe-v[1])-ot)*.75,Ye]))}}let ut=[],Xt=ft;for(let zt=ft;zt>=0;zt=N[zt])ut.push([Ue+zt%le*ee,Ie+(zt/le|0)*ee]),Xt=zt;ut.reverse();let te=j.get(Xt)||$[0],Me=b.get(ft)||f[0];ut.length>5?ut=ut.filter((zt,Pt)=>Pt&&Pt<ut.length-1&&(Pt%(H?3:2)===0||Math.hypot(ut[Pt][0]-te[0][0],ut[Pt][1]-te[0][1])<5)&&Pt<ut.length-2):ut=ut.slice(1,-1),ut=H?[[te[0][0],te[0][1]],...ut,[Me[0][0],Me[0][1]]]:[...te.slice().reverse().map(zt=>[zt[0],zt[1]]),...ut,...Me.map(zt=>[zt[0],zt[1]])];for(let zt of at){let Pt=$t[zt],dt=me=>Math.sign((me[0]-Pt.c[0])*Pt.n[0]+(me[1]-Pt.c[1])*Pt.n[1]);for(let me=1;me<ut.length;me++){let xe=ut[me-1],je=ut[me];if(dt(xe)===dt(je)||Math.min(Math.hypot(xe[0]-Pt.c[0],xe[1]-Pt.c[1]),Math.hypot(je[0]-Pt.c[0],je[1]-Pt.c[1]),Math.hypot((xe[0]+je[0])/2-Pt.c[0],(xe[1]+je[1])/2-Pt.c[1]))>3.6)continue;let tn=dt(xe),Ve=Math.hypot(Pt.A[0]-Pt.c[0],Pt.A[1]-Pt.c[1]),pn=qe=>[Pt.c[0]+Pt.n[0]*qe,Pt.c[1]+Pt.n[1]*qe],Le=qe=>Math.hypot(qe[0]-Pt.c[0],qe[1]-Pt.c[1])>Ve+2,Ye=me-1,mn=me;for(;Ye>0&&!Le(ut[Ye]);)Ye--;for(;mn<ut.length-1&&!Le(ut[mn]);)mn++;ut.splice(Ye+1,mn-Ye-1,pn(tn*(Ve+1.2)),pn(tn*Ve*.5),pn(-tn*Ve*.5),pn(-tn*(Ve+1.2)));break}}for(let zt=0;zt<3;zt++){let Pt=[ut[0]];for(let dt=0;dt<ut.length-1;dt++){let me=ut[dt],xe=ut[dt+1];Pt.push([_e(me[0],xe[0],.25),_e(me[1],xe[1],.25)],[_e(me[0],xe[0],.75),_e(me[1],xe[1],.75)])}Pt.push(ut[ut.length-1]),ut=Pt}return ut}let Ut=(m,T)=>{let O=[m[0]],H=0;for(let I=1;I<m.length;I++){let $=m[I-1],f=m[I],v=Math.hypot(f[0]-$[0],f[1]-$[1]),L=T-H;for(;L<=v;)O.push([_e($[0],f[0],L/v),_e($[1],f[1],L/v)]),L+=T;H=v-(L-T)}let R=m[m.length-1],B=O[O.length-1];return Math.hypot(R[0]-B[0],R[1]-B[1])>.1&&O.push(R),O},pt=m=>{let T=[],H=()=>{m=m.map((R,B)=>B&&B<m.length-1?[(m[B-1][0]+2*R[0]+m[B+1][0])/4,(m[B-1][1]+2*R[1]+m[B+1][1])/4]:R)};for(let R of Object.values(pe))R.mo!=="fiume"&&R.mo!=="ferrovia"&&R.pts.forEach((B,I)=>{let $=R.pts[Math.max(0,I-1)],f=R.pts[Math.min(R.pts.length-1,I+1)],v=Math.hypot(f[0]-$[0],f[1]-$[1])||1;T.push([B[0],B[1],-(f[1]-$[1])/v,(f[0]-$[0])/v,R.k])});for(let R=0;R<3;R++){let B=m.map(I=>{let $=null,f=9;for(let v of T){let L=Math.hypot(v[0]-I[0],v[1]-I[1]);L<f&&(f=L,$=v)}return f<2.4?[$,(I[0]-$[0])*$[2]+(I[1]-$[1])*$[3]]:null});for(let I=0;I<m.length;){if(!B[I]){I++;continue}let $=I,f=0;for(;$<m.length&&B[$]&&B[$][0][4]===B[I][0][4];)f+=ge(B[$][1],-1,1),$++;let v=f>=0?1:-1;if($-I>7)for(let L=I;L<$;L++){let[N,b]=B[L],j=Math.max(1.5,b*v);m[L]=[N[0]+N[2]*v*j,N[1]+N[3]*v*j]}I=$}for(let I=0;I<(R<2?5:2);I++)H()}return m},Et=(m,T,O,H)=>{for(let R of T){let B=en(R[0],R[1]);for(let[I,$]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]]){let f=B+I+$*Se;B>=0&&Bt[f]!==1&&Bt[f]!==3&&(Bt[f]=2)}}return pe[m]={pts:T,a:O,mo:H,k:m}};function Ot(m){let T=m.a<m.b?m.a+"|"+m.b+"|"+m.mo:m.b+"|"+m.a+"|"+m.mo,O=pe[T];if(!O){let[H,R]=m.a<m.b?[m.a,m.b]:[m.b,m.a],B=et[H],I=et[R],$;if(m.mo==="fiume"){let f=N=>{let b=0,j=1e9;return C.forEach((tt,ot)=>{let ft=Math.hypot(tt[0]-N[0],tt[1]-N[1]);ft<j&&(j=ft,b=ot)}),b},v=f(B),L=f(I);$=C.slice(Math.min(v,L),Math.max(v,L)+1),v>L&&$.reverse(),$=Ut($,.8);for(let N=0;N<2;N++)$=$.map((b,j)=>j&&j<$.length-1?[($[j-1][0]+2*b[0]+$[j+1][0])/4,($[j-1][1]+2*b[1]+$[j+1][1])/4]:b);O=pe[T]={pts:$,a:H,mo:m.mo,k:T}}else{$=Ut(it(H,R,m.mo),.7),m.mo==="ferrovia"&&($=Ut(pt($),.7));let f=0;$.forEach((v,L)=>{let N=x(v[0],v[1]);if(N<.3&&!f&&L&&(f=L),N>=.3&&f){let b=$[f-1],j=[(b[0]+v[0])/2,(b[1]+v[1])/2];Ct.some(tt=>Math.hypot(tt[0]-j[0],tt[1]-j[1])<2.5)||Ct.push([j[0],j[1],Math.atan2(v[1]-b[1],v[0]-b[0]),Math.max(.1,(Math.hypot(v[0]-b[0],v[1]-b[1])+.3)/24),m.mo]),f=0}}),O=Et(T,$,H,m.mo)}}return O.a===m.a?O.pts:O.pts.slice().reverse()}for(let m of i.tratti||[])m.mo!=="fiume"&&m.mo!=="ferrovia"&&Ot(m);for(let[m,T]of[["altofiume","gualdo"],["gualdo","mezzavalle"],["mezzavalle","soglia"],["soglia","ripa"]])Ot({a:m,b:T,mo:"carraia"});{let m=et.porto[0]-3,T=C.reduce((O,H)=>Math.abs(H[0]-m)<Math.abs(O[0]-m)?H:O);et["~porto"]=[m,T[1]+W(T[0],T[1])/2+10];for(let[O,H]of[["altofiume","mezzavalle"],["ripa","~porto"]]){let R=$t[O],B=Te[O].sud,I=R.n,$=[];et["~via"]=[R.B[0]-I[0]*2,R.B[1]-I[1]*2];for(let b=0;b<=1;b+=.04)for(let j of[-.7,0,.7]){let tt=en(_e(R.A[0],R.B[0],b)+I[1]*j,_e(R.A[1],R.B[1],b)-I[0]*j);tt>=0&&Bt[tt]===2&&(Bt[tt]=1,$.push(tt))}let f=it("~via",H,"carraia");for(let b of $)Bt[b]=2;let v=Ut([et[O],B[1],B[0],[R.A[0]+I[0]*1.2,R.A[1]+I[1]*1.2],R.A,R.B,...f],.7).map(b=>[b[0],b[1]]),L=v.map(b=>Math.hypot(b[0]-R.c[0],b[1]-R.c[1])<Math.hypot(R.A[0]-R.c[0],R.A[1]-R.c[1])+.6);for(let b=0;b<9;b++)v=v.map((j,tt)=>tt&&tt<v.length-1&&!L[tt]?[(v[tt-1][0]+2*j[0]+v[tt+1][0])/4,(v[tt-1][1]+2*j[1]+v[tt+1][1])/4]:j);let N=()=>{v=v.map((b,j)=>{if(L[j]||x(b[0],b[1])<-2)return b;let[tt,ot]=b;for(let ft=0;ft<16&&x(tt,ot)<1.5;ft++){let Mt=E(tt+.6,ot)-E(tt-.6,ot),Tt=E(tt,ot+.6)-E(tt,ot-.6),ut=Math.hypot(Mt,Tt)||1;tt+=.25*Mt/ut,ot+=.25*Tt/ut}return[tt,ot]})};N();for(let b=0;b<3;b++)v=v.map((j,tt)=>tt&&tt<v.length-1&&!L[tt]?[(v[tt-1][0]+2*j[0]+v[tt+1][0])/4,(v[tt-1][1]+2*j[1]+v[tt+1][1])/4]:j);N(),Et("via|"+O,v,O,"carraia")}delete et["~porto"],delete et["~via"];for(let O=Ct.length-1;O>=0;O--)Object.values(pe).some(H=>H.mo!=="fiume"&&H.pts.some(R=>Math.hypot(R[0]-Ct[O][0],R[1]-Ct[O][1])<1.2))||Ct.splice(O,1)}let Wt=(m,T)=>{let O=[m,T],H=9;for(let R of Object.values(pe))if(R.mo==="strada"||R.mo==="montagna"||R.mo==="carraia")for(let B=1;B<R.pts.length;B++){let[I,$]=R.pts[B-1];if(Math.abs(I-m)>4||Math.abs($-T)>4)continue;let f=R.pts[B][0]-I,v=R.pts[B][1]-$,L=ge(((m-I)*f+(T-$)*v)/(f*f+v*v||1)),N=Math.hypot(I+L*f-m,$+L*v-T);N<H&&(H=N,O=[I+L*f,$+L*v])}return[O,H]};for(let m of Object.values(pe))if(m.mo==="pista"){let T=m.pts.map(([O,H])=>{let[R,B]=Wt(O,H),I=1-De(1.3,2.6,B);return[_e(O,R[0],I),_e(H,R[1],I)]});Et(m.k,Ut(T,.7),m.a,m.mo)}for(let m of ie)M(m[0],m[1],8.6,7,0,3);let ve=ie.map(m=>{et["~m"]=[m[0],m[1]+3.8];let T=Ut(it("~m","colle","montagna"),.7);delete et["~m"];for(let O of T){let H=en(O[0],O[1]);for(let R of[0,1,-1,Se,-Se])H>=0&&!Bt[H+R]&&(Bt[H+R]=6)}return T}),Xe=[],hn={capitale:[6.5,5.75,56,.146],porto:[6.5,5.5,12,.16]},Ne={"capitale/quartiere":2,"porto/quartiere":2,"capitale/officina":4,"porto/officina":2},In=[];for(let m in qt){let[T,O]=et[m],H=st[m+"/piazza"][3],R=vt[m],B=[],I=Pi(m),$=m==="colle";for(let L=0;L<2;L++){let N=69+L*31,b=Math.round(6.283*N/41);for(let j=0;j<b;j++){let tt=(j+ue(L,I))/b*6.283;B.push([N+16*ue(j,L,I),T+Math.cos(tt)*N*1.12*H,O+Math.sin(tt)*N*.94*H,tt+Math.PI/2+(ue(j,L,I+1)-.5)*.3,j+L])}}B.sort((L,N)=>L[0]-N[0]);let f=L=>R[L]&&R[L].some(N=>/isolato/.test(N[0])),v=0;for(let L of B){for(;f(v);)v++;if(v>=($?12:Math.max(6,(s.max[m+"/quartiere"]||0)+1)))break;!yt(L[1],L[2])||ae(L[1],L[2],2)>.2||!z(L[1],L[2],37*H,28*H,L[3])||(M(L[1],L[2],37*H,28*H,L[3],3),(R[v]=R[v]||[]).push([$?"isolato_colle":L[4]&1?"isolato_paese_b":"isolato_paese",L[4]+v,L[1],L[2],L[3],H]))}vt[m]=R.filter(Boolean),st[m+"/quartiere"]=vt[m].map(L=>[L[0][2],L[0][3],L[0][4],.5,Math.max(...L.map(N=>Math.hypot(N[2]-T,N[3]-O)))])}{let[m,T]=et.oasi,O=.15,H=vt.oasi=[];st["oasi/piazza"]=[m,T,0,O],M(m,T+.6,12,7.6,0,1);for(let[R,B,I,$]of[[-1.6,-7.2,0,0],[8,-5.6,.4,0],[-8.6,-5,-.4,0],[10.6,1.2,1.4,1],[-11,1.4,-1.4,1],[-6,-11,-.2,2],[7,-11,.2,2]])M(m+R,T+B,34*O,28*O,I,3),(H[$]=H[$]||[]).push(["isolato_oasi",$*2+(R>0?1:0),m+R,T+B,I,O]);st["oasi/quartiere"]=H.map(R=>[R[0][2],R[0][3],R[0][4],.5,9])}for(let m of["capitale","porto"]){let[T,O,H]=et[m],R=Pi(m),[B,I,$,f]=hn[m],v=m==="capitale",L=st[m+"/quartiere"]=[];if(st[m+"/piazza"]=[T,O,H,v?.2:.18],M(T,O,6.2,5.2,0,3),v?M(T,O-7,13.4,8.4,0,3):(st[m+"/chiesa"]=[T-.4,O-6,0,.19],M(T-.4,O-6,5.4,6.3,0,3)),v){let b=[Ut([[T,O+2.4],[T,O+24]],.7)];for(let j of Object.values(pe))if(j.mo==="strada"){let tt=j.pts.filter(ot=>Math.hypot(ot[0]-T,ot[1]-O)<21);tt.length>8&&b.push(tt)}Xe.push(...b.map(j=>{let tt=j.length;for(;tt&&x(j[tt-1][0],j[tt-1][1])<1.6;)tt--;return j.slice(0,tt)}));for(let j of Xe)for(let tt of j)for(let ot=-1.3;ot<=1.31;ot+=.4)for(let ft=-1.3;ft<=1.31;ft+=.4){let Mt=en(tt[0]+ot,tt[1]+ft);Mt>=0&&!Bt[Mt]&&(Bt[Mt]=5)}}let N=[];for(let b=-12;b<=12;b++)for(let j=-12;j<=12;j++){let tt=v?.5*B:(j&1)*.5*B,ot=b*B+tt+(v?(b<0?-1.2:1.2)+.7*Math.sin(Math.max(0,Math.abs(j)-2)*.55):(Be(b/3+R%97,j/3,2)-.5)*B*.7),ft=j*I+(v?1.1*Math.sin(b*.5+.6):(Be(b/3+40,j/3+R%89,2)-.5)*I*.9),Mt=T+ot,Tt=O+ft;N.push([Math.hypot(ot/1.12,ft)+(v?3*Be(Mt/9,Tt/9,2):.6*ue(b,j,R)),Mt,Tt,(ue(b,j,R+1)-.5)*.12,b,j])}N.sort((b,j)=>b[0]-j[0]);for(let b of N){if(L.length>=$)break;if(!yt(b[1],b[2])||x(b[1],b[2])<2.6||ae(b[1],b[2],2)>.22)continue;let j=!1;for(let[tt,ot]of[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6],[1.1,.4],[-1.1,-.4]])if(z(b[1]+tt,b[2]+ot,B*.86,I*.86,b[3])){b[1]+=tt,b[2]+=ot,j=!0;break}j&&(M(b[1],b[2],B*.9,I*.9,b[3],3),L.push([b[1],b[2],b[3],ue(b[4],b[5],R+2),b[0]]))}}for(let m of wt){let T=s.max[m+"/officina"]||0,O=st[m+"/officina"]=[],H=m==="capitale",R=m==="porto",[B,I,$]=et[m],f=Pi(m),v=H?Math.ceil(Math.max(152,T+8)/4):R?Math.ceil(Math.max(10,T+4)/2):Math.max(8,T+3),L=H?.172:.17,N=27.4*L*1.14,b=19*L*1.42,j=H?[B-19,I-33]:R?[B-8,I-10]:[B+(qt[m]?qt[m][0]:1)*(m==="colle"?17:14),I+(m==="colle"?5:Q[m]?7:-9)],tt=[];for(let ot=-12;ot<=12;ot++)for(let ft=-12;ft<=12;ft++){let Mt=ot*N+Math.floor(ot/3)*.8+(ue(ot,ft,f+5)-.5)*.25,Tt=ft*b+Math.floor(ft/2)*.8,ut=$+(H?-.12:.08),Xt=j[0]+Mt*Math.cos(ut)-Tt*Math.sin(ut),te=j[1]+Mt*Math.sin(ut)+Tt*Math.cos(ut);tt.push([Math.hypot(Mt/1.35,Tt)+1.5*ue(ot,ft,f+6),Xt,te,ut])}tt.sort((ot,ft)=>ot[0]-ft[0]);for(let ot of tt){if(O.length>=v)break;!yt(ot[1],ot[2])||ae(ot[1],ot[2],2)>.2||!z(ot[1],ot[2],N*.95,b*.92,ot[3])||((T||O.length<3)&&M(ot[1],ot[2],N*.95,b*.95,ot[3],3),O.push([ot[1],ot[2],ot[3],L]))}}st["colle/miniera"]=ie;{let m=st["porto/banchina"]=[],T=.2;for(let O=0;O<7;O++){let H=y[1]-2-O*14*T;m.push([A-.1,H,0,T]),M(A-2,H,5,2.9,0,3)}}let Ln=[];{let m=Ut(C.filter(R=>R[1]>-60),1),T=new Map;for(let R of m){let B=Math.round(R[0]);T.has(B)||T.set(B,[]),T.get(B).push(R[1])}let O=[],H=et.altofiume[1]+8;for(let R=-70;R<=320;R++){if(R>-12&&T.has(R)){let B=T.get(R);H=B.reduce((I,$)=>I+$,0)/B.length}O.push(H)}for(let R=0;R<O.length;R++){let B=0,I=0;for(let $=-40;$<=40;$++){let f=ge(R+$,0,O.length-1),v=Math.exp(-$*$/450);B+=O[f]*v,I+=v}Ln.push(B/I)}}let Ss=m=>{let T=ge(m+70,0,Ln.length-1.001),O=T|0;return _e(Ln[O],Ln[O+1],T-O)},Wr=m=>(Ss(m+4)-Ss(m-4))/8,wn=(m,T)=>[m-.75*Wr(m)*T+.5*(Be(m/7+5,T/7,2)-.5),Ss(m)+T+.9*(Be(m/11+31,T/9,2)-.5)],bs=(m,T,O,H)=>{let R=T&&!T.gira?T.b*Math.min(1,Math.hypot(m[3][0]-m[0][0],m[3][1]-m[0][1])/9)*Math.sin(Math.PI*ge(H)):0,B=R&&(Math.hypot(m[1][0]-m[0][0],m[1][1]-m[0][1])||1);return[_e(_e(m[0][0],m[1][0],O),_e(m[3][0],m[2][0],O),H)+(R&&R*(m[1][0]-m[0][0])/B),_e(_e(m[0][1],m[1][1],O),_e(m[3][1],m[2][1],O),H)+(R&&R*(m[1][1]-m[0][1])/B)]};{let m=[],O=(B,I,$)=>B*9.2+(B?2.6*(Be(I/24+B*7,$*5+20,2)-.5):0);acqua=(B,I)=>{let $=O(1,B,I)-.16,f=.4;for(;f<13;f+=.3){let v=wn(B,I*($-f)),L=en(v[0],v[1]);if(L<0||Bt[L]===1)break}return I*($-f)};for(let B=0;B<6;B++)for(let I of[1,-1]){let $=-34+5*ue(B,I,62),f=0,v=B%2===0,L=v?I:-I,N=.16,b=B?.34:0;for(;$<284;){let j=ue(f,B*2+(I>0?1:0),63),tt=B&&ue(f,B*I,65)<.27,ot=(Mt,Tt)=>!B&&!Tt?acqua(Mt,I):I*(O(B+Tt,Mt,I)+(Tt?-(v?N:b):v?b:N)),ft=(Mt,Tt)=>_e(I>0?ot(Mt,0):ot(Mt,1),I>0?ot(Mt,1):ot(Mt,0),Tt);if(tt){let Mt=11+2.6*j,Tt=j<.5?-1:1,ut={h:j,gira:tt,lato:Tt,c:$+Mt/2,f:B};for(let Xt=0;Xt<3;Xt++)m.push([$,$+Mt,(te,Me)=>ft(te,(Xt+Me)/3),ue(f*5+Xt,B*I,64),ut,[1,1,Xt===0,Xt===2]]);$+=Mt}else{let Mt=3+Math.floor(j*2.99),Tt={h:j,gira:tt,lato:L,c:$+Mt*1.95,f:B,b:ge((Be($/34+B*9,I*3+50,2)-.5)*7,-1.15,1.15)};for(let ut=0;ut<Mt;ut++){let Xt=3.3+1.25*ue(f*7+ut,B*I,66);m.push([$,$+Xt,ft,ue(f*7+ut,B*I,64),Tt,[ut===0,ut===Mt-1,1,1]]),$+=Xt}}$+=.45+.5*ue(f,B*I,67),f++}}let H=[];for(let[B,I,$,f,v,L]of m){let N=$((B+I)/2,.5),b=[wn(B,$(B,0)),wn(I,$(I,0)),wn(I,$(I,1)),wn(B,$(B,1))],j=wn((B+I)/2,N),tt=I-B,ot=$((B+I)/2,1)-$((B+I)/2,0),ft=Math.atan2(b[1][1]-b[0][1],b[1][0]-b[0][0]);if(U(j[1])-j[0]<7||ae(j[0],j[1],2.2)>.24||Math.hypot((j[0]-et.capitale[0])/27,(j[1]-et.capitale[1])/19)<1||Math.hypot(j[0]-et.porto[0],j[1]-et.porto[1])<8)continue;let Mt=0,Tt=0,ut=0,Xt=(zt,Pt)=>bs(b,v,zt,Pt);for(let zt=0;zt<9;zt++)for(let Pt=0;Pt<9;Pt++){let dt=Xt((zt+.5)/9,(Pt+.5)/9),me=en(dt[0],dt[1]);ut++,me<0||Bt[me]===1?Mt++:(Bt[me]===3||Bt[me]===4)&&Tt++}if(!v.gira&&ot<4.2||Mt/ut>.42||Tt/ut>.48)continue;let te=null,Me=v.gira?tt:ot;for(let zt of[1.4+1.5*f*f,2.2,3,4,5.2,6.4]){let Pt=v.lato>0?1-zt/Me:zt/Me,dt=v.gira?[Pt,.5]:[.5,Pt],me=Xt(dt[0],dt[1]);if(!(Pt<.1||Pt>.9||!z(me[0],me[1],2.9,2.3,ft))){te=[(dt[0]-.5)*tt,(dt[1]-.5)*ot,me[0],me[1]];break}}te&&H.push({c:j,an:ft,h:f,w:tt,H:ot,an4:b,casa:te,punto:Xt,gr:v,orli:L,gc:wn(v.c,N)})}let R=[];for(let B of wt){let I=B+"/podere",$=s.max[I]||0,f=s.P[B].terra||0;if(st[I]=[],!$&&!f)continue;let v=B==="colle"||B==="oasi"?8:Math.max($+4,Math.round(Math.min(72,.6*f))),[L,N]=et[B];if(B==="oasi"||B==="colle"){let tt=[];for(let ot=-5;ot<=5;ot++)for(let ft=-5;ft<=5;ft++){let Mt=L+(ot+.5)*6,Tt=N+(B==="colle"?8:0)+ft*4.8;tt.push([B==="colle"?Math.hypot(Mt-L-18,(Tt-N-12)*1.2):Math.hypot(ot*6,ft*4.8*1.2),Mt,Tt,ue(ot,ft,5)])}tt.sort((ot,ft)=>ot[0]-ft[0]);for(let[,ot,ft,Mt]of tt){if(st[I].length>=v)break;if(ae(ot,ft,1.8)>.18||!z(ot,ft,6*.95,4.8*.95,0))continue;M(ot,ft,6,4.8,0,4);let Tt=(Mt<.5?-1:1)*1.4;st[I].push([ot,ft,0,Mt,6,4.8,[[ot-6/2,ft-4.8/2],[ot+6/2,ft-4.8/2],[ot+6/2,ft+4.8/2],[ot-6/2,ft+4.8/2]],[Tt,-1,ot+Tt,ft-1]])}continue}for(let b of H)R.push([(Math.hypot(b.gc[0]-L,(b.gc[1]-N)*.5)+[0,2,12,15,34,38][b.gr.f]+.8*b.gr.h)/Math.sqrt(v/45),B,b,v])}R.sort((B,I)=>B[0]-I[0]);for(let[,B,I,$]of R){let f=st[B+"/podere"];if(!(I.per||f.length>=$)){I.per=B;for(let v=0;v<28;v++)for(let L=0;L<22;L++){let N=I.punto((v+.5)/28,(L+.5)/22),b=en(N[0],N[1]);b>=0&&!Bt[b]&&(Bt[b]=4)}f.push([I.c[0],I.c[1],I.an,I.h,I.w,I.H,I.an4,I.casa,I.gr,I.orli])}}}if(i.prova)return{posti:st,centro:et,linee:pe,ponti:Ct,occ:Bt,quote:Re,GW:Se,GH:ln,ISO:vt};let Es={...st};for(let m in Ne)Es[m]=(st[m]||[]).flatMap(T=>Array(Ne[m]).fill(T));for(let m of["colle/miniera","porto/banchina"])Es[m]=Array.from({length:84},(T,O)=>st[m][O%st[m].length]);return Object.assign({KY:Yi,KH:Ms,costa:U,quota:Jt,centro:et,linea:Ot,posti:Es,riva:x},Xr());function Xr(){let m=new Or({canvas:t,antialias:!0,powerPreference:"high-performance"});m.setPixelRatio(1),m.toneMapping=ni,m.autoClear=!1,m.shadowMap.enabled=!0,m.shadowMap.type=$o,m.shadowMap.autoUpdate=!1;let T=new lr,O=new lr,H=300,R=new ar(-1,1,1,-1,-H,H);R.up.set(0,1,0);let B=null,I=null,$=Sl-Ue,f=Gr-Ie,v=(D,X)=>ge((X-44+34*(Be(D/38+5,X/38,3)-.5)+7*(Be(D/12,X/12+8,2)-.5))/70),L=(D,X)=>{if(U(X)-D<2.5)return 0;let V=Jt(D,X),k=x(D,X),w=v(D,X),P=Be(D/23+11,X/16+4,3),q=Be(D/5+90,X/5,2),Y=(P-.5)*4.4+.22+.5*De(2.5,5.5,V)*De(-30,-52,X)+(q-.5)*.8;Y*=De(15,27,k+12*(Be(D/21+60,X/21,2)-.5)),Y-=1.5*De(.16,.44,w)+1.1*De(8.6,11.4,V)+.8*De(.85,1.2,ae(D,X,1.5));for(let nt in et)Y-=1.3*Ci(Math.hypot(D-et[nt][0],X-et[nt][1])/(nt==="capitale"?34:nt==="colle"?14:13));return ge(Y)},N=2,b=Math.round($/N)+1,j=Math.round(f/N)+1,tt=new Float32Array(b*j);for(let D=0;D<j;D++)for(let X=0;X<b;X++){let K=Ue+X*N,V=Ie+D*N;K>-75&&K<330&&V>-205&&V<175?tt[D*b+X]=L(K,V):K<330&&V<0&&(tt[D*b+X]=ge((Be(K/23+11,V/16+4,3)-.5)*3.6+.3-De(8.6,11.4,Jt(K,V))))}let ot=(D,X)=>{let K=ge((D-Ue)/N,0,b-1.001),V=ge((X-Ie)/N,0,j-1.001),k=K|0,w=V|0,P=w*b+k;return _e(_e(tt[P],tt[P+1],K-k),_e(tt[P+b],tt[P+b+1],K-k),V-w)},ft=new Uint8Array(Se*ln*4);for(let D=0;D<ln;D++)for(let X=0;X<Se;X++){let K=D*Se+X,V=Ue+X*We,k=Ie+D*We;ft[K*4]=255*ge((G[K]-W(V,k)/2)/10),ft[K*4+1]=255*(Bt[K]&&Bt[K]!==3&&Bt[K]!==4&&Bt[K]!==6?0:ot(V,k)),ft[K*4+2]=Bt[K]===2?255:0,ft[K*4+3]=255}let Mt=(D,X,K)=>{let V=new hr(D,X,K,Hn);return V.magFilter=V.minFilter=Vn,V.needsUpdate=!0,V},Tt=Mt(ft,Se,ln),ut=$+1,Xt=f+1,te=new Uint8Array(ut*Xt*4),Me=Mt(te,ut,Xt),zt=new Uint16Array(Se*ln);for(let D=0;D<ln;D++)for(let X=0;X<Se;X++){let K=D*Se+X;zt[K]=fu.toHalfFloat(ge(G[K]-W(Ue+X*We,Ie+D*We)/2,-8,30))}let Pt=new hr(zt,Se,ln,zr,ys);Pt.magFilter=Pt.minFilter=Vn,Pt.needsUpdate=!0;let dt={uRiva:{value:Pt},uSen:{value:new Float32Array(14)},uGranoP:{value:new ye},uNotte:{value:0},uGrano:{value:new ye},uCop:{value:1},uPrato:{value:new ye(1,1,1)},uFoglia:{value:new ye(1,1,1)},uSpoglio:{value:0},uNeve:{value:10},uPx:{value:.2},uKm:{value:.25},uOra:{value:0},uScorre:{value:0},uMin:{value:1},uGrande:{value:1},uFoce:{value:new lt},uFerma:{value:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches?1:0},uFer:{value:0},uMese:{value:6},uMappa:{value:Tt},uVita:{value:Me}},je=`varying vec3 vPos;
uniform float uNotte, uPx, uNeve, uFer, uMese, uCop; uniform vec3 uGrano, uGranoP, uPrato; uniform sampler2D uMappa, uVita, uRiva; uniform vec3 uFoce; uniform float uFerma;
${Object.entries({PRA1:[158,171,112],PRA2:[174,182,124],PRA3:[190,192,138],UMIDO:[144,164,102],COL1:[152,162,108],COL2:[172,174,124],SEC1:[222,203,152],SEC2:[208,187,134],SEC3:[234,218,172],SEC4:[192,188,122],TAV:[190,152,110],TAV2:[170,130,94],UAD:[226,209,164],ROC1:[168,154,138],ROC2:[142,130,122],ROC3:[192,178,156],NEVE:[232,236,242],SOTTO:[104,122,72],SABBIA:[238,222,178],BAGNA:[206,190,148],BOS:[142,116,80],TER1:[220,203,166],TER2:[208,189,150],TER3:[230,215,182],RIVA:[200,188,140],ERBA:[130,156,86],ARA1:[168,118,80],ARA2:[142,96,64],FOR1:[128,160,78],FOR2:[150,178,92],MAG1:[176,126,86],MAG2:[150,104,70],VIG1:[180,162,112],VIG2:[90,116,58],COLZA:[232,206,84],ORT1:[110,144,72],ORT2:[170,166,104],PASC:[166,190,108],CHIOMA:[92,122,60],INC1:[186,178,130],INC2:[170,168,118],INC3:[200,188,146],AIA:[208,188,146],CIGL:[104,122,66],ST1:[238,224,190],ST2:[208,188,150],ST3:[158,152,100],PIS:[226,206,158],MAS:[164,152,138],TRA:[122,100,82],ROT:[92,88,92],AC1:[158,196,180],AC2:[92,154,162],AC3:[62,122,138],AC4:[46,102,120],MA0:[178,218,202],MA1:[124,192,192],MA2:[88,162,180],MA3:[66,132,164],MA4:[54,110,148],SCH:[246,248,240],PAPA:[200,64,47],FE1:[198,158,124],FE2:[168,118,90],FE3:[214,180,144],FE4:[140,94,72],LAS1:[186,169,143],LAS2:[174,156,131]}).map(([D,X])=>`const vec3 ${D} = ${p_(...X)};`).join(`
`)}
${Ml}
      const vec2 TO = vec2(${Ue.toFixed(1)}, ${Ie.toFixed(1)}), TS = vec2(${$.toFixed(1)}, ${f.toFixed(1)});
      vec4 carta(sampler2D t, vec2 p, float c){ return texture2D(t, ((p - TO) / c + .5) / (TS / c + 1.)); }
`;function tn(D){let X=new ur({color:16777215,side:D.due?Yn:ii,polygonOffset:!!D.po,polygonOffsetFactor:0,polygonOffsetUnits:-(D.po||0),alphaToCoverage:!!D.bordo});return X.onBeforeCompile=K=>{Object.assign(K.uniforms,dt),K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPos;
`+(D.v0||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vPos = position;
`+(D.v1||"")),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
`+je+(D.f0||"")).replace("#include <color_fragment>",`vec3 col = vec3(.5); float alfa = 1., lume = 0.; vec2 p = vPos.xz;
${D.f1}
diffuseColor.rgb = col; diffuseColor.a = alfa; if (alfa < .02) discard;`).replace("#include <normal_fragment_maps>",D.n1||"").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += uNotte * lume * vec3(1., .62, .26);")},X.customProgramCacheKey=()=>D.nome,X}let Ve=(D,X,K,V,k)=>{let w=new En;for(let q in D)w.setAttribute(q,new Qe(D[q][0]instanceof Float32Array?D[q][0]:new Float32Array(D[q][0]),D[q][1]));X&&w.setIndex(X.BYTES_PER_ELEMENT?new Qe(X,1):X);let P=new Mn(w,K);return P.receiveShadow=!0,P.castShadow=!!k,P.frustumCulled=!1,P.renderOrder=V||0,P.matrixAutoUpdate=!1,T.add(P),P},pn=(D,X)=>{let V=Jt(D+.8,X)-Jt(D-.8,X),k=Jt(D,X+.8)-Jt(D,X-.8),w=Math.hypot(V,2*.8,k);return[-V/w,2*.8/w,-k/w]},Le=tn({nome:"terra",v0:"attribute vec4 aT; attribute float aC; varying vec4 vT; varying float vC;",v1:"vT = aT; vC = aC;",f0:"varying vec4 vT; varying float vC;",f1:`
      vec4 m = carta(uMappa, p, .5), w = carta(uVita, p, 1.);
      float q = vPos.y, n1 = fb(p * .045), n2 = fb(p * .2 + 9.), n3 = fb(p * 1.15 + 3.);
      vec3 fN = normalize(cross(dFdx(vPos), dFdy(vPos))); fN *= sign(fN.y); float pe = 1. - fN.y;
      vec3 c = mix(PRA1, PRA2, smoothstep(.34, .66, n1)); c = mix(c, PRA3, .55 * smoothstep(.5, .72, n2)); c = mix(c, UMIDO, .6 * smoothstep(.2, .8, vT.y)); c = mix(c, mix(COL1, COL2, smoothstep(.4, .6, n2)), smoothstep(.05, .4, vT.x)); c *= uPrato;
      // verso sud: l'erba si secca, poi la sabbia
      float z = vT.z + .16 * (n2 - .5) + .42 * (n1 - .5) * smoothstep(.0, .12, vT.z) * (1. - smoothstep(.55, .85, vT.z));   // a lingue e a macchie, mai una riga
      vec3 s = mix(SEC2, SEC1, smoothstep(.35, .65, n2)); s = mix(s, SEC3, .7 * smoothstep(.52, .62, vT.w + .10 * (n3 - .5))); c = mix(c, SEC4 * mix(vec3(1.), uPrato, .5), smoothstep(.04, .30, z)); c = mix(c, s, smoothstep(.26, .62, z));
      { float t = p.x - 60., d = abs(p.y - (101. - .06 * t + 7. * sin(t / 19.) + 3. * sin(t / 7.3 + 1.))) * .9 + .9 * (n3 - .5), e = smoothstep(2., 14., t); c = mix(c, SEC4 * .96, e * .5 * (1. - smoothstep(2.0, 5.2, d + 3. * (n2 - .5)))); c = mix(c, UAD, .7 * e * (1. - smoothstep(.7 + 1.1 * n2, 1.5 + 1.1 * n2, d))); c = mix(c, mix(TAV, TAV2, smoothstep(.4, .6, fb(vec2(p.x * .2, q * 2.2)))), smoothstep(.10, .26, pe) * smoothstep(.34, .6, vT.z)); }
      float fo = smoothstep(.20, .42, m.g + .30 * (n3 - .5)); c = mix(c, SOTTO * mix(.92, 1.1, n3), .84 * fo);
      float ro = smoothstep(.0, 1., (q + 3. * (n2 - .5) - 7.4) / 2.6 + 2.2 * (pe - .3)) * smoothstep(.5, .9, vT.x) * (1. - .7 * fo); vec3 r = mix(ROC1, ROC2, smoothstep(.40, .60, fb(p * .12 + 40.))); r = mix(r, ROC3, .55 * smoothstep(.50, .62, fb(vec2(dot(p, vec2(.7, .3)) * .16, q * .9)))); c = mix(c, r, ro);
      float ne = smoothstep(.34, .62, (q - uNeve) / 4.2 + .5 + 1.0 * (n2 - .5) + .9 * (n3 - .5) + .5 * (n1 - .5) - 1.5 * max(0., pe - .26)) * smoothstep(.6, .9, vT.x); c = mix(c, NEVE, ne);
      c *= mix(mix(.84, 1.10, vT.w), 1., .5 * ne);
      c = mix(c, ERBA, .55 * (1. - smoothstep(.05, .13, m.r + .05 * (n3 - .5))) * (1. - smoothstep(.2, .5, z)));
      float sp = 1. - smoothstep(1.6, 2.1, vC + 1.1 * (n3 - .5) - .8 * (n2 - .5)); c = mix(c, SABBIA, sp); c = mix(c, BAGNA, sp * (1. - smoothstep(.1, .5, vC)));
      float tb = smoothstep(.32, .46, w.r + .20 * (n3 - .5)); vec3 t = mix(TER1, TER2, smoothstep(.42, .58, fb(p * .7 + 60.))); t = mix(t, TER3, .6 * smoothstep(.58, .64, fb(p * 1.7))); c = mix(c, t * mix(1., .80, w.g), tb);
      float la = smoothstep(.42, .56, w.a + .06 * (n3 - .5)); c = mix(c, mix(LAS1, LAS2, smoothstep(.40, .62, fb(p * .9 + 20.))), la);   // il lastrico della citt\xE0
      // la montagna di ferro, come l'Erzberg: gradoni paralleli ad arco sopra il paese, il piano chiaro e la parete di ruggine. \xC8 questo che da lontano dice \xABqui si scava\xBB
      { float bo = smoothstep(.06, .24, w.b + .13 * (n3 - .5) + .22 * (fb(p * .9 + 17.) - .5)) * smoothstep(.01, .10, w.b);
        vec2 e = (p - vec2(${St[0].toFixed(2)}, ${(St[1]+2).toFixed(2)})) / vec2(1.25, .86); float R = length(e) + .9 * (fb(p * .07 + 3.) - .5) + .16 * (n3 - .5) + .05 * vPos.y, g = fract(R / 4. - .35), b = clamp(uPx / 4., .012, .12), lo = 1. - .35 * smoothstep(.1, .24, uPx);
        vec3 f = mix(FE1, FE3, smoothstep(.36, .64, fb(p * .5 + 33.))); f = mix(f, FE2, .30 * smoothstep(.52, .70, fb(p * 1.3 + 9.)));   // g va in su: piano, piede in ombra, parete, orlo in luce
        f *= 1. - .20 * smoothstep(.40, .64, g); vec3 m = mix(FE2, FE4, .25 + .5 * smoothstep(.35, .65, fb(vec2(atan(e.x, -e.y) * 34., R * .5)))) * mix(.84, 1.06, smoothstep(.66, .96, g));   // la parete, rigata dall'alto in basso
        float pa = smoothstep(.66 - b, .66 + b, g) * (1. - smoothstep(1. - b, 1., g)); f = mix(f, m, pa * (.62 + .38 * lo)); f = mix(f, FE3 * 1.07, .8 * (1. - smoothstep(.05, .05 + b, g)));
        c = mix(c, f, bo); }
      lume = .16 * w.r * w.r; col = c;`,n1:"{ vec3 fv = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); normal = normalize(mix(normal, fv, .62 * smoothstep(.15, .5, vT.x))); }"});{let D=new Float32Array(se*Ce*3);for(let X=0;X<Ce;X++)for(let K=0;K<se;K++){let V=(X*se+K)*3,k=(Y,nt)=>Qt[(ge(nt,0,Ce-1)*se+ge(Y,0,se-1))*3+1],w=k(K+1,X)-k(K-1,X),P=k(K,X+1)-k(K,X-1),q=Math.hypot(w,2*de,P);D[V]=-w/q,D[V+1]=2*de/q,D[V+2]=-P/q,He[(X*se+K)*4+2]=v(Qt[V],Qt[V+2])*(.12+.88*De(.75,1.5,Math.hypot((Qt[V]-et.oasi[0])/13.5,(Qt[V+2]-et.oasi[1]-1)/10)+.5*(Be(Qt[V]/5,Qt[V+2]/5,2)-.5)))}Ve({position:[Qt,3],normal:[D,3],aT:[He,4],aC:[rt,1]},nn,Le,0,!0)}function Ye(D,X,K,V,k=2){let w=[],P=[],q=[],Y=[],nt=0;return D.forEach((Z,ht)=>{let ct=D[Math.max(0,ht-1)],bt=D[Math.min(D.length-1,ht+1)],Rt=Math.hypot(bt[0]-ct[0],bt[1]-ct[1])||1,At=-(bt[1]-ct[1])/Rt,Dt=(bt[0]-ct[0])/Rt,Nt=X(Z,ht);ht&&(nt+=Math.hypot(Z[0]-D[ht-1][0],Z[1]-D[ht-1][1]));for(let Ft=0;Ft<=k;Ft++){let fe=Ft/k*2-1,oe=Z[0]+At*Nt*fe,jt=Z[1]+Dt*Nt*fe;w.push(oe,K(oe,jt,fe,Z),jt),P.push(...pn(oe,jt)),q.push(fe,nt,...V(Z,ht,Nt))}if(ht)for(let Ft=0;Ft<k;Ft++){let fe=ht*(k+1)+Ft,oe=fe-k-1;Y.push(oe,oe+1,fe,fe,oe+1,fe+1)}}),{P:w,Q:P,S:q,I:Y,l:nt}}let mn=D=>{let X={P:[],Q:[],S:[],I:[]};for(let K of D){let V=X.P.length/3;for(let k of K.P)X.P.push(k);for(let k of K.Q)X.Q.push(k);for(let k of K.S)X.S.push(k);for(let k of K.I)X.I.push(k+V)}return X},qe,gn;{let X=Ut(C,.6).filter(V=>V[0]<296);for(let V=0;V<4;V++)X=X.map((k,w)=>w&&w<X.length-1?[(X[w-1][0]+2*k[0]+X[w+1][0])/4,(X[w-1][1]+2*k[1]+X[w+1][1])/4]:k);let K=Ye(X,V=>W(V[0],V[1])/2+1.1,(V,k,w,P)=>Math.max(F(P[0],P[1])+.05,Jt(V,k)*.5+(F(P[0],P[1])+.05)*.5),(V,k,w)=>[w,V[0]],4);{let V=X.find(k=>U(k[1])-k[0]<0)||X[X.length-1];dt.uFoce.value.set(V[0],V[1],W(V[0],V[1])/2)}qe=Ve({position:[K.P,3],normal:[K.Q.map((V,k)=>k%3===1?1:0),3],aS:[K.S,4],aM:[K.P.filter((V,k)=>k%3===0).map((V,k)=>U(K.P[k*3+2])-V),1]},K.I,tn({nome:"fiume",due:!0,po:5200,bordo:!0,v0:"attribute vec4 aS; attribute float aM; varying vec4 vS; varying float vM;",v1:"vS = aS; vM = aM;",f0:"varying vec4 vS; varying float vM;",f1:`
        float n3 = fb(p * 1.3), n2 = fb(p * .42 + 4.), a = max(uPx, .03), d = -carta(uRiva, p, .5).r + .34 * (n2 - .5) + .16 * (n3 - .5);   // d: km dentro l'acqua
        alfa = clamp((d + .40) / a + .5, 0., 1.) * clamp((vM + .5) / a + .5, 0., 1.);
        vec3 c = mix(ERBA, RIVA, smoothstep(-.30, -.16, d)); float ac = clamp(d / a + .5, 0., 1.);
        vec3 b = mix(AC1, AC2, smoothstep(.0, .30, d)); b = mix(b, AC3, smoothstep(.16, .60, d + .2 * (n2 - .5))); b = mix(b, AC4, smoothstep(.6, 1.7, d + .4 * (n2 - .5))); b = mix(b, AC2, .30 * smoothstep(.60, .68, fb(vec2(vS.y * .34, d * 2.1 + 5.))) * smoothstep(.4, .8, d));
        b = mix(b, mix(AC3, MA2, .45), smoothstep(8., .4, vM)); alfa = min(alfa, mix(1., ac, smoothstep(1.4, .2, vM))); col = mix(c, b, ac);`}),2).geometry}{let[D,X]=et.oasi,K=[],V=[],k=[],w=[],P=48,q=Math.min(Jt(D,X),Jt(D+3,X),Jt(D-3,X))+.06;K.push(D,q,X+.5),V.push(0,1,0),k.push(0);for(let Y=0;Y<=P;Y++){let nt=Y/P*6.2832,Z=1+.12*Math.sin(nt*2+1)+.07*Math.sin(nt*3);K.push(D+Math.cos(nt)*6.3*Z,q,X+.5+Math.sin(nt)*4.1*Z),V.push(0,1,0),k.push(1),Y&&w.push(0,Y+1,Y)}Ve({position:[K,3],normal:[V,3],aD:[k,1]},w,tn({nome:"oasi",due:!0,po:5200,bordo:!0,v0:"attribute float aD; varying float vD;",v1:"vD = aD;",f0:"varying float vD;",f1:"float n3 = fb(p * 1.3), d = 1. - vD + .05 * (n3 - .5), a = max(uPx, .03) * .28; alfa = clamp((d - .03) / a + .5, 0., 1.); col = mix(ERBA * .9, AC1, clamp((d - .14) / a + .5, 0., 1.)); col = mix(col, AC2, smoothstep(.22, .36, d)); col = mix(col, AC3, smoothstep(.45, .8, d));"}),2)}{let D=[],X=[],K=[],V=[],k=[-.25,0,.5,1.5,4,9,18,36,70,180],w=0;for(let P=Ie;P<=Gr;P+=.5){let q=U(P);for(let Y of k)D.push(q+Y,.04,P),X.push(0,1,0),K.push(Y);if(w)for(let Y=0;Y<k.length-1;Y++){let nt=w*k.length+Y,Z=nt-k.length;V.push(Z,nt,Z+1,Z+1,nt,nt+1)}w++}gn=Ve({position:[D,3],normal:[X,3],aD:[K,1]},V,tn({nome:"mare",due:!0,po:3e3,bordo:!0,v0:"attribute float aD; varying float vD;",v1:"vD = aD;",f0:"varying float vD;",f1:`
        float n3 = fb(p * 1.1), n2 = fb(p * .16 + 4.), n1 = fb(p * .035), d = vD + .3 * (n3 - .5), a = max(uPx, .03), e = vD + 3. * (n2 - .5) * smoothstep(.5, 6., vD) + 16. * (n1 - .5) * smoothstep(4., 24., vD);
        alfa = clamp((d + .1) / a + .5, 0., 1.);
        vec3 c = mix(MA0, MA1, smoothstep(.2, 2.6, e)); c = mix(c, MA2, smoothstep(2.5, 11., e)); c = mix(c, MA3, smoothstep(9., 30., e)); c = mix(c, MA4, smoothstep(28., 78., e));
        c = mix(c, MA2, .30 * smoothstep(.50, .70, fb(p * vec2(.028, .085) + 3.)) * smoothstep(8., 26., vD));
        vec2 fo = p - uFoce.xy; float la = abs(fo.y + 1.2 * (n2 - .5) * smoothstep(0., 8., fo.x)) / (uFoce.z + .34 * max(0., fo.x)), pl = smoothstep(mix(1.35, 1.15, smoothstep(0., 6., fo.x)), mix(1.0, .35, smoothstep(0., 6., fo.x)), la + (.55 * (n2 - .5) + .10 * (n3 - .5)) * smoothstep(0., 5., fo.x)) * smoothstep(22., 0., fo.x + 6. * (n2 - .5)); c = mix(c, mix(mix(AC3, MA2, .45), MA3, smoothstep(0., 12., fo.x)), .92 * pl);
        float dR = -carta(uRiva, p, .5).r + .5 * (n2 - .5), fi = smoothstep(-1.1 - .25 * max(vD, 0.), .25, dR) * smoothstep(9., .3, vD); c = mix(c, mix(AC3, MA2, .45), fi); pl = max(pl, fi);   // alla riva il mare ha il colore del fiume, dentro il letto del fiume: niente taglio
        float sc = smoothstep(.0, .12, d) * (1. - smoothstep(.22 + .5 * n3, .34 + .5 * n3, d)) * (1. - pl); c = mix(c, SCH, .75 * sc); sc = smoothstep(.95, 1.1, d + .5 * (n2 - .5)) * (1. - smoothstep(1.16, 1.34, d + .5 * (n2 - .5))) * smoothstep(.45, .6, fb(p * vec2(.6, .35))) * (1. - pl); c = mix(c, SCH, uFerma * .35 * sc); col = c;`}),1).geometry}let Xn={strada:0,montagna:1,carraia:1,pista:2,ferrovia:3},Zi=tn({nome:"strade",due:!0,po:6400,bordo:!0,v0:"attribute vec4 aS; attribute float aN; varying vec4 vS; varying float vN;",v1:"vS = aS; vN = aN;",f0:"varying vec4 vS; varying float vN; uniform float uSen[14];",f1:`
      float n3 = fb(p * 1.7), n2 = fb(p * .45 + 8.), a = max(uPx, .02), w = 1.2, x = vS.x * w, ax = abs(x), t = vS.z, ac = vS.w; vec3 c; if (ac > .5) discard;
      if (t > 29.){ x = vS.x * .95; ax = abs(x); alfa = clamp((.90 - ax) / a + .5, 0., 1.); c = mix(ST1 * 1.04, ST1 * .98, smoothstep(.4, .6, n2)); c = mix(c, LAS2 * .80, clamp((.05 + .3 * uPx - abs(ax - .62)) / a + .5, 0., 1.)); c = mix(c, mix(ST1, LAS1, .35), step(.62, ax) * .8 * (1. - clamp((.05 + .3 * uPx - abs(ax - .62)) / a + .5, 0., 1.))); }
      else if (t < 1.5){ float me = (t < .5 ? .50 : .42) + .06 * (n2 - .5) + 1.5 * max(uPx - .05, 0.), bd = .09 + .75 * uPx;   /* da lontano la strada si allarga e ha l'orlo di terra scura, come su una carta */ alfa = clamp((me - ax + .12 * (n3 - .5)) / a + .5, 0., 1.); c = mix(ST1, ST2, smoothstep(.06, .02, abs(ax - .19)) * .8 * (1. - smoothstep(.1, .2, uPx))); c = mix(c, ST2, .35 * smoothstep(.55, .6, n2)); c = mix(vec3(BOS), c, clamp((me - bd - ax + .08 * (n3 - .5)) / a + .5, 0., 1.)); }
      else if (t > 3.5){ if (uSen[int(t - 3.5)] < .5) discard; alfa = clamp((.36 + .16 * (n2 - .5) - ax + .2 * (n3 - .5)) / a + .5, 0., 1.); c = mix(TER1, TER2, smoothstep(.3, .7, n3)) * (1.04 - .12 * smoothstep(.10, .04, abs(ax - .16))); }
      else if (t < 2.5){ float tr = smoothstep(.25, .34, n2); alfa = clamp((.13 + .05 * n3 - abs(ax - .2)) / a + .5, 0., 1.) * tr; c = PIS; if (uPx > .12){ alfa = clamp((.38 - ax + .2 * (n3 - .5)) / a + .5, 0., 1.) * mix(.55, 1., tr); } }
      else { float k = vS.y / max(vN, .1), fatto = step(k, uFer); float tp = abs(fract(vS.y / .34) - .5) * .34; alfa = clamp((.50 - ax + .12 * (n3 - .5)) / a + .5, 0., 1.) * fatto; c = mix(MAS, MAS * 1.14, smoothstep(.5, .56, n3));
        float tv = 1. - smoothstep(.10, .16, uPx); c = mix(c, TRA, tv * clamp((.07 - tp) / a + .5, 0., 1.) * step(ax, .36)); c = mix(c, TRA, (1. - tv) * .55 * step(ax, .3)); c = mix(c, ROT, clamp((.035 + uPx * .22 - abs(ax - .2)) / a + .5, 0., 1.));
        if (uFer < -.5) discard; if (fatto < .5){ alfa = clamp((.50 + .34 * (n2 - .5) - ax + .42 * (n3 - .5)) / a + .5, 0., 1.); c = mix(TER1, TER2, smoothstep(.36, .62, n3)) * (.90 + .16 * smoothstep(.2, .34, ax)); } }
      col = c;`}),$i=null,oi="",Ji=!0;function mr(){let D=Object.keys(pe).join();if(D===oi)return;oi=D,$i&&(T.remove($i),$i.geometry.dispose());let X=[],K=[];for(let k of Object.values(pe)){if(k.mo==="fiume")continue;let w=Ye(k.pts,()=>1.2,(P,q)=>Jt(P,q)+.03,P=>[Xn[k.mo]??0,x(P[0],P[1])<-.1||k.mo==="pista"&&Wt(P[0],P[1])[1]<.3?1:0],2);X.push(w);for(let P=0;P<w.P.length/3;P++)K.push(w.l)}ve.forEach((k,w)=>{let P=Ye(k,()=>1.2,(q,Y)=>Jt(q,Y)+.03,()=>[4+w,0],2);X.push(P);for(let q=0;q<P.P.length/3;q++)K.push(P.l)});for(let k of Xe){let w=Ye(k,()=>.95,(P,q)=>Jt(P,q)+.04,()=>[30,0],2);X.push(w);for(let P=0;P<w.P.length/3;P++)K.push(w.l)}let V=mn(X);$i=Ve({position:[V.P,3],normal:[V.Q,3],aS:[V.S,4],aN:[K,1]},V.I,Zi,4),Ji=!0}let Ki=[];for(let D of wt)(st[D+"/podere"]||[]).forEach((X,K)=>Ki.push({id:D,i:K,p:X,h:X[3],st:0}));let Ii=null,Zn=11,ai=10;{let D=[],X=[],K=[],V=[],k=[],w=[];for(let q of Ki){let[,,,Y,nt,Z,ht,ct,bt]=q.p,Rt=D.length/3,At=bt?[bt.h,bt.gira?1:0,bt.lato]:[Y,1,Math.sign(ct[0]||1)];q.o=Rt,q.qui=(Dt,Nt)=>bs(ht,bt,Dt/nt+.5,Nt/Z+.5);for(let Dt=0;Dt<=ai;Dt++)for(let Nt=0;Nt<=Zn;Nt++){let Ft=(Nt/Zn-.5)*nt,fe=(Dt/ai-.5)*Z,[oe,jt]=q.qui(Ft,fe);D.push(oe,Jt(oe,jt)+.03,jt),X.push(...pn(oe,jt)),K.push(Ft,fe,Y,0),V.push(nt/2,Z/2,ct[0],ct[1]),k.push(...At)}for(let Dt=0;Dt<ai;Dt++)for(let Nt=0;Nt<Zn;Nt++){let Ft=Rt+Dt*(Zn+1)+Nt;w.push(Ft,Ft+Zn+1,Ft+1,Ft+1,Ft+Zn+1,Ft+Zn+2)}}Ii=Ve({position:[D,3],normal:[X,3],aL:[K,4],aZ:[V,4],aG:[k,3]},w,tn({nome:"campi",due:!0,po:4200,bordo:!0,v0:"attribute vec4 aL, aZ; attribute vec3 aG; varying vec4 vL, vZ; varying vec3 vG;",v1:"vL = aL; vZ = aZ; vG = aG;",f0:`varying vec4 vL, vZ; varying vec3 vG;
        float riga(float x, float per, float px){ float f = abs(fract(x / per) - .5) * 2.; return mix(smoothstep(.35, .65, f), .5, smoothstep(.35, .8, px / per * 1.6)); }
        float punti(vec2 l, float per, float r, float quanti, float seme, float a){ vec2 g = l / per, i = floor(g), f = (fract(g) - .5) * per; float h = h21(i + seme * 13.7); f += (vec2(h21(i + 3.1 + seme), h21(i + 7.7 + seme)) - .5) * per * .3; return step(h, quanti) * clamp((r - length(f)) / a + .5, 0., 1.); }`,f1:`
        if (vL.w < .5) discard; vec3 gra = mix(uGrano, uGranoP, .92 * smoothstep(.12, .95, clamp(fract(vG.x * 23.7) + .3 * (fract(vL.z * 23.7) - .5), 0., 1.))); { float k = fract(vL.z * 777.1); if (uMese > 5.5 && uMese < 6.5) gra = mix(gra, mix(gra, FOR2, .62), smoothstep(.50, .95, k)); gra *= mix(vec3(1.05, 1.06, 1.14), vec3(.95, .91, .84), fract(vL.z * 411.3)); } vec4 ma = carta(uMappa, p, .5), vi = carta(uVita, p, 1.); vec2 l = vL.xy; float h = vL.z, h2 = fract(h * 71.3), h3 = fract(h * 317.7), h4 = fract((fract(h * 131.9) < .62 ? vG.x : h) * 913.1), n3 = fb(p * 1.4), n2 = fb(p * .5 + 2.), a = max(uPx, .02);
        vec2 e = vZ.xy - abs(l) - .03 - .08 * (n3 - .5); float bo = min(e.x, e.y), ri = ma.r * 10. - .62 - .5 * (n2 - .5), pa = (.36 - vi.r - .14 * (n3 - .5)) * 4.; alfa = clamp(bo / a + .5, 0., 1.) * clamp(ri / a + .5, 0., 1.) * clamp(pa / a + .5, 0., 1.); bo = min(bo, min(ri, pa));
        float vs = vG.y, sx = -sign(vG.z), me = vs > .5 ? vZ.x : vZ.y, lu = vs > .5 ? l.x : l.y, dx = lu * sx + me * (.42 + .30 * h3), fi = me + lu * sx;   // dx > 0: il campo grande, lontano dalla stradina; fi: quanto manca alla stradina
        vec2 q = l - vZ.zw, ca = vec2(1.24, .98) - abs(q) - .12 * (n3 - .5); float ai = min(ca.x, ca.y); vec3 c; bool gr = dx > 0.; float ve = vs > .5 ? l.y : l.x, vo = vs > .5 ? l.x : l.y, tip = 0.;
        if (gr){ if (h4 < .10) tip = 6.; else if (h4 < .18) tip = 3.; else if (h4 < .35) tip = 2.; else if (h4 < .42) tip = 7.; else if (h4 < .47) tip = 5.; } else { float k = fract(h * 511.3); tip = k < .18 ? 1. : k < .34 ? 2. : k < .48 ? 3. : k < .62 ? 4. : k < .72 ? 5. : k < .86 ? 6. : 7.; }
        vec3 ter = mix(ARA1, ARA2, riga(ve, .30, uPx));
        if (tip < .5){ float s = riga(ve + .05 * (n2 - .5), .30, uPx), b = floor(ve / 1.3 + h * 7.); c = mix(ter, gra * (.95 + .10 * s), clamp(uCop * (.78 + .44 * s), 0., 1.)) * (.89 + .21 * h21(vec2(b, h * 91.)));
          if (uMese > 4.5 && uMese < 6.5 && fract(h * 131.7) < .42){ float pp = smoothstep(.50, .60, fb(vec2(ve * 1.1 + h * 40., (l.x + l.y) * .22))); float vi = 1. - smoothstep(.045, .075, uPx), pu = max(punti(l + .03, .23, .034, .9, h, a), punti(l + vec2(.41, .13), .31, .03, .9, h + .37, a)); c = mix(c, PAPA, mix(pp * (.62 + .3 * smoothstep(.4, .6, n3)) * mix(.5, .42, smoothstep(.09, .2, uPx)), pu * smoothstep(.1, .6, pp), vi)); }   // da lontano una macchia rossa, da vicino tanti papaveri
          if (uMese > 6.6 && uMese < 8.6){ float ba = punti(l + .07, .8, .13, .5, h, a); c = mix(c, c * .62, ba); c = mix(c, gra * 1.12, punti(l, .8, .125, .5, h, a)); } }
        else if (tip < 1.5){ c = mix(FOR1, FOR2, step(.5, fract(ve / 1.2 + h))) * (.97 + .06 * n3); }
        else if (tip < 2.5){ float s = riga(ve, .28, uPx); c = mix(MAG1, MAG2, s); c *= .95 + .1 * h21(vec2(floor(ve / .7), h * 37.)); float k = smoothstep(3.5, 6.5, uMese) * (1. - smoothstep(9., 10., uMese)); c = mix(c, ORT1 * (.9 + .24 * s), .85 * k); }
        else if (tip < 3.5){ float s = riga(ve, .38, uPx), k = riga(vo, .3, uPx), es = smoothstep(3., 5., uMese) * (1. - smoothstep(10.8, 11.8, uMese)); vec3 f = VIG2; if (uMese > 9.5 && uMese < 11.5) f = VIG2 * vec3(1.9, .95, .6); f = mix(VIG1 * .66, f, es); c = mix(VIG1, f * mix(1.12, .9, k), smoothstep(.42, .58, s) * .9); if (uPx > .3) c = mix(VIG1, f, .5 + .25 * sin(ve * 9.)); }
        else if (tip < 4.5){ float b = floor(l.y / .46 + h * 5.), k = h21(vec2(b, h * 53.)); c = k < .34 ? ORT1 : k < .67 ? ORT2 : FOR1; c *= .93 + .12 * riga(l.y, .23, uPx); }
        else if (tip < 5.5){ float fio = step(3.5, uMese) * step(uMese, 5.5); c = mix(mix(FOR2, ORT2, .4), COLZA, fio) * (.95 + .1 * riga(ve, .3, uPx)); }
        else if (tip < 6.5){ c = mix(PASC, FOR2, smoothstep(.35, .65, n2)) * uPrato; float pe = punti(l, .46, .062, .16, h, a); c = mix(c, c * .7, punti(l + vec2(-.03, .03), .46, .062, .16, h, a)); c = mix(c, vec3(.86, .84, .78), pe * (1. - smoothstep(.1, .2, uPx))); }
        else { c = mix(PASC, ORT2, .3) * uPrato; float pe = .66, es = smoothstep(3.2, 4.6, uMese) * (1. - smoothstep(10.5, 11.8, uMese)); vec2 g = l / pe, f = (fract(g) - .5) * pe; float al = max(a, .03), o2 = clamp((.21 - length(f - vec2(.10, -.05))) / al + .5, 0., 1.), ch = clamp((.21 - length(f)) / al + .5, 0., 1.); c = mix(c, c * .68, o2); vec3 k = mix(vec3(.30, .24, .18), CHIOMA, es); if (uMese > 3.5 && uMese < 4.5) k = vec3(.86, .66, .66); c = mix(c, k * (1.12 - .5 * length(f + vec2(.06, -.06)) / .3), ch * mix(.6, 1., es)); }
        c = mix(AIA * .96, c, clamp((abs(dx) - .05) / a + .5, 0., 1.) * .8 + .2);
        c *= .95 + .10 * fract(h * 57.3); c = mix(c, CIGL, (1. - clamp((bo - .07) / a + .5, 0., 1.)) * .6); c = mix(c, AIA, (1. - clamp((fi - .30 - .12 * (n2 - .5)) / a + .5, 0., 1.)) * .9);   // le strisce si toccano: fra l'una e l'altra un filo d'erba, in testa la stradina bianca
        if (vL.w > 1.5){ c = mix(INC1, INC2, smoothstep(.36, .64, n2)); c = mix(c, INC3, .4 * smoothstep(.5, .7, n3)); c = mix(c, CIGL, (1. - clamp((bo - .12) / a + .5, 0., 1.)) * .5); } if (vL.w > 2.5) c = mix(mix(PASC, PRA3, smoothstep(.3, .7, n2)) * uPrato, CIGL, (1. - clamp((bo - .12) / a + .5, 0., 1.)) * .45);
        c = mix(c, vL.w > 1.5 ? mix(AIA, INC2, .6) : AIA, clamp(ai / a + .5, 0., 1.) * step(vL.w, 2.5)); c = mix(c, SEC2 * .94, .42 * smoothstep(52., 64., p.y)); lume = .10 * clamp(ai + .4, 0., 1.) * step(vL.w, 1.5); col = c;`}),3).geometry.attributes.aL}let Su=(D,X)=>{if(D.st!==X){D.st=X;for(let K=0;K<(Zn+1)*(ai+1);K++)Ii.array[(D.o+K)*4+3]=X;Ii.needsUpdate=!0}},jo=(D,X)=>{let K=new ur({color:16777215,shadowSide:ii});return K.onBeforeCompile=V=>{V.uniforms.uNotte=dt.uNotte,V.uniforms.uFoglia=dt.uFoglia,V.uniforms.uSpoglio=dt.uSpoglio,V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tinta; varying vec4 vTinta;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTinta = tinta;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vTinta; uniform float uNotte, uSpoglio; uniform vec3 uFoglia;`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 tt = vTinta.rgb * vTinta.rgb; `+(X?"if (tt.g > tt.r * .98) tt = mix(tt * uFoglia, dot(tt, vec3(.3, .59, .11)) * vec3(1.62, 1.04, .66), uSpoglio);":"")+" diffuseColor.rgb *= tt;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += uNotte * step(.5, vTinta.a) * vec3(1.5, .92, .38);")},K.customProgramCacheKey=()=>D,K},bu=jo("cose",!1),Eu=jo("foglie",!0),wu=new Set(["quercia","quercia_b","faggio","pioppo","frutteto_albero"]),ws=new ye(1,1,1),qr={},ci=(D,X,K,V,k,w,P,q,Y,nt)=>{let Z=l(X);if(!Z)return null;let ht=Z.geo.length,ct=(Math.floor(K)%ht+ht)%ht,bt=Z.nome+"|"+ct,Rt=[V,k,w,P,q,Y||ws,nt||1];return(D[bt]||(D[bt]={p:Z,a:ct,L:[]})).L.push(Rt),Rt},ta={},Nn={};function Tu(D){let X=Cs<1.8,K=Cs,V=new Set([...Object.keys(ta),...Object.keys(Nn)]);for(let k in qr)V.has(k)||(qr[k].count=0);for(let k of V){let w=ta[k],P=Nn[k],q=(w||P).p,Y=(w?w.L.length:0)+(P?P.L.length:0),nt=qr[k];(!nt||nt.instanceMatrix.count<Y)&&(nt&&(T.remove(nt),nt.dispose()),nt=qr[k]=new _s(q.geo[(w||P).a],wu.has(q.nome)?Eu:bu,Math.ceil(Y*1.25)+4),nt.instanceColor=new qi(new Float32Array(nt.instanceMatrix.count*3),3),nt.castShadow=nt.receiveShadow=!0,nt.frustumCulled=!1,nt.matrixAutoUpdate=!1,nt.renderOrder=-1,T.add(nt));let Z=nt.instanceMatrix.array,ht=nt.instanceColor.array,ct=/^casolar/.test(q.nome)?De(1.2,3.4,K):1,bt=_e(.56,1,ct),Rt=_e(.84,1,ct),At=_e(.94,1,ct),Dt=0;if(X&&/^(casolare_chiuso|carriola_uva)$/.test(q.nome)){nt.count=0;continue}for(let Nt of[w,P])if(Nt)for(let Ft of Nt.L){if(Ft[0]<D.u0||Ft[0]>D.u1||Ft[1]<D.v0||Ft[1]>D.v1)continue;let fe=Ft[4]*bt,oe=Math.cos(Ft[3])*fe,jt=Math.sin(Ft[3])*fe,Kt=Dt*16;Z[Kt]=oe,Z[Kt+1]=0,Z[Kt+2]=jt,Z[Kt+3]=0,Z[Kt+4]=0,Z[Kt+5]=fe*Ft[6],Z[Kt+6]=0,Z[Kt+7]=0,Z[Kt+8]=-jt,Z[Kt+9]=0,Z[Kt+10]=oe,Z[Kt+11]=0,Z[Kt+12]=Ft[0],Z[Kt+13]=Ft[2],Z[Kt+14]=Ft[1],Z[Kt+15]=1,ht[Dt*3]=Ft[5].r*Rt,ht[Dt*3+1]=Ft[5].g,ht[Dt*3+2]=Ft[5].b*At,Dt++}nt.count=Dt,nt.instanceMatrix.needsUpdate=!0,nt.instanceColor.needsUpdate=!0}}let Ts=[1.06,.96,1.34],li=(D,X,K,V,k)=>{let w=1+V*(k-.5)*2;return new ye(D*w,X*w,K*w)},Au=(D,X)=>{let K=en(D,X);return K>=0&&Bt[K]===0},Qi=(D,X)=>{let K=en(D,X);return K>=0&&(Bt[K]===0||Bt[K]===4)};a.quercia_b&&(a.leccio={...a.quercia_b,nome:"leccio"});let bl=[];{let X=0,K=!1,V=(w,P,q,Y,nt,Z,ht,ct)=>{if(X++,K){bl.push([w,P,q,Y,Jt(q,Y)-.05,ct??Z*6.283,nt*(.8+.42*(Z*37.3%1)),ht,.92+.22*(Z*91.7%1),Z*17.1%1]);return}ci(ta,w,P,q,Y,Jt(q,Y)-.05,ct??Z*6.283,nt*(.8+.42*(Z*37.3%1)),ht,.92+.22*(Z*91.7%1))};for(let w=Math.floor(-205/2);w<175/2;w++)for(let P=Math.floor(-75/2);P<322/2;P++){let q=ue(P,w,31),Y=(P+(w&1)*.5+.66*(ue(P,w,32)-.5))*2,nt=(w+.66*(ue(P,w,33)-.5))*2,Z=U(nt)-Y,ht=en(Y,nt);if(K=ht>=0&&(Bt[ht]===3||Bt[ht]===4||Bt[ht]===6||!Bt[ht]&&ie.some(oe=>Math.hypot((Y-oe[0])/13,(nt-oe[1])/9.5)<1)),Z<2.4||!K&&!Au(Y,nt))continue;let ct=ot(Y,nt),bt=Jt(Y,nt),Rt=v(Y,nt),At=Be(Y/26+7,nt/26,2),Dt=Be(Y/11+70,nt/11,2),Nt=ue(P,w,34),Ft=li((.92+.2*At)*Ts[0],(.94+.14*At)*Ts[1],(.9+.06*At)*Ts[2],.05,ue(P,w,35)),fe=ct<.42;if(ct>.26+.34*q){let oe=bt+5*(At-.5),jt=li((.98+.16*Dt)*Ts[0],(1+.08*Dt)*Ts[1],.92*Ts[2],.05,ue(P,w,35));oe>6.6?V(Dt>.52||bt>8?"abete_b":"abete",Dt>.5?0:1,Y,nt,.29,q,Ft):Z<26&&nt>-70?V("pino_marittimo",Dt>.5?0:1,Y,nt,.29,q,Ft,(q-.5)*1.3):fe&&q<.3?V("cespuglio",q*20<2?0:1,Y,nt,.4,q,Ft):oe>4.3?V("faggio",Dt>.6?1:0,Y,nt,.3,q,li(.84+.12*At,.84+.1*At,.86,.05,ue(P,w,35))):At<.42?V(Nt<.16?"leccio":"pino_marittimo",Nt<.16?2:Dt>.5?0:1,Y,nt,.28,q,Nt<.16?jt:Ft,(q-.5)*1.3):V("leccio",Nt<.2?0:2,Y,nt,.29,q,Nt<.2?li(.86,.88,.86,.04,q):jt);continue}if(!K){if(Rt>.4){Nt<.014?V(Nt<.009?"cespuglio":"roccia",1,Y,nt,.32,q,Nt<.009?new ye(1.15,1.02,.8):new ye(1.16,1,.8)):Rt<.62&&Dt>.62&&Nt<.2&&V("olivo",0,Y,nt,.3,q,Ft);continue}bt>8&&Nt<.03?V("roccia",0,Y,nt,.4,q,ws):ct>.1&&Nt<.16&&bt<7?V(Nt<.1?bt>4.4?"faggio":"leccio":"cespuglio",bt>4.4||Nt>=.1?0:2,Y,nt,Nt<.1?.28:.36,q,Ft):Nt<.014&&bt<6&&x(Y,nt)>6&&V("quercia_b",0,Y,nt,.28,q,Ft)}}K=!1;let k=(w,P,q,Y)=>{let nt=Ut(w,P);for(let Z=1;Z<nt.length-1;Z++){let ht=nt[Z-1],ct=nt[Z+1],bt=Math.hypot(ct[0]-ht[0],ct[1]-ht[1])||1;for(let Rt of[-1,1]){let At=q(nt[Z])*Rt;Y(nt[Z][0]-(ct[1]-ht[1])/bt*At,nt[Z][1]+(ct[0]-ht[0])/bt*At,Z,Rt)}}};k(C,1.35,w=>W(w[0],w[1])/2+1.1,(w,P,q,Y)=>{if(w>282||P<-70)return;let nt=Be(q/11+(Y>0?40:0),3.3,2),Z=ue(q,Y,51);nt<.53||!Qi(w,P)||(Z<.72?V("pioppo",nt>.62?1:0,w,P,.22,Z,li(1,1,.94,.05,Z)):Z<.9&&V("cespuglio",0,w,P,.26,Z,ws))});for(let w in pe)/capitale/.test(w)&&/ripa/.test(w)&&k(pe[w].pts,1.8,()=>1.1,(P,q,Y,nt)=>{Qi(P,q)&&Math.hypot(P-et.capitale[0],q-et.capitale[1])>7&&V("cipresso",0,P,q,.2,ue(Y,nt,52),ws)});{let[w,P]=et.oasi;for(let q=0;q<400;q++){let Y=ue(q,1,55)*6.283,nt=1.04+2.1*Math.pow(ue(q,2,55),1.7),Z=w+Math.cos(Y)*6.8*nt,ht=P+.5+Math.sin(Y)*4.8*nt,ct=en(Z,ht),bt=[1.5,2.8].some(At=>Bt[en(Z,ht-At)]===3);if(ct<0||bt||Bt[ct]===4||[1.6,3].some(At=>Bt[en(Z,ht-At)]===4)||Math.sin(Y)>.25&&nt<1.5&&ue(q,4,55)<.8||Bt[ct]===2||Bt[ct]===3||Bt[ct]===1&&nt<1.12)continue;let Rt=ue(q,3,55);V(Rt<.2&&nt<1.5?"cespuglio":"palma",q&1,Z,ht,Rt<.2&&nt<1.5?.34:.27,Rt,ws)}}In.push(["faro",0,U(-35)-3.2,-35,.5,.21]),c.alberi=X}let ea="",na=(D,X,K)=>{let V=new Map;for(let k of s.slot[D+"/"+X]||[]){if(k.nm>K)continue;let w=k.s||0,P=k.mm<0||k.mm>K,q=V.get(w);P?V.set(w,{si:P,da:k.nm}):(!q||!q.si&&k.mm>q.da)&&V.set(w,{si:P,da:k.mm})}return V},gr=(D,X,K)=>{let V=Ne[D+"/"+X]||1,k=new Map;for(let[w,P]of na(D,X,K)){let q=Math.floor(w/V);k.get(q)||k.set(q,P.si)}return[...k].sort((w,P)=>w[0]-P[0])};function hi(D,X,K,V,k,w,P=0,q,Y){return ci(Nn,D,X,K,V,Jt(K,V)+P,k,w,q,Y)}let As=[],El={},_n=null,Yr=D=>{let X=et[D];_n=El[D]={u:X[0],v:X[1],q:Jt(X[0],X[1]),su:2,giu:2,sx:2,dx:2}};function sn(D,X,K,V,k,w,P=.8){let q=l(D);if(!q)return null;let Y=q.w*w*.5*P,nt=q.d*w*.5*P,Z=1e9;for(let[ht,ct]of[[0,0],[-Y,-nt],[Y,-nt],[-Y,nt],[Y,nt]])Z=Math.min(Z,Jt(K+ht,V+ct));if(_n){let ht=q.w*w*.5,ct=q.d*w*.5;_n.su=Math.max(_n.su,(_n.v-V+ct*.5)*Yi+(Z-_n.q+q.h*w)*Ms),_n.giu=Math.max(_n.giu,(V-_n.v+ct)*Yi-(Z-_n.q)*Ms),_n.sx=Math.max(_n.sx,_n.u-K+ht),_n.dx=Math.max(_n.dx,K-_n.u+ht)}return As.push([K,V,q.w*w*.5+1.2,q.d*w*.5+1.2,Math.cos(k),Math.sin(k),0]),ci(Nn,D,X,K,V,Math.max(.02,Z),k,w)}let un=(D,X,K,V,k,w,P)=>{let q=Math.cos(k),Y=Math.sin(k);for(let nt=-K/2;nt<=K/2;nt+=.7)for(let Z=-V/2;Z<=V/2;Z+=.7){let ht=Math.round(D+nt*q-Z*Y-Ue),ct=Math.round(X+nt*Y+Z*q-Ie);if(ht>0&&ct>0&&ht<ut-1&&ct<Xt-1){let bt=(ct*ut+ht)*4+w;te[bt]=Math.max(te[bt],P)}}};function Ru(){let D=new Uint8Array(te);for(let X=1;X<Xt-1;X++)for(let K=1;K<ut-1;K++){let V=(X*ut+K)*4;for(let k=0;k<4;k++){let w=D[V+k]*4+(D[V+k-4]+D[V+k+4]+D[V+k-ut*4]+D[V+k+ut*4])*2+D[V+k-4-ut*4]+D[V+k+4-ut*4]+D[V+k-4+ut*4]+D[V+k+4+ut*4];te[V+k]=w>>4}}Me.needsUpdate=!0}let ia=new Wo(1,2),_r={},Rs=null,wl=[],Tl=0,Cu={officina:[[9.5,7.2,24]],officina_b:[[-9,7.5,20]],officina_c:[[.4,8,23.4]],ferriera:[[16,8,27],[9.8,10.6,24]],caldaia:[[5.2,2.2,16.2]]},Al=(D,X,K,V,k,w,P,q,Y)=>{for(let[nt,Z,ht]of Cu[X]||[])D.push([V+q*(nt*Math.cos(P)+Z*Math.sin(P)),w+q*ht,k+q*(nt*Math.sin(P)-Z*Math.cos(P)),q,K,Y])},Pu=(D,X,K,V=.2)=>{Qi(D,X)&&hi(K<.45?"quercia_b":K<.7?"faggio":"cespuglio",K>.7?0:K*2,D,X,K*9,K>.7?.27:V,-.04,li(1,1,.94,.05,K))},Zr=(D,X,K,V)=>{let k=Array(V).fill(0);for(let[w,P]of na(D,X,K))P.si&&k[w%V]++;return k},Rl=D=>s.M[D]?.L?.colle?.g||0,sa=(D,X,K,V,k)=>{for(let w=Math.floor(X-V*1.5-Ie);w<=X+V*1.5-Ie;w++)for(let P=Math.floor(D-K*1.5-Ue);P<=D+K*1.5-Ue;P++){if(P<1||w<1||P>ut-2||w>Xt-2)continue;let q=P+Ue,Y=w+Ie;if(Math.hypot((q-D)/K,(Y-X)/V)+.9*(Be(q/3.1,Y/3.1,2)-.5)<1){let Z=(w*ut+P)*4;te[Z]=Math.max(te[Z],k)}}},Cl=(D,X,K,V)=>{for(let k=Math.floor(X-V*1.5-Ie);k<=X+V*1.5-Ie;k++)for(let w=Math.floor(D-K*1.5-Ue);w<=D+K*1.5-Ue;w++){if(w<1||k<1||w>ut-2||k>Xt-2)continue;let P=w+Ue,q=k+Ie,Y=Math.hypot((P-D)/K,(q-X)/V)+.5*(Be(P/4.3+9,q/4.3,2)-.5);if(Y<1){let nt=(k*ut+w)*4+2;te[nt]=Math.max(te[nt],255*ge((1-Y)*2.1))}}As.push([D,X,K*.98,V*.98,1,0,0])};function Iu(D){for(let w in Nn)delete Nn[w];te.fill(0),As=[];let X=[],K={};for(let w of wt)K[w]=na(w,"podere",D);let V=dt.uMese.value===9||dt.uMese.value===10;for(let w of Ki){let P=K[w.id].get(w.i),q=!!P,Y=q&&!P.si,[,,nt,Z,ht,ct,,bt]=w.p,Rt=Math.floor(Z*1e4),At=w.qui,Dt=Y&&D-P.da>30;if(Su(w,q?Dt?3:Y?2:1:0),!q||Dt){for(let jt=0;jt<(Dt?3:Z<.4?1:0);jt++){let Kt=At((Z*(7+jt*4)%1-.5)*ht*.8,(Z*(31+jt*6)%1-.5)*ct*.8);Qi(Kt[0],Kt[1])&&Math.hypot(Kt[0]-bt[2],Kt[1]-bt[3])>1.8&&hi(Z*(3+jt)%1<.5?"quercia_b":"cespuglio",0,Kt[0],Kt[1],Z*6,Z*(3+jt)%1<.5?.25:.34,-.04)}if(!q)continue}if(As.push([w.p[0],w.p[1],ht/2+.5,ct/2+.5,Math.cos(nt),Math.sin(nt),1]),sn(Y?"casolare_chiuso":Rt%2?"casolare":"casolare_b",Rt>>1,bt[2],bt[3],nt+(Z*57%1-.5)*.36,.13,.7),Dt)continue;if(V&&!Y&&Z*37%1<.4){let jt=bt[2]-.95+(Z*41%1-.5)*.5,Kt=bt[3]+1.2;Qi(jt,Kt)&&x(jt,Kt)>.9&&hi("carriola_uva",Z*43%1<.7?0:1,jt,Kt,Z*19,.17)}let Nt=li(1,1,.94,.05,Z),Ft=(jt,Kt)=>Math.abs(jt-bt[0])<1.8&&Math.abs(Kt-bt[1])<1.5;if(Z*11%1<.62){let jt=At(ge(bt[0]-Math.sign(bt[0]||1)*2,-ht/2+.3,ht/2-.3),bt[1]+(Z*17%1-.5)*.9);Qi(jt[0],jt[1])&&hi(["leccio","pioppo","cipresso","leccio","olivo"][Rt%5],Rt%5%3?0:2,jt[0],jt[1],Z*9,.19,-.03,Nt)}let fe=w.p[8],oe=w.p[9]||[1,0,1,0];for(let jt=0;jt<4;jt++){let Kt=jt>1,Oe=fe&&Kt===!fe.gira;if(!oe[jt]||Oe&&(jt%2?1:-1)===fe.lato||(fe?fe.h*(29+jt*13)%1>(Oe?.5:.72):Z*(29+jt*13)%1>.3))continue;let xn=Math.round((Kt?ht:ct)/.85),Tn=jt%2?1:-1;for(let rn=0;rn<xn;rn++){let on=ue(Rt,jt,rn);if(on<.2)continue;let On=(rn+.5)/xn-.5,Ni=Kt?On*ht:Tn*(ht/2+.2),es=Kt?Tn*(ct/2+.15):On*ct;if(Ft(Ni,es))continue;let Qn=At(Ni,es),Ls=on>.8;Qi(Qn[0],Qn[1])&&x(Qn[0],Qn[1])>.9&&hi(Ls?"leccio":"cespuglio",Ls?2:0,Qn[0],Qn[1],on*6,Ls?.2:.19+.09*on,-.03,Nt)}}}{let w=st["colle/piazza"],P=st["colle/chiesa"],q=w[3],Y=Rl(D),nt=ge(Math.floor((Y-700)/300),0,12),Z=22*q,ht=Math.ceil(Math.max(0,Y-300*nt)/50);if(Yr("colle"),Y>20&&sa(w[0],w[1],5.4,4.4,235),Y>120&&sn("piazza",2,w[0],w[1],w[2],q,.5),Y>=550){let ct=Y<1e3?.62:1,bt=sn("chiesa",Pi("colle")>>>3,P[0],P[1]+(1-ct)*1.2,P[2],P[3]*ct,.6);un(P[0],P[1],27*q*ct,31*q*ct,P[2],0,235),bt&&ct===1&&(bt[6]=1.16)}vt.colle.forEach((ct,bt)=>{let[Rt,At,Dt,Nt,Ft,fe]=ct[0];if(bt<nt){un(Dt,Nt,34*fe,26*fe,Ft,0,235),sn(Rt,At,Dt,Nt,Ft,fe,.8),Z=Math.max(Z,Math.hypot(Dt-w[0],Nt-w[1])+13*fe);return}if(ht<=0)return;let oe=Math.abs(Math.sin(Ft))>.7,jt=(oe?27:36)*fe,Kt=(oe?36:27)*fe,Oe=oe?Ft-Math.sign(Math.sin(Ft))*Math.PI/2:Math.abs(Ft)>1.6?Ft-Math.sign(Ft)*Math.PI:Ft,xn=oe?1:2,Tn=oe?3:2;sa(Dt,Nt,jt*.6,Kt*.6,235),sa((Dt+w[0])/2,(Nt+w[1])/2,2,1.8,225),Z=Math.max(Z,Math.hypot(Dt-w[0],Nt-w[1])+13*fe);for(let rn=0;rn<Tn*xn&&ht>0;rn++,ht--){let on=Math.floor(rn/xn),On=ue(bt,rn,83),Ni=(rn%xn-(xn-1)/2)*3.15+(on&1?.55:-.35)*(bt&1?1:-1),es=((Tn-1)/2-on)*(oe?1.85:2.15);sn("baracca",Math.floor(On*97),Dt+Ni*Math.cos(Oe)-es*Math.sin(Oe)+(On-.5)*.3,Nt+Ni*Math.sin(Oe)+es*Math.cos(Oe),Oe+(On*7%1-.5)*.3,.172,.8)}}),_r.colle=Z}for(let w in qt){if(w==="colle")continue;let P=st[w+"/piazza"],q=st[w+"/chiesa"],Y=Pi(w),nt=P[3],Z=gr(w,"quartiere",D),ht=30*nt;Yr(w),un(P[0],P[1],34*nt,30*nt,P[2],0,255),un(q[0],q[1],27*nt,31*nt,q[2],0,255),sn("piazza",Y,P[0],P[1],P[2],P[3],.5);{let ct=sn("chiesa",Y>>>3,q[0],q[1],q[2],q[3],.6);ct&&(ct[6]=1.16)}vt[w].forEach((ct,bt)=>{let Rt=Z.find(At=>At[0]===bt);for(let[At,Dt,Nt,Ft,fe,oe]of ct){let jt=l(At);if(!Rt||!Rt[1]){let Kt=ue(Math.round(Nt*9),Math.round(Ft*9),3);for(let Oe=0;Oe<3;Oe++)Pu(Nt+(Kt*(7+Oe*5)%1-.5)*4,Ft+(Kt*(13+Oe*7)%1-.5)*3,Kt*(3+Oe)*5%1);continue}un(Nt,Ft,jt.w*oe*.94,jt.d*oe*.94,fe,0,255),un((Nt+P[0])/2,(Ft+P[1])/2,12*oe,12*oe,0,0,/isolato/.test(At)?230:0),sn(At,Dt,Nt,Ft,fe,oe,.8),ht=Math.max(ht,Math.hypot(Nt-P[0],Ft-P[1])+jt.d*oe*.45)}}),_r[w]=ht}{let[w,P]=et.oasi,q=gr("oasi","quartiere",D),Y=8;Yr("oasi"),Object.assign(_n,{su:8,giu:7,sx:9,dx:9}),vt.oasi.forEach((nt,Z)=>{let ht=q.find(ct=>ct[0]===Z);if(ht&&ht[1])for(let[ct,bt,Rt,At,Dt,Nt]of nt){let Ft=sn(ct,bt,Rt,At,Dt,Nt,.8);Ft&&(Ft[5]=new ye(1,.84,.66)),un(Rt,At,4.6,3.8,Dt,0,150),Y=Math.max(Y,Math.hypot(Rt-w,At-P)+1.5)}}),_r.oasi=Y}for(let w of wt){let P=w==="capitale",q=w==="porto",Y=st[w+"/piazza"],nt=et[w][2];if(P||q){let ct=gr(w,"quartiere",D),bt=st[w+"/quartiere"],[Rt,At,,Dt]=hn[w],Nt=st[w+"/chiesa"],Ft=Math.floor((gr(w,"ufficio",D).filter(oe=>oe[1]).length+10)/20),fe=6;if(Yr(w),sn("piazza",1,Y[0],Y[1],nt,Y[3],.5),un(Y[0],Y[1],7,6,nt,0,255),un(Y[0],Y[1],8.6,7,nt,3,255),P){un(Y[0],Y[1]-6.6,13,9,0,3,255);for(let jt of Xe)jt.forEach((Kt,Oe)=>{if(un(Kt[0],Kt[1],2.4,2.4,0,3,255),Oe%2||Oe<5||Oe>jt.length-3)return;let xn=Math.atan2(jt[Oe+1][1]-jt[Oe-1][1],jt[Oe+1][0]-jt[Oe-1][0]);for(let Tn of[1,-1]){let rn=Kt[0]-Math.sin(xn)*1.22*Tn,on=Kt[1]+Math.cos(xn)*1.22*Tn,On=en(rn,on);On>=0&&(Bt[On]===5||!Bt[On])&&Math.hypot((rn-Y[0])/4.4,(on-Y[1])/3.4)>1&&hi("leccio",2,rn,on,Oe,.115,0,li(1,1,.94,.05,ue(Oe,Tn+2,7)))}});let oe=sn("palazzo_governo",0,Y[0],Y[1]-7,0,.205,.6);oe&&(oe[6]=1.15),un(Y[0],Y[1]-7,10,7,0,0,255)}if(Nt){let oe=sn("chiesa",Pi(w)>>>3,Nt[0],Nt[1],Nt[2],Nt[3],.6);oe&&(oe[6]=1.16),un(Nt[0],Nt[1],5.6,6,0,0,255)}ct.forEach(([oe,jt])=>{let Kt=bt[oe];if(!Kt||!jt)return;un(Kt[0],Kt[1],Rt*1.02,At*1.04,Kt[2],0,255),un(Kt[0],Kt[1],Rt*1.12,At*1.14,Kt[2],3,255);let Oe=Kt[3],xn=Math.floor(Oe*1e4);fe=Math.max(fe,Math.hypot(Kt[0]-Y[0],Kt[1]-Y[1])+1.5);let Tn=P?Kt[4]<14+7*Oe?"isolato_citta":Oe<.5?"isolato_paese_b":"isolato_paese":oe<3?"isolato_citta":xn&1?"isolato_paese":"isolato_paese_b";(P&&oe%7===3&&(oe-3)/7<Ft||q&&oe%5===4&&(oe-4)/5<Ft)&&(Tn="ufficio");{let rn=sn(Tn,xn>>2,Kt[0],Kt[1],Kt[2]+(xn&1?Math.PI:0),Dt,.8),on=Oe*53%1;rn&&(rn[5]=on<.3?ws:new ye(...on<.5?[.86,.92,.98]:on<.7?[1,.97,.84]:on<.86?[.84,.84,.86]:[.95,1.04,1]))}}),_r[w]=fe}_n=null;let Z=gr(w,"officina",D),ht=st[w+"/officina"];Z.forEach(([ct,bt])=>{let Rt=ht[ct];if(!Rt)return;let At=Math.floor(ue(ct,Pi(w),4)*1e4);if(!bt)return;un(Rt[0],Rt[1],27*Rt[3]*1.1,19*Rt[3]*1.36,Rt[2],0,255),un(Rt[0],Rt[1],27*Rt[3],19*Rt[3],Rt[2],1,150);let Dt=P&&ct%9===3?"ferriera":["officina","officina_b","officina_c"][At%3],Nt=Dt==="ferriera"?Rt[3]*.82:Rt[3],Ft=sn(Dt,At>>2,Rt[0],Rt[1],Rt[2],Nt,.7);Ft&&Al(X,Dt,At,Rt[0],Rt[1],Ft[2],Rt[2],Nt)})}{let w=Zr("colle","miniera",D,ie.length);ie.forEach((P,q)=>ie.forEach((Y,nt)=>{if(nt<=q||!w[q]||!w[nt])return;Math.hypot(P[0]-Y[0],P[1]-Y[1])<17&&Cl((P[0]+Y[0])/2,(P[1]+Y[1])/2,5.4,4.4)}))}let k=[2,1,3,0,4].find(w=>Zr("colle","miniera",D,ie.length)[w]);Zr("colle","miniera",D,ie.length).forEach((w,P)=>{if(dt.uSen.value[P]=w?1:0,!w)return;for(let ct=0;ct<ve[P].length;ct+=2)As.push([ve[P][ct][0],ve[P][ct][1],1,1,1,0,1]);let[q,Y]=ie[P],nt=ue(P,3,84),Z=P&1?-1:1,ht=Math.min(3,w);Cl(q,Y+.4,8.2,6.2),sn("miniera_base",0,q+Z*1.5,Y-.4,(nt-.5)*.24,P===k?.2:.25,.5),sn("discarica",0,q-Z*2.6,Y+2.1,nt*6,.11+.025*ht+.02*nt,.4);{let ct=sn("caldaia",0,q-Z*4.5,Y-.5,0,.19,.5);ct&&Al(X,"caldaia",900+P,q-Z*4.5,Y-.5,ct[2],0,.19,1)}for(let ct=0;ct<ht;ct++)P===k&&sn("pozzo",0,q-Z*(1.5+(ct===1?2.4:0))+(ct===2?Z*5.2:0),Y-.5-(ct?1.3:0),(nt-.5)*.3,ct?.26:.44,.5)}),Zr("porto","banchina",D,st["porto/banchina"].length).forEach((w,P)=>{let q=st["porto/banchina"][P];if(q){if(!w)return void ci(Nn,"molo_muro",0,q[0],q[1],.05,0,q[3]);ci(Nn,"banchina",P,q[0],q[1],.05,0,q[3]),un(q[0]-3.6,q[1],3,3,0,0,255),P%3===0&&ci(Nn,"nave_mercantile",P%2,q[0]+18.4*q[3],q[1]-1.6,.02,Math.PI/2,.158)}}),g.forEach(([w,P,q],Y)=>ci(Nn,Y<g.length-1?"molo_tratto":"molo_testa",0,w,P,.03,q,.2)),ci(Nn,"nave_mercantile",1,A+17,y[1]+15,.02,2.8,.158);for(let[w,P,q,Y,nt,Z]of In)sn(w,P,q,Y,nt,Z,.5);for(let w of Ct)w[4]==="ferrovia"&&dt.uFer.value<.99||ci(Nn,"ponte",0,w[0],w[1],F(w[0],w[1])-.02,w[2],w[3],null,1.05);if(s.ferrovia&&dt.uFer.value>=0&&dt.uFer.value<.99){let w=Ot({a:s.ferrovia.A,b:s.ferrovia.B,mo:"ferrovia"});for(let P=Math.ceil(w.length*dt.uFer.value)+3,q=0;P<w.length-2;P+=4,q++){let Y=Math.atan2(w[P+1][1]-w[P-1][1],w[P+1][0]-w[P-1][0]),nt=q&1?.7:-.7,Z=w[P][0]-Math.sin(Y)*nt,ht=w[P][1]+Math.cos(Y)*nt;x(Z,ht)>.3&&hi("paletto",0,Z,ht,Y,.23)}}for(let w of Object.values(pe))if(w.mo==="strada")for(let P=5;P<w.pts.length-5;P+=5){let q=w.pts[P],Y=Math.atan2(w.pts[P+1][1]-w.pts[P-1][1],w.pts[P+1][0]-w.pts[P-1][0]),nt=q[0]+Math.sin(Y)*.95,Z=q[1]-Math.cos(Y)*.95,ht=en(nt,Z);ht>=0&&Bt[ht]!==1&&Bt[ht]!==3&&Math.hypot(nt-et.capitale[0],Z-et.capitale[1])>21&&hi("palo",0,nt,Z,Y+Math.PI/2,.2)}if(s.ferrovia&&dt.uFer.value>=.99){let w=Ot({a:s.ferrovia.A,b:s.ferrovia.B,mo:"ferrovia"}),P=.18;for(let q of[w,w.slice().reverse()])for(let Y=4;Y<q.length*.4;Y++){let nt=q[Y],Z=Math.atan2(q[Y+3][1]-q[Y-3][1],q[Y+3][0]-q[Y-3][0]),ht=!1;for(let ct of[1,-1]){let bt=ct>0?Z:Z+Math.PI,Rt=nt[0]-Math.sin(bt)*10.8*P,At=nt[1]+Math.cos(bt)*10.8*P;if(z(Rt,At,45*P,15*P,bt,4)&&ae(Rt,At,2)<.15){sn("stazione",Y,Rt,At,bt,P,.6),un(Rt,At,47*P,22*P,bt,0,235),ht=!0;break}}if(ht)break}}for(let w of bl)As.some(P=>{let q=w[2]-P[0],Y=w[3]-P[1],nt=Math.abs(q*P[4]+Y*P[5])/P[2],Z=Math.abs(Y*P[4]-q*P[5])/P[3];return P[6]?nt<1&&Z<1:nt<1.5&&Z<1.5&&Math.hypot(nt,Z)<.94+.4*w[9]})||ci(Nn,...w.slice(0,9));Pl(et.capitale,42,1),Lu(et.capitale,30),Pl(et.porto,18,2),Ru(),Uu(X)}function Lu([D,X],K){let V=(k,w)=>te[(Math.round(w-Ie)*ut+Math.round(k-Ue))*4+3]>120;for(let k=-K;k<=K;k+=1.15)for(let w=-K;w<=K;w+=1.25){let P=ue(Math.round(w*9),Math.round(k*9),72),q=D+w+(P-.5)*.8,Y=X+k+(P*7%1-.5)*.8,nt=en(q,Y);if(P>.62||nt<0||Bt[nt]&&Bt[nt]!==3||x(q,Y)<1.4||[[0,0],[.8,0],[-.8,0],[0,.8],[0,-.8]].some(ht=>V(q+ht[0],Y+ht[1])))continue;let Z=0;for(let[ht,ct]of[[1,0],[-1,0],[0,1],[0,-1]])for(let bt=2;bt<=9;bt++)if(V(q+ht*bt,Y+ct*bt)){Z++;break}Z<3&&(P>.2||![[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]].some(ht=>V(q+ht[0],Y+ht[1])))||hi(P<.34?"leccio":P<.48?"quercia_b":P<.55?"cipresso":"cespuglio",P<.34?2:0,q,Y,P*20,P<.34?.19:P<.48?.2:P<.55?.16:.24,-.03,li(1,1,.94,.05,P))}}function Pl([D,X],K,V){let k=Math.round(D-Ue)-K,w=Math.round(X-Ie)-K,P=2*K+1,q=new Uint8Array(P*P),Y=(ht,ct)=>((w+ct)*ut+k+ht)*4;for(let ht=0;ht<P;ht++)for(let ct=0;ct<P;ct++)k+ct<ut&&w+ht<Xt&&(q[ht*P+ct]=te[Y(ct,ht)]>190?1:0);let nt=(ht,ct)=>{let bt=ht;for(let Rt of[1,P]){let At=new Uint8Array(P*P);for(let Dt=0;Dt<P;Dt++)for(let Nt=0;Nt<P;Nt++){let Ft=ct?0:1;for(let fe=-V;fe<=V;fe++){let oe=Rt===1?Nt+fe:Dt+fe,jt=oe<0||oe>=P?ct?0:1:bt[Rt===1?Dt*P+oe:oe*P+Nt];Ft=ct?Math.max(Ft,jt):Math.min(Ft,jt)}At[Dt*P+Nt]=Ft}bt=At}return bt},Z=nt(nt(q,!0),!1);for(let ht=1;ht<P-1;ht++)for(let ct=1;ct<P-1;ct++){let bt=ht*P+ct;if(!Z[bt]||q[bt])continue;let Rt=k+ct+Ue,At=w+ht+Ie;if(x(Rt,At)<1.4||U(At)-Rt<3)continue;te[Y(ct,ht)]=235,te[Y(ct,ht)+3]=255;let Dt=ue(ct,ht,71),Nt=en(Rt,At);Dt<.3&&Nt>=0&&Bt[Nt]===0&&hi(Dt<.2?"leccio":"cipresso",Dt<.2?2:0,Rt+Dt,At-Dt,Dt*20,Dt<.2?.17:.15,0,li(1,1,.94,.05,Dt))}}let ra=12,Du=new Pn({transparent:!0,depthWrite:!1,uniforms:{uOra:dt.uOra,uN:dt.uNotte,uG:dt.uGrande,uMin:dt.uMin},vertexShader:`attribute vec4 aB; attribute vec3 aF; uniform float uOra, uG, uMin; varying vec3 vN, vE; varying float vT;
        void main(){ float t = aF.y > 1.5 ? clamp((uOra - aF.x) / 2.6, 0., 1.) : fract(uOra / 9. + aF.x), h = aF.z, s = aB.w * uG, T = t * 5.4, b = .18 * sin(uOra * .31 + aB.x * .05) + .1 * sin(uOra * .83 + aB.z * .2);
          float r = s * (.95 + 2.5 * t) * (.8 + .4 * h) * smoothstep(0., .10, t) * (1. - .3 * smoothstep(.60, 1., t)) * (aF.y > .5 && aF.y < 1.5 ? uMin : 1.);
          vec3 c = aB.xyz + s * vec3(.3 + (1.7 + 2. * b) * T + .42 * T * T, .5 + 2.5 * T - .12 * T * T, -(.5 - b) * T + (h - .5) * T * .5); vT = t; vN = normal; vE = (viewMatrix * vec4(normal, 0.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(c + position * r * vec3(1.12, .9, 1.), 1.); }`,fragmentShader:"varying vec3 vN, vE; varying float vT; uniform float uN; void main(){ vec3 n = normalize(vN); float l = .5 + .5 * dot(n, normalize(vec3(-.62, .70, .36))); vec3 c = mix(vec3(.66, .63, .62), vec3(.94, .915, .87), smoothstep(.12, .86, l)); float al = smoothstep(.10, .80, abs(normalize(vE).z)) * mix(.80, .0, smoothstep(.15, 1., vT)); c = mix(c * vec3(.90, .88, .88), c, smoothstep(.0, .35, vT)); gl_FragColor = vec4(mix(c, c * vec3(.26, .31, .42), uN), al); }"}),Il=D=>{let X=new Zo;X.index=ia.index,X.setAttribute("position",ia.attributes.position),X.setAttribute("normal",ia.attributes.normal),X.setAttribute("aB",new qi(new Float32Array(D*4),4)),X.setAttribute("aF",new qi(new Float32Array(D*3),3)),X.instanceCount=D;let K=new Mn(X,Du);return K.frustumCulled=!1,O.add(K),K};function Uu(D){if(Rs&&(O.remove(Rs),Rs.geometry.dispose(),Rs=null),c.camini=D.length,wl=D,!D.length)return;Rs=Il(D.length*ra);let{aB:X,aF:K}=Rs.geometry.attributes,V=0;for(let[k,w,P,q,Y,nt]of D)for(let Z=0;Z<ra;Z++,V++)X.setXYZW(V,k,w,P,q),K.setXYZ(V,(Z+.5*ue(Y,Z))/ra+ue(Y,77),nt||0,ue(Y,Z,5))}let ji=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ui=null,fi=10,ts=10,xr=1,$n=4,Fn=0,Jn=0,Cs=1,$r=0,Jr=0,Ze=null,Li=!0,oa=!0,aa=!0,vr=-1,Ll=!0,yr=new Pn({depthTest:!0,depthFunc:Dr,depthWrite:!0,uniforms:{tC:{value:null},tD:{value:null},uB:{value:new Je},uN:dt.uNotte,uC:{value:new Pe},uSc:dt.uScorre,uNub:{value:ji?0:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 vUv; uniform sampler2D tC, tD; uniform vec4 uB; uniform float uN, uSc, uNub; uniform vec2 uC;
${Ml}
        void main(){ float d = texture2D(tD, vUv).r; vec3 c = texture2D(tC, vUv).rgb; float y = (vUv.y - .5) * uB.y, z = (d * 2. - 1.) * ${H.toFixed(1)}; float v = uC.y - y * ${Yi.toFixed(5)} - z * ${Ms.toFixed(5)};
          float uu = uC.x + (vUv.x - .5) * uB.x, ca = exp(-pow((v - 1.) / 27., 2.)) * smoothstep(-60., 60., uu) * (1. - smoothstep(286., 300., uu)); c *= mix(vec3(1.), mix(vec3(.965, .975, .99), vec3(1.085, 1.01, .90), ca), 1. - uN);
          { vec2 q = vec2(uu - uSc * 2.4, v * 1.5 + uSc * .5) / 44.; float nu = smoothstep(.53, .76, vn(q) * .62 + vn(q * 2.3 + 9.) * .27 + vn(q * 5.3 + 3.) * .11); c *= mix(vec3(1.), vec3(.80, .845, .90), nu * uNub * (1. - uN)); }   // l'ombra delle nuvole che passano, col vento del fumo
          vec3 a = mix(vec3(.60, .70, .80), vec3(.030, .045, .085), uN); c = mix(c, a, .62 * smoothstep(-95., -215., v)); vec2 g = (vUv - .5) * vec2(1., .9); c *= 1. - .22 * smoothstep(.16, .62, dot(g, g) * 1.35);
          gl_FragColor = vec4(c, 1.); gl_FragDepth = d; #include <colorspace_fragment>
        }`.replace("#include",`
#include`)}),Dl=new Mn(new gs(2,2),yr),Ul=new lr;Dl.frustumCulled=!1,Ul.add(Dl);let ca=xl.clone(),Nl=new lt().crossVectors(new lt(0,1,0),ca).normalize(),Nu=new lt().crossVectors(ca,Nl);function Fl(){for(let X of[B,I])if(X){for(let K of[X.sole,X.sole.target,X.cielo,X.fronte,X.fronte.target])K.removeFromParent();X.sole.dispose()}B=vl(T,r),I=vl(O,r),dt.uNotte.value=r?1:0;let D=B.sole;D.castShadow=!0,D.shadow.mapSize.set(4096,4096),D.shadow.radius=1.7,D.shadow.camera.near=1,D.shadow.camera.far=700,D.shadow.bias=-12e-5,Ze=null,Li=!0}function Fu(){let D=fi/2/$n,X=ts/2/($n*Yi),K=Fn-D,V=Fn+D,k=Jn-X,w=Jn+X;if(Ze&&K>=Ze.u0&&V<=Ze.u1&&k>=Ze.v0&&w<=Ze.vv&&$n/Ze.s<1.3&&!aa)return;aa=!1;let P=.14*(V-K),q=2;Ze={u0:K-P,u1:V+P,v0:k-P,vv:w+P,s:$n};for(let bt=Ze.v0;bt<Ze.vv+22;bt+=3)for(let Rt=Ze.u0;Rt<Ze.u1;Rt+=3){let At=Jt(Rt,bt);At>q&&(q=At)}q+=3.5,Ze.v1=Ze.vv+q*Ms/Yi,Tu({u0:Ze.u0-q*.95-3,u1:Ze.u1+3,v0:Ze.v0-3,v1:Ze.v1+q*.7+3});let Y=new lt((Ze.u0+Ze.u1)/2,0,(Ze.v0+Ze.v1)/2),nt=B.sole,Z=[1e9,-1e9,1e9,-1e9],ht=new lt;for(let bt of[Ze.u0,Ze.u1])for(let Rt of[-.5,q])for(let At of[Ze.v0,Ze.v1]){ht.set(bt,Rt,At).sub(Y);let Dt=ht.dot(Nl),Nt=ht.dot(Nu);Z[0]=Math.min(Z[0],Dt),Z[1]=Math.max(Z[1],Dt),Z[2]=Math.min(Z[2],Nt),Z[3]=Math.max(Z[3],Nt)}nt.target.position.copy(Y),nt.target.updateMatrixWorld(),nt.position.copy(Y).addScaledVector(ca,350),nt.updateMatrixWorld();let ct=nt.shadow.camera;ct.left=Z[0],ct.right=Z[1],ct.bottom=Z[2],ct.top=Z[3],ct.updateProjectionMatrix(),nt.shadow.normalBias=1.3*Math.max(Z[1]-Z[0],Z[3]-Z[2])/4096,m.shadowMap.needsUpdate=!0}function Ou(){let D=fi/2/$n,X=ts/2/$n;R.left=-D,R.right=D,R.top=X,R.bottom=-X,R.position.set(Fn,Yi,Jn+Ms),R.lookAt(Fn,0,Jn),R.updateProjectionMatrix(),R.updateMatrixWorld(),dt.uPx.value=1/($n*xr),dt.uKm.value=1/$n,yr.uniforms.uB.value.set(2*D,2*X,0,0),yr.uniforms.uC.value.set(Fn,Jn+Ms)}let v_={},Kr={},Bu=new Go(1,20).rotateX(-Math.PI/2),zu=new rr({color:1844256,transparent:!0,opacity:.28,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-7e3}),Di=null,Ui=null,Ol={grano:"grano",minerale:"minerale",manufatti:"casse",legno:"legno"},Mr=["altofiume","gualdo","mezzavalle","soglia","ripa","porto"],ku=[0,4,2,6,1,5,3,7],Kn={},Vu={fiume:6.4,strada:5},Hu={fiume:{grano:700,manufatti:700},strada:{}},Bl={fiume:1600,strada:420,ferrovia:9e3},zl={fiume:2.1,strada:2.7,ferrovia:6.5},Gu=D=>{let X=[0];for(let K=1;K<D.length;K++)X.push(X[K-1]+Math.hypot(D[K][0]-D[K-1][0],D[K][1]-D[K-1][1]));return X};function kl(D,X,K,V){let k=Gu(X),w=k[k.length-1],P=Vu[V==="fiume"?"fiume":"strada"],q=8*Math.ceil(w/P/8);return Kn[D]={k:D,mo:V,pts:X,cum:k,L:w,p:P,n:q,fini:K.map(Y=>k[Y]),fase:[.37*P,2.9*P],posti:[0,1].map(Y=>Array.from({length:q},(nt,Z)=>({r:ku[(Z+3*Y)%8],x:(Z+.5*(ue(Z,Y,Pi(D))-.5))*P,t:-9,b:null,nato:0}))),cosa:[[],[]],treno:{x:0,n:0,b:["minerale","minerale"],fermo:0,d:0}}}function Wu(D,X){let K=s.M[D]&&s.M[D].T;if(K){for(let V in Kn){let k=Kn[V].treno;Kn[V].cosa=[[],[]],k.n=0,X&&(k.x=k.ora=k.fermo=0)}if(dt.uMin.value=K.some(V=>(V.a==="colle"||V.b==="colle")&&((V.f||{}).minerale||0)>=20)?1:0,!Kn.fiume){let V=[],k=[0];for(let w=1;w<Mr.length;w++){let P=Ot({a:Mr[w-1],b:Mr[w],mo:"fiume"});V=V.concat(w>1?P.slice(1):P),k.push(V.length-1)}kl("fiume",V,k,"fiume")}for(let V of K){if(!V.va||!V.f)continue;let k,w=0,P=!1;if(V.mo==="fiume"){let Z=Mr.indexOf(V.a),ht=Mr.indexOf(V.b);if(Z<0||ht<0||Math.abs(Z-ht)!==1)continue;k=Kn.fiume,w=Math.min(Z,ht),P=Z>ht}else{let Z=V.a+"|"+V.b+"|"+V.mo;if(k=Kn[Z],!k){let ht=Ot(V);k=kl(Z,ht,[0,ht.length-1],V.mo)}}let q={[V.a]:V.va[V.a]||0,[V.b]:V.va[V.b]||0},Y=[{},{}];for(let[Z,ht]of Object.entries(V.f).sort((ct,bt)=>bt[1]-ct[1])){let ct=ht;for(let bt=0;bt<2&&ct>0;bt++){let Rt=q[V.b]>=q[V.a]?V.b:V.a,At=bt?ct:Math.min(ct,q[Rt]);q[Rt]-=At,ct-=At;let Dt=Rt===V.b!==P?0:1;Y[Dt][Z]=(Y[Dt][Z]||0)+At}}if(V.mo==="ferrovia"){let Z=Y.map(ct=>Object.values(ct).reduce((bt,Rt)=>bt+Rt,0)),ht=k.treno;ht.n=Z[0]+Z[1]<20?0:ge(Math.ceil((Z[0]+Z[1])/Bl.ferrovia),1,3),ht.q=Z,ht.nuovi=Y.map(ct=>(Object.entries(ct).sort((bt,Rt)=>Rt[1]-bt[1])[0]||["manufatti"])[0]);continue}let nt=V.mo==="fiume"?"fiume":"strada";for(let Z of[0,1]){let ht=Array(8).fill(null),ct=At=>{let Dt=Y[Z][At]||0;return Dt<20?0:ge(Math.round(Dt/(Hu[nt][At]||Bl[nt])),1,8)},bt=0,Rt=7;for(let At=ct("grano");At>0&&bt<8;At--)ht[bt++]="grano";for(let At of["minerale","legno","manufatti"])for(let Dt=ct(At);Dt>0&&Rt>=bt;Dt--)ht[Rt--]=At;k.cosa[Z][w]=ht}}if(X)for(let V in Kn)for(let k of Kn[V].posti)for(let w of k)w.t=-9}}let Ps=(D,X,K)=>{let V=D.cum,k=ge(K?D.L-X:X,0,D.L),w=0,P=V.length-1;for(;P-w>1;){let Z=w+P>>1;V[Z]<=k?w=Z:P=Z}let q=D.pts[w],Y=D.pts[P],nt=(k-V[w])/Math.max(1e-6,V[P]-V[w]);return[_e(q[0],Y[0],nt),_e(q[1],Y[1],nt)]},Qr=[],jr=[],to=0,Vl=0,Sr=1,Is=0;function la(D,X,K,V,k,w,P,q){let Y=l(D);if(!Y||P<=.02)return;let nt=Ps(X,K,V),Z=Ps(X,K-.9,V),ht=Ps(X,K+.9,V),ct=Math.atan2(ht[1]-Z[1],ht[0]-Z[0]),bt=X.mo==="fiume";nt[0]-=Math.sin(ct)*w,nt[1]+=Math.cos(ct)*w,k*=P;let Rt=bt?F(nt[0],nt[1])+.06:x(nt[0],nt[1])<.5?F(nt[0],nt[1])+.52:Jt(nt[0],nt[1])+.05,At=Kr[Y.nome];if(At||(At=Kr[Y.nome]=new _s(Y.geo[0],Ju,160),At.frustumCulled=!1,At.count=0,O.add(At)),At.count>=160)return;let Dt=Math.cos(ct)*k,Nt=Math.sin(ct)*k,Ft=Math.cos(q||0),fe=Math.sin(q||0);At.instanceMatrix.array.set([Dt,0,Nt,0,-Nt*fe,k*Ft,Dt*fe,0,-Nt*Ft,-k*fe,Dt*Ft,0,nt[0],Rt,nt[1],1],At.count*16),At.count++,At.instanceMatrix.needsUpdate=!0,to++,Qr.push([nt[0]+.5*Y.h*k*.5,Rt,nt[1]-.18*Y.h*k,ct,Y.w*k*.55,Y.d*k*.72]),bt&&jr.push([nt[0],Rt,nt[1],ct,Y.w*k,Y.d*k])}let eo=()=>.5*fi/$n,Hl=(D,X,K)=>Math.exp(-((D-Fn)**2+(X-Jn)**2)/(K*K));function Xu(D){if(!Hr||!fi||D-Tl<.2)return;Tl=D;let X=ge(eo()*.4,7,60),K=0,V=0;for(let[k,,w,,,P]of wl){let q=P===1&&!dt.uMin.value?0:Hl(k,w,X);K+=q,V+=q*(k-Fn)}Hr.segue({k:Cs,fiume:x(Fn,Jn),mare:U(Jn)-Fn,alto:Jt(Fn,Jn),lavoro:K,pan:K>.01?ge(V/K/eo(),-.5,.5):0,mese:dt.uMese.value-1,corre:D-Is<4})}let ha=(D,X,K,V)=>{Hr&&fi&&performance.now()/1e3-Is<4&&Hr.fatto(D,V*(.35+.65*Hl(X,K,ge(eo(),20,120))),ge((X-Fn)/eo(),-.8,.8))};function qu(){let D=performance.now()/1e3,X=ji?0:Math.min(.1,D-(Vl||D));Vl=D,dt.uOra.value=ji?7:D%4096;{let k=ge(Cs,1,9);dt.uScorre.value=(dt.uScorre.value+X*1.7/Math.pow(k,.55))%4096,dt.uGrande.value=.75+1.05/k}D-Is>4&&(Sr+=(1-Sr)*Math.min(1,X)),Xu(D);for(let k in Kr)Kr[k].count=0;Qr=[],jr=[],to=0;let K=ge(Cs,1,9),V=Math.pow(K,.5);for(let k in Kn){let w=Kn[k],P=w.mo==="fiume",q=X*Sr/Math.pow(K,.55);if(w.mo==="ferrovia"){Zu(w,q*zl.ferrovia,.3/V,X);continue}for(let Y of[0,1]){let nt=w.n*w.p;w.fase[Y]=(w.fase[Y]+q*zl[P?"fiume":"strada"]*(P&&Y?.7:1))%nt,w.posti[Y].forEach((Z,ht)=>{let ct=(Z.x+w.fase[Y]+nt)%nt;if(ct>w.L){Z.t=-1,Z.b=null;return}let bt=w.fini.length-1,Rt=Y?w.L-ct:ct,At=0;for(;At<bt-1&&Rt>=w.fini[At+1];)At++;let Dt=Qn=>(w.cosa[Y][Qn]||[])[Z.r]||null;if(Z.t!==At){let Qn=Dt(At),Ls=Z.t===-9;(Qn!==Z.b||Ls||Z.t===-1)&&(Z.nato=Ls?-99:Y?w.L-w.fini[At+1]:w.fini[At]),Z.t=At,Z.b=Qn}if(!Z.b)return;let Nt=Y?w.L-w.fini[At]:w.fini[At+1],Ft=Y?At-1:At+1,fe=Ft<0||Ft>=bt,oe=fe||Dt(Ft)!==Z.b,jt=De(0,1.8,ct-Z.nato)*(oe?De(0,1.8,Nt-ct):1),Kt=Ol[Z.b]||"casse";if(!P)return la(w.mo==="pista"&&Kt==="grano"?"furgone_grano_b":"camion_"+Kt,w,ct,Y,.43/V,.22,jt);let Oe=Ps(w,ct,Y),xn=W(Oe[0],Oe[1]),Tn=Kt==="grano"&&a.barca_grano,rn=Tn?"barca_grano":"chiatta_"+Kt,on=l(rn);if(!on)return;let On=Math.min(Tn?.37/Math.pow(K,.28):.2/Math.pow(K,.36),.37*xn/on.d),Ni=ue(ht,Y,91),es=ge(.5*xn-.62*on.d*On-.1,0,(.18+.1*Ni)*Math.min(xn,7));la(rn,w,ct,Y,On,es,jt,ji?0:.045*Math.sin(D*(1.1+.5*Ni)+ht*2.3))})}}Di||(Di=new _s(Bu,zu,512),Di.frustumCulled=!1,Di.renderOrder=-1,O.add(Di)),Di.count=Math.min(512,Qr.length),Qr.slice(0,512).forEach((k,w)=>{let P=Math.cos(k[3]),q=Math.sin(k[3]);Di.instanceMatrix.array.set([P*k[4],0,q*k[4],0,0,1,0,0,-q*k[5],0,P*k[5],0,k[0],k[1]+.02,k[2],1],w*16)}),Di.instanceMatrix.needsUpdate=!0,Ui||(Ui=new _s(new gs(1,1).rotateX(-Math.PI/2),$u,160),Ui.frustumCulled=!1,Ui.renderOrder=-2,O.add(Ui)),Ui.count=Math.min(160,jr.length),jr.slice(0,160).forEach(([k,w,P,q,Y,nt],Z)=>{let ht=Math.cos(q),ct=Math.sin(q),bt=Y*2.9,Rt=nt*2.7;Ui.instanceMatrix.array.set([ht*bt,0,ct*bt,0,0,1,0,0,-ct*Rt,0,ht*Rt,0,k-ht*(bt/2-Y*.48),w+.015,P-ct*(bt/2-Y*.48),1],Z*16)}),Ui.instanceMatrix.needsUpdate=!0}let Gl=(D,X)=>{let K=Ps(D,0,X.d);ha("fischio",K[0],K[1],.16)},ua=64,Wl=Il(ua),no=0;for(let D=0;D<ua;D++)Wl.geometry.attributes.aF.setXYZ(D,-99,2,.5);let Yu=(D,X,K,V)=>{let k=Ps(D,ge(X+2.6*V,0,D.L),K),{aB:w,aF:P}=Wl.geometry.attributes;w.setXYZW(no,k[0],Jt(k[0],k[1])+4.2*V,k[1],1.55*V/dt.uGrande.value),P.setXYZ(no,dt.uOra.value,2,Math.random()),w.needsUpdate=P.needsUpdate=!0,no=(no+1)%ua};function Zu(D,X,K,V){let k=D.treno,w=16;if(!k.n&&k.x<=0)return;if(k.ora||(k.ora=k.n,k.b=k.nuovi,k.d=k.q[0]>=k.q[1]?0:1,k.x=ji?D.L*.5:0,Gl(D,k)),k.fermo>0){k.fermo-=V,k.fermo<=0&&Gl(D,k);return}if(k.x+=X,k.x-(k.ora-1)*w-3*9*K>D.L){k.x=0,k.d=1-k.d,k.b=k.nuovi,k.ora=Math.max(1,k.n),k.fermo=3.5,k.n||(k.ora=0);return}for(let q=0;q<k.ora;q++)for(let Y=0;Y<4;Y++){let nt=k.x-q*w-Y*9*K,Z=Math.min(nt,D.L-nt);!Y&&Z>.4&&X>0&&!ji&&!(dt.uOra.value-(k.sb=k.sb||[])[q]<.15)&&(k.sb[q]=dt.uOra.value,Yu(D,nt,k.d,K)),Z>.15&&la(Y?"vagone_"+(Ol[k.b[k.d]]||"casse"):"locomotiva",D,nt,k.d,K,0,1)}}let $u=new Pn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-6800,uniforms:{uOra:dt.uOra,uN:dt.uNotte},vertexShader:"varying vec2 vQ; varying float vI; void main(){ vQ = vec2(.5 - position.x, position.z * 2.); vec4 w = instanceMatrix * vec4(position, 1.); vI = float(gl_InstanceID); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"varying vec2 vQ; varying float vI; uniform float uOra, uN; void main(){ float x = vQ.x, y = abs(vQ.y), ap = .30 + .62 * x, o = .5 + .5 * sin(x * 34. - uOra * 5. + vI); float baffo = smoothstep(.16, .0, abs(y - ap)) * (1. - x) * (1. - x) * (.65 + .35 * o); float sch = smoothstep(.34, .0, y) * smoothstep(.30, .40, x) * smoothstep(.95, .36, x) * (.6 + .4 * o); gl_FragColor = vec4(mix(vec3(.93, .97, .95), vec3(.45, .55, .66), uN), clamp(.75 * baffo + .5 * sch, 0., 1.) * .8); }"});{let D=`varying vec2 vP; uniform float uOra, uScorre, uKm, uN; uniform vec3 uFoce; uniform sampler2D uRiva;
${Ml}
        float rivaA(vec2 p){ return texture2D(uRiva, ((p - vec2(${Ue.toFixed(1)}, ${Ie.toFixed(1)})) / .5 + .5) / (vec2(${$.toFixed(1)}, ${f.toFixed(1)}) / .5 + 1.)).r; }
        float tratto(vec2 q, float z, float se){ q /= z; float r = floor(q.y / 4.6), v = h21(vec2(r, se + 3.1)); q.x = q.x - uScorre * (.75 + .5 * v) / z + 911. * v; float c = floor(q.x / 44.), h = h21(vec2(c, r + se * 13.7)); if (h > .34) return 0.; vec2 x = vec2(q.x - (c + .5) * 44., q.y - (r + .5) * 4.6); float l = 8. + 36. * h; x.y += 1.1 * sin(x.x * .09 + h * 60.); float e = x.x / l; if (abs(e) >= 1.) return 0.; float w = 1.25 * sqrt(1. - e * e); return smoothstep(w + .5, w - .5, abs(x.y)) * (.62 + .38 * sin(uOra * 1.1 + h * 70.)) * (.35 + .65 * step(.4, fract(h * 91.))); }
        float tratti(vec2 q){ float L = log2(uKm), f = floor(L), t = smoothstep(.2, .8, L - f); return (t < 1. ? (1. - t) * tratto(q, exp2(f), f) : 0.) + (t > 0. ? t * tratto(q, exp2(f + 1.), f + 1.) : 0.); }
        float onda(vec2 p, float z, float se){ p /= z; vec2 C = vec2(104., 46.), c = floor(p / C); float h = h21(c + se * 7.13), T = uOra / 6.5 + h * 9., n = floor(T), t = T - n; vec2 o = vec2(h21(c + n * 3.31 + se), h21(c.yx + n * 1.73 + se)); if (fract(o.x * 13. + o.y * 7.) > .62) return 0.; vec2 x = p - (c + .16 + .68 * o) * C; x.x += 7. * t; float l = 8. + 7. * h, e = x.x / l; if (abs(e) >= 1.) return 0.; x.y += 1.5 * cos(e * 4.7); float w = 1.15 * sqrt(1. - e * e); return smoothstep(w + .5, w - .5, abs(x.y)) * sin(3.14159 * t); }
        float onde(vec2 p){ float L = log2(uKm), f = floor(L), t = smoothstep(.2, .8, L - f); return (t < 1. ? (1. - t) * onda(p, exp2(f), f) : 0.) + (t > 0. ? t * onda(p, exp2(f + 1.), f + 1.) : 0.); }
`,X=(K,V,k,w,P,q)=>{let Y=new Mn(K,new Pn({transparent:!0,depthWrite:!1,side:Yn,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-V,uniforms:{uOra:dt.uOra,uScorre:dt.uScorre,uKm:dt.uKm,uN:dt.uNotte,uRiva:dt.uRiva,uFoce:dt.uFoce},vertexShader:`varying vec2 vP; ${w} void main(){ vP = position.xz; ${P} gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:D+q}));Y.frustumCulled=!1,Y.renderOrder=k,O.add(Y)};X(gn,3700,-5,"attribute float aD; varying float vD;","vD = aD;",`varying float vD; void main(){ float a = 0.; vec2 f = vP - uFoce.xy; float la = abs(f.y) / (uFoce.z + .34 * max(0., f.x)), foce = smoothstep(1.2, .8, la) * step(-4., f.x);
        if (vD < 9.){ float n2 = fb(vP * .16 + 4.), n3 = vn(vP * 1.3), G = sqrt(clamp(uKm * 16., .3, 4.)), fa = vP.y * .031 + 1.7 * vn(vec2(vP.y * .07, 2.)); for (float i = 0.; i < 2.; i++){ float c = fract(uOra / 8. + fa + i * .5), x = mix(2.7 * G, .16, 1. - (1. - c) * (1. - c)), w = max(1.1 * uKm, .10 + .10 * c); float d = vD + 1.1 * (n2 - .5) * smoothstep(.2, 2.5, x) + .16 * (n3 - .5) - x; a += smoothstep(w, w * .4, abs(d)) * smoothstep(.0, .30, c) * smoothstep(1., .72, c) * smoothstep(.40, .56, vn(vec2(vP.x * .3 + i * 9., vP.y * .42 + floor(uOra / 8. + fa + i * .5) * 5.3))); a += .5 * step(0., d) * smoothstep(w * 5., 0., d) * smoothstep(.5, .9, c) * smoothstep(1., .9, c); } a *= .85 * smoothstep(-.1, .1, vD) * (1. - foce); }
        a += .50 * onde(vP) * smoothstep(3., 8., vD) * (1. - foce * smoothstep(16., 6., f.x));
        if (foce > 0. && f.x < 16.) a += .42 * foce * tratti(vec2(f.x, f.y / (1. + .11 * max(0., f.x)) + 40.)) * smoothstep(15., 5., f.x) * smoothstep(-1.2, .6, f.x);
        if (a < .01) discard; gl_FragColor = vec4(mix(vec3(.95, .98, .96), vec3(.42, .52, .64), uN), min(a, .9)); }`),X(qe,6e3,-4,"attribute vec4 aS; attribute float aM; varying vec4 vS; varying float vM;","vS = aS; vM = aM;","varying vec4 vS; varying float vM; void main(){ float d = -rivaA(vP); if (d < .1) discard; float a = tratti(vec2(vS.y, vS.x * vS.z + 40.)) * smoothstep(.12, .12 + max(.3, 2. * uKm), d) * smoothstep(-1., .8, vM); if (a < .01) discard; gl_FragColor = vec4(mix(vec3(.74, .90, .89), vec3(.34, .46, .58), uN), a * .55); }")}let Ju=jo("mobile",!1),Xl=[[116,162,70,.82],[112,162,66,.9],[104,162,60,.97],[112,168,66,1],[141,178,85,1],[226,188,84,1],[238,198,96,1],[238,217,156,1],[230,211,154,1],[206,182,130,.45],[124,164,80,.22],[120,162,74,.6]],Ku={4:[170,184,84],7:[230,208,146],8:[214,192,138],9:[190,164,120]},Qu=[[.97,.95,.95],[.97,.97,.93],[.97,1,.91],[.96,1.03,.88],[.97,1.03,.87],[1.01,1.01,.86],[1.05,1,.84],[1.07,.99,.85],[1.04,.98,.86],[1.03,.96,.86],[1,.95,.9],[.98,.95,.94]],ju=[[1.02,.96,.9],[1.02,.98,.9],[1,1.02,.88],[.98,1.04,.86],[.94,1,.88],[.92,.97,.92],[.92,.96,.92],[.96,.97,.9],[1.1,1,.84],[1.5,1,.64],[1.45,.9,.62],[1.1,.94,.84]],tf=[1,.9,.45,0,0,0,0,0,0,0,.3,.85],ef=[10.4,10.6,11.6,13,14.4,16.2,17.6,18,17,15,12.6,11];function nf(D,X,K){s=D;let V=(K%12+12)%12;if(X!==vr){let w=performance.now()/1e3,P=X-vr;P===1&&w-Is<4&&(Sr+=(ge(.75+.5/Math.max(.2,w-Is),1,2.2)-Sr)*.3),Is=w,Wu(X,P<0||P>3||vr<0);{let Z=Xl[V];dt.uGrano.value.setRGB(Z[0]/255,Z[1]/255,Z[2]/255,yn),dt.uCop.value=Z[3];let ht=Ku[V]||Xl[(V+1)%12];dt.uGranoP.value.setRGB(ht[0]/255,ht[1]/255,ht[2]/255,yn),dt.uSpoglio.value=tf[V]}dt.uPrato.value.setRGB(...Qu[V]),dt.uFoglia.value.setRGB(...ju[V]),dt.uNeve.value=ef[V],dt.uMese.value=V+1,Li=!0,vr=X;let q=s.ferrovia,Y=dt.uFer.value;if(q&&(dt.uFer.value=X<q.da?-1:ge((X-q.da)/Math.max(1,(q.a??q.da+24)-q.da)),Ot({a:q.A,b:q.B,mo:"ferrovia"})),mr(),P>0&&P<4){q&&Y<1&&dt.uFer.value>=1&&et[q.B]&&ha("campana",et[q.B][0],et[q.B][1],.17);let Z=(s.M[X]||{}).L||{},ht=(s.M[X-P]||{}).L||{};for(let ct in Z)et[ct]&&Z[ct].g>0&&ht[ct]&&!ht[ct].g&&ha("campana",et[ct][0],et[ct][1],.17)}let nt="";for(let Z in s.slot)if(!/bottega/.test(Z)){let ht=0,ct=0;for(let bt of s.slot[Z])bt.nm<=X&&ht++,bt.mm>=0&&bt.mm<=X&&ct++;nt+=Z+ht+","+ct+";"}nt+=dt.uFer.value>=.99?1:Math.floor(dt.uFer.value*40),nt+=";"+Math.ceil(Rl(X)/50)+(V===8||V===9?"u":""),nt!==ea&&(ea=nt,Iu(X),aa=!0)}}function sf(D){let X=(D.W/2-D.ox)/D.s,K=(D.H/2-D.oy)/(D.s*Yi);if(D.W!==fi||D.H!==ts||D.dpr!==xr||!ui){fi=D.W,ts=D.H,xr=D.dpr;let V=xr;fi*ts*V*V>47e5&&(V=Math.sqrt(47e5/(fi*ts))),$r=Math.round(fi*V),Jr=Math.round(ts*V),xr=D.dpr,m.setSize($r,Jr,!1),ui&&ui.dispose(),ui=new si($r,Jr,{samples:4,depthTexture:new cr($r,Jr,Ai),colorSpace:yn,generateMipmaps:!1}),yr.uniforms.tC.value=ui.texture,yr.uniforms.tD.value=ui.depthTexture,Li=!0}(X!==Fn||K!==Jn||D.s!==$n||Li)&&(Fn=X,Jn=K,$n=D.s,Cs=D.k||1,Ou(),Li=!0)}function rf(){if(!ui)return!1;let D=!1;return Li&&(Fu(),m.setRenderTarget(ui),m.setClearColor(r?1713718:7315380,1),m.clear(),m.render(T,R),m.setRenderTarget(null),Li=!1,oa=!0,D=!0),(oa||to||!Ll||!ji)&&(m.setRenderTarget(null),m.clear(),m.render(Ul,R),m.render(O,R),Ll=!to,oa=!1),D}Fl(),mr();let ql=D=>{o&&(o=!1,i.perso&&setTimeout(i.perso,0,D))};return t.addEventListener("webglcontextlost",D=>{D.preventDefault(),ql("contesto perso")}),m.debug.onShaderError=(D,X,K,V)=>{let k=(D.getShaderInfoLog(V)||D.getShaderInfoLog(K)||D.getProgramInfoLog(X)||"").slice(0,400);c.guasto=k,ql("shader: "+k)},{vista:sf,mese:nf,mezzi:qu,disegna:rf,info:c,R:m,notte:D=>{D!==r&&(r=D,Fl())},dati:D=>{s=D,ea="",vr=-1},sporca:()=>{Li=!0},chiudi:()=>{o=!1,m.dispose(),ui&&ui.dispose(),m.forceContextLoss()},raggio:D=>_r[D]||5,bordo:D=>El[D]||null}}}return uf(x_);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
