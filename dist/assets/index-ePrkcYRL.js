(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="170",tu=0,Sl=1,eu=2,Hc=1,nu=2,Un=3,hi=0,We=1,sn=2,oi=0,as=1,Le=2,bl=3,wl=4,iu=5,Ri=100,su=101,ru=102,au=103,ou=104,lu=200,cu=201,hu=202,uu=203,$a=204,Za=205,fu=206,du=207,pu=208,mu=209,gu=210,_u=211,vu=212,xu=213,Mu=214,ja=0,Ja=1,Qa=2,hs=3,to=4,eo=5,no=6,io=7,Qr=0,yu=1,Su=2,li=0,bu=1,wu=2,Eu=3,Tu=4,Au=5,Ru=6,Cu=7,Gc=300,us=301,fs=302,so=303,ro=304,ta=306,ds=1e3,ii=1001,ao=1002,an=1003,Pu=1004,tr=1005,pn=1006,fa=1007,si=1008,Vn=1009,Vc=1010,Wc=1011,Gs=1012,Xo=1013,Ii=1014,Fn=1015,Ys=1016,qo=1017,Yo=1018,ps=1020,Xc=35902,qc=1021,Yc=1022,mn=1023,Kc=1024,$c=1025,os=1026,ms=1027,Zc=1028,Ko=1029,jc=1030,$o=1031,Zo=1033,Ur=33776,Nr=33777,Fr=33778,Or=33779,oo=35840,lo=35841,co=35842,ho=35843,uo=36196,fo=37492,po=37496,mo=37808,go=37809,_o=37810,vo=37811,xo=37812,Mo=37813,yo=37814,So=37815,bo=37816,wo=37817,Eo=37818,To=37819,Ao=37820,Ro=37821,Br=36492,Co=36494,Po=36495,Jc=36283,Lo=36284,Do=36285,Io=36286,Lu=3200,Du=3201,jo=0,Iu=1,ei="",Pe="srgb",xs="srgb-linear",ea="linear",re="srgb",Bi=7680,El=519,Uu=512,Nu=513,Fu=514,Qc=515,Ou=516,Bu=517,zu=518,ku=519,Uo=35044,Tl="300 es",On=2e3,Hr=2001;class Ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Al=1234567;const ks=Math.PI/180,Vs=180/Math.PI;function Hn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function Jo(i,t){return(i%t+t)%t}function Hu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gu(i,t,e){return i!==t?(e-i)/(t-i):0}function Hs(i,t,e){return(1-e)*i+e*t}function Vu(i,t,e,n){return Hs(i,t,1-Math.exp(-e*n))}function Wu(i,t=1){return t-Math.abs(Jo(i,t*2)-t)}function Xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ku(i,t){return i+Math.random()*(t-i)}function $u(i){return i*(.5-Math.random())}function Zu(i){i!==void 0&&(Al=i);let t=Al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ju(i){return i*ks}function Ju(i){return i*Vs}function Qu(i){return(i&i-1)===0&&i!==0}function tf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const zr={DEG2RAD:ks,RAD2DEG:Vs,generateUUID:Hn,clamp:He,euclideanModulo:Jo,mapLinear:Hu,inverseLerp:Gu,lerp:Hs,damp:Vu,pingpong:Wu,smoothstep:Xu,smootherstep:qu,randInt:Yu,randFloat:Ku,randFloatSpread:$u,seededRandom:Zu,degToRad:ju,radToDeg:Ju,isPowerOfTwo:Qu,ceilPowerOfTwo:tf,floorPowerOfTwo:ef,setQuaternionFromProperEuler:nf,normalize:se,denormalize:dn};class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,s,r,a,o,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],v=s[0],m=s[3],p=s[6],M=s[1],y=s[4],x=s[7],A=s[2],C=s[5],R=s[8];return r[0]=a*v+o*M+l*A,r[3]=a*m+o*y+l*C,r[6]=a*p+o*x+l*R,r[1]=c*v+h*M+u*A,r[4]=c*m+h*y+u*C,r[7]=c*p+h*x+u*R,r[2]=f*v+d*M+_*A,r[5]=f*m+d*y+_*C,r[8]=f*p+d*x+_*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,_=e*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const da=new Ot;function th(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){const i=Gr("canvas");return i.style.display="block",i}const Rl={};function Bs(i){i in Rl||(Rl[i]=!0,console.warn(i))}function rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function af(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function of(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(i.r=Gn(i.r),i.g=Gn(i.g),i.b=Gn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ei?ea:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Cl=[.64,.33,.3,.6,.15,.06],Pl=[.2126,.7152,.0722],Ll=[.3127,.329],Dl=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[xs]:{primaries:Cl,whitePoint:Ll,transfer:ea,toXYZ:Dl,fromXYZ:Il,luminanceCoefficients:Pl,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:Cl,whitePoint:Ll,transfer:re,toXYZ:Dl,fromXYZ:Il,luminanceCoefficients:Pl,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let zi;class lf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zi===void 0&&(zi=Gr("canvas")),zi.width=t.width,zi.height=t.height;const n=zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cf=0;class eh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pa(s[a].image)):r.push(pa(s[a]))}else r=pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hf=0;class Xe extends Ms{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=ii,s=ii,r=pn,a=si,o=mn,l=Vn,c=Xe.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Hn(),this.name="",this.source=new eh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Gc;Xe.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],_=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(d+1)/2,A=(p+1)/2,C=(h+f)/4,R=(u+v)/4,L=(_+m)/4;return y>x&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=R/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=L/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-_)*(m-_)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uf extends Ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Xe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new eh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nh extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ff extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ys{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],_=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=_,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==_){let m=1-o;const p=l*f+c*d+h*_+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const A=Math.sqrt(y),C=Math.atan2(A,p*M);m=Math.sin(m*C)/A,o=Math.sin(o*C)/A}const x=o*M;if(l=l*m+f*x,c=c*m+d*x,h=h*m+_*x,u=u*m+v*x,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*d-c*f,t[e+1]=l*_+h*f+c*u-o*d,t[e+2]=c*_+h*d+o*f-l*u,t[e+3]=h*_-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"YZX":this._x=f*h*u+c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u-f*d*_;break;case"XZY":this._x=f*h*u-c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ul.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ul.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ma.copy(this).projectOnVector(t),this.sub(ma)}reflect(t){return this.sub(ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ma=new D,Ul=new ys;class Ks{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),nr.subVectors(this.max,Ts),ki.subVectors(t.a,Ts),Hi.subVectors(t.b,Ts),Gi.subVectors(t.c,Ts),Kn.subVectors(Hi,ki),$n.subVectors(Gi,Hi),gi.subVectors(ki,Gi);let e=[0,-Kn.z,Kn.y,0,-$n.z,$n.y,0,-gi.z,gi.y,Kn.z,0,-Kn.x,$n.z,0,-$n.x,gi.z,0,-gi.x,-Kn.y,Kn.x,0,-$n.y,$n.x,0,-gi.y,gi.x,0];return!ga(e,ki,Hi,Gi,nr)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,ki,Hi,Gi,nr))?!1:(ir.crossVectors(Kn,$n),e=[ir.x,ir.y,ir.z],ga(e,ki,Hi,Gi,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Rn=[new D,new D,new D,new D,new D,new D,new D,new D],cn=new D,er=new Ks,ki=new D,Hi=new D,Gi=new D,Kn=new D,$n=new D,gi=new D,Ts=new D,nr=new D,ir=new D,_i=new D;function ga(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);const o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const df=new Ks,As=new D,_a=new D;class Ss{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(_a)),this.expandByPoint(As.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new D,va=new D,sr=new D,Zn=new D,xa=new D,rr=new D,Ma=new D;class Qo{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){va.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(va);const r=t.distanceTo(e)*.5,a=-this.direction.dot(sr),o=Zn.dot(this.direction),l=-Zn.dot(sr),c=Zn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(va).addScaledVector(sr,f),d}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,s,r){xa.subVectors(e,t),rr.subVectors(n,t),Ma.crossVectors(xa,rr);let a=this.direction.dot(Ma),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,t);const l=o*this.direction.dot(rr.crossVectors(Zn,rr));if(l<0)return null;const c=o*this.direction.dot(xa.cross(Zn));if(c<0||l+c>a)return null;const h=-o*Zn.dot(Ma);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,_,v,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,_,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,_,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,_=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+_*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,_=c*h,v=c*u;e[0]=f+v*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-_,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,_=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,_=o*h,v=o*u;e[0]=l*h,e[4]=_*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=_*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+_,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,n){const s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),jn.crossVectors(n,je),jn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),jn.crossVectors(n,je)),jn.normalize(),ar.crossVectors(je,jn),s[0]=jn.x,s[4]=ar.x,s[8]=je.x,s[1]=jn.y,s[5]=ar.y,s[9]=je.y,s[2]=jn.z,s[6]=ar.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],v=n[6],m=n[10],p=n[14],M=n[3],y=n[7],x=n[11],A=n[15],C=s[0],R=s[4],L=s[8],E=s[12],b=s[1],P=s[5],k=s[9],G=s[13],q=s[2],Z=s[6],X=s[10],Q=s[14],V=s[3],ot=s[7],pt=s[11],wt=s[15];return r[0]=a*C+o*b+l*q+c*V,r[4]=a*R+o*P+l*Z+c*ot,r[8]=a*L+o*k+l*X+c*pt,r[12]=a*E+o*G+l*Q+c*wt,r[1]=h*C+u*b+f*q+d*V,r[5]=h*R+u*P+f*Z+d*ot,r[9]=h*L+u*k+f*X+d*pt,r[13]=h*E+u*G+f*Q+d*wt,r[2]=_*C+v*b+m*q+p*V,r[6]=_*R+v*P+m*Z+p*ot,r[10]=_*L+v*k+m*X+p*pt,r[14]=_*E+v*G+m*Q+p*wt,r[3]=M*C+y*b+x*q+A*V,r[7]=M*R+y*P+x*Z+A*ot,r[11]=M*L+y*k+x*X+A*pt,r[15]=M*E+y*G+x*Q+A*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],_=t[3],v=t[7],m=t[11],p=t[15];return _*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],_=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,y=_*f*c-h*m*c-_*l*d+a*m*d+h*l*p-a*f*p,x=h*v*c-_*u*c+_*o*d-a*v*d-h*o*p+a*u*p,A=_*u*l-h*v*l-_*o*f+a*v*f+h*o*m-a*u*m,C=e*M+n*y+s*x+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=M*R,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*R,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*R,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*R,t[4]=y*R,t[5]=(h*m*r-_*f*r+_*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(_*l*r-a*m*r-_*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*R,t[8]=x*R,t[9]=(_*u*r-h*v*r-_*n*d+e*v*d+h*n*p-e*u*p)*R,t[10]=(a*v*r-_*o*r+_*n*c-e*v*c-a*n*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*R,t[12]=A*R,t[13]=(h*v*s-_*u*s+_*n*f-e*v*f-h*n*m+e*u*m)*R,t[14]=(_*o*s-a*v*s-_*n*l+e*v*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,_=r*u,v=a*h,m=a*u,p=o*u,M=l*c,y=l*h,x=l*u,A=n.x,C=n.y,R=n.z;return s[0]=(1-(v+p))*A,s[1]=(d+x)*A,s[2]=(_-y)*A,s[3]=0,s[4]=(d-x)*C,s[5]=(1-(f+p))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(_+y)*R,s[9]=(m-M)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Vi.set(s[0],s[1],s[2]).length();const a=Vi.set(s[4],s[5],s[6]).length(),o=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);const c=1/r,h=1/a,u=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=On){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,_;if(o===On)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Hr)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=On){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h;let _,v;if(o===On)_=(a+r)*u,v=-2*u;else if(o===Hr)_=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Vi=new D,hn=new oe,pf=new D(0,0,0),mf=new D(1,1,1),jn=new D,ar=new D,je=new D,Nl=new oe,Fl=new ys;class $e{constructor(t=0,e=0,n=0,s=$e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$e.DEFAULT_ORDER="XYZ";class ih{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gf=0;const Ol=new D,Wi=new ys,Pn=new oe,or=new D,Rs=new D,_f=new D,vf=new ys,Bl=new D(1,0,0),zl=new D(0,1,0),kl=new D(0,0,1),Hl={type:"added"},xf={type:"removed"},Xi={type:"childadded",child:null},ya={type:"childremoved",child:null};class ye extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new D,e=new $e,n=new ys,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ot}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(Bl,t)}rotateY(t){return this.rotateOnAxis(zl,t)}rotateZ(t){return this.rotateOnAxis(kl,t)}translateOnAxis(t,e){return Ol.copy(t).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bl,t)}translateY(t){return this.translateOnAxis(zl,t)}translateZ(t){return this.translateOnAxis(kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Rs,or,this.up):Pn.lookAt(or,Rs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ye.DEFAULT_UP=new D(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new D,Ln=new D,Sa=new D,Dn=new D,qi=new D,Yi=new D,Gl=new D,ba=new D,wa=new D,Ea=new D,Ta=new ae,Aa=new ae,Ra=new ae;class rn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Ln.subVectors(n,e),Sa.subVectors(t,e);const a=un.dot(un),o=un.dot(Ln),l=un.dot(Sa),c=Ln.dot(Ln),h=Ln.dot(Sa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ta.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ta,r.x),a.addScaledVector(Aa,r.y),a.addScaledVector(Ra,r.z),a}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Ln.subVectors(t,e),un.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),un.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,n),Yi.subVectors(r,n),ba.subVectors(t,n);const l=qi.dot(ba),c=Yi.dot(ba);if(l<=0&&c<=0)return e.copy(n);wa.subVectors(t,s);const h=qi.dot(wa),u=Yi.dot(wa);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(qi,a);Ea.subVectors(t,r);const d=qi.dot(Ea),_=Yi.dot(Ea);if(_>=0&&d<=_)return e.copy(r);const v=d*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Yi,o);const m=h*_-d*u;if(m<=0&&u-h>=0&&d-_>=0)return Gl.subVectors(r,s),o=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(Gl,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},lr={h:0,s:0,l:0};function Ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Jo(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ca(a,r,t+1/3),this.g=Ca(a,r,t),this.b=Ca(a,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return jt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(He(Ne.r*255,0,255))*65536+Math.round(He(Ne.g*255,0,255))*256+Math.round(He(Ne.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,s=Ne.g,r=Ne.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Pe){jt.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,s=Ne.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(lr);const n=Hs(Jn.h,lr.h,e),s=Hs(Jn.s,lr.s,e),r=Hs(Jn.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Ht;Ht.NAMES=sh;let Mf=0;class Xn extends Ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Hn(),this.name="",this.blending=as,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Za,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ke extends Xn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new D,cr=new Dt;class Ee{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uo,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uo&&(t.usage=this.usage),t}}class rh extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ah extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yf=0;const nn=new oe,Pa=new ye,Ki=new D,Je=new Ks,Cs=new Ks,we=new D;class Ae extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(th(t)?ah:rh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Pa.lookAt(t),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(Je.min,Cs.min),Je.expandByPoint(we),we.addVectors(Je.max,Cs.max),Je.expandByPoint(we)):(Je.expandByPoint(Cs.min),Je.expandByPoint(Cs.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)we.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(we));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)we.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(t,c),we.add(Ki)),s=Math.max(s,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;const c=new D,h=new D,u=new D,f=new Dt,d=new Dt,_=new Dt,v=new D,m=new D;function p(L,E,b){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,E),_.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),_.sub(f);const P=1/(d.x*_.y-_.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(P),o[L].add(v),o[E].add(v),o[b].add(v),l[L].add(m),l[E].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,E=M.length;L<E;++L){const b=M[L],P=b.start,k=b.count;for(let G=P,q=P+k;G<q;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const y=new D,x=new D,A=new D,C=new D;function R(L){A.fromBufferAttribute(s,L),C.copy(A);const E=o[L];y.copy(E),y.sub(A.multiplyScalar(A.dot(E))).normalize(),x.crossVectors(C,E);const P=x.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,P)}for(let L=0,E=M.length;L<E;++L){const b=M[L],P=b.start,k=b.count;for(let G=P,q=P+k;G<q;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const _=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,_=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[_++]=c[d++]}return new Ee(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vl=new oe,vi=new Qo,hr=new Ss,Wl=new D,ur=new D,fr=new D,dr=new D,La=new D,pr=new D,Xl=new D,mr=new D;class kt extends ye{constructor(t=new Ae,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(La.fromBufferAttribute(u,t),a?pr.addScaledVector(La,h):pr.addScaledVector(La.sub(e),h))}e.add(pr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(hr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(hr,Wl)===null||vi.origin.distanceToSquared(Wl)>(t.far-t.near)**2))&&(Vl.copy(r).invert(),vi.copy(t.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){const m=f[_],p=a[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,A=y;x<A;x+=3){const C=o.getX(x),R=o.getX(x+1),L=o.getX(x+2);s=gr(this,p,t,n,c,h,u,C,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=_,p=v;m<p;m+=3){const M=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=gr(this,a,t,n,c,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){const m=f[_],p=a[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,A=y;x<A;x+=3){const C=x,R=x+1,L=x+2;s=gr(this,p,t,n,c,h,u,C,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=_,p=v;m<p;m+=3){const M=m,y=m+1,x=m+2;s=gr(this,a,t,n,c,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Sf(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(mr);return c<e.near||c>e.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ur),i.getVertexPosition(l,fr),i.getVertexPosition(c,dr);const h=Sf(i,t,e,n,ur,fr,dr,Xl);if(h){const u=new D;rn.getBarycoord(Xl,ur,fr,dr,u),s&&(h.uv=rn.getInterpolatedAttribute(s,o,l,c,u,new Dt)),r&&(h.uv1=rn.getInterpolatedAttribute(r,o,l,c,u,new Dt)),a&&(h.normal=rn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};rn.getNormal(ur,fr,dr,f.normal),h.face=f,h.barycoord=u}return h}class bn extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function _(v,m,p,M,y,x,A,C,R,L,E){const b=x/R,P=A/L,k=x/2,G=A/2,q=C/2,Z=R+1,X=L+1;let Q=0,V=0;const ot=new D;for(let pt=0;pt<X;pt++){const wt=pt*P-G;for(let Vt=0;Vt<Z;Vt++){const le=Vt*b-k;ot[v]=le*M,ot[m]=wt*y,ot[p]=q,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[p]=C>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Vt/R),u.push(1-pt/L),Q+=1}}for(let pt=0;pt<L;pt++)for(let wt=0;wt<R;wt++){const Vt=f+wt+Z*pt,le=f+wt+Z*(pt+1),$=f+(wt+1)+Z*(pt+1),rt=f+(wt+1)+Z*pt;l.push(Vt,le,rt),l.push(le,$,rt),V+=6}o.addGroup(d,V,E),d+=V,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=gs(i[e]);for(const s in n)t[s]=n[s]}return t}function bf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const wf={clone:gs,merge:ze};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Xn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class lh extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new D,ql=new Dt,Yl=new Dt;class Ye extends lh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,ql,Yl),e.subVectors(Yl,ql)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ks*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $i=-90,Zi=1;class Af extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ye($i,Zi,t,e);s.layers=this.layers,this.add(s);const r=new Ye($i,Zi,t,e);r.layers=this.layers,this.add(r);const a=new Ye($i,Zi,t,e);a.layers=this.layers,this.add(a);const o=new Ye($i,Zi,t,e);o.layers=this.layers,this.add(o);const l=new Ye($i,Zi,t,e);l.layers=this.layers,this.add(l);const c=new Ye($i,Zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ch extends Xe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:us,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rf extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ch(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:oi});r.uniforms.tEquirect.value=e;const a=new kt(s,r),o=e.minFilter;return e.minFilter===si&&(e.minFilter=pn),new Af(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Da=new D,Cf=new D,Pf=new Ot;class Ei{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Da.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pf.getNormalMatrix(t),s=this.coplanarPoint(Da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Ss,_r=new D;class tl{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],_=s[9],v=s[10],m=s[11],p=s[12],M=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-d,x-p).normalize(),n[1].setComponents(l+r,f+c,m+d,x+p).normalize(),n[2].setComponents(l+a,f+h,m+_,x+M).normalize(),n[3].setComponents(l-a,f-h,m-_,x-M).normalize(),n[4].setComponents(l-o,f-u,m-v,x-y).normalize(),e===On)n[5].setComponents(l+o,f+u,m+v,x+y).normalize();else if(e===Hr)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lf(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<u.length;d++){const _=u[f],v=u[d];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,_=u.length;d<_;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class fn extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],_=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*f-a;for(let y=0;y<c;y++){const x=y*u-r;_.push(x,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const y=M+c*p,x=M+c*(p+1),A=M+1+c*(p+1),C=M+1+c*p;d.push(y,x,C),d.push(x,A,C)}this.setIndex(d),this.setAttribute("position",new xe(_,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ed=`#define PI 3.141592653589793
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
} // validated`,nd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,id=`vec3 transformedNormal = objectNormal;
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
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xd=`#ifdef USE_GRADIENTMAP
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
}`,Md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bd=`uniform bool receiveShadow;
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
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cd=`PhysicalMaterial material;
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
#endif`,Pd=`struct PhysicalMaterial {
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
}`,Ld=`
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hd=`#if defined( USE_POINTS_UV )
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
#endif`,Gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yd=`#ifdef USE_MORPHTARGETS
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
#endif`,Kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,k0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,tp=`#define PHONG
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
}`,ep=`#define STANDARD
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
}`,np=`#define STANDARD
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
}`,ip=`#define TOON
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
}`,sp=`#define TOON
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
}`,rp=`uniform float size;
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
}`,ap=`uniform vec3 diffuse;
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
}`,op=`#include <common>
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
}`,lp=`uniform vec3 color;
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
}`,cp=`uniform float rotation;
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
}`,hp=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Df,alphahash_pars_fragment:If,alphamap_fragment:Uf,alphamap_pars_fragment:Nf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:kf,batching_vertex:Hf,begin_vertex:Gf,beginnormal_vertex:Vf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Zf,color_fragment:jf,color_pars_fragment:Jf,color_pars_vertex:Qf,color_vertex:td,common:ed,cube_uv_reflection_fragment:nd,defaultnormal_vertex:id,displacementmap_pars_vertex:sd,displacementmap_vertex:rd,emissivemap_fragment:ad,emissivemap_pars_fragment:od,colorspace_fragment:ld,colorspace_pars_fragment:cd,envmap_fragment:hd,envmap_common_pars_fragment:ud,envmap_pars_fragment:fd,envmap_pars_vertex:dd,envmap_physical_pars_fragment:wd,envmap_vertex:pd,fog_vertex:md,fog_pars_vertex:gd,fog_fragment:_d,fog_pars_fragment:vd,gradientmap_pars_fragment:xd,lightmap_pars_fragment:Md,lights_lambert_fragment:yd,lights_lambert_pars_fragment:Sd,lights_pars_begin:bd,lights_toon_fragment:Ed,lights_toon_pars_fragment:Td,lights_phong_fragment:Ad,lights_phong_pars_fragment:Rd,lights_physical_fragment:Cd,lights_physical_pars_fragment:Pd,lights_fragment_begin:Ld,lights_fragment_maps:Dd,lights_fragment_end:Id,logdepthbuf_fragment:Ud,logdepthbuf_pars_fragment:Nd,logdepthbuf_pars_vertex:Fd,logdepthbuf_vertex:Od,map_fragment:Bd,map_pars_fragment:zd,map_particle_fragment:kd,map_particle_pars_fragment:Hd,metalnessmap_fragment:Gd,metalnessmap_pars_fragment:Vd,morphinstance_vertex:Wd,morphcolor_vertex:Xd,morphnormal_vertex:qd,morphtarget_pars_vertex:Yd,morphtarget_vertex:Kd,normal_fragment_begin:$d,normal_fragment_maps:Zd,normal_pars_fragment:jd,normal_pars_vertex:Jd,normal_vertex:Qd,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:_0,skinning_pars_vertex:v0,skinning_vertex:x0,skinnormal_vertex:M0,specularmap_fragment:y0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:w0,transmission_fragment:E0,transmission_pars_fragment:T0,uv_pars_fragment:A0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:P0,background_vert:L0,background_frag:D0,backgroundCube_vert:I0,backgroundCube_frag:U0,cube_vert:N0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:z0,distanceRGBA_frag:k0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:V0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:K0,meshmatcap_vert:$0,meshmatcap_frag:Z0,meshnormal_vert:j0,meshnormal_frag:J0,meshphong_vert:Q0,meshphong_frag:tp,meshphysical_vert:ep,meshphysical_frag:np,meshtoon_vert:ip,meshtoon_frag:sp,points_vert:rp,points_frag:ap,shadow_vert:op,shadow_frag:lp,sprite_vert:cp,sprite_frag:hp},at={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},yn={basic:{uniforms:ze([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:ze([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ht(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:ze([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:ze([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:ze([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Ht(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:ze([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:ze([at.points,at.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:ze([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:ze([at.common,at.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:ze([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:ze([at.sprite,at.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:ze([at.common,at.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:ze([at.lights,at.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};yn.physical={uniforms:ze([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const vr={r:0,b:0,g:0},Mi=new $e,up=new oe;function fp(i,t,e,n,s,r,a){const o=new Ht(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function _(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1;const x=_(M);x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){const x=_(y);x&&(x.isCubeTexture||x.mapping===ta)?(h===void 0&&(h=new kt(new bn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:gs(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(y.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(up.makeRotationFromEuler(Mi)),h.material.toneMapped=jt.getTransfer(x.colorSpace)!==re,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new kt(new fn(2,2),new _n({name:"BackgroundMaterial",uniforms:gs(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=jt.getTransfer(x.colorSpace)!==re,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(vr,oh(i)),n.buffers.color.setClear(vr.r,vr.g,vr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:m}}function dp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(b,P,k,G,q){let Z=!1;const X=u(G,k,P);r!==X&&(r=X,c(r.object)),Z=d(b,G,k,q),Z&&_(b,G,k,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(b,P,k,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,P,k){const G=k.wireframe===!0;let q=n[b.id];q===void 0&&(q={},n[b.id]=q);let Z=q[P.id];Z===void 0&&(Z={},q[P.id]=Z);let X=Z[G];return X===void 0&&(X=f(l()),Z[G]=X),X}function f(b){const P=[],k=[],G=[];for(let q=0;q<e;q++)P[q]=0,k[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:G,object:b,attributes:{},index:null}}function d(b,P,k,G){const q=r.attributes,Z=P.attributes;let X=0;const Q=k.getAttributes();for(const V in Q)if(Q[V].location>=0){const pt=q[V];let wt=Z[V];if(wt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor)),pt===void 0||pt.attribute!==wt||wt&&pt.data!==wt.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function _(b,P,k,G){const q={},Z=P.attributes;let X=0;const Q=k.getAttributes();for(const V in Q)if(Q[V].location>=0){let pt=Z[V];pt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor));const wt={};wt.attribute=pt,pt&&pt.data&&(wt.data=pt.data),q[V]=wt,X++}r.attributes=q,r.attributesNum=X,r.index=G}function v(){const b=r.newAttributes;for(let P=0,k=b.length;P<k;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const k=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;k[b]=1,G[b]===0&&(i.enableVertexAttribArray(b),G[b]=1),q[b]!==P&&(i.vertexAttribDivisor(b,P),q[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let k=0,G=P.length;k<G;k++)P[k]!==b[k]&&(i.disableVertexAttribArray(k),P[k]=0)}function y(b,P,k,G,q,Z,X){X===!0?i.vertexAttribIPointer(b,P,k,q,Z):i.vertexAttribPointer(b,P,k,G,q,Z)}function x(b,P,k,G){v();const q=G.attributes,Z=k.getAttributes(),X=P.defaultAttributeValues;for(const Q in Z){const V=Z[Q];if(V.location>=0){let ot=q[Q];if(ot===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),ot!==void 0){const pt=ot.normalized,wt=ot.itemSize,Vt=t.get(ot);if(Vt===void 0)continue;const le=Vt.buffer,$=Vt.type,rt=Vt.bytesPerElement,yt=$===i.INT||$===i.UNSIGNED_INT||ot.gpuType===Xo;if(ot.isInterleavedBufferAttribute){const ct=ot.data,Ct=ct.stride,It=ot.offset;if(ct.isInstancedInterleavedBuffer){for(let Wt=0;Wt<V.locationSize;Wt++)p(V.location+Wt,ct.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Wt=0;Wt<V.locationSize;Wt++)m(V.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Wt=0;Wt<V.locationSize;Wt++)y(V.location+Wt,wt/V.locationSize,$,pt,Ct*rt,(It+wt/V.locationSize*Wt)*rt,yt)}else{if(ot.isInstancedBufferAttribute){for(let ct=0;ct<V.locationSize;ct++)p(V.location+ct,ot.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ct=0;ct<V.locationSize;ct++)m(V.location+ct);i.bindBuffer(i.ARRAY_BUFFER,le);for(let ct=0;ct<V.locationSize;ct++)y(V.location+ct,wt/V.locationSize,$,pt,wt*rt,wt/V.locationSize*ct*rt,yt)}}else if(X!==void 0){const pt=X[Q];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(V.location,pt);break;case 3:i.vertexAttrib3fv(V.location,pt);break;case 4:i.vertexAttrib4fv(V.location,pt);break;default:i.vertexAttrib1fv(V.location,pt)}}}}M()}function A(){L();for(const b in n){const P=n[b];for(const k in P){const G=P[k];for(const q in G)h(G[q].object),delete G[q];delete P[k]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const k in P){const G=P[k];for(const q in G)h(G[q].object),delete G[q];delete P[k]}delete n[b.id]}function R(b){for(const P in n){const k=n[P];if(k[b.id]===void 0)continue;const G=k[b.id];for(const q in G)h(G[q].object),delete G[q];delete k[b.id]}}function L(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function pp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let _=0;_<u;_++)d+=h[_];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)a(c[_],h[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let _=0;for(let v=0;v<u;v++)_+=h[v]*f[v];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==mn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===Ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Fn&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:C}}function gp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ei,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const _=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,y=M*4;let x=p.clippingState||null;l.value=x,x=h(_,f,y,d);for(let A=0;A!==y;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,_){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,_!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=d;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function _p(i){let t=new WeakMap;function e(a,o){return o===so?a.mapping=us:o===ro&&(a.mapping=fs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===so||o===ro)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Rf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class uh extends lh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ss=4,Kl=[.125,.215,.35,.446,.526,.582],Ci=20,Ia=new uh,$l=new Ht;let Ua=null,Na=0,Fa=0,Oa=!1;const Ti=(1+Math.sqrt(5))/2,ji=1/Ti,Zl=[new D(-Ti,ji,0),new D(Ti,ji,0),new D(-ji,0,Ti),new D(ji,0,Ti),new D(0,Ti,-ji),new D(0,Ti,ji),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class jl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ua,Na,Fa),this._renderer.xr.enabled=Oa,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Ys,format:mn,colorSpace:xs,depthBuffer:!1},s=Jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vp(r)),this._blurMaterial=xp(r,t,e)}return s}_compileMaterial(t){const e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,n,s){const o=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor($l),h.toneMapping=li,h.autoClear=!1;const d=new ke({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),_=new kt(new bn,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy($l),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;xr(s,M*y,p>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===us||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ql());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ia)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zl[(s-r-1)%Zl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new kt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ci-1),v=r/_,m=isFinite(r)?1+Math.floor(h*v):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);const p=[];let M=0;for(let R=0;R<Ci;++R){const L=R/v,E=Math.exp(-L*L/2);p.push(E),R===0?M+=E:R<m&&(M+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=_,f.mipInt.value=y-n;const x=this._sizeLods[s],A=3*x*(s>y-ss?s-y+ss:0),C=4*(this._cubeSize-x);xr(e,A,C,3*x,2*x),l.setRenderTarget(e),l.render(u,Ia)}}function vp(i){const t=[],e=[],n=[];let s=i;const r=i-ss+1+Kl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ss?l=Kl[a-i+ss-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,v=3,m=2,p=1,M=new Float32Array(v*_*d),y=new Float32Array(m*_*d),x=new Float32Array(p*_*d);for(let C=0;C<d;C++){const R=C%3*2/3-1,L=C>2?0:-1,E=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];M.set(E,v*_*C),y.set(f,m*_*C);const b=[C,C,C,C,C,C];x.set(b,p*_*C)}const A=new Ae;A.setAttribute("position",new Ee(M,v)),A.setAttribute("uv",new Ee(y,m)),A.setAttribute("faceIndex",new Ee(x,p)),t.push(A),s>ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jl(i,t,e){const n=new Ui(i,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xp(i,t,e){const n=new Float32Array(Ci),s=new D(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Ql(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function tc(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function Mp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===so||l===ro,h=l===us||l===fs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new jl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new jl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function yp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sp(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const v=f.morphAttributes[_];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const _ in f)t.update(f[_],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const _ in d){const v=d[_];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,_=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let y=0,x=M.length;y<x;y+=3){const A=M[y+0],C=M[y+1],R=M[y+2];f.push(A,C,C,R,R,A)}}else if(_!==void 0){const M=_.array;v=_.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const A=y+0,C=y+1,R=y+2;f.push(A,C,C,R,R,A)}}else return;const m=new(th(f)?ah:rh)(f,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function bp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,f*a,_),e.update(d,n,_))}function h(f,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];e.update(m,n,1)}function u(f,d,_,v){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,_);let p=0;for(let M=0;M<_;M++)p+=d[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ep(i,t,e){const n=new WeakMap,s=new ae;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let A=o.attributes.position.count*x,C=1;A>t.maxTextureSize&&(C=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const R=new Float32Array(A*C*4*u),L=new nh(R,A,C,u);L.type=Fn,L.needsUpdate=!0;const E=x*4;for(let P=0;P<u;P++){const k=p[P],G=M[P],q=y[P],Z=A*C*4*P;for(let X=0;X<k.count;X++){const Q=X*E;_===!0&&(s.fromBufferAttribute(k,X),R[Z+Q+0]=s.x,R[Z+Q+1]=s.y,R[Z+Q+2]=s.z,R[Z+Q+3]=0),v===!0&&(s.fromBufferAttribute(G,X),R[Z+Q+4]=s.x,R[Z+Q+5]=s.y,R[Z+Q+6]=s.z,R[Z+Q+7]=0),m===!0&&(s.fromBufferAttribute(q,X),R[Z+Q+8]=s.x,R[Z+Q+9]=s.y,R[Z+Q+10]=s.z,R[Z+Q+11]=q.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Dt(A,C)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const v=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class fh extends Xe{constructor(t,e,n,s,r,a,o,l,c,h=os){if(h!==os&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===os&&(n=Ii),n===void 0&&h===ms&&(n=ps),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const dh=new Xe,ec=new fh(1,1),ph=new nh,mh=new ff,gh=new ch,nc=[],ic=[],sc=new Float32Array(16),rc=new Float32Array(9),ac=new Float32Array(4);function bs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=nc[s];if(r===void 0&&(r=new Float32Array(s),nc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function na(i,t){let e=ic[t];e===void 0&&(e=new Int32Array(t),ic[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ap(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function Cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function Pp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function Lp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;ac.set(n),i.uniformMatrix2fv(this.addr,!1,ac),be(e,n)}}function Dp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;rc.set(n),i.uniformMatrix3fv(this.addr,!1,rc),be(e,n)}}function Ip(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;sc.set(n),i.uniformMatrix4fv(this.addr,!1,sc),be(e,n)}}function Up(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function Fp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function Bp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function Hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function Gp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ec.compareFunction=Qc,r=ec):r=dh,e.setTexture2D(t||r,s)}function Vp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mh,s)}function Wp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gh,s)}function Xp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ph,s)}function qp(i){switch(i){case 5126:return Ap;case 35664:return Rp;case 35665:return Cp;case 35666:return Pp;case 35674:return Lp;case 35675:return Dp;case 35676:return Ip;case 5124:case 35670:return Up;case 35667:case 35671:return Np;case 35668:case 35672:return Fp;case 35669:case 35673:return Op;case 5125:return Bp;case 36294:return zp;case 36295:return kp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Gp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Xp}}function Yp(i,t){i.uniform1fv(this.addr,t)}function Kp(i,t){const e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function $p(i,t){const e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function Zp(i,t){const e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function jp(i,t){const e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jp(i,t){const e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qp(i,t){const e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tm(i,t){i.uniform1iv(this.addr,t)}function em(i,t){i.uniform2iv(this.addr,t)}function nm(i,t){i.uniform3iv(this.addr,t)}function im(i,t){i.uniform4iv(this.addr,t)}function sm(i,t){i.uniform1uiv(this.addr,t)}function rm(i,t){i.uniform2uiv(this.addr,t)}function am(i,t){i.uniform3uiv(this.addr,t)}function om(i,t){i.uniform4uiv(this.addr,t)}function lm(i,t,e){const n=this.cache,s=t.length,r=na(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||dh,r[a])}function cm(i,t,e){const n=this.cache,s=t.length,r=na(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mh,r[a])}function hm(i,t,e){const n=this.cache,s=t.length,r=na(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gh,r[a])}function um(i,t,e){const n=this.cache,s=t.length,r=na(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ph,r[a])}function fm(i){switch(i){case 5126:return Yp;case 35664:return Kp;case 35665:return $p;case 35666:return Zp;case 35674:return jp;case 35675:return Jp;case 35676:return Qp;case 5124:case 35670:return tm;case 35667:case 35671:return em;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}class dm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qp(e.type)}}class pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fm(e.type)}}class mm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ba=/(\w+)(\])?(\[|\.)?/g;function oc(i,t){i.seq.push(t),i.map[t.id]=t}function gm(i,t,e){const n=i.name,s=n.length;for(Ba.lastIndex=0;;){const r=Ba.exec(n),a=Ba.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){oc(e,c===void 0?new dm(o,i,t):new pm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new mm(o),oc(e,u)),e=u}}}class kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);gm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function lc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const _m=37297;let vm=0;function xm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const cc=new Ot;function Mm(i){jt._getMatrix(cc,jt.workingColorSpace,i);const t=`mat3( ${cc.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+xm(i.getShaderSource(t),a)}else return s}function ym(i,t){const e=Mm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sm(i,t){let e;switch(t){case bu:e="Linear";break;case wu:e="Reinhard";break;case Eu:e="Cineon";break;case Tu:e="ACESFilmic";break;case Ru:e="AgX";break;case Cu:e="Neutral";break;case Au:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mr=new D;function bm(){jt.getLuminanceCoefficients(Mr);const i=Mr.x.toFixed(4),t=Mr.y.toFixed(4),e=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function Em(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zs(i){return i!==""}function uc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Am=/^[ \t]*#include +<([\w\d./]+)>/gm;function No(i){return i.replace(Am,Cm)}const Rm=new Map;function Cm(i,t){let e=zt[t];if(e===void 0){const n=Rm.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return No(e)}const Pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(i){return i.replace(Pm,Lm)}function Lm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Dm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function Im(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case fs:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Um(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fs:t="ENVMAP_MODE_REFRACTION";break}return t}function Nm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qr:t="ENVMAP_BLENDING_MULTIPLY";break;case yu:t="ENVMAP_BLENDING_MIX";break;case Su:t="ENVMAP_BLENDING_ADD";break}return t}function Fm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Om(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Dm(e),c=Im(e),h=Um(e),u=Nm(e),f=Fm(e),d=wm(e),_=Em(r),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(m=[pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?zt.tonemapping_pars_fragment:"",e.toneMapping!==li?Sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,ym("linearToOutputTexel",e.outputColorSpace),bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),a=No(a),a=uc(a,e),a=fc(a,e),o=No(o),o=uc(o,e),o=fc(o,e),a=dc(a),o=dc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+a,x=M+p+o,A=lc(s,s.VERTEX_SHADER,y),C=lc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(P){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),G=s.getShaderInfoLog(A).trim(),q=s.getShaderInfoLog(C).trim();let Z=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,C);else{const Q=hc(s,A,"vertex"),V=hc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+Q+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||q==="")&&(X=!1);X&&(P.diagnostics={runnable:Z,programLog:k,vertexShader:{log:G,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(A),s.deleteShader(C),L=new kr(s,v),E=Tm(s,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,_m)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=C,this}let Bm=0;class zm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new km(t),e.set(t,n)),n}}class km{constructor(t){this.id=Bm++,this.code=t,this.usedTimes=0}}function Hm(i,t,e,n,s,r,a){const o=new ih,l=new zm,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,b,P,k,G){const q=k.fog,Z=G.geometry,X=E.isMeshStandardMaterial?k.environment:null,Q=(E.isMeshStandardMaterial?e:t).get(E.envMap||X),V=Q&&Q.mapping===ta?Q.image.height:null,ot=_[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,wt=pt!==void 0?pt.length:0;let Vt=0;Z.morphAttributes.position!==void 0&&(Vt=1),Z.morphAttributes.normal!==void 0&&(Vt=2),Z.morphAttributes.color!==void 0&&(Vt=3);let le,$,rt,yt;if(ot){const ee=yn[ot];le=ee.vertexShader,$=ee.fragmentShader}else le=E.vertexShader,$=E.fragmentShader,l.update(E),rt=l.getVertexShaderID(E),yt=l.getFragmentShaderID(E);const ct=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),It=G.isInstancedMesh===!0,Wt=G.isBatchedMesh===!0,pe=!!E.map,$t=!!E.matcap,_e=!!Q,F=!!E.aoMap,tn=!!E.lightMap,qt=!!E.bumpMap,Yt=!!E.normalMap,At=!!E.displacementMap,ue=!!E.emissiveMap,Tt=!!E.metalnessMap,T=!!E.roughnessMap,S=E.anisotropy>0,B=E.clearcoat>0,j=E.dispersion>0,tt=E.iridescence>0,K=E.sheen>0,St=E.transmission>0,ht=S&&!!E.anisotropyMap,mt=B&&!!E.clearcoatMap,Zt=B&&!!E.clearcoatNormalMap,it=B&&!!E.clearcoatRoughnessMap,gt=tt&&!!E.iridescenceMap,Rt=tt&&!!E.iridescenceThicknessMap,Pt=K&&!!E.sheenColorMap,_t=K&&!!E.sheenRoughnessMap,Kt=!!E.specularMap,Bt=!!E.specularColorMap,ce=!!E.specularIntensityMap,I=St&&!!E.transmissionMap,lt=St&&!!E.thicknessMap,W=!!E.gradientMap,J=!!E.alphaMap,dt=E.alphaTest>0,ut=!!E.alphaHash,Nt=!!E.extensions;let ge=li;E.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ge=i.toneMapping);const Ie={shaderID:ot,shaderType:E.type,shaderName:E.name,vertexShader:le,fragmentShader:$,defines:E.defines,customVertexShaderID:rt,customFragmentShaderID:yt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&G._colorsTexture!==null,instancing:It,instancingColor:It&&G.instanceColor!==null,instancingMorph:It&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:xs,alphaToCoverage:!!E.alphaToCoverage,map:pe,matcap:$t,envMap:_e,envMapMode:_e&&Q.mapping,envMapCubeUVHeight:V,aoMap:F,lightMap:tn,bumpMap:qt,normalMap:Yt,displacementMap:f&&At,emissiveMap:ue,normalMapObjectSpace:Yt&&E.normalMapType===Iu,normalMapTangentSpace:Yt&&E.normalMapType===jo,metalnessMap:Tt,roughnessMap:T,anisotropy:S,anisotropyMap:ht,clearcoat:B,clearcoatMap:mt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:it,dispersion:j,iridescence:tt,iridescenceMap:gt,iridescenceThicknessMap:Rt,sheen:K,sheenColorMap:Pt,sheenRoughnessMap:_t,specularMap:Kt,specularColorMap:Bt,specularIntensityMap:ce,transmission:St,transmissionMap:I,thicknessMap:lt,gradientMap:W,opaque:E.transparent===!1&&E.blending===as&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:dt,alphaHash:ut,combine:E.combine,mapUv:pe&&v(E.map.channel),aoMapUv:F&&v(E.aoMap.channel),lightMapUv:tn&&v(E.lightMap.channel),bumpMapUv:qt&&v(E.bumpMap.channel),normalMapUv:Yt&&v(E.normalMap.channel),displacementMapUv:At&&v(E.displacementMap.channel),emissiveMapUv:ue&&v(E.emissiveMap.channel),metalnessMapUv:Tt&&v(E.metalnessMap.channel),roughnessMapUv:T&&v(E.roughnessMap.channel),anisotropyMapUv:ht&&v(E.anisotropyMap.channel),clearcoatMapUv:mt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(E.sheenRoughnessMap.channel),specularMapUv:Kt&&v(E.specularMap.channel),specularColorMapUv:Bt&&v(E.specularColorMap.channel),specularIntensityMapUv:ce&&v(E.specularIntensityMap.channel),transmissionMapUv:I&&v(E.transmissionMap.channel),thicknessMapUv:lt&&v(E.thicknessMap.channel),alphaMapUv:J&&v(E.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Yt||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(pe||J),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Vt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:pe&&E.map.isVideoTexture===!0&&jt.getTransfer(E.map.colorSpace)===re,decodeVideoTextureEmissive:ue&&E.emissiveMap.isVideoTexture===!0&&jt.getTransfer(E.emissiveMap.colorSpace)===re,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===sn,flipSided:E.side===We,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Nt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&E.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)b.push(P),b.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(M(b,E),y(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function M(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const b=_[E.type];let P;if(b){const k=yn[b];P=wf.clone(k.uniforms)}else P=E.uniforms;return P}function A(E,b){let P;for(let k=0,G=h.length;k<G;k++){const q=h[k];if(q.cacheKey===b){P=q,++P.usedTimes;break}}return P===void 0&&(P=new Om(i,b,E,r),h.push(P)),P}function C(E){if(--E.usedTimes===0){const b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:L}}function Gm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,_,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:_,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,_,v,m){const p=a(u,f,d,_,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,_,v,m){const p=a(u,f,d,_,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Vm),n.length>1&&n.sort(f||mc),s.length>1&&s.sort(f||mc)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Wm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new gc,i.set(n,[a])):s>=r.length?(a=new gc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ht};break;case"SpotLight":e={position:new D,direction:new D,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function qm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ym=0;function Km(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $m(i){const t=new Xm,e=qm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new oe,a=new oe;function o(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,_=0,v=0,m=0,p=0,M=0,y=0,x=0,A=0,C=0,R=0;c.sort(Km);for(let E=0,b=c.length;E<b;E++){const P=c[E],k=P.color,G=P.intensity,q=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*G,u+=k.g*G,f+=k.b*G;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],G);R++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,V=e.get(P);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=P.shadow.matrix,M++}n.directional[d]=X,d++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(G),X.distance=q,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;const Q=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,Q.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=Z,x++}v++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(k).multiplyScalar(G),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const Q=P.shadow,V=e.get(P);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[_]=V,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=P.shadow.matrix,y++}n.point[_]=X,_++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(G),X.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==_||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==M||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==A||L.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,L.directionalLength=d,L.pointLength=_,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=M,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=A,L.numLightProbes=R,n.version=Ym++)}function l(c,h){let u=0,f=0,d=0,_=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function _c(i){const t=new $m(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Zm(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new _c(i),t.set(s,[o])):r>=a.length?(o=new _c(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class jm extends Xn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jm extends Xn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tg=`uniform sampler2D shadow_pass;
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
}`;function eg(i,t,e){let n=new tl;const s=new Dt,r=new Dt,a=new ae,o=new jm({depthPacking:Du}),l=new Jm,c={},h=e.maxTextureSize,u={[hi]:We,[We]:hi,[sn]:sn},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Qm,fragmentShader:tg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new Ae;_.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new kt(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let p=this.type;this.render=function(C,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const E=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(oi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=p!==Un&&this.type===Un,q=p===Un&&this.type!==Un;for(let Z=0,X=C.length;Z<X;Z++){const Q=C[Z],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ot=V.getFrameExtents();if(s.multiply(ot),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,V.mapSize.y=r.y)),V.map===null||G===!0||q===!0){const wt=this.type!==Un?{minFilter:an,magFilter:an}:{};V.map!==null&&V.map.dispose(),V.map=new Ui(s.x,s.y,wt),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const pt=V.getViewportCount();for(let wt=0;wt<pt;wt++){const Vt=V.getViewport(wt);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),k.viewport(a),V.updateMatrices(Q,wt),n=V.getFrustum(),x(R,L,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===Un&&M(V,L),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,b,P)};function M(C,R){const L=t.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ui(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,L,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,L,d,v,null)}function y(C,R,L,E){let b=null;const P=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)b=P;else if(b=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const k=b.uuid,G=R.uuid;let q=c[k];q===void 0&&(q={},c[k]=q);let Z=q[G];Z===void 0&&(Z=b.clone(),q[G]=Z,R.addEventListener("dispose",A)),b=Z}if(b.visible=R.visible,b.wireframe=R.wireframe,E===Un?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=i.properties.get(b);k.light=L}return b}function x(C,R,L,E,b){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Un)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const G=t.update(C),q=C.material;if(Array.isArray(q)){const Z=G.groups;for(let X=0,Q=Z.length;X<Q;X++){const V=Z[X],ot=q[V.materialIndex];if(ot&&ot.visible){const pt=y(C,ot,E,b);C.onBeforeShadow(i,C,R,L,G,pt,V),i.renderBufferDirect(L,null,G,pt,C,V),C.onAfterShadow(i,C,R,L,G,pt,V)}}}else if(q.visible){const Z=y(C,q,E,b);C.onBeforeShadow(i,C,R,L,G,Z,null),i.renderBufferDirect(L,null,G,Z,C,null),C.onAfterShadow(i,C,R,L,G,Z,null)}}const k=C.children;for(let G=0,q=k.length;G<q;G++)x(k[G],R,L,E,b)}function A(C){C.target.removeEventListener("dispose",A);for(const L in c){const E=c[L],b=C.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const ng={[ja]:Ja,[Qa]:no,[to]:io,[hs]:eo,[Ja]:ja,[no]:Qa,[io]:to,[eo]:hs};function ig(i,t){function e(){let I=!1;const lt=new ae;let W=null;const J=new ae(0,0,0,0);return{setMask:function(dt){W!==dt&&!I&&(i.colorMask(dt,dt,dt,dt),W=dt)},setLocked:function(dt){I=dt},setClear:function(dt,ut,Nt,ge,Ie){Ie===!0&&(dt*=ge,ut*=ge,Nt*=ge),lt.set(dt,ut,Nt,ge),J.equals(lt)===!1&&(i.clearColor(dt,ut,Nt,ge),J.copy(lt))},reset:function(){I=!1,W=null,J.set(-1,0,0,0)}}}function n(){let I=!1,lt=!1,W=null,J=null,dt=null;return{setReversed:function(ut){if(lt!==ut){const Nt=t.get("EXT_clip_control");lt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const ge=dt;dt=null,this.setClear(ge)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?ct(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(ut){W!==ut&&!I&&(i.depthMask(ut),W=ut)},setFunc:function(ut){if(lt&&(ut=ng[ut]),J!==ut){switch(ut){case ja:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ut}},setLocked:function(ut){I=ut},setClear:function(ut){dt!==ut&&(lt&&(ut=1-ut),i.clearDepth(ut),dt=ut)},reset:function(){I=!1,W=null,J=null,dt=null,lt=!1}}}function s(){let I=!1,lt=null,W=null,J=null,dt=null,ut=null,Nt=null,ge=null,Ie=null;return{setTest:function(ee){I||(ee?ct(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(ee){lt!==ee&&!I&&(i.stencilMask(ee),lt=ee)},setFunc:function(ee,on,Tn){(W!==ee||J!==on||dt!==Tn)&&(i.stencilFunc(ee,on,Tn),W=ee,J=on,dt=Tn)},setOp:function(ee,on,Tn){(ut!==ee||Nt!==on||ge!==Tn)&&(i.stencilOp(ee,on,Tn),ut=ee,Nt=on,ge=Tn)},setLocked:function(ee){I=ee},setClear:function(ee){Ie!==ee&&(i.clearStencil(ee),Ie=ee)},reset:function(){I=!1,lt=null,W=null,J=null,dt=null,ut=null,Nt=null,ge=null,Ie=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],_=null,v=!1,m=null,p=null,M=null,y=null,x=null,A=null,C=null,R=new Ht(0,0,0),L=0,E=!1,b=null,P=null,k=null,G=null,q=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=Q>=2);let ot=null,pt={};const wt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),le=new ae().fromArray(wt),$=new ae().fromArray(Vt);function rt(I,lt,W,J){const dt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(I,ut),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<W;Nt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(lt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ut}const yt={};yt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(hs),qt(!1),Yt(Sl),ct(i.CULL_FACE),F(oi);function ct(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ct(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function It(I,lt){return u[I]!==lt?(i.bindFramebuffer(I,lt),u[I]=lt,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Wt(I,lt){let W=d,J=!1;if(I){W=f.get(lt),W===void 0&&(W=[],f.set(lt,W));const dt=I.textures;if(W.length!==dt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Nt=dt.length;ut<Nt;ut++)W[ut]=i.COLOR_ATTACHMENT0+ut;W.length=dt.length,J=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,J=!0);J&&i.drawBuffers(W)}function pe(I){return _!==I?(i.useProgram(I),_=I,!0):!1}const $t={[Ri]:i.FUNC_ADD,[su]:i.FUNC_SUBTRACT,[ru]:i.FUNC_REVERSE_SUBTRACT};$t[au]=i.MIN,$t[ou]=i.MAX;const _e={[lu]:i.ZERO,[cu]:i.ONE,[hu]:i.SRC_COLOR,[$a]:i.SRC_ALPHA,[gu]:i.SRC_ALPHA_SATURATE,[pu]:i.DST_COLOR,[fu]:i.DST_ALPHA,[uu]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[mu]:i.ONE_MINUS_DST_COLOR,[du]:i.ONE_MINUS_DST_ALPHA,[_u]:i.CONSTANT_COLOR,[vu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[Mu]:i.ONE_MINUS_CONSTANT_ALPHA};function F(I,lt,W,J,dt,ut,Nt,ge,Ie,ee){if(I===oi){v===!0&&(Ct(i.BLEND),v=!1);return}if(v===!1&&(ct(i.BLEND),v=!0),I!==iu){if(I!==m||ee!==E){if((p!==Ri||x!==Ri)&&(i.blendEquation(i.FUNC_ADD),p=Ri,x=Ri),ee)switch(I){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Le:i.blendFunc(i.ONE,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Le:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,y=null,A=null,C=null,R.set(0,0,0),L=0,m=I,E=ee}return}dt=dt||lt,ut=ut||W,Nt=Nt||J,(lt!==p||dt!==x)&&(i.blendEquationSeparate($t[lt],$t[dt]),p=lt,x=dt),(W!==M||J!==y||ut!==A||Nt!==C)&&(i.blendFuncSeparate(_e[W],_e[J],_e[ut],_e[Nt]),M=W,y=J,A=ut,C=Nt),(ge.equals(R)===!1||Ie!==L)&&(i.blendColor(ge.r,ge.g,ge.b,Ie),R.copy(ge),L=Ie),m=I,E=!1}function tn(I,lt){I.side===sn?Ct(i.CULL_FACE):ct(i.CULL_FACE);let W=I.side===We;lt&&(W=!W),qt(W),I.blending===as&&I.transparent===!1?F(oi):F(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ue(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(I){b!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),b=I)}function Yt(I){I!==tu?(ct(i.CULL_FACE),I!==P&&(I===Sl?i.cullFace(i.BACK):I===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),P=I}function At(I){I!==k&&(X&&i.lineWidth(I),k=I)}function ue(I,lt,W){I?(ct(i.POLYGON_OFFSET_FILL),(G!==lt||q!==W)&&(i.polygonOffset(lt,W),G=lt,q=W)):Ct(i.POLYGON_OFFSET_FILL)}function Tt(I){I?ct(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function T(I){I===void 0&&(I=i.TEXTURE0+Z-1),ot!==I&&(i.activeTexture(I),ot=I)}function S(I,lt,W){W===void 0&&(ot===null?W=i.TEXTURE0+Z-1:W=ot);let J=pt[W];J===void 0&&(J={type:void 0,texture:void 0},pt[W]=J),(J.type!==I||J.texture!==lt)&&(ot!==W&&(i.activeTexture(W),ot=W),i.bindTexture(I,lt||yt[I]),J.type=I,J.texture=lt)}function B(){const I=pt[ot];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(I){le.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),le.copy(I))}function _t(I){$.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),$.copy(I))}function Kt(I,lt){let W=c.get(lt);W===void 0&&(W=new WeakMap,c.set(lt,W));let J=W.get(I);J===void 0&&(J=i.getUniformBlockIndex(lt,I.name),W.set(I,J))}function Bt(I,lt){const J=c.get(lt).get(I);l.get(lt)!==J&&(i.uniformBlockBinding(lt,J,I.__bindingPointIndex),l.set(lt,J))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,pt={},u={},f=new WeakMap,d=[],_=null,v=!1,m=null,p=null,M=null,y=null,x=null,A=null,C=null,R=new Ht(0,0,0),L=0,E=!1,b=null,P=null,k=null,G=null,q=null,le.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Ct,bindFramebuffer:It,drawBuffers:Wt,useProgram:pe,setBlending:F,setMaterial:tn,setFlipSided:qt,setCullFace:Yt,setLineWidth:At,setPolygonOffset:ue,setScissorTest:Tt,activeTexture:T,bindTexture:S,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:gt,texImage3D:Rt,updateUBOMapping:Kt,uniformBlockBinding:Bt,texStorage2D:Zt,texStorage3D:it,texSubImage2D:K,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Pt,viewport:_t,reset:ce}}function vc(i,t,e,n){const s=sg(n);switch(e){case qc:return i*t;case Kc:return i*t;case $c:return i*t*2;case Zc:return i*t/s.components*s.byteLength;case Ko:return i*t/s.components*s.byteLength;case jc:return i*t*2/s.components*s.byteLength;case $o:return i*t*2/s.components*s.byteLength;case Yc:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case Zo:return i*t*4/s.components*s.byteLength;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:case ho:return Math.max(i,16)*Math.max(t,8)/4;case oo:case co:return Math.max(i,8)*Math.max(t,8)/2;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Br:case Co:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jc:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Do:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(i){switch(i){case Vn:case Vc:return{byteLength:1,components:1};case Gs:case Wc:case Ys:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Ii:case Xo:case Fn:return{byteLength:4,components:1};case Xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function rg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,S){return d?new OffscreenCanvas(T,S):Gr("canvas")}function v(T,S,B){let j=1;const tt=Tt(T);if((tt.width>B||tt.height>B)&&(j=B/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const K=Math.floor(j*tt.width),St=Math.floor(j*tt.height);u===void 0&&(u=_(K,St));const ht=S?_(K,St):u;return ht.width=K,ht.height=St,ht.getContext("2d").drawImage(T,0,0,K,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+St+")."),ht}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,S,B,j,tt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=S;if(S===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),S===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),S===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),S===i.RGBA){const St=tt?ea:jt.getTransfer(j);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=St===re?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(T,S){let B;return T?S===null||S===Ii||S===ps?B=i.DEPTH24_STENCIL8:S===Fn?B=i.DEPTH32F_STENCIL8:S===Gs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ii||S===ps?B=i.DEPTH_COMPONENT24:S===Fn?B=i.DEPTH_COMPONENT32F:S===Gs&&(B=i.DEPTH_COMPONENT16),B}function A(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==an&&T.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function C(T){const S=T.target;S.removeEventListener("dispose",C),L(S),S.isVideoTexture&&h.delete(S)}function R(T){const S=T.target;S.removeEventListener("dispose",R),b(S)}function L(T){const S=n.get(T);if(S.__webglInit===void 0)return;const B=T.source,j=f.get(B);if(j){const tt=j[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(T),Object.keys(j).length===0&&f.delete(B)}n.remove(T)}function E(T){const S=n.get(T);i.deleteTexture(S.__webglTexture);const B=T.source,j=f.get(B);delete j[S.__cacheKey],a.memory.textures--}function b(T){const S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let tt=0;tt<S.__webglFramebuffer[j].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[j][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=T.textures;for(let j=0,tt=B.length;j<tt;j++){const K=n.get(B[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[j])}n.remove(T)}let P=0;function k(){P=0}function G(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function q(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function Z(T,S){const B=n.get(T);if(T.isVideoTexture&&At(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,T,S);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function X(T,S){const B=n.get(T);if(T.version>0&&B.__version!==T.version){$(B,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function Q(T,S){const B=n.get(T);if(T.version>0&&B.__version!==T.version){$(B,T,S);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function V(T,S){const B=n.get(T);if(T.version>0&&B.__version!==T.version){rt(B,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}const ot={[ds]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},pt={[an]:i.NEAREST,[Pu]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},wt={[Uu]:i.NEVER,[ku]:i.ALWAYS,[Nu]:i.LESS,[Qc]:i.LEQUAL,[Fu]:i.EQUAL,[zu]:i.GEQUAL,[Ou]:i.GREATER,[Bu]:i.NOTEQUAL};function Vt(T,S){if(S.type===Fn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===fa||S.magFilter===tr||S.magFilter===si||S.minFilter===pn||S.minFilter===fa||S.minFilter===tr||S.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ot[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ot[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ot[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,pt[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,pt[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,wt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===an||S.minFilter!==tr&&S.minFilter!==si||S.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function le(T,S){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",C));const j=S.source;let tt=f.get(j);tt===void 0&&(tt={},f.set(j,tt));const K=q(S);if(K!==T.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),tt[K].usedTimes++;const St=tt[T.__cacheKey];St!==void 0&&(tt[T.__cacheKey].usedTimes--,St.usedTimes===0&&E(S)),T.__cacheKey=K,T.__webglTexture=tt[K].texture}return B}function $(T,S,B){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);const tt=le(T,S),K=S.source;e.bindTexture(j,T.__webglTexture,i.TEXTURE0+B);const St=n.get(K);if(K.version!==St.__version||tt===!0){e.activeTexture(i.TEXTURE0+B);const ht=jt.getPrimaries(jt.workingColorSpace),mt=S.colorSpace===ei?null:jt.getPrimaries(S.colorSpace),Zt=S.colorSpace===ei||ht===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let it=v(S.image,!1,s.maxTextureSize);it=ue(S,it);const gt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type);let Pt=y(S.internalFormat,gt,Rt,S.colorSpace,S.isVideoTexture);Vt(j,S);let _t;const Kt=S.mipmaps,Bt=S.isVideoTexture!==!0,ce=St.__version===void 0||tt===!0,I=K.dataReady,lt=A(S,it);if(S.isDepthTexture)Pt=x(S.format===ms,S.type),ce&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Pt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Pt,it.width,it.height,0,gt,Rt,null));else if(S.isDataTexture)if(Kt.length>0){Bt&&ce&&e.texStorage2D(i.TEXTURE_2D,lt,Pt,Kt[0].width,Kt[0].height);for(let W=0,J=Kt.length;W<J;W++)_t=Kt[W],Bt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,_t.width,_t.height,gt,Rt,_t.data):e.texImage2D(i.TEXTURE_2D,W,Pt,_t.width,_t.height,0,gt,Rt,_t.data);S.generateMipmaps=!1}else Bt?(ce&&e.texStorage2D(i.TEXTURE_2D,lt,Pt,it.width,it.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,gt,Rt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,it.width,it.height,0,gt,Rt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Bt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Pt,Kt[0].width,Kt[0].height,it.depth);for(let W=0,J=Kt.length;W<J;W++)if(_t=Kt[W],S.format!==mn)if(gt!==null)if(Bt){if(I)if(S.layerUpdates.size>0){const dt=vc(_t.width,_t.height,S.format,S.type);for(const ut of S.layerUpdates){const Nt=_t.data.subarray(ut*dt/_t.data.BYTES_PER_ELEMENT,(ut+1)*dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ut,_t.width,_t.height,1,gt,Nt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,_t.width,_t.height,it.depth,gt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Pt,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,_t.width,_t.height,it.depth,gt,Rt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Pt,_t.width,_t.height,it.depth,0,gt,Rt,_t.data)}else{Bt&&ce&&e.texStorage2D(i.TEXTURE_2D,lt,Pt,Kt[0].width,Kt[0].height);for(let W=0,J=Kt.length;W<J;W++)_t=Kt[W],S.format!==mn?gt!==null?Bt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,_t.width,_t.height,gt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Pt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,_t.width,_t.height,gt,Rt,_t.data):e.texImage2D(i.TEXTURE_2D,W,Pt,_t.width,_t.height,0,gt,Rt,_t.data)}else if(S.isDataArrayTexture)if(Bt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Pt,it.width,it.height,it.depth),I)if(S.layerUpdates.size>0){const W=vc(it.width,it.height,S.format,S.type);for(const J of S.layerUpdates){const dt=it.data.subarray(J*W/it.data.BYTES_PER_ELEMENT,(J+1)*W/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,gt,Rt,dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Rt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,it.width,it.height,it.depth,0,gt,Rt,it.data);else if(S.isData3DTexture)Bt?(ce&&e.texStorage3D(i.TEXTURE_3D,lt,Pt,it.width,it.height,it.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Rt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,it.width,it.height,it.depth,0,gt,Rt,it.data);else if(S.isFramebufferTexture){if(ce)if(Bt)e.texStorage2D(i.TEXTURE_2D,lt,Pt,it.width,it.height);else{let W=it.width,J=it.height;for(let dt=0;dt<lt;dt++)e.texImage2D(i.TEXTURE_2D,dt,Pt,W,J,0,gt,Rt,null),W>>=1,J>>=1}}else if(Kt.length>0){if(Bt&&ce){const W=Tt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,lt,Pt,W.width,W.height)}for(let W=0,J=Kt.length;W<J;W++)_t=Kt[W],Bt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,gt,Rt,_t):e.texImage2D(i.TEXTURE_2D,W,Pt,gt,Rt,_t);S.generateMipmaps=!1}else if(Bt){if(ce){const W=Tt(it);e.texStorage2D(i.TEXTURE_2D,lt,Pt,W.width,W.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Rt,it)}else e.texImage2D(i.TEXTURE_2D,0,Pt,gt,Rt,it);m(S)&&p(j),St.__version=K.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function rt(T,S,B){if(S.image.length!==6)return;const j=le(T,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);const K=n.get(tt);if(tt.version!==K.__version||j===!0){e.activeTexture(i.TEXTURE0+B);const St=jt.getPrimaries(jt.workingColorSpace),ht=S.colorSpace===ei?null:jt.getPrimaries(S.colorSpace),mt=S.colorSpace===ei||St===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Zt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,gt=[];for(let J=0;J<6;J++)!Zt&&!it?gt[J]=v(S.image[J],!0,s.maxCubemapSize):gt[J]=it?S.image[J].image:S.image[J],gt[J]=ue(S,gt[J]);const Rt=gt[0],Pt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),Kt=y(S.internalFormat,Pt,_t,S.colorSpace),Bt=S.isVideoTexture!==!0,ce=K.__version===void 0||j===!0,I=tt.dataReady;let lt=A(S,Rt);Vt(i.TEXTURE_CUBE_MAP,S);let W;if(Zt){Bt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Kt,Rt.width,Rt.height);for(let J=0;J<6;J++){W=gt[J].mipmaps;for(let dt=0;dt<W.length;dt++){const ut=W[dt];S.format!==mn?Pt!==null?Bt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ut.width,ut.height,Pt,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,Kt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ut.width,ut.height,Pt,_t,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,Kt,ut.width,ut.height,0,Pt,_t,ut.data)}}}else{if(W=S.mipmaps,Bt&&ce){W.length>0&&lt++;const J=Tt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Kt,J.width,J.height)}for(let J=0;J<6;J++)if(it){Bt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,gt[J].width,gt[J].height,Pt,_t,gt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,gt[J].width,gt[J].height,0,Pt,_t,gt[J].data);for(let dt=0;dt<W.length;dt++){const Nt=W[dt].image[J].image;Bt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,Nt.width,Nt.height,Pt,_t,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,Kt,Nt.width,Nt.height,0,Pt,_t,Nt.data)}}else{Bt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pt,_t,gt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,Pt,_t,gt[J]);for(let dt=0;dt<W.length;dt++){const ut=W[dt];Bt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,Pt,_t,ut.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,Kt,Pt,_t,ut.image[J])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),K.__version=tt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function yt(T,S,B,j,tt,K){const St=r.convert(B.format,B.colorSpace),ht=r.convert(B.type),mt=y(B.internalFormat,St,ht,B.colorSpace),Zt=n.get(S),it=n.get(B);if(it.__renderTarget=S,!Zt.__hasExternalTextures){const gt=Math.max(1,S.width>>K),Rt=Math.max(1,S.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,mt,gt,Rt,S.depth,0,St,ht,null):e.texImage2D(tt,K,mt,gt,Rt,0,St,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Yt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,tt,it.__webglTexture,0,qt(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,tt,it.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(T,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){const j=S.depthTexture,tt=j&&j.isDepthTexture?j.type:null,K=x(S.stencilBuffer,tt),St=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=qt(S);Yt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,K,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,T)}else{const j=S.textures;for(let tt=0;tt<j.length;tt++){const K=j[tt],St=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),mt=y(K.internalFormat,St,ht,K.colorSpace),Zt=qt(S);B&&Yt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,mt,S.width,S.height):Yt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);const tt=j.__webglTexture,K=qt(S);if(S.depthTexture.format===os)Yt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===ms)Yt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function It(T){const S=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=j}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ct(S.__webglFramebuffer,T)}else if(B){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),ct(S.__webglDepthbuffer[j],T,!1);else{const tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ct(S.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(T,S,B){const j=n.get(T);S!==void 0&&yt(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&It(T)}function pe(T){const S=T.texture,B=n.get(T),j=n.get(S);T.addEventListener("dispose",R);const tt=T.textures,K=T.isWebGLCubeRenderTarget===!0,St=tt.length>1;if(St||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[ht]=[];for(let mt=0;mt<S.mipmaps.length;mt++)B.__webglFramebuffer[ht][mt]=i.createFramebuffer()}else B.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)B.__webglFramebuffer[ht]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(St)for(let ht=0,mt=tt.length;ht<mt;ht++){const Zt=n.get(tt[ht]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Yt(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const mt=tt[ht];B.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);const Zt=r.convert(mt.format,mt.colorSpace),it=r.convert(mt.type),gt=y(mt.internalFormat,Zt,it,mt.colorSpace,T.isXRRenderTarget===!0),Rt=qt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,gt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)yt(B.__webglFramebuffer[ht][mt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else yt(B.__webglFramebuffer[ht],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ht=0,mt=tt.length;ht<mt;ht++){const Zt=tt[ht],it=n.get(Zt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Vt(i.TEXTURE_2D,Zt),yt(B.__webglFramebuffer,T,Zt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(Zt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ht=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,j.__webglTexture),Vt(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)yt(B.__webglFramebuffer[mt],T,S,i.COLOR_ATTACHMENT0,ht,mt);else yt(B.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,ht,0);m(S)&&p(ht),e.unbindTexture()}T.depthBuffer&&It(T)}function $t(T){const S=T.textures;for(let B=0,j=S.length;B<j;B++){const tt=S[B];if(m(tt)){const K=M(T),St=n.get(tt).__webglTexture;e.bindTexture(K,St),p(K),e.unbindTexture()}}}const _e=[],F=[];function tn(T){if(T.samples>0){if(Yt(T)===!1){const S=T.textures,B=T.width,j=T.height;let tt=i.COLOR_BUFFER_BIT;const K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(T),ht=S.length>1;if(ht)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);const Zt=n.get(S[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,B,j,0,0,B,j,tt,i.NEAREST),l===!0&&(_e.length=0,F.length=0,_e.push(i.COLOR_ATTACHMENT0+mt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(_e.push(K),F.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);const Zt=n.get(S[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function qt(T){return Math.min(s.maxSamples,T.samples)}function Yt(T){const S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(T){const S=a.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function ue(T,S){const B=T.colorSpace,j=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==xs&&B!==ei&&(jt.getTransfer(B)===re?(j!==mn||tt!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function Tt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Wt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Yt}function ag(i,t){function e(n,s=ei){let r;const a=jt.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Ys)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===mn)return i.RGBA;if(n===Kc)return i.LUMINANCE;if(n===$c)return i.LUMINANCE_ALPHA;if(n===os)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===jc)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===Ur||n===Nr||n===Fr||n===Or)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uo||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uo||n===fo)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mo||n===go||n===_o||n===vo||n===xo||n===Mo||n===yo||n===So||n===bo||n===wo||n===Eo||n===To||n===Ao||n===Ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_o)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===To)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ao)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===Co||n===Po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Br)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Lo||n===Do||n===Io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class og extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Te extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lg={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hg=`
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

}`;class ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Xe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _n({vertexShader:cg,fragmentShader:hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fg extends Ms{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,_=null;const v=new ug,m=e.getContextAttributes();let p=null,M=null;const y=[],x=[],A=new Dt;let C=null;const R=new Ye;R.viewport=new ae;const L=new Ye;L.viewport=new ae;const E=[R,L],b=new og;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=y[$];return rt===void 0&&(rt=new za,y[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=y[$];return rt===void 0&&(rt=new za,y[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=y[$];return rt===void 0&&(rt=new za,y[$]=rt),rt.getHandSpace()};function G($){const rt=x.indexOf($.inputSource);if(rt===-1)return;const yt=y[rt];yt!==void 0&&(yt.update($.inputSource,$.frame,c||a),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<y.length;$++){const rt=x[$];rt!==null&&(x[$]=null,y[$].disconnect(rt))}P=null,k=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ui(d.framebufferWidth,d.framebufferHeight,{format:mn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,yt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?ms:os,yt=m.stencil?ps:Ii);const Ct={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ui(f.textureWidth,f.textureHeight,{format:mn,type:Vn,depthTexture:new fh(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z($){for(let rt=0;rt<$.removed.length;rt++){const yt=$.removed[rt],ct=x.indexOf(yt);ct>=0&&(x[ct]=null,y[ct].disconnect(yt))}for(let rt=0;rt<$.added.length;rt++){const yt=$.added[rt];let ct=x.indexOf(yt);if(ct===-1){for(let It=0;It<y.length;It++)if(It>=x.length){x.push(yt),ct=It;break}else if(x[It]===null){x[It]=yt,ct=It;break}if(ct===-1)break}const Ct=y[ct];Ct&&Ct.connect(yt)}}const X=new D,Q=new D;function V($,rt,yt){X.setFromMatrixPosition(rt.matrixWorld),Q.setFromMatrixPosition(yt.matrixWorld);const ct=X.distanceTo(Q),Ct=rt.projectionMatrix.elements,It=yt.projectionMatrix.elements,Wt=Ct[14]/(Ct[10]-1),pe=Ct[14]/(Ct[10]+1),$t=(Ct[9]+1)/Ct[5],_e=(Ct[9]-1)/Ct[5],F=(Ct[8]-1)/Ct[0],tn=(It[8]+1)/It[0],qt=Wt*F,Yt=Wt*tn,At=ct/(-F+tn),ue=At*-F;if(rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ue),$.translateZ(At),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Tt=Wt+At,T=pe+At,S=qt-ue,B=Yt+(ct-ue),j=$t*pe/T*Tt,tt=_e*pe/T*Tt;$.projectionMatrix.makePerspective(S,B,j,tt,Tt,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ot($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let rt=$.near,yt=$.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),b.near=L.near=R.near=rt,b.far=L.far=R.far=yt,(P!==b.near||k!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,k=b.far),R.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,b.layers.mask=R.layers.mask|L.layers.mask;const ct=$.parent,Ct=b.cameras;ot(b,ct);for(let It=0;It<Ct.length;It++)ot(Ct[It],ct);Ct.length===2?V(b,R,L):b.projectionMatrix.copy(R.projectionMatrix),pt($,b,ct)};function pt($,rt,yt){yt===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let wt=null;function Vt($,rt){if(h=rt.getViewerPose(c||a),_=rt,h!==null){const yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ct=!1;yt.length!==b.cameras.length&&(b.cameras.length=0,ct=!0);for(let It=0;It<yt.length;It++){const Wt=yt[It];let pe=null;if(d!==null)pe=d.getViewport(Wt);else{const _e=u.getViewSubImage(f,Wt);pe=_e.viewport,It===0&&(t.setRenderTargetTextures(M,_e.colorTexture,f.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(M))}let $t=E[It];$t===void 0&&($t=new Ye,$t.layers.enable(It),$t.viewport=new ae,E[It]=$t),$t.matrix.fromArray(Wt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Wt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(pe.x,pe.y,pe.width,pe.height),It===0&&(b.matrix.copy($t.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ct===!0&&b.cameras.push($t)}const Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const It=u.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&v.init(t,It,s.renderState)}}for(let yt=0;yt<y.length;yt++){const ct=x[yt],Ct=y[yt];ct!==null&&Ct!==void 0&&Ct.update(ct,rt,c||a)}wt&&wt($,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),_=null}const le=new hh;le.setAnimationLoop(Vt),this.setAnimationLoop=function($){wt=$},this.dispose=function(){}}}const yi=new $e,dg=new oe;function pg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,oh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,yi.copy(x),yi.x*=-1,yi.y*=-1,yi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(yi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function c(M,y){let x=s[M.id];x===void 0&&(_(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const A=y.program;n.updateUBOMapping(M,A);const C=t.render.frame;r[M.id]!==C&&(f(M),r[M.id]=C)}function h(M){const y=u();M.__bindingPointIndex=y;const x=i.createBuffer(),A=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const y=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,R=x.length;C<R;C++){const L=Array.isArray(x[C])?x[C]:[x[C]];for(let E=0,b=L.length;E<b;E++){const P=L[E];if(d(P,C,E,A)===!0){const k=P.__offset,G=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let Z=0;Z<G.length;Z++){const X=G[Z],Q=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,k+q,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,q),q+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,x,A){const C=M.value,R=y+"_"+x;if(A[R]===void 0)return typeof C=="number"||typeof C=="boolean"?A[R]=C:A[R]=C.clone(),!0;{const L=A[R];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return A[R]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function _(M){const y=M.uniforms;let x=0;const A=16;for(let R=0,L=y.length;R<L;R++){const E=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,P=E.length;b<P;b++){const k=E[b],G=Array.isArray(k.value)?k.value:[k.value];for(let q=0,Z=G.length;q<Z;q++){const X=G[q],Q=v(X),V=x%A,ot=V%Q.boundary,pt=V+ot;x+=ot,pt!==0&&A-pt<Q.storage&&(x+=A-pt),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=Q.storage}}}const C=x%A;return C>0&&(x+=A-C),M.__size=x,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class gg{constructor(t={}){const{canvas:e=sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const _=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=li,this.toneMappingExposure=1;const x=this;let A=!1,C=0,R=0,L=null,E=-1,b=null;const P=new ae,k=new ae;let G=null;const q=new Ht(0);let Z=0,X=e.width,Q=e.height,V=1,ot=null,pt=null;const wt=new ae(0,0,X,Q),Vt=new ae(0,0,X,Q);let le=!1;const $=new tl;let rt=!1,yt=!1;const ct=new oe,Ct=new oe,It=new D,Wt=new ae,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function _e(){return L===null?V:1}let F=n;function tn(w,U){return e.getContext(w,U)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wo}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){const U="webgl2";if(F=tn(U,w),F===null)throw tn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qt,Yt,At,ue,Tt,T,S,B,j,tt,K,St,ht,mt,Zt,it,gt,Rt,Pt,_t,Kt,Bt,ce,I;function lt(){qt=new yp(F),qt.init(),Bt=new ag(F,qt),Yt=new mp(F,qt,t,Bt),At=new ig(F,qt),Yt.reverseDepthBuffer&&f&&At.buffers.depth.setReversed(!0),ue=new wp(F),Tt=new Gm,T=new rg(F,qt,At,Tt,Yt,Bt,ue),S=new _p(x),B=new Mp(x),j=new Lf(F),ce=new dp(F,j),tt=new Sp(F,j,ue,ce),K=new Tp(F,tt,j,ue),Pt=new Ep(F,Yt,T),it=new gp(Tt),St=new Hm(x,S,B,qt,Yt,ce,it),ht=new pg(x,Tt),mt=new Wm,Zt=new Zm(qt),Rt=new fp(x,S,B,At,K,d,l),gt=new eg(x,K,Yt),I=new mg(F,ue,Yt,At),_t=new pp(F,qt,ue),Kt=new bp(F,qt,ue),ue.programs=St.programs,x.capabilities=Yt,x.extensions=qt,x.properties=Tt,x.renderLists=mt,x.shadowMap=gt,x.state=At,x.info=ue}lt();const W=new fg(x,F);this.xr=W,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(X,Q,!1))},this.getSize=function(w){return w.set(X,Q)},this.setSize=function(w,U,z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,Q=U,e.width=Math.floor(w*V),e.height=Math.floor(U*V),z===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(X*V,Q*V).floor()},this.setDrawingBufferSize=function(w,U,z){X=w,Q=U,V=z,e.width=Math.floor(w*z),e.height=Math.floor(U*z),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(wt)},this.setViewport=function(w,U,z,H){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,U,z,H),At.viewport(P.copy(wt).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Vt)},this.setScissor=function(w,U,z,H){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,U,z,H),At.scissor(k.copy(Vt).multiplyScalar(V).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){At.setScissorTest(le=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(w=!0,U=!0,z=!0){let H=0;if(w){let N=!1;if(L!==null){const st=L.texture.format;N=st===Zo||st===$o||st===Ko}if(N){const st=L.texture.type,ft=st===Vn||st===Ii||st===Gs||st===ps||st===qo||st===Yo,vt=Rt.getClearColor(),xt=Rt.getClearAlpha(),Lt=vt.r,Ft=vt.g,Mt=vt.b;ft?(_[0]=Lt,_[1]=Ft,_[2]=Mt,_[3]=xt,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=Lt,v[1]=Ft,v[2]=Mt,v[3]=xt,F.clearBufferiv(F.COLOR,0,v))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT),z&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),mt.dispose(),Zt.dispose(),Tt.dispose(),S.dispose(),B.dispose(),K.dispose(),ce.dispose(),I.dispose(),St.dispose(),W.dispose(),W.removeEventListener("sessionstart",pl),W.removeEventListener("sessionend",ml),mi.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=ue.autoReset,U=gt.enabled,z=gt.autoUpdate,H=gt.needsUpdate,N=gt.type;lt(),ue.autoReset=w,gt.enabled=U,gt.autoUpdate=z,gt.needsUpdate=H,gt.type=N}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nt(w){const U=w.target;U.removeEventListener("dispose",Nt),ge(U)}function ge(w){Ie(w),Tt.remove(w)}function Ie(w){const U=Tt.get(w).programs;U!==void 0&&(U.forEach(function(z){St.releaseProgram(z)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,z,H,N,st){U===null&&(U=pe);const ft=N.isMesh&&N.matrixWorld.determinant()<0,vt=jh(w,U,z,H,N);At.setMaterial(H,ft);let xt=z.index,Lt=1;if(H.wireframe===!0){if(xt=tt.getWireframeAttribute(z),xt===void 0)return;Lt=2}const Ft=z.drawRange,Mt=z.attributes.position;let Jt=Ft.start*Lt,he=(Ft.start+Ft.count)*Lt;st!==null&&(Jt=Math.max(Jt,st.start*Lt),he=Math.min(he,(st.start+st.count)*Lt)),xt!==null?(Jt=Math.max(Jt,0),he=Math.min(he,xt.count)):Mt!=null&&(Jt=Math.max(Jt,0),he=Math.min(he,Mt.count));const fe=he-Jt;if(fe<0||fe===1/0)return;ce.setup(N,H,vt,z,xt);let qe,Qt=_t;if(xt!==null&&(qe=j.get(xt),Qt=Kt,Qt.setIndex(qe)),N.isMesh)H.wireframe===!0?(At.setLineWidth(H.wireframeLinewidth*_e()),Qt.setMode(F.LINES)):Qt.setMode(F.TRIANGLES);else if(N.isLine){let bt=H.linewidth;bt===void 0&&(bt=1),At.setLineWidth(bt*_e()),N.isLineSegments?Qt.setMode(F.LINES):N.isLineLoop?Qt.setMode(F.LINE_LOOP):Qt.setMode(F.LINE_STRIP)}else N.isPoints?Qt.setMode(F.POINTS):N.isSprite&&Qt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const bt=N._multiDrawStarts,An=N._multiDrawCounts,te=N._multiDrawCount,ln=xt?j.get(xt).bytesPerElement:1,Oi=Tt.get(H).currentProgram.getUniforms();for(let Ze=0;Ze<te;Ze++)Oi.setValue(F,"_gl_DrawID",Ze),Qt.render(bt[Ze]/ln,An[Ze])}else if(N.isInstancedMesh)Qt.renderInstances(Jt,fe,N.count);else if(z.isInstancedBufferGeometry){const bt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,An=Math.min(z.instanceCount,bt);Qt.renderInstances(Jt,fe,An)}else Qt.render(Jt,fe)};function ee(w,U,z){w.transparent===!0&&w.side===sn&&w.forceSinglePass===!1?(w.side=We,w.needsUpdate=!0,Qs(w,U,z),w.side=hi,w.needsUpdate=!0,Qs(w,U,z),w.side=sn):Qs(w,U,z)}this.compile=function(w,U,z=null){z===null&&(z=w),p=Zt.get(z),p.init(U),y.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==z&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const H=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const st=N.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){const vt=st[ft];ee(vt,z,N),H.add(vt)}else ee(st,z,N),H.add(st)}),y.pop(),p=null,H},this.compileAsync=function(w,U,z=null){const H=this.compile(w,U,z);return new Promise(N=>{function st(){if(H.forEach(function(ft){Tt.get(ft).currentProgram.isReady()&&H.delete(ft)}),H.size===0){N(w);return}setTimeout(st,10)}qt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let on=null;function Tn(w){on&&on(w)}function pl(){mi.stop()}function ml(){mi.start()}const mi=new hh;mi.setAnimationLoop(Tn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(w){on=w,W.setAnimationLoop(w),w===null?mi.stop():mi.start()},W.addEventListener("sessionstart",pl),W.addEventListener("sessionend",ml),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,U,L),p=Zt.get(w,y.length),p.init(U),y.push(p),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(Ct),yt=this.localClippingEnabled,rt=it.init(this.clippingPlanes,yt),m=mt.get(w,M.length),m.init(),M.push(m),W.enabled===!0&&W.isPresenting===!0){const st=x.xr.getDepthSensingMesh();st!==null&&ua(st,U,-1/0,x.sortObjects)}ua(w,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ot,pt),$t=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,$t&&Rt.addToRenderList(m,w),this.info.render.frame++,rt===!0&&it.beginShadows();const z=p.state.shadowsArray;gt.render(z,w,U),rt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const st=U.cameras;if(N.length>0)for(let ft=0,vt=st.length;ft<vt;ft++){const xt=st[ft];_l(H,N,w,xt)}$t&&Rt.render(w);for(let ft=0,vt=st.length;ft<vt;ft++){const xt=st[ft];gl(m,w,xt,xt.viewport)}}else N.length>0&&_l(H,N,w,U),$t&&Rt.render(w),gl(m,w,U);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(x,w,U),ce.resetDefaultState(),E=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],rt===!0&&it.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ua(w,U,z,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){H&&Wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ct);const ft=K.update(w),vt=w.material;vt.visible&&m.push(w,ft,vt,z,Wt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){const ft=K.update(w),vt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Wt.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Wt.copy(ft.boundingSphere.center)),Wt.applyMatrix4(w.matrixWorld).applyMatrix4(Ct)),Array.isArray(vt)){const xt=ft.groups;for(let Lt=0,Ft=xt.length;Lt<Ft;Lt++){const Mt=xt[Lt],Jt=vt[Mt.materialIndex];Jt&&Jt.visible&&m.push(w,ft,Jt,z,Wt.z,Mt)}}else vt.visible&&m.push(w,ft,vt,z,Wt.z,null)}}const st=w.children;for(let ft=0,vt=st.length;ft<vt;ft++)ua(st[ft],U,z,H)}function gl(w,U,z,H){const N=w.opaque,st=w.transmissive,ft=w.transparent;p.setupLightsView(z),rt===!0&&it.setGlobalState(x.clippingPlanes,z),H&&At.viewport(P.copy(H)),N.length>0&&Js(N,U,z),st.length>0&&Js(st,U,z),ft.length>0&&Js(ft,U,z),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function _l(w,U,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Ui(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?Ys:Vn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const st=p.state.transmissionRenderTarget[H.id],ft=H.viewport||P;st.setSize(ft.z,ft.w);const vt=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(q),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),$t&&Rt.render(z);const xt=x.toneMapping;x.toneMapping=li;const Lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),rt===!0&&it.setGlobalState(x.clippingPlanes,H),Js(w,z,H),T.updateMultisampleRenderTarget(st),T.updateRenderTargetMipmap(st),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Mt=0,Jt=U.length;Mt<Jt;Mt++){const he=U[Mt],fe=he.object,qe=he.geometry,Qt=he.material,bt=he.group;if(Qt.side===sn&&fe.layers.test(H.layers)){const An=Qt.side;Qt.side=We,Qt.needsUpdate=!0,vl(fe,z,H,qe,Qt,bt),Qt.side=An,Qt.needsUpdate=!0,Ft=!0}}Ft===!0&&(T.updateMultisampleRenderTarget(st),T.updateRenderTargetMipmap(st))}x.setRenderTarget(vt),x.setClearColor(q,Z),Lt!==void 0&&(H.viewport=Lt),x.toneMapping=xt}function Js(w,U,z){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,st=w.length;N<st;N++){const ft=w[N],vt=ft.object,xt=ft.geometry,Lt=H===null?ft.material:H,Ft=ft.group;vt.layers.test(z.layers)&&vl(vt,U,z,xt,Lt,Ft)}}function vl(w,U,z,H,N,st){w.onBeforeRender(x,U,z,H,N,st),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(x,U,z,H,w,st),N.transparent===!0&&N.side===sn&&N.forceSinglePass===!1?(N.side=We,N.needsUpdate=!0,x.renderBufferDirect(z,U,H,N,w,st),N.side=hi,N.needsUpdate=!0,x.renderBufferDirect(z,U,H,N,w,st),N.side=sn):x.renderBufferDirect(z,U,H,N,w,st),w.onAfterRender(x,U,z,H,N,st)}function Qs(w,U,z){U.isScene!==!0&&(U=pe);const H=Tt.get(w),N=p.state.lights,st=p.state.shadowsArray,ft=N.state.version,vt=St.getParameters(w,N.state,st,U,z),xt=St.getProgramCacheKey(vt);let Lt=H.programs;H.environment=w.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(w.isMeshStandardMaterial?B:S).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",Nt),Lt=new Map,H.programs=Lt);let Ft=Lt.get(xt);if(Ft!==void 0){if(H.currentProgram===Ft&&H.lightsStateVersion===ft)return Ml(w,vt),Ft}else vt.uniforms=St.getUniforms(w),w.onBeforeCompile(vt,x),Ft=St.acquireProgram(vt,xt),Lt.set(xt,Ft),H.uniforms=vt.uniforms;const Mt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=it.uniform),Ml(w,vt),H.needsLights=Qh(w),H.lightsStateVersion=ft,H.needsLights&&(Mt.ambientLightColor.value=N.state.ambient,Mt.lightProbe.value=N.state.probe,Mt.directionalLights.value=N.state.directional,Mt.directionalLightShadows.value=N.state.directionalShadow,Mt.spotLights.value=N.state.spot,Mt.spotLightShadows.value=N.state.spotShadow,Mt.rectAreaLights.value=N.state.rectArea,Mt.ltc_1.value=N.state.rectAreaLTC1,Mt.ltc_2.value=N.state.rectAreaLTC2,Mt.pointLights.value=N.state.point,Mt.pointLightShadows.value=N.state.pointShadow,Mt.hemisphereLights.value=N.state.hemi,Mt.directionalShadowMap.value=N.state.directionalShadowMap,Mt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Mt.spotShadowMap.value=N.state.spotShadowMap,Mt.spotLightMatrix.value=N.state.spotLightMatrix,Mt.spotLightMap.value=N.state.spotLightMap,Mt.pointShadowMap.value=N.state.pointShadowMap,Mt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ft,H.uniformsList=null,Ft}function xl(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=kr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Ml(w,U){const z=Tt.get(w);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function jh(w,U,z,H,N){U.isScene!==!0&&(U=pe),T.resetTextureUnits();const st=U.fog,ft=H.isMeshStandardMaterial?U.environment:null,vt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:xs,xt=(H.isMeshStandardMaterial?B:S).get(H.envMap||ft),Lt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ft=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Mt=!!z.morphAttributes.position,Jt=!!z.morphAttributes.normal,he=!!z.morphAttributes.color;let fe=li;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(fe=x.toneMapping);const qe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Qt=qe!==void 0?qe.length:0,bt=Tt.get(H),An=p.state.lights;if(rt===!0&&(yt===!0||w!==b)){const en=w===b&&H.id===E;it.setState(H,w,en)}let te=!1;H.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==An.state.version||bt.outputColorSpace!==vt||N.isBatchedMesh&&bt.batching===!1||!N.isBatchedMesh&&bt.batching===!0||N.isBatchedMesh&&bt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&bt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&bt.instancing===!1||!N.isInstancedMesh&&bt.instancing===!0||N.isSkinnedMesh&&bt.skinning===!1||!N.isSkinnedMesh&&bt.skinning===!0||N.isInstancedMesh&&bt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&bt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&bt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&bt.instancingMorph===!1&&N.morphTexture!==null||bt.envMap!==xt||H.fog===!0&&bt.fog!==st||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==it.numPlanes||bt.numIntersection!==it.numIntersection)||bt.vertexAlphas!==Lt||bt.vertexTangents!==Ft||bt.morphTargets!==Mt||bt.morphNormals!==Jt||bt.morphColors!==he||bt.toneMapping!==fe||bt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,bt.__version=H.version);let ln=bt.currentProgram;te===!0&&(ln=Qs(H,U,N));let Oi=!1,Ze=!1,ws=!1;const de=ln.getUniforms(),xn=bt.uniforms;if(At.useProgram(ln.program)&&(Oi=!0,Ze=!0,ws=!0),H.id!==E&&(E=H.id,Ze=!0),Oi||b!==w){At.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),af(ct),of(ct),de.setValue(F,"projectionMatrix",ct)):de.setValue(F,"projectionMatrix",w.projectionMatrix),de.setValue(F,"viewMatrix",w.matrixWorldInverse);const qn=de.map.cameraPosition;qn!==void 0&&qn.setValue(F,It.setFromMatrixPosition(w.matrixWorld)),Yt.logarithmicDepthBuffer&&de.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&de.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Ze=!0,ws=!0)}if(N.isSkinnedMesh){de.setOptional(F,N,"bindMatrix"),de.setOptional(F,N,"bindMatrixInverse");const en=N.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),de.setValue(F,"boneTexture",en.boneTexture,T))}N.isBatchedMesh&&(de.setOptional(F,N,"batchingTexture"),de.setValue(F,"batchingTexture",N._matricesTexture,T),de.setOptional(F,N,"batchingIdTexture"),de.setValue(F,"batchingIdTexture",N._indirectTexture,T),de.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&de.setValue(F,"batchingColorTexture",N._colorsTexture,T));const Es=z.morphAttributes;if((Es.position!==void 0||Es.normal!==void 0||Es.color!==void 0)&&Pt.update(N,z,ln),(Ze||bt.receiveShadow!==N.receiveShadow)&&(bt.receiveShadow=N.receiveShadow,de.setValue(F,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(xn.envMap.value=xt,xn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(xn.envMapIntensity.value=U.environmentIntensity),Ze&&(de.setValue(F,"toneMappingExposure",x.toneMappingExposure),bt.needsLights&&Jh(xn,ws),st&&H.fog===!0&&ht.refreshFogUniforms(xn,st),ht.refreshMaterialUniforms(xn,H,V,Q,p.state.transmissionRenderTarget[w.id]),kr.upload(F,xl(bt),xn,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(kr.upload(F,xl(bt),xn,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&de.setValue(F,"center",N.center),de.setValue(F,"modelViewMatrix",N.modelViewMatrix),de.setValue(F,"normalMatrix",N.normalMatrix),de.setValue(F,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const en=H.uniformsGroups;for(let qn=0,Yn=en.length;qn<Yn;qn++){const yl=en[qn];I.update(yl,ln),I.bind(yl,ln)}}return ln}function Jh(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Qh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,U,z){Tt.get(w.texture).__webglTexture=U,Tt.get(w.depthTexture).__webglTexture=z;const H=Tt.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const z=Tt.get(w);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,z=0){L=w,C=U,R=z;let H=!0,N=null,st=!1,ft=!1;if(w){const xt=Tt.get(w);if(xt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(xt.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(xt.__hasExternalTextures)T.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Mt=w.depthTexture;if(xt.__boundDepthTexture!==Mt){if(Mt!==null&&Tt.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}const Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ft=!0);const Ft=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?N=Ft[U][z]:N=Ft[U],st=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?N=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?N=Ft[z]:N=Ft,P.copy(w.viewport),k.copy(w.scissor),G=w.scissorTest}else P.copy(wt).multiplyScalar(V).floor(),k.copy(Vt).multiplyScalar(V).floor(),G=le;if(At.bindFramebuffer(F.FRAMEBUFFER,N)&&H&&At.drawBuffers(w,N),At.viewport(P),At.scissor(k),At.setScissorTest(G),st){const xt=Tt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,z)}else if(ft){const xt=Tt.get(w.texture),Lt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.__webglTexture,z||0,Lt)}E=-1},this.readRenderTargetPixels=function(w,U,z,H,N,st,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){At.bindFramebuffer(F.FRAMEBUFFER,vt);try{const xt=w.texture,Lt=xt.format,Ft=xt.type;if(!Yt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&z>=0&&z<=w.height-N&&F.readPixels(U,z,H,N,Bt.convert(Lt),Bt.convert(Ft),st)}finally{const xt=L!==null?Tt.get(L).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(w,U,z,H,N,st,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){const xt=w.texture,Lt=xt.format,Ft=xt.type;if(!Yt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-H&&z>=0&&z<=w.height-N){At.bindFramebuffer(F.FRAMEBUFFER,vt);const Mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.bufferData(F.PIXEL_PACK_BUFFER,st.byteLength,F.STREAM_READ),F.readPixels(U,z,H,N,Bt.convert(Lt),Bt.convert(Ft),0);const Jt=L!==null?Tt.get(L).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,Jt);const he=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rf(F,he,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,st),F.deleteBuffer(Mt),F.deleteSync(he),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,z=0){w.isTexture!==!0&&(Bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-z),N=Math.floor(w.image.width*H),st=Math.floor(w.image.height*H),ft=U!==null?U.x:0,vt=U!==null?U.y:0;T.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,ft,vt,N,st),At.unbindTexture()},this.copyTextureToTexture=function(w,U,z=null,H=null,N=0){w.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,z=null);let st,ft,vt,xt,Lt,Ft,Mt,Jt,he;const fe=w.isCompressedTexture?w.mipmaps[N]:w.image;z!==null?(st=z.max.x-z.min.x,ft=z.max.y-z.min.y,vt=z.isBox3?z.max.z-z.min.z:1,xt=z.min.x,Lt=z.min.y,Ft=z.isBox3?z.min.z:0):(st=fe.width,ft=fe.height,vt=fe.depth||1,xt=0,Lt=0,Ft=0),H!==null?(Mt=H.x,Jt=H.y,he=H.z):(Mt=0,Jt=0,he=0);const qe=Bt.convert(U.format),Qt=Bt.convert(U.type);let bt;U.isData3DTexture?(T.setTexture3D(U,0),bt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),bt=F.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),bt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const An=F.getParameter(F.UNPACK_ROW_LENGTH),te=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ln=F.getParameter(F.UNPACK_SKIP_PIXELS),Oi=F.getParameter(F.UNPACK_SKIP_ROWS),Ze=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,xt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Lt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ft);const ws=w.isDataArrayTexture||w.isData3DTexture,de=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const xn=Tt.get(w),Es=Tt.get(U),en=Tt.get(xn.__renderTarget),qn=Tt.get(Es.__renderTarget);At.bindFramebuffer(F.READ_FRAMEBUFFER,en.__webglFramebuffer),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Yn=0;Yn<vt;Yn++)ws&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,N,Ft+Yn),w.isDepthTexture?(de&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,N,he+Yn),F.blitFramebuffer(xt,Lt,st,ft,Mt,Jt,st,ft,F.DEPTH_BUFFER_BIT,F.NEAREST)):de?F.copyTexSubImage3D(bt,N,Mt,Jt,he+Yn,xt,Lt,st,ft):F.copyTexSubImage2D(bt,N,Mt,Jt,he+Yn,xt,Lt,st,ft);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else de?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(bt,N,Mt,Jt,he,st,ft,vt,qe,Qt,fe.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(bt,N,Mt,Jt,he,st,ft,vt,qe,fe.data):F.texSubImage3D(bt,N,Mt,Jt,he,st,ft,vt,qe,Qt,fe):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Mt,Jt,st,ft,qe,Qt,fe.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Mt,Jt,fe.width,fe.height,qe,fe.data):F.texSubImage2D(F.TEXTURE_2D,N,Mt,Jt,st,ft,qe,Qt,fe);F.pixelStorei(F.UNPACK_ROW_LENGTH,An),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ln),F.pixelStorei(F.UNPACK_SKIP_ROWS,Oi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ze),N===0&&U.generateMipmaps&&F.generateMipmap(bt),At.unbindTexture()},this.copyTextureToTexture3D=function(w,U,z=null,H=null,N=0){return w.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,z,H,N)},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),At.unbindTexture()},this.resetState=function(){C=0,R=0,L=null,At.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class nl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new nl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _h extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _g{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uo,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new D;class Vr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gn extends Xn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ji;const Ps=new D,Qi=new D,ts=new D,es=new Dt,Ls=new Dt,vh=new oe,yr=new D,Ds=new D,Sr=new D,xc=new Dt,ka=new Dt,Mc=new Dt;class Bn extends ye{constructor(t=new gn){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _g(e,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new Vr(n,3,0,!1)),Ji.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=Ji,this.material=t,this.center=new Dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),vh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-ts.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;br(yr.set(-.5,-.5,0),ts,a,Qi,s,r),br(Ds.set(.5,-.5,0),ts,a,Qi,s,r),br(Sr.set(.5,.5,0),ts,a,Qi,s,r),xc.set(0,0),ka.set(1,0),Mc.set(1,1);let o=t.ray.intersectTriangle(yr,Ds,Sr,!1,Ps);if(o===null&&(br(Ds.set(-.5,.5,0),ts,a,Qi,s,r),ka.set(0,1),o=t.ray.intersectTriangle(yr,Sr,Ds,!1,Ps),o===null))return;const l=t.ray.origin.distanceTo(Ps);l<t.near||l>t.far||e.push({distance:l,point:Ps.clone(),uv:rn.getInterpolation(Ps,yr,Ds,Sr,xc,ka,Mc,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function br(i,t,e,n,s,r){es.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ls.x=r*es.x-s*es.y,Ls.y=s*es.x+r*es.y):Ls.copy(es),i.copy(t),i.x+=Ls.x,i.y+=Ls.y,i.applyMatrix4(vh)}class xh extends Xn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wr=new D,Xr=new D,yc=new oe,Is=new Qo,wr=new Ss,Ha=new D,Sc=new D;class vg extends ye{constructor(t=new Ae,e=new xh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wr.fromBufferAttribute(e,s-1),Xr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wr.distanceTo(Xr);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,t.ray.intersectsSphere(wr)===!1)return;yc.copy(s).invert(),Is.copy(t.ray).applyMatrix4(yc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let v=d,m=_-1;v<m;v+=c){const p=h.getX(v),M=h.getX(v+1),y=Er(this,t,Is,l,p,M);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(_-1),m=h.getX(d),p=Er(this,t,Is,l,v,m);p&&e.push(p)}}else{const d=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let v=d,m=_-1;v<m;v+=c){const p=Er(this,t,Is,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Er(this,t,Is,l,_-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Er(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Wr.fromBufferAttribute(a,s),Xr.fromBufferAttribute(a,r),e.distanceSqToSegment(Wr,Xr,Ha,Sc)>n)return;Ha.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ha);if(!(l<t.near||l>t.far))return{distance:l,point:Sc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class xg extends Xn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bc=new oe,Fo=new Qo,Tr=new Ss,Ar=new D;class Mg extends ye{constructor(t=new Ae,e=new xg){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=r,t.ray.intersectsSphere(Tr)===!1)return;bc.copy(s).invert(),Fo.copy(t.ray).applyMatrix4(bc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,v=d;_<v;_++){const m=c.getX(_);Ar.fromBufferAttribute(u,m),wc(Ar,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let _=f,v=d;_<v;_++)Ar.fromBufferAttribute(u,_),wc(Ar,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wc(i,t,e,n,s,r,a){const o=Fo.distanceSqToPoint(i);if(o<e){const l=new D;Fo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ia extends Xe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zn extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let _=0;const v=[],m=n/2;let p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(d,2));function M(){const x=new D,A=new D;let C=0;const R=(e-t)/n;for(let L=0;L<=r;L++){const E=[],b=L/r,P=b*(e-t)+t;for(let k=0;k<=s;k++){const G=k/s,q=G*l+o,Z=Math.sin(q),X=Math.cos(q);A.x=P*Z,A.y=-b*n+m,A.z=P*X,u.push(A.x,A.y,A.z),x.set(Z,R,X).normalize(),f.push(x.x,x.y,x.z),d.push(G,1-b),E.push(_++)}v.push(E)}for(let L=0;L<s;L++)for(let E=0;E<r;E++){const b=v[E][L],P=v[E+1][L],k=v[E+1][L+1],G=v[E][L+1];(t>0||E!==0)&&(h.push(b,P,G),C+=3),(e>0||E!==r-1)&&(h.push(P,k,G),C+=3)}c.addGroup(p,C,0),p+=C}function y(x){const A=_,C=new Dt,R=new D;let L=0;const E=x===!0?t:e,b=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),_++;const P=_;for(let k=0;k<=s;k++){const q=k/s*l+o,Z=Math.cos(q),X=Math.sin(q);R.x=E*X,R.y=m*b,R.z=E*Z,u.push(R.x,R.y,R.z),f.push(0,b,0),C.x=Z*.5+.5,C.y=X*.5*b+.5,d.push(C.x,C.y),_++}for(let k=0;k<s;k++){const G=A+k,q=P+k;x===!0?h.push(q,q+1,G):h.push(q+1,q,G),L+=3}c.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ws extends zn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ws(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $s extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new D,x=new D,A=new D;for(let C=0;C<e.length;C+=3)d(e[C+0],y),d(e[C+1],x),d(e[C+2],A),l(y,x,A,M)}function l(M,y,x,A){const C=A+1,R=[];for(let L=0;L<=C;L++){R[L]=[];const E=M.clone().lerp(x,L/C),b=y.clone().lerp(x,L/C),P=C-L;for(let k=0;k<=P;k++)k===0&&L===C?R[L][k]=E:R[L][k]=E.clone().lerp(b,k/P)}for(let L=0;L<C;L++)for(let E=0;E<2*(C-L)-1;E++){const b=Math.floor(E/2);E%2===0?(f(R[L][b+1]),f(R[L+1][b]),f(R[L][b])):(f(R[L][b+1]),f(R[L+1][b+1]),f(R[L+1][b]))}}function c(M){const y=new D;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const M=new D;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;a.push(x,1-A)}_(),u()}function u(){for(let M=0;M<a.length;M+=6){const y=a[M+0],x=a[M+2],A=a[M+4],C=Math.max(y,x,A),R=Math.min(y,x,A);C>.9&&R<.1&&(y<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function _(){const M=new D,y=new D,x=new D,A=new D,C=new Dt,R=new Dt,L=new Dt;for(let E=0,b=0;E<r.length;E+=9,b+=6){M.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),C.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),L.set(a[b+4],a[b+5]),A.copy(M).add(y).add(x).divideScalar(3);const P=m(A);v(C,b+0,M,P),v(R,b+2,y,P),v(L,b+4,x,P)}}function v(M,y,x,A){A<0&&M.x===1&&(a[y]=M.x-1),x.x===0&&x.z===0&&(a[y]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.vertices,t.indices,t.radius,t.details)}}class sa extends $s{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sa(t.radius,t.detail)}}class il extends $s{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new il(t.radius,t.detail)}}class ra extends $s{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ra(t.radius,t.detail)}}class _s extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],_=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const C=A/e;u.x=-t*Math.cos(s+C*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+C*r)*Math.sin(a+y*o),_.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(C+x,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],x=h[p][M],A=h[p+1][M],C=h[p+1][M+1];(p!==0||a>0)&&d.push(y,x,C),(p!==n-1||l<Math.PI)&&d.push(x,A,C)}this.setIndex(d),this.setAttribute("position",new xe(_,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class aa extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let _=0;_<=s;_++){const v=_/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=s;_++){const v=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,p=(s+1)*(d-1)+_,M=(s+1)*d+_;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class yg extends Xn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Re extends Xn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sl extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Mh extends sl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ga=new oe,Ec=new D,Tc=new D;class yh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ec.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ec),Tc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tc),e.updateMatrixWorld(),Ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ac=new oe,Us=new D,Va=new D;class Sg extends yh{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Us.setFromMatrixPosition(t.matrixWorld),n.position.copy(Us),Va.copy(n.position),Va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Va),n.updateMatrixWorld(),s.makeTranslation(-Us.x,-Us.y,-Us.z),Ac.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac)}}class Oo extends sl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bg extends yh{constructor(){super(new uh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qr extends sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new bg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);function Wn(i){let t=i>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function vn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d",{willReadFrequently:!0}),e}function Ni(i,{repeat:t=!0,nearest:e=!0,aniso:n=4}={}){const s=new ia(i);return s.colorSpace=Pe,t&&(s.wrapS=ds,s.wrapT=ds),s.magFilter=e?an:pn,s.minFilter=si,s.generateMipmaps=!0,s.anisotropy=n,s.needsUpdate=!0,s}function Zs(i,t,e,n,s=.5,r=.06,a=7){const o=Wn(a);for(let l=0;l<n;l++){const c=o()*t,h=o()*e,u=1+Math.floor(o()*2),f=o()>s?255:0;i.fillStyle=`rgba(${f},${f-10},${f-10},${r*(.4+o())})`,i.fillRect(c,h,u,u)}}function wg(){const t=vn(256,256),e=t.getContext("2d"),n=Wn(1337);e.fillStyle="#0c070a",e.fillRect(0,0,256,256);const s=8,r=256/s,a=64;for(let l=0;l<s;l++){const c=l%2*(a/2);for(let h=-1;h<5;h++){const u=h*a+c,f=l*r,d=n(),_=34+Math.floor(d*26),v=e.createLinearGradient(u,f,u+a,f+r);if(v.addColorStop(0,`rgb(${_+22},${_-2},${_-1})`),v.addColorStop(.45,`rgb(${_+4},${_-8},${_-6})`),v.addColorStop(1,`rgb(${_-15},${_-18},${_-15})`),e.fillStyle=v,e.fillRect(u+2,f+2,a-4,r-4),e.fillStyle="rgba(255,170,130,0.11)",e.fillRect(u+2,f+2,a-4,2),e.fillRect(u+2,f+2,2,r-4),e.fillStyle="rgba(0,0,0,0.38)",e.fillRect(u+2,f+r-4,a-4,2),e.fillRect(u+a-4,f+2,2,r-4),n()>.55&&(e.fillStyle="rgba(8,4,6,0.8)",e.beginPath(),e.moveTo(u+2,f+2),e.lineTo(u+10+n()*8,f+2),e.lineTo(u+2,f+9+n()*6),e.fill()),n()>.72){e.strokeStyle="rgba(5,2,4,0.75)",e.lineWidth=1.5,e.beginPath();let m=u+12+n()*40,p=f+4;e.moveTo(m,p);for(let M=0;M<4;M++)m+=(n()-.5)*14,p+=5+n()*4,e.lineTo(m,p);e.stroke()}if(n()>.8){const m=e.createRadialGradient(u+a*.5,f+r*.6,2,u+a*.5,f+r*.6,26);m.addColorStop(0,"rgba(150,48,20,0.22)"),m.addColorStop(1,"rgba(150,48,20,0)"),e.fillStyle=m,e.fillRect(u+2,f+2,a-4,r-4)}}}Zs(e,256,256,5200,.45,.09,33);const o=e.createLinearGradient(0,0,0,256);return o.addColorStop(0,"rgba(0,0,0,0.0)"),o.addColorStop(1,"rgba(0,0,0,0.25)"),e.fillStyle=o,e.fillRect(0,0,256,256),Ni(t)}function Eg(){const t=vn(256,256),e=t.getContext("2d"),n=Wn(4242);e.fillStyle="#15171d",e.fillRect(0,0,256,256);for(let r=0;r<2;r++)for(let a=0;a<2;a++){const o=a*128,l=r*128,c=e.createLinearGradient(o,l,o+128,l+128);c.addColorStop(0,"#333846"),c.addColorStop(.35,"#242833"),c.addColorStop(.75,"#1b1e27"),c.addColorStop(1,"#11131a"),e.fillStyle=c,e.fillRect(o+3,l+3,122,122);for(let u=0;u<46;u++){const f=l+6+n()*116;e.strokeStyle=n()>.5?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.12)",e.lineWidth=1,e.beginPath(),e.moveTo(o+5+n()*20,f),e.lineTo(o+100+n()*24,f+(n()-.5)*2),e.stroke()}e.strokeStyle="rgba(170,180,205,0.22)",e.lineWidth=2,e.strokeRect(o+4,l+4,120,120),e.strokeStyle="rgba(0,0,0,0.75)",e.lineWidth=4,e.strokeRect(o+1,l+1,126,126);for(let u=0;u<4;u++){const f=l+28+u*9;e.fillStyle="rgba(0,0,0,0.8)",e.fillRect(o+78,f,34,4),u===1&&n()>.3&&(e.fillStyle="rgba(255,112,38,0.55)",e.fillRect(o+80,f+1,30,1.5)),e.fillStyle="rgba(160,170,195,0.2)",e.fillRect(o+78,f+4,34,1)}const h=[[12,12],[116,12],[12,116],[116,116],[64,10],[64,118]];for(const[u,f]of h){const d=o+u,_=l+f;e.fillStyle="#0a0b0f",e.beginPath(),e.arc(d,_,4.2,0,7),e.fill(),e.fillStyle="#5b6172",e.beginPath(),e.arc(d-.7,_-.8,2.6,0,7),e.fill(),e.fillStyle="rgba(255,190,150,0.55)",e.beginPath(),e.arc(d-1.2,_-1.3,1,0,7),e.fill()}if(n()>.35){const u=o+14+n()*96,f=e.createLinearGradient(u,l+16,u+2,l+16+40+n()*50);f.addColorStop(0,"rgba(150,62,24,0.42)"),f.addColorStop(1,"rgba(150,62,24,0)"),e.fillStyle=f,e.fillRect(u-4,l+14,8+n()*5,90)}e.fillStyle="rgba(224,142,28,0.7)",e.beginPath(),e.moveTo(o+10,l+104),e.lineTo(o+24,l+104),e.lineTo(o+10,l+118),e.fill()}Zs(e,256,256,3800,.4,.08,91);const s=e.createLinearGradient(0,0,0,256);return s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.38)"),e.fillStyle=s,e.fillRect(0,0,256,256),Ni(t)}function Tg(){const t=vn(256,256),e=t.getContext("2d");e.fillStyle="#0d090c",e.fillRect(0,0,256,256);for(let s=0;s<4;s++){const r=s*64,a=e.createLinearGradient(0,r,0,r+64);a.addColorStop(0,"#34282c"),a.addColorStop(.5,"#261c20"),a.addColorStop(1,"#1a1216"),e.fillStyle=a,e.fillRect(2,r+2,252,60),e.fillStyle="rgba(0,0,0,0.55)",e.fillRect(0,r+60,256,4),e.fillStyle="rgba(255,170,130,0.08)",e.fillRect(0,r+2,256,2)}for(let s=0;s<8;s++){const r=10+s*31;e.fillStyle="rgba(0,0,0,0.26)",e.fillRect(r,4,7,248),e.fillStyle="rgba(255,180,140,0.06)",e.fillRect(r+7,4,2,248)}const n=s=>{e.save(),e.shadowColor="#ff5a1c",e.shadowBlur=14,e.strokeStyle="#ff7a2b",e.lineWidth=4,e.lineCap="round",e.beginPath(),e.moveTo(118,s-22),e.lineTo(138,s-22),e.lineTo(128,s+4),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(128,s+4),e.lineTo(128,s+24),e.stroke(),e.beginPath(),e.moveTo(112,s+12),e.lineTo(144,s+12),e.stroke(),e.beginPath(),e.arc(128,s-30,5,0,7),e.stroke(),e.restore(),e.save(),e.strokeStyle="#ffd08a",e.lineWidth=1.5,e.beginPath(),e.moveTo(118,s-22),e.lineTo(138,s-22),e.lineTo(128,s+4),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(128,s+4),e.lineTo(128,s+24),e.stroke(),e.restore()};return n(70),n(188),Zs(e,256,256,4200,.42,.08,17),Ni(t)}function Ag(){const t=vn(512,512),e=t.getContext("2d"),n=Wn(8080);e.fillStyle="#09070a",e.fillRect(0,0,512,512);const s=128;for(let r=0;r<4;r++)for(let a=0;a<4;a++){const o=a*s,l=r*s,c=n(),h=e.createLinearGradient(o,l,o+s,l+s),u=29+Math.floor(c*17);h.addColorStop(0,`rgb(${u+18},${u+2},${u+6})`),h.addColorStop(.5,`rgb(${u+3},${u-7},${u-3})`),h.addColorStop(1,`rgb(${u-10},${u-15},${u-10})`),e.fillStyle=h;const f=4+n()*3;if(e.beginPath(),e.moveTo(o+f+n()*6,l+f),e.lineTo(o+s-f-n()*6,l+f+n()*3),e.lineTo(o+s-f,l+s-f-n()*5),e.lineTo(o+f+n()*4,l+s-f),e.closePath(),e.fill(),e.strokeStyle="rgba(255,170,135,0.10)",e.lineWidth=2,e.stroke(),n()>.35){e.strokeStyle="rgba(4,2,3,0.8)",e.lineWidth=1.5+n()*1.5,e.beginPath();let d=o+20+n()*80,_=l+10+n()*20;e.moveTo(d,_);for(let v=0;v<5;v++)d+=(n()-.5)*34,_+=12+n()*12,e.lineTo(d,_);e.stroke()}if(n()>.55){const d=o+32+n()*64,_=l+32+n()*64;e.fillStyle="rgba(0,0,0,0.5)",e.beginPath(),e.arc(d,_,4,0,7),e.fill(),e.fillStyle="rgba(120,95,95,0.45)",e.beginPath(),e.arc(d-1,_-1,2.2,0,7),e.fill()}}for(let r=0;r<10;r++){const a=n()*512,o=n()*512,l=16+n()*42,c=e.createRadialGradient(a,o,1,a,o,l);n()>.45?(c.addColorStop(0,"rgba(92,14,12,0.42)"),c.addColorStop(1,"rgba(92,14,12,0)")):(c.addColorStop(0,"rgba(140,48,16,0.22)"),c.addColorStop(1,"rgba(140,48,16,0)")),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}return Zs(e,512,512,13e3,.44,.07,55),Ni(t)}function Rg(){const t=vn(256,256),e=t.getContext("2d"),n=Wn(606);e.fillStyle="#14161c",e.fillRect(0,0,256,256);const s=e.createLinearGradient(0,0,0,256);s.addColorStop(0,"#30343f"),s.addColorStop(.5,"#20232c"),s.addColorStop(1,"#12141a"),e.fillStyle=s,e.fillRect(16,16,224,224),e.strokeStyle="#4a4f5c",e.lineWidth=18,e.strokeRect(9,9,238,238),e.strokeStyle="rgba(0,0,0,0.6)",e.lineWidth=4,e.strokeRect(18,18,220,220),e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=2,e.strokeRect(2,2,252,252);const r=[];for(let a=0;a<6;a++)r.push([12+a*46,10],[12+a*46,245]);for(let a=1;a<5;a++)r.push([10,12+a*47],[245,12+a*47]);for(const[a,o]of r)e.fillStyle="#0a0b0f",e.beginPath(),e.arc(a,o,4.5,0,7),e.fill(),e.fillStyle="#737a8c",e.beginPath(),e.arc(a-.8,o-.9,2.4,0,7),e.fill();e.save(),e.beginPath(),e.rect(24,92,208,62),e.clip(),e.fillStyle="#d99a1d",e.fillRect(24,92,208,62),e.fillStyle="#121216";for(let a=-80;a<336;a+=44)e.beginPath(),e.moveTo(a,154),e.lineTo(a+46,92),e.lineTo(a+68,92),e.lineTo(a+22,154),e.closePath(),e.fill();for(let a=0;a<180;a++)e.fillStyle=`rgba(20,18,20,${.15+n()*.35})`,e.fillRect(24+n()*208,92+n()*62,2+n()*8,1+n()*3);e.restore(),e.strokeStyle="rgba(0,0,0,0.75)",e.lineWidth=4,e.strokeRect(24,92,208,62),e.save(),e.font='900 26px "Arial Black", Impact, sans-serif',e.textAlign="center",e.fillStyle="rgba(210,205,190,0.7)",e.fillText("HELL-09",256/2,70),e.font="700 15px monospace",e.fillStyle="rgba(210,205,190,0.5)",e.fillText("ОПАСНЫЙ ГРУЗ",256/2,190),e.restore();for(let a=0;a<44;a++){const o=24+n()*208,l=24+n()*208;e.strokeStyle=n()>.5?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.25)",e.lineWidth=1,e.beginPath(),e.moveTo(o,l),e.lineTo(o+(n()-.5)*26,l+(n()-.5)*26),e.stroke()}return Zs(e,256,256,2600,.45,.08,606),Ni(t)}function Cg(){const n=vn(2048,1024),s=n.getContext("2d"),r=Wn(66613),a=s.createLinearGradient(0,0,0,1024);a.addColorStop(0,"#030203"),a.addColorStop(.2,"#0a0307"),a.addColorStop(.36,"#210608"),a.addColorStop(.45,"#5d100c"),a.addColorStop(.495,"#c03414"),a.addColorStop(.508,"#ff7c2b"),a.addColorStop(.53,"#50100b"),a.addColorStop(.64,"#160506"),a.addColorStop(1,"#040203"),s.fillStyle=a,s.fillRect(0,0,2048,1024);for(let m=0;m<420;m++){const p=r()*330,M=r()*2048,y=(1-p/330)*(.25+r()*.55);s.fillStyle=`rgba(255,${190+Math.floor(r()*40)},${150+Math.floor(r()*60)},${y})`;const x=r()>.9?2:1;s.fillRect(M,p,x,x)}s.save(),s.filter="blur(16px)";for(let m=0;m<95;m++){const p=r()*2048,M=280+r()*250,y=100+r()*360,x=12+r()*44,A=r()>.72;s.fillStyle=A?`rgba(255,${86+Math.floor(r()*50)},34,${.05+r()*.12})`:`rgba(${16+Math.floor(r()*26)},4,8,${.25+r()*.35})`,s.beginPath(),s.ellipse(p,M,y,x,(r()-.5)*.16,0,Math.PI*2),s.fill(),p<300&&(s.beginPath(),s.ellipse(p+2048,M,y,x,0,0,Math.PI*2),s.fill()),p>1748&&(s.beginPath(),s.ellipse(p-2048,M,y,x,0,0,Math.PI*2),s.fill())}s.restore();const o=1380,l=245,c=112,h=s.createRadialGradient(o,l,c*.9,o,l,c*4.6);h.addColorStop(0,"rgba(255,196,110,0.95)"),h.addColorStop(.12,"rgba(255,96,32,0.72)"),h.addColorStop(.38,"rgba(190,32,10,0.32)"),h.addColorStop(1,"rgba(80,8,4,0)"),s.fillStyle=h,s.fillRect(o-560,l-560,1120,1120),s.save(),s.translate(o,l);for(let m=0;m<90;m++){const p=m/90*Math.PI*2+r()*.05,M=c*(1.16+r()*.62);s.strokeStyle=`rgba(255,${120+Math.floor(r()*70)},40,${.08+r()*.22})`,s.lineWidth=1+r()*3,s.beginPath(),s.moveTo(Math.cos(p)*c*1.08,Math.sin(p)*c*1.08),s.lineTo(Math.cos(p)*M,Math.sin(p)*M),s.stroke()}s.restore(),s.save(),s.shadowColor="#ff8c36",s.shadowBlur=38,s.strokeStyle="#ffd18a",s.lineWidth=8,s.beginPath(),s.arc(o,l,c,0,Math.PI*2),s.stroke(),s.strokeStyle="rgba(255,120,36,0.9)",s.lineWidth=20,s.beginPath(),s.arc(o,l,c+10,0,Math.PI*2),s.stroke(),s.restore(),s.fillStyle="#040203",s.beginPath(),s.arc(o,l,c-3,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(120,20,8,0.55)",s.lineWidth=3,s.beginPath(),s.arc(o,l,c-7,0,Math.PI*2),s.stroke();const u=(m,p,M,y,x)=>{const A=Wn(y);s.fillStyle=M,s.beginPath(),s.moveTo(0,550);let C=m;for(let R=-x;R<=2048+x;R+=x)C=m-A()*p,s.lineTo(R,C);s.lineTo(2048+x,550),s.closePath(),s.fill()};u(494,78,"#180607",411,34),u(508,46,"#0c0305",712,22);const f=(m,p,M,y)=>{s.fillStyle=y,s.fillRect(m-M/2,520-p*.56,M,p*.62),s.beginPath(),s.moveTo(m-M*.62,520-p*.55),s.lineTo(m,520-p),s.lineTo(m+M*.62,520-p*.55),s.closePath(),s.fill(),s.fillRect(m-M*.9,520-p*.44,M*.25,p*.5),s.fillRect(m+M*.65,520-p*.44,M*.25,p*.5)};for(const[m,p,M]of[[250,190,26],[292,110,18],[520,150,22],[1160,170,24],[1700,210,30],[1746,130,18],[930,120,20]])f(m,p,M,"#090305");const d=s.createLinearGradient(0,430,0,570);d.addColorStop(0,"rgba(255,80,24,0)"),d.addColorStop(.58,"rgba(255,98,30,0.32)"),d.addColorStop(.7,"rgba(255,150,60,0.6)"),d.addColorStop(1,"rgba(40,8,6,0)"),s.fillStyle=d,s.fillRect(0,430,2048,140);const _=s.createLinearGradient(0,0,0,260);_.addColorStop(0,"rgba(0,0,0,0.55)"),_.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=_,s.fillRect(0,0,2048,260);const v=Ni(n,{nearest:!1,aniso:4});return v.wrapT=ii,v.wrapS=ds,v}function Pg(){const t=vn(1024,1024),e=t.getContext("2d"),n=Wn(777),s=1024/2,r=1024/2,a=(u,f,d,_)=>{e.save(),e.shadowColor=f,e.shadowBlur=_,e.strokeStyle=f,e.lineWidth=d,e.lineCap="round",e.lineJoin="round",u(),e.stroke(),e.restore()},o=e.createRadialGradient(s,r,80,s,r,505);o.addColorStop(0,"rgba(255,78,22,0.20)"),o.addColorStop(.55,"rgba(190,30,12,0.11)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(0,0,1024,1024),a(()=>{e.beginPath(),e.arc(s,r,486,0,7)},"#ff5d22",5,22),a(()=>{e.beginPath(),e.arc(s,r,452,0,7)},"#ff8a3c",2.5,12);for(let u=0;u<72;u++){const f=u/72*Math.PI*2,d=u%3===0,_=d?396:418,v=446;a(()=>{e.beginPath(),e.moveTo(s+Math.cos(f)*_,r+Math.sin(f)*_),e.lineTo(s+Math.cos(f)*v,r+Math.sin(f)*v)},"#ff7430",d?4:2,d?10:4)}for(let u=0;u<34;u++){const f=u/34*Math.PI*2+.03,d=424,_=s+Math.cos(f)*d,v=r+Math.sin(f)*d;e.save(),e.translate(_,v),e.rotate(f+Math.PI/2),e.shadowColor="#ff6a26",e.shadowBlur=9,e.strokeStyle="#ffa14f",e.lineWidth=2.6,e.lineCap="round",e.beginPath();const m=2+Math.floor(n()*3);for(let p=0;p<m;p++){const M=(n()-.5)*18,y=-12+n()*24;e.moveTo(M,y),e.lineTo((n()-.5)*18,-12+n()*24)}e.stroke(),n()>.6&&(e.beginPath(),e.arc(0,0,5,0,7),e.stroke()),e.restore()}a(()=>{e.beginPath(),e.arc(s,r,376,0,7)},"#ff5a20",7,24),a(()=>{e.beginPath(),e.arc(s,r,350,.2,2.2),e.arc(s,r,350,2.5,4.6),e.arc(s,r,350,5,7)},"#ff9a4a",3,10),a(()=>{e.beginPath(),e.arc(s,r,132,0,7)},"#ff7c32",5,18);const l=350,c=[];for(let u=0;u<5;u++){const f=-Math.PI/2+u*2*Math.PI/5;c.push([s+Math.cos(f)*l,r+Math.sin(f)*l])}a(()=>{e.beginPath(),e.moveTo(c[0][0],c[0][1]);for(let u=1;u<=5;u++)e.lineTo(c[u*2%5][0],c[u*2%5][1])},"#ff4b18",9,28),a(()=>{e.beginPath(),e.moveTo(c[0][0],c[0][1]);for(let u=1;u<=5;u++)e.lineTo(c[u*2%5][0],c[u*2%5][1])},"#ffd493",2.2,5);const h=170;a(()=>{e.beginPath();for(let u=0;u<5;u++){const f=Math.PI/2+u*2*Math.PI/5,d=s+Math.cos(f)*h,_=r+Math.sin(f)*h;u===0?e.moveTo(d,_):e.lineTo(d,_)}e.closePath()},"#ff6c2a",4,14);for(const[u,f]of c){e.save(),e.translate(u,f),e.shadowColor="#ff722c",e.shadowBlur=16,e.strokeStyle="#ffbd75",e.lineWidth=5,e.beginPath(),e.arc(0,0,25,0,7),e.stroke(),e.beginPath(),e.arc(0,0,9,0,7),e.stroke();for(let d=0;d<3;d++){const _=-Math.PI/2+d*2*Math.PI/3;e.beginPath(),e.moveTo(Math.cos(_)*25,Math.sin(_)*25),e.lineTo(Math.cos(_)*42,Math.sin(_)*42),e.stroke()}e.restore()}e.save(),e.translate(s,r),e.shadowColor="#ff6a20",e.shadowBlur=22,e.strokeStyle="#ffd393",e.lineWidth=4,e.beginPath(),e.moveTo(-74,0),e.quadraticCurveTo(0,-56,74,0),e.quadraticCurveTo(0,56,-74,0),e.stroke(),e.fillStyle="#ff7a2b",e.beginPath(),e.arc(0,0,17,0,7),e.fill(),e.fillStyle="#170504",e.beginPath(),e.ellipse(0,0,5,15,0,0,7),e.fill(),e.restore();for(let u=0;u<54;u++){const f=n()*Math.PI*2;let d=486,_=s+Math.cos(f)*d,v=r+Math.sin(f)*d;e.strokeStyle=`rgba(255,${70+Math.floor(n()*60)},24,${.12+n()*.25})`,e.lineWidth=1+n()*2,e.beginPath(),e.moveTo(_,v);for(let m=0;m<3;m++)d+=6+n()*14,_=s+Math.cos(f+(n()-.5)*.12)*d,v=r+Math.sin(f+(n()-.5)*.12)*d,e.lineTo(_,v);e.stroke()}return Ni(t,{repeat:!1,nearest:!1,aniso:4})}function Lg(i=128){const t=vn(i,i),e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,0.85)"),n.addColorStop(.42,"rgba(255,255,255,0.34)"),n.addColorStop(.72,"rgba(255,255,255,0.08)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,i,i);const s=new ia(t);return s.colorSpace=Pe,s}function Dg(){const t=vn(256,256),e=t.getContext("2d"),n=256/2;e.shadowColor="#ff5a1a",e.shadowBlur=12,e.strokeStyle="#ffd09a",e.lineWidth=5,e.beginPath(),e.arc(n,n,112,0,7),e.stroke(),e.lineWidth=2.5,e.strokeStyle="#ff8a3a",e.beginPath(),e.arc(n,n,90,0,7),e.stroke();for(let r=0;r<12;r++){const a=r/12*Math.PI*2;e.beginPath(),e.moveTo(n+Math.cos(a)*90,n+Math.sin(a)*90),e.lineTo(n+Math.cos(a+.22)*112,n+Math.sin(a+.22)*112),e.stroke()}e.lineWidth=3;for(let r=0;r<6;r++){const a=r/6*Math.PI*2;e.beginPath(),e.moveTo(n+Math.cos(a)*36,n+Math.sin(a)*36),e.lineTo(n+Math.cos(a+2.1)*62,n+Math.sin(a+2.1)*62),e.lineTo(n+Math.cos(a+4.2)*36,n+Math.sin(a+4.2)*36),e.stroke()}const s=new ia(t);return s.colorSpace=Pe,s}function Ig(){const t=vn(128,128),e=t.getContext("2d"),n=Wn(31337);for(let r=0;r<28;r++){const a=64+(n()-.5)*52,o=128/2+(n()-.5)*52,l=14+n()*28,c=e.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(255,255,255,0.16)"),c.addColorStop(.6,"rgba(255,255,255,0.07)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}const s=new ia(t);return s.colorSpace=Pe,s}function Ug(i="#ff5b22"){const e=vn(128,128),n=e.getContext("2d");n.strokeStyle=i,n.lineWidth=6,n.shadowColor=i,n.shadowBlur=10,n.beginPath(),n.arc(64,64,46,0,Math.PI*2),n.stroke(),n.beginPath();for(let s=0;s<5;s++){const r=-Math.PI/2+s*4*Math.PI/5,a=64+Math.cos(r)*42,o=64+Math.sin(r)*42;s===0?n.moveTo(a,o):n.lineTo(a,o)}return n.closePath(),n.stroke(),e.toDataURL()}function Ng(){return{stone:wg(),metal:Eg(),pillar:Tg(),floor:Ag(),crate:Rg(),sky:Cg(),sigil:Pg(),glow:Lg(),spawnRing:Dg(),smoke:Ig()}}const Fg=140,ns=60/Fg/4,Og=82.4069,Ns=i=>Og*Math.pow(2,(i-40)/12),Bg=[[40,40,-1,40,-1,40,43,-1,40,40,-1,40,45,-1,46,45],[40,40,-1,40,-1,40,43,-1,40,40,48,-1,47,-1,46,45],[40,40,-1,40,-1,40,43,-1,40,40,43,-1,45,-1,47,48],[40,40,-1,40,-1,40,43,-1,46,46,-1,46,47,47,48,51]],zg=[[64,-1,-1,67,-1,-1,66,-1,64,-1,-1,62,-1,60,-1,62],[64,-1,-1,67,-1,69,67,-1,64,-1,67,-1,71,-1,69,67],[64,-1,67,-1,71,-1,67,64,66,-1,69,-1,72,-1,71,69],[76,-1,72,-1,71,-1,67,-1,69,-1,67,-1,64,-1,62,-1]];class kg{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.mode="silent",this.paused=!1,this.step=0,this.nextTime=0,this.timer=null,this.padNodes=null,this.musicLevel=0,this.sfxLevel=.85,this.masterLevel=.82,this.volume=.82,this.musicVolume=.58,this.lastStepAt=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.muted?0:this.masterLevel*this.volume;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=6,n.attack.value=.004,n.release.value=.18,this.master.connect(n),n.connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=this.sfxLevel,this.sfx.connect(this.master),this.music=e.createGain(),this.music.gain.value=1e-4,this.music.connect(this.master);const s=e.sampleRate*2,r=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0);for(let l=0;l<s;l++)a[l]=Math.random()*2-1;this.noiseBuf=r;const o=1024;this.curve=new Float32Array(o);for(let l=0;l<o;l++){const c=l*2/o-1;this.curve[l]=45*c*20*Math.PI/180/(Math.PI+42*Math.abs(c))}this.ready=!0,this.nextTime=e.currentTime+.08,this.timer=setInterval(()=>this.scheduler(),28),this.startPad(),e.state==="suspended"&&e.resume().catch(()=>{})}catch{this.ready=!1}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.master.gain.setTargetAtTime(this.muted?0:this.masterLevel*this.volume,this.ctx.currentTime,.03)}setMusicVolume(t){this.musicVolume=Math.max(0,Math.min(1,t))}toggleMute(){return this.muted=!this.muted,this.master&&this.master.gain.setTargetAtTime(this.muted?0:this.masterLevel*this.volume,this.ctx.currentTime,.03),this.muted}setMode(t){this.mode=t,this.updateMusicGain()}setPaused(t){this.paused=t,this.updateMusicGain()}updateMusicGain(){if(!this.ready)return;const t=this.ctx.currentTime;let e=1e-4;this.paused||(this.mode==="menu"?e=this.musicVolume*.42:this.mode==="combat"?e=this.musicVolume*.7:this.mode==="boss"&&(e=this.musicVolume*.85)),this.music.gain.setTargetAtTime(e,t,.35)}startPad(){const t=this.ctx,e=t.createGain();e.gain.value=.075;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=240,n.Q.value=2;const s=[];for(const[o,l,c]of[[41.2,"sawtooth",.5],[61.74,"triangle",.45],[123.47,"sine",.16]]){const h=t.createOscillator();h.type=l,h.frequency.value=o;const u=t.createGain();u.gain.value=c,h.connect(u),u.connect(n),h.start(),s.push(h)}const r=t.createOscillator();r.frequency.value=.07;const a=t.createGain();a.gain.value=85,r.connect(a),a.connect(n.frequency),r.start(),n.connect(e),e.connect(this.music),this.pad={g:e,lp:n,oscs:s,lfo:r}}noise(t,e={}){if(!this.ready)return;const n=this.ctx,s=n.currentTime+(e.at||0),r=n.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0,r.playbackRate.value=e.rate||1;const a=n.createBiquadFilter();a.type=e.type||"lowpass",a.frequency.setValueAtTime(e.freq||1e3,s),e.to&&a.frequency.exponentialRampToValueAtTime(Math.max(20,e.to),s+t),a.Q.value=e.q??.8;const o=n.createGain(),l=e.vol??.3,c=e.attack??.003;if(o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,l),s+c),o.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(a),a.connect(o),o.connect(e.dest||this.sfx),r.start(s,Math.random()*1.5),r.stop(s+t+.05),e.shaper){const h=n.createWaveShaper();h.curve=this.curve,o.disconnect(),o.connect(h),h.connect(e.dest||this.sfx)}}tone(t,e,n={}){if(!this.ready)return;const s=this.ctx,r=s.currentTime+(n.at||0),a=s.createOscillator();a.type=n.type||"sine",a.frequency.setValueAtTime(Math.max(10,t),r),n.to&&a.frequency.exponentialRampToValueAtTime(Math.max(10,n.to),r+(n.glide??e)),n.detune&&(a.detune.value=n.detune);let o=a;if(n.filter){const u=s.createBiquadFilter();u.type=n.filter,u.frequency.setValueAtTime(n.fc||800,r),n.fcTo&&u.frequency.exponentialRampToValueAtTime(Math.max(20,n.fcTo),r+e),u.Q.value=n.q??1,a.connect(u),o=u}const l=s.createGain(),c=n.vol??.25,h=n.attack??.005;if(l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,c),r+h),n.sustain&&l.gain.setValueAtTime(Math.max(2e-4,c*n.sustain),r+Math.max(h,e*.5)),l.gain.exponentialRampToValueAtTime(1e-4,r+e),n.shaper){const u=s.createWaveShaper();u.curve=this.curve,o.connect(u),u.connect(l)}else o.connect(l);l.connect(n.dest||this.sfx),a.start(r),a.stop(r+e+.05)}scheduleStep(t,e){const n=this.ctx,s=Math.floor(t/16),r=t%16,a=Math.max(0,e-n.currentTime),o=this.mode,l=o==="boss",c=o==="combat"||o==="boss";if(this.pad){const d=this.paused?.025:o==="menu"?.08:l?.11:.075;this.pad.g.gain.setTargetAtTime(d,n.currentTime,.25)}if(o==="silent"||o==="menu"&&r%8!==0)return;const u=Bg[s%4][r];if(u>=0&&(c||r===0)){const d=Ns(u),_=ns*(r===0?2.6:1.85);this.tone(d,_,{type:"sawtooth",vol:c?.23:.1,at:a,shaper:!0,filter:"lowpass",fc:l?520:380,q:3,attack:.012,sustain:.55}),this.tone(d*2,_*.8,{type:"square",vol:c?.045:.02,at:a,filter:"lowpass",fc:700,q:2,attack:.01})}if((l?[0,2,3,6,8,10,11,14]:[0,3,6,8,11,14]).includes(r)&&c&&(this.tone(150,.16,{type:"sine",to:42,vol:.48,at:a,attack:.002}),this.noise(.025,{type:"highpass",freq:1800,vol:.12,at:a})),(r===4||r===12)&&c&&(this.noise(.16,{type:"bandpass",freq:1800,q:.7,vol:.3,at:a}),this.tone(190,.1,{type:"triangle",to:120,vol:.2,at:a})),l&&r===7&&s%2===1&&this.noise(.1,{type:"bandpass",freq:2400,q:.9,vol:.2,at:a}),c&&r%2===0&&this.noise(r%4===2?.09:.035,{type:"highpass",freq:6800,vol:r===14?.13:.065,at:a}),l&&r%2===1&&this.tone(Ns(u>=0?u:40)*.5,ns*.9,{type:"sawtooth",vol:.1,at:a,shaper:!0,filter:"lowpass",fc:420,q:2}),c&&(r===0||r===6)&&s%2===1){const d=r===0?52:47;for(const _ of[0,7,12])this.tone(Ns(d+_),ns*2.2,{type:"sawtooth",vol:.055,at:a,filter:"lowpass",fc:1500,fcTo:500,q:2,sustain:.4})}if(l){const d=zg[s%4][r];d>=0&&(this.tone(Ns(d),ns*1.5,{type:"square",vol:.06,at:a,filter:"bandpass",fc:1300,q:2.2}),this.tone(Ns(d)*1.005,ns*1.5,{type:"sawtooth",vol:.045,at:a,filter:"lowpass",fc:2100,q:1}))}c&&r>=12&&s%4===3&&this.tone(105-(r-12)*7,.16,{type:"sine",to:48,vol:.25,at:a})}scheduler(){if(!(!this.ready||this.ctx.state!=="running"))for(;this.nextTime<this.ctx.currentTime+.14;)this.scheduleStep(this.step,this.nextTime),this.step++,this.nextTime+=ns}shotgun(){this.noise(.34,{type:"lowpass",freq:2600,to:180,q:.7,vol:.95}),this.noise(.09,{type:"highpass",freq:2400,vol:.45}),this.tone(130,.3,{type:"sine",to:36,vol:.9,shaper:!0}),this.tone(62,.42,{type:"triangle",to:30,vol:.55,delay:.01})}pump(){this.noise(.055,{type:"bandpass",freq:1500,q:3,vol:.34}),this.noise(.06,{type:"bandpass",freq:1100,q:3,vol:.36,at:.2}),this.tone(340,.04,{type:"square",vol:.06,to:180})}plasma(){this.tone(1250,.11,{type:"square",to:190,vol:.16,filter:"lowpass",fc:3200,fcTo:500,q:3}),this.tone(2400,.07,{type:"sawtooth",to:520,vol:.075,filter:"bandpass",fc:2200,q:3}),this.noise(.07,{type:"bandpass",freq:3300,q:1.4,vol:.12})}plasmaHit(){this.noise(.16,{type:"bandpass",freq:2600,to:700,q:1.4,vol:.32}),this.tone(620,.12,{type:"sawtooth",to:90,vol:.2,filter:"lowpass",fc:2200})}hit(){this.tone(980,.035,{type:"square",to:640,vol:.12}),this.noise(.035,{type:"bandpass",freq:1900,q:1.2,vol:.16})}killConfirm(){this.tone(520,.06,{type:"square",vol:.14}),this.tone(810,.1,{type:"square",vol:.15,at:.055}),this.noise(.12,{type:"bandpass",freq:1500,q:.8,vol:.2})}dryFire(){this.noise(.035,{type:"highpass",freq:2800,vol:.25}),this.tone(240,.03,{type:"square",to:130,vol:.1})}weaponSwitch(){this.noise(.06,{type:"bandpass",freq:1700,q:2,vol:.24}),this.noise(.08,{type:"bandpass",freq:1e3,q:2,vol:.22,at:.12})}reload(){this.noise(.06,{type:"bandpass",freq:1300,q:3,vol:.3}),this.tone(300,.05,{type:"square",to:170,vol:.07,at:.02}),this.noise(.31,{type:"bandpass",freq:700,to:1400,q:1.4,vol:.13,at:.35}),this.noise(.06,{type:"bandpass",freq:1600,q:3,vol:.33,at:.85}),this.tone(420,.05,{type:"square",to:210,vol:.08,at:.86})}reloadDone(){this.noise(.05,{type:"bandpass",freq:2e3,q:3,vol:.28}),this.tone(660,.08,{type:"square",to:990,vol:.08})}hurt(){this.tone(190,.25,{type:"sawtooth",to:65,vol:.34,filter:"lowpass",fc:900,q:3}),this.noise(.24,{type:"lowpass",freq:700,to:160,vol:.36})}heartbeat(){this.tone(64,.13,{type:"sine",to:38,vol:.34}),this.tone(56,.16,{type:"sine",to:34,vol:.26,at:.2})}playerDeath(){this.tone(220,1.5,{type:"sawtooth",to:32,vol:.45,filter:"lowpass",fc:900,fcTo:100,q:2}),this.noise(1.2,{type:"lowpass",freq:900,to:80,vol:.45}),this.tone(80,.8,{type:"sine",to:25,vol:.6,at:.05})}enemyCast(t){t==="boss"?(this.tone(90,.6,{type:"sawtooth",to:170,vol:.22,filter:"lowpass",fc:500,fcTo:1400,q:3}),this.noise(.5,{type:"bandpass",freq:240,to:1100,q:1.5,vol:.22})):(this.tone(160,.42,{type:"sawtooth",to:260,vol:.11,filter:"lowpass",fc:600,fcTo:1500,q:3}),this.noise(.36,{type:"bandpass",freq:380,to:1200,q:1.6,vol:.14}))}fireball(){this.noise(.32,{type:"bandpass",freq:360,to:1500,q:1.3,vol:.25}),this.tone(140,.25,{type:"sawtooth",to:360,vol:.12,filter:"lowpass",fc:1100})}fireballHit(){this.noise(.3,{type:"lowpass",freq:1400,to:120,vol:.42}),this.tone(125,.28,{type:"sine",to:38,vol:.5})}explosion(t=!1){this.noise(t?.9:.5,{type:"lowpass",freq:t?1800:1300,to:70,vol:t?.85:.55,shaper:!1}),this.tone(t?92:130,t?.75:.45,{type:"sine",to:26,vol:t?.85:.5}),t&&this.noise(.25,{type:"highpass",freq:1800,vol:.3})}slam(t=!1){this.tone(t?88:118,t?.7:.5,{type:"sine",to:25,vol:t?.95:.7,shaper:!0}),this.noise(t?.6:.42,{type:"lowpass",freq:700,to:80,vol:t?.6:.42}),t&&this.tone(46,.9,{type:"sawtooth",to:22,vol:.35,filter:"lowpass",fc:160,q:2})}gore(t=!1){this.noise(t?.42:.24,{type:"bandpass",freq:t?280:480,to:130,q:.9,vol:t?.5:.3}),this.tone(t?95:145,t?.36:.2,{type:"sawtooth",to:45,vol:t?.26:.14,filter:"lowpass",fc:480})}melee(t=!1){this.noise(.14,{type:"bandpass",freq:1100,to:280,q:1.2,vol:t?.3:.16}),t&&this.tone(150,.12,{type:"sawtooth",to:70,vol:.2})}pickup(){this.tone(587,.075,{type:"square",vol:.14}),this.tone(880,.075,{type:"square",vol:.14,at:.07}),this.tone(1175,.14,{type:"square",vol:.14,at:.14}),this.noise(.12,{type:"highpass",freq:4200,vol:.08})}waveHorn(){for(const[t,e]of[[55,.3],[82.4,.24],[110.2,.14]])this.tone(t,1.8,{type:"sawtooth",vol:e,attack:.18,sustain:.62,filter:"lowpass",fc:420,fcTo:720,q:3});this.noise(1.2,{type:"lowpass",freq:300,vol:.18,attack:.25,at:.05}),this.tone(220,.5,{type:"triangle",vol:.14,attack:.08,at:.02})}waveClear(){this.tone(330,.2,{type:"triangle",vol:.16}),this.tone(440,.2,{type:"triangle",vol:.16,at:.14}),this.tone(660,.4,{type:"triangle",vol:.18,at:.28}),this.noise(.5,{type:"lowpass",freq:500,vol:.1,attack:.15})}bossRoar(){if(!this.ready)return;const t=this.ctx,e=t.currentTime;for(const[n,s,r]of[[68,"sawtooth",.42],[46,"square",.25],[136,"sawtooth",.16]]){const a=t.createOscillator();a.type=s,a.frequency.setValueAtTime(n,e),a.frequency.linearRampToValueAtTime(n*1.45,e+.28),a.frequency.exponentialRampToValueAtTime(n*.55,e+1.5);const o=t.createOscillator();o.frequency.value=24;const l=t.createGain();l.gain.value=n*.07,o.connect(l),l.connect(a.frequency);const c=t.createWaveShaper();c.curve=this.curve;const h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=720,h.Q.value=3;const u=t.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(r,e+.1),u.gain.exponentialRampToValueAtTime(1e-4,e+1.65),a.connect(c),c.connect(h),h.connect(u),u.connect(this.sfx),a.start(e),o.start(e),a.stop(e+1.7),o.stop(e+1.7)}this.noise(1.4,{type:"bandpass",freq:250,to:560,q:1.1,vol:.35,attack:.1})}summon(){this.tone(300,.9,{type:"sawtooth",to:70,vol:.24,filter:"bandpass",fc:900,fcTo:220,q:2}),this.noise(.9,{type:"bandpass",freq:1300,to:220,q:1.2,vol:.28})}victory(){[164.8,196,246.9,329.6,392,493.9,659.3].forEach((e,n)=>{this.tone(e,1.6,{type:"triangle",vol:.2,at:n*.16,attack:.03,sustain:.5}),this.tone(e*2,1.2,{type:"sine",vol:.07,at:n*.16})}),this.tone(82.4,3.2,{type:"sawtooth",vol:.22,attack:.2,sustain:.5,filter:"lowpass",fc:300,q:2})}uiClick(){this.noise(.035,{type:"highpass",freq:2200,vol:.2}),this.tone(520,.055,{type:"square",to:680,vol:.075})}pickupDrop(){this.tone(900,.04,{type:"square",vol:.05})}}function Sh(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ae;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Rc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);const _=Rc(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Rc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ee(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let _=0;_<e;_++){const v=h.getComponent(f,_);o.setComponent(f+u,_,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Et=(i,t=0)=>new il(i,t),Li=i=>new sa(i,0),Wa=i=>new ra(i,0),Y=(i,t,e)=>new bn(i,t,e),Ut=(i,t,e,n=7)=>new zn(i,t,e,n),et=(i,t,e=6)=>new Ws(i,t,e),Ge=(i,t=8,e=6)=>new _s(i,t,e),ni=(i,t,e=6,n=12)=>new aa(i,t,e,n),Cc=new oe,Pc=new ys,Lc=new $e,Hg=new D,Gg=new D;function Vg(i,t=[0,0,0],e=[0,0,0],n=[1,1,1]){const s=i.index?i.toNonIndexed():i.clone();return Lc.set(e[0],e[1],e[2]),Pc.setFromEuler(Lc),Cc.compose(Hg.set(t[0],t[1],t[2]),Pc,Gg.set(n[0],n[1],n[2])),s.applyMatrix4(Cc),s}function Xt(i){const t=new Map,e=[];for(const[s,r,a,o,l]of i){e.push(s);const c=Vg(s,a,o,l);for(const h of Object.keys(c.attributes))h!=="position"&&h!=="normal"&&h!=="uv"&&c.deleteAttribute(h);t.has(r)||t.set(r,[]),t.get(r).push(c)}const n=new Te;for(const[s,r]of t){const a=r.length===1?r[0]:Sh(r,!1);r.length>1&&r.forEach(o=>o.dispose()),n.add(new kt(a,s))}return e.forEach(s=>s.dispose()),n}function Qe(i,t=0,e=1,n={}){return new Re({color:i,emissive:t,emissiveIntensity:e,...n})}function Ai(i){return new ke({color:i})}function oa(i){const t={},e=[];for(const[n,s]of Object.entries(i)){const r=s.basic?Ai(s.color):Qe(s.color,s.emissive??0,s.intensity??1,s.extra||{});t[n]=r,s.basic||e.push({mat:r,emissive:r.emissive.getHex(),intensity:r.emissiveIntensity})}return{mats:t,flash:e}}function En(i,t,e,n,s,r=.55){const a=new gn({map:t,color:e,transparent:!0,opacity:r,blending:Le,depthWrite:!1,fog:!1}),o=new Bn(a);return o.position.set(n[0],n[1],n[2]),o.scale.set(s,s,1),i.add(o),o}function bh(i){i.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}const Sn=(i,t=12568792,e=70,n=0)=>new yg({color:i,specular:t,shininess:e,emissive:n,emissiveIntensity:.5}),Pi=(i,t=0,e=.4)=>new Re({color:i,emissive:t,emissiveIntensity:e}),Dc=i=>new ke({color:i});function ri(i,t,e=1){const n=new gn({map:i.glow,color:t,transparent:!0,opacity:e,blending:Le,depthWrite:!1,depthTest:!1,fog:!1}),s=new Bn(n);return s.visible=!1,s}function Wg(i){const t=Sn(5067616,14213360,90),e=Sn(2237742,9213610,55),n=Sn(9344678,16777215,110),s=Pi(7027490,1903364,.55),r=Pi(3940373,853250,.4),a=Pi(2762792,788486,.4),o=Sn(3945e3,10127984,40,2757125),l=Pi(15234332,8006662,.8),c=Sn(13146682,16771232,80),h=Pi(10100760,3803142,.6),u=new Te;u.add(Xt([[Y(.17,.2,.52),t,[0,0,.02]],[Y(.12,.055,.48),e,[0,.125,0]],[Y(.15,.06,.2),t,[0,-.1,0]],[Y(.01,.09,.3),n,[.091,0,.04]],[Y(.01,.09,.3),n,[-.091,0,.04]],[Ut(.053,.053,1.02,12),n,[0,.058,-.68],[Math.PI/2,0,0]],[Ut(.064,.064,.07,12),e,[0,.058,-1.17],[Math.PI/2,0,0]],[Ut(.07,.06,.08,12),e,[0,.058,-1.22],[Math.PI/2,0,0]],[Y(.135,.125,.36),e,[0,.058,-.36]],[Y(.15,.03,.03),n,[0,.058,-.21]],[Y(.15,.03,.03),n,[0,.058,-.43]],[Ut(.043,.043,.9,10),t,[0,-.038,-.58],[Math.PI/2,0,0]],[Ut(.052,.052,.05,10),e,[0,-.038,-1.04],[Math.PI/2,0,0]],[Y(.155,.16,.055),e,[0,.012,-1.02]],[Y(.032,.07,.05),c,[0,.145,-1.08]],[Y(.055,.035,.06),c,[0,.145,.08]],[Y(.075,.04,.04),e,[0,.145,.13]],[Y(.15,.18,.46),s,[0,-.055,.5],[-.11,0,0]],[Y(.16,.055,.3),r,[0,.05,.52],[-.1,0,0]],[Y(.17,.23,.065),e,[0,-.105,.74],[-.1,0,0]],[Y(.095,.23,.12),r,[0,-.16,.19],[-.32,0,0]],[Y(.05,.02,.16),e,[0,-.115,.13]],[Y(.04,.14,.25),r,[-.112,-.015,.02]],[Ut(.03,.03,.13,8),h,[-.14,-.015,-.06],[Math.PI/2,0,0]],[Ut(.03,.03,.13,8),h,[-.14,-.015,.03],[Math.PI/2,0,0]],[Ut(.03,.03,.13,8),h,[-.14,-.015,.12],[Math.PI/2,0,0]],[Ut(.033,.033,.035,8),c,[-.14,-.015,0],[Math.PI/2,0,0]],[Ut(.033,.033,.035,8),c,[-.14,-.015,.09],[Math.PI/2,0,0]],[Ut(.033,.033,.035,8),c,[-.14,-.015,.18],[Math.PI/2,0,0]]]));const f=new Te;f.add(Xt([[Y(.16,.13,.3),s,[0,-.04,-.47]],[Y(.17,.145,.03),r,[0,-.04,-.37]],[Y(.17,.145,.03),r,[0,-.04,-.46]],[Y(.17,.145,.03),r,[0,-.04,-.55]],[Y(.13,.03,.34),t,[0,.035,-.26]],[Y(.035,.06,.2),n,[.085,-.02,-.2]],[Et(.082,1),a,[-.025,-.125,-.46],[0,0,0],[1.05,.85,1.35]],[Y(.05,.06,.13),a,[.04,-.075,-.4],[.2,-.35,0]],[Y(.115,.13,.52),a,[-.07,-.26,-.17],[.3,-.22,.16]],[Y(.13,.14,.2),o,[-.12,-.33,-.03],[.3,-.22,.16]],[Y(.075,.025,.16),l,[-.112,-.26,-.04],[.3,-.22,.16]]])),u.add(f),u.add(Xt([[Et(.083,1),a,[.03,-.15,.22],[.2,0,0],[1.05,.85,1.25]],[Y(.05,.06,.14),a,[-.025,-.09,.22],[.25,.4,0]],[Y(.12,.135,.52),a,[.1,-.32,.53],[-.28,.24,-.12]],[Y(.14,.145,.22),o,[.15,-.26,.68],[-.28,.24,-.12]],[Y(.08,.028,.16),l,[.148,-.19,.68],[-.28,.24,-.12]]]));const d=ri(i,16760938,1);d.position.set(0,.058,-1.34),d.scale.set(.85,.85,1),u.add(d);const _=ri(i,16742954,.9);_.position.set(0,.058,-1.32),_.scale.set(1.35,.42,1),u.add(_);const v=ri(i,16769184,.95);v.position.set(0,.058,-1.31),v.scale.set(.38,1.25,1),u.add(v);const m=ri(i,16734744,.25);return m.visible=!0,m.position.set(0,.058,-1.26),m.scale.set(.35,.35,1),u.add(m),{group:u,pump:f,pumpBaseZ:f.position.z,basePos:new D(.335,-.285,-.66),baseRot:new $e(.015,.07,-.035),flash:[d,_,v,m],flashCount:3,flashColor:16752714,adds:[],kick:1,kickRot:.17}}function Xg(i){const t=Sn(2895931,12109020,65),e=Sn(1514018,7898784,45),n=Sn(6779011,15266047,95),s=Sn(12081691,16760442,45,4200452),r=Pi(2565671,788486,.4),a=Sn(4010793,10127984,40,2757125),o=Pi(15234332,8006662,.8),l=Dc(5105407),c=Dc(11991039),h=new Te;h.add(Xt([[Y(.22,.22,.64),t,[0,0,.02]],[Y(.18,.07,.6),e,[0,.14,0]],[Y(.1,.055,.52),s,[0,.19,.02]],[Y(.028,.15,.32),s,[.122,0,.03]],[Y(.028,.15,.32),s,[-.122,0,.03]],[Y(.06,.08,.28),e,[.135,.02,.05]],[Y(.04,.12,.36),n,[-.13,.04,.02]],[Y(.25,.035,.035),n,[0,.075,-.24]],[Y(.25,.035,.035),n,[0,.075,-.3]],[Y(.25,.035,.035),n,[0,.075,-.36]],[Ut(.062,.07,.68,12),e,[0,.03,-.61],[Math.PI/2,0,0]],[Y(.15,.055,.56),t,[0,.085,-.64]],[Ut(.09,.075,.13,12),n,[0,.03,-.99],[Math.PI/2,0,0]],[Ut(.062,.062,.03,12),c,[0,.03,-1.058],[Math.PI/2,0,0]],[Y(.045,.06,.07),n,[0,.165,-.97]],[ni(.108,.03,8,18),l,[0,.03,-.48]],[ni(.108,.03,8,18),l,[0,.03,-.66]],[ni(.108,.03,8,18),l,[0,.03,-.84]],[ni(.122,.026,6,16),e,[0,.03,-.39]],[ni(.122,.026,6,16),e,[0,.03,-.75]],[Y(.16,.13,.3),e,[0,-.155,-.03]],[Y(.17,.045,.22),l,[0,-.15,-.03]],[Y(.1,.08,.06),n,[0,-.16,.14]],[Y(.11,.1,.2),e,[0,.245,-.02]],[Y(.08,.055,.025),l,[0,.245,.088]],[Y(.08,.055,.025),c,[0,.245,-.128]],[Y(.17,.18,.38),t,[0,-.025,.5],[-.04,0,0]],[Y(.13,.055,.28),e,[0,.075,.5]],[Y(.19,.23,.075),e,[0,-.05,.7]],[Y(.105,.22,.12),e,[0,-.18,.22],[-.3,0,0]],[Y(.06,.03,.18),t,[0,-.125,.15]],[Y(.095,.21,.11),e,[0,-.215,-.34],[.18,0,0]]])),h.add(Xt([[Et(.085,1),r,[-.015,-.19,-.35],[0,0,0],[1.08,.85,1.35]],[Y(.05,.06,.14),r,[.04,-.13,-.33],[.15,-.3,0]],[Y(.115,.13,.5),r,[-.075,-.32,-.08],[.34,-.2,.15]],[Y(.13,.14,.2),a,[-.125,-.39,.05],[.34,-.2,.15]],[Y(.075,.025,.16),o,[-.118,-.32,.04],[.34,-.2,.15]]])),h.add(Xt([[Et(.083,1),r,[.025,-.18,.25],[.2,0,0],[1.05,.85,1.25]],[Y(.05,.06,.14),r,[-.03,-.12,.25],[.25,.4,0]],[Y(.12,.135,.52),r,[.1,-.34,.55],[-.28,.24,-.12]],[Y(.14,.145,.22),a,[.15,-.28,.7],[-.28,.24,-.12]],[Y(.08,.028,.16),o,[.148,-.21,.7],[-.28,.24,-.12]]]));const u=ri(i,6613247,1);u.position.set(0,.03,-1.12),u.scale.set(.7,.7,1),h.add(u);const f=ri(i,2792703,.9);f.position.set(0,.03,-1.1),f.scale.set(1,.4,1),h.add(f);const d=ri(i,14220287,.9);d.position.set(0,.03,-1.1),d.scale.set(.32,1,1),h.add(d);const _=ri(i,3524863,.3);return _.visible=!0,_.position.set(0,.03,-1.1),_.scale.set(.36,.36,1),h.add(_),{group:h,basePos:new D(.33,-.29,-.68),baseRot:new $e(.012,.055,-.03),flash:[u,f,d,_],flashCount:3,flashColor:5953791,extras:[{mat:l,base:5105407},{mat:c,base:11991039}],kick:.22,kickRot:.045}}class qg{constructor(t,e){this.tex=e,this.scene=new _h,this.camera=new Ye(57,16/9,.01,12),this.scene.add(this.camera),this.scene.add(new Mh(16769746,2825254,2.1));const n=new qr(16765608,2.7);n.position.set(-1.2,1.6,1.4),this.scene.add(n);const s=new qr(7310591,1.8);s.position.set(1.8,.4,-1.2),this.scene.add(s);const r=new Oo(16734748,2.2,4);r.position.set(-.6,-.2,-1.4),this.scene.add(r),this.root=new Te,this.scene.add(this.root),this.guns=[Wg(e),Xg(e)],this.guns.forEach((a,o)=>{a.group.position.copy(a.basePos),a.group.rotation.copy(a.baseRot),a.group.visible=o===0,this.root.add(a.group)}),this.current=0,this.pending=0,this.switching=!1,this.switchT=0,this.switchDur=.44,this.switchMid=!1,this.reloading=!1,this.reloadT=0,this.reloadDur=1.8,this.recoil=0,this.recoilVel=0,this.flashT=0,this.flashSeed=0,this.swayX=0,this.swayY=0,this.bobT=0,this.visible=!1,this.muzzleLock=!1,this.pumpT=1,this.pumpDur=.5,this.root.visible=!1}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}setVisible(t){this.visible=t,this.root.visible=t}reset(){this.current=0,this.pending=0,this.switching=!1,this.reloading=!1,this.recoil=0,this.recoilVel=0,this.flashT=0,this.swayX=0,this.swayY=0,this.pumpT=1,this.guns.forEach((t,e)=>{t.group.visible=e===0,t.pump&&(t.pump.position.z=t.pumpBaseZ);for(let n=0;n<t.flashCount;n++)t.flash[n].visible=!1})}get gun(){return this.guns[this.current]}selectWeapon(t){return t===this.current&&!this.switching||this.switching||t===this.pending?!1:(this.switching=!0,this.switchT=0,this.switchMid=!1,this.pending=t,this.reloading=!1,!0)}startReload(t){this.reloading=!0,this.reloadT=0,this.reloadDur=t}cancelReload(){this.reloading=!1}fireKick(t=.055){const e=this.gun;this.recoilVel+=9.5*e.kick,this.flashT=t,this.flashSeed=Math.random()*100;for(let n=0;n<e.flashCount;n++){const s=e.flash[n];s.visible=!0;const r=(n===0?.85:.5)*(.75+Math.random()*.6);s.material.rotation=n===0?Math.random()*6.28:Math.random()*1.2-.6,s.scale.set(n===2?.38*(.8+Math.random()*.5):(n===0?r:1.35)*(.7+Math.random()*.6),n===2?1.2*(.7+Math.random()*.5):r,1)}e.pump&&(this.pumpT=0)}update(t,e){if(!this.visible)return;const n=this.gun;if(this.switching){this.switchT+=t;const x=this.switchT/this.switchDur;if(!this.switchMid&&x>=.5){this.switchMid=!0,this.current=this.pending;for(let A=0;A<this.guns.length;A++)this.guns[A].group.visible=A===this.current}x>=1&&(this.switching=!1,this.switchMid=!1)}this.recoilVel+=(-this.recoil*190-this.recoilVel*19)*t,this.recoil+=this.recoilVel*t,Math.abs(this.recoil)<2e-4&&Math.abs(this.recoilVel)<.002&&(this.recoil=0,this.recoilVel=0),this.reloading&&(this.reloadT+=t);const s=this.reloading?Math.min(1,this.reloadT/this.reloadDur):0,r=this.reloading?Math.sin(Math.min(1,s*1.15)*Math.PI):0;let a=0;this.switching&&(a=Math.sin(Math.min(1,this.switchT/this.switchDur)*Math.PI));const o=zr.clamp(-(e.lookDX||0)*5.5,-.075,.075),l=zr.clamp(-(e.lookDY||0)*4.5,-.055,.055),c=Math.min(1,t*11);this.swayX+=(o-this.swayX)*c,this.swayY+=(l-this.swayY)*c;const h=zr.clamp((e.speed||0)/7,0,1.3)*(e.grounded===!1?.2:1);this.bobT+=t*(e.bobRate||8.5)*(.35+h*.65);const u=Math.sin(this.bobT)*.016*h,f=Math.abs(Math.cos(this.bobT))*.015*h,d=Math.sin(e.time*1.6)*.0035,_=Math.sin(e.time*2.1)*.003;if(n.pump)if(this.pumpT<1){this.pumpT=Math.min(1,this.pumpT+t/this.pumpDur);const x=this.pumpT;let A=0;x<.35?A=Math.sin(x/.35*Math.PI/2):x<.7&&(A=1-Math.sin((x-.35)/.35*Math.PI/2)),n.pump.position.z=n.pumpBaseZ+A*.16,n.pump.position.y=-A*.015}else n.pump.position.z=n.pumpBaseZ,n.pump.position.y=0;const v=this.recoil,m=n.basePos.x+this.swayX*.95+u+d,p=n.basePos.y+this.swayY*.8+f+_-r*.42-a*.36-(e.land||0)*.04,M=n.basePos.z+v*.12+a*.5;if(n.group.position.set(m,p,M),n.group.rotation.set(n.baseRot.x+v*n.kickRot-r*.62+this.swayY*1.5+a*.2+d*2,n.baseRot.y+this.swayX*1.25+r*.34+a*.35,n.baseRot.z+this.swayX*.85-r*.3+(n.pump?(1-this.pumpT)*.035:0)+a*.15),this.flashT>0){this.flashT-=t;const x=e.time*90+this.flashSeed;for(let A=0;A<n.flashCount;A++){const C=n.flash[A];C.visible=this.flashT>0,C.material.opacity=.82+.18*Math.sin(x+A)}if(this.flashT<=0)for(let A=0;A<n.flashCount;A++)n.flash[A].visible=!1}const y=n.flash[n.flashCount];y&&(y.material.opacity=.22+.1*Math.sin(e.time*7+this.current*2))}}const ie=27,ne=4,Mn=ie*ne/2,wh=7.2,Yg=8,Kg=2.6,Di=1.68,$g=new Set(["#","I","C","L"]),Xa={"#":wh,I:Yg,C:Kg,L:0},Bo=[{id:"north",x:0,z:-45.86,ry:0,spawn:{x:0,z:-39.6}},{id:"east",x:45.86,z:0,ry:-Math.PI/2,spawn:{x:39.6,z:0}},{id:"west",x:-45.86,z:0,ry:Math.PI/2,spawn:{x:-39.6,z:0}},{id:"south",x:0,z:45.86,ry:Math.PI,spawn:{x:0,z:39.6}}];function Zg(){const i=Array.from({length:ie},()=>Array(ie).fill("#"));for(let s=2;s<=24;s++)for(let r=2;r<=24;r++)i[s][r]=".";const t=(s,r,a)=>{i[r][s]=a};for(const[s,r]of[[7,7],[18,7],[7,18],[18,18]])t(s,r,"I"),t(s+1,r,"I"),t(s,r+1,"I"),t(s+1,r+1,"I");for(const[s,r]of[[10,10],[16,10],[10,16],[16,16]])t(s,r,"I");const e=[[4,11],[5,11],[4,15],[5,15],[21,11],[22,11],[21,15],[22,15],[10,5],[11,5],[15,5],[16,5],[10,21],[11,21],[15,21],[16,21]];for(const[s,r]of e)t(s,r,"C");const n=[[4,4],[5,4],[4,5],[5,5],[21,4],[22,4],[21,5],[22,5],[4,21],[5,21],[4,22],[5,22],[21,21],[22,21],[21,22],[22,22]];for(const[s,r]of n)t(s,r,"L");return i}function Si(i){return(i-(ie-1)/2)*ne}function bi(i){return(i-(ie-1)/2)*ne}const Ic=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,jg=`
  uniform float uTime;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
    return v;
  }
  void main() {
    vec2 uv = vUv * 3.2 + vec2(uTime * 0.035, uTime * 0.055);
    float warp = fbm(uv * 1.35 - uTime * 0.045);
    float n = fbm(uv + warp * 1.25);
    float cracks = smoothstep(0.44, 0.63, n);
    float hot = smoothstep(0.62, 0.82, n);
    vec3 col = mix(vec3(0.035, 0.012, 0.01), vec3(0.86, 0.14, 0.015), cracks);
    col = mix(col, vec3(1.0, 0.72, 0.2), hot);
    vec2 d = abs(vUv - 0.5) * 2.0;
    float edge = 1.0 - max(d.x, d.y);
    col *= smoothstep(0.0, 0.16, edge);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Jg=`
  uniform float uTime;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.07 + vec2(11.3, 7.9); a *= 0.5; }
    return v;
  }
  void main() {
    vec2 p = vUv - 0.5;
    p.x *= 0.78;
    float r = length(p) * 2.15;
    float a = atan(p.y, p.x);
    float spin = a / 6.28318 + (1.0 - r) * 1.7 - uTime * 0.38;
    float s = fbm(vec2(spin * 5.0 + floor(uTime * 0.0), r * 4.5 - uTime * 0.55));
    float s2 = fbm(vec2(spin * 11.0 + 4.0, r * 8.0 - uTime * 0.9));
    float fire = smoothstep(0.34, 0.7, s * 0.65 + s2 * 0.45);
    vec3 col = mix(vec3(0.05, 0.008, 0.012), vec3(0.95, 0.22, 0.03), fire);
    col = mix(col, vec3(1.0, 0.82, 0.46), smoothstep(0.72, 0.94, s2) * 0.7);
    float rim = smoothstep(0.78, 1.0, r);
    float inner = smoothstep(1.12, 0.9, r);
    col *= inner;
    col = mix(col, vec3(1.0, 0.46, 0.12) * 1.5, rim * 0.85);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function zo(i,t=1,e=1){const n=i.attributes.uv;if(n)for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return i}function Rr(i,t,e,n,s,r,a,o){const l=zo(new fn(i,t),e,n),c=new oe().makeRotationY(o);return c.setPosition(s,r,a),l.applyMatrix4(c),l}class Qg{constructor(t,e,n){this.scene=t,this.tex=e,this.particles=n,this.grid=Zg(),this.time=0,this.lavaMats=[],this.portalMats=[],this.torches=[],this.fx=[],this.flow=new Int16Array(ie*ie).fill(-1),this.flowCell=-1,this._q=new Int16Array(ie*ie),t.fog=new nl(1836809,.0082),this.buildLights(),this.buildSky(),this.buildFloor(),this.buildWalls(),this.buildLava(),this.buildPortals(),this.buildTorches(),this.buildOuterRuins(),this.buildRitual()}buildLights(){const t=this.scene;t.add(new Mh(10111590,1838098,1.15));const e=new qr(16742986,1.35);e.position.set(-40,60,-30),t.add(e);const n=new qr(4938394,.55);n.position.set(35,25,45),t.add(n),this.centerLight=new Oo(16730652,130,42,2),this.centerLight.position.set(0,4.2,0),t.add(this.centerLight)}buildSky(){const t=new _s(320,40,24),e=new ke({map:this.tex.sky,side:We,fog:!1,depthWrite:!1});this.sky=new kt(t,e),this.sky.rotation.y=.6,this.sky.renderOrder=-10,this.scene.add(this.sky)}buildFloor(){const t=zo(new fn(Mn*2,Mn*2),6.75,6.75);t.rotateX(-Math.PI/2);const e=new Re({map:this.tex.floor,color:14206672});this.floor=new kt(t,e),this.floor.position.y=0,this.scene.add(this.floor)}buildWalls(){const t={lower:[],stone:[],pillar:[],crate:[],topStone:[],topCrate:[]},e=[[1,0,Math.PI/2],[-1,0,-Math.PI/2],[0,1,0],[0,-1,Math.PI]];for(let s=0;s<ie;s++)for(let r=0;r<ie;r++){const a=this.grid[s][r];if(!(a==="#"||a==="I"||a==="C"))continue;const o=Si(r),l=bi(s),c=Xa[a];for(const[u,f,d]of e){const _=r+u,v=s+f,m=_>=0&&_<ie&&v>=0&&v<ie?this.grid[v][_]:"#",p=Xa[m]??wh;if((m==="#"||m==="I"||m==="C")&&p>=c-.01)continue;const y=o+u*(ne/2),x=l+f*(ne/2);if(a==="C")t.crate.push(Rr(ne,c,1,1,y,c/2,x,d));else if(a==="I")t.pillar.push(Rr(ne,c,1,c/4,y,c/2,x,d));else{t.lower.push(Rr(ne,2,1,.5,y,1,x,d));const A=c-2;t.stone.push(Rr(ne,A,1,A/4,y,2+A/2,x,d))}}const h=zo(new fn(ne,ne),1,1);h.rotateX(-Math.PI/2),h.translate(o,c,l),a==="C"?t.topCrate.push(h):t.topStone.push(h)}const n={lower:new Re({map:this.tex.metal,color:13223126}),stone:new Re({map:this.tex.stone,color:14732752}),pillar:new Re({map:this.tex.pillar,color:15783634}),crate:new Re({map:this.tex.crate,color:15130080}),topStone:new Re({map:this.tex.stone,color:5917269}),topCrate:new Re({map:this.tex.crate,color:10130076})};for(const s of Object.keys(t)){if(!t[s].length)continue;const r=t[s].length===1?t[s][0]:Sh(t[s],!1),a=new kt(r,n[s]);this.scene.add(a),(s==="topStone"||s==="topCrate")&&(a.position.y=.002)}}buildLava(){const t=[{c0:4,r0:4,cols:2,rows:2},{c0:21,r0:4,cols:2,rows:2},{c0:4,r0:21,cols:2,rows:2},{c0:21,r0:21,cols:2,rows:2}],e=new Re({map:this.tex.metal,color:8222856});this.pools=[];for(const n of t){const s=n.cols*ne,r=n.rows*ne,a=(Si(n.c0)+Si(n.c0+n.cols-1))/2,o=(bi(n.r0)+bi(n.r0+n.rows-1))/2,l=new _n({uniforms:{uTime:{value:0}},vertexShader:Ic,fragmentShader:jg});this.lavaMats.push(l);const c=new fn(s,r,1,1);c.rotateX(-Math.PI/2);const h=new kt(c,l);h.position.set(a,.065,o),this.scene.add(h);const u=.32,f=.42,d=new bn(1,1,1),_=(m,p,M,y)=>{const x=new kt(d,e);x.scale.set(M,u,y),x.position.set(m,u/2,p),this.scene.add(x)};_(a,o-r/2-f/2,s+f*2,f),_(a,o+r/2+f/2,s+f*2,f),_(a-s/2-f/2,o,f,r),_(a+s/2+f/2,o,f,r);const v=new ke({color:16734744,toneMapped:!0});for(const[m,p,M,y]of[[a,o-r/2+.03,s,.06],[a,o+r/2-.03,s,.06],[a-s/2+.03,o,.06,r],[a+s/2-.03,o,.06,r]]){const x=new kt(d,v);x.scale.set(M,.07,y),x.position.set(m,.1,p),this.scene.add(x)}for(let m=0;m<3;m++){const p=new gn({map:this.tex.glow,color:m===0?16730642:16747056,transparent:!0,opacity:m===0?.28:.2,blending:Le,depthWrite:!1,fog:!1}),M=new Bn(p);M.position.set(a+(m-1)*2.1,.9+m*.3,o+(m%2?1.3:-1.1)),M.scale.setScalar(7+m*1.5),this.scene.add(M),this.pools.push({sp:M,base:M.scale.x})}this.pools[this.pools.length-1].center=[a,o]}}buildPortals(){const t=new Re({map:this.tex.pillar,color:14205640}),e=new Re({color:1380378}),n=new ke({color:16741414}),s=new Re({color:13151626}),r=new bn(1,1,1),a=new Ws(1,1,6);for(const o of Bo){const l=new Te;l.position.set(o.x,0,o.z),l.rotation.y=o.ry;const c=new _n({uniforms:{uTime:{value:0}},vertexShader:Ic,fragmentShader:Jg});this.portalMats.push(c);const h=new kt(new fn(4.15,5.35),c);h.position.set(0,2.95,.12),l.add(h);for(const m of[-1,1]){const p=new kt(r,t);p.scale.set(1.15,6.15,1.1),p.position.set(m*2.62,3.075,.35),l.add(p);const M=new kt(r,e);M.scale.set(1.55,.7,1.45),M.position.set(m*2.62,.35,.42),l.add(M);for(let y=0;y<4;y++){const x=new kt(r,n);x.scale.set(.24,.075,.05),x.position.set(m*2.62,1.55+y*1.1,.91),x.rotation.z=y%2?.6:-.6,l.add(x);const A=new kt(r,n);A.scale.set(.075,.24,.05),A.position.set(m*2.62+.18,1.55+y*1.1,.91),l.add(A)}for(let y=0;y<2;y++){const x=new kt(a,s);x.scale.set(.24,1.25-y*.3,.24),x.position.set(m*(2.35+y*.55),6.65,.45),x.rotation.z=-m*(.15+y*.28),l.add(x)}}const u=new kt(r,t);u.scale.set(6.4,.95,1.35),u.position.set(0,6.15,.38),l.add(u);const f=new kt(r,e);f.scale.set(.72,1.25,1.52),f.position.set(0,6.3,.42),l.add(f);const d=new kt(a,n);d.scale.set(.26,.55,.12),d.rotation.z=Math.PI,d.position.set(0,6.3,1.22),l.add(d);const _=new kt(a,n);_.scale.set(.26,.55,.12),_.position.set(0,6.3,1.22),l.add(_);const v=new Bn(new gn({map:this.tex.glow,color:16734748,transparent:!0,opacity:.55,blending:Le,depthWrite:!1,fog:!1}));v.position.set(0,2.95,.9),v.scale.set(10,9,1),l.add(v),this.scene.add(l)}}addSconce(t,e,n,s,{light:r=!1,scale:a=1}={}){const o=new Te;o.position.set(t,e,n),o.rotation.y=s;const l=new Re({color:2762032}),c=new kt(new bn(.58*a,.72*a,.16*a),l);c.position.set(0,0,.08),o.add(c);const h=new kt(new bn(.16*a,.16*a,.72*a),l);h.position.set(0,-.22*a,.42*a),o.add(h);const u=new kt(new zn(.36*a,.14*a,.26*a,8),l);u.position.set(0,-.05*a,.82*a),o.add(u);const f=new kt(new zn(.27*a,.12*a,.06*a,8),new ke({color:16742948}));f.position.set(0,.06*a,.82*a),o.add(f);const d=[],_=[{c:16726538,s:1.5,y:.38,o:.55,p:0},{c:16742946,s:1.15,y:.48,o:.8,p:1.7},{c:16765562,s:.72,y:.56,o:.95,p:3.1}];for(const m of _){const p=new gn({map:this.tex.glow,color:m.c,transparent:!0,opacity:m.o,blending:Le,depthWrite:!1,fog:!1}),M=new Bn(p);M.position.set(0,m.y*a,.82*a),M.scale.setScalar(m.s*a),o.add(M),d.push({sprite:M,base:m.s*a,phase:m.p,opacity:m.o})}let v=null;r&&(v=new Oo(16742966,210,44,2),v.position.set(0,.9,1.35),o.add(v)),this.scene.add(o),this.torches.push({group:o,sprites:d,light:v,baseIntensity:210,phase:Math.random()*10})}buildTorches(){this.addSconce(-17.84,4.1,-22,Math.PI/2,{light:!0,scale:1.25}),this.addSconce(22,4.1,-17.84,Math.PI,{light:!0,scale:1.25}),this.addSconce(-22,4.1,17.84,0,{light:!0,scale:1.25}),this.addSconce(17.84,4.1,22,-Math.PI/2,{light:!0,scale:1.25}),this.addSconce(-10,3.6,-10,Math.PI/2,{scale:.8}),this.addSconce(10,3.6,-10,Math.PI,{scale:.8}),this.addSconce(-10,3.6,10,0,{scale:.8}),this.addSconce(10,3.6,10,-Math.PI/2,{scale:.8}),this.addSconce(-7.5,4.2,-45.72,0,{scale:.95}),this.addSconce(7.5,4.2,-45.72,0,{scale:.95}),this.addSconce(-7.5,4.2,45.72,Math.PI,{scale:.95}),this.addSconce(7.5,4.2,45.72,Math.PI,{scale:.95}),this.addSconce(-45.72,4.2,-7.5,Math.PI/2,{scale:.95}),this.addSconce(-45.72,4.2,7.5,Math.PI/2,{scale:.95}),this.addSconce(45.72,4.2,-7.5,-Math.PI/2,{scale:.95}),this.addSconce(45.72,4.2,7.5,-Math.PI/2,{scale:.95})}buildOuterRuins(){const t=new Re({color:1378832}),e=new Ws(1,1,5),n=[[-62,-48,7,26],[-70,-24,9,34],[-64,10,6,22],[-74,40,10,30],[64,-46,8,28],[72,-16,7,24],[66,18,9,34],[76,46,8,26],[-34,-66,8,30],[8,-72,7,24],[38,-68,10,36],[-36,68,9,32],[12,74,8,26],[42,70,7,28],[-84,-54,11,42],[86,-60,12,44],[82,68,11,40],[-88,64,12,46]];this.outerRocks=[];for(let a=0;a<n.length;a++){const[o,l,c,h]=n[a],u=new kt(e,t);u.position.set(o,h/2-1,l),u.scale.set(c,h,c*.85),u.rotation.y=a*1.31,u.rotation.z=(a%3-1)*.05,this.scene.add(u),this.outerRocks.push(u)}const s=new sa(1,0),r=new Re({color:1970456});for(let a=0;a<9;a++){const o=a/9*Math.PI*2+.3,l=52+a%3*9,c=new kt(s,r);c.position.set(Math.cos(o)*l,24+a%4*4.5,Math.sin(o)*l),c.scale.set(2+a%3*1.2,1.6+a%2*1.5,2.4+a%4*.7),c.rotation.set(a*.7,a*1.3,a*.4),this.scene.add(c),this.outerRocks.push(c)}}buildRitual(){const t=new fn(20,20);t.rotateX(-Math.PI/2),this.sigilMat=new ke({map:this.tex.sigil,transparent:!0,opacity:.85,blending:Le,depthWrite:!1,color:16756864,fog:!0}),this.sigil=new kt(t,this.sigilMat),this.sigil.position.y=.035,this.sigil.renderOrder=2,this.scene.add(this.sigil);const e=new Re({color:2300193}),n=new ke({color:16734748});this.sealBraziers=[];for(let s=0;s<8;s++){const r=s/8*Math.PI*2+Math.PI/8,a=Math.cos(r)*8.6,o=Math.sin(r)*8.6,l=new kt(new zn(.16,.34,.95,6),e);l.position.set(a,.475,o),this.scene.add(l);const c=new kt(new zn(.26,.18,.12,6),n);c.position.set(a,1,o),this.scene.add(c);const h=new gn({map:this.tex.glow,color:16738850,transparent:!0,opacity:.65,blending:Le,depthWrite:!1,fog:!1}),u=new Bn(h);u.position.set(a,1.42,o),u.scale.setScalar(1.15),this.scene.add(u),this.sealBraziers.push({sp:u,phase:s*1.3})}}cellAt(t,e){return t<0||e<0||t>=ie||e>=ie?"#":this.grid[e][t]}cellOf(t,e){const n=Math.max(0,Math.min(ie-1,Math.floor((t+Mn)/ne))),s=Math.max(0,Math.min(ie-1,Math.floor((e+Mn)/ne)));return{c:n,r:s,i:s*ie+n,x:Si(n),z:bi(s)}}isBlockedCell(t,e){return $g.has(this.cellAt(t,e))}isBlocked(t,e,n=.45){const s=Math.floor((t-n+Mn)/ne),r=Math.floor((t+n+Mn)/ne),a=Math.floor((e-n+Mn)/ne),o=Math.floor((e+n+Mn)/ne);for(let l=a;l<=o;l++)for(let c=s;c<=r;c++){if(!this.isBlockedCell(c,l))continue;const h=Si(c),u=bi(l),f=Math.max(h-ne/2,Math.min(t,h+ne/2)),d=Math.max(u-ne/2,Math.min(e,u+ne/2)),_=t-f,v=e-d;if(_*_+v*v<n*n)return!0}return!1}resolveMove(t,e,n,s=.45){const r=Math.max(Math.abs(e),Math.abs(n)),a=Math.max(1,Math.ceil(r/(s*.55))),o=e/a,l=n/a;let c=!1,h=!1;for(let u=0;u<a;u++)c||(this.isBlocked(t.x+o,t.z,s)?c=!0:t.x+=o),h||(this.isBlocked(t.x,t.z+l,s)?h=!0:t.z+=l);return{hitX:c,hitZ:h}}castRay(t,e,n,s,r,a,o=90){let l=Math.floor((t+Mn)/ne),c=Math.floor((n+Mn)/ne);const h=s>0?1:-1,u=a>0?1:-1,f=s!==0?Math.abs(ne/s):1e30,d=a!==0?Math.abs(ne/a):1e30,_=Si(l)+h*(ne/2),v=bi(c)+u*(ne/2);let m=s!==0?(_-t)/s:1e30,p=a!==0?(v-n)/a:1e30,M=0,y=0;for(let x=0;x<96&&(m<p?(M=m,m+=f,l+=h,y=0):(M=p,p+=d,c+=u,y=1),!(M>o));x++){const A=this.cellAt(l,c),C=Xa[A]??0;if(C>0){const R=e+r*M;if(R>=-.05&&R<=C)return{hit:!0,dist:M,char:A,x:t+s*M,y:R,z:n+a*M,nx:y===0?-h:0,ny:0,nz:y===1?-u:0}}if(l<-1||l>ie||c<-1||c>ie)break}return{hit:!1,dist:o}}losClear(t,e,n,s,r,a){const o=s-t,l=r-e,c=a-n,h=Math.hypot(o,l,c);if(h<.001)return!0;const u=this.castRay(t,e,n,o/h,l/h,c/h,h);return!u.hit||u.dist>=h-.25}updateFlow(t,e){const n=this.cellOf(t,e);if(n.i===this.flowCell)return;this.flowCell=n.i;const s=this.flow;s.fill(-1);const r=this._q;let a=0,o=0;if(!this.isBlockedCell(n.c,n.r))for(s[n.i]=0,r[o++]=n.i;a<o;){const l=r[a++],c=l%ie,h=l/ie|0,u=s[l]+1;if(c>0){const f=l-1;s[f]<0&&!this.isBlockedCell(c-1,h)&&(s[f]=u,r[o++]=f)}if(c<ie-1){const f=l+1;s[f]<0&&!this.isBlockedCell(c+1,h)&&(s[f]=u,r[o++]=f)}if(h>0){const f=l-ie;s[f]<0&&!this.isBlockedCell(c,h-1)&&(s[f]=u,r[o++]=f)}if(h<ie-1){const f=l+ie;s[f]<0&&!this.isBlockedCell(c,h+1)&&(s[f]=u,r[o++]=f)}}}flowDir(t,e,n,s){const r=this.cellOf(t,e),a=this.flow[r.i],o=n-t,l=s-e,c=Math.hypot(o,l)||1;if(a<=1)return{x:o/c,z:l/c};let h=null;const u=[[1,0],[-1,0],[0,1],[0,-1]];for(const[d,_]of u){const v=r.c+d,m=r.r+_;if(v<0||m<0||v>=ie||m>=ie)continue;const p=this.flow[m*ie+v];p>=0&&(!h||p<h.d)&&(h={d:p,x:Si(v)-t,z:bi(m)-e})}if(!h)return{x:o/c,z:l/c};const f=Math.hypot(h.x,h.z)||1;return{x:h.x/f,z:h.z/f}}spawnRing(t,e,{scale:n=2.4,life:s=.75,color:r=16742958,y:a=.09}={}){const o=new ke({map:this.tex.spawnRing,transparent:!0,opacity:.95,blending:Le,depthWrite:!1,color:r,side:sn}),l=new kt(new fn(2,2),o);l.rotation.x=-Math.PI/2,l.position.set(t,a,e),l.renderOrder=3,this.scene.add(l),this.fx.push({mesh:l,t:0,life:s,scale:n,kind:"ring"})}update(t,e,n){this.time+=t;const s=this.time;for(const a of this.lavaMats)a.uniforms.uTime.value=s;for(const a of this.portalMats)a.uniforms.uTime.value=s;this.sigil.rotation.y=s*.035;const r=.76+.14*Math.sin(s*1.7)+.05*Math.sin(s*5.3);this.sigilMat.opacity=r,this.centerLight&&(this.centerLight.intensity=105+Math.sin(s*2.3)*25+Math.sin(s*7.1)*10),this.sky.rotation.y=.6+s*.0035;for(const a of this.torches){const o=.82+.13*Math.sin(s*9.3+a.phase)+.08*Math.sin(s*21.7+a.phase*2.1)+.04*Math.sin(s*37+a.phase);for(const l of a.sprites){const c=.86+.2*Math.sin(s*12.5+l.phase+a.phase);l.sprite.scale.set(l.base*c*(.92+.12*Math.sin(s*17+l.phase)),l.base*(1.05+.28*Math.sin(s*14.3+l.phase*1.7+a.phase)),1),l.sprite.material.opacity=l.opacity*(.82+.18*Math.sin(s*18+l.phase))}a.light&&(a.light.intensity=a.baseIntensity*o)}for(const a of this.sealBraziers){const o=.85+.2*Math.sin(s*11+a.phase);a.sp.scale.setScalar(1.15*o)}for(const a of this.pools){if(!a.base)continue;const o=.92+.08*Math.sin(s*1.3+(a.center?a.center[0]:0));a.sp.scale.set(a.base*o,a.base*o*.8,1)}for(let a=this.fx.length-1;a>=0;a--){const o=this.fx[a];o.t+=t;const l=o.t/o.life;if(l>=1){this.scene.remove(o.mesh),o.mesh.material.dispose(),o.mesh.geometry.dispose(),this.fx.splice(a,1);continue}const h=.35+(1-Math.pow(1-l,3))*o.scale;o.mesh.scale.set(h,h,h),o.mesh.material.opacity=(1-l)*(1-l)*.95}}}function t_(i){const{mats:t,flash:e}=oa({body:{color:10889756,emissive:3999748,intensity:.75},dark:{color:3806232,emissive:1180420,intensity:.5},bone:{color:14204308,emissive:1838600,intensity:.3},eye:{color:16765786,basic:!0}}),n=new Te;n.add(Xt([[Et(.56),t.body,[0,1.48,.02],[.1,0,0],[1.04,1.14,.8]],[Et(.38),t.body,[0,1.04,0],[0,0,0],[1.05,.82,.84]],[Ut(.19,.25,.32,7),t.body,[0,1.9,.14],[.32,0,0]],[Li(.35),t.body,[0,2.12,.24],[0,0,0],[1.02,.94,1.08]],[Y(.5,.12,.22),t.body,[0,2.23,.48],[.22,0,0]],[Et(.28),t.body,[.58,1.85,.02],[0,0,0],[1,.95,.95]],[Et(.28),t.body,[.58-1.16,1.85,.02],[0,0,0],[1,.95,.95]],[Et(.17),t.body,[0,1.02,-.36],[0,0,0],[1,.9,1.25]],[Et(.12),t.body,[0,.88,-.62],[0,0,0],[1,.9,1.35]],[et(.1,.46,5),t.body,[0,.94,-.86],[-1.95,0,0]]])),n.add(Xt([[Y(.38,.15,.32),t.dark,[0,1.93,.44],[.2,0,0]],[Et(.24),t.dark,[0,1.36,.36],[0,0,0],[1.25,.8,.62]],[Et(.25),t.dark,[0,1.12,.05],[0,0,0],[1.45,.62,1.2]],[Y(.22,.34,.1),t.dark,[0,.86,.3],[.12,0,0]],[et(.1,.46,6),t.dark,[0,1.92,-.34],[-.95,0,0]],[et(.085,.38,6),t.dark,[0,1.66,-.45],[-1.05,0,0]],[et(.07,.32,6),t.dark,[0,1.42,-.42],[-1.15,0,0]]])),n.add(Xt([[et(.105,.72,7),t.bone,[.3,2.47,.16],[.32,0,-.62]],[et(.105,.72,7),t.bone,[-.3,2.47,.16],[.32,0,.62]],[et(.075,.4,6),t.bone,[.44,2.24,.24],[.5,0,-1.02]],[et(.075,.4,6),t.bone,[-.44,2.24,.24],[.5,0,1.02]],[et(.08,.4,6),t.bone,[.74,2.08,.02],[0,0,-.9]],[et(.08,.4,6),t.bone,[-.74,2.08,.02],[0,0,.9]],[et(.045,.17,5),t.bone,[.16,1.955,.59],[Math.PI,0,0]],[et(.05,.2,5),t.bone,[.06,1.95,.6],[Math.PI,0,0]],[et(.05,.2,5),t.bone,[-.06,1.95,.6],[Math.PI,0,0]],[et(.045,.17,5),t.bone,[-.16,1.955,.59],[Math.PI,0,0]],[et(.04,.16,5),t.bone,[.14,1.98,.52],[.15,0,0]],[et(.04,.16,5),t.bone,[-.14,1.98,.52],[.15,0,0]]])),n.add(Xt([[Ge(.082),t.eye,[.15,2.145,.5],[0,0,0],[1.1,.72,.55]],[Ge(.082),t.eye,[-.15,2.145,.5],[0,0,0],[1.1,.72,.55]]]));const s=f=>Xt([[Et(.3),t.dark,[f*.04,.08,0],[0,0,0],[1.2,.78,1.02]],[Ut(.17,.21,.64,7),t.body,[f*.02,-.32,0]],[Et(.18),t.body,[f*.02,-.64,.03]],[Ut(.13,.18,.66,7),t.body,[f*.02,-.89,.29],[-.82,0,0]],[Et(.2),t.body,[f*.04,-1.12,.54],[0,0,0],[1.05,.9,1.18]],[et(.085,.42,6),t.bone,[f*.12,.3,0],[0,0,-f*.82]],[et(.055,.3,5),t.bone,[f*.04-.11,-1.25,.67],[-1.3,0,0]],[et(.055,.32,5),t.bone,[f*.04,-1.27,.69],[-1.3,0,0]],[et(.055,.3,5),t.bone,[f*.04+.11,-1.25,.67],[-1.3,0,0]]]),r=s(1);r.position.set(.61,1.85,.04);const a=s(-1);a.position.set(-.61,1.85,.04),n.add(r,a);const o=f=>Xt([[Ut(.2,.17,.5,7),t.body,[f*.02,-.25,.02]],[Et(.17),t.body,[f*.02,-.51,.05]],[Ut(.13,.17,.5,7),t.body,[f*.02,-.76,0],[.08,0,0]],[Y(.3,.17,.48),t.dark,[f*.02,-.968,.14]],[et(.065,.22,5),t.bone,[f*.02+.08,-.97,.4],[1.35,0,0]],[et(.065,.22,5),t.bone,[f*.02-.08,-.97,.4],[1.35,0,0]]]),l=o(1);l.position.set(.27,1.04,0);const c=o(-1);c.position.set(-.27,1.04,0),n.add(l,c);const h=En(n,i.glow,16747058,[0,2.14,.6],.95,.5),u=En(r,i.glow,16734746,[.04,-1.35,.75],1.25,.95);return u.visible=!1,{model:n,armR:r,armL:a,legR:l,legL:c,glow:h,charge:u,mats:t,flash:e,armsBase:-.38,armSpread:.42,legSwing:.72,bob:.055}}function e_(i){const{mats:t,flash:e}=oa({body:{color:4136994,emissive:3934725,intensity:.85},dark:{color:1773075,emissive:852484,intensity:.6},bone:{color:13215358,emissive:2363400,intensity:.35},hot:{color:16742948,basic:!0},eye:{color:16761404,basic:!0}}),n=new Te;n.add(Xt([[Et(.52),t.body,[0,.93,-.05],[0,0,0],[.86,.8,1.66]],[Et(.48),t.body,[0,1,.48],[0,0,0],[.96,.92,1.02]],[Ut(.22,.3,.56,7),t.body,[0,1.08,.82],[1.05,0,0]],[Li(.33),t.body,[0,1.13,1.1],[0,0,0],[1.06,.9,1.15]],[Y(.3,.2,.44),t.body,[0,1.09,1.42],[.05,0,0]],[Et(.14),t.body,[.23,1.33,.98],[0,0,0],[.72,1.35,.9]],[Et(.14),t.body,[-.23,1.33,.98],[0,0,0],[.72,1.35,.9]],[Ut(.09,.15,.62,6),t.body,[0,1.04,-1],[-1.05,0,0]],[Ut(.045,.09,.42,6),t.body,[0,1.3,-1.38],[-.65,0,0]],[Et(.28),t.body,[.4,.98,.6],[0,0,0],[.7,1,1.05]],[Et(.28),t.body,[-.4,.98,.6],[0,0,0],[.7,1,1.05]]])),n.add(Xt([[Y(.28,.1,.42),t.dark,[0,.86,1.37],[.22,0,0]],[Y(.32,.24,.55),t.dark,[0,.86,.56],[0,0,0]],[Y(.36,.24,.55),t.dark,[0,.87,-.66],[0,0,0]],[Y(.2,.06,.34),t.hot,[0,.985,1.4],[.05,0,0]]])),n.add(Xt([[et(.11,.5,5),t.bone,[0,1.42,.42],[-.5,0,0],[.8,1,.55]],[et(.13,.58,5),t.bone,[0,1.44,.12],[-.6,0,0],[.8,1,.55]],[et(.12,.52,5),t.bone,[0,1.4,-.18],[-.72,0,0],[.8,1,.55]],[et(.1,.44,5),t.bone,[0,1.31,-.46],[-.82,0,0],[.8,1,.55]],[et(.08,.38,5),t.bone,[0,1.2,-.72],[-.95,0,0],[.8,1,.55]],[et(.11,.46,5),t.bone,[.24,1.48,.92],[-.45,0,-.38]],[et(.11,.46,5),t.bone,[-.24,1.48,.92],[-.45,0,.38]],[et(.05,.2,5),t.bone,[.12,1,1.62],[Math.PI,0,0]],[et(.055,.24,5),t.bone,[.18,1.03,1.48],[Math.PI,0,0]],[et(.055,.24,5),t.bone,[-.18,1.03,1.48],[Math.PI,0,0]],[et(.05,.2,5),t.bone,[-.12,1,1.62],[Math.PI,0,0]],[et(.045,.18,5),t.bone,[.12,.93,1.58],[0,0,0]],[et(.045,.18,5),t.bone,[-.12,.93,1.58],[0,0,0]]])),n.add(Xt([[Ge(.078),t.eye,[.18,1.2,1.32],[0,0,0],[1.1,.72,.62]],[Ge(.078),t.eye,[-.18,1.2,1.32],[0,0,0],[1.1,.72,.62]],[Ge(.055),t.hot,[.24,1.13,1.17]],[Ge(.055),t.hot,[-.24,1.13,1.17]],[Ge(.075),t.hot,[0,1.5,-1.58]]]));const s=(u,f,d)=>Xt([[Ut(.13,.17,.44,6),t.body,[0,-.22,.01],[.1,0,0]],[Et(.13),t.body,[0,-.44,.04]],[Ut(.075,.11,.42,6),t.body,[0,-.64,0],[-.16,0,0]],[Et(.15),t.dark,[0,-.83,.1],[0,0,0],[1,.62,1.42]],[et(.05,.22,5),t.bone,[.07,-.86,.31],[1.4,0,0]],[et(.05,.22,5),t.bone,[-.07,-.86,.31],[1.4,0,0]]]),r=s();r.position.set(.38,.87,.58);const a=s();a.position.set(-.38,.87,.58);const o=s();o.position.set(.4,.87,-.62);const l=s();l.position.set(-.4,.87,-.62),n.add(r,a,o,l);const c=En(n,i.glow,16742952,[0,1.18,1.42],1.15,.48),h=En(n,i.glow,16734744,[0,1,1.6],.75,.7);return{model:n,legFR:r,legFL:a,legBR:o,legBL:l,glow:c,mawGlow:h,charge:h,mats:t,flash:e,biped:!1}}function n_(i){const{mats:t,flash:e}=oa({body:{color:5057576,emissive:2491908,intensity:.7},armor:{color:4865338,emissive:1312262,intensity:.5},dark:{color:1839637,emissive:590339,intensity:.5},bone:{color:14071692,emissive:2035207,intensity:.35},eye:{color:16757306,basic:!0},core:{color:16734746,basic:!0}}),n=new Te;n.add(Xt([[Li(.95),t.body,[0,2.34,0],[.05,0,0],[1.14,1.02,.88]],[Et(.72),t.body,[0,1.95,.26],[0,0,0],[1,.84,.86]],[Ut(.35,.46,.36,8),t.body,[0,3.22,.12]],[Et(.37),t.body,[0,3.52,.28],[0,0,0],[1.05,.92,1.05]],[Et(.52),t.body,[1.02,2.86,0],[0,0,0],[1.05,.96,1]],[Et(.52),t.body,[-1.02,2.86,0],[0,0,0],[1.05,.96,1]]])),n.add(Xt([[Li(.66),t.armor,[0,2.62,.48],[0,0,0],[1.25,.74,.55]],[Et(.58),t.armor,[0,2.88,-.38],[0,0,0],[1.25,.82,.72]],[Et(.44),t.armor,[1.18,3.1,-.02],[0,0,0],[1.15,.62,1.12]],[Et(.44),t.armor,[-1.18,3.1,-.02],[0,0,0],[1.15,.62,1.12]],[Et(.58),t.armor,[0,1.4,0],[0,0,0],[1.18,.55,.9]],[Y(.76,.15,.34),t.armor,[0,3.64,.52],[.15,0,0]],[Y(.5,.82,.32),t.armor,[0,2.28,.74],[.08,0,0],[1,1,.7]],[Y(.48,.22,.4),t.dark,[0,3.27,.47],[.14,0,0]],[Y(.3,.26,.15),t.dark,[0,1.06,.35],[.1,0,0]],[Et(.58),t.dark,[1.08,2.62,.02],[0,0,0],[.95,.7,.95]],[Et(.58),t.dark,[-1.08,2.62,.02],[0,0,0],[.95,.7,.95]]])),n.add(Xt([[et(.18,1.05,7),t.bone,[.43,3.78,.18],[.24,0,-.82]],[et(.18,1.05,7),t.bone,[-.43,3.78,.18],[.24,0,.82]],[et(.12,.6,6),t.bone,[.52,3.57,0],[.4,0,-1.14]],[et(.12,.6,6),t.bone,[-.52,3.57,0],[.4,0,1.14]],[et(.09,.4,6),t.bone,[0,3.86,.32],[-.1,0,0]],[et(.15,.7,6),t.bone,[1.38,3.52,0],[0,0,-.52]],[et(.15,.7,6),t.bone,[-1.38,3.52,0],[0,0,.52]],[et(.11,.5,6),t.bone,[1.08,3.58,-.1],[-.15,0,-.18]],[et(.11,.5,6),t.bone,[-1.08,3.58,-.1],[-.15,0,.18]],[et(.15,.62,6),t.bone,[0,3.2,-.72],[-.85,0,0]],[et(.16,.68,6),t.bone,[0,2.85,-.92],[-.95,0,0]],[et(.14,.58,6),t.bone,[0,2.45,-.92],[-1.05,0,0]],[et(.11,.46,6),t.bone,[0,2.08,-.8],[-1.12,0,0]],[et(.075,.38,6),t.bone,[.23,3.42,.63],[.15,0,.12]],[et(.075,.38,6),t.bone,[-.23,3.42,.63],[.15,0,-.12]],[et(.055,.22,5),t.bone,[.11,3.41,.66],[.08,0,0]],[et(.055,.22,5),t.bone,[-.11,3.41,.66],[.08,0,0]]])),n.add(Xt([[Ge(.085),t.eye,[.17,3.57,.62],[0,0,0],[1.15,.72,.6]],[Ge(.085),t.eye,[-.17,3.57,.62],[0,0,0],[1.15,.72,.6]],[Et(.26,1),t.core,[0,2.62,.82],[0,0,0],[1.05,1.15,.6]],[Eh(.1),t.core,[0,3.72,.7]]]));const s=d=>Xt([[Ut(.31,.39,.94,8),t.body,[0,-.46,0]],[Et(.35),t.body,[0,-.94,.02]],[Ut(.29,.4,.92,8),t.body,[d*.05,-1.29,.13],[-.24,0,0]],[Ut(.39,.45,.44,8),t.armor,[d*.05,-1.28,.13],[-.24,0,0]],[Et(.47),t.body,[d*.06,-1.66,.28],[0,0,0],[1.05,1,1.06]],[Et(.3),t.armor,[d*.1,-1.5,.1],[0,0,0],[1.25,.75,1.1]],[et(.09,.36,6),t.bone,[d*.06-.22,-1.72,.7],[-1.5,0,0]],[et(.09,.38,6),t.bone,[d*.06,-1.74,.73],[-1.5,0,0]],[et(.09,.36,6),t.bone,[d*.06+.22,-1.72,.7],[-1.5,0,0]]]),r=s(1);r.position.set(1.1,2.78,.02);const a=s(-1);a.position.set(-1.1,2.78,.02),n.add(r,a);const o=d=>Xt([[Ut(.35,.31,.64,8),t.body,[0,-.31,0]],[Et(.31),t.armor,[0,-.61,.14],[0,0,0],[1,.85,.9]],[Ut(.28,.37,.64,8),t.body,[0,-.94,0],[.07,0,0]],[Y(.54,.27,.8),t.dark,[0,-1.19,.16]],[et(.1,.34,6),t.bone,[.16,-1.2,.62],[1.4,0,0]],[et(.1,.34,6),t.bone,[-.16,-1.2,.62],[1.4,0,0]]]),l=o();l.position.set(.52,1.33,0);const c=o();c.position.set(-.52,1.33,0),n.add(l,c);const h=En(n,i.glow,16738850,[0,3.57,.72],1.15,.5),u=En(n,i.glow,16730646,[0,2.62,1.04],1.9,.6),f=En(r,i.glow,16734744,[.06,-1.95,.72],1.3,.85);return f.visible=!1,{model:n,armR:r,armL:a,legR:l,legL:c,glow:h,coreGlow:u,charge:f,mats:t,flash:e,armsBase:-.14,armSpread:.26,legSwing:.42,bob:.035}}function Eh(i){return new ra(i,0)}function Uc(i){const t=[[0,0,0],[i*1.5,1.25,-.25],[i*3.2,2.15,-.5],[i*2.95,.95,-.68],[i*4.15,.5,-.5],[i*2.85,-.15,-.76],[i*3.55,-.95,-.55],[i*2.2,-.62,-.76],[i*2.6,-1.65,-.5],[i*1.42,-.95,-.7],[i*1,-.28,-.45],[0,-.5,0]],e=[];for(let r=1;r<t.length-1;r++)e.push(0,r,r+1);const n=new Float32Array(e.length*3);for(let r=0;r<e.length;r++){const a=t[e[r]];n[r*3]=a[0],n[r*3+1]=a[1],n[r*3+2]=a[2]}const s=new Ae;return s.setAttribute("position",new Ee(n,3)),s.setAttribute("uv",new Ee(new Float32Array(n.length/3*2),2)),s.computeVertexNormals(),s}function i_(i){const{mats:t,flash:e}=oa({body:{color:4857896,emissive:3278602,intensity:.8},armor:{color:3810857,emissive:1443078,intensity:.6},trim:{color:10512942,emissive:5909002,intensity:.8},dark:{color:1510417,emissive:524804,intensity:.6},bone:{color:15125150,emissive:2363912,intensity:.35},wing:{color:5642014,emissive:4851720,intensity:.8,extra:{side:sn}},eye:{color:16762954,basic:!0},core:{color:16730646,basic:!0}}),n=new Te;n.add(Xt([[Li(1.12),t.body,[0,3.32,0],[.04,0,0],[1.08,1.14,.86]],[Et(.85),t.body,[0,2.8,.3],[0,0,0],[1,.9,.88]],[Ut(.4,.52,.42,8),t.body,[0,4.46,.12]],[Li(.5),t.body,[0,4.92,.3],[0,0,0],[1.06,.94,1.08]],[Et(.68),t.body,[1.28,3.95,0],[0,0,0],[1,.92,.96]],[Et(.68),t.body,[-1.28,3.95,0],[0,0,0],[1,.92,.96]]])),n.add(Xt([[Li(.8),t.armor,[0,3.66,.56],[0,0,0],[1.26,.8,.56]],[Et(.78),t.armor,[0,3.95,-.48],[0,0,0],[1.3,.9,.82]],[Et(.62),t.armor,[1.46,4.16,-.04],[0,0,0],[1.18,.66,1.1]],[Et(.62),t.armor,[-1.46,4.16,-.04],[0,0,0],[1.18,.66,1.1]],[Et(.72),t.armor,[0,1.94,0],[0,0,0],[1.18,.58,.9]],[Y(.86,.17,.36),t.armor,[0,5.06,.58],[.15,0,0]],[Y(.62,.22,.46),t.dark,[0,4.62,.5],[.14,0,0]],[Y(.34,.34,.16),t.dark,[0,1.5,.42],[.1,0,0]],[Y(.4,.8,.2),t.armor,[.62,1.6,.32],[.08,0,.2]],[Y(.4,.8,.2),t.armor,[-.62,1.6,.32],[.08,0,-.2]],[Y(.86,.08,.34),t.dark,[0,2.2,.72]],[Y(.66,.08,.3),t.dark,[0,2.62,.82]],[Y(.5,.08,.26),t.dark,[0,3.02,.9]]])),n.add(Xt([[Cr(.74,.065),t.trim,[0,4.38,.14],[Math.PI/2-.14,0,0],[1.05,1,.82]],[Y(1,.1,.18),t.trim,[0,3.98,.86]],[Y(.7,.09,.16),t.trim,[0,3.44,.88]],[Y(.36,.16,.22),t.trim,[0,2.05,.66]],[Y(1.12,.13,1.42),t.trim,[1.46,4.42,-.04],[0,0,-.16]],[Y(1.12,.13,1.42),t.trim,[-1.46,4.42,-.04],[0,0,.16]],[et(.12,.72,6),t.trim,[0,5.48,.36],[-.08,0,0]],[et(.11,.64,6),t.trim,[.28,5.42,.3],[-.08,0,-.32]],[et(.11,.64,6),t.trim,[-.28,5.42,.3],[-.08,0,.32]],[et(.1,.56,6),t.trim,[.5,5.3,.2],[-.08,0,-.62]],[et(.1,.56,6),t.trim,[-.5,5.3,.2],[-.08,0,.62]],[Cr(.47,.055),t.trim,[0,5.22,.3],[Math.PI/2-.15,0,0]]])),n.add(Xt([[et(.23,1.5,7),t.bone,[.55,5.25,.12],[.22,0,-.72]],[et(.23,1.5,7),t.bone,[-.55,5.25,.12],[.22,0,.72]],[et(.14,.98,6),t.bone,[.63,5.02,-.06],[.38,0,-1.06]],[et(.14,.98,6),t.bone,[-.63,5.02,-.06],[.38,0,1.06]],[et(.09,.5,6),t.bone,[.4,5,.34],[.2,0,-1.35]],[et(.09,.5,6),t.bone,[-.4,5,.34],[.2,0,1.35]],[et(.19,.95,6),t.bone,[1.76,4.7,-.04],[0,0,-.52]],[et(.19,.95,6),t.bone,[-1.76,4.7,-.04],[0,0,.52]],[et(.14,.72,6),t.bone,[1.38,4.82,-.1],[-.12,0,-.16]],[et(.14,.72,6),t.bone,[-1.38,4.82,-.1],[-.12,0,.16]],[et(.13,.64,6),t.bone,[1.94,4.38,.22],[.2,0,-1.12]],[et(.13,.64,6),t.bone,[-1.94,4.38,.22],[.2,0,1.12]],[et(.18,.78,6),t.bone,[0,4.32,-.98],[-.85,0,0]],[et(.19,.84,6),t.bone,[0,3.9,-1.16],[-.95,0,0]],[et(.17,.74,6),t.bone,[0,3.42,-1.12],[-1.04,0,0]],[et(.14,.62,6),t.bone,[0,2.95,-.98],[-1.1,0,0]],[et(.11,.5,6),t.bone,[0,2.5,-.82],[-1.16,0,0]],[et(.085,.44,6),t.bone,[.3,4.78,.72],[.12,0,.12]],[et(.085,.44,6),t.bone,[-.3,4.78,.72],[.12,0,-.12]],[et(.06,.26,5),t.bone,[.15,4.77,.72],[.06,0,0]],[et(.06,.26,5),t.bone,[-.15,4.77,.72],[.06,0,0]],[et(.05,.2,5),t.bone,[.38,4.95,.68],[Math.PI,0,0]],[et(.05,.2,5),t.bone,[-.38,4.95,.68],[Math.PI,0,0]]])),n.add(Xt([[Ge(.1),t.eye,[.22,4.98,.74],[0,0,0],[1.15,.7,.6]],[Ge(.1),t.eye,[-.22,4.98,.74],[0,0,0],[1.15,.7,.6]],[Ge(.06),t.eye,[.36,5.08,.66]],[Ge(.06),t.eye,[-.36,5.08,.66]],[Ge(.07),t.core,[.5,4.72,.7]],[Ge(.07),t.core,[-.5,4.72,.7]],[Et(.33,1),t.core,[0,3.64,.92],[0,0,0],[1.08,1.2,.62]],[Eh(.14),t.core,[0,5.38,.68]]]));const s=v=>Xt([[Ut(.4,.5,1.2,8),t.body,[0,-.6,0]],[Et(.45),t.body,[0,-1.2,.02]],[Ut(.37,.52,1.16,8),t.body,[v*.06,-1.68,.16],[-.23,0,0]],[Ut(.49,.57,.56,8),t.armor,[v*.06,-1.66,.16],[-.23,0,0]],[Cr(.52,.06),t.trim,[v*.06,-1.42,.08],[.1,0,0]],[Cr(.54,.06),t.trim,[v*.06,-1.9,.24],[-.23,0,0]],[Et(.6),t.body,[v*.08,-2.22,.36],[0,0,0],[1.05,1,1.1]],[Et(.4),t.armor,[v*.1,-2.05,.15],[0,0,0],[1.3,.72,1.1]],[et(.11,.52,6),t.bone,[v*.08-.28,-2.34,.9],[-1.5,0,0]],[et(.11,.56,6),t.bone,[v*.08,-2.36,.94],[-1.5,0,0]],[et(.11,.52,6),t.bone,[v*.08+.28,-2.34,.9],[-1.5,0,0]],[et(.13,.6,6),t.bone,[v*.5,-1.1,0],[0,0,-v*1]]]),r=s(1);r.position.set(1.42,3.96,.02);const a=s(-1);a.position.set(-1.42,3.96,.02),n.add(r,a);const o=v=>Xt([[Ut(.45,.39,.86,8),t.body,[0,-.42,0]],[Et(.4),t.armor,[0,-.85,.2],[0,0,0],[1,.95,.85]],[Y(.44,.38,.2),t.trim,[0,-.85,.46],[.15,0,0]],[Ut(.35,.47,.92,8),t.body,[0,-1.27,0],[.08,0,0]],[Y(.64,.34,1.02),t.dark,[0,-1.68,.2]],[Y(.66,.13,.34),t.trim,[0,-1.62,.62]],[et(.13,.44,6),t.bone,[.2,-1.68,.78],[1.4,0,0]],[et(.13,.44,6),t.bone,[-.2,-1.68,.78],[1.4,0,0]]]),l=o();l.position.set(.64,1.85,0);const c=o();c.position.set(-.64,1.85,0),n.add(l,c);const h=Xt([[Uc(-1),t.wing]]);h.position.set(-1,4.55,-.6);const u=Xt([[Uc(1),t.wing]]);u.position.set(1,4.55,-.6),h.rotation.y=.34,u.rotation.y=-.34,n.add(h,u);const f=En(n,i.glow,16742954,[0,4.98,.86],1.9,.55),d=En(n,i.glow,16727570,[0,3.64,1.14],2.9,.62),_=En(r,i.glow,16734744,[.08,-2.55,.95],2.1,.95);return _.visible=!1,{model:n,armR:r,armL:a,legR:l,legL:c,wingL:h,wingR:u,glow:f,coreGlow:d,charge:_,mats:t,flash:e,armsBase:-.12,armSpread:.22,legSwing:.34,bob:.05}}function Cr(i,t){return new aa(i,t,6,14)}const qa=Math.PI*2,ai=(i,t,e)=>Math.max(t,Math.min(e,i)),me=(i,t,e)=>i+(t-i)*e,In=i=>1-Math.pow(1-ai(i,0,1),3),Fs=i=>(i=ai(i,0,1),i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2);function s_(i){i=ai(i,0,1);const t=1.70158;return 1+(t+1)*Math.pow(i-1,3)+t*Math.pow(i-1,2)}function r_(i,t,e){let n=(t-i)%qa;return n>Math.PI&&(n-=qa),n<-Math.PI&&(n+=qa),i+n*ai(e,0,1)}const Th={imp:{name:"Бес",hp:58,speed:5.15,radius:.6,height:2.35,centerY:1.35,hitRadius:.88,headY:1.95,score:100,attackRange:17,meleeRange:2.65,meleeDmg:11,rangedDmg:15,fireSpeed:20,cooldown:1.65,build:t_,deathDur:1.45,scale:.94,spawnDur:.85},hound:{name:"Гончая",hp:38,speed:7.4,radius:.68,height:1.75,centerY:1,hitRadius:.95,headY:1.25,score:80,meleeRange:2.7,meleeDmg:10,cooldown:1.05,build:e_,deathDur:1.25,scale:.95,spawnDur:.7},brute:{name:"Громила",hp:330,speed:2.95,radius:1.05,height:4.4,centerY:2.25,hitRadius:1.65,headY:3.22,score:400,slamRange:4.5,slamRadius:4.9,slamDmg:26,cooldown:2.1,build:n_,deathDur:2.1,scale:.94,spawnDur:1.2},boss:{name:"Владыка Бездны",hp:2500,speed:2.3,radius:1.65,height:6.1,centerY:3.3,hitRadius:2.5,headY:4.55,score:5e3,slamRange:6.7,slamRadius:7,slamDmg:32,rangedDmg:18,cooldown:1.55,build:i_,deathDur:3.2,scale:1.04,spawnDur:2.2}};class Ah{constructor(t,e,n,s,r={}){this.game=t,this.type=e,this.def=Th[e],this.isBoss=e==="boss";const a=t.diff;this.maxHp=Math.round(this.def.hp*(this.isBoss?1:a.hp)),this.hp=this.maxHp,this.speed=this.def.speed*(this.isBoss?1:a.speed),this.radius=this.def.radius,this.pos=new D(n,0,s);const o=this.def.build(t.tex);this.rig=o,this.model=o.model,this.model.rotation.order="YXZ",this.scale=this.def.scale,this.model.position.set(n,.02,s),this.model.scale.setScalar(this.scale),t.scene.add(this.model),this.yaw=Math.atan2(t.player.pos.x-n,t.player.pos.z-s),this.model.rotation.y=this.yaw,this.state=r.instant?"chase":"spawn",this.stateT=0,this.spawnDur=this.def.spawnDur,this.time=Math.random()*10,this.walkPhase=Math.random()*6,this.moveBlend=0,this.cooldown=.7+Math.random()*.8,this.decisionT=.2+Math.random()*.2,this.attackKind=null,this.attackT=0,this.windup=.4,this.recover=.35,this.hitDone=!1,this.lungeDir={x:0,z:1},this.hurtT=0,this.deathT=0,this.removeMe=!1,this.los=!1,this.losT=Math.random()*.1,this.summonIndex=0,this.bossPhase2=!1,this.trailT=0,this.radiusJitter=.9+Math.random()*.2,this.restoreFlash(),this.isBoss&&t.state!=="menu"&&(this.model.rotation.y=0,this.yaw=0)}get alive(){return this.state!=="dying"&&!this.removeMe}flash(){this.hurtT=.085;for(const t of this.rig.flash)t.mat.emissive.setHex(16767152),t.mat.emissiveIntensity=1.35}restoreFlash(){for(const t of this.rig.flash)t.mat.emissive.setHex(t.emissive),t.mat.emissiveIntensity=t.intensity}hasLOS(t,e=!1){const n=e?this.def.headY+.5:Math.min(this.def.centerY+.25,this.def.height-.5);return this.game.world.losClear(this.pos.x,n,this.pos.z,t.pos.x,Di+(this.isBoss?-.2:0),t.pos.z)}startAttack(t){this.state="attack",this.attackKind=t,this.attackT=0,this.hitDone=!1;const e=this.type;if(e==="imp")this.windup=t==="fire"?.5:.28,this.recover=t==="fire"?.32:.36;else if(e==="hound"){if(this.windup=t==="lunge"?.27:.22,this.recover=t==="lunge"?.5:.48,t==="lunge"){const n=this.game.player.pos,s=n.x-this.pos.x,r=n.z-this.pos.z,a=Math.hypot(s,r)||1;this.lungeDir.x=s/a,this.lungeDir.z=r/a}}else e==="brute"?(this.windup=.82,this.recover=.66):t==="fan"?(this.windup=.72,this.recover=.55):t==="slam"?(this.windup=.92,this.recover=.72):(this.windup=1.15,this.recover=.85);(t==="fire"||t==="fan")&&(this.rig.charge.visible=!0,this.game.audio.enemyCast(this.isBoss?"boss":"imp"))}chooseAttack(t,e,n){const s=this.def,r=this.type;if(!(this.cooldown>0)){if(r==="imp")t<s.meleeRange?this.startAttack("claw"):t<s.attackRange&&n?this.startAttack("fire"):this.decisionT=.14;else if(r==="hound")t>1.6&&t<9.5&&n?this.startAttack("lunge"):t<s.meleeRange?this.startAttack("bite"):this.decisionT=.1;else if(r==="brute")t<s.slamRange?this.startAttack("slam"):this.decisionT=.12;else if(r==="boss"){const a=[.7,.4];if(this.summonIndex<a.length&&this.hp/this.maxHp<=a[this.summonIndex]){this.summonIndex++,this.startAttack("summon");return}t<s.slamRange?this.startAttack("slam"):n&&t<60?this.startAttack("fan"):this.decisionT=.1}}}executeAttack(t){const e=this.def,n=this.game.diff,s=t.pos.x-this.pos.x,r=t.pos.z-this.pos.z,a=Math.hypot(s,r),o=this.attackKind,l=this.game;if(this.type==="imp")if(o==="fire"){const c=this.pos.x+Math.sin(this.yaw)*.95,h=1.55+(this.model.position.y-.02),u=this.pos.z+Math.cos(this.yaw)*.95,f=t.pos.x,d=1.15,_=t.pos.z,v=Math.hypot(f-c,d-h,_-u)||1,m=e.fireSpeed;l.spawnEnemyFireball(c,h,u,(f-c)/v*m,(d-h)/v*m+1.2,(_-u)/v*m,e.rangedDmg*n.dmg,"imp"),this.rig.charge.visible=!1}else a<e.meleeRange+.55&&l.damagePlayer(e.meleeDmg*n.dmg,"Бес"),l.meleeFX(this,"claw");else if(this.type==="hound")o==="lunge"?a<2.9?l.damagePlayer(e.meleeDmg*n.dmg,"Гончая"):l.meleeFX(this,"miss"):(a<e.meleeRange+.5&&l.damagePlayer(e.meleeDmg*n.dmg,"Гончая"),l.meleeFX(this,"bite"));else if(this.type==="brute")l.slamFX(this.pos.x,this.pos.z,e.slamRadius,16738852),a<e.slamRadius+.35&&l.damagePlayer(e.slamDmg*n.dmg,"Громила");else if(this.type==="boss")if(o==="fan"){this.rig.charge.visible=!1;const c=this.bossPhase2?7:5,h=.62,u=this.pos.x+Math.sin(this.yaw)*1.4,f=3.9,d=this.pos.z+Math.cos(this.yaw)*1.4,_=Math.atan2(t.pos.x-u,t.pos.z-d);for(let v=0;v<c;v++){const m=_+(v/(c-1)-.5)*h,p=17.5,M=Math.sin(m),y=Math.cos(m),x=Math.hypot(t.pos.x-u,1.1-f,t.pos.z-d)*.015;l.spawnEnemyFireball(u,f,d,M*p,(1.15-f)/Math.max(1.5,x*18)*p*.5,y*p,e.rangedDmg*n.dmg,"boss")}l.addShake(.32)}else o==="slam"?(l.slamFX(this.pos.x,this.pos.z,e.slamRadius,16730652),a<e.slamRadius+.5&&l.damagePlayer(e.slamDmg*n.dmg,"Владыка Бездны")):(this.rig.charge.visible=!1,l.summonMinions(this))}updateAttack(t,e,n){this.attackT+=t;const s=this.attackKind;this.isBoss&&!this.bossPhase2&&this.hp/this.maxHp<.5&&(this.bossPhase2=!0,this.game.audio.bossRoar(),this.game.addShake(.6),this.game.showToast("ЯРОСТЬ БЕЗДНЫ","Владыка призвал пламя Пекла","danger"),this.cooldown=0),this.hitDone||(this.type==="hound"&&s==="lunge"&&this.attackT>this.windup*.45&&(this.game.world.resolveMove(this.pos,this.lungeDir.x*17.5*t,this.lungeDir.z*17.5*t,this.radius),this.trailT-=t,this.trailT<=0&&(this.trailT=.035,this.game.particles.burst(this.pos.x,.35,this.pos.z,2,{speed:1.6,up:1.4,color:[1,.35,.1],life:.4,size:.42,gravity:.5,floor:.04}))),this.attackT>=this.windup&&(this.hitDone=!0,this.executeAttack(e))),this.hitDone&&this.attackT>=this.windup+this.recover&&(this.state="chase",this.attackKind=null,this.rig.charge.visible=!1,this.cooldown=this.def.cooldown*(.78+Math.random()*.32),this.isBoss&&(this.cooldown*=this.bossPhase2?.72:.9),this.decisionT=.08)}updateChase(t,e,n,s,r,a){if(this.def,this.cooldown<=0&&(this.decisionT-=t,this.decisionT<=0&&this.chooseAttack(n,e,a),this.state!=="chase"))return 0;let o,l;n>.001?(o=s/n,l=r/n):(o=0,l=0);let c=o,h=l;if(!a||n>22){const A=this.game.world.flowDir(this.pos.x,this.pos.z,e.pos.x,e.pos.z);a&&n<26?(c=o*.72+A.x*.28,h=l*.72+A.z*.28):(c=A.x,h=A.z)}const u=Math.hypot(c,h)||1;c/=u,h/=u;const f=this.type==="hound"||this.isBoss?this.radius+.5:this.radius+.85;let d=this.speed*this.radiusJitter;this.isBoss&&(d*=this.bossPhase2?1.22:1);let _=0,v=0;n>f&&(_=c*d*t,v=h*d*t);const m=this.game.enemies;for(let A=0;A<m.length;A++){const C=m[A];if(C===this||!C.alive)continue;const R=this.pos.x-C.pos.x,L=this.pos.z-C.pos.z,E=R*R+L*L,b=this.radius+C.radius+.2;if(E>1e-4&&E<b*b){const P=Math.sqrt(E),k=(b-P)/b;_+=R/P*k*5.2*t,v+=L/P*k*5.2*t}}(_!==0||v!==0)&&this.game.world.resolveMove(this.pos,_,v,this.radius);const p=this.pos.x-e.pos.x,M=this.pos.z-e.pos.z,y=Math.hypot(p,M)||1,x=this.radius+.48;if(y<x){const A=x-y;this.game.world.resolveMove(this.pos,p/y*A,M/y*A,this.radius)}return Math.hypot(_,v)>.002?d:0}faceTowards(t,e,n,s=9){const r=t-this.pos.x,a=e-this.pos.z;if(Math.abs(r)+Math.abs(a)<.001)return;const o=Math.atan2(r,a);this.yaw=r_(this.yaw,o,n*s)}applyPose(t,e){const n=this.rig,s=e>.4?1:0;this.moveBlend+=(s-this.moveBlend)*Math.min(1,t*9);const r=this.moveBlend,a=this.type==="hound"?11.5:this.isBoss?3:this.type==="brute"?4.4:8.8;this.walkPhase+=t*(1.3+r*a);let o=0,l=0,c=n.armsBase+Math.sin(this.walkPhase)*n.armSpread*r,h=n.armsBase-Math.sin(this.walkPhase)*n.armSpread*r,u=this.isBoss?-.2:-.13,f=this.isBoss?.2:.13,d=Math.sin(this.walkPhase)*n.legSwing*r,_=-Math.sin(this.walkPhase)*n.legSwing*r;if(this.state==="attack"&&this.attackKind){const v=this.attackT,m=this.windup,p=this.attackKind;if(this.type==="imp"||this.type==="brute"||this.isBoss){if(p==="fire"||p==="fan"||p==="summon"){const M=In(v/m),y=v>m?In((v-m)/.14):0,x=v>m+.14?Fs((v-m-.14)/Math.max(.01,this.recover-.14)):0;if(p==="summon")c=me(c,-1.35,M)-.25*Math.sin(v*14),h=me(h,-1.35,M)-.25*Math.sin(v*14),u=-me(.13,1.05,M),f=me(.13,1.05,M),o=Math.sin(ai(v/(m+this.recover),0,1)*Math.PI)*.65,l=-.08*M;else{const A=p==="fan"?-2.5:-2.42,C=p==="fan"?-.95:-.78;let R=me(n.armsBase,A,M),L=me(n.armsBase,p==="fan"?-2.25:-.62,M);y>0&&(R=me(A,C,y),L=me(p==="fan"?-2.25:-.62,p==="fan"?-.9:n.armsBase,y),l=.09*y),x>0&&(R=me(C,n.armsBase,x),L=me(p==="fan"?-.9:n.armsBase,n.armsBase,x),l=.09*(1-x)),c=R,h=L,this.isBoss&&p==="fan"&&(u=-.35,f=.35)}}else if(p==="slam"){const M=In(v/m),y=v>m?In((v-m)/.12):0,x=v>m+.12?Fs((v-m-.12)/Math.max(.01,this.recover-.12)):0;let A=me(n.armsBase,-2.62,M);y>0&&(A=me(-2.62,-.12,y)),x>0&&(A=me(-.12,n.armsBase,x)),c=A,h=A,u=-.3-M*.1,f=.3+M*.1,o=M*(this.isBoss?.45:.28)*(1-y*.8),l=.06*M+.16*y*(1-x),d=-.2*M*(1-y),_=-.2*M*(1-y)}else if(p==="claw"){const M=In(v/m),y=v>m?In((v-m)/.1):0,x=v>m+.1?Fs((v-m-.1)/Math.max(.01,this.recover-.1)):0;let A=me(n.armsBase,-2.25,M);y>0&&(A=me(-2.25,-.55,y)),x>0&&(A=me(-.55,n.armsBase,x)),c=A,u=-.13-M*.45+y*.5,h=me(n.armsBase,-.75,M*(1-x)),l=.1*(y*(1-x))}}}if(this.model.position.y=.02+Math.abs(Math.sin(this.walkPhase))*n.bob*r+o,this.model.rotation.y=this.yaw,this.model.rotation.x=l,this.model.rotation.z=0,n.biped===!1){const v=.68*r,m=this.walkPhase;n.legFR.rotation.x=Math.sin(m)*v,n.legBL.rotation.x=Math.sin(m)*v,n.legFL.rotation.x=-Math.sin(m)*v,n.legBR.rotation.x=-Math.sin(m)*v,this.model.position.y=.02+Math.abs(Math.sin(m*2))*.045*r;let p=0,M=0;if(this.state==="attack"&&this.attackKind){const y=this.attackT,x=this.windup;if(this.hitDone){const A=ai((y-x)/this.recover,0,1);M=me(-.12,0,Fs(A)),p=me(.12,0,Fs(A))*(1-A)}else{const A=In(y/x);M=.22*A,p=-.16*A,n.legFR.rotation.x=-.3*A,n.legFL.rotation.x=-.3*A,n.legBR.rotation.x=.35*A,n.legBL.rotation.x=.35*A}}this.model.position.y+=p,this.model.rotation.x=M,this.model.rotation.z=Math.sin(this.walkPhase)*.035*r;return}if(n.armR.rotation.x=c,n.armL.rotation.x=h,n.armR.rotation.z=u,n.armL.rotation.z=f,n.legR.rotation.x=d,n.legL.rotation.x=_,this.isBoss){const v=Math.sin(this.time*2.6)*.15+(this.state==="attack"&&this.attackKind==="summon"?.45:0);n.wingL.rotation.z=-(.14+v),n.wingR.rotation.z=.14+v,n.wingL.rotation.x=Math.sin(this.time*1.7)*.06,n.wingR.rotation.x=Math.sin(this.time*1.7)*.06}if(n.charge&&n.charge.visible){const v=1+.22*Math.sin(this.time*30);n.charge.scale.setScalar((this.isBoss?2.1:this.type==="brute"?1.3:1.25)*v*(.6+.6*In(this.attackT/Math.max(.01,this.windup))))}}update(t,e){if(this.state==="dying"){this.updateDeath(t);return}this.time+=t,this.hurtT>0&&(this.hurtT-=t,this.hurtT<=0&&this.restoreFlash());const n=e.pos.x-this.pos.x,s=e.pos.z-this.pos.z,r=Math.hypot(n,s);if(this.state==="spawn"){this.stateT+=t;const l=ai(this.stateT/this.spawnDur,0,1),c=Math.max(.01,s_(l))*this.scale;this.model.scale.setScalar(c),this.faceTowards(e.pos.x,e.pos.z,t,4),this.model.rotation.y=this.yaw,l>=1&&(this.state="chase",this.model.scale.setScalar(this.scale));return}this.losT-=t,this.losT<=0&&(this.losT=.12+Math.random()*.08,this.losCached=this.hasLOS(e,this.isBoss));const a=this.losCached;this.cooldown>0&&(this.cooldown-=t);let o=0;this.state==="chase"?(o=this.updateChase(t,e,r,n,s,a),this.faceTowards(e.pos.x,e.pos.z,t,this.type==="hound"?10:7)):this.state==="attack"&&(this.type==="hound"&&this.attackKind==="lunge"||this.faceTowards(e.pos.x,e.pos.z,t,this.isBoss?2.6:6),this.updateAttack(t,e,r)),this.applyPose(t,o),this.isBoss&&(this.model.position.y+=.03+Math.sin(this.time*1.4)*.05)}updateDeath(t){this.deathT+=t;const e=this.def.deathDur,n=ai(this.deathT/e,0,1),s=In(n);this.isBoss?(this.model.position.y=.02-Math.max(0,n-.45)*.9,this.model.rotation.x=-Math.min(.55,s*.55),this.model.rotation.z=Math.sin(this.deathT*13)*.035*(1-n),this.rig.wingL&&(this.rig.wingL.rotation.z=-.14-s*.5,this.rig.wingR.rotation.z=.14+s*.5)):this.type==="hound"?(this.model.rotation.z=me(0,1.42,s),this.model.rotation.x=0,this.model.position.y=.02-Math.max(0,n-.5)*.5):(this.model.rotation.x=me(0,-1.38,s),this.model.position.y=.02-Math.max(0,n-.45)*.7,this.rig.armR&&(this.rig.armR.rotation.x=me(this.rig.armR.rotation.x,-.1,Math.min(1,t*8)),this.rig.armL.rotation.x=me(this.rig.armL.rotation.x,-.1,Math.min(1,t*8)))),n>=1&&(this.removeMe=!0)}takeDamage(t,e,n={}){if(this.state==="dying"||this.removeMe)return{dealt:0,killed:!1};let s=t;this.state==="spawn"&&this.type==="boss"&&(s*=.5);const r=Math.min(this.hp,s);if(this.hp-=s,this.flash(),e&&this.type!=="boss"){const o=this.type==="hound"?.22:this.type==="imp"?.13:.035;this.game.world.resolveMove(this.pos,e.x*o,e.z*o,this.radius)}let a=!1;return this.hp<=0&&(this.hp=0,a=!0,this.die(e,n)),{dealt:r,killed:a}}die(t,e){this.state!=="dying"&&(this.state="dying",this.deathT=0,this.rig.charge.visible=!1,this.deathDir=t,this.game.onEnemyKilled(this,e))}dispose(){this.game.scene.remove(this.model),bh(this.model)}}const a_=Math.PI*2;function Nc(i,t=1,e=.22,n=.075){return[[Y(.3*t,n*t,.035),i,[0,0,e*t]],[Y(n*t,.3*t,.035),i,[0,0,e*t]],[Y(.3*t,n*t,.035),i,[0,0,-e*t]],[Y(n*t,.3*t,.035),i,[0,0,-e*t]],[Y(n*t,.3*t,.03),i,[0,.2*t,0]],[Y(.3*t,n*t,.03),i,[0,.2*t,0]]]}const rl={health_small:{color:5767062,glow:3014522,label:"+15 ЗДОРОВЬЯ",apply(i){return i.hp>=i.maxHp?!1:(i.hp=Math.min(i.maxHp,i.hp+15),!0)},build(i){const t=Qe(14674399,1849894,.5),e=Ai(4652938),n=Qe(2306088);return Xt([[Y(.62,.4,.46),t],[Y(.66,.09,.5),n,[0,.2,0]],[Y(.26,.09,.08),n,[0,.28,0]],[Y(.12,.06,.05),e,[0,.12,.235]],...Nc(e,1,.24)])}},health_large:{color:5767062,glow:3014522,label:"+35 ЗДОРОВЬЯ",apply(i){return i.hp>=i.maxHp?!1:(i.hp=Math.min(i.maxHp,i.hp+35),!0)},build(i){const t=Qe(2062924,932390,.9),e=Ai(6487968),n=Qe(1319965),s=Qe(9345696);return Xt([[Y(.8,.55,.56),t],[Y(.84,.1,.6),s,[0,.28,0]],[Y(.32,.1,.09),n,[0,.37,0]],[Y(.1,.2,.6),n,[.28,.02,0]],...Nc(e,1.35,.29,.085)])}},armor:{color:6015231,glow:3123455,label:"+25 БРОНИ",apply(i){return i.armor>=i.maxArmor?!1:(i.armor=Math.min(i.maxArmor,i.armor+25),!0)},build(i){const t=Qe(2646412,805496,1),e=Qe(11125974,1652810,.6),n=Ai(7331071);return Xt([[Wa(.42),t,[0,0,0],[0,0,0],[.98,1.2,.42]],[Wa(.44),e,[0,.02,.02],[0,0,0],[.74,.92,.4]],[Wa(.44),t,[0,.02,.07],[0,0,0],[.62,.8,.38]],[Et(.14,1),n,[0,.04,.26],[0,0,0],[1,1.25,.5]],[Y(.3,.08,.12),e,[0,.42,0]],[Y(.34,.08,.12),e,[0,-.42,0]]])}},shells:{color:16756810,glow:16742954,label:"+12 КАРТЕЧИ",apply(i){const t=i.weapons[0];return t.reserve>=t.maxReserve?!1:(t.reserve=Math.min(t.maxReserve,t.reserve+12),!0)},build(i){const t=Qe(7217176,2755078,.6),e=Ai(15181370),n=Qe(12855582,4852744,.8),s=Qe(15250509,5913104,.7),r=[[Y(.72,.3,.44),t],[Y(.76,.07,.48),e,[0,.1,0]],[Y(.3,.06,.1),Qe(14275266),[0,.2,0]]],a=[-.27,-.135,0,.135,.27];for(const o of a)r.push([Ut(.058,.058,.34,7),n,[o,.31,0]]),r.push([Ut(.064,.064,.075,7),s,[o,.125,0]]);return Xt(r)}},cells:{color:6548223,glow:2214143,label:"+35 ЯЧЕЕК",apply(i){const t=i.weapons[1];return t.reserve>=t.maxReserve?!1:(t.reserve=Math.min(t.maxReserve,t.reserve+35),!0)},build(i){const t=Qe(2370618,661030,.7),e=Ai(3530239),n=Ai(10482943);return Xt([[Ut(.2,.22,.72,8),t],[Ut(.23,.23,.1,8),t,[0,.32,0]],[Ut(.23,.23,.1,8),t,[0,-.32,0]],[ni(.215,.04,6,12),e,[0,.17,0],[Math.PI/2,0,0]],[ni(.22,.04,6,12),e,[0,-.02,0],[Math.PI/2,0,0]],[ni(.215,.04,6,12),e,[0,-.2,0],[Math.PI/2,0,0]],[Ut(.11,.11,.74,8),n,[0,0,0]],[Y(.34,.14,.08),t,[0,.37,0]]])}}};class al{constructor(t,e,n,s,r={}){this.game=t,this.type=e,this.def=rl[e],this.pos=new D(n,0,s),this.ttl=r.ttl??1/0,this.age=0,this.phase=Math.random()*a_,this.collected=!1,this.spawnT=0;const a=new Te;this.group=a,a.position.set(n,.82,s);const o=this.def.build(t.tex);a.add(o),this.mesh=o;const l=new gn({map:t.tex.glow,color:this.def.glow,transparent:!0,opacity:.42,blending:Le,depthWrite:!1,fog:!1});this.glow=new Bn(l),this.glow.scale.set(2.5,2.5,1),a.add(this.glow);const c=new ke({color:this.def.glow,transparent:!0,opacity:.085,blending:Le,depthWrite:!1,side:sn,fog:!1}),h=new kt(new zn(.08,.5,4.6,10,1,!0),c);h.position.y=1.7,a.add(h),this.pillar=h,a.scale.setScalar(.01),t.scene.add(a)}update(t){this.age+=t,this.spawnT=Math.min(1,this.spawnT+t*2.6);const e=this.spawnT,n=1+1.70158*Math.pow(e-1,3)+1.70158*Math.pow(e-1,2);this.group.scale.setScalar(Math.max(.01,e<1?n:1)),this.group.position.y=.84+Math.sin(this.age*2.2+this.phase)*.11,this.group.rotation.y+=t*1.55,this.glow.material.opacity=.36+.12*Math.sin(this.age*3.4+this.phase),this.pillar.material.opacity=.06+.035*Math.sin(this.age*2.6+this.phase),this.ttl!==1/0&&this.age>this.ttl&&(this.collected=!0)}canPickup(t){if(this.collected||(this.group.position.x-t.pos.x)**2+(this.group.position.z-t.pos.z)**2>1.65*1.65)return!1;const n={hp:t.hp,armor:t.armor,weapons:t.weapons.map(s=>({reserve:s.reserve,maxReserve:s.maxReserve}))};return this.def.apply(n)}collect(t){return this.def.apply(t)?(this.collected=!0,!0):!1}dispose(){this.game.scene.remove(this.group),bh(this.group),this.glow.material&&this.glow.material.dispose(),this.pillar.geometry&&this.pillar.geometry.dispose(),this.pillar.material&&this.pillar.material.dispose()}}class o_{constructor(t=1100){this.max=t,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.p=new Array(t);for(let n=0;n<t;n++)this.p[n]=null;this.cursor=0,this.activeCount=0;const e=new Ae;e.setAttribute("position",new Ee(this.pos,3)),e.setAttribute("aColor",new Ee(this.col,3)),e.setAttribute("aSize",new Ee(this.size,1)),e.setAttribute("aAlpha",new Ee(this.alpha,1)),e.boundingSphere=new Ss(new D,500),this.material=new _n({uniforms:{uProj:{value:420}},vertexShader:`
        attribute float aSize;
        attribute vec3 aColor;
        attribute float aAlpha;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uProj;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * uProj / max(0.3, -mv.z), 1.0, 190.0);
          gl_Position = projectionMatrix * mv;
          vColor = aColor;
          vAlpha = aAlpha;
        }`,fragmentShader:`
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float a = smoothstep(0.5, 0.0, d);
          a *= a;
          gl_FragColor = vec4(vColor * vAlpha * a * 1.9, 1.0);
        }`,transparent:!0,depthWrite:!1,blending:Le}),this.points=new Mg(e,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geo=e}setProjection(t){this.material.uniforms.uProj.value=t}spawn(t){const e=this.cursor;this.cursor=(this.cursor+1)%this.max;const n=t.life??.8,s=t.color||[1,.5,.2];this.p[e]={x:t.x,y:t.y,z:t.z,vx:t.vx??0,vy:t.vy??0,vz:t.vz??0,life:n,maxLife:n,size:t.size??.2,endSize:t.endSize??0,r:s[0],g:s[1],b:s[2],alpha:t.alpha??1,gravity:t.gravity??0,drag:t.drag??.6,floor:t.floor??-999}}burst(t,e,n,s,r={}){const a=r.speed??5,o=r.up??0,l=r.color||[1,.5,.15],c=r.colors;for(let h=0;h<s;h++){const u=Math.random()*Math.PI*2,f=(Math.random()-.25)*Math.PI,d=a*(.25+Math.random()*.95),_=c?c[Math.floor(Math.random()*c.length)]:l,v=r.spread??0;this.spawn({x:t+(Math.random()-.5)*v,y:e+(Math.random()-.5)*v,z:n+(Math.random()-.5)*v,vx:Math.cos(u)*Math.cos(f)*d+(r.vx??0),vy:Math.sin(f)*d+o+(r.vy??0),vz:Math.sin(u)*Math.cos(f)*d+(r.vz??0),life:(r.life??.7)*(.55+Math.random()*.8),size:(r.size??.2)*(.6+Math.random()*.8),endSize:r.endSize??0,color:_,alpha:r.alpha??1,gravity:r.gravity??-8,drag:r.drag??.8,floor:r.floor??.03})}}update(t){let e=0;for(let n=0;n<this.max;n++){const s=this.p[n];if(!s){this.alpha[n]=0,this.size[n]=0;continue}if(s.life-=t,s.life<=0){this.p[n]=null,this.alpha[n]=0,this.size[n]=0;continue}e++;const r=Math.exp(-s.drag*t);s.vx*=r,s.vz*=r,s.vy=s.vy*Math.exp(-s.drag*.55*t)+s.gravity*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<s.floor&&(s.y=s.floor,s.vy=-s.vy*.28,s.vx*=.6,s.vz*=.6);const a=s.life/s.maxLife,o=n*3;this.pos[o]=s.x,this.pos[o+1]=s.y,this.pos[o+2]=s.z,this.col[o]=s.r,this.col[o+1]=s.g,this.col[o+2]=s.b,this.size[n]=(s.endSize??0)+(s.size-(s.endSize??0))*a,this.alpha[n]=s.alpha*Math.min(1,a*2.4)}this.activeCount=e,this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0}}const Fi=[[1,.82,.3],[1,.48,.12],[1,.24,.05],[.95,.12,.03]],l_=[[1,.16,.08],[.72,.05,.04],[1,.38,.14],[.5,.02,.02]],Rh=[[.25,.85,1],[.55,.95,1],[.15,.45,1],[.85,1,1]],Yr=8,ui={recruit:{key:"recruit",label:"СТАЖЁР",desc:"Для первого спуска в Пекло",hp:.82,dmg:.68,speed:.88,score:.8,spawn:.85},veteran:{key:"veteran",label:"ВЕТЕРАН",desc:"Честный бой. Картечь решает",hp:1,dmg:1,speed:1,score:1,spawn:1},nightmare:{key:"nightmare",label:"КОШМАР",desc:"Они быстрее. Они злее. Ты — нет",hp:1.24,dmg:1.38,speed:1.08,score:1.6,spawn:1.15}},c_=[{id:"shotgun",name:"ДРОБОВИК «МОЛОТ»",short:"МОЛОТ",ammoLabel:"КАРТЕЧЬ",magSize:6,cooldown:.78,auto:!1,reloadDur:1.85,pellets:9,pelletDmg:11,spread:.064,range:72},{id:"plasma",name:"ПЛАЗМЕР «ЖНЕЦ»",short:"ЖНЕЦ",ammoLabel:"ПЛАЗМА",magSize:50,cooldown:.105,auto:!0,reloadDur:1.6,pelletDmg:23,spread:.009,projectileSpeed:82,range:85}],Kr=[{title:"ПЕРВАЯ КРОВЬ",sub:"Бесы почуяли твой запах",groups:[{type:"imp",count:6,portals:["north","east","west"],interval:.55,delay:.2}]},{title:"ГОНЧИЕ АДА",sub:"Они быстрее, чем кажутся",groups:[{type:"imp",count:5,portals:["north","west","east"],interval:.5,delay:.2},{type:"hound",count:4,portals:["east","west","north"],interval:.36,delay:3.2}]},{title:"ТЯЖЁЛАЯ ПОСТУПЬ",sub:"Громила идёт за тобой",groups:[{type:"imp",count:5,portals:["east","west","north"],interval:.52,delay:.2},{type:"hound",count:4,portals:["north","east"],interval:.38,delay:3},{type:"brute",count:1,portals:["north"],interval:1,delay:5.4}]},{title:"РОЙ",sub:"Не дай окружить себя",groups:[{type:"hound",count:8,portals:["north","east","west","south"],interval:.3,delay:.2},{type:"imp",count:6,portals:["east","west","north"],interval:.55,delay:3.2}]},{title:"ОСАДА",sub:"Два громилы ломают круг",groups:[{type:"brute",count:2,portals:["north","south"],interval:1.6,delay:.5},{type:"imp",count:6,portals:["east","west","north"],interval:.52,delay:1.4},{type:"hound",count:4,portals:["east","west"],interval:.36,delay:5}]},{title:"ЖАТВА",sub:"Врата изрыгают легион",groups:[{type:"imp",count:10,portals:["north","east","west","south"],interval:.45,delay:.2},{type:"hound",count:5,portals:["east","west"],interval:.36,delay:4},{type:"brute",count:2,portals:["north","south"],interval:1.6,delay:5.6}]},{title:"ПОСЛЕДНИЙ РУБЕЖ",sub:"Ад бросает в бой всё, что у него есть",groups:[{type:"imp",count:10,portals:["east","west","north","south"],interval:.42,delay:.2},{type:"hound",count:6,portals:["north","south","east"],interval:.34,delay:3.8},{type:"brute",count:3,portals:["north","east","west"],interval:1.5,delay:5.6}]},{title:"ВЛАДЫКА БЕЗДНЫ",sub:"Архидемон вышел из своих врат",boss:!0,groups:[{type:"imp",count:4,portals:["west","east"],interval:.55,delay:.3},{type:"hound",count:4,portals:["east","west"],interval:.4,delay:.6},{type:"boss",count:1,portals:["north"],interval:1,delay:2.2}]}],h_=[["health_large",-35,0],["health_small",35,0],["armor",0,-33],["shells",-8,0],["cells",8,0],["health_small",-30,28],["cells",30,28],["shells",-22,26],["armor",0,22]],u_=[["health_large",34,28],["health_small",-34,-28],["shells",-28,28],["cells",28,28],["armor",0,26],["shells",28,-28],["cells",-28,-28],["health_small",0,13]],Ch="hellbreach.best.v1",Ph="hellbreach.settings.v1";function ko(){return{diff:"veteran",sens:1,volume:.82,music:.58,muted:!1}}function f_(){try{const i=JSON.parse(localStorage.getItem(Ph)||"null");if(i&&typeof i=="object")return{...ko(),...i}}catch{}return ko()}function ti(i){try{localStorage.setItem(Ph,JSON.stringify(i))}catch{}}function Lh(){try{const i=JSON.parse(localStorage.getItem(Ch)||"null");if(i&&typeof i.score=="number")return i}catch{}return null}function d_(i){try{localStorage.setItem(Ch,JSON.stringify(i))}catch{}}function ci(i){return Math.round(i).toString().replace(/\B(?=(\d{3})+(?!\d))/g," ")}function la(i){i=Math.max(0,Math.floor(i));const t=Math.floor(i/60),e=i%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function fi(i){return String(i).padStart(2,"0")}const De=(i,t,e)=>Math.max(t,Math.min(e,i)),p_=i=>1-Math.pow(1-De(i,0,1),3),m_=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],g_=i=>"#"+(i>>>0).toString(16).padStart(6,"0"),nt=i=>document.getElementById(i),wi=i=>new Promise(t=>setTimeout(t,i));function __(i){return String(Math.max(0,Math.round(i))).padStart(6,"0").replace(/\B(?=(\d{3})+(?!\d))/g," ")}const v_=[[1,.82,.45],[1,.5,.15],[.9,.3,.1]],O={game:nt("game"),loading:nt("loading"),loadingFill:nt("loading-fill"),loadingSub:nt("loading-sub"),hud:nt("hud"),menu:nt("menu"),pause:nt("pause"),end:nt("end"),settingsModal:nt("settings-modal"),helpModal:nt("help-modal"),btnStart:nt("btn-start"),btnHelp:nt("btn-help"),btnSettings:nt("btn-settings"),diffRow:nt("diff-row"),btnHudPause:nt("btn-hud-pause"),btnResume:nt("btn-resume"),btnPauseSettings:nt("btn-pause-settings"),btnPauseHelp:nt("btn-pause-help"),btnPauseRestart:nt("btn-pause-restart"),btnPauseMenu:nt("btn-pause-menu"),btnAgain:nt("btn-again"),btnEndMenu:nt("btn-end-menu"),btnSettingsClose:nt("btn-settings-close"),btnSettingsDone:nt("btn-settings-done"),btnSettingsDefaults:nt("btn-settings-defaults"),btnHelpClose:nt("btn-help-close"),setSens:nt("set-sens"),setSensVal:nt("set-sens-val"),setVolume:nt("set-volume"),setVolumeVal:nt("set-volume-val"),setMusic:nt("set-music"),setMusicVal:nt("set-music-val"),setMute:nt("set-mute"),hudWaveNum:nt("hud-wave-num"),hudWaveName:nt("hud-wave-name"),hudStatus:nt("hud-status"),waveMeterFill:nt("wave-meter-fill"),hudScore:nt("hud-score"),hudTime:nt("hud-time"),hudKills:nt("hud-kills"),hudCombo:nt("hud-combo"),bossBar:nt("boss-bar"),bossFill:nt("boss-fill"),bossPhase:nt("boss-phase"),crosshair:nt("crosshair"),hitmarker:nt("hitmarker"),damageDir:nt("damage-dir"),pickupFeed:nt("pickup-feed"),reloadHint:nt("reload-hint"),hudHp:nt("hud-hp"),hpFill:nt("hp-fill"),hudArmor:nt("hud-armor"),armorFill:nt("armor-fill"),statHealth:nt("stat-health"),statArmor:nt("stat-armor"),hudWeaponName:nt("hud-weapon-name"),hudAmmoLabel:nt("hud-ammo-label"),hudAmmo:nt("hud-ammo"),hudReserve:nt("hud-reserve"),reloadFill:nt("reload-fill"),hudSigil:nt("hud-sigil"),waveBanner:nt("wave-banner"),wbSide:nt("wb-side"),wbNum:nt("wb-num"),wbTitle:nt("wb-title"),wbSub:nt("wb-sub"),toast:nt("toast"),toastTitle:nt("toast-title"),toastSub:nt("toast-sub"),pauseWave:nt("pause-wave"),pauseScore:nt("pause-score"),pauseTime:nt("pause-time"),endEyebrow:nt("end-eyebrow"),endTitle:nt("end-title"),endSub:nt("end-sub"),endScore:nt("end-score"),endDiff:nt("end-diff"),endWave:nt("end-wave"),endKills:nt("end-kills"),endAcc:nt("end-acc"),endTime:nt("end-time"),endCombo:nt("end-combo"),endBest:nt("end-best"),bestScore:nt("best-score"),bestMeta:nt("best-meta"),fxDamage:nt("fx-damage"),fxLowhp:nt("fx-lowhp"),touchStick:nt("touch-stick"),touchKnob:nt("touch-knob"),touchLook:nt("touch-look"),weaponSlots:Array.from(document.querySelectorAll(".weapon-slot")),diffBtns:Array.from(document.querySelectorAll("#diff-row .diff-btn")),touchBtns:Array.from(document.querySelectorAll(".tbtn"))},x_=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window&&(navigator.maxTouchPoints||0)>0&&!(typeof window.matchMedia=="function"&&window.matchMedia("(pointer: fine)").matches);let wn=!!x_;wn&&document.body.classList.add("is-touch");let Gt=f_();ui[Gt.diff]||(Gt.diff="veteran");const M_=new kg,g={state:"loading",diff:ui[Gt.diff]||ui.veteran,renderer:null,scene:null,camera:null,tex:null,world:null,particles:null,weapons:null,audio:M_,player:null,enemies:[],pickups:[],fireballs:[],shots:[],tracers:[],resupplyPickups:[],stats:{score:0,kills:0,shots:0,hits:0,time:0,comboCount:0,comboTimer:0,bestCombo:1},wave:{index:-1,title:"",sub:"",queue:[],t:0,started:!1,active:!1,introT:0,interT:0,killed:0,spawned:0,isBoss:!1},ending:null,time:0,clock:0,waveKills:0,lockFailed:!1,locked:!1,ignoreUnlock:!1,lockTimer:0,lookDX:0,lookDY:0,pitchKick:0,yawKick:0,fovKick:0,shake:0,hitmarkerT:0,damageDirT:0,crosshairKickT:0,damageFlash:0,deathT:0,heartT:.4,pumpAt:0,lastHurtSfx:-10,lastFireballSfx:-10,lastFbHitSfx:-10,lastPlasmaHitSfx:-10,bannerTimer:0,toastTimer:0,menuAngle:0,touchFire:!1,mouseFire:!1},Ce=new Set,Nn={x:0,y:0};let Ke=null;const Pr={};function is(i,t){O.loadingFill&&(O.loadingFill.style.width=i+"%"),O.loadingSub&&t&&(O.loadingSub.textContent=t)}function Ve(){const i=g.audio;if(i.ctx)i.ctx.state==="suspended"&&i.ctx.resume().catch(()=>{});else{i.muted=!!Gt.muted;try{i.init()}catch{}rs()}}function rs(){const i=g.audio;i.setVolume(Gt.volume),i.setMusicVolume(Gt.music),!!i.muted!=!!Gt.muted&&i.toggleMute(),i.updateMusicGain()}function Dh(){for(const i of O.diffBtns){const t=i.dataset.diff===Gt.diff;i.classList.toggle("active",t),i.setAttribute("aria-pressed",t?"true":"false")}}function vs(){O.setSens.value=String(Gt.sens),O.setSensVal.textContent=Number(Gt.sens).toFixed(2),O.setVolume.value=String(Math.round(Gt.volume*100)),O.setVolumeVal.textContent=String(Math.round(Gt.volume*100)),O.setMusic.value=String(Math.round(Gt.music*100)),O.setMusicVal.textContent=String(Math.round(Gt.music*100));const i=!!Gt.muted;O.setMute.setAttribute("aria-checked",i?"true":"false");const t=O.setMute.querySelector(".toggle-text");t&&(t.textContent=i?"ВЫКЛ":"ВКЛ"),Dh()}function Ih(){const i=Lh();if(i&&i.score>0){O.bestScore.textContent=ci(i.score);const t=ui[i.diff]||ui.veteran;O.bestMeta.textContent=`${t.label} · ВОЛНА ${fi(i.wave||1)} · ${la(i.time||0)} · ${ci(i.kills||0)} УБИТО`}else O.bestScore.textContent="— — —",O.bestMeta.textContent="Рекорд ещё не установлен"}function di(i,t){i&&(i.classList.toggle("hidden",t),i.setAttribute("aria-hidden",t?"true":"false"))}function ol(){for(const i of[O.hud,O.menu,O.pause,O.end,O.settingsModal,O.helpModal])di(i,!0);Ke=null}function Lr(i){const t=i==="settings-modal"?O.settingsModal:O.helpModal;Ke=i,i==="settings-modal"&&vs(),di(t,!1)}function kn(){if(!Ke)return;const i=Ke==="settings-modal"?O.settingsModal:O.helpModal;di(i,!0),Ke=null}function pi(i,t,e="info"){O.toastTitle.textContent=i,O.toastSub.textContent=t,O.toast.className=`toast ${e} show`,clearTimeout(g.toastTimer),g.toastTimer=setTimeout(()=>O.toast.classList.remove("show"),2900)}function y_(i,t){const e=document.createElement("div");e.className="feed-item",e.style.setProperty("--c",g_(t));const n=document.createElement("i"),s=document.createElement("span");for(s.textContent=i,e.append(n,s),O.pickupFeed.appendChild(e);O.pickupFeed.children.length>5;)O.pickupFeed.removeChild(O.pickupFeed.firstChild);setTimeout(()=>e.classList.add("out"),1900),setTimeout(()=>{e.parentNode&&e.parentNode.removeChild(e)},2350)}function S_(i,t){O.wbSide.textContent=t.boss?"ФИНАЛ":"ВОЛНА",O.wbNum.textContent=fi(i),O.wbTitle.textContent=t.title,O.wbSub.textContent=t.sub,O.waveBanner.classList.toggle("boss",!!t.boss),O.waveBanner.classList.add("show"),clearTimeout(g.bannerTimer),g.bannerTimer=setTimeout(()=>O.waveBanner.classList.remove("show"),3500)}const $r={ready:!1,geo:null,core:null,glow:null,fireGeo:null,fireCore:{},fireGlow:{}};function b_(){const i=O.game,t=new gg({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1});t.setClearColor(328452,1),t.autoClear=!1,t.outputColorSpace=Pe,g.renderer=t,g.scene=new _h,g.camera=new Ye(74,window.innerWidth/Math.max(1,window.innerHeight),.08,520),g.camera.rotation.order="YXZ",g.scene.add(g.camera)}function w_(){if($r.ready)return;const i=$r;i.geo=new _s(.17,10,8),i.core=new ke({color:10483455}),i.glow=new gn({map:g.tex.glow,color:3591423,transparent:!0,opacity:.95,blending:Le,depthWrite:!1,fog:!1}),i.fireGeo=new _s(.2,9,7),i.fireCore.imp=new ke({color:16761418}),i.fireCore.boss=new ke({color:16738858}),i.fireGlow.imp=new gn({map:g.tex.glow,color:16742946,transparent:!0,opacity:.95,blending:Le,depthWrite:!1,fog:!1}),i.fireGlow.boss=new gn({map:g.tex.glow,color:16726548,transparent:!0,opacity:.95,blending:Le,depthWrite:!1,fog:!1}),i.ready=!0}function ll(){const i=c_.map((t,e)=>({def:t,index:e,mag:t.magSize,reserve:e===0?36:100,maxReserve:e===0?60:250,reloading:!1,reloadT:0,reloadDur:t.reloadDur,cooldown:0}));return{pos:new D(0,0,24),vx:0,vz:0,vy:0,jumpY:0,grounded:!0,sprinting:!1,yaw:0,pitch:0,hp:100,maxHp:100,armor:0,maxArmor:100,weapons:i,cur:0,dead:!1,bobT:0,bobAmt:0,landKick:0,stepT:0,lavaAcc:0}}function E_(){for(const i of g.fireballs)g.scene.remove(i.group);g.fireballs.length=0;for(const i of g.shots)g.scene.remove(i.group);g.shots.length=0;for(const i of g.tracers)g.scene.remove(i.line),i.line.geometry.dispose(),i.line.material.dispose();g.tracers.length=0}function Uh(){for(const i of g.enemies)i.dispose();g.enemies.length=0;for(const i of g.pickups)i.dispose();if(g.pickups.length=0,g.resupplyPickups.length=0,E_(),g.world){for(const i of g.world.fx)g.world.scene.remove(i.mesh),i.mesh.material.dispose(),i.mesh.geometry.dispose();g.world.fx.length=0}if(g.particles)for(let i=0;i<g.particles.max;i++)g.particles.p[i]=null;Ce.clear(),g.touchFire=!1,g.mouseFire=!1,g.ending=null,g.lookDX=0,g.lookDY=0,g.pitchKick=0,g.yawKick=0,g.fovKick=0,g.shake=0,g.hitmarkerT=0,g.damageDirT=0,g.crosshairKickT=0,g.damageFlash=0,g.deathT=0,O.hitmarker.classList.remove("show","head","kill"),O.damageDir.classList.remove("show"),g.waveKills=0}function Nh(i){g.menuAngle+=i*.075;const t=g.camera;t.position.set(17.2,4.25+Math.sin(g.menuAngle*.9)*.25,9.8),t.lookAt(-2.5+Math.sin(g.menuAngle)*1.6,3.05,-15)}function js(i){O.game.style.cursor=i?"none":"crosshair"}function ca(i=!0){if(document.pointerLockElement){i&&(g.ignoreUnlock=!0);try{document.exitPointerLock()}catch{}}}function cl(){if(wn)return;const i=g.renderer.domElement;if(document.pointerLockElement!==i){try{const t=i.requestPointerLock&&i.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{g.lockFailed=!0})}catch{g.lockFailed=!0}clearTimeout(g.lockTimer),g.lockTimer=setTimeout(()=>{g.state==="playing"&&document.pointerLockElement!==i&&(g.lockFailed=!0)},650)}}function Zr(){Ve(),ca(!0),Uh(),g.state="menu",g.weapons.setVisible(!1),js(!1),g.player=ll(),ol(),di(O.menu,!1),g.audio.setPaused(!1),g.audio.setMode("menu"),Ih(),vs(),g.menuAngle=.9,Nh(0)}function cs(){Ve(),ca(!0),Uh(),kn(),g.diff=ui[Gt.diff]||ui.veteran,g.player=ll(),g.stats={score:0,kills:0,shots:0,hits:0,time:0,comboCount:0,comboTimer:0,bestCombo:1},g.time=0,g.wave={index:-1,title:Kr[0].title,sub:Kr[0].sub,queue:[],t:0,started:!1,active:!1,introT:.55,interT:0,killed:0,spawned:0,isBoss:!1},g.ending=null,g.waveKills=0,g.pumpAt=0,g.lockFailed=!1,g.heartT=.4,g.lastHurtSfx=-10,g.lastFireballSfx=-10,g.lastFbHitSfx=-10,g.lastPlasmaHitSfx=-10,g.damageFlash=0;for(const i of O.touchBtns)i.classList.remove("active","spin");for(let i=0;i<O.pickupFeed.children.length;i++)O.pickupFeed.children[i].style.display="none";O.pickupFeed.textContent="",O.waveBanner.classList.remove("show"),O.toast.classList.remove("show"),O.fxLowhp.classList.remove("show"),O.fxDamage.style.opacity="0";for(const[i,t,e]of h_){const n=new al(g,i,t,e,{ttl:1/0});g.pickups.push(n)}g.weapons.reset(),g.weapons.setVisible(!0),g.camera.fov=74,g.camera.updateProjectionMatrix(),O.reloadFill.style.width="0%",g.state="playing",ol(),di(O.hud,!1),js(!0),g.audio.setPaused(!1),g.audio.setMode("combat"),$h(),pi("СЕКТОР 13","Удержи арену. Восемь волн. Ни шагу назад.","info"),cl()}function Xs(){g.state!=="playing"||g.ending||g.player.dead||(g.state="paused",ca(!0),Ce.clear(),g.mouseFire=!1,g.touchFire=!1,g.weapons.setVisible(!1),js(!1),O.pauseWave.textContent=`${fi(Math.max(1,g.wave.index+1))} / ${fi(Yr)}`,O.pauseScore.textContent=ci(g.stats.score),O.pauseTime.textContent=la(g.stats.time),di(O.pause,!1),g.audio.setPaused(!0))}function hl(){g.state==="paused"&&(kn(),g.state="playing",di(O.pause,!0),g.weapons.setVisible(!0),js(!0),g.audio.setPaused(!1),Jr=performance.now(),cl())}function Fh(i){g.state="end",ca(!0),g.weapons.setVisible(!1),js(!1),g.audio.setPaused(!1),g.audio.setMode("silent"),ol();const t=g.stats,e=t.shots>0?Math.round(t.hits/t.shots*100):0,n=i?Yr:Math.max(1,g.wave.index+1),s=Math.max(0,Math.round(t.score));O.end.classList.toggle("defeat",!i),i?(O.endEyebrow.textContent="РИТУАЛ ЗАВЕРШЁН",O.endTitle.textContent="ПЕКЛО ПАЛО",O.endSub.textContent="Владыка Бездны повержен. Врата захлопнулись за твоей спиной."):(O.endEyebrow.textContent="СИГНАЛ ПОТЕРЯН",O.endTitle.textContent="ТЫ ПАЛ",O.endSub.textContent="Пепел твоей ярости развеян по Нижнему Кругу. Врата всё ещё открыты."),O.endScore.textContent=ci(s),O.endDiff.textContent=`${g.diff.label} ×${g.diff.score.toFixed(1)}`,O.endWave.textContent=`${fi(n)} / ${fi(Yr)}`,O.endKills.textContent=ci(t.kills),O.endAcc.textContent=`${e}%`,O.endTime.textContent=la(t.time),O.endCombo.textContent=`×${t.bestCombo.toFixed(1)}`;const r=Lh();s>0&&(!r||s>r.score)?(d_({score:s,wave:n,diff:Gt.diff,kills:t.kills,time:Math.round(t.time),victory:i}),O.endBest.textContent="НОВЫЙ РЕКОРД!"):r&&r.score>0?O.endBest.textContent=`ЛУЧШИЙ РЕЗУЛЬТАТ: ${ci(r.score)}`:O.endBest.textContent="",di(O.end,!1),O.fxLowhp.classList.remove("show"),O.fxDamage.style.opacity="0",Ih()}function Oh(i,t,e={}){const n=Th[i],r=(Bo.find(_=>_.id===t)||Bo[0]).spawn,a=Math.hypot(r.x,r.z)||1,o=-r.x/a,l=-r.z/a,c=-l,h=o;let u=r.x,f=r.z;for(let _=0;_<14;_++){const v=.4+Math.random()*2.8,m=(Math.random()*2-1)*3.4,p=r.x+o*v+c*m,M=r.z+l*v+h*m;if(g.world.isBlocked(p,M,n.radius+.2)||Math.hypot(p-g.player.pos.x,M-g.player.pos.z)<7+n.radius)continue;let y=!1;for(const x of g.enemies)if(x.alive&&Math.hypot(x.pos.x-p,x.pos.z-M)<n.radius+x.radius+.35){y=!0;break}if(!y){u=p,f=M;break}}const d=new Ah(g,i,u,f,e);return g.enemies.push(d),g.world.spawnRing(u,f,{scale:i==="boss"?5.6:i==="brute"?3.4:2.2,life:i==="boss"?1.5:.8,color:i==="boss"?16724508:16742958}),g.particles.burst(u,.35,f,i==="boss"?42:14,{speed:i==="boss"?7:3.4,up:2.6,colors:Fi,life:.7,size:i==="boss"?.5:.32,gravity:2,floor:.05,spread:.8}),i==="boss"&&(g.audio.setMode("boss"),pi("ВЛАДЫКА БЕЗДНЫ","Архидемон вышел из своих врат","danger")),d}function Bh(i,t,e){const n=new Ah(g,i,t,e,{});return g.enemies.push(n),g.wave.spawned++,g.world.spawnRing(t,e,{scale:2,life:.7,color:16734762}),g.particles.burst(t,.3,e,12,{speed:3.2,up:2.2,colors:Fi,life:.6,size:.3,gravity:2,drag:1.2,floor:.05,spread:.6}),n}g.summonMinions=i=>{g.audio.summon(),g.addShake(.35),g.world.spawnRing(i.pos.x,i.pos.z,{scale:4.6,life:.95,color:16728608}),g.particles.burst(i.pos.x,1.2,i.pos.z,34,{speed:6,up:2.5,colors:Fi,life:.8,size:.45,gravity:1.5,floor:.05,spread:1.2});const t=i.bossPhase2?3:2,e=i.bossPhase2?["imp","hound","imp"]:["imp","hound"];for(let n=0;n<t;n++){const s=i.yaw+n/t*Math.PI*2+Math.random()*.6;let r=i.pos.x+Math.sin(s)*4.4,a=i.pos.z+Math.cos(s)*4.4;g.world.isBlocked(r,a,.85)&&(r=i.pos.x+Math.sin(s)*3.4,a=i.pos.z+Math.cos(s)*3.4,g.world.isBlocked(r,a,.85))||Bh(e[n%e.length],r,a)}pi("СВИТА БЕЗДНЫ","Владыка призвал подкрепление","danger")};function Ho(i){const t=Kr[i-1];if(!t)return;const e=g.wave;e.index=i-1,e.title=t.title,e.sub=t.sub,e.isBoss=!!t.boss,e.queue=[];for(const n of t.groups)for(let s=0;s<n.count;s++)e.queue.push({t:n.delay+s*n.interval,type:n.type,portal:n.portals[s%n.portals.length]});e.queue.sort((n,s)=>n.t-s.t),e.t=0,e.spawned=0,e.killed=0,e.started=!0,e.active=!0,e.interT=0,S_(i,t),g.audio.waveHorn()}function T_(){for(let i=g.pickups.length-1;i>=0;i--){const t=g.pickups[i];t.isResupply&&(t.dispose(),g.pickups.splice(i,1))}g.resupplyPickups.length=0;for(const[i,t,e]of u_){const n=new al(g,i,t,e,{ttl:42});n.isResupply=!0,g.pickups.push(n),g.resupplyPickups.push(n),g.world.spawnRing(t,e,{scale:1.4,life:.75,color:rl[i].glow})}}function zh(){const i=g.wave;if(!i.active||(i.active=!1,g.ending))return;if(i.index>=Yr-1){fl();return}const t=Math.round(250*(i.index+1)*g.diff.score);g.stats.score+=t,g.audio.waveClear(),pi("ВОЛНА ОЧИЩЕНА",`Бонус +${ci(t)} · Арена сбрасывает припасы`,"good"),T_(),qh(),i.interT=4.8}function A_(i){const t=g.wave;if(!g.ending){if(!t.started){t.introT-=i,t.introT<=0&&Ho(1);return}if(t.active){for(t.t+=i;t.queue.length&&t.queue[0].t<=t.t;){const e=t.queue.shift();Oh(e.type,e.portal),t.spawned++}t.queue.length===0&&!g.enemies.some(e=>e.alive)&&zh()}else t.interT>0&&(t.interT-=i,t.interT<=0&&Ho(t.index+2))}}function kh(i,t,e,n=26){if(!rl[i])return null;const s=new al(g,i,t,e,{ttl:n});return g.pickups.push(s),s}function R_(i){const t=g.player;for(let e=g.pickups.length-1;e>=0;e--){const n=g.pickups[e];if(n.update(i),!t.dead&&!n.collected&&n.canPickup(t)&&n.collect(t)){g.audio.pickup(),y_(n.def.label,n.def.color);const s=n.group.position.x,r=n.group.position.z;g.particles.burst(s,1,r,12,{speed:2.6,up:1.6,color:m_(n.def.glow),life:.55,size:.26,gravity:1.2,drag:1.2,floor:.05,spread:.3}),g.world.spawnRing(s,r,{scale:1.35,life:.45,color:n.def.glow})}n.collected&&(n.dispose(),g.pickups.splice(e,1))}}function Hh(){return 1+Math.min(10,Math.max(0,g.stats.comboCount-1))*.1}function ha(){return g.player.weapons[g.player.cur]}function ul(){const i=g.player,t=Math.cos(i.pitch),e=Math.sin(i.pitch),n=Math.sin(i.yaw),s=Math.cos(i.yaw),r=-n*t,a=e,o=-s*t,l=s,c=0,h=-n,u=c*o-h*a,f=h*r-l*o,d=l*a-c*r;return{fx:r,fy:a,fz:o,rx:l,ry:c,rz:h,ux:u,uy:f,uz:d}}function Gh(i,t){g.hitmarkerT=t?.28:.13,O.hitmarker.classList.add("show"),O.hitmarker.classList.toggle("head",!!i&&!t),O.hitmarker.classList.toggle("kill",!!t),t?g.audio.killConfirm():g.audio.hit()}function Fc(i,t,e,n,s,r,a){const o=new Ae;o.setAttribute("position",new xe([i,t,e,n,s,r],3));const l=new xh({color:a,transparent:!0,opacity:.8,blending:Le,depthWrite:!1,fog:!1}),c=new vg(o,l);g.scene.add(c),g.tracers.push({line:c,t:.075,max:.075})}function C_(i){for(let t=g.tracers.length-1;t>=0;t--){const e=g.tracers[t];e.t-=i,e.t<=0?(g.scene.remove(e.line),e.line.geometry.dispose(),e.line.material.dispose(),g.tracers.splice(t,1)):e.line.material.opacity=e.t/e.max*.85}}function Vh(i,t,e,n,s,r,a){let o=null,l=a;for(const c of g.enemies){if(!c.alive)continue;const h=c.def.hitRadius,u=i-c.pos.x,f=t-c.def.centerY,d=e-c.pos.z,_=u*n+f*s+d*r,v=u*u+f*f+d*d-h*h,m=_*_-v;if(m<0)continue;const p=Math.sqrt(m);let M=-_-p;M<.05&&(M=-_+p),!(M<.05||M>l)&&(o=c,l=M)}return o?{enemy:o,t:l}:null}function Wh(i){const t=i.def,e=g.player,n=ul(),s=e.pos.x,r=Di+e.jumpY,a=e.pos.z,o=s+n.fx*.68+n.rx*.22-n.ux*.18,l=r+n.fy*.68+n.ry*.22-n.uy*.18,c=a+n.fz*.68+n.rz*.22-n.uz*.18;g.stats.shots++;const h=new Map;let u=!1,f=!1,d=!1;for(let _=0;_<t.pellets;_++){const v=Math.random()*Math.PI*2,m=Math.sqrt(Math.random())*t.spread,p=Math.cos(v)*m,M=Math.sin(v)*m;let y=n.fx+n.rx*p+n.ux*M,x=n.fy+n.ry*p+n.uy*M,A=n.fz+n.rz*p+n.uz*M;const C=Math.hypot(y,x,A)||1;y/=C,x/=C,A/=C;const R=g.world.castRay(s,r,a,y,x,A,t.range),L=R.hit?R.dist:t.range,E=Vh(s,r,a,y,x,A,L);if(E){const b=E.t,P=E.enemy,k=Math.max(.42,1-Math.max(0,b-8)/(t.range-8)*.58),q=r+x*b>P.def.headY-.42,Z=t.pelletDmg*k*(q?1.55:1),X=h.get(P)||{dmg:0,head:!1};X.dmg+=Z,X.head=X.head||q,h.set(P,X);const Q=s+y*b,V=r+x*b,ot=a+A*b;Fc(o,l,c,Q,V,ot,16756832),g.particles.burst(Q,V,ot,3,{speed:2.6,color:[1,.28,.1],life:.35,size:.24,gravity:-4,drag:1.4,floor:.05})}else R.hit&&(Fc(o,l,c,R.x,R.y,R.z,16756832),g.particles.burst(R.x,R.y,R.z,2,{speed:2.2,colors:v_,life:.3,size:.16,gravity:-6,drag:1.2,floor:.05}))}for(const[_,v]of h){const m=_.takeDamage(v.dmg,{x:n.fx,z:n.fz},{head:v.head,source:"shotgun"});m.dealt>0&&(u=!0,v.head&&(f=!0),m.killed&&(d=!0))}u&&(g.stats.hits++,Gh(f,d)),g.audio.shotgun(),g.addShake(.24),g.pitchKick+=.032+Math.random()*.012,g.yawKick+=(Math.random()-.5)*.022,g.fovKick+=1.1,g.crosshairKickT=.1,g.weapons.fireKick(.06),g.pumpAt=g.time+.27}function Xh(i){const t=i.def,e=g.player,n=ul(),s=e.pos.x+n.fx*.6+n.rx*.17-n.ux*.12,r=Di+e.jumpY+n.fy*.6+n.ry*.17-n.uy*.12,a=e.pos.z+n.fz*.6+n.rz*.17-n.uz*.12,o=$r,l=new Te,c=new kt(o.geo,o.core);c.scale.set(1,1,1.9);const h=new Bn(o.glow);h.scale.set(1.45,1.45,1),l.add(c,h),l.position.set(s,r,a),g.scene.add(l),g.shots.push({group:l,pos:new D(s,r,a),vel:new D(n.fx,n.fy,n.fz).multiplyScalar(t.projectileSpeed),dmg:t.pelletDmg,life:t.range/t.projectileSpeed+.15,trailT:0}),g.stats.shots++,g.audio.plasma(),g.addShake(.1),g.pitchKick+=.0065+Math.random()*.004,g.yawKick+=(Math.random()-.5)*.008,g.fovKick+=.35,g.crosshairKickT=.07,g.weapons.fireKick(.045)}function Oc(i,t,e){g.particles.burst(i,t,e,16,{speed:4.6,up:1.2,colors:Rh,life:.42,size:.34,gravity:-1.5,drag:1.8,floor:.05,spread:.2}),g.world.spawnRing(i,e,{scale:1.8,life:.34,color:5167359,y:Math.max(.08,Math.min(3,t-.1))}),g.time-g.lastPlasmaHitSfx>.04&&(g.lastPlasmaHitSfx=g.time,g.audio.plasmaHit())}function Ya(i){const t=g.shots[i];g.scene.remove(t.group),g.shots.splice(i,1)}const ve=new D;function P_(i){for(let t=g.shots.length-1;t>=0;t--){const e=g.shots[t];e.life-=i;const n=e.vel.length(),s=n*i;ve.copy(e.vel).divideScalar(n||1);const r=g.world.castRay(e.pos.x,e.pos.y,e.pos.z,ve.x,ve.y,ve.z,s+.22);let a=s+.22;r.hit&&r.dist<a&&(a=r.dist);const o=Vh(e.pos.x,e.pos.y,e.pos.z,ve.x,ve.y,ve.z,a);if(o){const l=o.t,c=e.pos.x+ve.x*l,h=e.pos.y+ve.y*l,u=e.pos.z+ve.z*l,f=o.enemy,d=h>f.def.headY-.42,_=f.takeDamage(e.dmg*(d?1.6:1),{x:ve.x,z:ve.z},{head:d,source:"plasma"});let v=_.killed,m=_.dealt>0;for(const p of g.enemies){if(p===f||!p.alive)continue;const M=p.pos.x-c,y=p.pos.z-u,x=Math.hypot(M,y);if(x<2.7){const A=p.takeDamage(e.dmg*.35*(1-x/3.8),{x:M/(x||1),z:y/(x||1)},{source:"plasma"});A.dealt>0&&(m=!0),A.killed&&(v=!0)}}m&&(g.stats.hits++,Gh(d,v)),Oc(c,h,u),Ya(t);continue}if(r.hit){const l=Math.min(s,r.dist);Oc(e.pos.x+ve.x*l,e.pos.y+ve.y*l,e.pos.z+ve.z*l),Ya(t);continue}if(e.pos.addScaledVector(e.vel,i),e.life<=0){Ya(t);continue}e.group.position.copy(e.pos),e.group.rotation.z+=i*9,e.trailT-=i,e.trailT<=0&&(e.trailT=.028,g.particles.burst(e.pos.x,e.pos.y,e.pos.z,1,{speed:.4,colors:Rh,life:.28,size:.3,gravity:0,drag:1.5,floor:-999}))}}g.spawnEnemyFireball=(i,t,e,n,s,r,a,o="imp")=>{const l=o==="boss"?"boss":"imp",c=$r,h=new Te,u=new kt(c.fireGeo,c.fireCore[l]);u.scale.set(1,1,1.35);const f=new Bn(c.fireGlow[l]),d=l==="boss"?2.3:1.75;f.scale.set(d,d,1),h.add(u,f),h.position.set(i,t,e),g.scene.add(h),g.fireballs.push({group:h,pos:new D(i,t,e),prev:new D(i,t,e),vel:new D(n,s,r),dmg:a,kind:l,life:5.4,radius:l==="boss"?.5:.36,phase:Math.random()*10,trailT:Math.random()*.04}),g.time-g.lastFireballSfx>.1&&(g.lastFireballSfx=g.time,g.audio.fireball())};function Dr(i){g.scene.remove(g.fireballs[i].group),g.fireballs.splice(i,1)}function qh(){for(const i of g.fireballs)g.scene.remove(i.group);g.fireballs.length=0}function Ir(i,t,e,n){const s=i.kind==="boss";g.particles.burst(t,e,n,s?22:14,{speed:s?5.4:4.2,up:1.6,colors:Fi,life:.5,size:s?.52:.4,gravity:-2.5,drag:1.5,floor:.05,spread:.3}),g.world.spawnRing(t,n,{scale:s?2.6:1.7,life:.38,color:16734752,y:.09}),g.time-g.lastFbHitSfx>.06&&(g.lastFbHitSfx=g.time,g.audio.fireballHit())}function L_(i,t,e,n,s,r,a,o,l){const c=n-i,h=s-t,u=r-e,f=c*c+h*h+u*u;let d=f>1e-9?((a-i)*c+(o-t)*h+(l-e)*u)/f:0;d=De(d,0,1);const _=i+c*d,v=t+h*d,m=e+u*d,p=a-_,M=o-v,y=l-m;return{d2:p*p+M*M+y*y,x:_,y:v,z:m}}function D_(i){const t=g.player;for(let e=g.fireballs.length-1;e>=0;e--){const n=g.fireballs[e];n.life-=i,n.prev.copy(n.pos),n.vel.y-=(n.kind==="boss"?1:2.4)*i,n.pos.addScaledVector(n.vel,i),ve.subVectors(n.pos,n.prev);const s=ve.length();s>1e-4&&ve.divideScalar(s);const r=g.world.castRay(n.prev.x,n.prev.y,n.prev.z,ve.x,ve.y,ve.z,s+.22);if(r.hit&&r.dist<=s+.22){Ir(n,r.x,r.y+.05,r.z),Dr(e);continue}if(n.pos.y<=.2){Ir(n,n.pos.x,.25,n.pos.z),Dr(e);continue}const a=L_(n.prev.x,n.prev.y,n.prev.z,n.pos.x,n.pos.y,n.pos.z,t.pos.x,Di*.72+t.jumpY,t.pos.z),o=.62+n.radius;if(!t.dead&&a.d2<o*o){Ir(n,a.x,a.y,a.z),g.damagePlayer(n.dmg,n.kind==="boss"?"Владыка Бездны":"Бес",{origin:n.pos}),Dr(e);continue}if(n.life<=0){Ir(n,n.pos.x,n.pos.y,n.pos.z),Dr(e);continue}n.group.position.copy(n.pos),n.phase+=i,n.group.scale.setScalar(1+Math.sin(n.phase*24)*.14),n.group.rotation.x+=i*7,n.group.rotation.y+=i*9,n.trailT-=i,n.trailT<=0&&(n.trailT=.042,g.particles.burst(n.pos.x,n.pos.y,n.pos.z,1,{speed:.5,colors:Fi,life:.34,size:n.kind==="boss"?.5:.38,gravity:1.2,drag:1.6,floor:.05}))}}function I_(){const i=g.player;let t=null,e=1/0;for(const s of g.enemies){if(!s.alive)continue;const r=(s.pos.x-i.pos.x)**2+(s.pos.z-i.pos.z)**2;r<e&&(e=r,t=s)}let n=Math.random()*Math.PI*2;t&&(n=Math.atan2(t.pos.x-i.pos.x,t.pos.z-i.pos.z)+i.yaw),O.damageDir.style.transform=`rotate(${n}rad)`,O.damageDir.classList.add("show"),g.damageDirT=.9}g.damagePlayer=(i,t,e={})=>{const n=g.player;if(g.state!=="playing"||n.dead||g.ending)return;let s=i;if(n.armor>0){const r=Math.min(n.armor,s*.62);n.armor-=r,s-=r}n.hp=Math.max(0,n.hp-s),e.quiet?g.damageFlash=Math.min(.5,g.damageFlash+.1):(g.damageFlash=Math.min(1,g.damageFlash+.36+i/70),g.addShake(Math.min(.85,.14+i/55)),g.time-g.lastHurtSfx>.13&&(g.lastHurtSfx=g.time,g.audio.hurt()),I_(),g.pitchKick+=(Math.random()-.5)*.035,g.yawKick+=(Math.random()-.5)*.035),n.hp<=0&&U_()};function U_(){const i=g.player;i.dead||(i.dead=!0,i.hp=0,g.deathT=0,g.ending={kind:"defeat",t:1.55},g.mouseFire=!1,g.touchFire=!1,Ce.clear(),g.audio.playerDeath(),g.audio.setMode("silent"),g.weapons.setVisible(!1),O.waveBanner.classList.remove("show"))}g.addShake=i=>{g.shake=Math.min(1.35,g.shake+i)};g.showToast=pi;g.meleeFX=(i,t)=>{const e=t!=="miss",n=g.player,s=n.pos.x-i.pos.x,r=n.pos.z-i.pos.z,a=Math.hypot(s,r)||1,o=i.pos.x+s/a*Math.min(1.8,a*.5),l=i.pos.z+r/a*Math.min(1.8,a*.5);g.particles.burst(o,1.2,l,e?9:5,{speed:3.2,color:[1,.32,.12],life:.32,size:.24,gravity:-5,drag:1.4,floor:.05,spread:.3}),g.audio.melee(e)};g.slamFX=(i,t,e,n=16738852)=>{const s=e>5.5;g.world.spawnRing(i,t,{scale:e*.62,life:.62,color:n,y:.1}),g.world.spawnRing(i,t,{scale:e*.42,life:.45,color:16760944,y:.13});const r=s?46:30;for(let a=0;a<r;a++){const o=Math.random()*Math.PI*2,l=Math.sqrt(Math.random())*e*.82;g.particles.burst(i+Math.cos(o)*l,.25,t+Math.sin(o)*l,1,{speed:2.2,up:2.2,colors:Fi,life:.62,size:s?.5:.4,gravity:-1.2,drag:1.2,floor:.05})}g.audio.slam(s),g.addShake(s?.62:.4)};function fl(){if(g.ending)return;g.ending={kind:"victory",t:2};const i=Math.round(5e3*g.diff.score);g.stats.score+=i,g.mouseFire=!1,g.touchFire=!1,qh(),pi("ВЛАДЫКА БЕЗДНЫ ПАЛ",`Бонус +${ci(i)} очков · Разлом закрывается`,"good"),g.audio.victory(),g.audio.setMode("silent")}g.onEnemyKilled=(i,t={})=>{const e=g.stats,n=g.wave;e.kills++,n.active&&n.killed++,e.comboCount=e.comboTimer>0?e.comboCount+1:1,e.comboTimer=4.6;const s=Hh();s>e.bestCombo&&(e.bestCombo=s),e.score+=Math.round(i.def.score*g.diff.score*s);const r=i.isBoss||i.type==="brute",a=i.def.centerY,o=i.isBoss?110:i.type==="brute"?58:i.type==="hound"?22:28;if(g.particles.burst(i.pos.x,a,i.pos.z,o,{speed:i.isBoss?9:r?6.5:4.4,up:2.2,colors:l_,life:i.isBoss?1.1:.8,size:i.isBoss?.7:r?.52:.38,gravity:-8,drag:1.1,floor:.05,spread:i.def.radius}),g.particles.burst(i.pos.x,a,i.pos.z,Math.round(o*.4),{speed:i.isBoss?7:4.5,up:2.6,colors:Fi,life:.75,size:.4,gravity:-1.5,drag:1.2,floor:.05,spread:i.def.radius*.7}),g.audio.gore(r),r&&(g.world.spawnRing(i.pos.x,i.pos.z,{scale:i.isBoss?8.5:3.6,life:i.isBoss?1.2:.7,color:i.isBoss?16722452:16738852}),g.addShake(i.isBoss?1.1:.5),g.audio.explosion(i.isBoss)),!i.isBoss){let l=i.type==="brute"?1:.15;if(g.player.hp<g.player.maxHp*.45&&(l+=.12),Math.random()<l){const c=i.type==="brute"?["health_small","armor","cells","shells"]:["health_small","health_small","shells","cells","armor"],h=i.type==="brute"&&g.player.hp<g.player.maxHp*.5?"health_small":c[Math.random()*c.length|0];kh(h,i.pos.x,i.pos.z,28)}}i.isBoss&&fl()};function dl(){if(g.state!=="playing"||g.ending||g.player.dead)return;const t=ha();t.reloading||g.weapons.switching||t.mag>=t.def.magSize||t.reserve<=0||(t.reloading=!0,t.reloadT=0,t.reloadDur=t.def.reloadDur,g.weapons.startReload(t.reloadDur),g.audio.reload())}function N_(i){const t=i.def.magSize-i.mag,e=Math.min(t,i.reserve);i.mag+=e,i.reserve-=e,i.reloading=!1,i.reloadT=0,g.weapons&&g.weapons.cancelReload(),g.audio.reloadDone()}function F_(){const i=ha();!i||!i.reloading||(i.reloading=!1,i.reloadT=0,g.weapons&&g.weapons.cancelReload())}function qs(i){if(g.state!=="playing"||g.ending)return;const t=g.player;t.dead||i===t.cur||i<0||i>=t.weapons.length||g.weapons.switching||(F_(),g.weapons.selectWeapon(i)&&(t.cur=i,g.audio.weaponSwitch()))}function Go(){g.state!=="playing"||g.ending||g.player.dead||qs(1-g.player.cur)}function Yh(){if(g.state!=="playing"||g.ending)return;const i=g.player;i.dead||!i.grounded||(i.grounded=!1,i.vy=7.6,i.jumpY=.001,i.landKick=0)}function Vo(){if(g.state!=="playing"||g.ending)return;const i=g.player;if(i.dead||g.weapons.switching)return;const t=ha();if(!(t.reloading||t.cooldown>0)){if(t.mag<=0){if(t.reserve>0){dl();return}const e=i.weapons[1-i.cur];if(e&&(e.mag>0||e.reserve>0)){qs(1-i.cur);return}t.cooldown=.35,g.audio.dryFire(),pi("БОЕЗАПАС ИСЧЕРПАН","Подбирай патроны на арене или жди волну припасов","danger");return}t.mag--,t.cooldown=t.def.cooldown,t.def.auto?Xh(t):Wh(t)}}function O_(i){const t=g.player;if(t.landKick=Math.max(0,t.landKick-i*4.5),t.dead)return;const e=(Ce.has("KeyW")||Ce.has("ArrowUp")?1:0)-(Ce.has("KeyS")||Ce.has("ArrowDown")?1:0);let s=(Ce.has("KeyD")||Ce.has("ArrowRight")?1:0)-(Ce.has("KeyA")||Ce.has("ArrowLeft")?1:0)+(wn?Nn.x:0),r=e+(wn?-Nn.y:0);const a=Math.hypot(s,r);a>1&&(s/=a,r/=a);const o=Ce.has("ShiftLeft")||Ce.has("ShiftRight"),l=wn&&Math.hypot(Nn.x,Nn.y)>.86&&-Nn.y>.45;t.sprinting=!t.dead&&t.grounded&&(o&&r>.25&&a>.15||l);const c=t.sprinting?10.6:7,h=Math.sin(t.yaw),u=Math.cos(t.yaw),f=-h,d=-u,_=u,v=-h,m=(f*r+_*s)*c,p=(d*r+v*s)*c,M=t.grounded?a>.05?13:16:3.4,y=Math.min(1,M*i);if(t.vx+=(m-t.vx)*y,t.vz+=(p-t.vz)*y,t.grounded&&a<.05){const L=Math.max(0,1-i*13);t.vx*=L,t.vz*=L}const x=g.world.resolveMove(t.pos,t.vx*i,t.vz*i,.46);x.hitX&&(t.vx=0),x.hitZ&&(t.vz=0),t.pos.x=De(t.pos.x,-49.5,49.5),t.pos.z=De(t.pos.z,-49.5,49.5),t.grounded||(t.vy-=23*i,t.jumpY+=t.vy*i,t.jumpY<=0&&(t.jumpY=0,t.grounded=!0,t.landKick=Math.min(1,Math.max(0,-t.vy/12)),t.vy=0));const A=Math.hypot(t.vx,t.vz);t.grounded&&A>3?(t.stepT+=i*(.75+A*.045),t.stepT>.42&&(t.stepT=0,g.audio.noise(.05,{type:"lowpass",freq:t.sprinting?300:230,vol:t.sprinting?.14:.09}))):t.stepT=.2;for(const L of t.weapons)L.cooldown>0&&(L.cooldown=Math.max(0,L.cooldown-i));const C=ha();C.reloading&&(C.reloadT+=i,C.reloadT>=C.reloadDur&&N_(C)),(g.mouseFire||g.touchFire)&&(C.def.auto||wn)&&Vo();const R=g.world.cellOf(t.pos.x,t.pos.z);g.world.cellAt(R.c,R.r)==="L"&&t.grounded?(t.lavaAcc+=i,t.lavaAcc>.36&&(t.lavaAcc=0,g.damagePlayer(6,"Лава",{quiet:!0}),g.time-(g.lastLavaToast||-10)>3&&(g.lastLavaToast=g.time,pi("ЛАВА","Жар Пекла плавит броню — уходи с огня!","danger")))):t.lavaAcc=0}function Kh(){if(!g.renderer||!g.camera||!g.particles)return;const i=g.renderer.domElement.height;g.particles.setProjection(i/(2*Math.tan(zr.degToRad(g.camera.fov)/2)))}function B_(i){const t=g.player,e=g.camera,n=Math.hypot(t.vx,t.vz),s=t.grounded?Math.min(1,n/7):0;t.bobAmt+=(s-t.bobAmt)*Math.min(1,i*9),t.grounded&&s>.02&&(t.bobT+=i*(7.4+n*.55));const r=Math.sin(t.bobT*2)*.042*t.bobAmt,a=Math.sin(t.bobT)*.011*t.bobAmt;g.shake=Math.max(0,g.shake-i*2.9);const o=g.shake>.001?g.shake:0,l=o?(Math.random()-.5)*o*.1:0,c=o?(Math.random()-.5)*o*.1:0,h=o?(Math.random()-.5)*o*.055:0;let u=Di+t.jumpY+r,f=a+h;if(t.dead){const _=p_(Math.min(1,g.deathT/1.15));u=Di-_*(Di-.42),f+=_*.72}e.position.set(t.pos.x,u,t.pos.z),e.rotation.set(t.pitch+g.pitchKick+l,t.yaw+g.yawKick+c,f,"YXZ");const d=De(74+(t.sprinting&&!t.dead?4:0)+g.fovKick,72,88);Math.abs(e.fov-d)>.008&&(e.fov+=(d-e.fov)*Math.min(1,i*10),e.updateProjectionMatrix(),Kh())}function Bc(i,t){if(g.state!=="playing"||g.ending)return;const e=g.player;if(e.dead)return;const n=.0022*Gt.sens*(wn?1.85:1);e.yaw-=i*n,e.pitch=De(e.pitch-t*n,-1.42,1.42),g.lookDX+=i*n,g.lookDY+=t*n,e.yaw>Math.PI*4&&(e.yaw-=Math.PI*4),e.yaw<-Math.PI*4&&(e.yaw+=Math.PI*4)}const zc=new WeakMap,jr=new WeakMap,z_=O.reloadHint.lastElementChild,k_=O.hudStatus.parentElement;function Be(i,t){i&&zc.get(i)!==t&&(zc.set(i,t),i.textContent=t)}function Os(i,t){i&&jr.get(i)!==t&&(jr.set(i,t),i.style.width=t)}function H_(i,t){i&&jr.get(i)!==t&&(jr.set(i,t),i.style.opacity=t)}function $h(){const i=g.player,t=i.weapons[i.cur],e=g.stats,n=g.wave;if(!i)return;Be(O.hudHp,String(Math.max(0,Math.ceil(i.hp)))),Be(O.hudArmor,String(Math.max(0,Math.ceil(i.armor)))),Os(O.hpFill,`${De(i.hp/i.maxHp*100,0,100).toFixed(1)}%`),Os(O.armorFill,`${De(i.armor/i.maxArmor*100,0,100).toFixed(1)}%`),Be(O.hudScore,__(e.score)),Be(O.hudTime,la(e.time)),Be(O.hudKills,String(e.kills)),Be(O.hudCombo,`×${Hh().toFixed(1)}`),O.hudCombo.classList.toggle("hot",e.comboCount>=5),Be(O.hudAmmo,String(t.mag).padStart(2,"0")),Be(O.hudReserve,String(t.reserve)),Be(O.hudWeaponName,t.def.name),Be(O.hudAmmoLabel,t.def.ammoLabel),Pr.weaponSlot!==i.cur&&(Pr.weaponSlot=i.cur,O.weaponSlots.forEach((d,_)=>d.classList.toggle("active",_===i.cur))),Os(O.reloadFill,`${(t.reloading?De(t.reloadT/t.reloadDur,0,1)*100:0).toFixed(1)}%`);const s=Math.max(1,n.index+1);Be(O.hudWaveNum,`ВОЛНА ${fi(s)}`),Be(O.hudWaveName,n.title||Kr[0].title);const r=n.started?n.spawned+n.queue.length:0,a=Math.max(0,r-n.killed);let o="ПРИГОТОВЬСЯ",l=0,c=!1;n.started&&n.active?(o=`ОСТАЛОСЬ ${fi(a)}`,l=r>0?n.killed/r:0):n.started&&n.interT>0?(o=`ПЕРЕДЫШКА ${Math.ceil(n.interT)}`,l=1,c=!0):n.started&&(o="АРЕНА ЧИСТА",l=1),Be(O.hudStatus,o),k_.classList.toggle("intermission",c),Os(O.waveMeterFill,`${De(l*100,0,100).toFixed(1)}%`);let h=null;for(const d of g.enemies)if(d.isBoss&&d.alive){h=d;break}if(O.bossBar.classList.toggle("show",!!h),h){Os(O.bossFill,`${De(h.hp/h.maxHp*100,0,100).toFixed(1)}%`);const d=!!h.bossPhase2;O.bossBar.classList.toggle("phase2",d),Be(O.bossPhase,d?"ФАЗА II · ЯРОСТЬ":"ФАЗА I")}let u="";t.reloading?u="reloading":t.mag<=0&&t.reserve>0?u="need":t.mag<=0&&t.reserve<=0&&(u="empty"),O.reloadHint.classList.toggle("show",u!==""),O.reloadHint.classList.toggle("reloading",u==="reloading"),O.reloadHint.classList.toggle("warn",u==="empty"),Be(z_,u==="reloading"?"ПЕРЕЗАРЯДКА…":u==="empty"?"ПУСТО — ИЩИ ПАТРОНЫ":"ПЕРЕЗАРЯДКА"),O.crosshair.classList.toggle("reloading",t.reloading),O.crosshair.classList.toggle("kick",g.crosshairKickT>0);const f=!i.dead&&i.hp/i.maxHp<.3;if(O.statHealth.classList.toggle("low",f),O.fxLowhp.classList.toggle("show",f),O.armorFill&&O.statArmor.classList.toggle("empty",i.armor<=0),H_(O.fxDamage,De(g.damageFlash,0,1).toFixed(2)),Pr.reloading!==t.reloading){Pr.reloading=t.reloading;for(const d of O.touchBtns)d.dataset.touch==="reload"&&(d.classList.toggle("spin",t.reloading),d.classList.toggle("active",t.reloading))}}function G_(i){const t=g.player,e=g.stats;e.time+=i,g.time=e.time,e.comboTimer>0&&(e.comboTimer-=i,e.comboTimer<=0&&(e.comboCount=0)),g.hitmarkerT>0&&(g.hitmarkerT-=i,g.hitmarkerT<=0&&O.hitmarker.classList.remove("show","kill","head")),g.damageDirT>0&&(g.damageDirT-=i,g.damageDirT<=0&&O.damageDir.classList.remove("show")),g.crosshairKickT>0&&(g.crosshairKickT-=i),g.damageFlash>0&&(g.damageFlash=Math.max(0,g.damageFlash-i*1.85)),g.pitchKick*=Math.exp(-i*11),g.yawKick*=Math.exp(-i*11),g.fovKick*=Math.exp(-i*8),!t.dead&&t.hp>0&&t.hp/t.maxHp<.3?(g.heartT-=i,g.heartT<=0&&(g.heartT=1.15,g.audio.heartbeat())):g.heartT=.3,g.pumpAt&&g.time>=g.pumpAt&&(g.pumpAt=0,g.audio.pump()),g.world.updateFlow(t.pos.x,t.pos.z),O_(i),t.dead&&(g.deathT+=i),A_(i);for(let n=g.enemies.length-1;n>=0;n--){const s=g.enemies[n];g.ending&&s.alive||(s.update(i,t),s.removeMe&&(s.dispose(),g.enemies.splice(n,1)))}if(D_(i),P_(i),C_(i),R_(i),g.world.update(i,g.camera,t.pos),g.particles.update(i),B_(i),t.dead||g.weapons.update(i,{lookDX:g.lookDX,lookDY:g.lookDY,speed:Math.hypot(t.vx,t.vz),grounded:t.grounded,time:g.clock,bobRate:t.sprinting?10.4:8.2,land:t.landKick}),g.lookDX=0,g.lookDY=0,g.ending&&(g.ending.t-=i,g.ending.t<=0)){const n=g.ending.kind==="victory";g.ending=null,Fh(n);return}$h()}const kc=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);function Fe(){Ve(),g.audio.uiClick()}function V_(){if(Ke){kn();return}if(g.state==="playing"){if(g.ending||g.player.dead)return;Fe(),Xs()}else g.state==="paused"&&(Fe(),hl())}function W_(i){const t=i.code;if(i.repeat){g.state==="playing"&&(kc.has(t)||t==="Space")&&i.preventDefault();return}if(t==="Escape"||t==="KeyP"){if(Ke){kn(),i.preventDefault();return}if(g.state==="playing"||g.state==="paused"){V_(),i.preventDefault();return}g.state==="menu"&&Ke&&kn();return}if(t==="KeyM"){Gt.muted=!Gt.muted,ti(Gt),vs(),Ve(),rs();return}if(!Ke){if(g.state==="menu"){(t==="Enter"||t==="NumpadEnter")&&(Ve(),cs(),i.preventDefault());return}if(g.state==="end"){(t==="Enter"||t==="NumpadEnter")&&(Ve(),cs(),i.preventDefault());return}if(g.state==="playing"&&!(g.ending||g.player.dead)){if(kc.has(t)){Ce.add(t),i.preventDefault();return}if(t==="Space"){Yh(),i.preventDefault();return}if(t==="KeyR"){dl();return}if(t==="KeyQ"||t==="Tab"){Go(),i.preventDefault();return}if(t==="Digit1"||t==="Numpad1"){qs(0);return}if(t==="Digit2"||t==="Numpad2"){qs(1);return}}}}function X_(i){Ce.delete(i.code)}function q_(){window.addEventListener("keydown",W_),window.addEventListener("keyup",X_),window.addEventListener("blur",()=>{Ce.clear(),g.mouseFire=!1,g.touchFire=!1}),document.addEventListener("visibilitychange",()=>{document.hidden&&(Ce.clear(),g.mouseFire=!1,g.touchFire=!1,g.state==="playing"&&!g.ending&&!g.player.dead&&Xs())}),document.addEventListener("pointerlockchange",()=>{const d=g.renderer.domElement,_=document.pointerLockElement===d;if(g.locked=_,_){g.lockFailed=!1,clearTimeout(g.lockTimer);return}if(g.ignoreUnlock){g.ignoreUnlock=!1;return}g.state==="playing"&&!g.ending&&!g.player.dead&&Xs()}),document.addEventListener("pointerlockerror",()=>{g.lockFailed=!0});const i=g.renderer.domElement;i.addEventListener("mousedown",d=>{wn||g.state!=="playing"||Ke||g.ending||g.player.dead||d.button===0&&(Ve(),document.pointerLockElement!==i&&!g.lockFailed&&cl(),g.mouseFire=!0,Vo(),d.preventDefault())}),window.addEventListener("mouseup",d=>{d.button===0&&(g.mouseFire=!1)}),window.addEventListener("mousemove",d=>{wn||g.state!=="playing"||(document.pointerLockElement===i||g.lockFailed)&&Bc(d.movementX||0,d.movementY||0)}),window.addEventListener("wheel",d=>{g.state!=="playing"||Ke||Math.abs(d.deltaY)<2||(Go(),d.preventDefault())},{passive:!1}),i.addEventListener("contextmenu",d=>d.preventDefault()),document.addEventListener("contextmenu",d=>{g.state==="playing"&&d.preventDefault()});const t=O.touchStick,e=O.touchKnob;let n=null,s=0,r=0,a=44;const o=d=>{const _=d.clientX-s,v=d.clientY-r,m=Math.hypot(_,v),p=m>a?a/m:1,M=_*p,y=v*p;Nn.x=De(M/a,-1,1),Nn.y=De(y/a,-1,1),e.style.setProperty("--jx",M.toFixed(1)+"px"),e.style.setProperty("--jy",y.toFixed(1)+"px")},l=d=>{d&&d.pointerId!==void 0&&d.pointerId!==n||(n=null,Nn.x=0,Nn.y=0,t.classList.remove("active"),e.style.setProperty("--jx","0px"),e.style.setProperty("--jy","0px"))};t&&(t.addEventListener("pointerdown",d=>{if(g.state!=="playing"||Ke)return;d.preventDefault(),Ve(),n=d.pointerId;try{t.setPointerCapture(d.pointerId)}catch{}const _=t.getBoundingClientRect();s=_.left+_.width/2,r=_.top+_.height/2,a=Math.max(24,_.width*.36),t.classList.add("active"),o(d)}),t.addEventListener("pointermove",d=>{d.pointerId===n&&(d.preventDefault(),o(d))}),t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),t.addEventListener("lostpointercapture",d=>{d.pointerId===n&&l(d)}));const c=O.touchLook;let h=null,u=0,f=0;if(c){c.addEventListener("pointerdown",_=>{if(!(g.state!=="playing"||Ke)){_.preventDefault(),Ve(),h=_.pointerId,u=_.clientX,f=_.clientY;try{c.setPointerCapture(_.pointerId)}catch{}}}),c.addEventListener("pointermove",_=>{if(_.pointerId!==h)return;_.preventDefault();const v=_.clientX-u,m=_.clientY-f;u=_.clientX,f=_.clientY,Bc(v*1.35,m*1.35)});const d=_=>{_.pointerId===h&&(h=null)};c.addEventListener("pointerup",d),c.addEventListener("pointercancel",d),c.addEventListener("lostpointercapture",d)}for(const d of O.touchBtns){const _=d.dataset.touch,v=p=>{if(!(g.state!=="playing"||Ke)){p.preventDefault(),p.stopPropagation(),Ve(),_==="fire"?(g.touchFire=!0,d.classList.add("active"),Vo()):_==="reload"?dl():_==="switch"?Go():_==="jump"&&Yh();try{d.setPointerCapture(p.pointerId)}catch{}}},m=p=>{_==="fire"&&(g.touchFire=!1,d.classList.remove("active"))};d.addEventListener("pointerdown",v),d.addEventListener("pointerup",m),d.addEventListener("pointercancel",m),d.addEventListener("lostpointercapture",m),d.addEventListener("click",p=>p.preventDefault())}}function Y_(){O.btnStart.addEventListener("click",()=>{Ve(),g.audio.uiClick(),cs()}),O.btnHelp.addEventListener("click",()=>{Fe(),Lr("help-modal")}),O.btnSettings.addEventListener("click",()=>{Fe(),Lr("settings-modal")}),O.btnHelpClose.addEventListener("click",()=>{Fe(),kn()}),O.btnSettingsClose.addEventListener("click",()=>{Fe(),kn()}),O.btnSettingsDone.addEventListener("click",()=>{Fe(),kn(),ti(Gt)});for(const i of[O.settingsModal,O.helpModal])i&&i.addEventListener("mousedown",t=>{t.target===i&&kn()});for(const i of O.diffBtns)i.addEventListener("click",()=>{const t=i.dataset.diff;ui[t]&&(Gt.diff=t,ti(Gt),Dh(),Fe())});O.btnHudPause.addEventListener("click",()=>{g.state==="playing"&&!g.ending&&!g.player.dead&&(Fe(),Xs())}),O.btnResume.addEventListener("click",()=>{Fe(),hl()}),O.btnPauseSettings.addEventListener("click",()=>{Fe(),Lr("settings-modal")}),O.btnPauseHelp.addEventListener("click",()=>{Fe(),Lr("help-modal")}),O.btnPauseRestart.addEventListener("click",()=>{Fe(),cs()}),O.btnPauseMenu.addEventListener("click",()=>{Fe(),Zr()}),O.btnAgain.addEventListener("click",()=>{Fe(),cs()}),O.btnEndMenu.addEventListener("click",()=>{Fe(),Zr()}),O.weaponSlots.forEach((i,t)=>{i.addEventListener("click",()=>{g.state==="playing"&&!g.ending&&qs(t)})}),O.setSens.addEventListener("input",()=>{Gt.sens=De(parseFloat(O.setSens.value)||1,.3,2.5),ti(Gt),O.setSensVal.textContent=Number(Gt.sens).toFixed(2)}),O.setVolume.addEventListener("input",()=>{Gt.volume=De((parseFloat(O.setVolume.value)||0)/100,0,1),ti(Gt),O.setVolumeVal.textContent=String(Math.round(Gt.volume*100)),Ve(),rs()}),O.setMusic.addEventListener("input",()=>{Gt.music=De((parseFloat(O.setMusic.value)||0)/100,0,1),ti(Gt),O.setMusicVal.textContent=String(Math.round(Gt.music*100)),Ve(),rs()}),O.setMute.addEventListener("click",()=>{Gt.muted=!Gt.muted,ti(Gt),Ve(),rs(),vs(),g.audio.uiClick()}),O.btnSettingsDefaults.addEventListener("click",()=>{Gt=ko(),ti(Gt),Ve(),rs(),vs(),g.audio.uiClick()})}function Ka(){const i=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=Math.min(window.devicePixelRatio||1,wn?1.6:2);g.renderer.setPixelRatio(e),g.renderer.setSize(i,t,!1),g.camera.aspect=i/t,g.camera.updateProjectionMatrix(),g.weapons&&g.weapons.setAspect(i/t),Kh()}function K_(){const i=g.renderer;!i||!g.scene||!g.camera||(i.setRenderTarget(null),i.clear(!0,!0,!0),i.render(g.scene,g.camera),g.state==="playing"&&g.weapons&&g.weapons.visible&&(i.clearDepth(),i.render(g.weapons.scene,g.weapons.camera)))}let Jr=performance.now();function Zh(i){if(requestAnimationFrame(Zh),g.state==="loading"||!g.renderer)return;let t=(i-Jr)/1e3;Jr=i,(!Number.isFinite(t)||t<0)&&(t=0),t=Math.min(t,.05),g.clock+=t,g.state==="playing"?G_(t):g.state==="menu"?(Nh(t),g.world.update(t,g.camera,g.player.pos),g.particles.update(t)):g.state==="end"&&(g.world.update(t,g.camera,g.player.pos),g.particles.update(t)),K_()}async function $_(){try{is(10,"РОЗЖИГАЕМ ПЕЧЬ ПЕКЛА…");const i=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();await Promise.race([Promise.resolve(i).catch(()=>{}),wi(1400)]),await wi(20),b_(),is(24,"ПРОБУЖДАЕМ ТЕКСТУРЫ И СВЕТ…"),await wi(20),g.tex=Ng(),is(42,"ВОЗВОДИМ СТЕНЫ АРЕНЫ…"),await wi(20),g.particles=new o_(1300),g.scene.add(g.particles.points),g.world=new Qg(g.scene,g.tex,g.particles),is(66,"ЗАЖИГАЕМ ЖАРОВНИ И ВРАТА…"),await wi(20),w_(),g.weapons=new qg(g.renderer,g.tex),g.player=ll(),O.hudSigil.src=Ug("#ff5b22"),is(84,"ЗАРЯЖАЕМ «МОЛОТ» И «ЖНЕЦ»…"),await wi(20),Y_(),q_(),window.addEventListener("resize",Ka),window.addEventListener("orientationchange",()=>setTimeout(Ka,120)),Ka(),vs(),is(100,"ГОТОВО К СПУСКУ"),await wi(240),O.loading.classList.add("hidden"),Zr(),Jr=performance.now(),requestAnimationFrame(Zh)}catch(i){console.error("[HELLBREACH] boot failed",i),O.loadingSub&&(O.loadingSub.textContent="ОШИБКА ЗАГРУЗКИ: "+(i&&i.message?i.message:String(i))),O.loadingFill&&(O.loadingFill.style.background="#ff3b1f")}}window.__HB={G:g,startGame:cs,toMenu:Zr,pauseGame:Xs,resumeGame:hl,spawnEnemy:Oh,spawnMinion:Bh,startWave:Ho,completeWave:zh,triggerVictory:fl,showEnd:Fh,dropPickup:kh,fireShotgun:Wh,firePlasma:Xh,getForward:ul};$_();
