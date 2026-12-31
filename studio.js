var rC=Object.create;var Ux=Object.defineProperty;var oC=Object.getOwnPropertyDescriptor;var lC=Object.getOwnPropertyNames;var uC=Object.getPrototypeOf,cC=Object.prototype.hasOwnProperty;var zn=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var fC=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of lC(e))!cC.call(t,i)&&i!==a&&Ux(t,i,{get:()=>e[i],enumerable:!(n=oC(e,i))||n.enumerable});return t};var Rr=(t,e,a)=>(a=t!=null?rC(uC(t)):{},fC(e||!t||!t.__esModule?Ux(a,"default",{value:t,enumerable:!0}):a,t));var Wx=zn(Ve=>{"use strict";var ep=Symbol.for("react.transitional.element"),dC=Symbol.for("react.portal"),hC=Symbol.for("react.fragment"),pC=Symbol.for("react.strict_mode"),mC=Symbol.for("react.profiler"),gC=Symbol.for("react.consumer"),xC=Symbol.for("react.context"),vC=Symbol.for("react.forward_ref"),yC=Symbol.for("react.suspense"),_C=Symbol.for("react.memo"),Fx=Symbol.for("react.lazy"),SC=Symbol.for("react.activity"),MC=Symbol.for("react.view_transition"),Px=Symbol.iterator;function bC(t){return t===null||typeof t!="object"?null:(t=Px&&t[Px]||t["@@iterator"],typeof t=="function"?t:null)}var zx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},kx=Object.assign,Hx={};function Ur(t,e,a){this.props=t,this.context=e,this.refs=Hx,this.updater=a||zx}Ur.prototype.isReactComponent={};Ur.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ur.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Vx(){}Vx.prototype=Ur.prototype;function tp(t,e,a){this.props=t,this.context=e,this.refs=Hx,this.updater=a||zx}var ap=tp.prototype=new Vx;ap.constructor=tp;kx(ap,Ur.prototype);ap.isPureReactComponent=!0;var Ox=Array.isArray;function $h(){}var Ct={H:null,A:null,T:null,S:null},Gx=Object.prototype.hasOwnProperty;function np(t,e,a){var n=a.ref;return{$$typeof:ep,type:t,key:e,ref:n!==void 0?n:null,props:a}}function CC(t,e){return np(t.type,e,t.props)}function ip(t){return typeof t=="object"&&t!==null&&t.$$typeof===ep}function TC(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var Bx=/\/+/g;function jh(t,e){return typeof t=="object"&&t!==null&&t.key!=null?TC(""+t.key):e.toString(36)}function AC(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then($h,$h):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Dr(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case ep:case dC:r=!0;break;case Fx:return r=t._init,Dr(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+jh(t,0):n,Ox(i)?(a="",r!=null&&(a=r.replace(Bx,"$&/")+"/"),Dr(i,e,a,"",function(u){return u})):i!=null&&(ip(i)&&(i=CC(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(Bx,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(Ox(t))for(var l=0;l<t.length;l++)n=t[l],s=o+jh(n,l),r+=Dr(n,e,a,s,i);else if(l=bC(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+jh(n,l++),r+=Dr(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return Dr(AC(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function oc(t,e,a){if(t==null)return t;var n=[],i=0;return Dr(t,n,"","",function(s){return e.call(a,s,i++)}),n}function LC(t){if(t._status===-1){var e=t._result,a=e();a.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var Nx=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function qx(t){var e=Ct.T,a={};a.types=e!==null?e.types:null,Ct.T=a;try{var n=t(),i=Ct.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then($h,Nx)}catch(s){Nx(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),Ct.T=e}}function Xx(t){var e=Ct.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else qx(Xx.bind(null,t))}var wC={map:oc,forEach:function(t,e,a){oc(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return oc(t,function(){e++}),e},toArray:function(t){return oc(t,function(e){return e})||[]},only:function(t){if(!ip(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ve.Activity=SC;Ve.Children=wC;Ve.Component=Ur;Ve.Fragment=hC;Ve.Profiler=mC;Ve.PureComponent=tp;Ve.StrictMode=pC;Ve.Suspense=yC;Ve.ViewTransition=MC;Ve.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ct;Ve.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Ct.H.useMemoCache(t)}};Ve.addTransitionType=Xx;Ve.cache=function(t){return function(){return t.apply(null,arguments)}};Ve.cacheSignal=function(){return null};Ve.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=kx({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!Gx.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return np(t.type,i,n)};Ve.createContext=function(t){return t={$$typeof:xC,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:gC,_context:t},t};Ve.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)Gx.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return np(t,s,i)};Ve.createRef=function(){return{current:null}};Ve.forwardRef=function(t){return{$$typeof:vC,render:t}};Ve.isValidElement=ip;Ve.lazy=function(t){return{$$typeof:Fx,_payload:{_status:-1,_result:t},_init:LC}};Ve.memo=function(t,e){return{$$typeof:_C,type:t,compare:e===void 0?null:e}};Ve.startTransition=qx;Ve.unstable_useCacheRefresh=function(){return Ct.H.useCacheRefresh()};Ve.use=function(t){return Ct.H.use(t)};Ve.useActionState=function(t,e,a){return Ct.H.useActionState(t,e,a)};Ve.useCallback=function(t,e){return Ct.H.useCallback(t,e)};Ve.useContext=function(t){return Ct.H.useContext(t)};Ve.useDebugValue=function(){};Ve.useDeferredValue=function(t,e){return Ct.H.useDeferredValue(t,e)};Ve.useEffect=function(t,e){return Ct.H.useEffect(t,e)};Ve.useEffectEvent=function(t){return Ct.H.useEffectEvent(t)};Ve.useId=function(){return Ct.H.useId()};Ve.useImperativeHandle=function(t,e,a){return Ct.H.useImperativeHandle(t,e,a)};Ve.useInsertionEffect=function(t,e){return Ct.H.useInsertionEffect(t,e)};Ve.useLayoutEffect=function(t,e){return Ct.H.useLayoutEffect(t,e)};Ve.useMemo=function(t,e){return Ct.H.useMemo(t,e)};Ve.useOptimistic=function(t,e){return Ct.H.useOptimistic(t,e)};Ve.useReducer=function(t,e,a){return Ct.H.useReducer(t,e,a)};Ve.useRef=function(t){return Ct.H.useRef(t)};Ve.useState=function(t){return Ct.H.useState(t)};Ve.useSyncExternalStore=function(t,e,a){return Ct.H.useSyncExternalStore(t,e,a)};Ve.useTransition=function(){return Ct.H.useTransition()};Ve.version="19.3.1"});var Pr=zn((gD,Yx)=>{"use strict";Yx.exports=Wx()});var nv=zn(It=>{"use strict";function lp(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<lc(i,e))t[n]=e,t[a]=i,a=n;else break e}}function kn(t){return t.length===0?null:t[0]}function cc(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>lc(o,a))l<i&&0>lc(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>lc(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function lc(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}It.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Zx=performance,It.unstable_now=function(){return Zx.now()}):(sp=Date,Kx=sp.now(),It.unstable_now=function(){return sp.now()-Kx});var Zx,sp,Kx,ui=[],Gi=[],EC=1,rn=null,ha=3,up=!1,ll=!1,ul=!1,cp=!1,jx=typeof setTimeout=="function"?setTimeout:null,$x=typeof clearTimeout=="function"?clearTimeout:null,Jx=typeof setImmediate<"u"?setImmediate:null;function uc(t){for(var e=kn(Gi);e!==null;){if(e.callback===null)cc(Gi);else if(e.startTime<=t)cc(Gi),e.sortIndex=e.expirationTime,lp(ui,e);else break;e=kn(Gi)}}function fp(t){if(ul=!1,uc(t),!ll)if(kn(ui)!==null)ll=!0,Br||(Br=!0,Or());else{var e=kn(Gi);e!==null&&dp(fp,e.startTime-t)}}var Br=!1,cl=-1,ev=5,tv=-1;function av(){return cp?!0:!(It.unstable_now()-tv<ev)}function rp(){if(cp=!1,Br){var t=It.unstable_now();tv=t;var e=!0;try{e:{ll=!1,ul&&(ul=!1,$x(cl),cl=-1),up=!0;var a=ha;try{t:{for(uc(t),rn=kn(ui);rn!==null&&!(rn.expirationTime>t&&av());){var n=rn.callback;if(typeof n=="function"){rn.callback=null,ha=rn.priorityLevel;var i=n(rn.expirationTime<=t);if(t=It.unstable_now(),typeof i=="function"){rn.callback=i,uc(t),e=!0;break t}rn===kn(ui)&&cc(ui),uc(t)}else cc(ui);rn=kn(ui)}if(rn!==null)e=!0;else{var s=kn(Gi);s!==null&&dp(fp,s.startTime-t),e=!1}}break e}finally{rn=null,ha=a,up=!1}e=void 0}}finally{e?Or():Br=!1}}}var Or;typeof Jx=="function"?Or=function(){Jx(rp)}:typeof MessageChannel<"u"?(op=new MessageChannel,Qx=op.port2,op.port1.onmessage=rp,Or=function(){Qx.postMessage(null)}):Or=function(){jx(rp,0)};var op,Qx;function dp(t,e){cl=jx(function(){t(It.unstable_now())},e)}It.unstable_IdlePriority=5;It.unstable_ImmediatePriority=1;It.unstable_LowPriority=4;It.unstable_NormalPriority=3;It.unstable_Profiling=null;It.unstable_UserBlockingPriority=2;It.unstable_cancelCallback=function(t){t.callback=null};It.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ev=0<t?Math.floor(1e3/t):5};It.unstable_getCurrentPriorityLevel=function(){return ha};It.unstable_next=function(t){switch(ha){case 1:case 2:case 3:var e=3;break;default:e=ha}var a=ha;ha=e;try{return t()}finally{ha=a}};It.unstable_requestPaint=function(){cp=!0};It.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=ha;ha=t;try{return e()}finally{ha=a}};It.unstable_scheduleCallback=function(t,e,a){var n=It.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:EC++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,lp(Gi,t),kn(ui)===null&&t===kn(Gi)&&(ul?($x(cl),cl=-1):ul=!0,dp(fp,a-n))):(t.sortIndex=i,lp(ui,t),ll||up||(ll=!0,Br||(Br=!0,Or()))),t};It.unstable_shouldYield=av;It.unstable_wrapCallback=function(t){var e=ha;return function(){var a=ha;ha=e;try{return t.apply(this,arguments)}finally{ha=a}}}});var sv=zn((vD,iv)=>{"use strict";iv.exports=nv()});var lv=zn(pa=>{"use strict";var IC=Pr();function ov(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function qi(){}var Ma={d:{f:qi,r:function(){throw Error(ov(522))},D:qi,C:qi,L:qi,m:qi,X:qi,S:qi,M:qi},p:0,findDOMNode:null},RC=Symbol.for("react.portal"),DC=Symbol.for("react.recoverable"),rv=Symbol.for("react.optimistic_key");function UC(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:RC,key:n==null?null:n===rv?rv:""+n,children:t,containerInfo:e,implementation:a}}var fl=IC.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function fc(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}pa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ma;pa.browser=function(t){return{$$typeof:DC,_reason:t}};pa.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(ov(299));return UC(t,e,null,a)};pa.flushSync=function(t){var e=fl.T,a=Ma.p;try{if(fl.T=null,Ma.p=2,t)return t()}finally{fl.T=e,Ma.p=a,Ma.d.f()}};pa.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Ma.d.C(t,e))};pa.prefetchDNS=function(t){typeof t=="string"&&Ma.d.D(t)};pa.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=fc(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Ma.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&Ma.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};pa.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=fc(e.as,e.crossOrigin);Ma.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&Ma.d.M(t)};pa.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=fc(a,e.crossOrigin);Ma.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};pa.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=fc(e.as,e.crossOrigin);Ma.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else Ma.d.m(t)};pa.requestFormReset=function(t){Ma.d.r(t)};pa.unstable_batchedUpdates=function(t,e){return t(e)};pa.useFormState=function(t,e,a){return fl.H.useFormState(t,e,a)};pa.useFormStatus=function(){return fl.H.useHostTransitionStatus()};pa.version="19.3.1"});var fv=zn((_D,cv)=>{"use strict";function uv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uv)}catch(t){console.error(t)}}uv(),cv.exports=lv()});var QM=zn(Yf=>{"use strict";var Kt=sv(),Jy=Pr(),PC=fv();function J(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Qy(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function jl(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function jy(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function $y(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function dv(t){if(jl(t)!==t)throw Error(J(188))}function OC(t){var e=t.alternate;if(!e){if(e=jl(t),e===null)throw Error(J(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return dv(i),t;if(s===n)return dv(i),e;s=s.sibling}throw Error(J(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(J(189))}}if(a.alternate!==n)throw Error(J(190))}if(a.tag!==3)throw Error(J(188));return a.stateNode.current===a?t:e}function e_(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=e_(t),e!==null)return e;t=t.sibling}return null}function Oa(t,e,a,n,i,s){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,n,i,s)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&Oa(t.child,e,a,n,i,s))return!0;t=t.sibling}return!1}function sr(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function hv(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function t_(t){var e=[null,null],a=sr(t);return a===null||a_(e,t,a.child,{foundSelf:!1}),e}function a_(t,e,a,n){for(;a!==null;){if(a===e)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&a_(t,e,a.child,n))return!0;a=a.sibling}return!1}function Zt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(J(559))}}var Gr=null,qp=null;function BC(t,e,a){return t===a?!0:t===e?(Gr=t,!0):!1}function NC(t,e,a){return t===a?(qp=t,!1):t===e?(qp!==null&&(Gr=t),!0):!1}function pv(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Xp(t,e,a){for(var n=0,i=t;i;i=a(i))n++;i=0;for(var s=e;s;s=a(s))i++;for(;0<n-i;)t=a(t),n--;for(;0<i-n;)e=a(e),i--;for(;n--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var Mt=Object.assign,FC=Symbol.for("react.element"),dc=Symbol.for("react.transitional.element"),vl=Symbol.for("react.portal"),qr=Symbol.for("react.fragment"),n_=Symbol.for("react.strict_mode"),Wp=Symbol.for("react.profiler"),i_=Symbol.for("react.consumer"),Wn=Symbol.for("react.context"),tg=Symbol.for("react.forward_ref"),Yp=Symbol.for("react.suspense"),Zp=Symbol.for("react.suspense_list"),ag=Symbol.for("react.memo"),Zi=Symbol.for("react.lazy");Symbol.for("react.scope");var Kp=Symbol.for("react.activity"),zC=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var kC=Symbol.for("react.memo_cache_sentinel"),Jp=Symbol.for("react.view_transition"),HC=Symbol.for("react.recoverable"),mv=Symbol.iterator;function dl(t){return t===null||typeof t!="object"?null:(t=mv&&t[mv]||t["@@iterator"],typeof t=="function"?t:null)}var VC=Symbol.for("react.client.reference");function Qp(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===VC?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case qr:return"Fragment";case Wp:return"Profiler";case n_:return"StrictMode";case Yp:return"Suspense";case Zp:return"SuspenseList";case Kp:return"Activity";case Jp:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case vl:return"Portal";case Wn:return t.displayName||"Context";case i_:return(t._context.displayName||"Context")+".Consumer";case tg:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ag:return e=t.displayName||null,e!==null?e:Qp(t.type)||"Memo";case Zi:e=t._payload,t=t._init;try{return Qp(t(e))}catch{}}return null}var yl=Array.isArray,ze=Jy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ct=PC.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ws={pending:!1,data:null,method:null,action:null},jp=[],Xr=-1;function $n(t){return{current:t}}function oa(t){0>Xr||(t.current=jp[Xr],jp[Xr]=null,Xr--)}function Lt(t,e){Xr++,jp[Xr]=t.current,t.current=e}var Jn=$n(null),Bl=$n(null),ns=$n(null),jc=$n(null);function $c(t,e){switch(Lt(ns,e),Lt(Bl,t),Lt(Jn,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Ey(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Ey(e),t=AM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}oa(Jn),Lt(Jn,t)}function fo(){oa(Jn),oa(Bl),oa(ns)}function $p(t){var e=t.memoizedState;e!==null&&(Mo._currentValue=e.memoizedState,Lt(jc,t)),e=Jn.current;var a=AM(e,t.type);e!==a&&(Lt(Bl,t),Lt(Jn,a))}function ef(t){Bl.current===t&&(oa(Jn),oa(Bl)),jc.current===t&&(oa(jc),Mo._currentValue=Ws)}var hp,gv;function Wi(t){if(hp===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);hp=e&&e[1]||"",gv=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+hp+t+gv}var pp=!1;function mp(t,e){if(!t||pp)return"";pp=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(x){var d=x}Reflect.construct(t,[],p)}else{try{p.call()}catch(x){d=x}p=!1;try{var h=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new t}finally{p&&(h!==void 0?Object.defineProperty(t.prototype,"props",h):delete t.prototype.props)}}}else{try{throw Error()}catch(x){d=x}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(x){if(x&&d&&typeof x.stack=="string")return[x.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var f=`
`+l[n].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=n&&0<=i);break}}}finally{pp=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Wi(a):""}function GC(t,e){switch(t.tag){case 26:case 27:case 5:return Wi(t.type);case 16:return Wi("Lazy");case 13:return t.child!==e&&e!==null?Wi("Suspense Fallback"):Wi("Suspense");case 19:return Wi("SuspenseList");case 0:case 15:return mp(t.type,!1);case 11:return mp(t.type.render,!1);case 1:return mp(t.type,!0);case 31:return Wi("Activity");case 30:return Wi("ViewTransition");default:return""}}function xv(t){try{var e="",a=null;do e+=GC(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var em=Object.prototype.hasOwnProperty,ng=Kt.unstable_scheduleCallback,gp=Kt.unstable_cancelCallback,qC=Kt.unstable_shouldYield,XC=Kt.unstable_requestPaint,Ya=Kt.unstable_now,WC=Kt.unstable_getCurrentPriorityLevel,s_=Kt.unstable_ImmediatePriority,r_=Kt.unstable_UserBlockingPriority,tf=Kt.unstable_NormalPriority,YC=Kt.unstable_LowPriority,o_=Kt.unstable_IdlePriority,ZC=Kt.log,KC=Kt.unstable_setDisableYieldValue,$l=null,Za=null;function Qi(t){if(typeof ZC=="function"&&KC(t),Za&&typeof Za.setStrictMode=="function")try{Za.setStrictMode($l,t)}catch{}}var Ka=Math.clz32?Math.clz32:jC,JC=Math.log,QC=Math.LN2;function jC(t){return t>>>=0,t===0?32:31-(JC(t)/QC|0)|0}var hc=256,pc=262144,mc=4194304;function Hs(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function wf(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Hs(n):(r&=o,r!==0?i=Hs(r):a||(a=o&~t,a!==0&&(i=Hs(a))))):(o=n&~s,o!==0?i=Hs(o):r!==0?i=Hs(r):a||(a=n&~t,a!==0&&(i=Hs(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function eu(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function l_(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-Ka(a),i=1<<n;e|=t[n],a&=~i}return e}function $C(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function u_(){var t=mc;return mc<<=1,(mc&62914560)===0&&(mc=4194304),t}function xp(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function tu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function eT(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var f=31-Ka(a),p=1<<f;o[f]=0,l[f]=-1;var d=u[f];if(d!==null)for(u[f]=null,f=0;f<d.length;f++){var h=d[f];h!==null&&(h.lane&=-536870913)}a&=~p}n!==0&&c_(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function c_(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Ka(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function f_(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Ka(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function d_(t,e){var a=e&-e;return a=(a&42)!==0?1:ig(a),(a&(t.suspendedLanes|e))!==0?0:a}function ig(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function sg(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function h_(){var t=ct.p;return t!==0?t:(t=window.event,t===void 0?32:ZM(t.type))}function vv(t,e){var a=ct.p;try{return ct.p=t,e()}finally{ct.p=a}}var Mi=Math.random().toString(36).slice(2),sa="__reactFiber$"+Mi,Ba="__reactProps$"+Mi,To="__reactContainer$"+Mi,yv="__reactEvents$"+Mi,tT="__reactListeners$"+Mi,aT="__reactHandles$"+Mi,_v="__reactResources$"+Mi,au="__reactMarker$"+Mi,af="__reactLoad$"+Mi;function Ef(t){delete t[sa],delete t[Ba],delete t[tT],delete t[aT]}function qs(t){var e;if(e=t[sa])return e;for(var a=t.parentNode;a;){if(e=a[To]||a[sa]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Ny(t);t!==null;){if(a=t[sa])return a;t=Ny(t)}return e}t=a,a=t.parentNode}return null}function Ao(t){if(t=t[sa]||t[To]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function _l(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(J(33))}function to(t){var e=t[_v];return e||(e=t[_v]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ta(t){t[au]=!0}function p_(t){t[af]=void 0}var m_=new Set,g_={};function rr(t,e){ho(t,e),ho(t+"Capture",e)}function ho(t,e){for(g_[t]=e,t=0;t<e.length;t++)m_.add(e[t])}var nT=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Sv={},Mv={};function iT(t){return em.call(Mv,t)?!0:em.call(Sv,t)?!1:nT.test(t)?Mv[t]=!0:(Sv[t]=!0,!1)}var ot=!1;function bv(){var t=ot;return ot=!1,t}function Uc(t,e,a){if(iT(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function gc(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function ci(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,n)}}function Ga(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function x_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function sT(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function tm(t){if(!t._valueTracker){var e=x_(t)?"checked":"value";t._valueTracker=sT(t,e,""+t[e])}}function v_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=x_(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}var rT=/[\n"\\]/g;function fn(t){return t.replace(rT,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function am(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Ga(e)):t.value!==""+Ga(e)&&(t.value=""+Ga(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?r==="number"&&t.value==e?vp(t,Ga(t.value)):vp(t,Ga(e)):a!=null?vp(t,Ga(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Ga(o):t.removeAttribute("name")}function y_(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){tm(t);return}a=a!=null?""+Ga(a):"",e=e!=null?""+Ga(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),tm(t)}function vp(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function ao(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+Ga(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function __(t,e,a){if(e!=null&&(e=""+Ga(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Ga(a):""}function S_(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(J(92));if(yl(n)){if(1<n.length)throw Error(J(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=Ga(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),tm(t)}function po(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var oT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Cv(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||oT.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function M_(t,e,a){if(e!=null&&typeof e!="object")throw Error(J(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="",ot=!0);for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&(Cv(t,i,n),ot=!0)}else for(var s in e)e.hasOwnProperty(s)&&Cv(t,s,e[s])}function rg(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pc(t){return uT.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Yn(){}var nm=null;function og(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Wr=null,no=null;function Tv(t){var e=Ao(t);if(e&&(t=e.stateNode)){var a=t[Ba]||null;e:switch(t=e.stateNode,e.type){case"input":if(am(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fn(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[Ba]||null;if(!i)throw Error(J(90));am(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&v_(n)}break e;case"textarea":__(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&ao(t,!!a.multiple,e,!1)}}}var yp=!1;function b_(t,e,a){if(yp)return t(e,a);yp=!0;try{var n=t(e);return n}finally{if(yp=!1,(Wr!==null||no!==null)&&(Gf(),Wr&&(e=Wr,t=no,no=Wr=null,Tv(e),t)))for(e=0;e<t.length;e++)Tv(t[e])}}function Nl(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Ba]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(J(231,e,typeof a));return a}var gi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),im=!1;if(gi)try{Nr={},Object.defineProperty(Nr,"passive",{get:function(){im=!0}}),window.addEventListener("test",Nr,Nr),window.removeEventListener("test",Nr,Nr)}catch{im=!1}var Nr,ji=null,lg=null,Oc=null;function C_(){if(Oc)return Oc;var t,e=lg,a=e.length,n,i="value"in ji?ji.value:ji.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return Oc=i.slice(t,1<n?1-n:void 0)}function Bc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function xc(){return!0}function Av(){return!1}function Aa(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?xc:Av,this.isPropagationStopped=Av,this}return Mt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=xc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=xc)},persist:function(){},isPersistent:xc}),e}var vs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},If=Aa(vs),nu=Mt({},vs,{view:0,detail:0}),cT=Aa(nu),_p,Sp,hl,Rf=Mt({},nu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ug,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==hl&&(hl&&t.type==="mousemove"?(_p=t.screenX-hl.screenX,Sp=t.screenY-hl.screenY):Sp=_p=0,hl=t),_p)},movementY:function(t){return"movementY"in t?t.movementY:Sp}}),Lv=Aa(Rf),fT=Mt({},Rf,{dataTransfer:0}),dT=Aa(fT),hT=Mt({},nu,{relatedTarget:0}),Mp=Aa(hT),pT=Mt({},vs,{animationName:0,elapsedTime:0,pseudoElement:0}),mT=Aa(pT),gT=Mt({},vs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),xT=Aa(gT),vT=Mt({},vs,{data:0}),wv=Aa(vT),yT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_T={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ST={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function MT(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ST[t])?!!e[t]:!1}function ug(){return MT}var bT=Mt({},nu,{key:function(t){if(t.key){var e=yT[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Bc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?_T[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ug,charCode:function(t){return t.type==="keypress"?Bc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),CT=Aa(bT),TT=Mt({},Rf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ev=Aa(TT),AT=Mt({},vs,{submitter:0}),LT=Aa(AT),wT=Mt({},nu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ug}),ET=Aa(wT),IT=Mt({},vs,{propertyName:0,elapsedTime:0,pseudoElement:0}),RT=Aa(IT),DT=Mt({},Rf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),UT=Aa(DT),PT=Mt({},vs,{newState:0,oldState:0,source:0}),OT=Aa(PT),BT=[9,13,27,32],cg=gi&&"CompositionEvent"in window,bl=null;gi&&"documentMode"in document&&(bl=document.documentMode);var NT=gi&&"TextEvent"in window&&!bl,T_=gi&&(!cg||bl&&8<bl&&11>=bl),Iv=" ",Rv=!1;function A_(t,e){switch(t){case"keyup":return BT.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function L_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Yr=!1;function FT(t,e){switch(t){case"compositionend":return L_(e);case"keypress":return e.which!==32?null:(Rv=!0,Iv);case"textInput":return t=e.data,t===Iv&&Rv?null:t;default:return null}}function zT(t,e){if(Yr)return t==="compositionend"||!cg&&A_(t,e)?(t=C_(),Oc=lg=ji=null,Yr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return T_&&e.locale!=="ko"?null:e.data;default:return null}}var kT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dv(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!kT[t.type]:e==="textarea"}function w_(t,e,a,n){Wr?no?no.push(n):no=[n]:Wr=n,e=Tf(e,"onChange"),0<e.length&&(a=new If("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Cl=null,Fl=null;function HT(t){bM(t,0)}function Df(t){var e=_l(t);if(v_(e))return t}function Uv(t,e){if(t==="change")return e}var E_=!1;gi&&(gi?(yc="oninput"in document,yc||(bp=document.createElement("div"),bp.setAttribute("oninput","return;"),yc=typeof bp.oninput=="function"),vc=yc):vc=!1,E_=vc&&(!document.documentMode||9<document.documentMode));var vc,yc,bp;function Pv(){Cl&&(Cl.detachEvent("onpropertychange",I_),Fl=Cl=null)}function I_(t){if(t.propertyName==="value"&&Df(Fl)){var e=[];w_(e,Fl,t,og(t)),b_(HT,e)}}function VT(t,e,a){t==="focusin"?(Pv(),Cl=e,Fl=a,Cl.attachEvent("onpropertychange",I_)):t==="focusout"&&Pv()}function GT(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Df(Fl)}function qT(t,e){if(t==="click")return Df(e)}function XT(t,e){if(t==="input"||t==="change")return Df(e)}function WT(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Qa=typeof Object.is=="function"?Object.is:WT;function zl(t,e){if(Qa(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!em.call(e,i)||!Qa(t[i],e[i]))return!1}return!0}function sm(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ov(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Bv(t,e){var a=Ov(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Ov(a)}}function R_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?R_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function D_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=sm(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=sm(t.document)}return e}function fg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var YT=gi&&"documentMode"in document&&11>=document.documentMode,Zr=null,rm=null,Tl=null,om=!1;function Nv(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;om||Zr==null||Zr!==sm(n)||(n=Zr,"selectionStart"in n&&fg(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Tl&&zl(Tl,n)||(Tl=n,n=Tf(rm,"onSelect"),0<n.length&&(e=new If("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Zr)))}function zs(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Kr={animationend:zs("Animation","AnimationEnd"),animationiteration:zs("Animation","AnimationIteration"),animationstart:zs("Animation","AnimationStart"),transitionrun:zs("Transition","TransitionRun"),transitionstart:zs("Transition","TransitionStart"),transitioncancel:zs("Transition","TransitionCancel"),transitionend:zs("Transition","TransitionEnd")},Cp={},U_={};gi&&(U_=document.createElement("div").style,"AnimationEvent"in window||(delete Kr.animationend.animation,delete Kr.animationiteration.animation,delete Kr.animationstart.animation),"TransitionEvent"in window||delete Kr.transitionend.transition);function or(t){if(Cp[t])return Cp[t];if(!Kr[t])return t;var e=Kr[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in U_)return Cp[t]=e[a];return t}var P_=or("animationend"),O_=or("animationiteration"),B_=or("animationstart"),ZT=or("transitionrun"),KT=or("transitionstart"),JT=or("transitioncancel"),N_=or("transitionend"),F_=new Map,lm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lm.push("scrollEnd");function wn(t,e){F_.set(t,e),rr(e,[t])}var QT=0;function xi(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ln.identifierPrefix;var a=QT++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function Fv(t){if(t==null||typeof t=="string")return t;var e=null,a=co;if(a!==null)for(var n=0;n<a.length;n++){var i=t[a[n]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function bi(t,e){return t=Fv(t),e=Fv(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var nf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ln=[],Jr=0,dg=0;function Uf(){for(var t=Jr,e=dg=Jr=0;e<t;){var a=ln[e];ln[e++]=null;var n=ln[e];ln[e++]=null;var i=ln[e];ln[e++]=null;var s=ln[e];if(ln[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&z_(a,i,s)}}function Pf(t,e,a,n){ln[Jr++]=t,ln[Jr++]=e,ln[Jr++]=a,ln[Jr++]=n,dg|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function hg(t,e,a,n){return Pf(t,e,a,n),sf(t)}function lr(t,e){return Pf(t,null,null,e),sf(t)}function z_(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-Ka(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function sf(t){if(50<Ol)throw Ol=0,Wc=null,Error(J(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Qr={};function jT(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ua(t,e,a,n){return new jT(t,e,a,n)}function pg(t){return t=t.prototype,!(!t||!t.isReactComponent)}function pi(t,e){var a=t.alternate;return a===null?(a=Ua(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function k_(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Nc(t,e,a,n,i,s){var r=0;if(n=t,typeof n=="function")pg(n)&&(r=1);else if(typeof n=="string")r=CL(t,a,Jn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(n){case Kp:return t=Ua(31,a,e,i),t.elementType=Kp,t.lanes=s,t;case qr:return Ys(a.children,i,s,e);case n_:r=8,i|=24;break;case Wp:return t=Ua(12,a,e,i|2),t.elementType=Wp,t.lanes=s,t;case Yp:return t=Ua(13,a,e,i),t.elementType=Yp,t.lanes=s,t;case Zp:return t=Ua(19,a,e,i),t.elementType=Zp,t.lanes=s,t;case zC:case Jp:return t=i|32,t=Ua(30,a,e,t),t.elementType=Jp,t.lanes=s,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Wn:r=10;break e;case i_:r=9;break e;case tg:r=11;break e;case ag:r=14;break e;case Zi:r=16,n=null;break e}r=29,a=Error(J(130,t===null?"null":typeof t,"")),n=null}return e=Ua(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function Ys(t,e,a,n){return t=Ua(7,t,n,e),t.lanes=a,t}function Tp(t,e,a){return t=Ua(6,t,null,e),t.lanes=a,t}function H_(t){var e=Ua(18,null,null,0);return e.stateNode=t,e}function Ap(t,e,a){return e=Ua(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var zv=new WeakMap;function dn(t,e){if(typeof t=="object"&&t!==null){var a=zv.get(t);return a!==void 0?a:(e={value:t,source:e,stack:xv(e)},zv.set(t,e),e)}return{value:t,source:e,stack:xv(e)}}var jr=[],$r=0,rf=null,kl=0,un=[],cn=0,hs=null,Zn=1,Kn="";function di(t,e){jr[$r++]=kl,jr[$r++]=rf,rf=t,kl=e}function V_(t,e,a){un[cn++]=Zn,un[cn++]=Kn,un[cn++]=hs,hs=t;var n=Zn;t=Kn;var i=32-Ka(n)-1;n&=~(1<<i),a+=1;var s=32-Ka(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,Zn=1<<32-Ka(e)+i|a<<i|n,Kn=s+t}else Zn=1<<s|a<<i|n,Kn=t}function Of(t){t.return!==null&&(di(t,1),V_(t,1,0))}function mg(t){for(;t===rf;)rf=jr[--$r],jr[$r]=null,kl=jr[--$r],jr[$r]=null;for(;t===hs;)hs=un[--cn],un[cn]=null,Kn=un[--cn],un[cn]=null,Zn=un[--cn],un[cn]=null}function G_(t,e){un[cn++]=Zn,un[cn++]=Kn,un[cn++]=hs,Zn=e.id,Kn=e.overflow,hs=t}var aa=null,At=null,Je=!1,is=null,hn=!1,um=Error(J(519));function ps(t){var e=Error(J(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Hl(dn(e,t)),um}function kv(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[sa]=t,e[Ba]=n,a){case"dialog":et("cancel",e),et("close",e);break;case"iframe":case"object":case"embed":et("load",e);break;case"video":case"audio":for(a=0;a<Xl.length;a++)et(Xl[a],e);break;case"source":et("error",e);break;case"img":case"image":case"link":et("error",e),et("load",e);break;case"details":et("toggle",e);break;case"input":et("invalid",e),y_(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":et("invalid",e);break;case"textarea":et("invalid",e),S_(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||TM(e.textContent,a)?(n.popover!=null&&(et("beforetoggle",e),et("toggle",e)),n.onScroll!=null&&et("scroll",e),n.onScrollEnd!=null&&et("scrollend",e),n.onClick!=null&&(e.onclick=Yn),e=!0):e=!1,e||ps(t,!0)}function of(t){for(aa=t.return;aa;)switch(aa.tag){case 5:case 31:case 13:hn=!1;return;case 27:case 3:hn=!0;return;default:aa=aa.return}}function Fr(t){if(t!==aa)return!1;if(!Je)return of(t),Je=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Ym(t.type,t.memoizedProps)),a=!a),a&&At&&ps(t),of(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(J(317));At=By(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(J(317));At=By(t)}else e===27?(e=At,ys(t.type)?(t=Qm,Qm=null,At=t):At=e):At=aa?pn(t.stateNode.nextSibling):null;return!0}function Qs(){At=aa=null,Je=!1}function Lp(){var t=is;return t!==null&&(Ra===null?Ra=t:Ra.push.apply(Ra,t),is=null),t}function Hl(t){is===null?is=[t]:is.push(t)}var cm=$n(null),ur=null,hi=null;function $i(t,e,a){Lt(cm,e._currentValue),e._currentValue=a}function mi(t){t._currentValue=cm.current,oa(cm)}function Fc(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function fm(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),Fc(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(J(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),Fc(r,a,t),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),Fc(i.return,a,t),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function js(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(J(387));if(r=r.memoizedProps,r!==null){var o=i.type;Qa(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===jc.current){if(r=i.alternate,r===null)throw Error(J(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(Mo):t=[Mo])}i=i.return}return t!==null&&fm(e,t,a,n),e.flags|=262144,t!==null}function lf(t){for(t=t.firstContext;t!==null;){if(!Qa(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function $s(t){ur=t,hi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ra(t){return q_(ur,t)}function _c(t,e){return ur===null&&$s(t),q_(t,e)}function q_(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},hi===null){if(t===null)throw Error(J(308));hi=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else hi=hi.next=e;return a}var $T=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},eA=Kt.unstable_scheduleCallback,tA=Kt.unstable_NormalPriority,qt={$$typeof:Wn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function gg(){return{controller:new $T,data:new Map,refCount:0}}function iu(t){t.refCount--,t.refCount===0&&eA(tA,function(){t.controller.abort()})}function Hv(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var n=e[t];a.indexOf(n)===-1&&a.push(n)}}}var Sl=null;function aA(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Al=null,dm=0,er=0,io=null;function nA(t,e){if(Al===null){var a=Al=[];dm=0,er=qg(),io={status:"pending",value:void 0,then:function(n){a.push(n)}}}return dm++,e.then(Vv,Vv),e}function Vv(){if(--dm===0&&(Sl=null,Al!==null)){io!==null&&(io.status="fulfilled");var t=Al;Al=null,er=0,io=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function iA(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var Gv=ze.S;ze.S=function(t,e){if(lM=Ya(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&nA(t,e),Sl!==null)for(var a=yo;a!==null;)Hv(a,Sl),a=a.next;if(a=t.types,a!==null){for(var n=yo;n!==null;)Hv(n,a),n=n.next;if(er!==0){n=Sl,n===null&&(n=Sl=[]);for(var i=0;i<a.length;i++){var s=a[i];n.indexOf(s)===-1&&n.push(s)}}}Gv!==null&&Gv(t,e)};var Zs=$n(null);function xg(){var t=Zs.current;return t!==null?t:St.pooledCache}function zc(t,e){e===null?Lt(Zs,Zs.current):Lt(Zs,e.pool)}function X_(){var t=xg();return t===null?null:{parent:qt._currentValue,pool:t}}var Lo=Error(J(460)),vg=Error(J(474)),Bf=Error(J(542)),uf={then:function(){}};function qv(t){return t=t.status,t==="fulfilled"||t==="rejected"}function W_(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Yn,Yn),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Wv(t),t===void 0&&!("reason"in e)?Error(J(600)):t;default:if(typeof e.status=="string")e.then(Yn,Yn);else{if(t=St,t!==null&&100<t.shellSuspendCounter)throw Error(J(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Wv(t),t}throw Ks=e,Lo}}function Vs(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ks=a,Lo):a}}var Ks=null;function Xv(){if(Ks===null)throw Error(J(459));var t=Ks;return Ks=null,t}function Wv(t){if(t===Lo||t===Bf)throw Error(J(483))}var so=null,Vl=0;function Sc(t){var e=Vl;return Vl+=1,so===null&&(so=[]),W_(so,t,e)}function Xi(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Mc(t,e){throw e.$$typeof===FC?Error(J(525)):(t=Object.prototype.toString.call(e),Error(J(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Y_(t){function e(c,g){if(t){var _=c.deletions;_===null?(c.deletions=[g],c.flags|=16):_.push(g)}}function a(c,g){if(!t)return null;for(;g!==null;)e(c,g),g=g.sibling;return null}function n(c){for(var g=new Map;c!==null;)c.key===null?g.set(c.index,c):g.set(c.key,c),c=c.sibling;return g}function i(c,g){return c=pi(c,g),c.index=0,c.sibling=null,c}function s(c,g,_){return c.index=_,t?(_=c.alternate,_!==null?(_=_.index,_<g?(c.flags|=2,g):_):(c.flags|=134217730,g)):(c.flags|=1048576,g)}function r(c){return t&&c.alternate===null&&(c.flags|=134217730),c}function o(c,g,_,y){return g===null||g.tag!==6?(g=Tp(_,c.mode,y),g.return=c,g):(g=i(g,_),g.return=c,g)}function l(c,g,_,y){var T=_.type;return T===qr?(c=f(c,g,_.props.children,y,_.key),Xi(c,_),c):g!==null&&(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Zi&&Vs(T)===g.type)?(g=i(g,_.props),Xi(g,_),g.return=c,g):(g=Nc(_.type,_.key,_.props,null,c.mode,y),Xi(g,_),g.return=c,g)}function u(c,g,_,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=Ap(_,c.mode,y),g.return=c,g):(g=i(g,_.children||[]),g.return=c,g)}function f(c,g,_,y,T){return g===null||g.tag!==7?(g=Ys(_,c.mode,y,T),g.return=c,g):(g=i(g,_),g.return=c,g)}function p(c,g,_){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=Tp(""+g,c.mode,_),g.return=c,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case dc:return _=Nc(g.type,g.key,g.props,null,c.mode,_),Xi(_,g),_.return=c,_;case vl:return g=Ap(g,c.mode,_),g.return=c,g;case Zi:return g=Vs(g),p(c,g,_)}if(yl(g)||dl(g))return g=Ys(g,c.mode,_,null),g.return=c,g;if(typeof g.then=="function")return p(c,Sc(g),_);if(g.$$typeof===Wn)return p(c,_c(c,g),_);Mc(c,g)}return null}function d(c,g,_,y){var T=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return T!==null?null:o(c,g,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case dc:return _.key===T?l(c,g,_,y):null;case vl:return _.key===T?u(c,g,_,y):null;case Zi:return _=Vs(_),d(c,g,_,y)}if(yl(_)||dl(_))return T!==null?null:f(c,g,_,y,null);if(typeof _.then=="function")return d(c,g,Sc(_),y);if(_.$$typeof===Wn)return d(c,g,_c(c,_),y);Mc(c,_)}return null}function h(c,g,_,y,T){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return c=c.get(_)||null,o(g,c,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case dc:return c=c.get(y.key===null?_:y.key)||null,l(g,c,y,T);case vl:return c=c.get(y.key===null?_:y.key)||null,u(g,c,y,T);case Zi:return y=Vs(y),h(c,g,_,y,T)}if(yl(y)||dl(y))return c=c.get(_)||null,f(g,c,y,T,null);if(typeof y.then=="function")return h(c,g,_,Sc(y),T);if(y.$$typeof===Wn)return h(c,g,_,_c(g,y),T);Mc(g,y)}return null}function x(c,g,_,y){for(var T=null,A=null,w=g,I=g=0,b=null;w!==null&&I<_.length;I++){w.index>I?(b=w,w=null):b=w.sibling;var M=d(c,w,_[I],y);if(M===null){w===null&&(w=b);break}t&&w&&M.alternate===null&&e(c,w),g=s(M,g,I),A===null?T=M:A.sibling=M,A=M,w=b}if(I===_.length)return a(c,w),Je&&di(c,I),T;if(w===null){for(;I<_.length;I++)w=p(c,_[I],y),w!==null&&(g=s(w,g,I),A===null?T=w:A.sibling=w,A=w);return Je&&di(c,I),T}for(w=n(w);I<_.length;I++)b=h(w,c,I,_[I],y),b!==null&&(t&&(M=b.alternate,M!==null&&w.delete(M.key===null?I:M.key)),g=s(b,g,I),A===null?T=b:A.sibling=b,A=b);return t&&w.forEach(function(E){return e(c,E)}),Je&&di(c,I),T}function v(c,g,_,y){if(_==null)throw Error(J(151));for(var T=null,A=null,w=g,I=g=0,b=null,M=_.next();w!==null&&!M.done;I++,M=_.next()){w.index>I?(b=w,w=null):b=w.sibling;var E=d(c,w,M.value,y);if(E===null){w===null&&(w=b);break}t&&w&&E.alternate===null&&e(c,w),g=s(E,g,I),A===null?T=E:A.sibling=E,A=E,w=b}if(M.done)return a(c,w),Je&&di(c,I),T;if(w===null){for(;!M.done;I++,M=_.next())M=p(c,M.value,y),M!==null&&(g=s(M,g,I),A===null?T=M:A.sibling=M,A=M);return Je&&di(c,I),T}for(w=n(w);!M.done;I++,M=_.next())M=h(w,c,I,M.value,y),M!==null&&(t&&(b=M.alternate,b!==null&&w.delete(b.key===null?I:b.key)),g=s(M,g,I),A===null?T=M:A.sibling=M,A=M);return t&&w.forEach(function(P){return e(c,P)}),Je&&di(c,I),T}function m(c,g,_,y){if(typeof _=="object"&&_!==null&&_.type===qr&&_.key===null&&_.props.ref===void 0&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case dc:e:{for(var T=_.key;g!==null;){if(g.key===T){if(T=_.type,T===qr){if(g.tag===7){a(c,g.sibling),y=i(g,_.props.children),Xi(y,_),y.return=c,c=y;break e}}else if(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Zi&&Vs(T)===g.type){a(c,g.sibling),y=i(g,_.props),Xi(y,_),y.return=c,c=y;break e}a(c,g);break}else e(c,g);g=g.sibling}_.type===qr?(y=Ys(_.props.children,c.mode,y,_.key),Xi(y,_),y.return=c,c=y):(y=Nc(_.type,_.key,_.props,null,c.mode,y),Xi(y,_),y.return=c,c=y)}return r(c);case vl:e:{for(T=_.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){a(c,g.sibling),y=i(g,_.children||[]),y.return=c,c=y;break e}else{a(c,g);break}else e(c,g);g=g.sibling}y=Ap(_,c.mode,y),y.return=c,c=y}return r(c);case Zi:return _=Vs(_),m(c,g,_,y)}if(yl(_))return x(c,g,_,y);if(dl(_)){if(T=dl(_),typeof T!="function")throw Error(J(150));return _=T.call(_),v(c,g,_,y)}if(typeof _.then=="function")return m(c,g,Sc(_),y);if(_.$$typeof===Wn)return m(c,g,_c(c,_),y);Mc(c,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,g!==null&&g.tag===6?(a(c,g.sibling),y=i(g,_),y.return=c,c=y):(a(c,g),y=Tp(_,c.mode,y),y.return=c,c=y),r(c)):a(c,g)}return function(c,g,_,y){try{Vl=0;var T=m(c,g,_,y);return so=null,T}catch(w){if(w===Lo||w===Bf)throw w;var A=Ua(29,w,null,c.mode);return A.lanes=y,A.return=c,A}finally{}}}var tr=Y_(!0),Z_=Y_(!1),Ki=!1;function yg(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hm(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ss(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function rs(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(ut&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=sf(t),z_(t,null,a),e}return Pf(t,n,e,a),sf(t)}function Ll(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,f_(t,a)}}function wp(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var pm=!1;function wl(){if(pm){var t=io;if(t!==null)throw t}}function El(t,e,a,n){pm=!1;var i=t.updateQueue;Ki=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var p=i.baseState;r=0,f=u=l=null,o=s;do{var d=o.lane&-536870913,h=d!==o.lane;if(h?(nt&d)===d:(n&d)===d){d!==0&&d===er&&(pm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,v=o;d=e;var m=a;switch(v.tag){case 1:if(x=v.payload,typeof x=="function"){p=x.call(m,p,d);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=v.payload,d=typeof x=="function"?x.call(m,p,d):x,d==null)break e;p=Mt({},p,d);break e;case 2:Ki=!0}}d=o.callback,d!==null&&(t.flags|=64,h&&(t.flags|=8192),h=i.callbacks,h===null?i.callbacks=[d]:h.push(d))}else h={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=h,l=p):f=f.next=h,r|=d;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);f===null&&(l=p),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=f,s===null&&(i.shared.lanes=0),xs|=r,t.lanes=r,t.memoizedState=p}}function K_(t,e){if(typeof t!="function")throw Error(J(191,t));t.call(e)}function J_(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)K_(a[t],e)}var ms=$n(null),cf=$n(0);function Yv(t,e){t=Si,Lt(cf,t),Lt(ms,e),Si=t|e.baseLanes}function mm(){Lt(cf,Si),Lt(ms,ms.current)}function _g(){Si=cf.current,oa(ms),oa(cf)}var ca=$n(null),ma=null;function os(t){var e=t.alternate;Lt(la,la.current&1),Lt(ca,t),ma===null&&(e===null||ms.current!==null||e.memoizedState!==null)&&(ma=t)}function gm(t){Lt(la,la.current),Lt(ca,t),ma===null&&(ma=t)}function Q_(t){t.tag===22?(Lt(la,la.current),Lt(ca,t),ma===null&&(ma=t)):ls()}function ls(){Lt(la,la.current),Lt(ca,ca.current)}function qa(t){oa(ca),ma===t&&(ma=null),oa(la)}var la=$n(0);function Gl(t,e){Lt(ca,ca.current),Lt(la,e)}function Sg(t){oa(la),oa(ca),ma===t&&(ma=null)}function ff(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Jm(a)||Zg(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var vi=0,Xe=null,yt=null,Gt=null,df=!1,ro=!1,ar=!1,hf=0,ql=0,oo=null,sA=0;function zt(){throw Error(J(321))}function Mg(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Qa(t[a],e[a]))return!1;return!0}function bg(t,e,a,n,i,s){return vi=s,Xe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ze.H=t===null||t.memoizedState===null?wS:ES,ar=!1,s=a(n,i),ar=!1,ro&&(s=$_(e,a,n,i)),j_(t),s}function j_(t){ze.H=pf;var e=yt!==null&&yt.next!==null;if(vi=0,Gt=yt=Xe=null,df=!1,ql=0,oo=null,e)throw Error(J(300));t===null||Xt||(t=t.dependencies,t!==null&&lf(t)&&(Xt=!0))}function $_(t,e,a,n){Xe=t;var i=0;do{if(ro&&(oo=null),ql=0,ro=!1,25<=i)throw Error(J(301));if(i+=1,Gt=yt=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}ze.H=hA,s=e(a,n)}while(ro);return s}function rA(){var t=ze.H,e=t.useState()[0];return e=typeof e.then=="function"?su(e):e,t=t.useState()[0],(yt!==null?yt.memoizedState:null)!==t&&(Xe.flags|=1024),e}function Cg(){var t=hf!==0;return hf=0,t}function Tg(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Ag(t){if(df){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}df=!1}vi=0,Gt=yt=Xe=null,ro=!1,ql=hf=0,oo=null}function Ta(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?Xe.memoizedState=Gt=t:Gt=Gt.next=t,Gt}function Ht(){if(yt===null){var t=Xe.alternate;t=t!==null?t.memoizedState:null}else t=yt.next;var e=Gt===null?Xe.memoizedState:Gt.next;if(e!==null)Gt=e,yt=t;else{if(t===null)throw Xe.alternate===null?Error(J(467)):Error(J(310));yt=t,t={memoizedState:yt.memoizedState,baseState:yt.baseState,baseQueue:yt.baseQueue,queue:yt.queue,next:null},Gt===null?Xe.memoizedState=Gt=t:Gt=Gt.next=t}return Gt}function Nf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function su(t){var e=ql;return ql+=1,oo===null&&(oo=[]),t=W_(oo,t,e),e=Xe,(Gt===null?e.memoizedState:Gt.next)===null&&(e=e.alternate,ze.H=e===null||e.memoizedState===null?wS:ES),t}function Ff(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return su(t);if(t.$$typeof===HC)return;if(t.$$typeof===Wn)return ra(t)}throw Error(J(438,String(t)))}function Lg(t){var e=null,a=Xe.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=Xe.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Nf(),Xe.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=kC;return e.index++,a}function yi(t,e){return typeof e=="function"?e(t):e}function kc(t){var e=Ht();return wg(e,yt,t)}function wg(t,e,a){var n=t.queue;if(n===null)throw Error(J(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,f=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(nt&p)===p:(vi&p)===p){var d=u.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===er&&(f=!0);else if((vi&d)===d){u=u.next,d===er&&(f=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,Xe.lanes|=d,xs|=d;p=u.action,ar&&a(s,p),s=u.hasEagerState?u.eagerState:a(s,p)}else d={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,r=s):l=l.next=d,Xe.lanes|=p,xs|=p;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!Qa(s,t.memoizedState)&&(Xt=!0,f&&(a=io,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function Ep(t){var e=Ht(),a=e.queue;if(a===null)throw Error(J(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);Qa(s,e.memoizedState)||(Xt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function eS(t,e,a){var n=Xe,i=Ht(),s=Je;if(s){if(a===void 0)throw Error(J(407));a=a()}else a=e();var r=!Qa((yt||i).memoizedState,a);if(r&&(i.memoizedState=a,Xt=!0),i=i.queue,Eg(nS.bind(null,n,i,t),[t]),t=i.getSnapshot!==e||r||Gt!==null&&(Gt.memoizedState.tag&1)!==0,mo(t?9:8,{destroy:void 0},aS.bind(null,n,i,a,e),null),t){if(n.flags|=2048,St===null)throw Error(J(349));s||(vi&127)!==0||tS(n,e,a)}return a}function tS(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=Xe.updateQueue,e===null?(e=Nf(),Xe.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function aS(t,e,a,n){e.value=a,e.getSnapshot=n,iS(e)&&sS(t)}function nS(t,e,a){return a(function(){iS(e)&&sS(t)})}function iS(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Qa(t,a)}catch{return!0}}function sS(t){var e=lr(t,2);e!==null&&Pa(e,t,2)}function xm(t){var e=Ta();if(typeof t=="function"){var a=t;if(t=a(),ar){Qi(!0);try{a()}finally{Qi(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yi,lastRenderedState:t},e}function rS(t,e,a,n){return t.baseState=a,wg(t,yt,typeof n=="function"?n:yi)}function oA(t,e,a,n,i){if(kf(t))throw Error(J(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};ze.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,oS(e,s)):(s.next=a.next,e.pending=a.next=s)}}function oS(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=ze.T,r={};r.types=s!==null?s.types:null,ze.T=r;try{var o=a(i,n),l=ze.S;l!==null&&l(r,o),Zv(t,e,o)}catch(u){vm(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),ze.T=s}}else try{s=a(i,n),Zv(t,e,s)}catch(u){vm(t,e,u)}}function Zv(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Kv(t,e,n)},function(n){return vm(t,e,n)}):Kv(t,e,a)}function Kv(t,e,a){e.status="fulfilled",e.value=a,lS(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,oS(t,a)))}function vm(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,lS(e),e=e.next;while(e!==n)}t.action=null}function lS(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function uS(t,e){return e}function Jv(t,e){if(Je){var a=St.formState;if(a!==null){e:{var n=Xe;if(Je){if(At){t:{for(var i=At,s=hn;i.nodeType!==8;){if(!s){i=null;break t}if(i=pn(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){At=pn(i.nextSibling),n=i.data==="F!";break e}}ps(n)}n=!1}n&&(e=a[0])}}return a=Ta(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:uS,lastRenderedState:e},a.queue=n,a=TS.bind(null,Xe,n),n.dispatch=a,n=xm(!1),s=Ug.bind(null,Xe,!1,n.queue),n=Ta(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=oA.bind(null,Xe,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function Qv(t){var e=Ht();return cS(e,yt,t)}function cS(t,e,a){if(e=wg(t,e,uS)[0],t=kc(yi)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=su(e)}catch(r){throw r===Lo?Bf:r}else n=e;e=Ht();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(Xe.flags|=2048,mo(9,{destroy:void 0},lA.bind(null,i,a),null)),[n,s,t]}function lA(t,e){t.action=e}function jv(t){var e=Ht(),a=yt;if(a!==null)return cS(e,a,t);Ht(),e=e.memoizedState,a=Ht();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function mo(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=Xe.updateQueue,e===null&&(e=Nf(),Xe.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function fS(){return Ht().memoizedState}function Hc(t,e,a,n){var i=Ta();Xe.flags|=t,i.memoizedState=mo(1|e,{destroy:void 0},a,n===void 0?null:n)}function zf(t,e,a,n){var i=Ht();n=n===void 0?null:n;var s=i.memoizedState.inst;yt!==null&&n!==null&&Mg(n,yt.memoizedState.deps)?i.memoizedState=mo(e,s,a,n):(Xe.flags|=t,i.memoizedState=mo(1|e,s,a,n))}function $v(t,e){Hc(8390656,8,t,e)}function Eg(t,e){zf(2048,8,t,e)}function uA(t){Xe.flags|=4;var e=Xe.updateQueue;if(e===null)e=Nf(),Xe.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function dS(t){var e=Ht().memoizedState;return uA({ref:e,nextImpl:t}),function(){if((ut&2)!==0)throw Error(J(440));return e.impl.apply(void 0,arguments)}}function hS(t,e){return zf(4,2,t,e)}function pS(t,e){return zf(4,4,t,e)}function mS(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function gS(t,e,a){a=a!=null?a.concat([t]):null,zf(4,4,mS.bind(null,e,t),a)}function Ig(){}function xS(t,e){var a=Ht();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Mg(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function vS(t,e){var a=Ht();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Mg(e,n[1]))return n[0];if(n=t(),ar){Qi(!0);try{t()}finally{Qi(!1)}}return a.memoizedState=[n,e],n}function Rg(t,e,a){return a===void 0||(vi&1073741824)!==0&&(nt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=cM(),Xe.lanes|=t,xs|=t,a)}function yS(t,e,a,n){return Qa(a,e)?a:ms.current!==null?(t=Rg(t,a,n),Qa(t,e)||(Xt=!0),t):(vi&106)===0||(vi&1073741824)!==0&&(nt&261930)===0?(Xt=!0,t.memoizedState=a):(t=cM(),Xe.lanes|=t,xs|=t,e)}function _S(t,e,a,n,i){var s=ct.p;ct.p=s!==0&&8>s?s:8;var r=ze.T,o={};o.types=r!==null?r.types:null,ze.T=o,Ug(t,!1,e,a);try{var l=i(),u=ze.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=iA(l,n);Il(t,e,f,Ja(t))}else Il(t,e,n,Ja(t))}catch(p){Il(t,e,{then:function(){},status:"rejected",reason:p},Ja())}finally{ct.p=s,r!==null&&o.types!==null&&(r.types=o.types),ze.T=r}}function cA(){}function ym(t,e,a,n){if(t.tag!==5)throw Error(J(476));var i=SS(t).queue;_S(t,i,e,Ws,a===null?cA:function(){return MS(t),a(n)})}function SS(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Ws,baseState:Ws,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:yi,lastRenderedState:Ws},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:yi,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function MS(t){var e=SS(t);e.next===null&&(e=t.alternate.memoizedState),Il(t,e.next.queue,{},Ja())}function Dg(){return ra(Mo)}function bS(){return Ht().memoizedState}function CS(){return Ht().memoizedState}function fA(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Ja();t=ss(a);var n=rs(e,t,a);n!==null&&(Pa(n,e,a),Ll(n,e,a)),e={cache:gg()},t.payload=e;return}e=e.return}}function dA(t,e,a){var n=Ja();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},kf(t)?AS(e,a):(a=hg(t,e,a,n),a!==null&&(Pa(a,t,n),LS(a,e,n)))}function TS(t,e,a){var n=Ja();Il(t,e,a,n)}function Il(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(kf(t))AS(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,Qa(o,r))return Pf(t,e,i,0),St===null&&Uf(),!1}catch{}finally{}if(a=hg(t,e,i,n),a!==null)return Pa(a,t,n),LS(a,e,n),!0}return!1}function Ug(t,e,a,n){if(n={lane:2,revertLane:qg(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},kf(t)){if(e)throw Error(J(479))}else e=hg(t,a,n,2),e!==null&&Pa(e,t,2)}function kf(t){var e=t.alternate;return t===Xe||e!==null&&e===Xe}function AS(t,e){ro=df=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function LS(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,f_(t,a)}}var pf={readContext:ra,use:Ff,useCallback:zt,useContext:zt,useEffect:zt,useImperativeHandle:zt,useLayoutEffect:zt,useInsertionEffect:zt,useMemo:zt,useReducer:zt,useRef:zt,useState:zt,useDebugValue:zt,useDeferredValue:zt,useTransition:zt,useSyncExternalStore:zt,useId:zt,useHostTransitionStatus:zt,useFormState:zt,useActionState:zt,useOptimistic:zt,useMemoCache:zt,useCacheRefresh:zt,useEffectEvent:zt},wS={readContext:ra,use:Ff,useCallback:function(t,e){return Ta().memoizedState=[t,e===void 0?null:e],t},useContext:ra,useEffect:$v,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Hc(4194308,4,mS.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Hc(4194308,4,t,e)},useInsertionEffect:function(t,e){Hc(4,2,t,e)},useMemo:function(t,e){var a=Ta();e=e===void 0?null:e;var n=t();if(ar){Qi(!0);try{t()}finally{Qi(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Ta();if(a!==void 0){var i=a(e);if(ar){Qi(!0);try{a(e)}finally{Qi(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=dA.bind(null,Xe,t),[n.memoizedState,t]},useRef:function(t){var e=Ta();return t={current:t},e.memoizedState=t},useState:function(t){t=xm(t);var e=t.queue,a=TS.bind(null,Xe,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Ig,useDeferredValue:function(t,e){var a=Ta();return Rg(a,t,e)},useTransition:function(){var t=xm(!1);return t=_S.bind(null,Xe,t.queue,!0,!1),Ta().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=Xe,i=Ta();if(Je){if(a===void 0)throw Error(J(407));a=a()}else{if(a=e(),St===null)throw Error(J(349));(nt&127)!==0||tS(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,$v(nS.bind(null,n,s,t),[t]),n.flags|=2048,mo(9,{destroy:void 0},aS.bind(null,n,s,a,e),null),a},useId:function(){var t=Ta(),e=St.identifierPrefix;if(Je){var a=Kn,n=Zn;a=(n&~(1<<32-Ka(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=hf++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=sA++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Dg,useFormState:Jv,useActionState:Jv,useOptimistic:function(t){var e=Ta();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Ug.bind(null,Xe,!0,a),a.dispatch=e,[t,e]},useMemoCache:Lg,useCacheRefresh:function(){return Ta().memoizedState=fA.bind(null,Xe)},useEffectEvent:function(t){var e=Ta(),a={impl:t};return e.memoizedState=a,function(){if((ut&2)!==0)throw Error(J(440));return a.impl.apply(void 0,arguments)}}},ES={readContext:ra,use:Ff,useCallback:xS,useContext:ra,useEffect:Eg,useImperativeHandle:gS,useInsertionEffect:hS,useLayoutEffect:pS,useMemo:vS,useReducer:kc,useRef:fS,useState:function(){return kc(yi)},useDebugValue:Ig,useDeferredValue:function(t,e){var a=Ht();return yS(a,yt.memoizedState,t,e)},useTransition:function(){var t=kc(yi)[0],e=Ht().memoizedState;return[typeof t=="boolean"?t:su(t),e]},useSyncExternalStore:eS,useId:bS,useHostTransitionStatus:Dg,useFormState:Qv,useActionState:Qv,useOptimistic:function(t,e){var a=Ht();return rS(a,yt,t,e)},useMemoCache:Lg,useCacheRefresh:CS,useEffectEvent:dS},hA={readContext:ra,use:Ff,useCallback:xS,useContext:ra,useEffect:Eg,useImperativeHandle:gS,useInsertionEffect:hS,useLayoutEffect:pS,useMemo:vS,useReducer:Ep,useRef:fS,useState:function(){return Ep(yi)},useDebugValue:Ig,useDeferredValue:function(t,e){var a=Ht();return yt===null?Rg(a,t,e):yS(a,yt.memoizedState,t,e)},useTransition:function(){var t=Ep(yi)[0],e=Ht().memoizedState;return[typeof t=="boolean"?t:su(t),e]},useSyncExternalStore:eS,useId:bS,useHostTransitionStatus:Dg,useFormState:jv,useActionState:jv,useOptimistic:function(t,e){var a=Ht();return yt!==null?rS(a,yt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Lg,useCacheRefresh:CS,useEffectEvent:dS};function Ip(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:Mt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var _m={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Ja(),i=ss(n);i.payload=e,a!=null&&(i.callback=a),e=rs(t,i,n),e!==null&&(Pa(e,t,n),Ll(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Ja(),i=ss(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=rs(t,i,n),e!==null&&(Pa(e,t,n),Ll(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Ja(),n=ss(a);n.tag=2,e!=null&&(n.callback=e),e=rs(t,n,a),e!==null&&(Pa(e,t,a),Ll(e,t,a))}};function ey(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!zl(a,n)||!zl(i,s):!0}function ty(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&_m.enqueueReplaceState(e,e.state,null)}function nr(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=Mt({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function IS(t){nf(t)}function RS(t){console.error(t)}function DS(t){nf(t)}function mf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function ay(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Sm(t,e,a){return a=ss(a),a.tag=3,a.payload={element:null},a.callback=function(){mf(t,e)},a}function US(t){return t=ss(t),t.tag=3,t}function PS(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){ay(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){ay(e,a,n),typeof i!="function"&&(us===null?us=new Set([this]):us.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function pA(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&js(e,a,i,!0),a=ca.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ma===null?bf():a.alternate===null&&kt===0&&(kt=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===uf?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Np(t,n,i)),!1;case 22:return a.flags|=65536,n===uf?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Np(t,n,i)),!1}throw Error(J(435,a.tag))}return Np(t,n,i),bf(),!1}if(Je)return e=ca.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==um&&(t=Error(J(422),{cause:n}),Hl(dn(t,a)))):(n!==um&&(e=Error(J(423),{cause:n}),Hl(dn(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=dn(n,a),i=Sm(t.stateNode,n,i),wp(t,i),kt!==4&&(kt=2)),!1;var s=Error(J(520),{cause:n});if(s=dn(s,a),Pl===null?Pl=[s]:Pl.push(s),kt!==4&&(kt=2),e===null)return!0;n=dn(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=Sm(a.stateNode,n,t),wp(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(us===null||!us.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=US(i),PS(i,t,a,n),wp(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Pg=Error(J(461)),Xt=!1;function Yt(t,e,a,n){e.child=t===null?Z_(e,null,a,n):tr(e,t.child,a,n)}function ny(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return $s(e),n=bg(t,e,a,r,s,i),o=Cg(),t!==null&&!Xt?(Tg(t,e,i),_i(t,e,i)):(Je&&o&&Of(e),e.flags|=1,Yt(t,e,n,i),e.child)}function iy(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!pg(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,OS(t,e,s,n,i)):(t=Nc(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Bg(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:zl,a(r,n)&&t.ref===e.ref)return _i(t,e,i)}return e.flags|=1,t=pi(s,n),t.ref=e.ref,t.return=e,e.child=t}function OS(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(zl(s,n)&&t.ref===e.ref)if(Xt=!1,e.pendingProps=n=s,Bg(t,i))(t.flags&131072)!==0&&(Xt=!0);else return e.lanes=t.lanes,_i(t,e,i)}return Mm(t,e,a,n,i)}function BS(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return sy(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&zc(e,s!==null?s.cachePool:null),s!==null?Yv(e,s):mm(),Q_(e);else return n=e.lanes=536870912,sy(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(zc(e,s.cachePool),Yv(e,s),ls(),e.memoizedState=null):(t!==null&&zc(e,null),mm(),ls());return Yt(t,e,i,a),e.child}function Rl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function sy(t,e,a,n,i){var s=xg();return s=s===null?null:{parent:qt._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&zc(e,null),mm(),Q_(e),t!==null&&js(t,e,n,!0),e.childLanes=i,null}function Vc(t,e){return e=Hf({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function ry(t,e,a){return tr(e,t.child,null,a),t=Vc(e,e.pendingProps),t.flags|=2,qa(e),e.memoizedState=null,t}function mA(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Je){if(n.mode==="hidden")return t=Vc(e,n),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Rl(null,t);if(gm(e),(t=At)?(t=BM(t,hn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:hs!==null?{id:Zn,overflow:Kn}:null,retryLane:536870912,hydrationErrors:null},a=H_(t),a.return=e,e.child=a,aa=e,At=null)):t=null,t===null)throw ps(e);return e.lanes=536870912,null}return Vc(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(gm(e),i)if(e.flags&256)e.flags&=-257,e=ry(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(J(558));else if(Xt||js(t,e,a,!1),i=(a&t.childLanes)!==0,Xt||i){if(ms.current===null){if(n=St,n!==null&&(r=d_(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,lr(t,r),Pa(n,t,r),Pg;bf()}e=ry(t,e,a)}else t=s.treeContext,At=pn(r.nextSibling),aa=e,Je=!0,is=null,hn=!1,t!==null&&G_(e,t),e=Vc(e,n),e.flags|=134221824;return e}return t=pi(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function kr(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(J(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Mm(t,e,a,n,i){return $s(e),a=bg(t,e,a,n,void 0,i),n=Cg(),t!==null&&!Xt?(Tg(t,e,i),_i(t,e,i)):(Je&&n&&Of(e),e.flags|=1,Yt(t,e,a,i),e.child)}function oy(t,e,a,n,i,s){return $s(e),e.updateQueue=null,a=$_(e,n,a,i),j_(t),n=Cg(),t!==null&&!Xt?(Tg(t,e,s),_i(t,e,s)):(Je&&n&&Of(e),e.flags|=1,Yt(t,e,a,s),e.child)}function ly(t,e,a,n,i){if($s(e),e.stateNode===null){var s=Qr,r=a.contextType;typeof r=="object"&&r!==null&&(s=ra(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=_m,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},yg(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?ra(r):Qr,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Ip(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&_m.enqueueReplaceState(s,s.state,null),El(e,n,s,i),wl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=nr(a,o);s.props=l;var u=s.context,f=a.contextType;r=Qr,typeof f=="object"&&f!==null&&(r=ra(f));var p=a.getDerivedStateFromProps;f=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&ty(e,s,n,r),Ki=!1;var d=e.memoizedState;s.state=d,El(e,n,s,i),wl(),u=e.memoizedState,o||d!==u||Ki?(typeof p=="function"&&(Ip(e,a,p,n),u=e.memoizedState),(l=Ki||ey(e,a,l,n,d,u,r))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,hm(t,e),r=e.memoizedProps,f=nr(a,r),s.props=f,p=e.pendingProps,d=s.context,u=a.contextType,l=Qr,typeof u=="object"&&u!==null&&(l=ra(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||d!==l)&&ty(e,s,n,l),Ki=!1,d=e.memoizedState,s.state=d,El(e,n,s,i),wl();var h=e.memoizedState;r!==p||d!==h||Ki||t!==null&&t.dependencies!==null&&lf(t.dependencies)?(typeof o=="function"&&(Ip(e,a,o,n),h=e.memoizedState),(f=Ki||ey(e,a,f,n,d,h,l)||t!==null&&t.dependencies!==null&&lf(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,h,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,h,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=h),s.props=n,s.state=h,s.context=l,n=f):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,kr(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=tr(e,t.child,null,i),e.child=tr(e,null,a,i)):Yt(t,e,a,i),e.memoizedState=s.state,t=e.child):t=_i(t,e,i),t}function uy(t,e,a,n){return Qs(),e.flags|=256,Yt(t,e,a,n),e.child}var bm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Cm(t){return{baseLanes:t,cachePool:X_()}}function Tm(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Wa),t}function NS(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(la.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(Je){if(i?os(e):ls(),(t=At)?(t=BM(t,hn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:hs!==null?{id:Zn,overflow:Kn}:null,retryLane:536870912,hydrationErrors:null},a=H_(t),a.return=e,e.child=a,aa=e,At=null)):t=null,t===null)throw ps(e);return Zg(t)?e.lanes=32:e.lanes=536870912,null}return s=n.children,n=n.fallback,i?(ls(),i=e.mode,s=Hf({mode:"hidden",children:s},i),n=Ys(n,i,a,null),s.return=e,n.return=e,s.sibling=n,e.child=s,n=e.child,n.memoizedState=Cm(a),n.childLanes=Tm(t,r,a),e.memoizedState=bm,Rl(null,n)):(os(e),Og(e,s))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return gA(t,e,s,r,n,l,o,a)}return i?(ls(),i=n.fallback,s=e.mode,o=t.child,l=o.sibling,n=pi(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,l!==null?i=pi(l,i):(i=Ys(i,s,a,null),i.flags|=2),i.return=e,n.return=e,n.sibling=i,e.child=n,Rl(null,n),n=e.child,i=t.child.memoizedState,i===null?i=Cm(a):(s=i.cachePool,s!==null?(o=qt._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=X_(),i={baseLanes:i.baseLanes|a,cachePool:s}),n.memoizedState=i,n.childLanes=Tm(t,r,a),e.memoizedState=bm,Rl(t.child,n)):(os(e),a=t.child,t=a.sibling,a=pi(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function Og(t,e){return e=Hf({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Hf(t,e){return t=Ua(22,t,null,e),t.lanes=0,t}function bc(t,e,a){return tr(e,t.child,null,a),t=Og(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function gA(t,e,a,n,i,s,r,o){if(a)return e.flags&256?(os(e),e.flags&=-257,bc(t,e,o)):e.memoizedState!==null?(ls(),e.child=t.child,e.flags|=128,null):(ls(),s=i.fallback,r=e.mode,i=Hf({mode:"visible",children:i.children},r),s=Ys(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,tr(e,t.child,null,o),i=e.child,i.memoizedState=Cm(o),i.childLanes=Tm(t,n,o),e.memoizedState=bm,Rl(null,i));if(os(e),Zg(s)){if(n=s.nextSibling&&s.nextSibling.dataset,n)var l=n.dgst;return n=l,n!==""&&(i=Error(J(419)),i.stack="",i.digest=n,Hl({value:i,source:null,stack:null})),bc(t,e,o)}if(Xt||js(t,e,o,!1),n=(o&t.childLanes)!==0,Xt||n){if(ms.current!==null)return bc(t,e,o);if(n=St,n!==null&&(i=d_(n,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,lr(t,i),Pa(n,t,i),Pg;return Jm(s)||bf(),bc(t,e,o)}return Jm(s)?(e.flags|=192,e.child=t.child,null):(t=r.treeContext,At=pn(s.nextSibling),aa=e,Je=!0,is=null,hn=!1,t!==null&&G_(e,t),e=Og(e,i.children),e.flags|=134221824,e)}function cy(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Fc(t.return,e,a)}function fy(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&ff(a)===null&&(e=t),t=t.sibling}return e}function Cc(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function Rp(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function Am(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=la.current;if(e.flags&128)return Gl(e,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Gl(e,r),i==="backwards"&&t!==null?(Rp(t),Yt(t,e,n,a),Rp(t)):Yt(t,e,n,a),n=Je?kl:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&cy(t,a,e);else if(t.tag===19)cy(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=fy(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,Rp(e)),Cc(e,!0,i,null,s,n);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&ff(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}Cc(e,!0,a,null,s,n);break;case"together":Cc(e,!1,null,null,void 0,n);break;case"independent":e.memoizedState=null;break;default:a=fy(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),Cc(e,!1,i,a,s,n)}return e.child}function dy(t,e,a){var n=e.pendingProps;return $i(e,e.type,n.value),Yt(t,e,n.children,a),e.child}function _i(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),xs|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(js(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(J(153));if(e.child!==null){for(t=e.child,a=pi(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=pi(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Bg(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&lf(t)))}function xA(t,e,a){switch(e.tag){case 3:$c(e,e.stateNode.containerInfo),$i(e,qt,t.memoizedState.cache),Qs();break;case 27:case 5:$p(e);break;case 4:$c(e,e.stateNode.containerInfo);break;case 10:$i(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,gm(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return os(e),e.flags|=128,null;n=js(t,e,a,!1);var i=e.child.childLanes;return n||(a&i)!==0?NS(t,e,a):(os(e),t=_i(t,e,a),t!==null?t.sibling:null)}os(e);break;case 19:if(e.flags&128)return Am(t,e,a);if(i=(t.flags&128)!==0,n=(a&e.childLanes)!==0,n||(js(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return Am(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Gl(e,la.current),n)break;return null;case 22:return e.lanes=0,BS(t,e,a,e.pendingProps);case 24:$i(e,qt,t.memoizedState.cache)}return _i(t,e,a)}function FS(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Xt=!0;else{if(!Bg(t,a)&&(e.flags&128)===0)return Xt=!1,xA(t,e,a);Xt=(t.flags&131072)!==0}else Xt=!1,Je&&(e.flags&1048576)!==0&&V_(e,kl,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Vs(e.elementType),e.type=t,typeof t=="function")pg(t)?(n=nr(t,n),e.tag=1,e=ly(null,e,t,n,a)):(e.tag=0,e=Mm(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===tg){e.tag=11,e=ny(null,e,t,n,a);break e}else if(i===ag){e.tag=14,e=iy(null,e,t,n,a);break e}else if(i===Wn){e.tag=10,e.type=t,e=dy(null,e,a);break e}}throw e=Qp(t)||t,Error(J(306,e,""))}}return e;case 0:return Mm(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=nr(n,e.pendingProps),ly(t,e,n,i,a);case 3:e:{if($c(e,e.stateNode.containerInfo),t===null)throw Error(J(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,hm(t,e),El(e,n,null,a);var r=e.memoizedState;if(n=r.cache,$i(e,qt,n),n!==s.cache&&fm(e,[qt],a,!0),wl(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=uy(t,e,n,a);break e}else if(n!==i){i=dn(Error(J(424)),e),Hl(i),e=uy(t,e,n,a);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(At=pn(t.firstChild),aa=e,Je=!0,is=null,hn=!0,a=Z_(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Qs(),n===i){e=_i(t,e,a);break e}Yt(t,e,n,a)}e=e.child}return e;case 26:return kr(t,e),t===null?(a=zy(e.type,null,e.pendingProps,null))?e.memoizedState=a:Je||(e.stateNode=LM(e.type,e.pendingProps,ns.current,e)):e.memoizedState=zy(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return $p(e),t===null&&Je&&(n=e.stateNode=NM(e.type,e.pendingProps,ns.current),aa=e,hn=!0,i=At,ys(e.type)?(Qm=i,At=pn(n.firstChild)):At=i),Yt(t,e,e.pendingProps.children,a),kr(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Je&&((i=n=At)&&(n=uL(n,e.type,e.pendingProps,hn),n!==null?(e.stateNode=n,aa=e,At=pn(n.firstChild),hn=!1,i=!0):i=!1),i||ps(e)),$p(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,Ym(i,s)?n=null:r!==null&&Ym(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=bg(t,e,rA,null,null,a),Mo._currentValue=i),kr(t,e),Yt(t,e,n,a),e.child;case 6:return t===null&&Je&&((t=a=At)&&(a=cL(a,e.pendingProps,hn),a!==null?(e.stateNode=a,aa=e,At=null,t=!0):t=!1),t||ps(e)),null;case 13:return NS(t,e,a);case 4:return $c(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=tr(e,null,n,a):Yt(t,e,n,a),e.child;case 11:return ny(t,e,e.type,e.pendingProps,a);case 7:return n=e.pendingProps,kr(t,e),Yt(t,e,n,a),e.child;case 8:return Yt(t,e,e.pendingProps.children,a),e.child;case 12:return Yt(t,e,e.pendingProps.children,a),e.child;case 10:return dy(t,e,a);case 9:return i=e.type._context,n=e.pendingProps.children,$s(e),i=ra(i),n=n(i),e.flags|=1,Yt(t,e,n,a),e.child;case 14:return iy(t,e,e.type,e.pendingProps,a);case 15:return OS(t,e,e.type,e.pendingProps,a);case 19:return Am(t,e,a);case 31:return mA(t,e,a);case 22:return BS(t,e,a,e.pendingProps);case 24:return $s(e),n=ra(qt),t===null?(i=xg(),i===null&&(i=St,s=gg(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},yg(e),$i(e,qt,i)):((t.lanes&a)!==0&&(hm(t,e),El(e,null,null,a),wl()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),$i(e,qt,n)):(n=s.cache,$i(e,qt,n),n!==i.cache&&fm(e,[qt],a,!0))),Yt(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=e.pendingProps,n.name!=null&&n.name!=="auto"?e.flags|=t===null?18882560:18874368:Je&&Of(e),t!==null&&t.memoizedProps.name!==n.name?e.flags|=4194816:kr(t,e),Yt(t,e,n.children,a),e.child;case 29:throw e.pendingProps}throw Error(J(156,e.tag))}function fi(t){t.flags|=4}function Dp(t,e,a,n,i){var s;if((s=(t.mode&32)!==0)&&(s=a===null?Vy(e,n):Vy(e,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),s){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(hM())t.flags|=8192;else throw Ks=uf,vg}else t.flags&=-16777217}function hy(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!HM(e))if(hM())t.flags|=8192;else throw Ks=uf,vg}function Tc(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?u_():536870912,t.lanes|=e,go|=e)}function pl(t,e){if(!Je)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function Tt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function vA(t,e,a){var n=e.pendingProps;switch(mg(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tt(e),null;case 1:return Tt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),mi(qt),fo(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Fr(e)?fi(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Lp())),Tt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(fi(e),s!==null?(Tt(e),hy(e,s)):(Tt(e),Dp(e,i,null,n,a))):s?s!==t.memoizedState?(fi(e),Tt(e),hy(e,s)):(Tt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&fi(e),Tt(e),Dp(e,i,t,n,a)),null;case 27:if(ef(e),a=ns.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&fi(e);else{if(!n){if(e.stateNode===null)throw Error(J(166));return Tt(e),e.subtreeFlags&=-33554433,null}t=Jn.current,Fr(e)?kv(e,t):(t=NM(i,n,a),e.stateNode=t,fi(e))}return Tt(e),e.subtreeFlags&=-33554433,null;case 5:if(ef(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&fi(e);else{if(!n){if(e.stateNode===null)throw Error(J(166));return Tt(e),e.subtreeFlags&=-33554433,null}if(s=Jn.current,Fr(e))kv(e,s);else{var r=Yl(ns.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[sa]=e,s[Ba]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(ua(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&fi(e)}}return Tt(e),e.subtreeFlags&=-33554433,Dp(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&fi(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(J(166));if(t=ns.current,Fr(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=aa,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[sa]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||TM(t.nodeValue,a)),t||ps(e,!0)}else t=Yl(t).createTextNode(n),t[sa]=e,e.stateNode=t}return Tt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Fr(e),a!==null){if(t===null){if(!n)throw Error(J(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(J(557));t[sa]=e}else Qs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Tt(e),t=!1}else a=Lp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(qa(e),e):(qa(e),null);if((e.flags&128)!==0)throw Error(J(558))}return Tt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Fr(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(J(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(J(317));i[sa]=e}else Qs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Tt(e),i=!1}else i=Lp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(qa(e),e):(qa(e),null)}return qa(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Tc(e,e.updateQueue),Tt(e),null);case 4:return fo(),t===null&&Xg(e.stateNode.containerInfo),e.flags|=67108864,Tt(e),null;case 10:return mi(e.type),Tt(e),null;case 19:if(Sg(e),n=e.memoizedState,n===null)return Tt(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)pl(n,!1);else{if(kt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=ff(t),s!==null){for(e.flags|=128,pl(n,!1),t=s.updateQueue,e.updateQueue=t,Tc(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)k_(a,t),a=a.sibling;return Gl(e,la.current&1|2),Je&&di(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Ya()>Sf&&(e.flags|=128,i=!0,pl(n,!1),e.lanes=4194304)}else{if(!i)if(t=ff(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,Tc(e,t),pl(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!s.alternate&&!Je)return Tt(e),null}else 2*Ya()-n.renderingStartTime>Sf&&a!==536870912&&(e.flags|=128,i=!0,pl(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}if(n.tail!==null){t=n.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Ya(),t.sibling=null,s=la.current,s=i?s&1|2:s&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||Je?Gl(e,s):(a=s,Lt(ca,e),Lt(la,a),ma===null&&(ma=e)),Je&&di(e,n.treeForkCount),t}return Tt(e),null;case 22:case 23:return qa(e),_g(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Tt(e),e.subtreeFlags&6&&(e.flags|=8192)):Tt(e),a=e.updateQueue,a!==null&&Tc(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&oa(Zs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),mi(qt),Tt(e),null;case 25:return null;case 30:return e.flags|=33554432,Tt(e),null}throw Error(J(156,e.tag))}function yA(t,e){switch(mg(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return mi(qt),fo(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return ef(e),null;case 31:if(e.memoizedState!==null){if(qa(e),e.alternate===null)throw Error(J(340));Qs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(qa(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(J(340));Qs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Sg(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return fo(),null;case 10:return mi(e.type),null;case 22:case 23:return qa(e),_g(),t!==null&&oa(Zs),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return mi(qt),null;case 25:return null;default:return null}}function zS(t,e){switch(mg(e),e.tag){case 3:mi(qt),fo();break;case 26:case 27:case 5:ef(e);break;case 4:fo();break;case 31:e.memoizedState!==null&&qa(e);break;case 13:qa(e);break;case 19:Sg(e);break;case 10:mi(e.type);break;case 22:case 23:qa(e),_g(),t!==null&&oa(Zs);break;case 24:mi(qt)}}function ru(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){gt(e,e.return,o)}}function gs(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(f){gt(i,l,f)}}}n=n.next}while(n!==s)}}catch(f){gt(e,e.return,f)}}function kS(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{J_(e,a)}catch(n){gt(t,t.return,n)}}}function HS(t,e,a){a.props=nr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){gt(t,e,n)}}function qn(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:var i=t.stateNode,s=xi(t.memoizedProps,i);(i.ref===null||i.ref.name!==s)&&(i.ref=RM(s)),n=i.ref;break;case 7:if(t.stateNode===null){var r=new ja(t);Oa(t.child,!1,oL,r,void 0,void 0),t.stateNode=r}n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(o){gt(t,e,o)}}function ia(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){gt(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){gt(t,e,i)}else a.current=null}function gf(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)OM(t.stateNode,e[a])}function py(t){for(var e=t.return;e!==null&&(Fg(e)&&OM(t.stateNode,e.stateNode),!Ng(e));)e=e.return}function Dl(t){for(var e=t.return;e!==null&&(Fg(e)&&lL(t.stateNode,e.stateNode),!Ng(e));)e=e.return}function Ng(t){return t.tag===5||t.tag===3||t.tag===27}function Fg(t){return t&&t.tag===7&&t.stateNode!==null}function Lm(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){gt(t,t.return,i)}}function Up(t,e,a){try{var n=t.stateNode;GA(n,t.type,a,e),n[Ba]=e}catch(i){gt(t,t.return,i)}}function VS(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ys(t.type)||t.tag===4}function Pp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||VS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ys(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function wm(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Yn)),gf(t,n),ot=!0;else if(i!==4&&(i===27&&(gf(t,n),n=null,ys(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(wm(t,e,a,n),t=t.sibling;t!==null;)wm(t,e,a,n),t=t.sibling}function xf(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),gf(t,n),ot=!0;else if(i!==4&&(i===27&&(gf(t,n),n=null,ys(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(xf(t,e,a,n),t=t.sibling;t!==null;)xf(t,e,a,n),t=t.sibling}function GS(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);ua(e,n,a),e[sa]=t,e[Ba]=a}catch(s){gt(t,t.return,s)}}var vf=!1,Xa=null;function my(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(vf=!0)}var Xn=null;function gy(){var t=Xn;return Xn=null,t}var Da=0;function wo(t,e,a,n,i){return Da=0,qS(t.child,e,a,n,i)}function qS(t,e,a,n,i){for(var s=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(n!==null){var o=Zm(r);n.push(o),o.view&&(s=!0)}else s||Zm(r).view&&(s=!0);vf=!0,wM(r,Da===0?e:e+"_"+Da,a),Da++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||qS(t.child,e,a,n,i)&&(s=!0));t=t.sibling}return s}function jn(t,e){for(;t!==null;)t.tag===5?EM(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||jn(t.child,e)),t=t.sibling}function Gc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Gc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(J(544));var a=e.name;e=bi(e.default,e.share),e!=="none"&&(wo(t,a,e,null,!1)||jn(t.child,!1))}t=t.sibling}}function Em(t,e){if(t.tag===30){var a=t.stateNode,n=t.memoizedProps,i=xi(n,a),s=bi(n.default,a.paired?n.share:n.enter);s!=="none"?wo(t,i,s,null,!1)?(Gc(t),a.paired||e||xo(t,n.onEnter)):jn(t.child,!1):Gc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Em(t,e),t=t.sibling;else Gc(t)}function Im(t){if(Xa!==null&&Xa.size!==0){var e=Xa;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=e.get(n);if(i!==void 0){var s=bi(a.default,a.share);if(s!=="none"&&(wo(t,n,s,null,!1)?(s=t.stateNode,i.paired=s,s.paired=i,xo(t,a.onShare)):jn(t.child,!1)),e.delete(n),e.size===0)break}}}Im(t)}t=t.sibling}}}function Rm(t){if(t.tag===30){var e=t.memoizedProps,a=xi(e,t.stateNode),n=Xa!==null?Xa.get(a):void 0,i=bi(e.default,n!==void 0?e.share:e.exit);i!=="none"&&(wo(t,a,i,null,!1)?n!==void 0?(i=t.stateNode,n.paired=i,i.paired=n,Xa.delete(a),xo(t,e.onShare)):xo(t,e.onExit):jn(t.child,!1)),Xa!==null&&Im(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rm(t),t=t.sibling;else Xa!==null&&Im(t)}function XS(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=xi(e,t.stateNode);e=bi(e.default,e.update),t.flags&=-5,e!=="none"&&wo(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&XS(t);t=t.sibling}}function Dm(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,jn(t.child,!1))}Dm(t)}t=t.sibling}}function qc(t){if(t.tag===30)t.stateNode.paired=null,jn(t.child,!1),Dm(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)qc(t),t=t.sibling;else Dm(t)}function WS(t){for(t=t.child;t!==null;)t.tag===30?jn(t.child,!1):(t.subtreeFlags&33554432)!==0&&WS(t),t=t.sibling}function zg(t,e,a,n,i,s,r){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(s!==null&&Da<s.length){var u=s[Da],f=Zm(l);(u.view||f.view)&&(o=!0);var p;if(p=(t.flags&4)===0)if(f.clip)p=!0;else{p=u.rect;var d=f.rect;p=p.y!==d.y||p.x!==d.x||p.height!==d.height||p.width!==d.width}p&&(t.flags|=4),f.abs?f=!u.abs:(u=u.rect,f=f.rect,f=u.height!==f.height||u.width!==f.width),f&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&wM(l,Da===0?a:a+"_"+Da,i),o&&(t.flags&4)!==0||(Xn===null&&(Xn=[]),Xn.push(l,Da===0?n:n+"_"+Da,e.memoizedProps)),Da++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r?t.flags|=e.flags&32:zg(t,e.child,a,n,i,s,r)&&(o=!0));e=e.sibling}return o}function YS(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,n=t.stateNode,i=xi(a,n),s=bi(a.default,a.update);if(e){n=n.clones;var r=n===null?null:n.map(KA)}else r=t.memoizedState,t.memoizedState=null;n=t;var o=t.child;Da=0,i=zg(n,o,i,i,s,r,!1),(t.flags&4)!==0&&i&&(e||xo(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&YS(t,e);t=t.sibling}}var $t=!1,dt=!1,Hn=!1,Op=!1,xy=typeof WeakSet=="function"?WeakSet:Set,ea=null,Vn=!1,Ml=!1,yf=!1,Um=!1;function _A(t,e,a){if(t=t.containerInfo,Xm=bo,t=D_(t),fg(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,f=0,p=0,d=t,h=null;t:for(;;){for(var x;d!==n||s!==0&&d.nodeType!==3||(l=o+s),d!==r||i!==0&&d.nodeType!==3||(u=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(x=d.firstChild)!==null;)h=d,d=x;for(;;){if(d===t)break t;if(h===n&&++f===s&&(l=o),h===r&&++p===i&&(u=o),(x=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=x}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Wm={focusedElem:t,selectionRange:n},bo=!1,a=(a&335544064)===a,ea=e,e=a?9270:1024;ea!==null;){if(t=ea,a&&(n=t.deletions,n!==null))for(s=0;s<n.length;s++)a&&Rm(n[s]);if(t.alternate===null&&(t.flags&2)!==0)a&&my(t),Ac(a);else{if(t.tag===22){if(n=t.alternate,t.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Rm(n),Ac(a);continue}else if(n!==null&&n.memoizedState!==null){a&&my(t),Ac(a);continue}}n=t.child,(t.subtreeFlags&e)!==0&&n!==null?(n.return=t,ea=n):(a&&XS(t),Ac(a))}}Xa=null}function Ac(t){for(;ea!==null;){var e=ea,a=t,n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var s=e.stateNode;try{var r=nr(e.type,i);a=s.getSnapshotBeforeUpdate(r,n),s.__reactInternalSnapshotBeforeUpdate=a}catch(o){gt(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(n=e.stateNode.containerInfo,a=n.nodeType,a===9)Km(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":Km(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=xi(n.memoizedProps,n.stateNode),i=e.memoizedProps,i=bi(i.default,i.update),i!=="none"&&wo(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(J(163))}if(n=e.sibling,n!==null){n.return=e.return,ea=n;break}ea=e.return}}function ZS(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Gn(t,a),n&4&&ru(5,a);break;case 1:if(Gn(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){gt(a,a.return,r)}else{var i=nr(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){gt(a,a.return,r)}}n&64&&kS(a),n&512&&qn(a,a.return);break;case 3:if(Gn(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{J_(t,e)}catch(r){gt(a,a.return,r)}}break;case 27:e===null&&n&4&&GS(a);case 26:case 5:Gn(t,a),e===null&&n&4&&Lm(a),n&512&&qn(a,a.return);break;case 12:Gn(t,a);break;case 31:Gn(t,a),n&4&&jS(t,a);break;case 13:Gn(t,a),n&4&&$S(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=DA.bind(null,a),fL(t,a))));break;case 22:if(n=a.memoizedState!==null||$t,!n){var s=e!==null&&e.memoizedState!==null||dt;e=$t,i=dt,$t=n,(dt=s)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),Cn(t,a,n)):Gn(t,a),$t=e,dt=i}break;case 30:Gn(t,a),n&512&&qn(a,a.return);break;case 7:n&512&&qn(a,a.return);default:Gn(t,a)}}function Pm(t,e){for(t=t.child;t!==null;)KS(t,e),t=t.sibling}function KS(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=t.stateNode,s=t.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){gt(t,t.return,l)}Om(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,ot=!0}catch(l){gt(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?Uy(o,!0):Uy(t.stateNode,!1)}catch(l){gt(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&Pm(t,e);break;default:Pm(t,e)}}function Om(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,n=e;switch(a.tag){case 4:KS(a,n);break e;case 22:a.memoizedState===null&&Om(a,n);break e;default:Om(a,n)}}t=t.sibling}}function JS(t){var e=t.alternate;e!==null&&(t.alternate=null,JS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Ef(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Rt=null,Ia=!1;function bn(t,e,a){for(a=a.child;a!==null;)QS(t,e,a),a=a.sibling}function QS(t,e,a){if(Za&&typeof Za.onCommitFiberUnmount=="function")try{Za.onCommitFiberUnmount($l,a)}catch{}switch(a.tag){case 26:dt||ia(a,e),bn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!dt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:dt||ia(a,e),Dl(a);var n=Rt,i=Ia;ys(a.type)&&(Rt=a.stateNode,Ia=!1),bn(t,e,a),FM(a.stateNode,a.type,a.memoizedProps),Rt=n,Ia=i;break;case 5:dt||ia(a,e),Dl(a);case 6:if(a.tag===6&&Dl(a),n=Rt,i=Ia,Rt=null,bn(t,e,a),Rt=n,Ia=i,Rt!==null)if(Ia)try{(Rt.nodeType===9?Rt.body:Rt.nodeName==="HTML"?Rt.ownerDocument.body:Rt).removeChild(a.stateNode),ot=!0}catch(s){gt(a,e,s)}else try{Rt.removeChild(a.stateNode),ot=!0}catch(s){gt(a,e,s)}break;case 18:Rt!==null&&(Ia?(t=Rt,Dy(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Co(t)):Dy(Rt,a.stateNode));break;case 4:n=Rt,i=Ia,Rt=a.stateNode.containerInfo,Ia=!0,bn(t,e,a),Rt=n,Ia=i;break;case 0:case 11:case 14:case 15:gs(2,a,e),dt||gs(4,a,e),bn(t,e,a);break;case 1:dt||(ia(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&HS(a,e,n)),bn(t,e,a);break;case 21:bn(t,e,a);break;case 22:dt=(n=dt)||a.memoizedState!==null,bn(t,e,a),dt=n;break;case 30:ia(a,e),bn(t,e,a);break;case 7:dt||ia(a,e),bn(t,e,a);break;default:bn(t,e,a)}}function jS(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Co(t)}catch(a){gt(e,e.return,a)}}}function $S(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Co(t)}catch(a){gt(e,e.return,a)}}function SA(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new xy),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new xy),e;default:throw Error(J(435,t.tag))}}function Lc(t,e){var a=SA(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=UA.bind(null,t,n);n.then(i,i)}})}function ba(t,e,a){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(ys(l.type)){Rt=l.stateNode,Ia=!1;break e}break;case 5:Rt=l.stateNode,Ia=!1;break e;case 3:case 4:Rt=l.stateNode.containerInfo,Ia=!0;break e}l=l.return}if(Rt===null)throw Error(J(160));QS(r,o,s),Rt=null,Ia=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)eM(e,t,a),e=e.sibling}var Tn=null;function eM(t,e,a){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=t.updateQueue,n=n!==null?n.events:null,n!==null))for(var s=0;s<n.length;s++){var r=n[s];r.ref.impl=r.nextImpl}ba(e,t,a),Ca(t),i&4&&(gs(3,t,t.return),ru(3,t),gs(5,t,t.return));break;case 1:ba(e,t,a),Ca(t),i&512&&(dt||n===null||ia(n,n.return)),i&64&&$t&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(s=Tn,ba(e,t,a),Ca(t),i&512&&(dt||n===null||ia(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null)if($t)t.stateNode=LM(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,a=t.memoizedProps,i=s.ownerDocument||s;t:switch(e){case"title":n=i.getElementsByTagName("title")[0],(!n||n[au]||n[sa]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(e),i.head.insertBefore(n,i.querySelector("head > title"))),ua(n,e,a),n[sa]=t,ta(n),e=n;break e;case"link":if(s=Hy("link","href",i).get(e+(a.href||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(r,1);break t}}n=i.createElement(e),ua(n,e,a),i.head.appendChild(n);break;case"meta":if(s=Hy("meta","content",i).get(e+(a.content||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(r,1);break t}}n=i.createElement(e),ua(n,e,a),i.head.appendChild(n);break;default:throw Error(J(468,e))}n[sa]=t,ta(n),e=n}t.stateNode=e}else $t||jm(s,t.type,t.stateNode);else t.stateNode=ky(s,a,t.memoizedProps);else i!==a?(i===null?(e=n.stateNode,e===null||dt||e.parentNode.removeChild(e)):i.count--,a===null?$t||jm(s,t.type,t.stateNode):ky(s,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Up(t,t.memoizedProps,n.memoizedProps);break;case 27:ba(e,t,a),Ca(t),i&512&&(dt||n===null||ia(n,n.return)),n!==null&&i&4&&Up(t,t.memoizedProps,n.memoizedProps);break;case 5:if(s=Hn,Hn=!1,ba(e,t,a),Hn=s,Ca(t),i&512&&(dt||n===null||ia(n,n.return)),t.flags&32){e=t.stateNode;try{po(e,""),ot=!0}catch(f){gt(t,t.return,f)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,Up(t,e,n!==null?n.memoizedProps:e)),i&1024&&(Op=!0);break;case 6:if(ba(e,t,a),Ca(t),i&4){if(t.stateNode===null)throw Error(J(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,ot=!0}catch(f){gt(t,t.return,f)}}break;case 3:if(ot=!1,Zc=null,s=Tn,Tn=Zl(e.containerInfo),ba(e,t,a),Tn=s,Ca(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Co(e.containerInfo)}catch(f){gt(t,t.return,f)}Op&&(Op=!1,tM(t)),ot=!1;break;case 4:i=Hn,Hn=$t,n=bv(),s=Tn,Tn=Zl(t.stateNode.containerInfo),ba(e,t,a),Ca(t),Tn=s,ot&&Ml&&(yf=!0),ot=n,Hn=i;break;case 12:ba(e,t,a),Ca(t);break;case 31:ba(e,t,a),Ca(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Lc(t,e)));break;case 13:ba(e,t,a),Ca(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Vf=Ya()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Lc(t,e)));break;case 22:s=t.memoizedState!==null,r=n!==null&&n.memoizedState!==null;var o=$t,l=dt,u=Hn;$t=o||s,Hn=u||s,dt=l||r,ba(e,t,a),dt=l,Hn=u,$t=o,Ca(t),i&8192&&(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,!s||n===null||r||$t||dt||(e=r||dt,a=$t,n=dt,$t=s||$t,dt=e,Yi(t,2),$t=a,dt=n),!s&&Hn||Pm(t,s)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,Lc(t,a))));break;case 19:ba(e,t,a),Ca(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Lc(t,e)));break;case 30:i&512&&(dt||n===null||ia(n,n.return)),i=bv(),s=Ml,r=(a&335544064)===a,o=t.memoizedProps,Ml=r&&bi(o.default,o.update)!=="none",ba(e,t,a),Ca(t),r&&n!==null&&ot&&(t.flags|=4),Ml=s,ot=i;break;case 21:break;case 7:i&512&&(dt||n===null||ia(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=t);default:ba(e,t,a),Ca(t)}}function Ca(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(VS(n)){a=n;break}n=n.return}n=null;for(var i=t.return;i!==null;){if(Fg(i)){var s=i.stateNode;n===null?n=[s]:n.push(s)}if(Ng(i))break;i=i.return}var r=n;if(a==null)throw Error(J(160));switch(a.tag){case 27:var o=a.stateNode,l=Pp(t);xf(t,l,o,r);break;case 5:var u=a.stateNode;a.flags&32&&(po(u,""),a.flags&=-33);var f=Pp(t);xf(t,f,u,r);break;case 3:case 4:var p=a.stateNode.containerInfo,d=Pp(t);wm(t,d,p,r);break;default:throw Error(J(161))}}catch(h){gt(t,t.return,h)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function tM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;tM(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,bo=!0,e.reset(),bo=!1),t=t.sibling}}function zr(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)aM(e,t),e=e.sibling;else YS(e,!1)}function aM(t,e){var a=t.alternate;if(a===null)Em(t,!1);else switch(t.tag){case 3:if(Um=Vn=!1,gy(),zr(e,t),!Vn&&!yf){if(t=Xn,t!==null)for(var n=0;n<t.length;n+=3){a=t[n];var i=t[n+1];EM(a,t[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Um=!0}Xn=null;break;case 5:zr(e,t);break;case 4:n=Vn,Vn=!1,zr(e,t),Vn&&(yf=!0),Vn=n;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Em(t,!1):zr(e,t));break;case 30:n=Vn,i=gy(),Vn=!1,zr(e,t),Vn&&(t.flags|=4);var s=t.memoizedProps,r=t.stateNode;e=xi(s,r),r=xi(a.memoizedProps,r);var o=bi(s.default,s.update);o==="none"?e=!1:(s=a.memoizedState,a.memoizedState=null,a=t.child,Da=0,e=zg(t,a,e,r,o,s,!0),Da!==(s===null?0:s.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(xo(t,t.memoizedProps.onUpdate),Xn=i):i!==null&&(i.push.apply(i,Xn),Xn=i),Vn=(t.flags&32)!==0?!0:n;break;default:zr(e,t)}}function Gn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ZS(t,e.alternate,e),e=e.sibling}function Yi(t,e){for(t=t.child;t!==null;){var a=t,n=e;switch(a.tag){case 0:case 11:case 14:case 15:gs(4,a,a.return),Yi(a,n);break;case 1:ia(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&HS(a,a.return,i),Yi(a,n);break;case 27:(n&2)!==0&&FM(a.stateNode,a.type,a.memoizedProps);case 5:ia(a,a.return),a.tag!==5&&a.tag!==27||Dl(a),Yi(a,n);break;case 6:Dl(a);break;case 26:ia(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||dt||i.parentNode.removeChild(i),Yi(a,n);break;case 22:a.memoizedState===null&&Yi(a,n);break;case 30:ia(a,a.return),Yi(a,n);break;case 7:ia(a,a.return);default:Yi(a,n)}t=t.sibling}}function Cn(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags,o=(a&1)!==0;switch(s.tag){case 0:case 11:case 15:Cn(i,s,a),ru(4,s);break;case 1:if(Cn(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(f){gt(n,n.return,f)}if(n=s,i=n.updateQueue,i!==null){var l=n.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)K_(u[i],l)}catch(f){gt(n,n.return,f)}}o&&r&64&&kS(s),qn(s,s.return);break;case 27:(a&2)!==0&&GS(s);case 5:s.tag!==5&&s.tag!==27||py(s),Cn(i,s,a),o&&n===null&&r&4&&Lm(s),qn(s,s.return);break;case 6:py(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||$t||jm(Zl(l.ownerDocument),s.type,l),Cn(i,s,a),o&&n===null&&r&4&&Lm(s),qn(s,s.return);break;case 12:Cn(i,s,a);break;case 31:Cn(i,s,a),o&&r&4&&jS(i,s);break;case 13:Cn(i,s,a),o&&r&4&&$S(i,s);break;case 22:s.memoizedState===null&&Cn(i,s,a),qn(s,s.return);break;case 30:Cn(i,s,a),qn(s,s.return);break;case 7:qn(s,s.return);default:Cn(i,s,a)}e=e.sibling}}function kg(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&iu(a))}function Hg(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&iu(t))}function on(t,e,a,n){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)nM(t,e,a,n),e=e.sibling;else i&&WS(e)}function nM(t,e,a,n){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&qc(e);var s=e.flags;switch(e.tag){case 0:case 11:case 15:on(t,e,a,n),s&2048&&ru(9,e);break;case 1:on(t,e,a,n);break;case 3:on(t,e,a,n),i&&Um&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),s&2048&&(s=null,e.alternate!==null&&(s=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==s&&(e.refCount++,s!=null&&iu(s)));break;case 12:if(s&2048){on(t,e,a,n),s=e.stateNode;try{var r=e.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){gt(e,e.return,u)}}else on(t,e,a,n);break;case 31:on(t,e,a,n);break;case 13:on(t,e,a,n);break;case 23:break;case 22:r=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&qc(o),r._visibility&2?on(t,e,a,n):Ul(t,e)):(i&&o!==null&&o.memoizedState!==null&&qc(e),r._visibility&2?on(t,e,a,n):(r._visibility|=2,Hr(t,e,a,n,(e.subtreeFlags&10256)!==0||!1))),s&2048&&kg(o,e);break;case 24:on(t,e,a,n),s&2048&&Hg(e.alternate,e);break;case 30:i&&(s=e.alternate,s!==null&&(jn(s.child,!0),jn(e.child,!0))),on(t,e,a,n);break;default:on(t,e,a,n)}}function Hr(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:Hr(s,r,o,l,i),ru(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Hr(s,r,o,l,i):Ul(s,r):(f._visibility|=2,Hr(s,r,o,l,i)),i&&u&2048&&kg(r.alternate,r);break;case 24:Hr(s,r,o,l,i),i&&u&2048&&Hg(r.alternate,r);break;default:Hr(s,r,o,l,i)}e=e.sibling}}function Ul(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:Ul(a,n),i&2048&&kg(n.alternate,n);break;case 24:Ul(a,n),i&2048&&Hg(n.alternate,n);break;default:Ul(a,n)}e=e.sibling}}var Gs=8192;function ks(t,e,a){if(t.subtreeFlags&Gs)for(t=t.child;t!==null;)iM(t,e,a),t=t.sibling}function iM(t,e,a){switch(t.tag){case 26:ks(t,e,a),t.flags&Gs&&(t.memoizedState!==null?TL(a,Tn,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Gy(a,t)));break;case 5:ks(t,e,a),t.flags&Gs&&(t=t.stateNode,(e&335544128)===e&&Gy(a,t));break;case 3:case 4:var n=Tn;Tn=Zl(t.stateNode.containerInfo),ks(t,e,a),Tn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Gs,Gs=16777216,ks(t,e,a),Gs=n):ks(t,e,a));break;case 30:if((t.flags&Gs)!==0&&(n=t.memoizedProps.name,n!=null&&n!=="auto")){var i=t.stateNode;i.paired=null,Xa===null&&(Xa=new Map),Xa.set(n,i)}ks(t,e,a);break;default:ks(t,e,a)}}function sM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function ml(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];ea=n,oM(n,t)}sM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)rM(t),t=t.sibling}function rM(t){switch(t.tag){case 0:case 11:case 15:ml(t),t.flags&2048&&gs(9,t,t.return);break;case 3:ml(t);break;case 12:ml(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Xc(t)):ml(t);break;default:ml(t)}}function Xc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];ea=n,oM(n,t)}sM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:gs(8,e,e.return),Xc(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Xc(e));break;default:Xc(e)}t=t.sibling}}function oM(t,e){for(;ea!==null;){var a=ea;switch(a.tag){case 0:case 11:case 15:gs(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:iu(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,ea=n;else e:for(a=t;ea!==null;){n=ea;var i=n.sibling,s=n.return;if(JS(n),n===a){ea=null;break e}if(i!==null){i.return=s,ea=i;break e}ea=s}}}var MA={getCacheForType:function(t){var e=ra(qt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return ra(qt).controller.signal}},bA=typeof WeakMap=="function"?WeakMap:Map,ut=0,St=null,tt=null,nt=0,pt=0,Va=null,es=!1,Eo=!1,Vg=!1,Si=0,kt=0,xs=0,Js=0,_f=0,Wa=0,go=0,Pl=null,Ra=null,Bm=!1,Vf=0,lM=0,Sf=1/0,Mf=null,us=null,Ot=0,Ln=null,ir=null,Qn=0,Nm=0,Fm=null,uM=null,lo=null,uo=null,co=null,Ol=0,Wc=null;function Ja(){return(ut&2)!==0&&nt!==0?nt&-nt:ze.T!==null?qg():h_()}function cM(){if(Wa===0)if((nt&536870912)===0||Je){var t=pc;pc<<=1,(pc&3932160)===0&&(pc=262144),Wa=t}else Wa=536870912;return t=ca.current,t!==null&&(t.flags|=32),Wa}function xo(t,e){if(e!=null){var a=t.stateNode,n=a.ref;n===null&&(n=a.ref=RM(xi(t.memoizedProps,a))),uo===null&&(uo=[]),uo.push(e.bind(null,n))}}function Pa(t,e,a){(t===St&&(pt===2||pt===9)||t.cancelPendingCommit!==null)&&(vo(t,0),ts(t,nt,Wa,!1)),tu(t,a),((ut&2)===0||t!==St)&&(t===St&&((ut&2)===0&&(Js|=a),kt===4&&ts(t,nt,Wa,!1)),ei(t))}function fM(t,e,a){if((ut&6)!==0)throw Error(J(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||eu(t,e),i=n?AA(t,e):Bp(t,e,!0),s=n;do{if(i===0){Eo&&!n&&ts(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!CA(a)){i=Bp(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=Pl;var l=o.current.memoizedState.isDehydrated;if(l&&(vo(o,r).flags|=256),r=Bp(o,r,!1),r!==2&&r!==6){if(Vg&&!l){o.errorRecoveryDisabledLanes|=s,Js|=s,i=4;break e}s=Ra,Ra=i,s!==null&&(Ra===null?Ra=s:Ra.push.apply(Ra,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){vo(t,0),ts(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(J(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:ts(n,e,Wa,!es);break e;case 2:Ra=null;break;case 3:case 5:break;default:throw Error(J(329))}if((e&62914560)===e&&(i=Vf+300-Ya(),10<i)){if(ts(n,e,Wa,!es),wf(n,0,!0)!==0)break e;Qn=e,n.timeoutHandle=Wg(vy.bind(null,n,a,Ra,Mf,Bm,e,Wa,Js,go,es,s,"Throttled",-0,0),i);break e}vy(n,a,Ra,Mf,Bm,e,Wa,Js,go,es,s,null,-0,0)}}break}while(!0);ei(t)}function vy(t,e,a,n,i,s,r,o,l,u,f,p,d,h){t.timeoutHandle=-1;var x=e.subtreeFlags,v=(s&335544064)===s;if(p=null,(v||x&8192||(x&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Yn},Xa=null,iM(e,s,p),v&&(x=p,v=t.containerInfo,v=(v.nodeType===9?v:v.ownerDocument).__reactViewTransition,v!=null&&(x.count++,x.waitingForViewTransition=!0,x=Kl.bind(x),v.finished.then(x,x))),x=(s&62914560)===s?Vf-Ya():(s&4194048)===s?lM-Ya():0,x=AL(p,x),x!==null)){Qn=s,t.cancelPendingCommit=x(_y.bind(null,t,e,s,a,n,i,r,o,l,u,f,p,null,d,h)),ts(t,s,r,!u);return}_y(t,e,s,a,n,i,r,o,l,u,f,p)}function CA(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!Qa(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ts(t,e,a,n){e=l_(t,e),e&=~_f,e&=~Js,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-Ka(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&c_(t,a,e)}function Gf(){return(ut&6)===0?(ou(0,!1),!1):!0}function Gg(){if(tt!==null){if(pt===0)var t=tt.return;else t=tt,hi=ur=null,Ag(t),so=null,Vl=0,t=tt;for(;t!==null;)zS(t.alternate,t),t=t.return;tt=null}}function vo(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,WA(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qn=0,Gg(),St=t,tt=a=pi(t.current,null),nt=e,pt=0,Va=null,es=!1,Eo=eu(t,e),Vg=!1,go=Wa=_f=Js=xs=kt=0,Ra=Pl=null,Bm=!1,Si=l_(t,e),Uf(),a}function dM(t,e){Xe=null,ze.H=pf,e===Lo||e===Bf?(e=Xv(),pt=3):e===vg?(e=Xv(),pt=4):pt=e===Pg?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Va=e,tt===null&&(kt=1,mf(t,dn(e,t.current)))}function hM(){var t=ca.current;return t===null?!0:(nt&4194048)===nt?ma===null:(nt&62914560)===nt||(nt&536870912)!==0?t===ma:!1}function pM(){var t=ze.H;return ze.H=pf,t===null?pf:t}function mM(){var t=ze.A;return ze.A=MA,t}function bf(){kt=4,es||(nt&4194048)!==nt&&ca.current!==null||(Eo=!0),(xs&134217727)===0&&(Js&134217727)===0||St===null||ts(St,nt,Wa,!1)}function Bp(t,e,a){var n=ut;ut|=2;var i=pM(),s=mM();(St!==t||nt!==e)&&(Mf=null,vo(t,e)),e=!1;var r=kt;e:do try{if(pt!==0&&tt!==null){var o=tt,l=Va;switch(pt){case 8:Gg(),r=6;break e;case 3:case 2:case 9:case 6:ca.current===null&&(e=!0);var u=pt;if(pt=0,Va=null,eo(t,o,l,u),a&&Eo){r=0;break e}break;default:u=pt,pt=0,Va=null,eo(t,o,l,u)}}TA(),r=kt;break}catch(f){dM(t,f)}while(!0);return e&&t.shellSuspendCounter++,hi=ur=null,ut=n,ze.H=i,ze.A=s,tt===null&&(St=null,nt=0,Uf()),r}function TA(){for(;tt!==null;)gM(tt)}function AA(t,e){var a=ut;ut|=2;var n=pM(),i=mM();St!==t||nt!==e?(Mf=null,Sf=Ya()+500,vo(t,e)):Eo=eu(t,e);e:do try{if(pt!==0&&tt!==null){e=tt;var s=Va;t:switch(pt){case 1:pt=0,Va=null,eo(t,e,s,1);break;case 2:case 9:if(qv(s)){pt=0,Va=null,yy(e);break}e=function(){pt!==2&&pt!==9||St!==t||(pt=7),ei(t)},s.then(e,e);break e;case 3:pt=7;break e;case 4:pt=5;break e;case 7:qv(s)?(pt=0,Va=null,yy(e)):(pt=0,Va=null,eo(t,e,s,7));break;case 5:var r=null;switch(tt.tag){case 26:r=tt.memoizedState;case 5:case 27:var o=tt;if(r?HM(r):o.stateNode.complete){pt=0,Va=null;var l=o.sibling;if(l!==null)tt=l;else{var u=o.return;u!==null?(tt=u,qf(u)):tt=null}break t}}pt=0,Va=null,eo(t,e,s,5);break;case 6:pt=0,Va=null,eo(t,e,s,6);break;case 8:Gg(),kt=6;break e;default:throw Error(J(462))}}LA();break}catch(f){dM(t,f)}while(!0);return hi=ur=null,ze.H=n,ze.A=i,ut=a,tt!==null?0:(St=null,nt=0,Uf(),kt)}function LA(){for(;tt!==null&&!qC();)gM(tt)}function gM(t){var e=FS(t.alternate,t,Si);t.memoizedProps=t.pendingProps,e===null?qf(t):tt=e}function yy(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=oy(a,e,e.pendingProps,e.type,void 0,nt);break;case 11:e=oy(a,e,e.pendingProps,e.type.render,e.ref,nt);break;case 5:Ag(e);var n=e;n===aa&&(Je?(of(n),n.tag===5&&n.stateNode!=null&&(At=n.stateNode)):(of(n),Je=!0));default:zS(a,e),e=tt=k_(e,Si),e=FS(a,e,Si)}t.memoizedProps=t.pendingProps,e===null?qf(t):tt=e}function eo(t,e,a,n){hi=ur=null,Ag(e),so=null,Vl=0;var i=e.return;try{if(pA(t,i,e,a,nt)){kt=1,mf(t,dn(a,t.current)),tt=null;return}}catch(s){if(i!==null)throw tt=i,s;kt=1,mf(t,dn(a,t.current)),tt=null;return}e.flags&32768?(Je||n===1?t=!0:Eo||(nt&536870912)!==0?t=!1:(es=t=!0,(n===2||n===9||n===3||n===6)&&(n=ca.current,n!==null&&n.tag===13&&(n.flags|=16384))),xM(e,t)):qf(e)}function qf(t){var e=t;do{if((e.flags&32768)!==0){xM(e,es);return}t=e.return;var a=vA(e.alternate,e,Si);if(a!==null){tt=a;return}if(e=e.sibling,e!==null){tt=e;return}tt=e=t}while(e!==null);kt===0&&(kt=5)}function xM(t,e){do{var a=yA(t.alternate,t);if(a!==null){a.flags&=32767,tt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){tt=t;return}tt=t=a}while(t!==null);kt=6,tt=null}function _y(t,e,a,n,i,s,r,o,l,u,f,p){t.cancelPendingCommit=null;do Xf();while(Ot!==0);if((ut&6)!==0)throw Error(J(327));if(e!==null){if(e===t.current)throw Error(J(177));t===St&&(tt=St=null,nt=0),ir=e,Ln=t,Qn=a,Fm=i,uM=n,wA(t,e,a,r,o,l,p)}}function wA(t,e,a,n,i,s,r){var o=e.lanes|e.childLanes;if(Nm=o,o|=dg,eT(t,a,o,n,i,s),uo=null,(a&335544064)===a?(co=aA(t),n=10262):(co=null,n=10256),(e.subtreeFlags&n)!==0||(e.flags&n)!==0?(t.callbackNode=null,t.callbackPriority=0,PA(tf,function(){return Vm(),null})):(t.callbackNode=null,t.callbackPriority=0),vf=!1,n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=ze.T,ze.T=null,i=ct.p,ct.p=2,s=ut,ut|=4;try{_A(t,e,a)}finally{ut=s,ct.p=i,ze.T=n}}Ot=1,vf?lo=jA(r,t.containerInfo,co,zm,km,IA,Hm,Vm,EA,null,null):(zm(),km(),Hm())}function EA(t){if(Ot!==0){var e=Ln.onRecoverableError;e(t,{componentStack:null})}}function IA(){Ot===3&&(Ot=0,aM(ir,Ln),Ot=4)}function zm(){if(Ot===1){Ot=0;var t=Ln,e=ir,a=Qn,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=ze.T,ze.T=null;var i=ct.p;ct.p=2;var s=ut;ut|=4;try{Ml=yf=!1,eM(e,t,a),a=Wm;var r=D_(t.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&R_(o.ownerDocument.documentElement,o)){if(l!==null&&fg(o)){var u=l.start,f=l.end;if(f===void 0&&(f=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var h=d.getSelection(),x=o.textContent.length,v=Math.min(l.start,x),m=l.end===void 0?v:Math.min(l.end,x);!h.extend&&v>m&&(r=m,m=v,v=r);var c=Bv(o,v),g=Bv(o,m);if(c&&g&&(h.rangeCount!==1||h.anchorNode!==c.node||h.anchorOffset!==c.offset||h.focusNode!==g.node||h.focusOffset!==g.offset)){var _=p.createRange();_.setStart(c.node,c.offset),h.removeAllRanges(),v>m?(h.addRange(_),h.extend(g.node,g.offset)):(_.setEnd(g.node,g.offset),h.addRange(_))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}bo=!!Xm,Wm=Xm=null}finally{ut=s,ct.p=i,ze.T=n}}t.current=e,Ot=2}}function km(){if(Ot===2){Ot=0;var t=Ln,e=ir,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=ze.T,ze.T=null;var n=ct.p;ct.p=2;var i=ut;ut|=4;try{ZS(t,e.alternate,e)}finally{ut=i,ct.p=n,ze.T=a}}Ot=3}}function Hm(){if(Ot===4||Ot===3){Ot=0;var t=lo;lo=null,XC();var e=Ln,a=ir,n=Qn,i=uM,s=(n&335544064)===n?10262:10256;if((a.subtreeFlags&s)!==0||(a.flags&s)!==0?Ot=5:(Ot=0,ir=Ln=null,vM(e,e.pendingLanes)),s=e.pendingLanes,s===0&&(us=null),sg(n),a=a.stateNode,Za&&typeof Za.onCommitFiberRoot=="function")try{Za.onCommitFiberRoot($l,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=ze.T,s=ct.p,ct.p=2,ze.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var l=i[o];r(l.value,{componentStack:l.stack})}}finally{ze.T=a,ct.p=s}}if(i=uo,r=co,co=null,i!==null&&(uo=null,r===null&&(r=[]),t!==null))for(l=0;l<i.length;l++)a=(0,i[l])(r),a!==void 0&&t.finished.finally(a);(Qn&3)!==0&&Xf(),ei(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===Wc?Ol++:(Ol=0,Wc=e):(Ol=0,Wc=null),ou(0,!1)}}function vM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,iu(e)))}function Xf(){return lo!==null&&(lo.skipTransition(),lo=null),zm(),km(),Hm(),Vm()}function Vm(){if(Ot!==5)return!1;var t=Ln,e=Nm;Nm=0;var a=sg(Qn),n=ze.T,i=ct.p;try{ct.p=32>a?32:a,ze.T=null,a=Fm,Fm=null;var s=Ln,r=Qn;if(Ot=0,ir=Ln=null,Qn=0,(ut&6)!==0)throw Error(J(331));var o=ut;if(ut|=4,rM(s.current),nM(s,s.current,r,a),ut=o,ou(0,!1),Za&&typeof Za.onPostCommitFiberRoot=="function")try{Za.onPostCommitFiberRoot($l,s)}catch{}return!0}finally{ct.p=i,ze.T=n,vM(t,e)}}function Sy(t,e,a){e=dn(a,e),e=Sm(t.stateNode,e,2),t=rs(t,e,2),t!==null&&(tu(t,2),ei(t))}function gt(t,e,a){if(t.tag===3)Sy(t,t,a);else for(;e!==null;){if(e.tag===3){Sy(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(us===null||!us.has(n))){t=dn(a,t),a=US(2),n=rs(e,a,2),n!==null&&(PS(a,n,e,t),tu(n,2),ei(n));break}}e=e.return}}function Np(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new bA;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(Vg=!0,i.add(a),t=RA.bind(null,t,e,a),e.then(t,t))}function RA(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,St===t&&(nt&a)===a&&((kt===4||kt===3&&(nt&62914560)===nt&&300>Ya()-Vf)&&(ut&2)===0?vo(t,0):_f|=a,go===nt&&(go=0)),ei(t)}function yM(t,e){e===0&&(e=u_()),t=lr(t,e),t!==null&&(tu(t,e),ei(t))}function DA(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),yM(t,a)}function UA(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(J(314))}n!==null&&n.delete(e),yM(t,a)}function PA(t,e){return ng(t,e)}var yo=null,Vr=null,Gm=!1,Cf=!1,Fp=!1,as=0;function ei(t){t!==Vr&&t.next===null&&(Vr===null?yo=Vr=t:Vr=Vr.next=t),Cf=!0,Gm||(Gm=!0,BA())}function ou(t,e){if(!Fp&&Cf){Fp=!0;do for(var a=!1,n=yo;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-Ka(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,My(n,s))}else s=nt,s=wf(n,n===St?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||eu(n,s)||(a=!0,My(n,s));n=n.next}while(a);Fp=!1}}function OA(){_M()}function _M(){Cf=Gm=!1;var t=0;as!==0&&XA()&&(t=as);for(var e=Ya(),a=null,n=yo;n!==null;){var i=n.next,s=SM(n,e);s===0?(n.next=null,a===null?yo=i:a.next=i,i===null&&(Vr=a)):(a=n,(t!==0||(s&3)!==0)&&(Cf=!0)),n=i}Ot!==0&&Ot!==5||ou(t,!1),as!==0&&(as=0)}function SM(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Ka(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=$C(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=St,a=nt,a=wf(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(pt===2||pt===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&gp(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||eu(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&gp(n),sg(a)){case 2:case 8:a=r_;break;case 32:a=tf;break;case 268435456:a=o_;break;default:a=tf}return n=MM.bind(null,t),a=ng(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&gp(n),t.callbackPriority=2,t.callbackNode=null,2}function MM(t,e){if(Ot!==0&&Ot!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Xf()&&t.callbackNode!==a)return null;var n=nt;return n=wf(t,t===St?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(fM(t,n,e),SM(t,Ya()),t.callbackNode!=null&&t.callbackNode===a?MM.bind(null,t):null)}function My(t,e){if(Xf())return null;fM(t,e,!0)}function BA(){YA(function(){(ut&6)!==0?ng(s_,OA):_M()})}function qg(){if(as===0){var t=er;t===0&&(t=hc,hc<<=1,(hc&261888)===0&&(hc=256)),as=t}return as}function by(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Pc(t)}function NA(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=by((i[Ba]||null).action),r=n.submitter;r&&(e=(e=r[Ba]||null)?by(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new If("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(as!==0){var l=new FormData(i,r);ym(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(i,r),ym(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(wc=0;wc<lm.length;wc++)Ec=lm[wc],Cy=Ec.toLowerCase(),Ty=Ec[0].toUpperCase()+Ec.slice(1),wn(Cy,"on"+Ty);var Ec,Cy,Ty,wc;wn(P_,"onAnimationEnd");wn(O_,"onAnimationIteration");wn(B_,"onAnimationStart");wn("dblclick","onDoubleClick");wn("focusin","onFocus");wn("focusout","onBlur");wn(ZT,"onTransitionRun");wn(KT,"onTransitionStart");wn(JT,"onTransitionCancel");wn(N_,"onTransitionEnd");ho("onMouseEnter",["mouseout","mouseover"]);ho("onMouseLeave",["mouseout","mouseover"]);ho("onPointerEnter",["pointerout","pointerover"]);ho("onPointerLeave",["pointerout","pointerover"]);rr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));rr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));rr("onBeforeInput",["compositionend","keypress","textInput","paste"]);rr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));rr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));rr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),FA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xl));function bM(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){nf(f)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){nf(f)}i.currentTarget=null,s=l}}}}function et(t,e){var a=e[yv];a===void 0&&(a=e[yv]=new Set);var n=t+"__bubble";a.has(n)||(CM(e,t,2,!1),a.add(n))}function zp(t,e,a){var n=0;e&&(n|=4),CM(a,t,n,e)}var Ic="_reactListening"+Math.random().toString(36).slice(2);function Xg(t){if(!t[Ic]){t[Ic]=!0,m_.forEach(function(a){a!=="selectionchange"&&(FA.has(a)||zp(a,!1,t),zp(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ic]||(e[Ic]=!0,zp("selectionchange",!1,e))}}function CM(t,e,a,n){switch(ZM(e)){case 2:var i=IL;break;case 8:i=RL;break;default:i=jg}a=i.bind(null,e,a,t),i=void 0,!im||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function kp(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=qs(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}b_(function(){var u=s,f=og(a),p=[];e:{var d=F_.get(t);if(d!==void 0){var h=If,x=t;switch(t){case"keypress":if(Bc(a)===0)break e;case"keydown":case"keyup":h=CT;break;case"focusin":x="focus",h=Mp;break;case"focusout":x="blur",h=Mp;break;case"beforeblur":case"afterblur":h=Mp;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Lv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=dT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=ET;break;case P_:case O_:case B_:h=mT;break;case N_:h=RT;break;case"scroll":case"scrollend":h=cT;break;case"wheel":h=UT;break;case"copy":case"cut":case"paste":h=xT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Ev;break;case"submit":h=LT;break;case"toggle":case"beforetoggle":h=OT}var v=(e&4)!==0,m=!v&&(t==="scroll"||t==="scrollend"),c=v?d!==null?d+"Capture":null:d;v=[];for(var g=u,_;g!==null;){var y=g;if(_=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||_===null||c===null||(y=Nl(g,c),y!=null&&v.push(Wl(g,y,_))),m)break;g=g.return}0<v.length&&(d=new h(d,x,null,a,f),p.push({event:d,listeners:v}))}}if((e&7)===0){e:{if(h=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",h&&a!==nm&&(x=a.relatedTarget||a.fromElement)&&(qs(x)||x[To]))break e;(d||h)&&(x=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,d?(h=a.relatedTarget||a.toElement,d=u,h=h?qs(h):null,h!==null&&(m=jl(h),v=h.tag,h!==m||v!==5&&v!==27&&v!==6)&&(h=null)):(d=null,h=u),d!==h&&(v=Lv,y="onMouseLeave",c="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(v=Ev,y="onPointerLeave",c="onPointerEnter",g="pointer"),m=d==null?x:_l(d),_=h==null?x:_l(h),x=new v(y,g+"leave",d,a,f),x.target=m,x.relatedTarget=_,y=null,qs(f)===u&&(v=new v(c,g+"enter",h,a,f),v.target=_,v.relatedTarget=m,y=v),m=y,v=d&&h?Xp(d,h,zA):null,d!==null&&Ay(p,x,d,v,!1),h!==null&&m!==null&&Ay(p,m,h,v,!0)))}e:{if(d=u?_l(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var T=Uv;else if(Dv(d))if(E_)T=XT;else{T=GT;var A=VT}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&rg(u.elementType)&&(T=Uv):T=qT;if(T&&(T=T(t,u))){w_(p,T,a,f);break e}A&&A(t,d,u)}switch(A=u?_l(u):window,t){case"focusin":(Dv(A)||A.contentEditable==="true")&&(Zr=A,rm=u,Tl=null);break;case"focusout":Tl=rm=Zr=null;break;case"mousedown":om=!0;break;case"contextmenu":case"mouseup":case"dragend":om=!1,Nv(p,a,f);break;case"selectionchange":if(YT)break;case"keydown":case"keyup":Nv(p,a,f)}var w;if(cg)e:{switch(t){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Yr?A_(t,a)&&(I="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(I="onCompositionStart");I&&(T_&&a.locale!=="ko"&&(Yr||I!=="onCompositionStart"?I==="onCompositionEnd"&&Yr&&(w=C_()):(ji=f,lg="value"in ji?ji.value:ji.textContent,Yr=!0)),A=Tf(u,I),0<A.length&&(I=new wv(I,t,null,a,f),p.push({event:I,listeners:A}),w?I.data=w:(w=L_(a),w!==null&&(I.data=w)))),(w=NT?FT(t,a):zT(t,a))&&(I=Tf(u,"onBeforeInput"),0<I.length&&(A=new wv("onBeforeInput","beforeinput",null,a,f),p.push({event:A,listeners:I}),A.data=w)),NA(p,t,u,a,f)}bM(p,e)})}function Wl(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Tf(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=Nl(t,a),i!=null&&n.unshift(Wl(t,i,s)),i=Nl(t,e),i!=null&&n.push(Wl(t,i,s))),t.tag===3)return n;t=t.return}return[]}function zA(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ay(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=Nl(a,s),u!=null&&r.unshift(Wl(a,u,l))):i||(u=Nl(a,s),u!=null&&r.push(Wl(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var kA=/\r\n?/g,HA=/\u0000|\uFFFD/g;function Ly(t){return(typeof t=="string"?t:""+t).replace(kA,`
`).replace(HA,"")}function TM(t,e){return e=Ly(e),Ly(t)===e}function mt(t,e,a,n,i,s){switch(a){case"children":if(typeof n=="string")e==="body"||e==="textarea"&&n===""||po(t,n);else if(typeof n=="number"||typeof n=="bigint")e!=="body"&&po(t,""+n);else return;break;case"className":gc(t,"class",n);break;case"tabIndex":gc(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":gc(t,a,n);break;case"style":M_(t,n,s);return;case"data":if(e!=="object"){gc(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Pc(n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&mt(t,e,"name",i.name,i,null),mt(t,e,"formEncType",i.formEncType,i,null),mt(t,e,"formMethod",i.formMethod,i,null),mt(t,e,"formTarget",i.formTarget,i,null)):(mt(t,e,"encType",i.encType,i,null),mt(t,e,"method",i.method,i,null),mt(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Pc(n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=Yn);return;case"onScroll":n!=null&&et("scroll",t);return;case"onScrollEnd":n!=null&&et("scrollend",t);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(J(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(J(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=Pc(n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":et("beforetoggle",t),et("toggle",t),Uc(t,"popover",n);break;case"xlinkActuate":ci(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ci(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ci(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ci(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ci(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ci(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ci(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ci(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ci(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Uc(t,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=lT.get(a)||a,Uc(t,a,n);else return}ot=!0}function qm(t,e,a,n,i,s){switch(a){case"style":M_(t,n,s);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(J(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(J(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof n=="string")po(t,n);else if(typeof n=="number"||typeof n=="bigint")po(t,""+n);else return;break;case"onScroll":n!=null&&et("scroll",t);return;case"onScrollEnd":n!=null&&et("scrollend",t);return;case"onClick":n!=null&&(t.onclick=Yn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!g_.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),s=a.slice(2,i?a.length-7:void 0),e=t[Ba]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(s,e,i),typeof n=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(s,n,i);break e}ot=!0,a in t?t[a]=n:n===!0?t.setAttribute(a,""):Uc(t,a,n)}return}ot=!0}function ua(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":et("error",t),et("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(J(137,e));default:mt(t,e,s,r,a,null)}}i&&mt(t,e,"srcSet",a.srcSet,a,null),n&&mt(t,e,"src",a.src,a,null);return;case"input":et("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":i=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":u=f;break;case"value":s=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(J(137,e));break;default:mt(t,e,n,f,a,null)}}y_(t,s,o,l,u,r,i,!1);return;case"select":et("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:mt(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?ao(t,!!n,e,!1):a!=null&&ao(t,!!n,a,!0);return;case"textarea":et("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(J(91));break;default:mt(t,e,r,o,a,null)}S_(t,n,i,s);return;case"option":for(l in a)if(a.hasOwnProperty(l)&&(n=a[l],n!=null))switch(l){case"selected":t.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:mt(t,e,l,n,a,null)}return;case"dialog":et("beforetoggle",t),et("toggle",t),et("cancel",t),et("close",t);break;case"iframe":case"object":et("load",t);break;case"video":case"audio":for(n=0;n<Xl.length;n++)et(Xl[n],t);break;case"image":et("error",t),et("load",t);break;case"details":et("toggle",t);break;case"embed":case"source":case"link":et("error",t),et("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(J(137,e));default:mt(t,e,u,n,a,null)}return;default:if(rg(e)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&qm(t,e,f,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&mt(t,e,o,n,a,null))}var VA={};function GA(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,f=null;for(h in a){var p=a[h];if(a.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:n.hasOwnProperty(h)||mt(t,e,h,null,n,p)}}for(var d in n){var h=n[d];if(p=a[d],n.hasOwnProperty(d)&&(h!=null||p!=null))switch(d){case"type":h!==p&&(ot=!0),s=h;break;case"name":h!==p&&(ot=!0),i=h;break;case"checked":h!==p&&(ot=!0),u=h;break;case"defaultChecked":h!==p&&(ot=!0),f=h;break;case"value":h!==p&&(ot=!0),r=h;break;case"defaultValue":h!==p&&(ot=!0),o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(J(137,e));break;default:h!==p&&mt(t,e,d,h,n,p)}}am(t,r,o,l,u,f,s,i);return;case"select":h=r=o=d=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":h=l;default:n.hasOwnProperty(s)||mt(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":s!==l&&(ot=!0),d=s;break;case"defaultValue":s!==l&&(ot=!0),o=s;break;case"multiple":s!==l&&(ot=!0),r=s;default:s!==l&&mt(t,e,i,s,n,l)}e=o,a=r,n=h,d!=null?ao(t,!!a,d,!1):!!n!=!!a&&(e!=null?ao(t,!!a,e,!0):ao(t,!!a,a?[]:"",!1));return;case"textarea":h=d=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:mt(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":i!==s&&(ot=!0),d=i;break;case"defaultValue":i!==s&&(ot=!0),h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(J(91));break;default:i!==s&&mt(t,e,r,i,n,s)}__(t,d,h);return;case"option":for(var x in a)if(d=a[x],a.hasOwnProperty(x)&&d!=null&&!n.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:mt(t,e,x,null,n,d)}for(l in n)if(d=n[l],h=a[l],n.hasOwnProperty(l)&&d!==h&&(d!=null||h!=null))switch(l){case"selected":d!==h&&(ot=!0),t.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:mt(t,e,l,d,n,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var v in a)d=a[v],a.hasOwnProperty(v)&&d!=null&&!n.hasOwnProperty(v)&&mt(t,e,v,null,n,d);for(u in n)if(d=n[u],h=a[u],n.hasOwnProperty(u)&&d!==h&&(d!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(J(137,e));break;default:mt(t,e,u,d,n,h)}return;default:if(rg(e)){for(var m in a)d=a[m],a.hasOwnProperty(m)&&d!==void 0&&!n.hasOwnProperty(m)&&qm(t,e,m,void 0,n,d);for(f in n)d=n[f],h=a[f],!n.hasOwnProperty(f)||d===h||d===void 0&&h===void 0||qm(t,e,f,d,n,h);return}}for(var c in a)d=a[c],a.hasOwnProperty(c)&&d!=null&&!n.hasOwnProperty(c)&&mt(t,e,c,null,n,d);for(p in n)d=n[p],h=a[p],!n.hasOwnProperty(p)||d===h||d==null&&h==null||mt(t,e,p,d,n,h)}function wy(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function qA(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&wy(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var f=l.transferSize,p=l.initiatorType;f&&wy(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Xm=null,Wm=null;function Yl(t){return t.nodeType===9?t:t.ownerDocument}function Ey(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function AM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function LM(t,e,a,n){return a=Yl(a).createElement(t),a[sa]=n,a[Ba]=e,ua(a,t,e),ta(a),a}function Ym(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Hp=null;function XA(){var t=window.event;return t&&t.type==="popstate"?t===Hp?!1:(Hp=t,!0):(Hp=null,!1)}var Wg=typeof setTimeout=="function"?setTimeout:void 0,WA=typeof clearTimeout=="function"?clearTimeout:void 0,Iy=typeof Promise=="function"?Promise:void 0,Ry=typeof requestAnimationFrame=="function"?requestAnimationFrame:Wg,YA=typeof queueMicrotask=="function"?queueMicrotask:typeof Iy<"u"?function(t){return Iy.resolve(null).then(t).catch(ZA)}:Wg;function ZA(t){setTimeout(function(){throw t})}function ys(t){return t==="head"}function Dy(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),Co(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Gp(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Gp(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[au]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&Gp(t.ownerDocument.body);a=i}while(a);Co(e)}function Uy(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function wM(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var n=1;else for(var i=n=0;i<e.length;i++){var s=e[i];0<s.width&&0<s.height&&n++}n===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function EM(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function IM(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Zm(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return IM(e,a,t)}function KA(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return IM(e,a,t)}function JA(t){return t.documentElement.clientHeight}function QA(t){this.addEventListener("load",t),this.addEventListener("error",t)}function jA(t,e,a,n,i,s,r,o,l){var u=e.nodeType===9?e:e.ownerDocument;try{var f=u.startViewTransition({update:function(){var d=u.defaultView,h=d.navigation&&d.navigation.transition,x=u.fonts.status;n();var v=[];if(x==="loaded"&&(JA(u),u.fonts.status==="loading"&&v.push(u.fonts.ready)),x=v.length,t!==null)for(var m=t.suspenseyImages,c=0,g=0;g<m.length;g++){var _=m[g];if(!_.complete){var y=_.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<d.innerHeight&&y.left<d.innerWidth){if(c+=VM(_),c>Kc){v.length=x;break}_=new Promise(QA.bind(_)),v.push(_)}}}if(0<v.length)return d=Promise.race([Promise.all(v),new Promise(function(T){return setTimeout(T,500)})]).then(i,i),(h?Promise.allSettled([h.finished,d]):d).then(s,s);if(i(),h)return h.finished.then(s,s);s()},types:a});u.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var d=u.documentElement.getAnimations({subtree:!0}),h=0;h<d.length;h++){var x=d[h],v=x.effect,m=v.pseudoElement;if(m!=null&&m.startsWith("::view-transition")){p.push(x),x=v.getKeyframes();for(var c=m=void 0,g=!0,_=0;_<x.length;_++){var y=x[_],T=y.width;if(m===void 0)m=T;else if(m!==T){g=!1;break}if(T=y.height,c===void 0)c=T;else if(c!==T){g=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}g&&m!==void 0&&c!==void 0&&(v.setKeyframes(x),g=getComputedStyle(v.target,v.pseudoElement),g.width!==m||g.height!==c)&&(g=x[0],g.width=m,g.height=c,g=x[x.length-1],g.width=m,g.height=c,v.setKeyframes(x))}}r()},function(d){u.__reactViewTransition===f&&(u.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&l(d)}finally{n(),i(),r()}}),f.finished.finally(function(){for(var d=0;d<p.length;d++)p[d].cancel();u.__reactViewTransition===f&&(u.__reactViewTransition=null),o()}),f}catch{return n(),i(),r(),null}}function Xs(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Xs.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:Mt({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Xs.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var s=a[i].effect;s!==null&&s.target===t&&s.pseudoElement===e&&n.push(a[i])}return n};Xs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function RM(t){return{name:t,group:new Xs("group",t),imagePair:new Xs("image-pair",t),old:new Xs("old",t),new:new Xs("new",t)}}function ja(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ja.prototype.addEventListener=function(t,e,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(DM(s,t,e,a)===-1){var r=this,o=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(l){r.removeEventListener(t,e,a),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),n!==null&&(i=r.removeEventListener.bind(r,t,e,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=_o(a),s.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),Oa(this._fragmentFiber.child,!1,$A,t,o,n)}this._eventListeners=s}};function $A(t,e,a,n){return Zt(t).addEventListener(e,a,n),!1}ja.prototype.removeEventListener=function(t,e,a){var n=this._eventListeners;if(n!==null&&(e=DM(n,t,e,a),e!==-1)){var i=n[e];a=i.attachedListener;var s=i.cleanup;i=_o(i.optionsOrUseCapture),Oa(this._fragmentFiber.child,!1,eL,t,a,i),n.splice(e,1),s!==null&&s()}};function eL(t,e,a,n){return Zt(t).removeEventListener(e,a,n),!1}function _o(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Py(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function DM(t,e,a,n){if(t.length===0)return-1;n=Py(n);for(var i=0;i<t.length;i++){var s=t[i];if(s.type===e&&s.listener===a&&Py(s.optionsOrUseCapture)===n)return i}return-1}ja.prototype.dispatchEvent=function(t){var e=sr(this._fragmentFiber);if(e===null)return!0;e=Zt(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var n=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var s=a[i];n.addEventListener(s.type,s.attachedListener,_o(s.optionsOrUseCapture))}if(e.appendChild(n),t=n.dispatchEvent(t),a)for(i=0;i<a.length;i++)s=a[i],n.removeEventListener(s.type,s.attachedListener,_o(s.optionsOrUseCapture));return e.removeChild(n),t}return e.dispatchEvent(t)};ja.prototype.focus=function(t){Oa(this._fragmentFiber.child,!0,UM,t,void 0,void 0)};function UM(t,e){return t.tag===6?!1:(t=Zt(t),dL(t,e))}ja.prototype.focusLast=function(t){var e=[];Oa(this._fragmentFiber.child,!0,Yg,e,void 0,void 0);for(var a=e.length-1;0<=a&&!UM(e[a],t);a--);};function Yg(t,e){return e.push(t),!1}ja.prototype.blur=function(){var t=sr(this._fragmentFiber);t!==null&&(t=Zt(t),t=Yl(t).activeElement,t!==null&&Oa(this._fragmentFiber.child,!1,tL,t,void 0,void 0))};function tL(t,e){return t.tag===6?!1:(t=Zt(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ja.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),Oa(this._fragmentFiber.child,!1,aL,t,void 0,void 0)};function aL(t,e){return t.tag===6||(t=Zt(t),e.observe(t)),!1}ja.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),Oa(this._fragmentFiber.child,!1,nL,t,void 0,void 0);for(var a=e=0;a<An.length;a++){var n=An[a];n.fragmentInstance===this&&n.observer===t?t.unobserve(n.instance):An[e++]=n}An.length=e}};function nL(t,e){return t.tag===6||(t=Zt(t),e.unobserve(t)),!1}var An=[],Vp=!1;function iL(t,e,a){An.push({fragmentInstance:t,observer:e,instance:a}),Vp||(Vp=!0,hL(function(){Vp=!1;var n=An;An=[];for(var i=0;i<n.length;i++){var s=n[i];s.observer.unobserve(s.instance)}}))}ja.prototype.getClientRects=function(){var t=[];return Oa(this._fragmentFiber.child,!1,sL,t,void 0,void 0),t};function sL(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=Zt(t),e.push.apply(e,t.getClientRects());return!1}ja.prototype.getRootNode=function(t){var e=sr(this._fragmentFiber);return e===null?this:Zt(e).getRootNode(t)};ja.prototype.compareDocumentPosition=function(t){var e=sr(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Oa(this._fragmentFiber.child,!1,Yg,a,void 0,void 0);var n=Zt(e);if(a.length===0){if(a=n,hv(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=n=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=t_(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=Zt(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=Zt(a[0]),i=Zt(a[a.length-1]);var s=hv(this._fragmentFiber)?e.parentElement:n;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=e.compareDocumentPosition(t),o=i.compareDocumentPosition(t),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=n&&e===t||s&&i===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&e===t||!s&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||rL(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function rL(t,e,a,n,i){var s=qs(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===e||s.alternate===e)){a=!0;break e}s=s.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=i.ownerDocument,i===s||i===s.documentElement||i===s.body;e:{for(s=e,e=sr(e);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==e&&s.alternate!==e)){s=!0;break e}s=s.return}s=!1}return s}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!s)&&!(e=s===a)&&(e=Xp(a,s,pv),e===null?e=!1:(Oa(e,!0,BC,s,a),s=Gr,Gr=null,e=s!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!s)&&!(e=s===n)&&(e=Xp(n,s,pv),e===null?e=!1:(Oa(e,!0,NC,s,n),s=Gr,qp=Gr=null,e=s!==null)),e):!1}function Oy(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ja.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(J(566));var e=[];Oa(this._fragmentFiber.child,!1,Yg,e,void 0,void 0);var a=t!==!1;if(e.length===0){var n=t_(this._fragmentFiber);if(n=a?n[1]||n[0]||sr(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){t=Zt(n),Oy(t,a);return}if(n=Zt(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(t);return}n.scrollIntoView(t)}}for(n=a?e.length-1:0;n!==(a?-1:e.length);){var i=e[n];i.tag===6?(i=Zt(i),Oy(i,a)):Zt(i).scrollIntoView(t),n+=a?-1:1}};function oL(t,e){return t=Zt(t),PM(t,e),!1}function PM(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function OM(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.addEventListener(i.type,i.attachedListener,_o(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){for(var r=0,o=0;o<An.length;o++){var l=An[o];(l.fragmentInstance!==e||l.observer!==s||l.instance!==t)&&(An[r++]=l)}An.length=r,s.observe(t)}),PM(t,e))}function lL(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.removeEventListener(i.type,i.attachedListener,_o(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){typeof s.rootMargin=="string"?iL(e,s,t):s.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Km(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Km(a),Ef(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function uL(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[au])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=pn(t.nextSibling),t===null)break}return null}function cL(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=pn(t.nextSibling),t===null))return null;return t}function BM(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=pn(t.nextSibling),t===null))return null;return t}function Jm(t){return t.data==="$?"||t.data==="$~"}function Zg(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function fL(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function pn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Qm=null;function By(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return pn(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Ny(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function dL(t,e){function a(){n=!0}if(t.ownerDocument.activeElement===t)return!0;var n=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return n}function hL(t){Ry(function(){Ry(function(e){return t(e)})})}function NM(t,e,a){switch(e=Yl(a),t){case"html":if(t=e.documentElement,!t)throw Error(J(452));return t;case"head":if(t=e.head,!t)throw Error(J(453));return t;case"body":if(t=e.body,!t)throw Error(J(454));return t;default:throw Error(J(451))}}function FM(t,e,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&mt(t,e,n,null,VA,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Yn&&(t.onclick=null),Ef(t)}function Gp(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Ef(t)}var mn=new Map,Fy=new Set;function Zl(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Ci=ct.d;ct.d={f:pL,r:mL,D:gL,C:xL,L:vL,m:yL,X:SL,S:_L,M:ML};function pL(){var t=Ci.f(),e=Gf();return t||e}function mL(t){var e=Ao(t);e!==null&&e.tag===5&&e.type==="form"?MS(e):Ci.r(t)}var Io=typeof document>"u"?null:document;function zM(t,e,a){var n=Io;if(n&&typeof e=="string"&&e){var i=fn(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Fy.has(i)||(Fy.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),ua(e,"link",t),ta(e),n.head.appendChild(e)))}}function gL(t){Ci.D(t),zM("dns-prefetch",t,null)}function xL(t,e){Ci.C(t,e),zM("preconnect",t,e)}function vL(t,e,a){Ci.L(t,e,a);var n=Io;if(n&&t&&e){var i='link[rel="preload"][as="'+fn(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+fn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+fn(a.imageSizes)+'"]')):i+='[href="'+fn(t)+'"]';var s=i;switch(e){case"style":s=So(t);break;case"script":s=Ro(t)}if(!(mn.has(s)||(t=Mt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),mn.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(lu(s))||e==="script"&&n.querySelector(uu(s))))){var r=n.createElement("link");ua(r,"link",t),e==="style"&&(r[af]=!0,r.onload=r.onerror=function(){p_(r)}),ta(r),n.head.appendChild(r)}}}function yL(t,e){Ci.m(t,e);var a=Io;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+fn(n)+'"][href="'+fn(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Ro(t)}if(!mn.has(s)&&(t=Mt({rel:"modulepreload",href:t},e),mn.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(uu(s)))return}n=a.createElement("link"),ua(n,"link",t),ta(n),a.head.appendChild(n)}}}function _L(t,e,a){Ci.S(t,e,a);var n=Io;if(n&&t){var i=to(n).hoistableStyles,s=So(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(lu(s)))o.loading=5;else{t=Mt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=mn.get(s))&&Kg(t,a);var l=r=n.createElement("link");ta(l),ua(l,"link",t),l._p=new Promise(function(u,f){l.onload=u,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Yc(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function SL(t,e){Ci.X(t,e);var a=Io;if(a&&t){var n=to(a).hoistableScripts,i=Ro(t),s=n.get(i);s||(s=a.querySelector(uu(i)),s||(t=Mt({src:t,async:!0},e),(e=mn.get(i))&&Jg(t,e),s=a.createElement("script"),ta(s),ua(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function ML(t,e){Ci.M(t,e);var a=Io;if(a&&t){var n=to(a).hoistableScripts,i=Ro(t),s=n.get(i);s||(s=a.querySelector(uu(i)),s||(t=Mt({src:t,async:!0,type:"module"},e),(e=mn.get(i))&&Jg(t,e),s=a.createElement("script"),ta(s),ua(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function zy(t,e,a,n){var i=(i=ns.current)?Zl(i):null;if(!i)throw Error(J(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=So(a.href),e=to(i).hoistableStyles,n=e.get(a),n||(n={type:"style",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=So(a.href);var s=to(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(lu(t)))?s._p||(r.instance=s,r.state.loading=5):(s=mn.get(t),s||(s={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},mn.set(t,s)),bL(i,t,s,r.state))),e&&n===null)throw Error(J(528,""));return r}if(e&&n!==null)throw Error(J(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=Ro(a),e=to(i).hoistableScripts,n=e.get(a),n||(n={type:"script",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(J(444,t))}}function So(t){return'href="'+fn(t)+'"'}function lu(t){return'link[rel="stylesheet"]['+t+"]"}function kM(t){return Mt({},t,{"data-precedence":t.precedence,precedence:null})}function bL(t,e,a,n){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[af]!==!0){n.loading=1;return}}else e=t.createElement("link"),e[af]=!0,e.onload=e.onerror=p_.bind(null,e),ua(e,"link",a),ta(e),t.head.appendChild(e);n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2})}function Ro(t){return'[src="'+fn(t)+'"]'}function uu(t){return"script[async]"+t}function ky(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+fn(a.href)+'"]');if(n)return e.instance=n,ta(n),n;var i=Mt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),ta(n),ua(n,"style",i),Yc(n,a.precedence,t),e.instance=n;case"stylesheet":i=So(a.href);var s=t.querySelector(lu(i));if(s)return e.state.loading|=4,e.instance=s,ta(s),s;n=kM(a),(i=mn.get(i))&&Kg(n,i),s=(t.ownerDocument||t).createElement("link"),ta(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),ua(s,"link",n),e.state.loading|=4,Yc(s,a.precedence,t),e.instance=s;case"script":return s=Ro(a.src),(i=t.querySelector(uu(s)))?(e.instance=i,ta(i),i):(n=a,(i=mn.get(s))&&(n=Mt({},a),Jg(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),ta(i),ua(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(J(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,Yc(n,a.precedence,t));return e.instance}function Yc(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Kg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Jg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Zc=null;function Hy(t,e,a){if(Zc===null){var n=new Map,i=Zc=new Map;i.set(a,n)}else i=Zc,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[au]||s[sa]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function jm(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function CL(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Vy(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function HM(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function VM(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Gy(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=VM(e),t.suspenseyImages.push(e)),t=LL.bind(t),e.decode().then(t,t))}function TL(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=So(n.href),s=e.querySelector(lu(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Kl.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,ta(s);return}s=e.ownerDocument||e,n=kM(n),(i=mn.get(i))&&Kg(n,i),s=s.createElement("link"),ta(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),ua(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Kl.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Kc=0;function AL(t,e){return t.stylesheets&&t.count===0&&Jc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&Jc(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&Kc===0&&(Kc=62500*qA());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Jc(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>Kc?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function GM(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Jc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Kl(){this.count--,GM(this)}function LL(){this.imgCount--,GM(this)}var Af=null;function Jc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Af=new Map,e.forEach(wL,t),Af=null,Kl.call(t))}function wL(t,e){if(!(e.state.loading&4)){var a=Af.get(t);if(a)var n=a.get(null);else{a=new Map,Af.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=Kl.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var Mo={$$typeof:Wn,Provider:null,Consumer:null,_currentValue:Ws,_currentValue2:Ws,_threadCount:0};function EL(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xp(0),this.hiddenUpdates=xp(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function qM(t,e,a,n,i,s,r,o,l,u,f,p){return t=new EL(t,e,a,r,l,u,f,p,o),e=1,s===!0&&(e|=24),s=Ua(3,null,null,e),t.current=s,s.stateNode=t,e=gg(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},yg(s),t}function XM(t){return t?(t=Qr,t):Qr}function WM(t,e,a,n,i,s){i=XM(i),n.context===null?n.context=i:n.pendingContext=i,n=ss(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=rs(t,n,e),a!==null&&(Pa(a,t,e),Ll(a,t,e))}function qy(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Qg(t,e){qy(t,e),(t=t.alternate)&&qy(t,e)}function YM(t){if(t.tag===13||t.tag===31){var e=lr(t,67108864);e!==null&&Pa(e,t,67108864),Qg(t,67108864)}}function Xy(t){if(t.tag===13||t.tag===31){var e=Ja();e=ig(e);var a=lr(t,e);a!==null&&Pa(a,t,e),Qg(t,e)}}var bo=!0;function IL(t,e,a,n){var i=ze.T;ze.T=null;var s=ct.p;try{ct.p=2,jg(t,e,a,n)}finally{ct.p=s,ze.T=i}}function RL(t,e,a,n){var i=ze.T;ze.T=null;var s=ct.p;try{ct.p=8,jg(t,e,a,n)}finally{ct.p=s,ze.T=i}}function jg(t,e,a,n){if(bo){var i=$m(n);if(i===null)kp(t,e,n,Lf,a),Wy(t,n);else if(UL(i,t,e,a,n))n.stopPropagation();else if(Wy(t,n),e&4&&-1<DL.indexOf(t)){for(;i!==null;){var s=Ao(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Hs(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Ka(r);o.entanglements[1]|=l,r&=~l}ei(s),(ut&6)===0&&(Sf=Ya()+500,ou(0,!1))}}break;case 31:case 13:o=lr(s,2),o!==null&&Pa(o,s,2),Gf(),Qg(s,2)}if(s=$m(n),s===null&&kp(t,e,n,Lf,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else kp(t,e,n,null,a)}}function $m(t){return t=og(t),$g(t)}var Lf=null;function $g(t){if(Lf=null,t=qs(t),t!==null){var e=jl(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=jy(e),t!==null)return t;t=null}else if(a===31){if(t=$y(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Lf=t,null}function ZM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(WC()){case s_:return 2;case r_:return 8;case tf:case YC:return 32;case o_:return 268435456;default:return 32}default:return 32}}var eg=!1,cs=null,fs=null,ds=null,Jl=new Map,Ql=new Map,Ji=[],DL="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wy(t,e){switch(t){case"focusin":case"focusout":cs=null;break;case"dragenter":case"dragleave":fs=null;break;case"mouseover":case"mouseout":ds=null;break;case"pointerover":case"pointerout":Jl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ql.delete(e.pointerId)}}function gl(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Ao(e),e!==null&&YM(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function UL(t,e,a,n,i){switch(e){case"focusin":return cs=gl(cs,t,e,a,n,i),!0;case"dragenter":return fs=gl(fs,t,e,a,n,i),!0;case"mouseover":return ds=gl(ds,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return Jl.set(s,gl(Jl.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,Ql.set(s,gl(Ql.get(s)||null,t,e,a,n,i)),!0}return!1}function KM(t){var e=qs(t.target);if(e!==null){var a=jl(e);if(a!==null){if(e=a.tag,e===13){if(e=jy(a),e!==null){t.blockedOn=e,vv(t.priority,function(){Xy(a)});return}}else if(e===31){if(e=$y(a),e!==null){t.blockedOn=e,vv(t.priority,function(){Xy(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Qc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=$m(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);nm=n,a.target.dispatchEvent(n),nm=null}else return e=Ao(a),e!==null&&YM(e),t.blockedOn=a,!1;e.shift()}return!0}function Yy(t,e,a){Qc(t)&&a.delete(e)}function PL(){eg=!1,cs!==null&&Qc(cs)&&(cs=null),fs!==null&&Qc(fs)&&(fs=null),ds!==null&&Qc(ds)&&(ds=null),Jl.forEach(Yy),Ql.forEach(Yy)}function Rc(t,e){t.blockedOn===e&&(t.blockedOn=null,eg||(eg=!0,Kt.unstable_scheduleCallback(Kt.unstable_NormalPriority,PL)))}var Dc=null;function Zy(t){Dc!==t&&(Dc=t,Kt.unstable_scheduleCallback(Kt.unstable_NormalPriority,function(){Dc===t&&(Dc=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if($g(n||a)===null)continue;break}var s=Ao(a);s!==null&&(t.splice(e,3),e-=3,ym(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Co(t){function e(l){return Rc(l,t)}cs!==null&&Rc(cs,t),fs!==null&&Rc(fs,t),ds!==null&&Rc(ds,t),Jl.forEach(e),Ql.forEach(e);for(var a=0;a<Ji.length;a++){var n=Ji[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Ji.length&&(a=Ji[0],a.blockedOn===null);)KM(a),a.blockedOn===null&&Ji.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[Ba]||null;if(typeof s=="function")r||Zy(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[Ba]||null)o=r.formAction;else if($g(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),Zy(a)}}}function JM(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function e0(t){this._internalRoot=t}Wf.prototype.render=e0.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(J(409));var a=e.current,n=Ja();WM(a,n,t,e,null,null)};Wf.prototype.unmount=e0.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;WM(t.current,2,null,t,null,null),Gf(),e[To]=null}};function Wf(t){this._internalRoot=t}Wf.prototype.unstable_scheduleHydration=function(t){if(t){var e=h_();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Ji.length&&e!==0&&e<Ji[a].priority;a++);Ji.splice(a,0,t),a===0&&KM(t)}};var Ky=Jy.version;if(Ky!=="19.3.1")throw Error(J(527,Ky,"19.3.1"));ct.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(J(188)):(t=Object.keys(t).join(","),Error(J(268,t)));return t=OC(e),t=t!==null?e_(t):null,t=t===null?null:t.stateNode,t};var OL={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ze,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(xl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!xl.isDisabled&&xl.supportsFiber))try{$l=xl.inject(OL),Za=xl}catch{}var xl;Yf.createRoot=function(t,e){if(!Qy(t))throw Error(J(299));var a=!1,n="",i=IS,s=RS,r=DS;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=qM(t,1,!1,null,null,a,n,null,i,s,r,JM),t[To]=e.current,Xg(t),new e0(e)};Yf.hydrateRoot=function(t,e,a){if(!Qy(t))throw Error(J(299));var n=!1,i="",s=IS,r=RS,o=DS,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=qM(t,1,!0,e,a??null,n,i,l,s,r,o,JM),e.context=XM(null),a=e.current,n=Ja(),n=ig(n),i=ss(n),i.callback=null,rs(a,i,n),a=n,e.current.lanes=a,tu(e,a),ei(e),t[To]=e.current,Xg(t),new Wf(e)};Yf.version="19.3.1"});var eb=zn((MD,$M)=>{"use strict";function jM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(jM)}catch(t){console.error(t)}}jM(),$M.exports=QM()});var Q1=zn(Kh=>{"use strict";var oD=Symbol.for("react.transitional.element"),lD=Symbol.for("react.fragment");function J1(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:oD,type:t,key:n,ref:e!==void 0?e:null,props:a}}Kh.Fragment=lD;Kh.jsx=J1;Kh.jsxs=J1});var Tx=zn((rO,j1)=>{"use strict";j1.exports=Q1()});var Mn=Rr(Pr(),1),$1=Rr(eb(),1);var bb=0,N0=1,Cb=2;var F0=1,Wd=2,ii=3,Di=0,wa=1,si=2,Ni=0,mr=1,z0=2,k0=3,H0=4,Tb=5,ws=100,Ab=101,Lb=102,wb=103,Eb=104,Ib=200,Rb=201,Db=202,Ub=203,gd=204,xd=205,Pb=206,Ob=207,Bb=208,Nb=209,Fb=210,zb=211,kb=212,Hb=213,Vb=214,Yd=0,Zd=1,Kd=2,gr=3,Jd=4,Qd=5,jd=6,$d=7,V0=0,Gb=1,qb=2,Fi=0,Xb=1,Wb=2,Yb=3,Zb=4,Kb=5,Jb=6,Qb=7;var G0=300,Sr=301,Mr=302,eh=303,th=304,Yu=306,vd=1e3,Ls=1001,yd=1002,xn=1003,jb=1004;var Zu=1005;var Un=1006,ah=1007;var Us=1008;var Bn=1009,q0=1010,X0=1011,$o=1012,nh=1013,Ps=1014,ri=1015,el=1016,ih=1017,sh=1018,tl=1020,W0=35902,Y0=35899,Z0=1021,K0=1022,yn=1023,Xo=1026,al=1027,J0=1028,rh=1029,Q0=1030,oh=1031;var lh=1033,Ku=33776,Ju=33777,Qu=33778,ju=33779,uh=35840,ch=35841,fh=35842,dh=35843,hh=36196,ph=37492,mh=37496,gh=37808,xh=37809,vh=37810,yh=37811,_h=37812,Sh=37813,Mh=37814,bh=37815,Ch=37816,Th=37817,Ah=37818,Lh=37819,wh=37820,Eh=37821,Ih=36492,Rh=36494,Dh=36495,Uh=36283,Ph=36284,Oh=36285,Bh=36286;var xu=2300,_d=2301,md=2302,w0=2400,E0=2401,I0=2402;var $b=3200,e1=3201;var j0=0,t1=1,zi="",La="srgb",xr="srgb-linear",vu="linear",xt="srgb";var pr=7680;var R0=519,a1=512,n1=513,i1=514,$0=515,s1=516,r1=517,o1=518,l1=519,D0=35044;var ex="300 es",Dn=2e3,yu=2001;var Ui=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},ga=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var t0=Math.PI/180,Sd=180/Math.PI;function $u(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ga[t&255]+ga[t>>8&255]+ga[t>>16&255]+ga[t>>24&255]+"-"+ga[e&255]+ga[e>>8&255]+"-"+ga[e>>16&15|64]+ga[e>>24&255]+"-"+ga[a&63|128]+ga[a>>8&255]+"-"+ga[a>>16&255]+ga[a>>24&255]+ga[n&255]+ga[n>>8&255]+ga[n>>16&255]+ga[n>>24&255]).toLowerCase()}function $e(t,e,a){return Math.max(e,Math.min(a,t))}function BL(t,e){return(t%e+e)%e}function a0(t,e,a){return(1-a)*t+a*e}function cu(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Na(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var we=class t{constructor(e=0,a=0){t.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=$e(this.x,e.x,a.x),this.y=$e(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=$e(this.x,e,a),this.y=$e(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],f=n[i+2],p=n[i+3],d=s[r+0],h=s[r+1],x=s[r+2],v=s[r+3];if(o===0){e[a+0]=l,e[a+1]=u,e[a+2]=f,e[a+3]=p;return}if(o===1){e[a+0]=d,e[a+1]=h,e[a+2]=x,e[a+3]=v;return}if(p!==v||l!==d||u!==h||f!==x){let m=1-o,c=l*d+u*h+f*x+p*v,g=c>=0?1:-1,_=1-c*c;if(_>Number.EPSILON){let T=Math.sqrt(_),A=Math.atan2(T,c*g);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}let y=o*g;if(l=l*m+d*y,u=u*m+h*y,f=f*m+x*y,p=p*m+v*y,m===1-o){let T=1/Math.sqrt(l*l+u*u+f*f+p*p);l*=T,u*=T,f*=T,p*=T}}e[a]=l,e[a+1]=u,e[a+2]=f,e[a+3]=p}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],f=n[i+3],p=s[r],d=s[r+1],h=s[r+2],x=s[r+3];return e[a]=o*x+f*p+l*h-u*d,e[a+1]=l*x+f*d+u*p-o*h,e[a+2]=u*x+f*h+o*d-l*p,e[a+3]=f*x-o*p-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),f=o(i/2),p=o(s/2),d=l(n/2),h=l(i/2),x=l(s/2);switch(r){case"XYZ":this._x=d*f*p+u*h*x,this._y=u*h*p-d*f*x,this._z=u*f*x+d*h*p,this._w=u*f*p-d*h*x;break;case"YXZ":this._x=d*f*p+u*h*x,this._y=u*h*p-d*f*x,this._z=u*f*x-d*h*p,this._w=u*f*p+d*h*x;break;case"ZXY":this._x=d*f*p-u*h*x,this._y=u*h*p+d*f*x,this._z=u*f*x+d*h*p,this._w=u*f*p-d*h*x;break;case"ZYX":this._x=d*f*p-u*h*x,this._y=u*h*p+d*f*x,this._z=u*f*x-d*h*p,this._w=u*f*p+d*h*x;break;case"YZX":this._x=d*f*p+u*h*x,this._y=u*h*p+d*f*x,this._z=u*f*x-d*h*p,this._w=u*f*p-d*h*x;break;case"XZY":this._x=d*f*p-u*h*x,this._y=u*h*p-d*f*x,this._z=u*f*x+d*h*p,this._w=u*f*p+d*h*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],f=a[6],p=a[10],d=n+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-u)*h,this._z=(r-i)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(s-u)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(r-i)/h,this._x=(s+u)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,f=a._w;return this._x=n*f+r*o+i*u-s*l,this._y=i*f+r*l+s*o-n*u,this._z=s*f+r*u+n*l-i*o,this._w=r*f-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-a;return this._w=h*r+a*this._w,this._x=h*n+a*this._x,this._y=h*i+a*this._y,this._z=h*s+a*this._z,this.normalize(),this}let u=Math.sqrt(l),f=Math.atan2(u,o),p=Math.sin((1-a)*f)/u,d=Math.sin(a*f)/u;return this._w=r*p+this._w*d,this._x=n*p+this._x*d,this._y=i*p+this._y*d,this._z=s*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class t{constructor(e=0,a=0,n=0){t.prototype.isVector3=!0,this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(tb.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(tb.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),f=2*(o*a-s*i),p=2*(s*n-r*a);return this.x=a+l*u+r*p-o*f,this.y=n+l*f+o*u-s*p,this.z=i+l*p+s*f-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=$e(this.x,e.x,a.x),this.y=$e(this.y,e.y,a.y),this.z=$e(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=$e(this.x,e,a),this.y=$e(this.y,e,a),this.z=$e(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return n0.copy(this).projectOnVector(e),this.sub(n0)}reflect(e){return this.sub(n0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},n0=new D,tb=new Pi,We=class t{constructor(e,a,n,i,s,r,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=a,f[4]=s,f[5]=l,f[6]=n,f[7]=r,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],f=n[4],p=n[7],d=n[2],h=n[5],x=n[8],v=i[0],m=i[3],c=i[6],g=i[1],_=i[4],y=i[7],T=i[2],A=i[5],w=i[8];return s[0]=r*v+o*g+l*T,s[3]=r*m+o*_+l*A,s[6]=r*c+o*y+l*w,s[1]=u*v+f*g+p*T,s[4]=u*m+f*_+p*A,s[7]=u*c+f*y+p*w,s[2]=d*v+h*g+x*T,s[5]=d*m+h*_+x*A,s[8]=d*c+h*y+x*w,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return a*r*f-a*o*u-n*s*f+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=f*r-o*u,d=o*l-f*s,h=u*s-r*l,x=a*p+n*d+i*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=p*v,e[1]=(i*u-f*n)*v,e[2]=(o*n-i*r)*v,e[3]=d*v,e[4]=(f*a-i*l)*v,e[5]=(i*s-o*a)*v,e[6]=h*v,e[7]=(n*l-u*a)*v,e[8]=(r*a-n*s)*v,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return this.premultiply(i0.makeScale(e,a)),this}rotate(e){return this.premultiply(i0.makeRotation(-e)),this}translate(e,a){return this.premultiply(i0.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},i0=new We;function tx(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function _u(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function u1(){let t=_u("canvas");return t.style.display="block",t}var ab={};function Wo(t){t in ab||(ab[t]=!0,console.warn(t))}function c1(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var nb=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ib=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NL(){let t={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===xt&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xt&&(i.r=qo(i.r),i.g=qo(i.g),i.b=qo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?vu:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[xr]:{primaries:e,whitePoint:n,transfer:vu,toXYZ:nb,fromXYZ:ib,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:La},outputColorSpaceConfig:{drawingBufferColorSpace:La}},[La]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:nb,fromXYZ:ib,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:La}}}),t}var st=NL();function Ri(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function qo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Do,Md=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Do===void 0&&(Do=_u("canvas")),Do.width=e.width,Do.height=e.height;let i=Do.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Do}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=_u("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ri(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(Ri(a[n]/255)*255):a[n]=Ri(a[n]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},FL=0,Yo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:FL++}),this.uuid=$u(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(s0(i[r].image)):s.push(s0(i[r]))}else s=s0(i);n.url=s}return a||(e.images[this.uuid]=n),n}};function s0(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Md.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zL=0,r0=new D,Fa=class t extends Ui{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=Ls,i=Ls,s=Un,r=Us,o=yn,l=Bn,u=t.DEFAULT_ANISOTROPY,f=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zL++}),this.uuid=$u(),this.name="",this.source=new Yo(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(r0).x}get height(){return this.source.getSize(r0).y}get depth(){return this.source.getSize(r0).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==G0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vd:e.x=e.x-Math.floor(e.x);break;case Ls:e.x=e.x<0?0:1;break;case yd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vd:e.y=e.y-Math.floor(e.y);break;case Ls:e.y=e.y<0?0:1;break;case yd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fa.DEFAULT_IMAGE=null;Fa.DEFAULT_MAPPING=G0;Fa.DEFAULT_ANISOTROPY=1;var Nt=class t{constructor(e=0,a=0,n=0,i=1){t.prototype.isVector4=!0,this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],f=l[4],p=l[8],d=l[1],h=l[5],x=l[9],v=l[2],m=l[6],c=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+v)<.1&&Math.abs(x+m)<.1&&Math.abs(u+h+c-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let _=(u+1)/2,y=(h+1)/2,T=(c+1)/2,A=(f+d)/4,w=(p+v)/4,I=(x+m)/4;return _>y&&_>T?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=A/n,s=w/n):y>T?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=A/i,s=I/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=w/s,i=I/s),this.set(n,i,s,a),this}let g=Math.sqrt((m-x)*(m-x)+(p-v)*(p-v)+(d-f)*(d-f));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(p-v)/g,this.z=(d-f)/g,this.w=Math.acos((u+h+c-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=$e(this.x,e.x,a.x),this.y=$e(this.y,e.y,a.y),this.z=$e(this.z,e.z,a.z),this.w=$e(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=$e(this.x,e,a),this.y=$e(this.y,e,a),this.z=$e(this.z,e,a),this.w=$e(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bd=class extends Ui{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new Nt(0,0,e,a),this.scissorTest=!1,this.viewport=new Nt(0,0,e,a);let i={width:e,height:a,depth:n.depth},s=new Fa(i);this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let a={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new Yo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends bd{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},Su=class extends Fa{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cd=class extends Fa{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=class{constructor(e=new D(1/0,1/0,1/0),a=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(En.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(En.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=En.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,En):En.fromBufferAttribute(s,r),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zf.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zf.copy(n.boundingBox)),Zf.applyMatrix4(e.matrixWorld),this.union(Zf)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fu),Kf.subVectors(this.max,fu),Uo.subVectors(e.a,fu),Po.subVectors(e.b,fu),Oo.subVectors(e.c,fu),_s.subVectors(Po,Uo),Ss.subVectors(Oo,Po),cr.subVectors(Uo,Oo);let a=[0,-_s.z,_s.y,0,-Ss.z,Ss.y,0,-cr.z,cr.y,_s.z,0,-_s.x,Ss.z,0,-Ss.x,cr.z,0,-cr.x,-_s.y,_s.x,0,-Ss.y,Ss.x,0,-cr.y,cr.x,0];return!o0(a,Uo,Po,Oo,Kf)||(a=[1,0,0,0,1,0,0,0,1],!o0(a,Uo,Po,Oo,Kf))?!1:(Jf.crossVectors(_s,Ss),a=[Jf.x,Jf.y,Jf.z],o0(a,Uo,Po,Oo,Kf))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new D,new D,new D,new D,new D,new D,new D,new D],En=new D,Zf=new Es,Uo=new D,Po=new D,Oo=new D,_s=new D,Ss=new D,cr=new D,fu=new D,Kf=new D,Jf=new D,fr=new D;function o0(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){fr.fromArray(t,s);let o=i.x*Math.abs(fr.x)+i.y*Math.abs(fr.y)+i.z*Math.abs(fr.z),l=e.dot(fr),u=a.dot(fr),f=n.dot(fr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}var kL=new Es,du=new D,l0=new D,vr=class{constructor(e=new D,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):kL.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;du.subVectors(e,this.center);let a=du.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(du,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(l0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(du.copy(e.center).add(l0)),this.expandByPoint(du.copy(e.center).sub(l0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new D,u0=new D,Qf=new D,Ms=new D,c0=new D,jf=new D,f0=new D,Mu=class{constructor(e=new D,a=new D(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=Ai.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,a),Ai.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){u0.copy(e).add(a).multiplyScalar(.5),Qf.copy(a).sub(e).normalize(),Ms.copy(this.origin).sub(u0);let s=e.distanceTo(a)*.5,r=-this.direction.dot(Qf),o=Ms.dot(this.direction),l=-Ms.dot(Qf),u=Ms.lengthSq(),f=Math.abs(1-r*r),p,d,h,x;if(f>0)if(p=r*l-o,d=r*o-l,x=s*f,p>=0)if(d>=-x)if(d<=x){let v=1/f;p*=v,d*=v,h=p*(p+r*d+2*o)+d*(r*p+d+2*l)+u}else d=s,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+u;else d=-s,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+u;else d<=-x?(p=Math.max(0,-(-r*s+o)),d=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+d*(d+2*l)+u):d<=x?(p=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+u):(p=Math.max(0,-(r*s+o)),d=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+d*(d+2*l)+u);else d=r>0?-s:s,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(u0).addScaledVector(Qf,d),h}intersectSphere(e,a){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,i=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,i=(e.min.x-d.x)*u),f>=0?(s=(e.min.y-d.y)*f,r=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,r=(e.min.y-d.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,a,n,i,s){c0.subVectors(a,e),jf.subVectors(n,e),f0.crossVectors(c0,jf);let r=this.direction.dot(f0),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ms.subVectors(this.origin,e);let l=o*this.direction.dot(jf.crossVectors(Ms,jf));if(l<0)return null;let u=o*this.direction.dot(c0.cross(Ms));if(u<0||l+u>r)return null;let f=-o*Ms.dot(f0);return f<0?null:this.at(f/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class t{constructor(e,a,n,i,s,r,o,l,u,f,p,d,h,x,v,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,f,p,d,h,x,v,m)}set(e,a,n,i,s,r,o,l,u,f,p,d,h,x,v,m){let c=this.elements;return c[0]=e,c[4]=a,c[8]=n,c[12]=i,c[1]=s,c[5]=r,c[9]=o,c[13]=l,c[2]=u,c[6]=f,c[10]=p,c[14]=d,c[3]=h,c[7]=x,c[11]=v,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,n=e.elements,i=1/Bo.setFromMatrixColumn(e,0).length(),s=1/Bo.setFromMatrixColumn(e,1).length(),r=1/Bo.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let d=r*f,h=r*p,x=o*f,v=o*p;a[0]=l*f,a[4]=-l*p,a[8]=u,a[1]=h+x*u,a[5]=d-v*u,a[9]=-o*l,a[2]=v-d*u,a[6]=x+h*u,a[10]=r*l}else if(e.order==="YXZ"){let d=l*f,h=l*p,x=u*f,v=u*p;a[0]=d+v*o,a[4]=x*o-h,a[8]=r*u,a[1]=r*p,a[5]=r*f,a[9]=-o,a[2]=h*o-x,a[6]=v+d*o,a[10]=r*l}else if(e.order==="ZXY"){let d=l*f,h=l*p,x=u*f,v=u*p;a[0]=d-v*o,a[4]=-r*p,a[8]=x+h*o,a[1]=h+x*o,a[5]=r*f,a[9]=v-d*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let d=r*f,h=r*p,x=o*f,v=o*p;a[0]=l*f,a[4]=x*u-h,a[8]=d*u+v,a[1]=l*p,a[5]=v*u+d,a[9]=h*u-x,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let d=r*l,h=r*u,x=o*l,v=o*u;a[0]=l*f,a[4]=v-d*p,a[8]=x*p+h,a[1]=p,a[5]=r*f,a[9]=-o*f,a[2]=-u*f,a[6]=h*p+x,a[10]=d-v*p}else if(e.order==="XZY"){let d=r*l,h=r*u,x=o*l,v=o*u;a[0]=l*f,a[4]=-p,a[8]=u*f,a[1]=d*p+v,a[5]=r*f,a[9]=h*p-x,a[2]=x*p-h,a[6]=o*f,a[10]=v*p+d}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HL,e,VL)}lookAt(e,a,n){let i=this.elements;return $a.subVectors(e,a),$a.lengthSq()===0&&($a.z=1),$a.normalize(),bs.crossVectors(n,$a),bs.lengthSq()===0&&(Math.abs(n.z)===1?$a.x+=1e-4:$a.z+=1e-4,$a.normalize(),bs.crossVectors(n,$a)),bs.normalize(),$f.crossVectors($a,bs),i[0]=bs.x,i[4]=$f.x,i[8]=$a.x,i[1]=bs.y,i[5]=$f.y,i[9]=$a.y,i[2]=bs.z,i[6]=$f.z,i[10]=$a.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],f=n[1],p=n[5],d=n[9],h=n[13],x=n[2],v=n[6],m=n[10],c=n[14],g=n[3],_=n[7],y=n[11],T=n[15],A=i[0],w=i[4],I=i[8],b=i[12],M=i[1],E=i[5],P=i[9],F=i[13],k=i[2],X=i[6],Y=i[10],ee=i[14],H=i[3],re=i[7],oe=i[11],ve=i[15];return s[0]=r*A+o*M+l*k+u*H,s[4]=r*w+o*E+l*X+u*re,s[8]=r*I+o*P+l*Y+u*oe,s[12]=r*b+o*F+l*ee+u*ve,s[1]=f*A+p*M+d*k+h*H,s[5]=f*w+p*E+d*X+h*re,s[9]=f*I+p*P+d*Y+h*oe,s[13]=f*b+p*F+d*ee+h*ve,s[2]=x*A+v*M+m*k+c*H,s[6]=x*w+v*E+m*X+c*re,s[10]=x*I+v*P+m*Y+c*oe,s[14]=x*b+v*F+m*ee+c*ve,s[3]=g*A+_*M+y*k+T*H,s[7]=g*w+_*E+y*X+T*re,s[11]=g*I+_*P+y*Y+T*oe,s[15]=g*b+_*F+y*ee+T*ve,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],f=e[2],p=e[6],d=e[10],h=e[14],x=e[3],v=e[7],m=e[11],c=e[15];return x*(+s*l*p-i*u*p-s*o*d+n*u*d+i*o*h-n*l*h)+v*(+a*l*h-a*u*d+s*r*d-i*r*h+i*u*f-s*l*f)+m*(+a*u*p-a*o*h-s*r*p+n*r*h+s*o*f-n*u*f)+c*(-i*o*f-a*l*p+a*o*d+i*r*p-n*r*d+n*l*f)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],p=e[9],d=e[10],h=e[11],x=e[12],v=e[13],m=e[14],c=e[15],g=p*m*u-v*d*u+v*l*h-o*m*h-p*l*c+o*d*c,_=x*d*u-f*m*u-x*l*h+r*m*h+f*l*c-r*d*c,y=f*v*u-x*p*u+x*o*h-r*v*h-f*o*c+r*p*c,T=x*p*l-f*v*l-x*o*d+r*v*d+f*o*m-r*p*m,A=a*g+n*_+i*y+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=g*w,e[1]=(v*d*s-p*m*s-v*i*h+n*m*h+p*i*c-n*d*c)*w,e[2]=(o*m*s-v*l*s+v*i*u-n*m*u-o*i*c+n*l*c)*w,e[3]=(p*l*s-o*d*s-p*i*u+n*d*u+o*i*h-n*l*h)*w,e[4]=_*w,e[5]=(f*m*s-x*d*s+x*i*h-a*m*h-f*i*c+a*d*c)*w,e[6]=(x*l*s-r*m*s-x*i*u+a*m*u+r*i*c-a*l*c)*w,e[7]=(r*d*s-f*l*s+f*i*u-a*d*u-r*i*h+a*l*h)*w,e[8]=y*w,e[9]=(x*p*s-f*v*s-x*n*h+a*v*h+f*n*c-a*p*c)*w,e[10]=(r*v*s-x*o*s+x*n*u-a*v*u-r*n*c+a*o*c)*w,e[11]=(f*o*s-r*p*s-f*n*u+a*p*u+r*n*h-a*o*h)*w,e[12]=T*w,e[13]=(f*v*i-x*p*i+x*n*d-a*v*d-f*n*m+a*p*m)*w,e[14]=(x*o*i-r*v*i-x*n*l+a*v*l+r*n*m-a*o*m)*w,e[15]=(r*p*i-f*o*i+f*n*l-a*p*l-r*n*d+a*o*d)*w,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,f=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,f*o+n,f*l-i*r,0,u*l-i*o,f*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,f=r+r,p=o+o,d=s*u,h=s*f,x=s*p,v=r*f,m=r*p,c=o*p,g=l*u,_=l*f,y=l*p,T=n.x,A=n.y,w=n.z;return i[0]=(1-(v+c))*T,i[1]=(h+y)*T,i[2]=(x-_)*T,i[3]=0,i[4]=(h-y)*A,i[5]=(1-(d+c))*A,i[6]=(m+g)*A,i[7]=0,i[8]=(x+_)*w,i[9]=(m-g)*w,i[10]=(1-(d+v))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements,s=Bo.set(i[0],i[1],i[2]).length(),r=Bo.set(i[4],i[5],i[6]).length(),o=Bo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],In.copy(this);let u=1/s,f=1/r,p=1/o;return In.elements[0]*=u,In.elements[1]*=u,In.elements[2]*=u,In.elements[4]*=f,In.elements[5]*=f,In.elements[6]*=f,In.elements[8]*=p,In.elements[9]*=p,In.elements[10]*=p,a.setFromRotationMatrix(In),n.x=s,n.y=r,n.z=o,this}makePerspective(e,a,n,i,s,r,o=Dn,l=!1){let u=this.elements,f=2*s/(a-e),p=2*s/(n-i),d=(a+e)/(a-e),h=(n+i)/(n-i),x,v;if(l)x=s/(r-s),v=r*s/(r-s);else if(o===Dn)x=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===yu)x=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=Dn,l=!1){let u=this.elements,f=2/(a-e),p=2/(n-i),d=-(a+e)/(a-e),h=-(n+i)/(n-i),x,v;if(l)x=1/(r-s),v=r/(r-s);else if(o===Dn)x=-2/(r-s),v=-(r+s)/(r-s);else if(o===yu)x=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=x,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},Bo=new D,In=new Bt,HL=new D(0,0,0),VL=new D(1,1,1),bs=new D,$f=new D,$a=new D,sb=new Bt,rb=new Pi,Pn=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],f=i[9],p=i[2],d=i[6],h=i[10];switch(a){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return sb.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sb,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return rb.setFromEuler(this),this.setFromQuaternion(rb,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var bu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},GL=0,ob=new D,No=new Pi,Li=new Bt,ed=new D,hu=new D,qL=new D,XL=new Pi,lb=new D(1,0,0),ub=new D(0,1,0),cb=new D(0,0,1),fb={type:"added"},WL={type:"removed"},Fo={type:"childadded",child:null},d0={type:"childremoved",child:null},fa=class t extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:GL++}),this.uuid=$u(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new D,a=new Pn,n=new Pi,i=new D(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new We}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return No.setFromAxisAngle(e,a),this.quaternion.multiply(No),this}rotateOnWorldAxis(e,a){return No.setFromAxisAngle(e,a),this.quaternion.premultiply(No),this}rotateX(e){return this.rotateOnAxis(lb,e)}rotateY(e){return this.rotateOnAxis(ub,e)}rotateZ(e){return this.rotateOnAxis(cb,e)}translateOnAxis(e,a){return ob.copy(e).applyQuaternion(this.quaternion),this.position.add(ob.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(lb,e)}translateY(e){return this.translateOnAxis(ub,e)}translateZ(e){return this.translateOnAxis(cb,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?ed.copy(e):ed.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),hu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(hu,ed,this.up):Li.lookAt(ed,hu,this.up),this.quaternion.setFromRotationMatrix(Li),i&&(Li.extractRotation(i.matrixWorld),No.setFromRotationMatrix(Li),this.quaternion.premultiply(No.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fb),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(WL),d0.child=e,this.dispatchEvent(d0),d0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fb),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hu,e,qL),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hu,XL,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),f=r(e.images),p=r(e.shapes),d=r(e.skeletons),h=r(e.animations),x=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),x.length>0&&(n.nodes=x)}return n.object=i,n;function r(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};fa.DEFAULT_UP=new D(0,1,0);fa.DEFAULT_MATRIX_AUTO_UPDATE=!0;fa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new D,wi=new D,h0=new D,Ei=new D,zo=new D,ko=new D,db=new D,p0=new D,m0=new D,g0=new D,x0=new Nt,v0=new Nt,y0=new Nt,As=class t{constructor(e=new D,a=new D,n=new D){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),Rn.subVectors(e,a),i.cross(Rn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){Rn.subVectors(i,a),wi.subVectors(n,a),h0.subVectors(e,a);let r=Rn.dot(Rn),o=Rn.dot(wi),l=Rn.dot(h0),u=wi.dot(wi),f=wi.dot(h0),p=r*u-o*o;if(p===0)return s.set(0,0,0),null;let d=1/p,h=(u*l-o*f)*d,x=(r*f-o*l)*d;return s.set(1-h-x,x,h)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ei.x),l.addScaledVector(r,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return x0.setScalar(0),v0.setScalar(0),y0.setScalar(0),x0.fromBufferAttribute(e,a),v0.fromBufferAttribute(e,n),y0.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(x0,s.x),r.addScaledVector(v0,s.y),r.addScaledVector(y0,s.z),r}static isFrontFacing(e,a,n,i){return Rn.subVectors(n,a),wi.subVectors(e,a),Rn.cross(wi).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Rn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;zo.subVectors(i,n),ko.subVectors(s,n),p0.subVectors(e,n);let l=zo.dot(p0),u=ko.dot(p0);if(l<=0&&u<=0)return a.copy(n);m0.subVectors(e,i);let f=zo.dot(m0),p=ko.dot(m0);if(f>=0&&p<=f)return a.copy(i);let d=l*p-f*u;if(d<=0&&l>=0&&f<=0)return r=l/(l-f),a.copy(n).addScaledVector(zo,r);g0.subVectors(e,s);let h=zo.dot(g0),x=ko.dot(g0);if(x>=0&&h<=x)return a.copy(s);let v=h*u-l*x;if(v<=0&&u>=0&&x<=0)return o=u/(u-x),a.copy(n).addScaledVector(ko,o);let m=f*x-h*p;if(m<=0&&p-f>=0&&h-x>=0)return db.subVectors(s,i),o=(p-f)/(p-f+(h-x)),a.copy(i).addScaledVector(db,o);let c=1/(m+v+d);return r=v*c,o=d*c,a.copy(n).addScaledVector(zo,r).addScaledVector(ko,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},f1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},td={h:0,s:0,l:0};function _0(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var Qe=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=La){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=st.workingColorSpace){return this.r=e,this.g=a,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=st.workingColorSpace){if(e=BL(e,1),a=$e(a,0,1),n=$e(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=_0(r,s,e+1/3),this.g=_0(r,s,e),this.b=_0(r,s,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,a=La){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,a);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=La){let n=f1[e.toLowerCase()];return n!==void 0?this.setHex(n,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=qo(e.r),this.g=qo(e.g),this.b=qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=La){return st.workingToColorSpace(xa.copy(this),e),Math.round($e(xa.r*255,0,255))*65536+Math.round($e(xa.g*255,0,255))*256+Math.round($e(xa.b*255,0,255))}getHexString(e=La){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=st.workingColorSpace){st.workingToColorSpace(xa.copy(this),a);let n=xa.r,i=xa.g,s=xa.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,f=(o+r)/2;if(o===r)l=0,u=0;else{let p=r-o;switch(u=f<=.5?p/(r+o):p/(2-r-o),r){case n:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-n)/p+2;break;case s:l=(n-i)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,a=st.workingColorSpace){return st.workingToColorSpace(xa.copy(this),a),e.r=xa.r,e.g=xa.g,e.b=xa.b,e}getStyle(e=La){st.workingToColorSpace(xa.copy(this),e);let a=xa.r,n=xa.g,i=xa.b;return e!==La?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+a,Cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(Cs),e.getHSL(td);let n=a0(Cs.h,td.h,a),i=a0(Cs.s,td.s,a),s=a0(Cs.l,td.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xa=new Qe;Qe.NAMES=f1;var YL=0,Oi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:YL++}),this.uuid=$u(),this.name="",this.type="Material",this.blending=mr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gd,this.blendDst=xd,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gd&&(n.blendSrc=this.blendSrc),this.blendDst!==xd&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==R0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cu=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=V0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new D,ad=new we,ZL=0,tn=class{constructor(e,a,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ZL++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=D0,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)ad.fromBufferAttribute(this,a),ad.applyMatrix3(e),this.setXY(a,ad.x,ad.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)Wt.fromBufferAttribute(this,a),Wt.applyMatrix3(e),this.setXYZ(a,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)Wt.fromBufferAttribute(this,a),Wt.applyMatrix4(e),this.setXYZ(a,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)Wt.fromBufferAttribute(this,a),Wt.applyNormalMatrix(e),this.setXYZ(a,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)Wt.fromBufferAttribute(this,a),Wt.transformDirection(e),this.setXYZ(a,Wt.x,Wt.y,Wt.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=cu(n,this.array)),n}setComponent(e,a,n){return this.normalized&&(n=Na(n,this.array)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=cu(a,this.array)),a}setX(e,a){return this.normalized&&(a=Na(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=cu(a,this.array)),a}setY(e,a){return this.normalized&&(a=Na(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=cu(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Na(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=cu(a,this.array)),a}setW(e,a){return this.normalized&&(a=Na(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=Na(a,this.array),n=Na(n,this.array)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=Na(a,this.array),n=Na(n,this.array),i=Na(i,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=Na(a,this.array),n=Na(n,this.array),i=Na(i,this.array),s=Na(s,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==D0&&(e.usage=this.usage),e}};var Tu=class extends tn{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var Au=class extends tn{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var ht=class extends tn{constructor(e,a,n){super(new Float32Array(e),a,n)}},KL=0,gn=new Bt,S0=new fa,Ho=new D,en=new Es,pu=new Es,na=new D,da=class t extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:KL++}),this.uuid=$u(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tx(e)?Au:Tu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,a,n){return gn.makeTranslation(e,a,n),this.applyMatrix4(gn),this}scale(e,a,n){return gn.makeScale(e,a,n),this.applyMatrix4(gn),this}lookAt(e){return S0.lookAt(e),S0.updateMatrix(),this.applyMatrix4(S0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ho).negate(),this.translate(Ho.x,Ho.y,Ho.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];en.setFromBufferAttribute(s),this.morphTargetsRelative?(na.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(na),na.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];pu.setFromBufferAttribute(o),this.morphTargetsRelative?(na.addVectors(en.min,pu.min),en.expandByPoint(na),na.addVectors(en.max,pu.max),en.expandByPoint(na)):(en.expandByPoint(pu.min),en.expandByPoint(pu.max))}en.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)na.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(na));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)na.fromBufferAttribute(o,u),l&&(Ho.fromBufferAttribute(e,u),na.add(Ho)),i=Math.max(i,n.distanceToSquared(na))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let u=new D,f=new D,p=new D,d=new we,h=new we,x=new we,v=new D,m=new D;function c(I,b,M){u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,b),p.fromBufferAttribute(n,M),d.fromBufferAttribute(s,I),h.fromBufferAttribute(s,b),x.fromBufferAttribute(s,M),f.sub(u),p.sub(u),h.sub(d),x.sub(d);let E=1/(h.x*x.y-x.x*h.y);isFinite(E)&&(v.copy(f).multiplyScalar(x.y).addScaledVector(p,-h.y).multiplyScalar(E),m.copy(p).multiplyScalar(h.x).addScaledVector(f,-x.x).multiplyScalar(E),o[I].add(v),o[b].add(v),o[M].add(v),l[I].add(m),l[b].add(m),l[M].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,b=g.length;I<b;++I){let M=g[I],E=M.start,P=M.count;for(let F=E,k=E+P;F<k;F+=3)c(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new D,y=new D,T=new D,A=new D;function w(I){T.fromBufferAttribute(i,I),A.copy(T);let b=o[I];_.copy(b),_.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(A,b);let E=y.dot(l[I])<0?-1:1;r.setXYZW(I,_.x,_.y,_.z,E)}for(let I=0,b=g.length;I<b;++I){let M=g[I],E=M.start,P=M.count;for(let F=E,k=E+P;F<k;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,o=new D,l=new D,u=new D,f=new D,p=new D;if(e)for(let d=0,h=e.count;d<h;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(a,x),s.fromBufferAttribute(a,v),r.fromBufferAttribute(a,m),f.subVectors(r,s),p.subVectors(i,s),f.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,m),o.add(f),l.add(f),u.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,h=a.count;d<h;d+=3)i.fromBufferAttribute(a,d+0),s.fromBufferAttribute(a,d+1),r.fromBufferAttribute(a,d+2),f.subVectors(r,s),p.subVectors(i,s),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)na.fromBufferAttribute(e,a),na.normalize(),e.setXYZ(a,na.x,na.y,na.z)}toNonIndexed(){function e(o,l){let u=o.array,f=o.itemSize,p=o.normalized,d=new u.constructor(l.length*f),h=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*f;for(let c=0;c<f;c++)d[x++]=u[h++]}return new tn(d,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let f=0,p=u.length;f<p;f++){let d=u[f],h=e(d,n);l.push(h)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let p=0,d=u.length;p<d;p++){let h=u[p];f.push(h.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let f=i[u];this.setAttribute(u,f.clone(a))}let s=e.morphAttributes;for(let u in s){let f=[],p=s[u];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(a));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,f=r.length;u<f;u++){let p=r[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hb=new Bt,dr=new Mu,nd=new vr,pb=new D,id=new D,sd=new D,rd=new D,M0=new D,od=new D,mb=new D,ld=new D,za=class extends fa{constructor(e=new da,a=new Cu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){od.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let f=o[l],p=s[l];f!==0&&(M0.fromBufferAttribute(p,e),r?od.addScaledVector(M0,f):od.addScaledVector(M0.sub(a),f))}a.add(od)}return a}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nd.copy(n.boundingSphere),nd.applyMatrix4(s),dr.copy(e.ray).recast(e.near),!(nd.containsPoint(dr.origin)===!1&&(dr.intersectSphere(nd,pb)===null||dr.origin.distanceToSquared(pb)>(e.far-e.near)**2))&&(hb.copy(s).invert(),dr.copy(e.ray).applyMatrix4(hb),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,dr)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,v=d.length;x<v;x++){let m=d[x],c=r[m.materialIndex],g=Math.max(m.start,h.start),_=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=g,T=_;y<T;y+=3){let A=o.getX(y),w=o.getX(y+1),I=o.getX(y+2);i=ud(this,c,e,n,u,f,p,A,w,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let x=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=x,c=v;m<c;m+=3){let g=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);i=ud(this,r,e,n,u,f,p,g,_,y),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,v=d.length;x<v;x++){let m=d[x],c=r[m.materialIndex],g=Math.max(m.start,h.start),_=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=g,T=_;y<T;y+=3){let A=y,w=y+1,I=y+2;i=ud(this,c,e,n,u,f,p,A,w,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let x=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=x,c=v;m<c;m+=3){let g=m,_=m+1,y=m+2;i=ud(this,r,e,n,u,f,p,g,_,y),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}}};function JL(t,e,a,n,i,s,r,o){let l;if(e.side===wa?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Di,o),l===null)return null;ld.copy(o),ld.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(ld);return u<a.near||u>a.far?null:{distance:u,point:ld.clone(),object:t}}function ud(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,id),t.getVertexPosition(l,sd),t.getVertexPosition(u,rd);let f=JL(t,e,a,n,id,sd,rd,mb);if(f){let p=new D;As.getBarycoord(mb,id,sd,rd,p),i&&(f.uv=As.getInterpolatedAttribute(i,o,l,u,p,new we)),s&&(f.uv1=As.getInterpolatedAttribute(s,o,l,u,p,new we)),r&&(f.normal=As.getInterpolatedAttribute(r,o,l,u,p,new D),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new D,materialIndex:0};As.getNormal(id,sd,rd,d.normal),f.face=d,f.barycoord=p}return f}var ni=class t extends da{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],p=[],d=0,h=0;x("z","y","x",-1,-1,n,a,e,r,s,0),x("z","y","x",1,-1,n,a,-e,r,s,1),x("x","z","y",1,1,e,n,a,i,r,2),x("x","z","y",1,-1,e,n,-a,i,r,3),x("x","y","z",1,-1,e,a,n,i,s,4),x("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(p,2));function x(v,m,c,g,_,y,T,A,w,I,b){let M=y/w,E=T/I,P=y/2,F=T/2,k=A/2,X=w+1,Y=I+1,ee=0,H=0,re=new D;for(let oe=0;oe<Y;oe++){let ve=oe*E-F;for(let Ue=0;Ue<X;Ue++){let He=Ue*M-P;re[v]=He*g,re[m]=ve*_,re[c]=k,u.push(re.x,re.y,re.z),re[v]=0,re[m]=0,re[c]=A>0?1:-1,f.push(re.x,re.y,re.z),p.push(Ue/w),p.push(1-oe/I),ee+=1}}for(let oe=0;oe<I;oe++)for(let ve=0;ve<w;ve++){let Ue=d+ve+X*oe,He=d+ve+X*(oe+1),je=d+(ve+1)+X*(oe+1),it=d+(ve+1)+X*oe;l.push(Ue,He,it),l.push(He,je,it),H+=6}o.addGroup(h,H,b),h+=H,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function br(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone():Array.isArray(i)?e[a][n]=i.slice():e[a][n]=i}}return e}function ya(t){let e={};for(let a=0;a<t.length;a++){let n=br(t[a]);for(let i in n)e[i]=n[i]}return e}function QL(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function ax(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var d1={clone:br,merge:ya},jL=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$L=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jL,this.fragmentShader=$L,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=QL(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}},Lu=class extends fa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new D,gb=new we,xb=new we,va=class extends Lu{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=Sd*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(t0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sd*2*Math.atan(Math.tan(t0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,a){return this.getViewBounds(e,gb,xb),a.subVectors(xb,gb)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(t0*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},Vo=-90,Go=1,Td=class extends fa{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new va(Vo,Go,e,a);i.layers=this.layers,this.add(i);let s=new va(Vo,Go,e,a);s.layers=this.layers,this.add(s);let r=new va(Vo,Go,e,a);r.layers=this.layers,this.add(r);let o=new va(Vo,Go,e,a);o.layers=this.layers,this.add(o);let l=new va(Vo,Go,e,a);l.layers=this.layers,this.add(l);let u=new va(Vo,Go,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yu)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(a,s),e.setRenderTarget(n,1,i),e.render(a,r),e.setRenderTarget(n,2,i),e.render(a,o),e.setRenderTarget(n,3,i),e.render(a,l),e.setRenderTarget(n,4,i),e.render(a,u),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(a,f),e.setRenderTarget(p,d,h),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},wu=class extends Fa{constructor(e=[],a=Sr,n,i,s,r,o,l,u,f){super(e,a,n,i,s,r,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ad=class extends ai{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wu(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ni(5,5,5),s=new On({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wa,blending:Ni});s.uniforms.tEquirect.value=a;let r=new za(i,s),o=a.minFilter;return a.minFilter===Us&&(a.minFilter=Un),new Td(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},Ii=class extends fa{constructor(){super(),this.isGroup=!0,this.type="Group"}},ew={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let v of e.hand.values()){let m=a.getJointPose(v,n),c=this._getHandJoint(u,v);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,x=.005;u.inputState.pinching&&d>h+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ew)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new Ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}},Eu=class t{constructor(e,a=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=a}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Iu=class extends fa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}};var b0=new D,tw=new D,aw=new We,ti=class{constructor(e=new D(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=b0.subVectors(n,a).cross(tw.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){let n=e.delta(b0),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:a.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||aw.getNormalMatrix(e),i=this.coplanarPoint(b0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new vr,nw=new we(.5,.5),cd=new D,Ko=class{constructor(e=new ti,a=new ti,n=new ti,i=new ti,s=new ti,r=new ti){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=Dn,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],f=s[4],p=s[5],d=s[6],h=s[7],x=s[8],v=s[9],m=s[10],c=s[11],g=s[12],_=s[13],y=s[14],T=s[15];if(i[0].setComponents(u-r,h-f,c-x,T-g).normalize(),i[1].setComponents(u+r,h+f,c+x,T+g).normalize(),i[2].setComponents(u+o,h+p,c+v,T+_).normalize(),i[3].setComponents(u-o,h-p,c-v,T-_).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(u-l,h-d,c-m,T-y).normalize();else if(i[4].setComponents(u-l,h-d,c-m,T-y).normalize(),a===Dn)i[5].setComponents(u+l,h+d,c+m,T+y).normalize();else if(a===yu)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),hr.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let a=nw.distanceTo(e.center);return hr.radius=.7071067811865476+a,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(cd.x=i.normal.x>0?e.max.x:e.min.x,cd.y=i.normal.y>0?e.max.y:e.min.y,cd.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cd)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jo=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vb=new Bt,U0=new Mu,fd=new vr,dd=new D,Ru=class extends fa{constructor(e=new da,a=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,a){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fd.copy(n.boundingSphere),fd.applyMatrix4(i),fd.radius+=s,e.ray.intersectsSphere(fd)===!1)return;vb.copy(i).invert(),U0.copy(e.ray).applyMatrix4(vb);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let x=d,v=h;x<v;x++){let m=u.getX(x);dd.fromBufferAttribute(p,m),yb(dd,m,l,i,e,a,this)}}else{let d=Math.max(0,r.start),h=Math.min(p.count,r.start+r.count);for(let x=d,v=h;x<v;x++)dd.fromBufferAttribute(p,x),yb(dd,x,l,i,e,a,this)}}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function yb(t,e,a,n,i,s,r){let o=U0.distanceSqToPoint(t);if(o<a){let l=new D;U0.closestPointToPoint(t,l),l.applyMatrix4(n);let u=i.ray.origin.distanceTo(l);if(u<i.near||u>i.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Du=class extends Fa{constructor(e,a,n,i,s,r,o,l,u){super(e,a,n,i,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Uu=class extends Fa{constructor(e,a,n=Ps,i,s,r,o=xn,l=xn,u,f=Xo,p=1){if(f!==Xo&&f!==al)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:a,depth:p};super(d,i,s,r,o,l,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}},Pu=class extends Fa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ou=class t extends da{constructor(e=1,a=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:a,capSegments:n,radialSegments:i,heightSegments:s},a=Math.max(0,a),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],l=[],u=[],f=a/2,p=Math.PI/2*e,d=a,h=2*p+d,x=n*2+s,v=i+1,m=new D,c=new D;for(let g=0;g<=x;g++){let _=0,y=0,T=0,A=0;if(g<=n){let b=g/n,M=b*Math.PI/2;y=-f-e*Math.cos(M),T=e*Math.sin(M),A=-e*Math.cos(M),_=b*p}else if(g<=n+s){let b=(g-n)/s;y=-f+b*a,T=e,A=0,_=p+b*d}else{let b=(g-n-s)/n,M=b*Math.PI/2;y=f+e*Math.sin(M),T=e*Math.cos(M),A=e*Math.sin(M),_=p+d+b*p}let w=Math.max(0,Math.min(1,_/h)),I=0;g===0?I=.5/i:g===x&&(I=-.5/i);for(let b=0;b<=i;b++){let M=b/i,E=M*Math.PI*2,P=Math.sin(E),F=Math.cos(E);c.x=-T*F,c.y=y,c.z=T*P,o.push(c.x,c.y,c.z),m.set(-T*F,A,T*P),m.normalize(),l.push(m.x,m.y,m.z),u.push(M+I,w)}if(g>0){let b=(g-1)*v;for(let M=0;M<i;M++){let E=b+M,P=b+M+1,F=g*v+M,k=g*v+M+1;r.push(E,P,F),r.push(P,k,F)}}}this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Bi=class t extends da{constructor(e=1,a=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let f=[],p=[],d=[],h=[],x=0,v=[],m=n/2,c=0;g(),r===!1&&(e>0&&_(!0),a>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(h,2));function g(){let y=new D,T=new D,A=0,w=(a-e)/n;for(let I=0;I<=s;I++){let b=[],M=I/s,E=M*(a-e)+e;for(let P=0;P<=i;P++){let F=P/i,k=F*l+o,X=Math.sin(k),Y=Math.cos(k);T.x=E*X,T.y=-M*n+m,T.z=E*Y,p.push(T.x,T.y,T.z),y.set(X,w,Y).normalize(),d.push(y.x,y.y,y.z),h.push(F,1-M),b.push(x++)}v.push(b)}for(let I=0;I<i;I++)for(let b=0;b<s;b++){let M=v[b][I],E=v[b+1][I],P=v[b+1][I+1],F=v[b][I+1];(e>0||b!==0)&&(f.push(M,E,F),A+=3),(a>0||b!==s-1)&&(f.push(E,P,F),A+=3)}u.addGroup(c,A,0),c+=A}function _(y){let T=x,A=new we,w=new D,I=0,b=y===!0?e:a,M=y===!0?1:-1;for(let P=1;P<=i;P++)p.push(0,m*M,0),d.push(0,M,0),h.push(.5,.5),x++;let E=x;for(let P=0;P<=i;P++){let k=P/i*l+o,X=Math.cos(k),Y=Math.sin(k);w.x=b*Y,w.y=m*M,w.z=b*X,p.push(w.x,w.y,w.z),d.push(0,M,0),A.x=X*.5+.5,A.y=Y*.5*M+.5,h.push(A.x,A.y),x++}for(let P=0;P<i;P++){let F=T+P,k=E+P;y===!0?f.push(k,k+1,F):f.push(k+1,k,F),I+=3}u.addGroup(c,I,y===!0?1:2),c+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yr=class t extends Bi{constructor(e=1,a=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,a,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:a,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,a){let n=this.getUtoTmapping(e);return this.getPoint(n,a)}getPoints(e=5){let a=[];for(let n=0;n<=e;n++)a.push(this.getPoint(n/e));return a}getSpacedPoints(e=5){let a=[];for(let n=0;n<=e;n++)a.push(this.getPointAt(n/e));return a}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let a=[],n,i=this.getPoint(0),s=0;a.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),a.push(s),i=n;return this.cacheArcLengths=a,a}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,a=null){let n=this.getLengths(),i=0,s=n.length,r;a?r=a:r=e*n[s-1];let o=0,l=s-1,u;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),u=n[i]-r,u<0)o=i+1;else if(u>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let f=n[i],d=n[i+1]-f,h=(r-f)/d;return(i+h)/(s-1)}getTangent(e,a){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),l=a||(r.isVector2?new we:new D);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,a){let n=this.getUtoTmapping(e);return this.getTangent(n,a)}computeFrenetFrames(e,a=!1){let n=new D,i=[],s=[],r=[],o=new D,l=new Bt;for(let h=0;h<=e;h++){let x=h/e;i[h]=this.getTangentAt(x,new D)}s[0]=new D,r[0]=new D;let u=Number.MAX_VALUE,f=Math.abs(i[0].x),p=Math.abs(i[0].y),d=Math.abs(i[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),d<=u&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos($e(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,x))}r[h].crossVectors(i[h],s[h])}if(a===!0){let h=Math.acos($e(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(i[x],h*x)),r[x].crossVectors(i[x],s[x])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Bu=class extends vn{constructor(e=0,a=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=a,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,a=new we){let n=a,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,h=u-this.aY;l=d*f-h*p+this.aX,u=d*p+h*f+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ld=class extends Bu{constructor(e,a,n,i,s,r){super(e,a,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function nx(){let t=0,e=0,a=0,n=0;function i(s,r,o,l){t=s,e=o,a=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,u){i(r,o,u*(o-s),u*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,u,f,p){let d=(r-s)/u-(o-s)/(u+f)+(o-r)/f,h=(o-r)/f-(l-r)/(f+p)+(l-o)/p;d*=f,h*=f,i(r,o,d,h)},calc:function(s){let r=s*s,o=r*s;return t+e*s+a*r+n*o}}}var hd=new D,C0=new nx,T0=new nx,A0=new nx,Qo=class extends vn{constructor(e=[],a=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=a,this.curveType=n,this.tension=i}getPoint(e,a=new D){let n=a,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,f;this.closed||o>0?u=i[(o-1)%s]:(hd.subVectors(i[0],i[1]).add(i[0]),u=hd);let p=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?f=i[(o+2)%s]:(hd.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=hd),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,x=Math.pow(u.distanceToSquared(p),h),v=Math.pow(p.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(f),h);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),C0.initNonuniformCatmullRom(u.x,p.x,d.x,f.x,x,v,m),T0.initNonuniformCatmullRom(u.y,p.y,d.y,f.y,x,v,m),A0.initNonuniformCatmullRom(u.z,p.z,d.z,f.z,x,v,m)}else this.curveType==="catmullrom"&&(C0.initCatmullRom(u.x,p.x,d.x,f.x,this.tension),T0.initCatmullRom(u.y,p.y,d.y,f.y,this.tension),A0.initCatmullRom(u.z,p.z,d.z,f.z,this.tension));return n.set(C0.calc(l),T0.calc(l),A0.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let a=0,n=this.points.length;a<n;a++){let i=this.points[a];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _b(t,e,a,n,i){let s=(n-e)*.5,r=(i-a)*.5,o=t*t,l=t*o;return(2*a-2*n+s+r)*l+(-3*a+3*n-2*s-r)*o+s*t+a}function iw(t,e){let a=1-t;return a*a*e}function sw(t,e){return 2*(1-t)*t*e}function rw(t,e){return t*t*e}function mu(t,e,a,n){return iw(t,e)+sw(t,a)+rw(t,n)}function ow(t,e){let a=1-t;return a*a*a*e}function lw(t,e){let a=1-t;return 3*a*a*t*e}function uw(t,e){return 3*(1-t)*t*t*e}function cw(t,e){return t*t*t*e}function gu(t,e,a,n,i){return ow(t,e)+lw(t,a)+uw(t,n)+cw(t,i)}var wd=class extends vn{constructor(e=new we,a=new we,n=new we,i=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=a,this.v2=n,this.v3=i}getPoint(e,a=new we){let n=a,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(gu(e,i.x,s.x,r.x,o.x),gu(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ed=class extends vn{constructor(e=new D,a=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=a,this.v2=n,this.v3=i}getPoint(e,a=new D){let n=a,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(gu(e,i.x,s.x,r.x,o.x),gu(e,i.y,s.y,r.y,o.y),gu(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Id=class extends vn{constructor(e=new we,a=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=a}getPoint(e,a=new we){let n=a;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,a){return this.getPoint(e,a)}getTangent(e,a=new we){return a.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,a){return this.getTangent(e,a)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rd=class extends vn{constructor(e=new D,a=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=a}getPoint(e,a=new D){let n=a;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,a){return this.getPoint(e,a)}getTangent(e,a=new D){return a.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,a){return this.getTangent(e,a)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dd=class extends vn{constructor(e=new we,a=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=a,this.v2=n}getPoint(e,a=new we){let n=a,i=this.v0,s=this.v1,r=this.v2;return n.set(mu(e,i.x,s.x,r.x),mu(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nu=class extends vn{constructor(e=new D,a=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=a,this.v2=n}getPoint(e,a=new D){let n=a,i=this.v0,s=this.v1,r=this.v2;return n.set(mu(e,i.x,s.x,r.x),mu(e,i.y,s.y,r.y),mu(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ud=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,a=new we){let n=a,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],u=i[r],f=i[r>i.length-2?i.length-1:r+1],p=i[r>i.length-3?i.length-1:r+2];return n.set(_b(o,l.x,u.x,f.x,p.x),_b(o,l.y,u.y,f.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let a=0,n=this.points.length;a<n;a++){let i=this.points[a];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let a=0,n=e.points.length;a<n;a++){let i=e.points[a];this.points.push(new we().fromArray(i))}return this}},fw=Object.freeze({__proto__:null,ArcCurve:Ld,CatmullRomCurve3:Qo,CubicBezierCurve:wd,CubicBezierCurve3:Ed,EllipseCurve:Bu,LineCurve:Id,LineCurve3:Rd,QuadraticBezierCurve:Dd,QuadraticBezierCurve3:Nu,SplineCurve:Ud});var Fu=class t extends da{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],a=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:a,phiStart:n,phiLength:i},a=Math.floor(a),i=$e(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],u=[],f=1/a,p=new D,d=new we,h=new D,x=new D,v=new D,m=0,c=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,c=e[g+1].y-e[g].y,h.x=c*1,h.y=-m,h.z=c*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[g+1].x-e[g].x,c=e[g+1].y-e[g].y,h.x=c*1,h.y=-m,h.z=c*0,x.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(x)}for(let g=0;g<=a;g++){let _=n+g*f*i,y=Math.sin(_),T=Math.cos(_);for(let A=0;A<=e.length-1;A++){p.x=e[A].x*y,p.y=e[A].y,p.z=e[A].x*T,r.push(p.x,p.y,p.z),d.x=g/a,d.y=A/(e.length-1),o.push(d.x,d.y);let w=l[3*A+0]*y,I=l[3*A+1],b=l[3*A+0]*T;u.push(w,I,b)}}for(let g=0;g<a;g++)for(let _=0;_<e.length-1;_++){let y=_+g*e.length,T=y,A=y+e.length,w=y+e.length+1,I=y+1;s.push(T,A,I),s.push(w,I,A)}this.setIndex(s),this.setAttribute("position",new ht(r,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}};var zu=class t extends da{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,f=l+1,p=e/o,d=a/l,h=[],x=[],v=[],m=[];for(let c=0;c<f;c++){let g=c*d-r;for(let _=0;_<u;_++){let y=_*p-s;x.push(y,-g,0),v.push(0,0,1),m.push(_/o),m.push(1-c/l)}}for(let c=0;c<l;c++)for(let g=0;g<o;g++){let _=g+u*c,y=g+u*(c+1),T=g+1+u*(c+1),A=g+1+u*c;h.push(_,y,A),h.push(y,T,A)}this.setIndex(h),this.setAttribute("position",new ht(x,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var ku=class t extends da{constructor(e=1,a=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},a=Math.max(3,Math.floor(a)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),u=0,f=[],p=new D,d=new D,h=[],x=[],v=[],m=[];for(let c=0;c<=n;c++){let g=[],_=c/n,y=0;c===0&&r===0?y=.5/a:c===n&&l===Math.PI&&(y=-.5/a);for(let T=0;T<=a;T++){let A=T/a;p.x=-e*Math.cos(i+A*s)*Math.sin(r+_*o),p.y=e*Math.cos(r+_*o),p.z=e*Math.sin(i+A*s)*Math.sin(r+_*o),x.push(p.x,p.y,p.z),d.copy(p).normalize(),v.push(d.x,d.y,d.z),m.push(A+y,1-_),g.push(u++)}f.push(g)}for(let c=0;c<n;c++)for(let g=0;g<a;g++){let _=f[c][g+1],y=f[c][g],T=f[c+1][g],A=f[c+1][g+1];(c!==0||r>0)&&h.push(_,y,A),(c!==n-1||l<Math.PI)&&h.push(y,T,A)}this.setIndex(h),this.setAttribute("position",new ht(x,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Is=class t extends da{constructor(e=1,a=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],o=[],l=[],u=[],f=new D,p=new D,d=new D;for(let h=0;h<=n;h++)for(let x=0;x<=i;x++){let v=x/i*s,m=h/n*Math.PI*2;p.x=(e+a*Math.cos(m))*Math.cos(v),p.y=(e+a*Math.cos(m))*Math.sin(v),p.z=a*Math.sin(m),o.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),d.subVectors(p,f).normalize(),l.push(d.x,d.y,d.z),u.push(x/i),u.push(h/n)}for(let h=1;h<=n;h++)for(let x=1;x<=i;x++){let v=(i+1)*h+x-1,m=(i+1)*(h-1)+x-1,c=(i+1)*(h-1)+x,g=(i+1)*h+x;r.push(v,m,g),r.push(m,c,g)}this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Hu=class t extends da{constructor(e=new Nu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),a=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:a,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(a,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new D,l=new D,u=new we,f=new D,p=[],d=[],h=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(h,2));function v(){for(let _=0;_<a;_++)m(_);m(s===!1?a:0),g(),c()}function m(_){f=e.getPointAt(_/a,f);let y=r.normals[_],T=r.binormals[_];for(let A=0;A<=i;A++){let w=A/i*Math.PI*2,I=Math.sin(w),b=-Math.cos(w);l.x=b*y.x+I*T.x,l.y=b*y.y+I*T.y,l.z=b*y.z+I*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,p.push(o.x,o.y,o.z)}}function c(){for(let _=1;_<=a;_++)for(let y=1;y<=i;y++){let T=(i+1)*(_-1)+(y-1),A=(i+1)*_+(y-1),w=(i+1)*_+y,I=(i+1)*(_-1)+y;x.push(T,A,I),x.push(A,w,I)}}function g(){for(let _=0;_<=a;_++)for(let y=0;y<=i;y++)u.x=_/a,u.y=y/i,h.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new fw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Vu=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=j0,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pd=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$b,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Od=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pd(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function dw(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var _r=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bd=class extends _r{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:w0,endingEnd:w0}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case E0:s=e,o=2*a-n;break;case I0:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case E0:r=e,l=2*n-a;break;case I0:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,f=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,x=(n-a)/(i-a),v=x*x,m=v*x,c=-d*m+2*d*v-d*x,g=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,_=(-1-h)*m+(1.5+h)*v+.5*x,y=h*m-h*v;for(let T=0;T!==o;++T)s[T]=c*r[f+T]+g*r[u+T]+_*r[l+T]+y*r[p+T];return s}},Nd=class extends _r{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=(n-a)/(i-a),p=1-f;for(let d=0;d!==o;++d)s[d]=r[u+d]*p+r[l+d]*f;return s}},Fd=class extends _r{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pd(a,this.TimeBufferType),this.values=pd(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:pd(e.times,Array),values:pd(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let a;switch(e){case xu:a=this.InterpolantFactoryMethodDiscrete;break;case _d:a=this.InterpolantFactoryMethodLinear;break;case md:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xu;case this.InterpolantFactoryMethodLinear:return _d;case this.InterpolantFactoryMethodSmooth:return md}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&dw(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===md,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(i)l=!0;else{let p=o*n,d=p-n,h=p+n;for(let x=0;x!==n;++x){let v=a[p+x];if(v!==a[d+x]||v!==a[h+x]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,d=r*n;for(let h=0;h!==n;++h)a[d+h]=a[p+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,i}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=_d;var Rs=class extends an{constructor(e,a,n){super(e,a,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=xu;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var zd=class extends an{constructor(e,a,n,i){super(e,a,n,i)}};zd.prototype.ValueTypeName="color";var kd=class extends an{constructor(e,a,n,i){super(e,a,n,i)}};kd.prototype.ValueTypeName="number";var Hd=class extends _r{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let f=u+o;u!==f;u+=4)Pi.slerpFlat(s,0,r,u-o,r,u,l);return s}},Gu=class extends an{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new Hd(this.times,this.values,this.getValueSize(),e)}};Gu.prototype.ValueTypeName="quaternion";Gu.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends an{constructor(e,a,n){super(e,a,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=xu;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Vd=class extends an{constructor(e,a,n,i){super(e,a,n,i)}};Vd.prototype.ValueTypeName="vector";var Gd=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,o),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=u.length;p<d;p+=2){let h=u[p],x=u[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},h1=new Gd,qd=class{constructor(e){this.manager=e!==void 0?e:h1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qd.DEFAULT_MATERIAL_NAME="__DEFAULT";var qu=class extends fa{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}},Xu=class extends qu{constructor(e,a,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(a)}copy(e,a){return super.copy(e,a),this.groundColor.copy(e.groundColor),this}},L0=new Bt,Sb=new D,Mb=new D,P0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera,n=this.matrix;Sb.setFromMatrixPosition(e.matrixWorld),a.position.copy(Sb),Mb.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(Mb),a.updateMatrixWorld(),L0.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(L0,a.coordinateSystem,a.reversedDepth),a.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(L0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wu=class extends Lu{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},O0=class extends P0{constructor(){super(new Wu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jo=class extends qu{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fa.DEFAULT_UP),this.updateMatrix(),this.target=new fa,this.shadow=new O0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xd=class extends va{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ix="\\[\\]\\.:\\/",hw=new RegExp("["+ix+"]","g"),sx="[^"+ix+"]",pw="[^"+ix.replace("\\.","")+"]",mw=/((?:WC+[\/:])*)/.source.replace("WC",sx),gw=/(WCOD+)?/.source.replace("WCOD",pw),xw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sx),vw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sx),yw=new RegExp("^"+mw+gw+xw+vw+"$"),_w=["material","materials","bones","map"],B0=class{constructor(e,a,n){let i=n||Et.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Et=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hw,"")}static parseTrackName(e){let a=yw.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);_w.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=B0;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bD=new Float32Array(1);function rx(t,e,a,n){let i=Sw(n);switch(a){case Z0:return t*e;case J0:return t*e/i.components*i.byteLength;case rh:return t*e/i.components*i.byteLength;case Q0:return t*e*2/i.components*i.byteLength;case oh:return t*e*2/i.components*i.byteLength;case K0:return t*e*3/i.components*i.byteLength;case yn:return t*e*4/i.components*i.byteLength;case lh:return t*e*4/i.components*i.byteLength;case Ku:case Ju:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Qu:case ju:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ch:case dh:return Math.max(t,16)*Math.max(e,8)/4;case uh:case fh:return Math.max(t,8)*Math.max(e,8)/2;case hh:case ph:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case mh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case vh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case yh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case _h:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ih:case Rh:case Dh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Uh:case Ph:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Oh:case Bh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function Sw(t){switch(t){case Bn:case q0:return{byteLength:1,components:1};case $o:case X0:case el:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case Ps:case nh:case ri:return{byteLength:4,components:1};case W0:case Y0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function N1(){let t=null,e=!1,a=null,n=null;function i(s,r){a(s,r),n=t.requestAnimationFrame(i)}return{start:function(){e!==!0&&a!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function bw(t){let e=new WeakMap;function a(o,l){let u=o.array,f=o.usage,p=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,f),o.onUploadCallback();let h;if(u instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=t.SHORT;else if(u instanceof Uint32Array)h=t.UNSIGNED_INT;else if(u instanceof Int32Array)h=t.INT;else if(u instanceof Int8Array)h=t.BYTE;else if(u instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,u){let f=l.array,p=l.updateRanges;if(t.bindBuffer(u,o),p.length===0)t.bufferSubData(u,0,f);else{p.sort((h,x)=>h.start-x.start);let d=0;for(let h=1;h<p.length;h++){let x=p[d],v=p[h];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,p[d]=v)}p.length=d+1;for(let h=0,x=p.length;h<x;h++){let v=p[h];t.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var Cw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tw=`#ifdef USE_ALPHAHASH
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
#endif`,Aw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ww=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ew=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iw=`#ifdef USE_AOMAP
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
#endif`,Rw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dw=`#ifdef USE_BATCHING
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
#endif`,Uw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ow=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nw=`#ifdef USE_IRIDESCENCE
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
#endif`,Fw=`#ifdef USE_BUMPMAP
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
#endif`,zw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ww=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yw=`#define PI 3.141592653589793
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
} // validated`,Zw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kw=`vec3 transformedNormal = objectNormal;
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
#endif`,Jw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$w=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eE="gl_FragColor = linearToOutputTexel( gl_FragColor );",tE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aE=`#ifdef USE_ENVMAP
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
#endif`,nE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iE=`#ifdef USE_ENVMAP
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
#endif`,sE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rE=`#ifdef USE_ENVMAP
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
#endif`,oE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fE=`#ifdef USE_GRADIENTMAP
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
}`,dE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mE=`uniform bool receiveShadow;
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
#endif`,gE=`#ifdef USE_ENVMAP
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
#endif`,xE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_E=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SE=`PhysicalMaterial material;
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
#endif`,ME=`struct PhysicalMaterial {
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
}`,bE=`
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
#endif`,CE=`#if defined( RE_IndirectDiffuse )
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
#endif`,TE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,IE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,UE=`#if defined( USE_POINTS_UV )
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
#endif`,PE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,FE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zE=`#ifdef USE_MORPHTARGETS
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
#endif`,kE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,VE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,GE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,WE=`#ifdef USE_NORMALMAP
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
#endif`,YE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$E=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eI=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tI=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aI=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nI=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iI=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sI=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rI=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oI=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lI=`float getShadowMask() {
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
}`,uI=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cI=`#ifdef USE_SKINNING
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
#endif`,fI=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dI=`#ifdef USE_SKINNING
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
#endif`,hI=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pI=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mI=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gI=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xI=`#ifdef USE_TRANSMISSION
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
#endif`,vI=`#ifdef USE_TRANSMISSION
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
#endif`,yI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_I=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MI=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bI=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CI=`uniform sampler2D t2D;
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
}`,TI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AI=`#ifdef ENVMAP_TYPE_CUBE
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
}`,LI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EI=`#include <common>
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
}`,II=`#if DEPTH_PACKING == 3200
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
}`,RI=`#define DISTANCE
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
}`,DI=`#define DISTANCE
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
}`,UI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OI=`uniform float scale;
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
}`,BI=`uniform vec3 diffuse;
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
}`,NI=`#include <common>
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
}`,FI=`uniform vec3 diffuse;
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
}`,zI=`#define LAMBERT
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
}`,kI=`#define LAMBERT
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
}`,HI=`#define MATCAP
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
}`,VI=`#define MATCAP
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
}`,GI=`#define NORMAL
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
}`,qI=`#define NORMAL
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
}`,XI=`#define PHONG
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
}`,WI=`#define PHONG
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
}`,YI=`#define STANDARD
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
}`,ZI=`#define STANDARD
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
}`,KI=`#define TOON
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
}`,JI=`#define TOON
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
}`,QI=`uniform float size;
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
}`,jI=`uniform vec3 diffuse;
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
}`,$I=`#include <common>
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
}`,eR=`uniform vec3 color;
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
}`,tR=`uniform float rotation;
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
}`,aR=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Cw,alphahash_pars_fragment:Tw,alphamap_fragment:Aw,alphamap_pars_fragment:Lw,alphatest_fragment:ww,alphatest_pars_fragment:Ew,aomap_fragment:Iw,aomap_pars_fragment:Rw,batching_pars_vertex:Dw,batching_vertex:Uw,begin_vertex:Pw,beginnormal_vertex:Ow,bsdfs:Bw,iridescence_fragment:Nw,bumpmap_pars_fragment:Fw,clipping_planes_fragment:zw,clipping_planes_pars_fragment:kw,clipping_planes_pars_vertex:Hw,clipping_planes_vertex:Vw,color_fragment:Gw,color_pars_fragment:qw,color_pars_vertex:Xw,color_vertex:Ww,common:Yw,cube_uv_reflection_fragment:Zw,defaultnormal_vertex:Kw,displacementmap_pars_vertex:Jw,displacementmap_vertex:Qw,emissivemap_fragment:jw,emissivemap_pars_fragment:$w,colorspace_fragment:eE,colorspace_pars_fragment:tE,envmap_fragment:aE,envmap_common_pars_fragment:nE,envmap_pars_fragment:iE,envmap_pars_vertex:sE,envmap_physical_pars_fragment:gE,envmap_vertex:rE,fog_vertex:oE,fog_pars_vertex:lE,fog_fragment:uE,fog_pars_fragment:cE,gradientmap_pars_fragment:fE,lightmap_pars_fragment:dE,lights_lambert_fragment:hE,lights_lambert_pars_fragment:pE,lights_pars_begin:mE,lights_toon_fragment:xE,lights_toon_pars_fragment:vE,lights_phong_fragment:yE,lights_phong_pars_fragment:_E,lights_physical_fragment:SE,lights_physical_pars_fragment:ME,lights_fragment_begin:bE,lights_fragment_maps:CE,lights_fragment_end:TE,logdepthbuf_fragment:AE,logdepthbuf_pars_fragment:LE,logdepthbuf_pars_vertex:wE,logdepthbuf_vertex:EE,map_fragment:IE,map_pars_fragment:RE,map_particle_fragment:DE,map_particle_pars_fragment:UE,metalnessmap_fragment:PE,metalnessmap_pars_fragment:OE,morphinstance_vertex:BE,morphcolor_vertex:NE,morphnormal_vertex:FE,morphtarget_pars_vertex:zE,morphtarget_vertex:kE,normal_fragment_begin:HE,normal_fragment_maps:VE,normal_pars_fragment:GE,normal_pars_vertex:qE,normal_vertex:XE,normalmap_pars_fragment:WE,clearcoat_normal_fragment_begin:YE,clearcoat_normal_fragment_maps:ZE,clearcoat_pars_fragment:KE,iridescence_pars_fragment:JE,opaque_fragment:QE,packing:jE,premultiplied_alpha_fragment:$E,project_vertex:eI,dithering_fragment:tI,dithering_pars_fragment:aI,roughnessmap_fragment:nI,roughnessmap_pars_fragment:iI,shadowmap_pars_fragment:sI,shadowmap_pars_vertex:rI,shadowmap_vertex:oI,shadowmask_pars_fragment:lI,skinbase_vertex:uI,skinning_pars_vertex:cI,skinning_vertex:fI,skinnormal_vertex:dI,specularmap_fragment:hI,specularmap_pars_fragment:pI,tonemapping_fragment:mI,tonemapping_pars_fragment:gI,transmission_fragment:xI,transmission_pars_fragment:vI,uv_pars_fragment:yI,uv_pars_vertex:_I,uv_vertex:SI,worldpos_vertex:MI,background_vert:bI,background_frag:CI,backgroundCube_vert:TI,backgroundCube_frag:AI,cube_vert:LI,cube_frag:wI,depth_vert:EI,depth_frag:II,distanceRGBA_vert:RI,distanceRGBA_frag:DI,equirect_vert:UI,equirect_frag:PI,linedashed_vert:OI,linedashed_frag:BI,meshbasic_vert:NI,meshbasic_frag:FI,meshlambert_vert:zI,meshlambert_frag:kI,meshmatcap_vert:HI,meshmatcap_frag:VI,meshnormal_vert:GI,meshnormal_frag:qI,meshphong_vert:XI,meshphong_frag:WI,meshphysical_vert:YI,meshphysical_frag:ZI,meshtoon_vert:KI,meshtoon_frag:JI,points_vert:QI,points_frag:jI,shadow_vert:$I,shadow_frag:eR,sprite_vert:tR,sprite_frag:aR},ce={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},oi={basic:{uniforms:ya([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ya([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ya([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ya([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ya([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ya([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ya([ce.points,ce.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ya([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ya([ce.common,ce.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ya([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ya([ce.sprite,ce.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:ya([ce.common,ce.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:ya([ce.lights,ce.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};oi.physical={uniforms:ya([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Nh={r:0,b:0,g:0},Cr=new Pn,nR=new Bt;function iR(t,e,a,n,i,s,r){let o=new Qe(0),l=s===!0?0:1,u,f,p=null,d=0,h=null;function x(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?a:e).get(y)),y}function v(_){let y=!1,T=x(_);T===null?c(o,l):T&&T.isColor&&(c(T,1),y=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(_,y){let T=x(y);T&&(T.isCubeTexture||T.mapping===Yu)?(f===void 0&&(f=new za(new ni(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:br(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:wa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Cr.copy(y.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(nR.makeRotationFromEuler(Cr)),f.material.toneMapped=st.getTransfer(T.colorSpace)!==xt,(p!==T||d!==T.version||h!==t.toneMapping)&&(f.material.needsUpdate=!0,p=T,d=T.version,h=t.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(u===void 0&&(u=new za(new zu(2,2),new On({name:"BackgroundMaterial",uniforms:br(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=T,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=st.getTransfer(T.colorSpace)!==xt,T.matrixAutoUpdate===!0&&T.updateMatrix(),u.material.uniforms.uvTransform.value.copy(T.matrix),(p!==T||d!==T.version||h!==t.toneMapping)&&(u.material.needsUpdate=!0,p=T,d=T.version,h=t.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function c(_,y){_.getRGB(Nh,ax(t)),n.buffers.color.setClear(Nh.r,Nh.g,Nh.b,y,r)}function g(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,c(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,c(o,l)},render:v,addToRenderList:m,dispose:g}}function sR(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function o(M,E,P,F,k){let X=!1,Y=p(F,P,E);s!==Y&&(s=Y,u(s.object)),X=h(M,F,P,k),X&&x(M,F,P,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,y(M,E,P,F),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function u(M){return t.bindVertexArray(M)}function f(M){return t.deleteVertexArray(M)}function p(M,E,P){let F=P.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let X=k[E.id];X===void 0&&(X={},k[E.id]=X);let Y=X[F];return Y===void 0&&(Y=d(l()),X[F]=Y),Y}function d(M){let E=[],P=[],F=[];for(let k=0;k<a;k++)E[k]=0,P[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:F,object:M,attributes:{},index:null}}function h(M,E,P,F){let k=s.attributes,X=E.attributes,Y=0,ee=P.getAttributes();for(let H in ee)if(ee[H].location>=0){let oe=k[H],ve=X[H];if(ve===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor)),oe===void 0||oe.attribute!==ve||ve&&oe.data!==ve.data)return!0;Y++}return s.attributesNum!==Y||s.index!==F}function x(M,E,P,F){let k={},X=E.attributes,Y=0,ee=P.getAttributes();for(let H in ee)if(ee[H].location>=0){let oe=X[H];oe===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));let ve={};ve.attribute=oe,oe&&oe.data&&(ve.data=oe.data),k[H]=ve,Y++}s.attributes=k,s.attributesNum=Y,s.index=F}function v(){let M=s.newAttributes;for(let E=0,P=M.length;E<P;E++)M[E]=0}function m(M){c(M,0)}function c(M,E){let P=s.newAttributes,F=s.enabledAttributes,k=s.attributeDivisors;P[M]=1,F[M]===0&&(t.enableVertexAttribArray(M),F[M]=1),k[M]!==E&&(t.vertexAttribDivisor(M,E),k[M]=E)}function g(){let M=s.newAttributes,E=s.enabledAttributes;for(let P=0,F=E.length;P<F;P++)E[P]!==M[P]&&(t.disableVertexAttribArray(P),E[P]=0)}function _(M,E,P,F,k,X,Y){Y===!0?t.vertexAttribIPointer(M,E,P,k,X):t.vertexAttribPointer(M,E,P,F,k,X)}function y(M,E,P,F){v();let k=F.attributes,X=P.getAttributes(),Y=E.defaultAttributeValues;for(let ee in X){let H=X[ee];if(H.location>=0){let re=k[ee];if(re===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){let oe=re.normalized,ve=re.itemSize,Ue=e.get(re);if(Ue===void 0)continue;let He=Ue.buffer,je=Ue.type,it=Ue.bytesPerElement,K=je===t.INT||je===t.UNSIGNED_INT||re.gpuType===nh;if(re.isInterleavedBufferAttribute){let Z=re.data,$=Z.stride,_e=re.offset;if(Z.isInstancedInterleavedBuffer){for(let ue=0;ue<H.locationSize;ue++)c(H.location+ue,Z.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ue=0;ue<H.locationSize;ue++)m(H.location+ue);t.bindBuffer(t.ARRAY_BUFFER,He);for(let ue=0;ue<H.locationSize;ue++)_(H.location+ue,ve/H.locationSize,je,oe,$*it,(_e+ve/H.locationSize*ue)*it,K)}else{if(re.isInstancedBufferAttribute){for(let Z=0;Z<H.locationSize;Z++)c(H.location+Z,re.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Z=0;Z<H.locationSize;Z++)m(H.location+Z);t.bindBuffer(t.ARRAY_BUFFER,He);for(let Z=0;Z<H.locationSize;Z++)_(H.location+Z,ve/H.locationSize,je,oe,ve*it,ve/H.locationSize*Z*it,K)}}else if(Y!==void 0){let oe=Y[ee];if(oe!==void 0)switch(oe.length){case 2:t.vertexAttrib2fv(H.location,oe);break;case 3:t.vertexAttrib3fv(H.location,oe);break;case 4:t.vertexAttrib4fv(H.location,oe);break;default:t.vertexAttrib1fv(H.location,oe)}}}}g()}function T(){I();for(let M in n){let E=n[M];for(let P in E){let F=E[P];for(let k in F)f(F[k].object),delete F[k];delete E[P]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let E=n[M.id];for(let P in E){let F=E[P];for(let k in F)f(F[k].object),delete F[k];delete E[P]}delete n[M.id]}function w(M){for(let E in n){let P=n[E];if(P[M.id]===void 0)continue;let F=P[M.id];for(let k in F)f(F[k].object),delete F[k];delete P[M.id]}}function I(){b(),r=!0,s!==i&&(s=i,u(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:g}}function rR(t,e,a){let n;function i(u){n=u}function s(u,f){t.drawArrays(n,u,f),a.update(f,n,1)}function r(u,f,p){p!==0&&(t.drawArraysInstanced(n,u,f,p),a.update(f,n,p))}function o(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,p);let h=0;for(let x=0;x<p;x++)h+=f[x];a.update(h,n,1)}function l(u,f,p,d){if(p===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let x=0;x<u.length;x++)r(u[x],f[x],d[x]);else{h.multiDrawArraysInstancedWEBGL(n,u,0,f,0,d,0,p);let x=0;for(let v=0;v<p;v++)x+=f[v]*d[v];a.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function oR(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){return!(w!==yn&&n.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let I=w===el&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Bn&&n.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ri&&!I)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",f=l(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=a.logarithmicDepthBuffer===!0,d=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:T,maxSamples:A}}function lR(t){let e=this,a=null,n=0,i=!1,s=!1,r=new ti,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||n!==0||i;return i=d,n=p.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){a=f(p,d,0)},this.setState=function(p,d,h){let x=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,c=t.get(p);if(!i||x===null||x.length===0||s&&!m)s?f(null):u();else{let g=s?0:n,_=g*4,y=c.clippingState||null;l.value=y,y=f(x,d,_,h);for(let T=0;T!==_;++T)y[T]=a[T];c.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,d,h,x){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let c=h+v*4,g=d.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<c)&&(m=new Float32Array(c));for(let _=0,y=h;_!==v;++_,y+=4)r.copy(p[_]).applyMatrix4(g,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function uR(t){let e=new WeakMap;function a(r,o){return o===eh?r.mapping=Sr:o===th&&(r.mapping=Mr),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===eh||o===th)if(e.has(r)){let l=e.get(r).texture;return a(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let u=new Ad(l.height);return u.fromEquirectangularTexture(t,r),e.set(r,u),r.addEventListener("dispose",i),a(u.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var il=4,p1=[.125,.215,.35,.446,.526,.582],Lr=20,ox=new Wu,m1=new Qe,lx=null,ux=0,cx=0,fx=!1,Ar=(1+Math.sqrt(5))/2,nl=1/Ar,g1=[new D(-Ar,nl,0),new D(Ar,nl,0),new D(-nl,0,Ar),new D(nl,0,Ar),new D(0,Ar,-nl),new D(0,Ar,nl),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],cR=new D,kh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=cR}=s;lx=this._renderer.getRenderTarget(),ux=this._renderer.getActiveCubeFace(),cx=this._renderer.getActiveMipmapLevel(),fx=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),a>0&&this._blur(l,0,0,a),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lx,ux,cx),this._renderer.xr.enabled=fx,e.scissorTest=!1,Fh(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===Sr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lx=this._renderer.getRenderTarget(),ux=this._renderer.getActiveCubeFace(),cx=this._renderer.getActiveMipmapLevel(),fx=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=a||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:el,format:yn,colorSpace:xr,depthBuffer:!1},i=x1(e,a,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=x1(e,a,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fR(s)),this._blurMaterial=dR(s,e,a)}return i}_compileMaterial(e){let a=new za(this._lodPlanes[0],e);this._renderer.compile(a,ox)}_sceneToCubeUV(e,a,n,i,s){let l=new va(90,1,a,n),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,h=p.toneMapping;p.getClearColor(m1),p.toneMapping=Fi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(i),p.clearDepth(),p.setRenderTarget(null));let v=new Cu({name:"PMREM.Background",side:wa,depthWrite:!1,depthTest:!1}),m=new za(new ni,v),c=!1,g=e.background;g?g.isColor&&(v.color.copy(g),e.background=null,c=!0):(v.color.copy(m1),c=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,u[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[_],s.y,s.z)):y===1?(l.up.set(0,0,u[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[_],s.z)):(l.up.set(0,u[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[_]));let T=this._cubeSize;Fh(i,y*T,_>2?T:0,T,T),p.setRenderTarget(i),c&&p.render(m,l),p.render(e,l)}m.geometry.dispose(),m.material.dispose(),p.toneMapping=h,p.autoClear=d,e.background=g}_textureToCubeUV(e,a){let n=this._renderer,i=e.mapping===Sr||e.mapping===Mr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=y1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=v1());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new za(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Fh(a,0,0,3*l,2*l),n.setRenderTarget(a),n.render(r,ox)}_applyPMREM(e){let a=this._renderer,n=a.autoClear;a.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=g1[(i-s-1)%g1.length];this._blur(e,s-1,s,r,o)}a.autoClear=n}_blur(e,a,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,a,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,a,n,i,s,r,o){let l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,p=new za(this._lodPlanes[i],u),d=u.uniforms,h=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Lr-1),v=s/x,m=isFinite(s)?1+Math.floor(f*v):Lr;m>Lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Lr}`);let c=[],g=0;for(let w=0;w<Lr;++w){let I=w/v,b=Math.exp(-I*I/2);c.push(b),w===0?g+=b:w<m&&(g+=2*b)}for(let w=0;w<c.length;w++)c[w]=c[w]/g;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=c,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-n;let y=this._sizeLods[i],T=3*y*(i>_-il?i-_+il:0),A=4*(this._cubeSize-y);Fh(a,T,A,3*y,2*y),l.setRenderTarget(a),l.render(p,ox)}};function fR(t){let e=[],a=[],n=[],i=t,s=t-il+1+p1.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);a.push(o);let l=1/o;r>t-il?l=p1[r-t+il-1]:r===0&&(l=0),n.push(l);let u=1/(o-2),f=-u,p=1+u,d=[f,f,p,f,p,p,f,f,p,p,f,p],h=6,x=6,v=3,m=2,c=1,g=new Float32Array(v*x*h),_=new Float32Array(m*x*h),y=new Float32Array(c*x*h);for(let A=0;A<h;A++){let w=A%3*2/3-1,I=A>2?0:-1,b=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];g.set(b,v*x*A),_.set(d,m*x*A);let M=[A,A,A,A,A,A];y.set(M,c*x*A)}let T=new da;T.setAttribute("position",new tn(g,v)),T.setAttribute("uv",new tn(_,m)),T.setAttribute("faceIndex",new tn(y,c)),e.push(T),i>il&&i--}return{lodPlanes:e,sizeLods:a,sigmas:n}}function x1(t,e,a){let n=new ai(t,e,a);return n.texture.mapping=Yu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fh(t,e,a,n,i){t.viewport.set(e,a,n,i),t.scissor.set(e,a,n,i)}function dR(t,e,a){let n=new Float32Array(Lr),i=new D(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sx(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function v1(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sx(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function y1(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sx(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Sx(){return`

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
	`}function hR(t){let e=new WeakMap,a=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===eh||l===th,f=l===Sr||l===Mr;if(u||f){let p=e.get(o),d=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return a===null&&(a=new kh(t)),p=u?a.fromEquirectangular(o,p):a.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let h=o.image;return u&&h&&h.height>0||f&&h&&i(h)?(a===null&&(a=new kh(t)),p=u?a.fromEquirectangular(o):a.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",s),p.texture):null}}}return o}function i(o){let l=0,u=6;for(let f=0;f<u;f++)o[f]!==void 0&&l++;return l===u}function s(o){let l=o.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:n,dispose:r}}function pR(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&Wo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mR(t,e,a,n){let i={},s=new WeakMap;function r(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",r),delete i[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,a.memory.geometries--}function o(p,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,a.memory.geometries++),d}function l(p){let d=p.attributes;for(let h in d)e.update(d[h],t.ARRAY_BUFFER)}function u(p){let d=[],h=p.index,x=p.attributes.position,v=0;if(h!==null){let g=h.array;v=h.version;for(let _=0,y=g.length;_<y;_+=3){let T=g[_+0],A=g[_+1],w=g[_+2];d.push(T,A,A,w,w,T)}}else if(x!==void 0){let g=x.array;v=x.version;for(let _=0,y=g.length/3-1;_<y;_+=3){let T=_+0,A=_+1,w=_+2;d.push(T,A,A,w,w,T)}}else return;let m=new(tx(d)?Au:Tu)(d,1);m.version=v;let c=s.get(p);c&&e.remove(c),s.set(p,m)}function f(p){let d=s.get(p);if(d){let h=p.index;h!==null&&d.version<h.version&&u(p)}else u(p);return s.get(p)}return{get:o,update:l,getWireframeAttribute:f}}function gR(t,e,a){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,h){t.drawElements(n,h,s,d*r),a.update(h,n,1)}function u(d,h,x){x!==0&&(t.drawElementsInstanced(n,h,s,d*r,x),a.update(h,n,x))}function f(d,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,x);let m=0;for(let c=0;c<x;c++)m+=h[c];a.update(m,n,1)}function p(d,h,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<d.length;c++)u(d[c]/r,h[c],v[c]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,v,0,x);let c=0;for(let g=0;g<x;g++)c+=h[g]*v[g];a.update(c,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function xR(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function vR(t,e,a){let n=new WeakMap,i=new Nt;function s(r,o,l){let u=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==p){let b=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],_=0;h===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*T*4*p),w=new Su(A,y,T,p);w.type=ri,w.needsUpdate=!0;let I=_*4;for(let M=0;M<p;M++){let E=m[M],P=c[M],F=g[M],k=y*T*4*M;for(let X=0;X<E.count;X++){let Y=X*I;h===!0&&(i.fromBufferAttribute(E,X),A[k+Y+0]=i.x,A[k+Y+1]=i.y,A[k+Y+2]=i.z,A[k+Y+3]=0),x===!0&&(i.fromBufferAttribute(P,X),A[k+Y+4]=i.x,A[k+Y+5]=i.y,A[k+Y+6]=i.z,A[k+Y+7]=0),v===!0&&(i.fromBufferAttribute(F,X),A[k+Y+8]=i.x,A[k+Y+9]=i.y,A[k+Y+10]=i.z,A[k+Y+11]=F.itemSize===4?i.w:1)}}d={count:p,texture:w,size:new we(y,T)},n.set(o,d),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let h=0;for(let v=0;v<u.length;v++)h+=u[v];let x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function yR(t,e,a,n){let i=new WeakMap;function s(l){let u=n.render.frame,f=l.geometry,p=e.get(l,f);if(i.get(p)!==u&&(e.update(p),i.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==u&&(a.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&a.update(l.instanceColor,t.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==u&&(d.update(),i.set(d,u))}return p}function r(){i=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),a.remove(u.instanceMatrix),u.instanceColor!==null&&a.remove(u.instanceColor)}return{update:s,dispose:r}}var F1=new Fa,_1=new Uu(1,1),z1=new Su,k1=new Cd,H1=new wu,S1=[],M1=[],b1=new Float32Array(16),C1=new Float32Array(9),T1=new Float32Array(4);function rl(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=S1[i];if(s===void 0&&(s=new Float32Array(i),S1[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function Jt(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function Qt(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function Vh(t,e){let a=M1[e];a===void 0&&(a=new Int32Array(e),M1[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function _R(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function SR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Jt(a,e))return;t.uniform2fv(this.addr,e),Qt(a,e)}}function MR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(Jt(a,e))return;t.uniform3fv(this.addr,e),Qt(a,e)}}function bR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Jt(a,e))return;t.uniform4fv(this.addr,e),Qt(a,e)}}function CR(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Jt(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qt(a,e)}else{if(Jt(a,n))return;T1.set(n),t.uniformMatrix2fv(this.addr,!1,T1),Qt(a,n)}}function TR(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Jt(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qt(a,e)}else{if(Jt(a,n))return;C1.set(n),t.uniformMatrix3fv(this.addr,!1,C1),Qt(a,n)}}function AR(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Jt(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qt(a,e)}else{if(Jt(a,n))return;b1.set(n),t.uniformMatrix4fv(this.addr,!1,b1),Qt(a,n)}}function LR(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function wR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Jt(a,e))return;t.uniform2iv(this.addr,e),Qt(a,e)}}function ER(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(Jt(a,e))return;t.uniform3iv(this.addr,e),Qt(a,e)}}function IR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Jt(a,e))return;t.uniform4iv(this.addr,e),Qt(a,e)}}function RR(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function DR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Jt(a,e))return;t.uniform2uiv(this.addr,e),Qt(a,e)}}function UR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(Jt(a,e))return;t.uniform3uiv(this.addr,e),Qt(a,e)}}function PR(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Jt(a,e))return;t.uniform4uiv(this.addr,e),Qt(a,e)}}function OR(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?(_1.compareFunction=$0,s=_1):s=F1,a.setTexture2D(e||s,i)}function BR(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||k1,i)}function NR(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTextureCube(e||H1,i)}function FR(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||z1,i)}function zR(t){switch(t){case 5126:return _R;case 35664:return SR;case 35665:return MR;case 35666:return bR;case 35674:return CR;case 35675:return TR;case 35676:return AR;case 5124:case 35670:return LR;case 35667:case 35671:return wR;case 35668:case 35672:return ER;case 35669:case 35673:return IR;case 5125:return RR;case 36294:return DR;case 36295:return UR;case 36296:return PR;case 35678:case 36198:case 36298:case 36306:case 35682:return OR;case 35679:case 36299:case 36307:return BR;case 35680:case 36300:case 36308:case 36293:return NR;case 36289:case 36303:case 36311:case 36292:return FR}}function kR(t,e){t.uniform1fv(this.addr,e)}function HR(t,e){let a=rl(e,this.size,2);t.uniform2fv(this.addr,a)}function VR(t,e){let a=rl(e,this.size,3);t.uniform3fv(this.addr,a)}function GR(t,e){let a=rl(e,this.size,4);t.uniform4fv(this.addr,a)}function qR(t,e){let a=rl(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function XR(t,e){let a=rl(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function WR(t,e){let a=rl(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function YR(t,e){t.uniform1iv(this.addr,e)}function ZR(t,e){t.uniform2iv(this.addr,e)}function KR(t,e){t.uniform3iv(this.addr,e)}function JR(t,e){t.uniform4iv(this.addr,e)}function QR(t,e){t.uniform1uiv(this.addr,e)}function jR(t,e){t.uniform2uiv(this.addr,e)}function $R(t,e){t.uniform3uiv(this.addr,e)}function e2(t,e){t.uniform4uiv(this.addr,e)}function t2(t,e,a){let n=this.cache,i=e.length,s=Vh(a,i);Jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTexture2D(e[r]||F1,s[r])}function a2(t,e,a){let n=this.cache,i=e.length,s=Vh(a,i);Jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||k1,s[r])}function n2(t,e,a){let n=this.cache,i=e.length,s=Vh(a,i);Jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTextureCube(e[r]||H1,s[r])}function i2(t,e,a){let n=this.cache,i=e.length,s=Vh(a,i);Jt(n,s)||(t.uniform1iv(this.addr,s),Qt(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||z1,s[r])}function s2(t){switch(t){case 5126:return kR;case 35664:return HR;case 35665:return VR;case 35666:return GR;case 35674:return qR;case 35675:return XR;case 35676:return WR;case 5124:case 35670:return YR;case 35667:case 35671:return ZR;case 35668:case 35672:return KR;case 35669:case 35673:return JR;case 5125:return QR;case 36294:return jR;case 36295:return $R;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}var hx=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=zR(a.type)}},px=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=s2(a.type)}},mx=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},dx=/(\w+)(\])?(\[|\.)?/g;function A1(t,e){t.seq.push(e),t.map[e.id]=e}function r2(t,e,a){let n=t.name,i=n.length;for(dx.lastIndex=0;;){let s=dx.exec(n),r=dx.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){A1(a,u===void 0?new hx(o,t,e):new px(o,t,e));break}else{let p=a.map[o];p===void 0&&(p=new mx(o),A1(a,p)),a=p}}}var sl=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(a,i),r=e.getUniformLocation(a,s.name);r2(s,r,this)}}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};function L1(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var o2=37297,l2=0;function u2(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var w1=new We;function c2(t){st._getMatrix(w1,st.workingColorSpace,t);let e=`mat3( ${w1.elements.map(a=>a.toFixed(4))} )`;switch(st.getTransfer(t)){case vu:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function E1(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+u2(t.getShaderSource(e),o)}else return s}function f2(t,e){let a=c2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function d2(t,e){let a;switch(e){case Xb:a="Linear";break;case Wb:a="Reinhard";break;case Yb:a="Cineon";break;case Zb:a="ACESFilmic";break;case Jb:a="AgX";break;case Qb:a="Neutral";break;case Kb:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var zh=new D;function h2(){st.getLuminanceCoefficients(zh);let t=zh.x.toFixed(4),e=zh.y.toFixed(4),a=zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ec).join(`
`)}function m2(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function g2(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function ec(t){return t!==""}function I1(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function R1(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x2=/^[ \t]*#include +<([\w\d./]+)>/gm;function gx(t){return t.replace(x2,y2)}var v2=new Map;function y2(t,e){let a=Ze[e];if(a===void 0){let n=v2.get(e);if(n!==void 0)a=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gx(a)}var _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D1(t){return t.replace(_2,S2)}function S2(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function U1(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function M2(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===F0?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Wd?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function b2(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Sr:case Mr:e="ENVMAP_TYPE_CUBE";break;case Yu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C2(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Mr:e="ENVMAP_MODE_REFRACTION";break}return e}function T2(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case V0:e="ENVMAP_BLENDING_MULTIPLY";break;case Gb:e="ENVMAP_BLENDING_MIX";break;case qb:e="ENVMAP_BLENDING_ADD";break}return e}function A2(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let a=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:n,maxMip:a}}function L2(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=M2(a),u=b2(a),f=C2(a),p=T2(a),d=A2(a),h=p2(a),x=m2(s),v=i.createProgram(),m,c,g=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(m=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(ec).join(`
`),m.length>0&&(m+=`
`),c=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(ec).join(`
`),c.length>0&&(c+=`
`)):(m=[U1(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+f:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ec).join(`
`),c=[U1(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+f:"",a.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Fi?"#define TONE_MAPPING":"",a.toneMapping!==Fi?Ze.tonemapping_pars_fragment:"",a.toneMapping!==Fi?d2("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,f2("linearToOutputTexel",a.outputColorSpace),h2(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(ec).join(`
`)),r=gx(r),r=I1(r,a),r=R1(r,a),o=gx(o),o=I1(o,a),o=R1(o,a),r=D1(r),o=D1(o),a.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,c=["#define varying in",a.glslVersion===ex?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===ex?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let _=g+m+r,y=g+c+o,T=L1(i,i.VERTEX_SHADER,_),A=L1(i,i.FRAGMENT_SHADER,y);i.attachShader(v,T),i.attachShader(v,A),a.index0AttributeName!==void 0?i.bindAttribLocation(v,0,a.index0AttributeName):a.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function w(E){if(t.debug.checkShaderErrors){let P=i.getProgramInfoLog(v)||"",F=i.getShaderInfoLog(T)||"",k=i.getShaderInfoLog(A)||"",X=P.trim(),Y=F.trim(),ee=k.trim(),H=!0,re=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,v,T,A);else{let oe=E1(i,T,"vertex"),ve=E1(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+X+`
`+oe+`
`+ve)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(Y===""||ee==="")&&(re=!1);re&&(E.diagnostics={runnable:H,programLog:X,vertexShader:{log:Y,prefix:m},fragmentShader:{log:ee,prefix:c}})}i.deleteShader(T),i.deleteShader(A),I=new sl(i,v),b=g2(i,v)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,o2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=l2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var w2=0,xx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let a=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(a),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new vx(e),a.set(e,n)),n}},vx=class{constructor(e){this.id=w2++,this.code=e,this.usedTimes=0}};function E2(t,e,a,n,i,s,r){let o=new bu,l=new xx,u=new Set,f=[],p=i.logarithmicDepthBuffer,d=i.vertexTextures,h=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return u.add(b),b===0?"uv":`uv${b}`}function m(b,M,E,P,F){let k=P.fog,X=F.geometry,Y=b.isMeshStandardMaterial?P.environment:null,ee=(b.isMeshStandardMaterial?a:e).get(b.envMap||Y),H=ee&&ee.mapping===Yu?ee.image.height:null,re=x[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ve=oe!==void 0?oe.length:0,Ue=0;X.morphAttributes.position!==void 0&&(Ue=1),X.morphAttributes.normal!==void 0&&(Ue=2),X.morphAttributes.color!==void 0&&(Ue=3);let He,je,it,K;if(re){let ft=oi[re];He=ft.vertexShader,je=ft.fragmentShader}else He=b.vertexShader,je=b.fragmentShader,l.update(b),it=l.getVertexShaderID(b),K=l.getFragmentShaderID(b);let Z=t.getRenderTarget(),$=t.state.buffers.depth.getReversed(),_e=F.isInstancedMesh===!0,ue=F.isBatchedMesh===!0,Be=!!b.map,lt=!!b.matcap,R=!!ee,Ke=!!b.aoMap,Me=!!b.lightMap,Ee=!!b.bumpMap,me=!!b.normalMap,Ne=!!b.displacementMap,he=!!b.emissiveMap,j=!!b.metalnessMap,xe=!!b.roughnessMap,Ie=b.anisotropy>0,L=b.clearcoat>0,S=b.dispersion>0,O=b.iridescence>0,G=b.sheen>0,W=b.transmission>0,q=Ie&&!!b.anisotropyMap,fe=L&&!!b.clearcoatMap,ne=L&&!!b.clearcoatNormalMap,Ce=L&&!!b.clearcoatRoughnessMap,Te=O&&!!b.iridescenceMap,ie=O&&!!b.iridescenceThicknessMap,ge=G&&!!b.sheenColorMap,Fe=G&&!!b.sheenRoughnessMap,Le=!!b.specularMap,de=!!b.specularColorMap,Ye=!!b.specularIntensityMap,U=W&&!!b.transmissionMap,se=W&&!!b.thicknessMap,le=!!b.gradientMap,Se=!!b.alphaMap,te=b.alphaTest>0,Q=!!b.alphaHash,Ae=!!b.extensions,qe=Fi;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(qe=t.toneMapping);let bt={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:He,fragmentShader:je,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:ue,batchingColor:ue&&F._colorsTexture!==null,instancing:_e,instancingColor:_e&&F.instanceColor!==null,instancingMorph:_e&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?t.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:xr,alphaToCoverage:!!b.alphaToCoverage,map:Be,matcap:lt,envMap:R,envMapMode:R&&ee.mapping,envMapCubeUVHeight:H,aoMap:Ke,lightMap:Me,bumpMap:Ee,normalMap:me,displacementMap:d&&Ne,emissiveMap:he,normalMapObjectSpace:me&&b.normalMapType===t1,normalMapTangentSpace:me&&b.normalMapType===j0,metalnessMap:j,roughnessMap:xe,anisotropy:Ie,anisotropyMap:q,clearcoat:L,clearcoatMap:fe,clearcoatNormalMap:ne,clearcoatRoughnessMap:Ce,dispersion:S,iridescence:O,iridescenceMap:Te,iridescenceThicknessMap:ie,sheen:G,sheenColorMap:ge,sheenRoughnessMap:Fe,specularMap:Le,specularColorMap:de,specularIntensityMap:Ye,transmission:W,transmissionMap:U,thicknessMap:se,gradientMap:le,opaque:b.transparent===!1&&b.blending===mr&&b.alphaToCoverage===!1,alphaMap:Se,alphaTest:te,alphaHash:Q,combine:b.combine,mapUv:Be&&v(b.map.channel),aoMapUv:Ke&&v(b.aoMap.channel),lightMapUv:Me&&v(b.lightMap.channel),bumpMapUv:Ee&&v(b.bumpMap.channel),normalMapUv:me&&v(b.normalMap.channel),displacementMapUv:Ne&&v(b.displacementMap.channel),emissiveMapUv:he&&v(b.emissiveMap.channel),metalnessMapUv:j&&v(b.metalnessMap.channel),roughnessMapUv:xe&&v(b.roughnessMap.channel),anisotropyMapUv:q&&v(b.anisotropyMap.channel),clearcoatMapUv:fe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(b.sheenRoughnessMap.channel),specularMapUv:Le&&v(b.specularMap.channel),specularColorMapUv:de&&v(b.specularColorMap.channel),specularIntensityMapUv:Ye&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:se&&v(b.thicknessMap.channel),alphaMapUv:Se&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(me||Ie),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Be||Se),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:$,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&E.length>0,shadowMapType:t.shadowMap.type,toneMapping:qe,decodeVideoTexture:Be&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===xt,decodeVideoTextureEmissive:he&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===xt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===si,flipSided:b.side===wa,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ae&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&b.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return bt.vertexUv1s=u.has(1),bt.vertexUv2s=u.has(2),bt.vertexUv3s=u.has(3),u.clear(),bt}function c(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)M.push(E),M.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(g(M,b),_(M,b),M.push(t.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function g(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=x[b.type],E;if(M){let P=oi[M];E=d1.clone(P.uniforms)}else E=b.uniforms;return E}function T(b,M){let E;for(let P=0,F=f.length;P<F;P++){let k=f[P];if(k.cacheKey===M){E=k,++E.usedTimes;break}}return E===void 0&&(E=new L2(t,M,b,s),f.push(E)),E}function A(b){if(--b.usedTimes===0){let M=f.indexOf(b);f[M]=f[f.length-1],f.pop(),b.destroy()}}function w(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:c,getUniforms:y,acquireProgram:T,releaseProgram:A,releaseShaderCache:w,programs:f,dispose:I}}function I2(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function R2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function P1(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function O1(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(p,d,h,x,v,m){let c=t[e];return c===void 0?(c={id:p.id,object:p,geometry:d,material:h,groupOrder:x,renderOrder:p.renderOrder,z:v,group:m},t[e]=c):(c.id=p.id,c.object=p,c.geometry=d,c.material=h,c.groupOrder=x,c.renderOrder=p.renderOrder,c.z=v,c.group=m),e++,c}function o(p,d,h,x,v,m){let c=r(p,d,h,x,v,m);h.transmission>0?n.push(c):h.transparent===!0?i.push(c):a.push(c)}function l(p,d,h,x,v,m){let c=r(p,d,h,x,v,m);h.transmission>0?n.unshift(c):h.transparent===!0?i.unshift(c):a.unshift(c)}function u(p,d){a.length>1&&a.sort(p||R2),n.length>1&&n.sort(d||P1),i.length>1&&i.sort(d||P1)}function f(){for(let p=e,d=t.length;p<d;p++){let h=t[p];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:f,sort:u}}function D2(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new O1,t.set(n,[r])):i>=s.length?(r=new O1,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function U2(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new D,color:new Qe};break;case"SpotLight":a={position:new D,direction:new D,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new D,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":a={direction:new D,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":a={color:new Qe,position:new D,halfWidth:new D,halfHeight:new D};break}return t[e.id]=a,a}}}function P2(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var O2=0;function B2(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function N2(t){let e=new U2,a=P2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new D);let i=new D,s=new Bt,r=new Bt;function o(u){let f=0,p=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,x=0,v=0,m=0,c=0,g=0,_=0,y=0,T=0,A=0,w=0;u.sort(B2);for(let b=0,M=u.length;b<M;b++){let E=u[b],P=E.color,F=E.intensity,k=E.distance,X=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=P.r*F,p+=P.g*F,d+=P.b*F;else if(E.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(E.sh.coefficients[Y],F);w++}else if(E.isDirectionalLight){let Y=e.get(E);if(Y.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ee=E.shadow,H=a.get(E);H.shadowIntensity=ee.intensity,H.shadowBias=ee.bias,H.shadowNormalBias=ee.normalBias,H.shadowRadius=ee.radius,H.shadowMapSize=ee.mapSize,n.directionalShadow[h]=H,n.directionalShadowMap[h]=X,n.directionalShadowMatrix[h]=E.shadow.matrix,g++}n.directional[h]=Y,h++}else if(E.isSpotLight){let Y=e.get(E);Y.position.setFromMatrixPosition(E.matrixWorld),Y.color.copy(P).multiplyScalar(F),Y.distance=k,Y.coneCos=Math.cos(E.angle),Y.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),Y.decay=E.decay,n.spot[v]=Y;let ee=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,ee.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[v]=ee.matrix,E.castShadow){let H=a.get(E);H.shadowIntensity=ee.intensity,H.shadowBias=ee.bias,H.shadowNormalBias=ee.normalBias,H.shadowRadius=ee.radius,H.shadowMapSize=ee.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=X,y++}v++}else if(E.isRectAreaLight){let Y=e.get(E);Y.color.copy(P).multiplyScalar(F),Y.halfWidth.set(E.width*.5,0,0),Y.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=Y,m++}else if(E.isPointLight){let Y=e.get(E);if(Y.color.copy(E.color).multiplyScalar(E.intensity),Y.distance=E.distance,Y.decay=E.decay,E.castShadow){let ee=E.shadow,H=a.get(E);H.shadowIntensity=ee.intensity,H.shadowBias=ee.bias,H.shadowNormalBias=ee.normalBias,H.shadowRadius=ee.radius,H.shadowMapSize=ee.mapSize,H.shadowCameraNear=ee.camera.near,H.shadowCameraFar=ee.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=E.shadow.matrix,_++}n.point[x]=Y,x++}else if(E.isHemisphereLight){let Y=e.get(E);Y.skyColor.copy(E.color).multiplyScalar(F),Y.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[c]=Y,c++}}m>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==h||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==c||I.numDirectionalShadows!==g||I.numPointShadows!==_||I.numSpotShadows!==y||I.numSpotMaps!==T||I.numLightProbes!==w)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=c,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,I.directionalLength=h,I.pointLength=x,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=c,I.numDirectionalShadows=g,I.numPointShadows=_,I.numSpotShadows=y,I.numSpotMaps=T,I.numLightProbes=w,n.version=O2++)}function l(u,f){let p=0,d=0,h=0,x=0,v=0,m=f.matrixWorldInverse;for(let c=0,g=u.length;c<g;c++){let _=u[c];if(_.isDirectionalLight){let y=n.directional[p];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(_.isSpotLight){let y=n.spot[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(_.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function B1(t){let e=new N2(t),a=[],n=[];function i(f){u.camera=f,a.length=0,n.length=0}function s(f){a.push(f)}function r(f){n.push(f)}function o(){e.setup(a)}function l(f){e.setupView(a,f)}let u={lightsArray:a,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function F2(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new B1(t),e.set(i,[o])):s>=r.length?(o=new B1(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k2=`uniform sampler2D shadow_pass;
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
}`;function H2(t,e,a){let n=new Ko,i=new we,s=new we,r=new Nt,o=new Pd({depthPacking:e1}),l=new Od,u={},f=a.maxTextureSize,p={[Di]:wa,[wa]:Di,[si]:si},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:z2,fragmentShader:k2}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let x=new da;x.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new za(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=F0;let c=this.type;this.render=function(A,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=t.getRenderTarget(),M=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),P=t.state;P.setBlending(Ni),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=c!==ii&&this.type===ii,k=c===ii&&this.type!==ii;for(let X=0,Y=A.length;X<Y;X++){let ee=A[X],H=ee.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let re=H.getFrameExtents();if(i.multiply(re),s.copy(H.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/re.x),i.x=s.x*re.x,H.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/re.y),i.y=s.y*re.y,H.mapSize.y=s.y)),H.map===null||F===!0||k===!0){let ve=this.type!==ii?{minFilter:xn,magFilter:xn}:{};H.map!==null&&H.map.dispose(),H.map=new ai(i.x,i.y,ve),H.map.texture.name=ee.name+".shadowMap",H.camera.updateProjectionMatrix()}t.setRenderTarget(H.map),t.clear();let oe=H.getViewportCount();for(let ve=0;ve<oe;ve++){let Ue=H.getViewport(ve);r.set(s.x*Ue.x,s.y*Ue.y,s.x*Ue.z,s.y*Ue.w),P.viewport(r),H.updateMatrices(ee,ve),n=H.getFrustum(),y(w,I,H.camera,ee,this.type)}H.isPointLightShadow!==!0&&this.type===ii&&g(H,I),H.needsUpdate=!1}c=this.type,m.needsUpdate=!1,t.setRenderTarget(b,M,E)};function g(A,w){let I=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ai(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(w,null,I,d,v,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(w,null,I,h,v,null)}function _(A,w,I,b){let M=null,E=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)M=E;else if(M=I.isPointLight===!0?l:o,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=M.uuid,F=w.uuid,k=u[P];k===void 0&&(k={},u[P]=k);let X=k[F];X===void 0&&(X=M.clone(),k[F]=X,w.addEventListener("dispose",T)),M=X}if(M.visible=w.visible,M.wireframe=w.wireframe,b===ii?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:p[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=t.properties.get(M);P.light=I}return M}function y(A,w,I,b,M){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===ii)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let F=e.update(A),k=A.material;if(Array.isArray(k)){let X=F.groups;for(let Y=0,ee=X.length;Y<ee;Y++){let H=X[Y],re=k[H.materialIndex];if(re&&re.visible){let oe=_(A,re,b,M);A.onBeforeShadow(t,A,w,I,F,oe,H),t.renderBufferDirect(I,null,F,oe,A,H),A.onAfterShadow(t,A,w,I,F,oe,H)}}}else if(k.visible){let X=_(A,k,b,M);A.onBeforeShadow(t,A,w,I,F,X,null),t.renderBufferDirect(I,null,F,X,A,null),A.onAfterShadow(t,A,w,I,F,X,null)}}let P=A.children;for(let F=0,k=P.length;F<k;F++)y(P[F],w,I,b,M)}function T(A){A.target.removeEventListener("dispose",T);for(let I in u){let b=u[I],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var V2={[Yd]:Zd,[Kd]:jd,[Jd]:$d,[gr]:Qd,[Zd]:Yd,[jd]:Kd,[$d]:Jd,[Qd]:gr};function G2(t,e){function a(){let U=!1,se=new Nt,le=null,Se=new Nt(0,0,0,0);return{setMask:function(te){le!==te&&!U&&(t.colorMask(te,te,te,te),le=te)},setLocked:function(te){U=te},setClear:function(te,Q,Ae,qe,bt){bt===!0&&(te*=qe,Q*=qe,Ae*=qe),se.set(te,Q,Ae,qe),Se.equals(se)===!1&&(t.clearColor(te,Q,Ae,qe),Se.copy(se))},reset:function(){U=!1,le=null,Se.set(-1,0,0,0)}}}function n(){let U=!1,se=!1,le=null,Se=null,te=null;return{setReversed:function(Q){if(se!==Q){let Ae=e.get("EXT_clip_control");Q?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),se=Q;let qe=te;te=null,this.setClear(qe)}},getReversed:function(){return se},setTest:function(Q){Q?Z(t.DEPTH_TEST):$(t.DEPTH_TEST)},setMask:function(Q){le!==Q&&!U&&(t.depthMask(Q),le=Q)},setFunc:function(Q){if(se&&(Q=V2[Q]),Se!==Q){switch(Q){case Yd:t.depthFunc(t.NEVER);break;case Zd:t.depthFunc(t.ALWAYS);break;case Kd:t.depthFunc(t.LESS);break;case gr:t.depthFunc(t.LEQUAL);break;case Jd:t.depthFunc(t.EQUAL);break;case Qd:t.depthFunc(t.GEQUAL);break;case jd:t.depthFunc(t.GREATER);break;case $d:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Se=Q}},setLocked:function(Q){U=Q},setClear:function(Q){te!==Q&&(se&&(Q=1-Q),t.clearDepth(Q),te=Q)},reset:function(){U=!1,le=null,Se=null,te=null,se=!1}}}function i(){let U=!1,se=null,le=null,Se=null,te=null,Q=null,Ae=null,qe=null,bt=null;return{setTest:function(ft){U||(ft?Z(t.STENCIL_TEST):$(t.STENCIL_TEST))},setMask:function(ft){se!==ft&&!U&&(t.stencilMask(ft),se=ft)},setFunc:function(ft,li,Fn){(le!==ft||Se!==li||te!==Fn)&&(t.stencilFunc(ft,li,Fn),le=ft,Se=li,te=Fn)},setOp:function(ft,li,Fn){(Q!==ft||Ae!==li||qe!==Fn)&&(t.stencilOp(ft,li,Fn),Q=ft,Ae=li,qe=Fn)},setLocked:function(ft){U=ft},setClear:function(ft){bt!==ft&&(t.clearStencil(ft),bt=ft)},reset:function(){U=!1,se=null,le=null,Se=null,te=null,Q=null,Ae=null,qe=null,bt=null}}}let s=new a,r=new n,o=new i,l=new WeakMap,u=new WeakMap,f={},p={},d=new WeakMap,h=[],x=null,v=!1,m=null,c=null,g=null,_=null,y=null,T=null,A=null,w=new Qe(0,0,0),I=0,b=!1,M=null,E=null,P=null,F=null,k=null,X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ee=0,H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(H)[1]),Y=ee>=1):H.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Y=ee>=2);let re=null,oe={},ve=t.getParameter(t.SCISSOR_BOX),Ue=t.getParameter(t.VIEWPORT),He=new Nt().fromArray(ve),je=new Nt().fromArray(Ue);function it(U,se,le,Se){let te=new Uint8Array(4),Q=t.createTexture();t.bindTexture(U,Q),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ae=0;Ae<le;Ae++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,Se,0,t.RGBA,t.UNSIGNED_BYTE,te):t.texImage2D(se+Ae,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,te);return Q}let K={};K[t.TEXTURE_2D]=it(t.TEXTURE_2D,t.TEXTURE_2D,1),K[t.TEXTURE_CUBE_MAP]=it(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[t.TEXTURE_2D_ARRAY]=it(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),K[t.TEXTURE_3D]=it(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Z(t.DEPTH_TEST),r.setFunc(gr),Ee(!1),me(N0),Z(t.CULL_FACE),Ke(Ni);function Z(U){f[U]!==!0&&(t.enable(U),f[U]=!0)}function $(U){f[U]!==!1&&(t.disable(U),f[U]=!1)}function _e(U,se){return p[U]!==se?(t.bindFramebuffer(U,se),p[U]=se,U===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=se),U===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=se),!0):!1}function ue(U,se){let le=h,Se=!1;if(U){le=d.get(se),le===void 0&&(le=[],d.set(se,le));let te=U.textures;if(le.length!==te.length||le[0]!==t.COLOR_ATTACHMENT0){for(let Q=0,Ae=te.length;Q<Ae;Q++)le[Q]=t.COLOR_ATTACHMENT0+Q;le.length=te.length,Se=!0}}else le[0]!==t.BACK&&(le[0]=t.BACK,Se=!0);Se&&t.drawBuffers(le)}function Be(U){return x!==U?(t.useProgram(U),x=U,!0):!1}let lt={[ws]:t.FUNC_ADD,[Ab]:t.FUNC_SUBTRACT,[Lb]:t.FUNC_REVERSE_SUBTRACT};lt[wb]=t.MIN,lt[Eb]=t.MAX;let R={[Ib]:t.ZERO,[Rb]:t.ONE,[Db]:t.SRC_COLOR,[gd]:t.SRC_ALPHA,[Fb]:t.SRC_ALPHA_SATURATE,[Bb]:t.DST_COLOR,[Pb]:t.DST_ALPHA,[Ub]:t.ONE_MINUS_SRC_COLOR,[xd]:t.ONE_MINUS_SRC_ALPHA,[Nb]:t.ONE_MINUS_DST_COLOR,[Ob]:t.ONE_MINUS_DST_ALPHA,[zb]:t.CONSTANT_COLOR,[kb]:t.ONE_MINUS_CONSTANT_COLOR,[Hb]:t.CONSTANT_ALPHA,[Vb]:t.ONE_MINUS_CONSTANT_ALPHA};function Ke(U,se,le,Se,te,Q,Ae,qe,bt,ft){if(U===Ni){v===!0&&($(t.BLEND),v=!1);return}if(v===!1&&(Z(t.BLEND),v=!0),U!==Tb){if(U!==m||ft!==b){if((c!==ws||y!==ws)&&(t.blendEquation(t.FUNC_ADD),c=ws,y=ws),ft)switch(U){case mr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case z0:t.blendFunc(t.ONE,t.ONE);break;case k0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case H0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case mr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case z0:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case k0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case H0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}g=null,_=null,T=null,A=null,w.set(0,0,0),I=0,m=U,b=ft}return}te=te||se,Q=Q||le,Ae=Ae||Se,(se!==c||te!==y)&&(t.blendEquationSeparate(lt[se],lt[te]),c=se,y=te),(le!==g||Se!==_||Q!==T||Ae!==A)&&(t.blendFuncSeparate(R[le],R[Se],R[Q],R[Ae]),g=le,_=Se,T=Q,A=Ae),(qe.equals(w)===!1||bt!==I)&&(t.blendColor(qe.r,qe.g,qe.b,bt),w.copy(qe),I=bt),m=U,b=!1}function Me(U,se){U.side===si?$(t.CULL_FACE):Z(t.CULL_FACE);let le=U.side===wa;se&&(le=!le),Ee(le),U.blending===mr&&U.transparent===!1?Ke(Ni):Ke(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);let Se=U.stencilWrite;o.setTest(Se),Se&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),he(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(t.SAMPLE_ALPHA_TO_COVERAGE):$(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(U){M!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),M=U)}function me(U){U!==bb?(Z(t.CULL_FACE),U!==E&&(U===N0?t.cullFace(t.BACK):U===Cb?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):$(t.CULL_FACE),E=U}function Ne(U){U!==P&&(Y&&t.lineWidth(U),P=U)}function he(U,se,le){U?(Z(t.POLYGON_OFFSET_FILL),(F!==se||k!==le)&&(t.polygonOffset(se,le),F=se,k=le)):$(t.POLYGON_OFFSET_FILL)}function j(U){U?Z(t.SCISSOR_TEST):$(t.SCISSOR_TEST)}function xe(U){U===void 0&&(U=t.TEXTURE0+X-1),re!==U&&(t.activeTexture(U),re=U)}function Ie(U,se,le){le===void 0&&(re===null?le=t.TEXTURE0+X-1:le=re);let Se=oe[le];Se===void 0&&(Se={type:void 0,texture:void 0},oe[le]=Se),(Se.type!==U||Se.texture!==se)&&(re!==le&&(t.activeTexture(le),re=le),t.bindTexture(U,se||K[U]),Se.type=U,Se.texture=se)}function L(){let U=oe[re];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{t.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{t.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{t.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{t.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{t.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{t.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{t.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{t.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{t.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{t.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(U){He.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),He.copy(U))}function Fe(U){je.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),je.copy(U))}function Le(U,se){let le=u.get(se);le===void 0&&(le=new WeakMap,u.set(se,le));let Se=le.get(U);Se===void 0&&(Se=t.getUniformBlockIndex(se,U.name),le.set(U,Se))}function de(U,se){let Se=u.get(se).get(U);l.get(se)!==Se&&(t.uniformBlockBinding(se,Se,U.__bindingPointIndex),l.set(se,Se))}function Ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},re=null,oe={},p={},d=new WeakMap,h=[],x=null,v=!1,m=null,c=null,g=null,_=null,y=null,T=null,A=null,w=new Qe(0,0,0),I=0,b=!1,M=null,E=null,P=null,F=null,k=null,He.set(0,0,t.canvas.width,t.canvas.height),je.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Z,disable:$,bindFramebuffer:_e,drawBuffers:ue,useProgram:Be,setBlending:Ke,setMaterial:Me,setFlipSided:Ee,setCullFace:me,setLineWidth:Ne,setPolygonOffset:he,setScissorTest:j,activeTexture:xe,bindTexture:Ie,unbindTexture:L,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:Te,texImage3D:ie,updateUBOMapping:Le,uniformBlockBinding:de,texStorage2D:ne,texStorage3D:Ce,texSubImage2D:G,texSubImage3D:W,compressedTexSubImage2D:q,compressedTexSubImage3D:fe,scissor:ge,viewport:Fe,reset:Ye}}function q2(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new we,f=new WeakMap,p,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,S){return h?new OffscreenCanvas(L,S):_u("canvas")}function v(L,S,O){let G=1,W=Ie(L);if((W.width>O||W.height>O)&&(G=O/Math.max(W.width,W.height)),G<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let q=Math.floor(G*W.width),fe=Math.floor(G*W.height);p===void 0&&(p=x(q,fe));let ne=S?x(q,fe):p;return ne.width=q,ne.height=fe,ne.getContext("2d").drawImage(L,0,0,q,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+q+"x"+fe+")."),ne}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),L;return L}function m(L){return L.generateMipmaps}function c(L){t.generateMipmap(L)}function g(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(L,S,O,G,W=!1){if(L!==null){if(t[L]!==void 0)return t[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let q=S;if(S===t.RED&&(O===t.FLOAT&&(q=t.R32F),O===t.HALF_FLOAT&&(q=t.R16F),O===t.UNSIGNED_BYTE&&(q=t.R8)),S===t.RED_INTEGER&&(O===t.UNSIGNED_BYTE&&(q=t.R8UI),O===t.UNSIGNED_SHORT&&(q=t.R16UI),O===t.UNSIGNED_INT&&(q=t.R32UI),O===t.BYTE&&(q=t.R8I),O===t.SHORT&&(q=t.R16I),O===t.INT&&(q=t.R32I)),S===t.RG&&(O===t.FLOAT&&(q=t.RG32F),O===t.HALF_FLOAT&&(q=t.RG16F),O===t.UNSIGNED_BYTE&&(q=t.RG8)),S===t.RG_INTEGER&&(O===t.UNSIGNED_BYTE&&(q=t.RG8UI),O===t.UNSIGNED_SHORT&&(q=t.RG16UI),O===t.UNSIGNED_INT&&(q=t.RG32UI),O===t.BYTE&&(q=t.RG8I),O===t.SHORT&&(q=t.RG16I),O===t.INT&&(q=t.RG32I)),S===t.RGB_INTEGER&&(O===t.UNSIGNED_BYTE&&(q=t.RGB8UI),O===t.UNSIGNED_SHORT&&(q=t.RGB16UI),O===t.UNSIGNED_INT&&(q=t.RGB32UI),O===t.BYTE&&(q=t.RGB8I),O===t.SHORT&&(q=t.RGB16I),O===t.INT&&(q=t.RGB32I)),S===t.RGBA_INTEGER&&(O===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),O===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),O===t.UNSIGNED_INT&&(q=t.RGBA32UI),O===t.BYTE&&(q=t.RGBA8I),O===t.SHORT&&(q=t.RGBA16I),O===t.INT&&(q=t.RGBA32I)),S===t.RGB&&(O===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),O===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),S===t.RGBA){let fe=W?vu:st.getTransfer(G);O===t.FLOAT&&(q=t.RGBA32F),O===t.HALF_FLOAT&&(q=t.RGBA16F),O===t.UNSIGNED_BYTE&&(q=fe===xt?t.SRGB8_ALPHA8:t.RGBA8),O===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),O===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(L,S){let O;return L?S===null||S===Ps||S===tl?O=t.DEPTH24_STENCIL8:S===ri?O=t.DEPTH32F_STENCIL8:S===$o&&(O=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ps||S===tl?O=t.DEPTH_COMPONENT24:S===ri?O=t.DEPTH_COMPONENT32F:S===$o&&(O=t.DEPTH_COMPONENT16),O}function T(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==xn&&L.minFilter!==Un?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function A(L){let S=L.target;S.removeEventListener("dispose",A),I(S),S.isVideoTexture&&f.delete(S)}function w(L){let S=L.target;S.removeEventListener("dispose",w),M(S)}function I(L){let S=n.get(L);if(S.__webglInit===void 0)return;let O=L.source,G=d.get(O);if(G){let W=G[S.__cacheKey];W.usedTimes--,W.usedTimes===0&&b(L),Object.keys(G).length===0&&d.delete(O)}n.remove(L)}function b(L){let S=n.get(L);t.deleteTexture(S.__webglTexture);let O=L.source,G=d.get(O);delete G[S.__cacheKey],r.memory.textures--}function M(L){let S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(S.__webglFramebuffer[G]))for(let W=0;W<S.__webglFramebuffer[G].length;W++)t.deleteFramebuffer(S.__webglFramebuffer[G][W]);else t.deleteFramebuffer(S.__webglFramebuffer[G]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[G])}else{if(Array.isArray(S.__webglFramebuffer))for(let G=0;G<S.__webglFramebuffer.length;G++)t.deleteFramebuffer(S.__webglFramebuffer[G]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let G=0;G<S.__webglColorRenderbuffer.length;G++)S.__webglColorRenderbuffer[G]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[G]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=L.textures;for(let G=0,W=O.length;G<W;G++){let q=n.get(O[G]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),r.memory.textures--),n.remove(O[G])}n.remove(L)}let E=0;function P(){E=0}function F(){let L=E;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),E+=1,L}function k(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function X(L,S){let O=n.get(L);if(L.isVideoTexture&&j(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&O.__version!==L.version){let G=L.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,L,S);return}}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+S)}function Y(L,S){let O=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){K(O,L,S);return}a.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+S)}function ee(L,S){let O=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){K(O,L,S);return}a.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+S)}function H(L,S){let O=n.get(L);if(L.version>0&&O.__version!==L.version){Z(O,L,S);return}a.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+S)}let re={[vd]:t.REPEAT,[Ls]:t.CLAMP_TO_EDGE,[yd]:t.MIRRORED_REPEAT},oe={[xn]:t.NEAREST,[jb]:t.NEAREST_MIPMAP_NEAREST,[Zu]:t.NEAREST_MIPMAP_LINEAR,[Un]:t.LINEAR,[ah]:t.LINEAR_MIPMAP_NEAREST,[Us]:t.LINEAR_MIPMAP_LINEAR},ve={[a1]:t.NEVER,[l1]:t.ALWAYS,[n1]:t.LESS,[$0]:t.LEQUAL,[i1]:t.EQUAL,[o1]:t.GEQUAL,[s1]:t.GREATER,[r1]:t.NOTEQUAL};function Ue(L,S){if(S.type===ri&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Un||S.magFilter===ah||S.magFilter===Zu||S.magFilter===Us||S.minFilter===Un||S.minFilter===ah||S.minFilter===Zu||S.minFilter===Us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,re[S.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,re[S.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,re[S.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,oe[S.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,oe[S.minFilter]),S.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==Zu&&S.minFilter!==Us||S.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function He(L,S){let O=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",A));let G=S.source,W=d.get(G);W===void 0&&(W={},d.set(G,W));let q=k(S);if(q!==L.__cacheKey){W[q]===void 0&&(W[q]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,O=!0),W[q].usedTimes++;let fe=W[L.__cacheKey];fe!==void 0&&(W[L.__cacheKey].usedTimes--,fe.usedTimes===0&&b(S)),L.__cacheKey=q,L.__webglTexture=W[q].texture}return O}function je(L,S,O){return Math.floor(Math.floor(L/O)/S)}function it(L,S,O,G){let q=L.updateRanges;if(q.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,O,G,S.data);else{q.sort((ie,ge)=>ie.start-ge.start);let fe=0;for(let ie=1;ie<q.length;ie++){let ge=q[fe],Fe=q[ie],Le=ge.start+ge.count,de=je(Fe.start,S.width,4),Ye=je(ge.start,S.width,4);Fe.start<=Le+1&&de===Ye&&je(Fe.start+Fe.count-1,S.width,4)===de?ge.count=Math.max(ge.count,Fe.start+Fe.count-ge.start):(++fe,q[fe]=Fe)}q.length=fe+1;let ne=t.getParameter(t.UNPACK_ROW_LENGTH),Ce=t.getParameter(t.UNPACK_SKIP_PIXELS),Te=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let ie=0,ge=q.length;ie<ge;ie++){let Fe=q[ie],Le=Math.floor(Fe.start/4),de=Math.ceil(Fe.count/4),Ye=Le%S.width,U=Math.floor(Le/S.width),se=de,le=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(t.UNPACK_SKIP_ROWS,U),a.texSubImage2D(t.TEXTURE_2D,0,Ye,U,se,le,O,G,S.data)}L.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ne),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(t.UNPACK_SKIP_ROWS,Te)}}function K(L,S,O){let G=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(G=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(G=t.TEXTURE_3D);let W=He(L,S),q=S.source;a.bindTexture(G,L.__webglTexture,t.TEXTURE0+O);let fe=n.get(q);if(q.version!==fe.__version||W===!0){a.activeTexture(t.TEXTURE0+O);let ne=st.getPrimaries(st.workingColorSpace),Ce=S.colorSpace===zi?null:st.getPrimaries(S.colorSpace),Te=S.colorSpace===zi||ne===Ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ie=v(S.image,!1,i.maxTextureSize);ie=xe(S,ie);let ge=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type),Le=_(S.internalFormat,ge,Fe,S.colorSpace,S.isVideoTexture);Ue(G,S);let de,Ye=S.mipmaps,U=S.isVideoTexture!==!0,se=fe.__version===void 0||W===!0,le=q.dataReady,Se=T(S,ie);if(S.isDepthTexture)Le=y(S.format===al,S.type),se&&(U?a.texStorage2D(t.TEXTURE_2D,1,Le,ie.width,ie.height):a.texImage2D(t.TEXTURE_2D,0,Le,ie.width,ie.height,0,ge,Fe,null));else if(S.isDataTexture)if(Ye.length>0){U&&se&&a.texStorage2D(t.TEXTURE_2D,Se,Le,Ye[0].width,Ye[0].height);for(let te=0,Q=Ye.length;te<Q;te++)de=Ye[te],U?le&&a.texSubImage2D(t.TEXTURE_2D,te,0,0,de.width,de.height,ge,Fe,de.data):a.texImage2D(t.TEXTURE_2D,te,Le,de.width,de.height,0,ge,Fe,de.data);S.generateMipmaps=!1}else U?(se&&a.texStorage2D(t.TEXTURE_2D,Se,Le,ie.width,ie.height),le&&it(S,ie,ge,Fe)):a.texImage2D(t.TEXTURE_2D,0,Le,ie.width,ie.height,0,ge,Fe,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&se&&a.texStorage3D(t.TEXTURE_2D_ARRAY,Se,Le,Ye[0].width,Ye[0].height,ie.depth);for(let te=0,Q=Ye.length;te<Q;te++)if(de=Ye[te],S.format!==yn)if(ge!==null)if(U){if(le)if(S.layerUpdates.size>0){let Ae=rx(de.width,de.height,S.format,S.type);for(let qe of S.layerUpdates){let bt=de.data.subarray(qe*Ae/de.data.BYTES_PER_ELEMENT,(qe+1)*Ae/de.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,qe,de.width,de.height,1,ge,bt)}S.clearLayerUpdates()}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,ie.depth,ge,de.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,te,Le,de.width,de.height,ie.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?le&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,ie.depth,ge,Fe,de.data):a.texImage3D(t.TEXTURE_2D_ARRAY,te,Le,de.width,de.height,ie.depth,0,ge,Fe,de.data)}else{U&&se&&a.texStorage2D(t.TEXTURE_2D,Se,Le,Ye[0].width,Ye[0].height);for(let te=0,Q=Ye.length;te<Q;te++)de=Ye[te],S.format!==yn?ge!==null?U?le&&a.compressedTexSubImage2D(t.TEXTURE_2D,te,0,0,de.width,de.height,ge,de.data):a.compressedTexImage2D(t.TEXTURE_2D,te,Le,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?le&&a.texSubImage2D(t.TEXTURE_2D,te,0,0,de.width,de.height,ge,Fe,de.data):a.texImage2D(t.TEXTURE_2D,te,Le,de.width,de.height,0,ge,Fe,de.data)}else if(S.isDataArrayTexture)if(U){if(se&&a.texStorage3D(t.TEXTURE_2D_ARRAY,Se,Le,ie.width,ie.height,ie.depth),le)if(S.layerUpdates.size>0){let te=rx(ie.width,ie.height,S.format,S.type);for(let Q of S.layerUpdates){let Ae=ie.data.subarray(Q*te/ie.data.BYTES_PER_ELEMENT,(Q+1)*te/ie.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Q,ie.width,ie.height,1,ge,Fe,Ae)}S.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,Fe,ie.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,Le,ie.width,ie.height,ie.depth,0,ge,Fe,ie.data);else if(S.isData3DTexture)U?(se&&a.texStorage3D(t.TEXTURE_3D,Se,Le,ie.width,ie.height,ie.depth),le&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,Fe,ie.data)):a.texImage3D(t.TEXTURE_3D,0,Le,ie.width,ie.height,ie.depth,0,ge,Fe,ie.data);else if(S.isFramebufferTexture){if(se)if(U)a.texStorage2D(t.TEXTURE_2D,Se,Le,ie.width,ie.height);else{let te=ie.width,Q=ie.height;for(let Ae=0;Ae<Se;Ae++)a.texImage2D(t.TEXTURE_2D,Ae,Le,te,Q,0,ge,Fe,null),te>>=1,Q>>=1}}else if(Ye.length>0){if(U&&se){let te=Ie(Ye[0]);a.texStorage2D(t.TEXTURE_2D,Se,Le,te.width,te.height)}for(let te=0,Q=Ye.length;te<Q;te++)de=Ye[te],U?le&&a.texSubImage2D(t.TEXTURE_2D,te,0,0,ge,Fe,de):a.texImage2D(t.TEXTURE_2D,te,Le,ge,Fe,de);S.generateMipmaps=!1}else if(U){if(se){let te=Ie(ie);a.texStorage2D(t.TEXTURE_2D,Se,Le,te.width,te.height)}le&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,Fe,ie)}else a.texImage2D(t.TEXTURE_2D,0,Le,ge,Fe,ie);m(S)&&c(G),fe.__version=q.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Z(L,S,O){if(S.image.length!==6)return;let G=He(L,S),W=S.source;a.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+O);let q=n.get(W);if(W.version!==q.__version||G===!0){a.activeTexture(t.TEXTURE0+O);let fe=st.getPrimaries(st.workingColorSpace),ne=S.colorSpace===zi?null:st.getPrimaries(S.colorSpace),Ce=S.colorSpace===zi||fe===ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Te=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let Q=0;Q<6;Q++)!Te&&!ie?ge[Q]=v(S.image[Q],!0,i.maxCubemapSize):ge[Q]=ie?S.image[Q].image:S.image[Q],ge[Q]=xe(S,ge[Q]);let Fe=ge[0],Le=s.convert(S.format,S.colorSpace),de=s.convert(S.type),Ye=_(S.internalFormat,Le,de,S.colorSpace),U=S.isVideoTexture!==!0,se=q.__version===void 0||G===!0,le=W.dataReady,Se=T(S,Fe);Ue(t.TEXTURE_CUBE_MAP,S);let te;if(Te){U&&se&&a.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Ye,Fe.width,Fe.height);for(let Q=0;Q<6;Q++){te=ge[Q].mipmaps;for(let Ae=0;Ae<te.length;Ae++){let qe=te[Ae];S.format!==yn?Le!==null?U?le&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,qe.width,qe.height,Le,qe.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?le&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,qe.width,qe.height,Le,de,qe.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,Ye,qe.width,qe.height,0,Le,de,qe.data)}}}else{if(te=S.mipmaps,U&&se){te.length>0&&Se++;let Q=Ie(ge[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Ye,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ie){U?le&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ge[Q].width,ge[Q].height,Le,de,ge[Q].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,ge[Q].width,ge[Q].height,0,Le,de,ge[Q].data);for(let Ae=0;Ae<te.length;Ae++){let bt=te[Ae].image[Q].image;U?le&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,bt.width,bt.height,Le,de,bt.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,Ye,bt.width,bt.height,0,Le,de,bt.data)}}else{U?le&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Le,de,ge[Q]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,Le,de,ge[Q]);for(let Ae=0;Ae<te.length;Ae++){let qe=te[Ae];U?le&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,Le,de,qe.image[Q]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,Ye,Le,de,qe.image[Q])}}}m(S)&&c(t.TEXTURE_CUBE_MAP),q.__version=W.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function $(L,S,O,G,W,q){let fe=s.convert(O.format,O.colorSpace),ne=s.convert(O.type),Ce=_(O.internalFormat,fe,ne,O.colorSpace),Te=n.get(S),ie=n.get(O);if(ie.__renderTarget=S,!Te.__hasExternalTextures){let ge=Math.max(1,S.width>>q),Fe=Math.max(1,S.height>>q);W===t.TEXTURE_3D||W===t.TEXTURE_2D_ARRAY?a.texImage3D(W,q,Ce,ge,Fe,S.depth,0,fe,ne,null):a.texImage2D(W,q,Ce,ge,Fe,0,fe,ne,null)}a.bindFramebuffer(t.FRAMEBUFFER,L),he(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,G,W,ie.__webglTexture,0,Ne(S)):(W===t.TEXTURE_2D||W>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,G,W,ie.__webglTexture,q),a.bindFramebuffer(t.FRAMEBUFFER,null)}function _e(L,S,O){if(t.bindRenderbuffer(t.RENDERBUFFER,L),S.depthBuffer){let G=S.depthTexture,W=G&&G.isDepthTexture?G.type:null,q=y(S.stencilBuffer,W),fe=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=Ne(S);he(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ne,q,S.width,S.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,q,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,q,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,L)}else{let G=S.textures;for(let W=0;W<G.length;W++){let q=G[W],fe=s.convert(q.format,q.colorSpace),ne=s.convert(q.type),Ce=_(q.internalFormat,fe,ne,q.colorSpace),Te=Ne(S);O&&he(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Te,Ce,S.width,S.height):he(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Te,Ce,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,Ce,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ue(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(t.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(S.depthTexture);G.__renderTarget=S,(!G.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let W=G.__webglTexture,q=Ne(S);if(S.depthTexture.format===Xo)he(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,W,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,W,0);else if(S.depthTexture.format===al)he(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,W,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Be(L){let S=n.get(L),O=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let G=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),G){let W=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,G.removeEventListener("dispose",W)};G.addEventListener("dispose",W),S.__depthDisposeCallback=W}S.__boundDepthTexture=G}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let G=L.texture.mipmaps;G&&G.length>0?ue(S.__webglFramebuffer[0],L):ue(S.__webglFramebuffer,L)}else if(O){S.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[G]),S.__webglDepthbuffer[G]===void 0)S.__webglDepthbuffer[G]=t.createRenderbuffer(),_e(S.__webglDepthbuffer[G],L,!1);else{let W=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[G];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,W,t.RENDERBUFFER,q)}}else{let G=L.texture.mipmaps;if(G&&G.length>0?a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),_e(S.__webglDepthbuffer,L,!1);else{let W=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,W,t.RENDERBUFFER,q)}}a.bindFramebuffer(t.FRAMEBUFFER,null)}function lt(L,S,O){let G=n.get(L);S!==void 0&&$(G.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),O!==void 0&&Be(L)}function R(L){let S=L.texture,O=n.get(L),G=n.get(S);L.addEventListener("dispose",w);let W=L.textures,q=L.isWebGLCubeRenderTarget===!0,fe=W.length>1;if(fe||(G.__webglTexture===void 0&&(G.__webglTexture=t.createTexture()),G.__version=S.version,r.memory.textures++),q){O.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[ne]=[];for(let Ce=0;Ce<S.mipmaps.length;Ce++)O.__webglFramebuffer[ne][Ce]=t.createFramebuffer()}else O.__webglFramebuffer[ne]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let ne=0;ne<S.mipmaps.length;ne++)O.__webglFramebuffer[ne]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(fe)for(let ne=0,Ce=W.length;ne<Ce;ne++){let Te=n.get(W[ne]);Te.__webglTexture===void 0&&(Te.__webglTexture=t.createTexture(),r.memory.textures++)}if(L.samples>0&&he(L)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ne=0;ne<W.length;ne++){let Ce=W[ne];O.__webglColorRenderbuffer[ne]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[ne]);let Te=s.convert(Ce.format,Ce.colorSpace),ie=s.convert(Ce.type),ge=_(Ce.internalFormat,Te,ie,Ce.colorSpace,L.isXRRenderTarget===!0),Fe=Ne(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,Fe,ge,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,O.__webglColorRenderbuffer[ne])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(O.__webglDepthRenderbuffer=t.createRenderbuffer(),_e(O.__webglDepthRenderbuffer,L,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){a.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture),Ue(t.TEXTURE_CUBE_MAP,S);for(let ne=0;ne<6;ne++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ce=0;Ce<S.mipmaps.length;Ce++)$(O.__webglFramebuffer[ne][Ce],L,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce);else $(O.__webglFramebuffer[ne],L,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(S)&&c(t.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(fe){for(let ne=0,Ce=W.length;ne<Ce;ne++){let Te=W[ne],ie=n.get(Te),ge=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ge=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(ge,ie.__webglTexture),Ue(ge,Te),$(O.__webglFramebuffer,L,Te,t.COLOR_ATTACHMENT0+ne,ge,0),m(Te)&&c(ge)}a.unbindTexture()}else{let ne=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ne=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(ne,G.__webglTexture),Ue(ne,S),S.mipmaps&&S.mipmaps.length>0)for(let Ce=0;Ce<S.mipmaps.length;Ce++)$(O.__webglFramebuffer[Ce],L,S,t.COLOR_ATTACHMENT0,ne,Ce);else $(O.__webglFramebuffer,L,S,t.COLOR_ATTACHMENT0,ne,0);m(S)&&c(ne),a.unbindTexture()}L.depthBuffer&&Be(L)}function Ke(L){let S=L.textures;for(let O=0,G=S.length;O<G;O++){let W=S[O];if(m(W)){let q=g(L),fe=n.get(W).__webglTexture;a.bindTexture(q,fe),c(q),a.unbindTexture()}}}let Me=[],Ee=[];function me(L){if(L.samples>0){if(he(L)===!1){let S=L.textures,O=L.width,G=L.height,W=t.COLOR_BUFFER_BIT,q=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=n.get(L),ne=S.length>1;if(ne)for(let Te=0;Te<S.length;Te++)a.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let Ce=L.texture.mipmaps;Ce&&Ce.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Te=0;Te<S.length;Te++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(W|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(W|=t.STENCIL_BUFFER_BIT)),ne){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,fe.__webglColorRenderbuffer[Te]);let ie=n.get(S[Te]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ie,0)}t.blitFramebuffer(0,0,O,G,0,0,O,G,W,t.NEAREST),l===!0&&(Me.length=0,Ee.length=0,Me.push(t.COLOR_ATTACHMENT0+Te),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Me.push(q),Ee.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ee)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Me))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ne)for(let Te=0;Te<S.length;Te++){a.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,fe.__webglColorRenderbuffer[Te]);let ie=n.get(S[Te]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,ie,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let S=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function Ne(L){return Math.min(i.maxSamples,L.samples)}function he(L){let S=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function j(L){let S=r.render.frame;f.get(L)!==S&&(f.set(L,S),L.update())}function xe(L,S){let O=L.colorSpace,G=L.format,W=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||O!==xr&&O!==zi&&(st.getTransfer(O)===xt?(G!==yn||W!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=X,this.setTexture2DArray=Y,this.setTexture3D=ee,this.setTextureCube=H,this.rebindTextures=lt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=$,this.useMultisampledRTT=he}function X2(t,e){function a(n,i=zi){let s,r=st.getTransfer(i);if(n===Bn)return t.UNSIGNED_BYTE;if(n===ih)return t.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return t.UNSIGNED_SHORT_5_5_5_1;if(n===W0)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===Y0)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===q0)return t.BYTE;if(n===X0)return t.SHORT;if(n===$o)return t.UNSIGNED_SHORT;if(n===nh)return t.INT;if(n===Ps)return t.UNSIGNED_INT;if(n===ri)return t.FLOAT;if(n===el)return t.HALF_FLOAT;if(n===Z0)return t.ALPHA;if(n===K0)return t.RGB;if(n===yn)return t.RGBA;if(n===Xo)return t.DEPTH_COMPONENT;if(n===al)return t.DEPTH_STENCIL;if(n===J0)return t.RED;if(n===rh)return t.RED_INTEGER;if(n===Q0)return t.RG;if(n===oh)return t.RG_INTEGER;if(n===lh)return t.RGBA_INTEGER;if(n===Ku||n===Ju||n===Qu||n===ju)if(r===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ku)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ju)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ju)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ku)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ju)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ju)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uh||n===ch||n===fh||n===dh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===uh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ch)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===ph||n===mh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hh||n===ph)return r===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===mh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gh||n===xh||n===vh||n===yh||n===_h||n===Sh||n===Mh||n===bh||n===Ch||n===Th||n===Ah||n===Lh||n===wh||n===Eh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_h)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ch)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ah)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eh)return r===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ih||n===Rh||n===Dh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ih)return r===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uh||n===Ph||n===Oh||n===Bh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Uh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ph)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tl?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var W2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y2=`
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

}`,yx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new Pu(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new On({vertexShader:W2,fragmentShader:Y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new za(new zu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_x=class extends Ui{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,f=null,p=null,d=null,h=null,x=null,v=typeof XRWebGLBinding<"u",m=new yx,c={},g=a.getContextAttributes(),_=null,y=null,T=[],A=[],w=new we,I=null,b=new va;b.viewport=new Nt;let M=new va;M.viewport=new Nt;let E=[b,M],P=new Xd,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Z=T[K];return Z===void 0&&(Z=new Zo,T[K]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(K){let Z=T[K];return Z===void 0&&(Z=new Zo,T[K]=Z),Z.getGripSpace()},this.getHand=function(K){let Z=T[K];return Z===void 0&&(Z=new Zo,T[K]=Z),Z.getHandSpace()};function X(K){let Z=A.indexOf(K.inputSource);if(Z===-1)return;let $=T[Z];$!==void 0&&($.update(K.inputSource,K.frame,u||r),$.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",ee);for(let K=0;K<T.length;K++){let Z=A[K];Z!==null&&(A[K]=null,T[K].disconnect(Z))}F=null,k=null,m.reset();for(let K in c)delete c[K];e.setRenderTarget(_),h=null,d=null,p=null,i=null,y=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(i,a)),p},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",ee),g.xrCompatible!==!0&&await a.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,_e=null,ue=null;g.depth&&(ue=g.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,$=g.stencil?al:Xo,_e=g.stencil?tl:Ps);let Be={colorFormat:a.RGBA8,depthFormat:ue,scaleFactor:s};p=this.getBinding(),d=p.createProjectionLayer(Be),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ai(d.textureWidth,d.textureHeight,{format:yn,type:Bn,depthTexture:new Uu(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,a,$),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new ai(h.framebufferWidth,h.framebufferHeight,{format:yn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),it.setContext(i),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(K){for(let Z=0;Z<K.removed.length;Z++){let $=K.removed[Z],_e=A.indexOf($);_e>=0&&(A[_e]=null,T[_e].disconnect($))}for(let Z=0;Z<K.added.length;Z++){let $=K.added[Z],_e=A.indexOf($);if(_e===-1){for(let Be=0;Be<T.length;Be++)if(Be>=A.length){A.push($),_e=Be;break}else if(A[Be]===null){A[Be]=$,_e=Be;break}if(_e===-1)break}let ue=T[_e];ue&&ue.connect($)}}let H=new D,re=new D;function oe(K,Z,$){H.setFromMatrixPosition(Z.matrixWorld),re.setFromMatrixPosition($.matrixWorld);let _e=H.distanceTo(re),ue=Z.projectionMatrix.elements,Be=$.projectionMatrix.elements,lt=ue[14]/(ue[10]-1),R=ue[14]/(ue[10]+1),Ke=(ue[9]+1)/ue[5],Me=(ue[9]-1)/ue[5],Ee=(ue[8]-1)/ue[0],me=(Be[8]+1)/Be[0],Ne=lt*Ee,he=lt*me,j=_e/(-Ee+me),xe=j*-Ee;if(Z.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(xe),K.translateZ(j),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ue[10]===-1)K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ie=lt+j,L=R+j,S=Ne-xe,O=he+(_e-xe),G=Ke*R/L*Ie,W=Me*R/L*Ie;K.projectionMatrix.makePerspective(S,O,G,W,Ie,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ve(K,Z){Z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let Z=K.near,$=K.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&($=m.depthFar)),P.near=M.near=b.near=Z,P.far=M.far=b.far=$,(F!==P.near||k!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,k=P.far),P.layers.mask=K.layers.mask|6,b.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let _e=K.parent,ue=P.cameras;ve(P,_e);for(let Be=0;Be<ue.length;Be++)ve(ue[Be],_e);ue.length===2?oe(P,b,M):P.projectionMatrix.copy(b.projectionMatrix),Ue(K,P,_e)};function Ue(K,Z,$){$===null?K.matrix.copy(Z.matrixWorld):(K.matrix.copy($.matrixWorld),K.matrix.invert(),K.matrix.multiply(Z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrixInverse.copy(Z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Sd*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(K){return c[K]};let He=null;function je(K,Z){if(f=Z.getViewerPose(u||r),x=Z,f!==null){let $=f.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let _e=!1;$.length!==P.cameras.length&&(P.cameras.length=0,_e=!0);for(let R=0;R<$.length;R++){let Ke=$[R],Me=null;if(h!==null)Me=h.getViewport(Ke);else{let me=p.getViewSubImage(d,Ke);Me=me.viewport,R===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let Ee=E[R];Ee===void 0&&(Ee=new va,Ee.layers.enable(R),Ee.viewport=new Nt,E[R]=Ee),Ee.matrix.fromArray(Ke.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Ke.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Me.x,Me.y,Me.width,Me.height),R===0&&(P.matrix.copy(Ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),_e===!0&&P.cameras.push(Ee)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let R=p.getDepthInformation($[0]);R&&R.isValid&&R.texture&&m.init(R,i.renderState)}if(ue&&ue.includes("camera-access")&&v){e.state.unbindTexture(),p=n.getBinding();for(let R=0;R<$.length;R++){let Ke=$[R].camera;if(Ke){let Me=c[Ke];Me||(Me=new Pu,c[Ke]=Me);let Ee=p.getCameraImage(Ke);Me.sourceTexture=Ee}}}}for(let $=0;$<T.length;$++){let _e=A[$],ue=T[$];_e!==null&&ue!==void 0&&ue.update(_e,Z,u||r)}He&&He(K,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}let it=new N1;it.setAnimationLoop(je),this.setAnimationLoop=function(K){He=K},this.dispose=function(){}}},Tr=new Pn,Z2=new Bt;function K2(t,e){function a(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function n(m,c){c.color.getRGB(m.fogColor.value,ax(t)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function i(m,c,g,_,y){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(m,c):c.isMeshToonMaterial?(s(m,c),p(m,c)):c.isMeshPhongMaterial?(s(m,c),f(m,c)):c.isMeshStandardMaterial?(s(m,c),d(m,c),c.isMeshPhysicalMaterial&&h(m,c,y)):c.isMeshMatcapMaterial?(s(m,c),x(m,c)):c.isMeshDepthMaterial?s(m,c):c.isMeshDistanceMaterial?(s(m,c),v(m,c)):c.isMeshNormalMaterial?s(m,c):c.isLineBasicMaterial?(r(m,c),c.isLineDashedMaterial&&o(m,c)):c.isPointsMaterial?l(m,c,g,_):c.isSpriteMaterial?u(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,a(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,a(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===wa&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,a(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===wa&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,a(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,a(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,a(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);let g=e.get(c),_=g.envMap,y=g.envMapRotation;_&&(m.envMap.value=_,Tr.copy(y),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),m.envMapRotation.value.setFromMatrix4(Z2.makeRotationFromEuler(Tr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,a(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,a(c.aoMap,m.aoMapTransform))}function r(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,a(c.map,m.mapTransform))}function o(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function l(m,c,g,_){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*g,m.scale.value=_*.5,c.map&&(m.map.value=c.map,a(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function u(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,a(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function f(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function p(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function d(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,a(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,a(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function h(m,c,g){m.ior.value=c.ior,c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,a(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,a(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,a(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,a(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,a(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===wa&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,a(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,a(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,a(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,a(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,a(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,a(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,a(c.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,c){c.matcap&&(m.matcap.value=c.matcap)}function v(m,c){let g=e.get(c).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function J2(t,e,a,n){let i={},s={},r=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,_){let y=_.program;n.uniformBlockBinding(g,y)}function u(g,_){let y=i[g.id];y===void 0&&(x(g),y=f(g),i[g.id]=y,g.addEventListener("dispose",m));let T=_.program;n.updateUBOMapping(g,T);let A=e.render.frame;s[g.id]!==A&&(d(g),s[g.id]=A)}function f(g){let _=p();g.__bindingPointIndex=_;let y=t.createBuffer(),T=g.__size,A=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,T,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function p(){for(let g=0;g<o;g++)if(r.indexOf(g)===-1)return r.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let _=i[g.id],y=g.uniforms,T=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,w=y.length;A<w;A++){let I=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,M=I.length;b<M;b++){let E=I[b];if(h(E,A,b,T)===!0){let P=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],k=0;for(let X=0;X<F.length;X++){let Y=F[X],ee=v(Y);typeof Y=="number"||typeof Y=="boolean"?(E.__data[0]=Y,t.bufferSubData(t.UNIFORM_BUFFER,P+k,E.__data)):Y.isMatrix3?(E.__data[0]=Y.elements[0],E.__data[1]=Y.elements[1],E.__data[2]=Y.elements[2],E.__data[3]=0,E.__data[4]=Y.elements[3],E.__data[5]=Y.elements[4],E.__data[6]=Y.elements[5],E.__data[7]=0,E.__data[8]=Y.elements[6],E.__data[9]=Y.elements[7],E.__data[10]=Y.elements[8],E.__data[11]=0):(Y.toArray(E.__data,k),k+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,P,E.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,_,y,T){let A=g.value,w=_+"_"+y;if(T[w]===void 0)return typeof A=="number"||typeof A=="boolean"?T[w]=A:T[w]=A.clone(),!0;{let I=T[w];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return T[w]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function x(g){let _=g.uniforms,y=0,T=16;for(let w=0,I=_.length;w<I;w++){let b=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,E=b.length;M<E;M++){let P=b[M],F=Array.isArray(P.value)?P.value:[P.value];for(let k=0,X=F.length;k<X;k++){let Y=F[k],ee=v(Y),H=y%T,re=H%ee.boundary,oe=H+re;y+=re,oe!==0&&T-oe<ee.storage&&(y+=T-oe),P.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=ee.storage}}}let A=y%T;return A>0&&(y+=T-A),g.__size=y,g.__cache={},this}function v(g){let _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=48,_.storage=48):g.isMatrix4?(_.boundary=64,_.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),_}function m(g){let _=g.target;_.removeEventListener("dispose",m);let y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),t.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function c(){for(let g in i)t.deleteBuffer(i[g]);r=[],i={},s={}}return{bind:l,update:u,dispose:c}}var Hh=class{constructor(e={}){let{canvas:a=u1(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;let x=new Uint32Array(4),v=new Int32Array(4),m=null,c=null,g=[],_=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=La;let A=0,w=0,I=null,b=-1,M=null,E=new Nt,P=new Nt,F=null,k=new Qe(0),X=0,Y=a.width,ee=a.height,H=1,re=null,oe=null,ve=new Nt(0,0,Y,ee),Ue=new Nt(0,0,Y,ee),He=!1,je=new Ko,it=!1,K=!1,Z=new Bt,$=new D,_e=new Nt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function lt(){return I===null?H:1}let R=n;function Ke(C,B){return a.getContext(C,B)}try{let C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"180"}`),a.addEventListener("webglcontextlost",le,!1),a.addEventListener("webglcontextrestored",Se,!1),a.addEventListener("webglcontextcreationerror",te,!1),R===null){let B="webgl2";if(R=Ke(B,C),R===null)throw Ke(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Me,Ee,me,Ne,he,j,xe,Ie,L,S,O,G,W,q,fe,ne,Ce,Te,ie,ge,Fe,Le,de,Ye;function U(){Me=new pR(R),Me.init(),Le=new X2(R,Me),Ee=new oR(R,Me,e,Le),me=new G2(R,Me),Ee.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),Ne=new xR(R),he=new I2,j=new q2(R,Me,me,he,Ee,Le,Ne),xe=new uR(y),Ie=new hR(y),L=new bw(R),de=new sR(R,L),S=new mR(R,L,Ne,de),O=new yR(R,S,L,Ne),ie=new vR(R,Ee,j),ne=new lR(he),G=new E2(y,xe,Ie,Me,Ee,de,ne),W=new K2(y,he),q=new D2,fe=new F2(Me),Te=new iR(y,xe,Ie,me,O,h,l),Ce=new H2(y,O,Ee),Ye=new J2(R,Ne,Ee,me),ge=new rR(R,Me,Ne),Fe=new gR(R,Me,Ne),Ne.programs=G.programs,y.capabilities=Ee,y.extensions=Me,y.properties=he,y.renderLists=q,y.shadowMap=Ce,y.state=me,y.info=Ne}U();let se=new _x(y,R);this.xr=se,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let C=Me.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Me.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(Y,ee,!1))},this.getSize=function(C){return C.set(Y,ee)},this.setSize=function(C,B,z=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=C,ee=B,a.width=Math.floor(C*H),a.height=Math.floor(B*H),z===!0&&(a.style.width=C+"px",a.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(Y*H,ee*H).floor()},this.setDrawingBufferSize=function(C,B,z){Y=C,ee=B,H=z,a.width=Math.floor(C*z),a.height=Math.floor(B*z),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(ve)},this.setViewport=function(C,B,z,V){C.isVector4?ve.set(C.x,C.y,C.z,C.w):ve.set(C,B,z,V),me.viewport(E.copy(ve).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Ue)},this.setScissor=function(C,B,z,V){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,B,z,V),me.scissor(P.copy(Ue).multiplyScalar(H).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(C){me.setScissorTest(He=C)},this.setOpaqueSort=function(C){re=C},this.setTransparentSort=function(C){oe=C},this.getClearColor=function(C){return C.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,z=!0){let V=0;if(C){let N=!1;if(I!==null){let ae=I.texture.format;N=ae===lh||ae===oh||ae===rh}if(N){let ae=I.texture.type,pe=ae===Bn||ae===Ps||ae===$o||ae===tl||ae===ih||ae===sh,be=Te.getClearColor(),ye=Te.getClearAlpha(),Pe=be.r,ke=be.g,Re=be.b;pe?(x[0]=Pe,x[1]=ke,x[2]=Re,x[3]=ye,R.clearBufferuiv(R.COLOR,0,x)):(v[0]=Pe,v[1]=ke,v[2]=Re,v[3]=ye,R.clearBufferiv(R.COLOR,0,v))}else V|=R.COLOR_BUFFER_BIT}B&&(V|=R.DEPTH_BUFFER_BIT),z&&(V|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",le,!1),a.removeEventListener("webglcontextrestored",Se,!1),a.removeEventListener("webglcontextcreationerror",te,!1),Te.dispose(),q.dispose(),fe.dispose(),he.dispose(),xe.dispose(),Ie.dispose(),O.dispose(),de.dispose(),Ye.dispose(),G.dispose(),se.dispose(),se.removeEventListener("sessionstart",Fn),se.removeEventListener("sessionend",Lx),Ns.stop()};function le(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=Ne.autoReset,B=Ce.enabled,z=Ce.autoUpdate,V=Ce.needsUpdate,N=Ce.type;U(),Ne.autoReset=C,Ce.enabled=B,Ce.autoUpdate=z,Ce.needsUpdate=V,Ce.type=N}function te(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Q(C){let B=C.target;B.removeEventListener("dispose",Q),Ae(B)}function Ae(C){qe(C),he.remove(C)}function qe(C){let B=he.get(C).programs;B!==void 0&&(B.forEach(function(z){G.releaseProgram(z)}),C.isShaderMaterial&&G.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,z,V,N,ae){B===null&&(B=ue);let pe=N.isMesh&&N.matrixWorld.determinant()<0,be=eC(C,B,z,V,N);me.setMaterial(V,pe);let ye=z.index,Pe=1;if(V.wireframe===!0){if(ye=S.getWireframeAttribute(z),ye===void 0)return;Pe=2}let ke=z.drawRange,Re=z.attributes.position,at=ke.start*Pe,vt=(ke.start+ke.count)*Pe;ae!==null&&(at=Math.max(at,ae.start*Pe),vt=Math.min(vt,(ae.start+ae.count)*Pe)),ye!==null?(at=Math.max(at,0),vt=Math.min(vt,ye.count)):Re!=null&&(at=Math.max(at,0),vt=Math.min(vt,Re.count));let Ft=vt-at;if(Ft<0||Ft===1/0)return;de.setup(N,V,be,z,ye);let wt,_t=ge;if(ye!==null&&(wt=L.get(ye),_t=Fe,_t.setIndex(wt)),N.isMesh)V.wireframe===!0?(me.setLineWidth(V.wireframeLinewidth*lt()),_t.setMode(R.LINES)):_t.setMode(R.TRIANGLES);else if(N.isLine){let De=V.linewidth;De===void 0&&(De=1),me.setLineWidth(De*lt()),N.isLineSegments?_t.setMode(R.LINES):N.isLineLoop?_t.setMode(R.LINE_LOOP):_t.setMode(R.LINE_STRIP)}else N.isPoints?_t.setMode(R.POINTS):N.isSprite&&_t.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))_t.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let De=N._multiDrawStarts,Ut=N._multiDrawCounts,rt=N._multiDrawCount,ka=ye?L.get(ye).bytesPerElement:1,Ir=he.get(V).currentProgram.getUniforms();for(let Ha=0;Ha<rt;Ha++)Ir.setValue(R,"_gl_DrawID",Ha),_t.render(De[Ha]/ka,Ut[Ha])}else if(N.isInstancedMesh)_t.renderInstances(at,Ft,N.count);else if(z.isInstancedBufferGeometry){let De=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ut=Math.min(z.instanceCount,De);_t.renderInstances(at,Ft,Ut)}else _t.render(at,Ft)};function bt(C,B,z){C.transparent===!0&&C.side===si&&C.forceSinglePass===!1?(C.side=wa,C.needsUpdate=!0,rc(C,B,z),C.side=Di,C.needsUpdate=!0,rc(C,B,z),C.side=si):rc(C,B,z)}this.compile=function(C,B,z=null){z===null&&(z=C),c=fe.get(z),c.init(B),_.push(c),z.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(c.pushLight(N),N.castShadow&&c.pushShadow(N))}),C!==z&&C.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(c.pushLight(N),N.castShadow&&c.pushShadow(N))}),c.setupLights();let V=new Set;return C.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ae=N.material;if(ae)if(Array.isArray(ae))for(let pe=0;pe<ae.length;pe++){let be=ae[pe];bt(be,z,N),V.add(be)}else bt(ae,z,N),V.add(ae)}),c=_.pop(),V},this.compileAsync=function(C,B,z=null){let V=this.compile(C,B,z);return new Promise(N=>{function ae(){if(V.forEach(function(pe){he.get(pe).currentProgram.isReady()&&V.delete(pe)}),V.size===0){N(C);return}setTimeout(ae,10)}Me.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let ft=null;function li(C){ft&&ft(C)}function Fn(){Ns.stop()}function Lx(){Ns.start()}let Ns=new N1;Ns.setAnimationLoop(li),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(C){ft=C,se.setAnimationLoop(C),C===null?Ns.stop():Ns.start()},se.addEventListener("sessionstart",Fn),se.addEventListener("sessionend",Lx),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,B,I),c=fe.get(C,_.length),c.init(B),_.push(c),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),je.setFromProjectionMatrix(Z,Dn,B.reversedDepth),K=this.localClippingEnabled,it=ne.init(this.clippingPlanes,K),m=q.get(C,g.length),m.init(),g.push(m),se.enabled===!0&&se.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&Jh(ae,B,-1/0,y.sortObjects)}Jh(C,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(re,oe),Be=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Be&&Te.addToRenderList(m,C),this.info.render.frame++,it===!0&&ne.beginShadows();let z=c.state.shadowsArray;Ce.render(z,C,B),it===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(c.setupLights(),B.isArrayCamera){let ae=B.cameras;if(N.length>0)for(let pe=0,be=ae.length;pe<be;pe++){let ye=ae[pe];Ex(V,N,C,ye)}Be&&Te.render(C);for(let pe=0,be=ae.length;pe<be;pe++){let ye=ae[pe];wx(m,C,ye,ye.viewport)}}else N.length>0&&Ex(V,N,C,B),Be&&Te.render(C),wx(m,C,B);I!==null&&w===0&&(j.updateMultisampleRenderTarget(I),j.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(y,C,B),de.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(c=_[_.length-1],it===!0&&ne.setGlobalState(y.clippingPlanes,c.state.camera)):c=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function Jh(C,B,z,V){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)c.pushLight(C),C.castShadow&&c.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||je.intersectsSprite(C)){V&&_e.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Z);let pe=O.update(C),be=C.material;be.visible&&m.push(C,pe,be,z,_e.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||je.intersectsObject(C))){let pe=O.update(C),be=C.material;if(V&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),_e.copy(C.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),_e.copy(pe.boundingSphere.center)),_e.applyMatrix4(C.matrixWorld).applyMatrix4(Z)),Array.isArray(be)){let ye=pe.groups;for(let Pe=0,ke=ye.length;Pe<ke;Pe++){let Re=ye[Pe],at=be[Re.materialIndex];at&&at.visible&&m.push(C,pe,at,z,_e.z,Re)}}else be.visible&&m.push(C,pe,be,z,_e.z,null)}}let ae=C.children;for(let pe=0,be=ae.length;pe<be;pe++)Jh(ae[pe],B,z,V)}function wx(C,B,z,V){let N=C.opaque,ae=C.transmissive,pe=C.transparent;c.setupLightsView(z),it===!0&&ne.setGlobalState(y.clippingPlanes,z),V&&me.viewport(E.copy(V)),N.length>0&&sc(N,B,z),ae.length>0&&sc(ae,B,z),pe.length>0&&sc(pe,B,z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ex(C,B,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[V.id]===void 0&&(c.state.transmissionRenderTarget[V.id]=new ai(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?el:Bn,minFilter:Us,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ae=c.state.transmissionRenderTarget[V.id],pe=V.viewport||E;ae.setSize(pe.z*y.transmissionResolutionScale,pe.w*y.transmissionResolutionScale);let be=y.getRenderTarget(),ye=y.getActiveCubeFace(),Pe=y.getActiveMipmapLevel();y.setRenderTarget(ae),y.getClearColor(k),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Be&&Te.render(z);let ke=y.toneMapping;y.toneMapping=Fi;let Re=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),c.setupLightsView(V),it===!0&&ne.setGlobalState(y.clippingPlanes,V),sc(C,z,V),j.updateMultisampleRenderTarget(ae),j.updateRenderTargetMipmap(ae),Me.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let vt=0,Ft=B.length;vt<Ft;vt++){let wt=B[vt],_t=wt.object,De=wt.geometry,Ut=wt.material,rt=wt.group;if(Ut.side===si&&_t.layers.test(V.layers)){let ka=Ut.side;Ut.side=wa,Ut.needsUpdate=!0,Ix(_t,z,V,De,Ut,rt),Ut.side=ka,Ut.needsUpdate=!0,at=!0}}at===!0&&(j.updateMultisampleRenderTarget(ae),j.updateRenderTargetMipmap(ae))}y.setRenderTarget(be,ye,Pe),y.setClearColor(k,X),Re!==void 0&&(V.viewport=Re),y.toneMapping=ke}function sc(C,B,z){let V=B.isScene===!0?B.overrideMaterial:null;for(let N=0,ae=C.length;N<ae;N++){let pe=C[N],be=pe.object,ye=pe.geometry,Pe=pe.group,ke=pe.material;ke.allowOverride===!0&&V!==null&&(ke=V),be.layers.test(z.layers)&&Ix(be,B,z,ye,ke,Pe)}}function Ix(C,B,z,V,N,ae){C.onBeforeRender(y,B,z,V,N,ae),C.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),N.onBeforeRender(y,B,z,V,C,ae),N.transparent===!0&&N.side===si&&N.forceSinglePass===!1?(N.side=wa,N.needsUpdate=!0,y.renderBufferDirect(z,B,V,N,C,ae),N.side=Di,N.needsUpdate=!0,y.renderBufferDirect(z,B,V,N,C,ae),N.side=si):y.renderBufferDirect(z,B,V,N,C,ae),C.onAfterRender(y,B,z,V,N,ae)}function rc(C,B,z){B.isScene!==!0&&(B=ue);let V=he.get(C),N=c.state.lights,ae=c.state.shadowsArray,pe=N.state.version,be=G.getParameters(C,N.state,ae,B,z),ye=G.getProgramCacheKey(be),Pe=V.programs;V.environment=C.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(C.isMeshStandardMaterial?Ie:xe).get(C.envMap||V.environment),V.envMapRotation=V.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Pe===void 0&&(C.addEventListener("dispose",Q),Pe=new Map,V.programs=Pe);let ke=Pe.get(ye);if(ke!==void 0){if(V.currentProgram===ke&&V.lightsStateVersion===pe)return Dx(C,be),ke}else be.uniforms=G.getUniforms(C),C.onBeforeCompile(be,y),ke=G.acquireProgram(be,ye),Pe.set(ye,ke),V.uniforms=be.uniforms;let Re=V.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Re.clippingPlanes=ne.uniform),Dx(C,be),V.needsLights=aC(C),V.lightsStateVersion=pe,V.needsLights&&(Re.ambientLightColor.value=N.state.ambient,Re.lightProbe.value=N.state.probe,Re.directionalLights.value=N.state.directional,Re.directionalLightShadows.value=N.state.directionalShadow,Re.spotLights.value=N.state.spot,Re.spotLightShadows.value=N.state.spotShadow,Re.rectAreaLights.value=N.state.rectArea,Re.ltc_1.value=N.state.rectAreaLTC1,Re.ltc_2.value=N.state.rectAreaLTC2,Re.pointLights.value=N.state.point,Re.pointLightShadows.value=N.state.pointShadow,Re.hemisphereLights.value=N.state.hemi,Re.directionalShadowMap.value=N.state.directionalShadowMap,Re.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Re.spotShadowMap.value=N.state.spotShadowMap,Re.spotLightMatrix.value=N.state.spotLightMatrix,Re.spotLightMap.value=N.state.spotLightMap,Re.pointShadowMap.value=N.state.pointShadowMap,Re.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=ke,V.uniformsList=null,ke}function Rx(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=sl.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Dx(C,B){let z=he.get(C);z.outputColorSpace=B.outputColorSpace,z.batching=B.batching,z.batchingColor=B.batchingColor,z.instancing=B.instancing,z.instancingColor=B.instancingColor,z.instancingMorph=B.instancingMorph,z.skinning=B.skinning,z.morphTargets=B.morphTargets,z.morphNormals=B.morphNormals,z.morphColors=B.morphColors,z.morphTargetsCount=B.morphTargetsCount,z.numClippingPlanes=B.numClippingPlanes,z.numIntersection=B.numClipIntersection,z.vertexAlphas=B.vertexAlphas,z.vertexTangents=B.vertexTangents,z.toneMapping=B.toneMapping}function eC(C,B,z,V,N){B.isScene!==!0&&(B=ue),j.resetTextureUnits();let ae=B.fog,pe=V.isMeshStandardMaterial?B.environment:null,be=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:xr,ye=(V.isMeshStandardMaterial?Ie:xe).get(V.envMap||pe),Pe=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,ke=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Re=!!z.morphAttributes.position,at=!!z.morphAttributes.normal,vt=!!z.morphAttributes.color,Ft=Fi;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ft=y.toneMapping);let wt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,_t=wt!==void 0?wt.length:0,De=he.get(V),Ut=c.state.lights;if(it===!0&&(K===!0||C!==M)){let Sa=C===M&&V.id===b;ne.setState(V,C,Sa)}let rt=!1;V.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Ut.state.version||De.outputColorSpace!==be||N.isBatchedMesh&&De.batching===!1||!N.isBatchedMesh&&De.batching===!0||N.isBatchedMesh&&De.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&De.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&De.instancing===!1||!N.isInstancedMesh&&De.instancing===!0||N.isSkinnedMesh&&De.skinning===!1||!N.isSkinnedMesh&&De.skinning===!0||N.isInstancedMesh&&De.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&De.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&De.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&De.instancingMorph===!1&&N.morphTexture!==null||De.envMap!==ye||V.fog===!0&&De.fog!==ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ne.numPlanes||De.numIntersection!==ne.numIntersection)||De.vertexAlphas!==Pe||De.vertexTangents!==ke||De.morphTargets!==Re||De.morphNormals!==at||De.morphColors!==vt||De.toneMapping!==Ft||De.morphTargetsCount!==_t)&&(rt=!0):(rt=!0,De.__version=V.version);let ka=De.currentProgram;rt===!0&&(ka=rc(V,B,N));let Ir=!1,Ha=!1,ol=!1,Pt=ka.getUniforms(),nn=De.uniforms;if(me.useProgram(ka.program)&&(Ir=!0,Ha=!0,ol=!0),V.id!==b&&(b=V.id,Ha=!0),Ir||M!==C){me.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pt.setValue(R,"projectionMatrix",C.projectionMatrix),Pt.setValue(R,"viewMatrix",C.matrixWorldInverse);let Ea=Pt.map.cameraPosition;Ea!==void 0&&Ea.setValue(R,$.setFromMatrixPosition(C.matrixWorld)),Ee.logarithmicDepthBuffer&&Pt.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Pt.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Ha=!0,ol=!0)}if(N.isSkinnedMesh){Pt.setOptional(R,N,"bindMatrix"),Pt.setOptional(R,N,"bindMatrixInverse");let Sa=N.skeleton;Sa&&(Sa.boneTexture===null&&Sa.computeBoneTexture(),Pt.setValue(R,"boneTexture",Sa.boneTexture,j))}N.isBatchedMesh&&(Pt.setOptional(R,N,"batchingTexture"),Pt.setValue(R,"batchingTexture",N._matricesTexture,j),Pt.setOptional(R,N,"batchingIdTexture"),Pt.setValue(R,"batchingIdTexture",N._indirectTexture,j),Pt.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&Pt.setValue(R,"batchingColorTexture",N._colorsTexture,j));let sn=z.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&ie.update(N,z,ka),(Ha||De.receiveShadow!==N.receiveShadow)&&(De.receiveShadow=N.receiveShadow,Pt.setValue(R,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(nn.envMap.value=ye,nn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&B.environment!==null&&(nn.envMapIntensity.value=B.environmentIntensity),Ha&&(Pt.setValue(R,"toneMappingExposure",y.toneMappingExposure),De.needsLights&&tC(nn,ol),ae&&V.fog===!0&&W.refreshFogUniforms(nn,ae),W.refreshMaterialUniforms(nn,V,H,ee,c.state.transmissionRenderTarget[C.id]),sl.upload(R,Rx(De),nn,j)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(sl.upload(R,Rx(De),nn,j),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Pt.setValue(R,"center",N.center),Pt.setValue(R,"modelViewMatrix",N.modelViewMatrix),Pt.setValue(R,"normalMatrix",N.normalMatrix),Pt.setValue(R,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Sa=V.uniformsGroups;for(let Ea=0,Qh=Sa.length;Ea<Qh;Ea++){let Fs=Sa[Ea];Ye.update(Fs,ka),Ye.bind(Fs,ka)}}return ka}function tC(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function aC(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,B,z){let V=he.get(C);V.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),he.get(C.texture).__webglTexture=B,he.get(C.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let z=he.get(C);z.__webglFramebuffer=B,z.__useDefaultFramebuffer=B===void 0};let nC=R.createFramebuffer();this.setRenderTarget=function(C,B=0,z=0){I=C,A=B,w=z;let V=!0,N=null,ae=!1,pe=!1;if(C){let ye=he.get(C);if(ye.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(R.FRAMEBUFFER,null),V=!1;else if(ye.__webglFramebuffer===void 0)j.setupRenderTarget(C);else if(ye.__hasExternalTextures)j.rebindTextures(C,he.get(C.texture).__webglTexture,he.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Re=C.depthTexture;if(ye.__boundDepthTexture!==Re){if(Re!==null&&he.has(Re)&&(C.width!==Re.image.width||C.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(C)}}let Pe=C.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(pe=!0);let ke=he.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ke[B])?N=ke[B][z]:N=ke[B],ae=!0):C.samples>0&&j.useMultisampledRTT(C)===!1?N=he.get(C).__webglMultisampledFramebuffer:Array.isArray(ke)?N=ke[z]:N=ke,E.copy(C.viewport),P.copy(C.scissor),F=C.scissorTest}else E.copy(ve).multiplyScalar(H).floor(),P.copy(Ue).multiplyScalar(H).floor(),F=He;if(z!==0&&(N=nC),me.bindFramebuffer(R.FRAMEBUFFER,N)&&V&&me.drawBuffers(C,N),me.viewport(E),me.scissor(P),me.setScissorTest(F),ae){let ye=he.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,z)}else if(pe){let ye=B;for(let Pe=0;Pe<C.textures.length;Pe++){let ke=he.get(C.textures[Pe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Pe,ke.__webglTexture,z,ye)}}else if(C!==null&&z!==0){let ye=he.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ye.__webglTexture,z)}b=-1},this.readRenderTargetPixels=function(C,B,z,V,N,ae,pe,be=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=he.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){me.bindFramebuffer(R.FRAMEBUFFER,ye);try{let Pe=C.textures[be],ke=Pe.format,Re=Pe.type;if(!Ee.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-V&&z>=0&&z<=C.height-N&&(C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+be),R.readPixels(B,z,V,N,Le.convert(ke),Le.convert(Re),ae))}finally{let Pe=I!==null?he.get(I).__webglFramebuffer:null;me.bindFramebuffer(R.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(C,B,z,V,N,ae,pe,be=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=he.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye)if(B>=0&&B<=C.width-V&&z>=0&&z<=C.height-N){me.bindFramebuffer(R.FRAMEBUFFER,ye);let Pe=C.textures[be],ke=Pe.format,Re=Pe.type;if(!Ee.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,at),R.bufferData(R.PIXEL_PACK_BUFFER,ae.byteLength,R.STREAM_READ),C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+be),R.readPixels(B,z,V,N,Le.convert(ke),Le.convert(Re),0);let vt=I!==null?he.get(I).__webglFramebuffer:null;me.bindFramebuffer(R.FRAMEBUFFER,vt);let Ft=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await c1(R,Ft,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,at),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ae),R.deleteBuffer(at),R.deleteSync(Ft),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,z=0){let V=Math.pow(2,-z),N=Math.floor(C.image.width*V),ae=Math.floor(C.image.height*V),pe=B!==null?B.x:0,be=B!==null?B.y:0;j.setTexture2D(C,0),R.copyTexSubImage2D(R.TEXTURE_2D,z,0,0,pe,be,N,ae),me.unbindTexture()};let iC=R.createFramebuffer(),sC=R.createFramebuffer();this.copyTextureToTexture=function(C,B,z=null,V=null,N=0,ae=null){ae===null&&(N!==0?(Wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=N,N=0):ae=0);let pe,be,ye,Pe,ke,Re,at,vt,Ft,wt=C.isCompressedTexture?C.mipmaps[ae]:C.image;if(z!==null)pe=z.max.x-z.min.x,be=z.max.y-z.min.y,ye=z.isBox3?z.max.z-z.min.z:1,Pe=z.min.x,ke=z.min.y,Re=z.isBox3?z.min.z:0;else{let sn=Math.pow(2,-N);pe=Math.floor(wt.width*sn),be=Math.floor(wt.height*sn),C.isDataArrayTexture?ye=wt.depth:C.isData3DTexture?ye=Math.floor(wt.depth*sn):ye=1,Pe=0,ke=0,Re=0}V!==null?(at=V.x,vt=V.y,Ft=V.z):(at=0,vt=0,Ft=0);let _t=Le.convert(B.format),De=Le.convert(B.type),Ut;B.isData3DTexture?(j.setTexture3D(B,0),Ut=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(j.setTexture2DArray(B,0),Ut=R.TEXTURE_2D_ARRAY):(j.setTexture2D(B,0),Ut=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let rt=R.getParameter(R.UNPACK_ROW_LENGTH),ka=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ir=R.getParameter(R.UNPACK_SKIP_PIXELS),Ha=R.getParameter(R.UNPACK_SKIP_ROWS),ol=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,wt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,wt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Pe),R.pixelStorei(R.UNPACK_SKIP_ROWS,ke),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Re);let Pt=C.isDataArrayTexture||C.isData3DTexture,nn=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let sn=he.get(C),Sa=he.get(B),Ea=he.get(sn.__renderTarget),Qh=he.get(Sa.__renderTarget);me.bindFramebuffer(R.READ_FRAMEBUFFER,Ea.__webglFramebuffer),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,Qh.__webglFramebuffer);for(let Fs=0;Fs<ye;Fs++)Pt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,he.get(C).__webglTexture,N,Re+Fs),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,he.get(B).__webglTexture,ae,Ft+Fs)),R.blitFramebuffer(Pe,ke,pe,be,at,vt,pe,be,R.DEPTH_BUFFER_BIT,R.NEAREST);me.bindFramebuffer(R.READ_FRAMEBUFFER,null),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(N!==0||C.isRenderTargetTexture||he.has(C)){let sn=he.get(C),Sa=he.get(B);me.bindFramebuffer(R.READ_FRAMEBUFFER,iC),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,sC);for(let Ea=0;Ea<ye;Ea++)Pt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,sn.__webglTexture,N,Re+Ea):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,sn.__webglTexture,N),nn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Sa.__webglTexture,ae,Ft+Ea):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Sa.__webglTexture,ae),N!==0?R.blitFramebuffer(Pe,ke,pe,be,at,vt,pe,be,R.COLOR_BUFFER_BIT,R.NEAREST):nn?R.copyTexSubImage3D(Ut,ae,at,vt,Ft+Ea,Pe,ke,pe,be):R.copyTexSubImage2D(Ut,ae,at,vt,Pe,ke,pe,be);me.bindFramebuffer(R.READ_FRAMEBUFFER,null),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else nn?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(Ut,ae,at,vt,Ft,pe,be,ye,_t,De,wt.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Ut,ae,at,vt,Ft,pe,be,ye,_t,wt.data):R.texSubImage3D(Ut,ae,at,vt,Ft,pe,be,ye,_t,De,wt):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ae,at,vt,pe,be,_t,De,wt.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ae,at,vt,wt.width,wt.height,_t,wt.data):R.texSubImage2D(R.TEXTURE_2D,ae,at,vt,pe,be,_t,De,wt);R.pixelStorei(R.UNPACK_ROW_LENGTH,rt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ka),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ir),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ha),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ol),ae===0&&B.generateMipmaps&&R.generateMipmap(Ut),me.unbindTexture()},this.initRenderTarget=function(C){he.get(C).__webglFramebuffer===void 0&&j.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?j.setTextureCube(C,0):C.isData3DTexture?j.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?j.setTexture2DArray(C,0):j.setTexture2D(C,0),me.unbindTexture()},this.resetState=function(){A=0,w=0,I=null,me.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),a.unpackColorSpace=st._getUnpackColorSpace()}};var tc=new D;function _n(t,e,a,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;tc.copy(e),tc[n]=0,tc.normalize();let u=.5*r/(r+o),f=1-tc.angleTo(t)/l;return Math.sign(tc[a])===1?f*u:o/(r+o)+u+u*(1-f)}var Gh=class t extends ni{constructor(e=1,a=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,a/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:a,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,u=new D,f=new D(e,a,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,x=p.length/6,v=new D,m=.5/r;for(let c=0,g=0;c<p.length;c+=3,g+=2)switch(l.fromArray(p,c),u.copy(l),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),p[c+0]=f.x*Math.sign(l.x)+u.x*s,p[c+1]=f.y*Math.sign(l.y)+u.y*s,p[c+2]=f.z*Math.sign(l.z)+u.z*s,d[c+0]=u.x,d[c+1]=u.y,d[c+2]=u.z,Math.floor(c/x)){case 0:v.set(1,0,0),h[g+0]=_n(v,u,"z","y",s,n),h[g+1]=1-_n(v,u,"y","z",s,a);break;case 1:v.set(-1,0,0),h[g+0]=1-_n(v,u,"z","y",s,n),h[g+1]=1-_n(v,u,"y","z",s,a);break;case 2:v.set(0,1,0),h[g+0]=1-_n(v,u,"x","z",s,e),h[g+1]=_n(v,u,"z","x",s,n);break;case 3:v.set(0,-1,0),h[g+0]=1-_n(v,u,"x","z",s,e),h[g+1]=1-_n(v,u,"z","x",s,n);break;case 4:v.set(0,0,1),h[g+0]=1-_n(v,u,"x","y",s,e),h[g+1]=1-_n(v,u,"y","x",s,a);break;case 5:v.set(0,0,-1),h[g+0]=_n(v,u,"x","y",s,e),h[g+1]=1-_n(v,u,"y","x",s,a);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:ki,sin:Vt,cos:Nn,max:Xh,min:G1,sqrt:Q2}=Math,bx=t=>Xh(0,G1(1,t)),Vi=t=>.5-.5*Nn(ki*bx(t)),Dt=(t,e=0,a=0,n=0)=>{let i=new Ii;return t.add(i),i.position.set(e,a,n),i},j2=new ku(1,22,16),$2=new ni,eD=new Gh(1,1,1,3,.18),Mx=new Map;function _a(t,e,a,n,i,s,r=1,o=r,l=r){Mx.has(a)||Mx.set(a,new Vu({color:a,roughness:a===Sn?.25:.72,metalness:a===Sn?.52:0}));let u=new za(e,Mx.get(a));return t.add(u),u.position.set(n,i,s),u.scale.set(r,o,l),u.castShadow=!0,u.receiveShadow=!0,u}var Oe=(t,e,...a)=>_a(t,j2,e,...a),jt=(t,e,...a)=>_a(t,$2,e,...a),Hi=(t,e,...a)=>_a(t,eD,e,...a),ac=(t,e,a,n)=>_a(t,new Hu(new Qo(n.map(i=>new D(...i))),16,a,8),e,0,0,0,1),wr=(t,e,a,n,i,s,r)=>_a(t,new Is(s,r,9,30),e,a,n,i,1),Os=16775923,tD=2365227,Sn=16758307;var Er=(...t)=>new D(...t),aD=Er(0,1,0);function qh(t,e,a){let n=_a(t,new Ou(a,1,6,14),e,0,0,0);return(i,s)=>{let r=s.clone().sub(i);n.position.lerpVectors(i,s,.5),n.scale.y=r.length()/(1+a),n.quaternion.setFromUnitVectors(aD,r.normalize())}}function nD(t,e,a,n){let i=Dt(t,e,a,n);for(let s of[-1,1]){let r=wr(i,Sn,s*.23,0,0,.212,.023);r.scale.y=.86,Oe(i,1451070,s*.23,0,.002,.214,.186,.047);for(let o of[0,1])Oe(i,6851751,s*.23-.09+o*.055,.05,.044,.012,.081-o*.031,.004).rotation.z=-.55;ac(i,Sn,.016,[[s*.43,.02,0],[s*.547,.045,-.12],[s*.58,.04,-.56]])}return ac(i,Sn,.018,[[-.065,.06,0],[0,.08,0],[.065,.06,0]]),i}function q1(t,e,a){let{animal:n,ears:i,skin:s,hair:r,shirt:o,hat:l,glasses:u,longHair:f}=e,p=Dt(t),d=Dt(p),h=Dt(d),x=Dt(h),v=Dt(x,0,1.21,.022),m=n?s:o,c=new Qe(s).multiplyScalar(.65).getHex(),g=n?s:2373211,_=_a(x,new Fu([[.04,-.12],[.25,-.105],[.35,-.05],[.366,.07],[.32,.36],[.346,.56],[.307,.64],[.16,.714],[.05,.717]].map(E=>new we(...E)),30),m,0,0,0,1);if(_.scale.z=.8,Oe(x,s,0,.727,0,.166,.224,.166),n)Oe(x,16768686,0,.255,.205,.24,.321,.101),wr(x,13514807,0,.62,0,.293,.061).rotation.x=ki/2,Oe(x,Sn,0,.51,.297,.089,.092,.048);else{wr(x,Os,0,.69,0,.192,.036).rotation.x=ki/2;for(let E=0;E<3;E++)Oe(x,Sn,0,.565-.081*E,.268,.023);Oe(x,g,0,-.056,0,.327,.147,.241),Hi(x,Os,.202,.32,.221,.13,.119,.046);for(let E of[-1,1])jt(x,o,.202,.33+E*.022,.248,.097,.009,.009)}Oe(v,s,0,0,0,.564,.576,.502),Oe(v,s,0,-.18,.08,.5,.405,.436);let y=[],T=[],A=[],w=[];if(!n){Oe(v,r,0,.26,-.068,.595,.431,.505),f&&(Oe(v,r,0,.652,-.247,.31),wr(v,Sn,0,.57,-.17,.209,.031).rotation.x=ki/2);for(let E=-4;E<=4;E++){let P=E*.117;Oe(v,r,P,.476-.34*P*P+.039*Nn(E),.28-.42*P*P,.155,.17+.033*Vt(E),.178).rotation.z=-.42}if(l){Oe(v,l,0,.5,-.048,.643,.354,.6);for(let E=0;E<3;E++)wr(v,l,0,.427+E*.1,0,.535-E*.021,.092).rotation.set(1.57,E%2?.21:-.18,0);Oe(v,Sn,0,.497,.605,.06,.089,.027)}}for(let E of[-1,1]){let P=Dt(v,E*(n?.414:.542),n?.397:-.079,0);P.rotation.z=-E*(n?.61:.14),i==="rabbit"&&(P.rotation.z=-E*.27);let F=i==="rabbit"?.51:n?.245:.142;Oe(P,s,0,n?F*.48:0,0,.129,F,.118),Oe(P,n?15307913:c,0,n?F*.48:0,.074,.084,F*.73,.054),["buffalo","goat"].includes(i)&&(ac(v,5257778,.085,[[E*.22,.4,0],[E*.37,.627,0],[E*.321,.797,0]]),_a(v,new yr(.087,.22,16),16700054,E*.287,.88,0,1).rotation.z=E*.34),!n&&f&&Oe(v,Sn,E*.594,-.215,.081,.045,.071,.04);let k=Dt(v,E*.214,.017,.456);Oe(k,c,0,0,-.019,.181,.205,.069),Oe(k,Os,0,0,0,.17,.191,.092);let X=Dt(k,0,-.007,.073);Oe(X,4597047,0,0,0,.106,.132,.045),Oe(X,12151083,0,-.021,.01,.099,.103,.041),Oe(X,1315366,0,0,.028,.083,.104,.037),Oe(X,Os,-.032,.04,.065,.031),Oe(X,Os,.038,-.04,.062,.013);let Y=ac(v,r,.032,[[-.142,0,0],[0,.048,.025],[.142,0,0]]);Y.position.set(E*.228,.24,.417),y.push({socket:k,gaze:X,brow:Y,d:E,ear:P}),w.push(Oe(v,n?s:15635316,E*.318,-.172,.423,.102,.04,.026));let ee=qh(x,m,.111),H=qh(x,s,.081),re=Dt(x);Oe(re,s,0,-.04,0,.104,.119,.079);for(let He=-1;He<=1;He++)Oe(re,s,He*.047,-.13,0,.033,.066-.008*Math.abs(He),.044);Oe(re,s,-E*.082,-.034,.038,.054,.072,.049),wr(re,Sn,0,.037,0,.085,.016).rotation.x=ki/2,T.push({d:E,sleeve:ee,fore:H,hand:re});let oe=qh(d,g,.139),ve=qh(d,g,.114),Ue=Dt(d);Hi(Ue,Os,0,.04,.04,.266,.08,.397),Hi(Ue,n?c:o,0,.108,.031,.26,.136,.371);for(let He=0;He<2;He++)jt(Ue,Os,0,.178,.046+He*.06,.136,.012,.025);A.push({d:E,thigh:oe,shin:ve,foot:Ue})}n&&Oe(v,16765600,0,-.237,.464,.288,.218,.14),Oe(v,n?tD:s,0,-.123,n?.602:.539,.092,.07,.072);let I=Dt(v,0,-.308,n?.607:.486);Oe(I,4723497,0,0,0,.16,.108,.027),Oe(I,16541311,0,-.045,.021,.096,.048,.014),Hi(I,Os,0,.05,.021,.21,.043,.017);let b=ac(v,5512745,.014,[[-.132,.03,-.012],[0,-.018,.015],[.132,.03,-.012]]);if(b.position.copy(I.position),u&&nD(v,0,.045,.611),e.chain)for(let E=-8;E<=8;E++){let P=E*.043;wr(x,Sn,P,.23+P*P*3,.309-P*P*1.6,.038,.012).rotation.y=E%2?.62:0}p.scale.setScalar(e.size);function M(E,P,F,k,X,Y,ee){let H=k==="run",re=H||k==="walk",oe=k==="dance",ve=k==="sit"?Vi(P*3):0,Ue=k==="fall"?bx((P-.22)*2):0,He=Ue*Ue*(1.55-.55*Ue),je=E*ki/(H?.27:oe?.31:.45),it=H?.41:.275,K=re?G1(Vi(P*6),Vi((1-P)*6)):0,Z=E*2.5+a*2.2,$=X==="laugh",_e=X==="angry",ue=["surprised","scared"].includes(X),Be=oe?.129*Vt(je):.026*Vt(Z),R=.914+((H?.083:.031)*K*Math.abs(Vt(je))+(oe?.059:0)*Math.abs(Nn(je)))-.378*ve+.013*Vt(Z);h.position.set(Be,R,0),d.rotation.z=-ee*1.49*He,d.position.y=He*.39+.055*Vt(bx((P-.72)*7)*ki),x.rotation.set(.14*K+.02*Nn(Z)+.065*ve,.117*Vt(je)*K,.044*Vt(Z)+.117*oe*Vt(je)),x.scale.y=1+.012*Nn(Z)+($?.034*Math.abs(Vt(E*21)):0),v.rotation.set(.041*Nn(Z)+.069*Y[0]+($?-.13:0),.162*Vt(Z*.76),.071*Vt(Z)+(ue?.082:0));let Ke=1-.963*Math.pow(Xh(0,Nn(E*2.32+a*3+1.8)),380);for(let{socket:Ne,brow:he,gaze:j,d:xe,ear:Ie}of y)Ne.scale.y=(He>.85?.06:Ke)*(_e?.76:ue?1.12:$?.6:1),j.position.x=.029*Vt(Z*.69),j.scale.setScalar(ue?.74:1),he.position.y=.226+(ue?.077:_e?-.065:.01*Vt(Z*2)),he.rotation.z=xe*(_e?.45:ue?-.31:.03),Ie.rotation.x=.083*Vt(Z*2+xe);w.forEach(Ne=>Ne.position.y=-.175+($||X==="happy"?.042:0));let[Me,Ee,me]=Y;I.visible=Me>.075||ue||$,I.scale.set(1-.44*Ee+.27*me+($?.2:0),.096+Me*.97+(ue?.39:0)+($?.65*Math.abs(Vt(17*E)):0),1),b.visible=!I.visible,b.scale.y=_e?-.78:X==="happy"?1.48:.72;for(let{d:Ne,sleeve:he,fore:j,hand:xe}of T){let Ie=(k==="wave"||Me>.08)&&Ne===1,L=ue||Ue>0?1:oe?.65+.28*Vt(je*Ne):Ie?.81+.085*Nn(E*9):.076,S=Er(.314*Ne,.551,0),O=L*1.97,G=S.clone().add(Er(Ne*.35*Vt(O),-.35*Nn(O),-Ne*.22*K*Vt(je))),W=G.clone().add(Er(Ne*(.09+.095*Nn(Z*3)*L),-.306+.615*L,.102+Ne*.057*K*Vt(je)+.14*ve));he(S,G),j(G,W),xe.position.copy(W),xe.rotation.z=Ne*(L*ki+.1)}for(let{d:Ne,thigh:he,shin:j,foot:xe}of A){let Ie=je+(Ne>0?0:ki),L=Xh(0,Vt(Ie))**2,S=Er(Ne*(.185+.099*oe),.135+L*K*(H?.29:.127)+oe*.066*L,-Nn(Ie)*it*K+ve*.36),O=Er(Ne*.17+Be,R,0),G=S.clone().sub(O),W=Er(0,1,-G.y/(G.z||.001));W.set(0,G.z,-G.y).normalize();let q=O.clone().lerp(S,.5).addScaledVector(W,Q2(Xh(0,.414**2-G.lengthSq()*.25)));he(O,q),j(q,S),xe.position.copy(S),xe.position.y-=.135,xe.rotation.y=.14*Ne}}return{root:p,head:v,pose:M}}function X1(t){let{sin:e,cos:a,PI:n,min:i,max:s}=Math,{w:r,h:o,fps:l,styles:u,seed:f,genre:p,tea:d}=t,h=new Hh({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});h.setSize(r,o),h.shadowMap.enabled=!0,h.shadowMap.type=Wd;let x=document.createElement("canvas");x.width=r,x.height=o;let v=x.getContext("2d"),m=document.createElement("canvas");m.width=r,m.height=o;let c=m.getContext("2d"),g=new Iu,_=new va(32,r/o,.1,70),y=new jo(16770227,2.28);y.position.set(-4,8,5),y.castShadow=!0,Object.assign(y.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.2,far:21}),y.shadow.mapSize.set(1024,1024),y.shadow.normalBias=.016,y.shadow.bias=-3e-4;let T=new jo(16766341,3.1);T.position.set(3,4,-4);let A=new Xu(16775407,16766397,1.73);g.add(y,T,A);let w=f||1;function I(){return w=Math.imul(1664525,w)+1013904223>>>0,w/4294967296}let b=u.map((Z,$)=>q1(g,Z,$)),M,E,P,F,k,X,Y,ee,H,re,oe=document.createElement("canvas");oe.width=8,oe.height=256;let ve=new Du(oe);ve.colorSpace=La;function Ue(Z){if(M&&(g.remove(M),M.traverse(j=>{j.userData.unique&&j.geometry.dispose()})),M=Dt(g),E=Dt(M),P=[],H=[],d){let j=Dt(M,0,0,.55);Hi(j,9650984,0,.92,0,1.31,.13,.72);for(let L of[-.51,.51])for(let S of[-.24,.24])jt(j,7485990,L,.45,S,.105,.9,.105);let xe=Dt(j,-.24,1,0);Oe(xe,16773091,0,.01,0,.22,.025,.22),_a(xe,new Bi(.155,.113,.237,32),1946801,0,.143,0,1),_a(xe,new Is(.083,.023,10,30),1946801,-.164,.161,0,1),Oe(xe,9716767,0,.265,0,.143,.009,.143),_a(xe,new Is(.15,.013,9,32),16775920,0,.265,0,1).rotation.x=n/2;let Ie=Dt(j,.29,1,0);_a(Ie,new Bi(.194,.14,.295,24),14505255,0,.147,0,1),_a(Ie,new Bi(.216,.21,.056,24),16156225,0,.28,0,1),Oe(Ie,5251603,0,.316,0,.182,.019,.182);for(let L=-1;L<=1;L++){let S=Dt(Ie,0,.31,0);S.rotation.z=L*.538;let O=L===0?.54:.392;Oe(S,4359977,0,O/2,0,.019,O/2,.019),Oe(S,6336306,.057,.172,.015,.056,.14,.027).rotation.z=-.68;for(let G=0;G<8;G++)Oe(S,16759564,.078*a(G*n/4),O+.078*e(G*n/4),0,.05,.05,.031);Oe(S,8402465,0,O,.025,.067)}}w=f+13;let $=Z.environment==="forest",_e=Z.environment==="village",ue=Z.environment==="city",Be=Z.environment==="school",lt=Z.environment==="beach",R=p==="horror"||Z.night,Ke=oe.getContext("2d"),Me=Ke.createLinearGradient(0,0,0,256);Me.addColorStop(0,R?"#131038":"#48b9ec"),Me.addColorStop(.75,R?"#475384":"#ffebc2"),Ke.fillStyle=Me,Ke.fillRect(0,0,8,256),ve.needsUpdate=!0,g.background=ve,g.fog=new Eu(R?3753064:16772041,R?.072:.043),y.color.set(R?9674495:16772047),y.intensity=R?1.34:2.2,A.color.set(R?8297704:16775679),A.intensity=R?.83:1.62,T.color.set(R?8645119:16766101);let Ee=jt(M,lt?16237175:$?8894545:ue?8753835:15052144,0,-.11,0,50,.21,45);if(Ee.castShadow=!1,!lt){jt(M,ue?7696251:15317371,0,-.02,0,40,.04,4);for(let j=0;j<108;j++){let xe=I()*22-11,Ie=I()*7-3;Oe(M,j%2?14194519:16765075,xe,.002,Ie,.01+.078*I(),.004,.028).castShadow=!1}}for(let j=0;j<14;j++)Oe(E,lt?2141900:5809005,j*2.7-17,lt?-1:0,-14,4,lt?1.7:2+I()*3,3),Oe(E,16775140,j*2.4-16,5.47+I()*2,-14,1.74,.47,.55);if(lt&&jt(E,3191499,0,.29,-8,38,.52,9),!$&&!lt)for(let j=-3;j<=3;j++){let xe=Dt(E,j*3.3,0,-6.65+I()),Ie=ue?3.8+I()*5:Be?3.62:2.7+I()*.85,L=[16169309,3647921,16745057,16767122,8894959][(j+5)%5];if(jt(xe,L,0,Ie/2,0,3.1,Ie,2),jt(xe,16773838,0,Ie-.09,0,3.24,.15,2.13),_e){for(let S of[-1,1])jt(xe,11354667,S*.78,Ie+.28,0,1.95,.155,2.56).rotation.z=-S*.455;for(let S=-8;S<=8;S++)jt(xe,15097652,S*.207,Ie+.76-Math.abs(S)*.101,0,.085,.09,2.56)}Hi(xe,6567723,0,.96,1,.816,1.94,.16),Oe(xe,16101943,.235,.94,1.1,.053);for(let S of[-1,1])for(let O=1.44;O<Ie-.44;O+=1.6)jt(xe,16773318,S*.967,O,1,.8,1.02,.09),jt(xe,R?16757061:1921375,S*.967,O,1.06,.659,.84,.065),jt(xe,16638886,S*.967,O,1.1,.061,.85,.055)}if(Be){jt(E,7683623,0,2,-3.5,5.04,2.67,.16),jt(E,1529934,0,2,-3.39,4.87,2.49,.14);for(let j=0;j<3;j++)jt(E,15657678,-1,2.64-.31*j,-3.3,1.5-j*.277,.034,.026)}for(let j=0;j<($?17:7);j++){let xe=(j%2?1:-1)*(2.2+I()*6),Ie=Dt(E,xe,0,-2.6-I()*5);_a(Ie,new Bi(.096,.203,3.7,9),8275754,0,1.85,0,1);let L=Dt(Ie,0,3,0);P.push(L);for(let S=0;S<6;S++)Oe(L,[4165962,8435009,3507299][S%3],a(S*1.2)*.63,I(),e(S*1.2)*.57,.81,.93,.85)}if(_e||$)for(let j=0;j<92;j++){let xe=I()*17-8.5,Ie=-2-I();Oe(E,j%2?6655794:9616709,xe,.13,Ie,.072,.18+I()*.25,.074).rotation.z=I()-.5,j%4===0&&Oe(E,16759340,xe,.39,Ie,.097)}if(ue||Be||_e)for(let j=0;j<3;j++){let xe=Dt(E,(j-1)*3+.65,0,-3.95);Oe(xe,12083768,0,1.44,0,.242),Oe(xe,3481123,0,1.56,-.061,.26,.19,.25),Hi(xe,[15166517,2131587,8541312][j],0,.878,0,.52,.792,.32);for(let Ie of[-1,1])jt(xe,3228498,Ie*.121,.29,0,.16,.57,.2);H.push(xe)}if(_e)for(let j=-20;j<=20;j++){let xe=_a(E,new yr(.164,.38,3),[15084098,16754986,1152404][Math.abs(j)%3],j*.347,3.38-.27*a(j*.52),-3.4,1);xe.rotation.z=n}ee=Dt(M),Hi(ee,9458486,0,.383,-.138,.98,.13,.67);for(let j of[-1,1])jt(ee,6369315,j*.372,.18,-.121,.104,.36,.412);let me=Z.rain,Ne=new da,he=[];for(let j=0;j<(me?460:52);j++)he.push(I()*13-6.5,I()*7,-I()*6+1);Ne.setAttribute("position",new ht(he,3)),F=new Ru(Ne,new Jo({color:me?11720955:16770200,size:me?.042:.027,transparent:!0,opacity:.72})),F.userData.unique=!0,M.add(F)}let He=0,je=-1;return{begin:Z=>{k=Z,Ue(Z),X=Z.primary,Y=b.map(($,_e)=>_e).filter($=>$!==X).slice(0,r<o?1:2),He=X,je=-1},draw:Z=>{let $=k,_e=Z/l,ue=_e/$.seconds,Be=$.start+_e,lt=$.lines.find(W=>W.start<=_e&&_e<W.end),R=lt?.actor??X,Ke=["run","walk"].includes($.action),Me=$.action==="fall",Ee=$.action==="sit",me=$.camera!=="face"&&(Me||Ke||Ee||$.action==="dance"||/wide|full/i.test($.camera)),Ne=/reaction|zoom|face/i.test($.camera),he=r<o?.825:1.28,j=W=>d&&b.length===2?W===0?-1.24-(Ke?1.14*(1-Vi(1.4*ue)):0):1.22:W===X?Ke?(ue-.5)*i(3.4,$.seconds*($.action==="run"?1.84:1.04)):Y.length&&!Me?-he:0:he*(Y.indexOf(W)===1?-1.85:1.1);b.forEach(({root:W,pose:q},fe)=>{if(W.visible=fe===X||fe===R||Y.includes(fe),!W.visible)return;let ne=fe===X,Ce=ne?$.action:"idle",Te=R===fe?lt?.emotion||$.emotion:Ne?"surprised":"calm";W.position.set(j(fe),0,ne?0:Ke||Me?-1.66:-.37),W.rotation.y=ne?Ke?1.17:Y.length?.227:0:-.319,d&&(W.rotation.y=fe===0?.31:-.29,W.position.z=0,Me&&!ne&&(Te="laugh")),q(Be,ue,$.seconds,Ce,Te,fe===lt?.actor?lt.mouth[Math.floor((_e-lt.start)*l)]||[0,0,0]:[0,0,0],1)}),ee.visible=Ee,ee.position.x=j(X),P.forEach((W,q)=>W.rotation.z=.039*e(Be*1.86+q)),H.forEach((W,q)=>{W.rotation.y=.31*e(Be+q),W.position.y=.018*a(Be*3+q)});let xe=F.geometry.attributes.position;for(let W=0;W<xe.count;W++)xe.setY(W,(xe.getY(W)+7-($.rain?5.8:.145)/l)%7),xe.setX(W,xe.getX(W)+.15*e(Be+W)/l);xe.needsUpdate=!0;let Ie=me?X:R;je<0&&(He=j(Ie)),He+=(j(Ie)-He)*(Ke?.39:.22),je=Z;let L=me?s(d&&Me?5.44:3.96,Me?4.03/(r/o):2.2/(r/o)):s(2.37,1.82/(r/o)),S=(Ne?.223:.057)*Vi(_e*3.6),O=d&&me?Me?1.02*Vi(ue*1.52):Ke?-.41:0:He+(Me?1.06*Vi(ue*1.52):0),G=(me?1.53:2.02)*u[Ie].size-(Me?.11*Vi(ue*1.4):0);if(_.position.set(O+.265*e(Be*.65),G+.19,L/.573*(1-S)),_.lookAt(O,G,0),me)h.render(g,_),c.drawImage(h.domElement,0,0);else{b.forEach(fe=>fe.root.layers.set(0)),M.visible=!0;let W=b.map(fe=>fe.root.visible);b.forEach(fe=>fe.root.visible=!1),h.render(g,_),c.filter="blur("+s(1.35,o/300)+"px)",c.drawImage(h.domElement,-4,-4,r+8,o+8),c.filter="none",b.forEach((fe,ne)=>fe.root.visible=W[ne]);let q=g.background;g.background=null,M.visible=!1,h.setClearColor(0,0),h.render(g,_),c.drawImage(h.domElement,0,0),M.visible=!0,g.background=q}return v.globalAlpha=Z>0&&(Ke||Me)?.87:1,v.drawImage(m,0,0),v.globalAlpha=1,x},dispose(){h.dispose(),h.forceContextLoss()}}}var Yh=Rr(Pr());var W1=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),iD=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase()),Cx=t=>{let e=iD(t);return e.charAt(0).toUpperCase()+e.slice(1)},Wh=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim(),Y1=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var nc=Rr(Pr());var Z1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var K1=(0,nc.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:n,className:i="",children:s,iconNode:r,...o},l)=>(0,nc.createElement)("svg",{ref:l,...Z1,width:e,height:e,stroke:t,strokeWidth:n?Number(a)*24/Number(e):a,className:Wh("lucide",i),...!s&&!Y1(o)&&{"aria-hidden":"true"},...o},[...r.map(([u,f])=>(0,nc.createElement)(u,f)),...Array.isArray(s)?s:[s]]));var Zh=(t,e)=>{let a=(0,Yh.forwardRef)(({className:n,...i},s)=>(0,Yh.createElement)(K1,{ref:s,iconNode:e,className:Wh(`lucide-${W1(Cx(t))}`,`lucide-${t}`,n),...i}));return a.displayName=Cx(t),a};var sD=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],ic=Zh("download",sD);var rD=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],Bs=Zh("wand-sparkles",rD);var Ge=Rr(Tx(),1),uD=`Tara: \u0928\u092E\u0938\u094D\u0924\u0947! \u0906\u091C \u0939\u092E \u092A\u093E\u0930\u094D\u0915 \u092E\u0947\u0902 \u0939\u0948\u0902\u0964
Tara dances in the park.
Ravi: Wow! \u0915\u094D\u092F\u093E \u0921\u093E\u0902\u0938 \u0939\u0948!`,Ax=(t,e,a)=>Object.entries(e).find(([,n])=>n.test(t))?.[0]||a;function cD(t){let e=[],a=[],n=0,i="village",s=t.split(/\n+/).map(r=>r.trim()).filter(Boolean).map(r=>{let o=r.match(/^([^:：]{1,32})[:：]\s*(.+)/),l=o?.[1]||e.find(x=>r.toLowerCase().includes(x.toLowerCase()))||r.match(/^([A-Z][a-z]+) (?:walks|runs|dances|falls|sits|waves)/)?.[1]||e[0]||"Lead";if(!e.includes(l)){e.push(l);let x=a.length;a.push({skin:[14325103,10904647,15907212][x%3],hair:3153186,shirt:[36502,14962729,7886283,14000427][x%4],longHair:/tara|meera|riya|priya|तारा|रिया/i.test(l),size:1,glasses:/glasses|चश्मा/i.test(r)})}let u=e.indexOf(l),f=Ax(r,{dance:/danc|naach|नाच|डांस/i,run:/\brun|daud|दौड़|भाग/i,walk:/walk|chal|चल/i,fall:/fall|गिर|faint/i,sit:/\bsit|बैठ/i,wave:/wave|hello|नमस्ते/i},"idle"),p=Ax(r,{angry:/angry|gussa|गुस्स/i,laugh:/laugh|haha|हंस|हँस/i,surprised:/wow|अरे|\?/i,scared:/scared|डर/i},"happy");i=Ax(r,{forest:/forest|park|जंगल|पार्क/i,school:/school|स्कूल/i,beach:/beach|समुद्र/i,city:/city|शहर/i,village:/village|gaon|गाँव/i},i);let d=Math.max(f==="dance"?4:2,Math.ceil(r.split(/\s+/).length/2.6)),h={primary:u,action:f,emotion:p,environment:i,start:n,seconds:d,night:/night|रात/i.test(r),rain:/rain|baarish|बारिश/i.test(r),camera:/zoom/i.test(r)?"face":o?"close":"wide",lines:[],text:r};return n+=d,h});if(!s.length||n>120||a.length>6)throw Error("Use a script up to 2 minutes with up to 6 characters.");return{shots:s,styles:a,total:n}}function fD(t,e,a,n){t.font="600 "+Math.round(Math.min(e,a)*.046)+"px sans-serif";let i=[""];for(let r of n.split(/\s+/)){let o=(i.at(-1)+" "+r).trim();t.measureText(o).width>e*.88?i.push(r):i[i.length-1]=o}let s=Math.round(Math.min(e,a)*.068);t.textAlign="center",t.fillStyle="#080715cf",t.fillRect(0,a-i.length*s-24,e,i.length*s+24),t.fillStyle="white",i.forEach((r,o)=>t.fillText(r,e/2,a-(i.length-o-1)*s-18,e*.94))}async function dD(t,e,a,n,i){let{shots:s,styles:r,total:o}=cD(t),[l,u]=e==="9:16"?[360,640]:e==="1:1"?[480,480]:[640,360],f=20;if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw Error("Video export ke liye Chrome ya Edge kholein.");let p=X1({styles:r,w:l,h:u,fps:f,seed:42,genre:"story"}),d=document.createElement("canvas");d.width=l,d.height=u;let h=d.getContext("2d"),x=d.captureStream(f),v,m,c;try{if(a){v=new AudioContext,await v.resume();let A=v.createMediaStreamDestination();c=v.createBufferSource(),c.buffer=await v.decodeAudioData(await(await fetch("./bright.wav",{signal:i})).arrayBuffer()),c.loop=!0;let w=v.createGain();w.gain.value=.32,c.connect(w).connect(A),x.addTrack(A.stream.getAudioTracks()[0])}let g=["video/mp4;codecs=avc1.42E01E"+(a?",mp4a.40.2":""),"video/mp4","video/webm"].find(A=>MediaRecorder.isTypeSupported(A));if(!g)throw Error("Is browser mein video export available nahi hai.");m=new MediaRecorder(x,{mimeType:g,videoBitsPerSecond:24e5});let _=[];m.ondataavailable=A=>{A.data.size&&_.push(A.data)};let y=new Promise(A=>m.onstop=A),T=!1;m.onerror=()=>{T=!0};for(let A of s){p.begin(A);let w=0,I;do{if(i.throwIfAborted(),h.drawImage(p.draw(w),0,0),fD(h,l,u,A.text),!I){if(T)throw Error("Recording failed.");m.state==="inactive"&&(m.start(),c?.start()),I=performance.now()}let b=(performance.now()-I)/1e3;if(n(Math.min(99,Math.floor(100*(A.start+b)/o))),T)throw Error("Video export failed. Try Chrome or Edge.");await new Promise(M=>setTimeout(M,Math.max(1,(w+1)*1e3/f-(performance.now()-I)))),w=Math.max(w+1,Math.floor((performance.now()-I)*f/1e3))}while(w<A.seconds*f)}if(m.stop(),await y,!_.length||T)throw Error("Try Chrome or Edge for video export.");return{url:URL.createObjectURL(new Blob(_,{type:m.mimeType})),ext:m.mimeType.includes("mp4")?"mp4":"webm"}}finally{m?.state==="recording"&&m.stop(),x.getTracks().forEach(g=>g.stop()),v?.close(),p.dispose()}}function hD(){let[t,e]=(0,Mn.useState)(""),[a,n]=(0,Mn.useState)("16:9"),[i,s]=(0,Mn.useState)(!0),[r,o]=(0,Mn.useState)(null),[l,u]=(0,Mn.useState)(""),[f,p]=(0,Mn.useState)(null),d=(0,Mn.useRef)(),h=(0,Mn.useRef)();(0,Mn.useEffect)(()=>()=>{r&&URL.revokeObjectURL(r.url)},[r]);let x=f!==null;async function v(m){if(m.preventDefault(),!x){p(0),u(""),d.current=new AbortController;try{o(await dD(t,a,i,p,d.current.signal))}catch(c){c.name!=="AbortError"&&u(c.message)}finally{p(null)}}}return(0,Ge.jsxs)(Ge.Fragment,{children:[(0,Ge.jsxs)("header",{children:[(0,Ge.jsxs)("strong",{children:[(0,Ge.jsx)("em",{children:"V"}),"Vikas Vision ",(0,Ge.jsx)("span",{children:"AI"})]}),(0,Ge.jsx)("small",{children:"Cartoon Studio"})]}),(0,Ge.jsx)("main",{className:"quick publicStudio",children:(0,Ge.jsxs)("section",{children:[r?(0,Ge.jsx)("video",{controls:!0,playsInline:!0,src:r.url}):(0,Ge.jsx)("div",{className:"scenery"}),(0,Ge.jsxs)("form",{onSubmit:v,children:[r&&(0,Ge.jsxs)(Ge.Fragment,{children:[(0,Ge.jsxs)("a",{className:"primary",href:r.url,download:"Vikas-Vision."+r.ext,children:[(0,Ge.jsx)(ic,{}),"Download ",r.ext.toUpperCase()]}),(0,Ge.jsx)("button",{type:"button",onClick:()=>h.current.focus(),children:"Kuch change karna hai? Script badlein"})]}),(0,Ge.jsxs)("fieldset",{disabled:x,children:[(0,Ge.jsxs)("div",{className:"row",children:[(0,Ge.jsx)("h1",{children:"Apna video banayein"}),(0,Ge.jsx)("button",{type:"button",onClick:()=>e(uD),children:"Try example"})]}),(0,Ge.jsx)("textarea",{ref:h,"aria-label":"Script",maxLength:4e3,required:!0,placeholder:`Har scene nayi line par likhein\u2026
Tara waves in a park.
Ravi dances in the rain.`,value:t,onChange:m=>e(m.target.value)}),(0,Ge.jsxs)("div",{className:"row",children:[(0,Ge.jsxs)("label",{children:["Format",(0,Ge.jsxs)("select",{value:a,onChange:m=>n(m.target.value),children:[(0,Ge.jsx)("option",{value:"16:9",children:"Wide \xB7 16:9"}),(0,Ge.jsx)("option",{value:"9:16",children:"Shorts \xB7 9:16"}),(0,Ge.jsx)("option",{value:"1:1",children:"Square \xB7 1:1"})]})]}),(0,Ge.jsxs)("label",{className:"tick",children:[(0,Ge.jsx)("input",{type:"checkbox",checked:i,onChange:m=>s(m.target.checked)}),"Music"]})]})]}),x?(0,Ge.jsxs)(Ge.Fragment,{children:[(0,Ge.jsx)("progress",{value:f,max:100}),(0,Ge.jsxs)("div",{className:"row",children:["Rendering ",f,"% \xB7 Tab khula rakhein",(0,Ge.jsx)("button",{type:"button",onClick:()=>d.current.abort(),children:"Stop"})]})]}):(0,Ge.jsxs)("button",{className:"primary",disabled:!t.trim(),children:[(0,Ge.jsx)(Bs,{}),r?"Regenerate video":"Generate video"]}),l&&(0,Ge.jsx)("div",{role:"alert",children:l}),(0,Ge.jsxs)("small",{children:["Browser edition \xB7 3D cartoons, captions and music.",(0,Ge.jsx)("br",{}),"AI photo animation and voiceover require the desktop server."]})]})]})})]})}(0,$1.createRoot)(document.getElementById("root")).render((0,Ge.jsx)(hD,{}));
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/download.js:
lucide-react/dist/esm/icons/wand-sparkles.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.513.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
