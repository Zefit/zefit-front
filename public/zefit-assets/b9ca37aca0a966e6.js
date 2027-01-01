(function(){const original=location.pathname.replace(/\/+$/, "")||"/";const path=original.replace(/\/content\/(lab_dx|foundry)$/,"/content/biofoundry");if(path!=="/"&&["/","/en","/content/ai_platform/NeuroFIT","/en/content/ai_platform/NeuroFIT","/content/ai_platform/AcuteFIT","/en/content/ai_platform/AcuteFIT","/content/biofoundry","/en/content/biofoundry","/content/company","/en/content/company","/content/zebrafish","/en/content/zebrafish","/content/history","/en/content/history","/content/contact","/en/content/contact","/requests","/en/requests","/status","/en/status","/content/privacy","/en/content/privacy","/content/provision","/en/content/provision","/notice","/en/notice","/news","/en/news","/content/service/Overview","/en/content/service/Overview","/content/service/CNS_FIT","/en/content/service/CNS_FIT","/content/service/Meta_FIT","/en/content/service/Meta_FIT","/content/service/Onco_FIT","/en/content/service/Onco_FIT","/content/service/Gene_FIT","/en/content/service/Gene_FIT","/content/service/Tox_FIT","/en/content/service/Tox_FIT"].includes(path))history.replaceState(null,"","/"+location.search+(location.hash.startsWith("#/")?location.hash:"#"+path+location.hash));})();
(()=>{var wg=Object.create;var lu=Object.defineProperty;var Ag=Object.getOwnPropertyDescriptor;var Sg=Object.getOwnPropertyNames;var Ng=Object.getPrototypeOf,Tg=Object.prototype.hasOwnProperty;var rt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Eg=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Sg(t))!Tg.call(e,i)&&i!==n&&lu(e,i,{get:()=>t[i],enumerable:!(a=Ag(t,i))||a.enumerable});return e};var K=(e,t,n)=>(n=e!=null?wg(Ng(e)):{},Eg(t||!e||!e.__esModule?lu(n,"default",{value:e,enumerable:!0}):n,e));var _u=rt(C=>{"use strict";var nr=Symbol.for("react.transitional.element"),Cg=Symbol.for("react.portal"),kg=Symbol.for("react.fragment"),Dg=Symbol.for("react.strict_mode"),Mg=Symbol.for("react.profiler"),Og=Symbol.for("react.consumer"),jg=Symbol.for("react.context"),Ug=Symbol.for("react.forward_ref"),Rg=Symbol.for("react.suspense"),Bg=Symbol.for("react.memo"),pu=Symbol.for("react.lazy"),qg=Symbol.for("react.activity"),ru=Symbol.iterator;function Hg(e){return e===null||typeof e!="object"?null:(e=ru&&e[ru]||e["@@iterator"],typeof e=="function"?e:null)}var du={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},fu=Object.assign,mu={};function Ln(e,t,n){this.props=e,this.context=t,this.refs=mu,this.updater=n||du}Ln.prototype.isReactComponent={};Ln.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ln.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function gu(){}gu.prototype=Ln.prototype;function ar(e,t,n){this.props=e,this.context=t,this.refs=mu,this.updater=n||du}var ir=ar.prototype=new gu;ir.constructor=ar;fu(ir,Ln.prototype);ir.isPureReactComponent=!0;var su=Array.isArray;function tr(){}var X={H:null,A:null,T:null,S:null},hu=Object.prototype.hasOwnProperty;function or(e,t,n){var a=n.ref;return{$$typeof:nr,type:e,key:t,ref:a!==void 0?a:null,props:n}}function Zg(e,t){return or(e.type,t,e.props)}function lr(e){return typeof e=="object"&&e!==null&&e.$$typeof===nr}function Qg(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var cu=/\/+/g;function er(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Qg(""+e.key):t.toString(36)}function Lg(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(tr,tr):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Qn(e,t,n,a,i){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(o){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case nr:case Cg:r=!0;break;case pu:return r=e._init,Qn(r(e._payload),t,n,a,i)}}if(r)return i=i(e),r=a===""?"."+er(e,0):a,su(i)?(n="",r!=null&&(n=r.replace(cu,"$&/")+"/"),Qn(i,t,n,"",function(p){return p})):i!=null&&(lr(i)&&(i=Zg(i,n+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(cu,"$&/")+"/")+r)),t.push(i)),1;r=0;var s=a===""?".":a+":";if(su(e))for(var u=0;u<e.length;u++)a=e[u],o=s+er(a,u),r+=Qn(a,t,n,o,i);else if(u=Hg(e),typeof u=="function")for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,o=s+er(a,u++),r+=Qn(a,t,n,o,i);else if(o==="object"){if(typeof e.then=="function")return Qn(Lg(e),t,n,a,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function uo(e,t,n){if(e==null)return e;var a=[],i=0;return Qn(e,a,"","",function(o){return t.call(n,o,i++)}),a}function Gg(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var uu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Vg={map:uo,forEach:function(e,t,n){uo(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return uo(e,function(){t++}),t},toArray:function(e){return uo(e,function(t){return t})||[]},only:function(e){if(!lr(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};C.Activity=qg;C.Children=Vg;C.Component=Ln;C.Fragment=kg;C.Profiler=Mg;C.PureComponent=ar;C.StrictMode=Dg;C.Suspense=Rg;C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X;C.__COMPILER_RUNTIME={__proto__:null,c:function(e){return X.H.useMemoCache(e)}};C.cache=function(e){return function(){return e.apply(null,arguments)}};C.cacheSignal=function(){return null};C.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=fu({},e.props),i=e.key;if(t!=null)for(o in t.key!==void 0&&(i=""+t.key),t)!hu.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(a[o]=t[o]);var o=arguments.length-2;if(o===1)a.children=n;else if(1<o){for(var r=Array(o),s=0;s<o;s++)r[s]=arguments[s+2];a.children=r}return or(e.type,i,a)};C.createContext=function(e){return e={$$typeof:jg,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Og,_context:e},e};C.createElement=function(e,t,n){var a,i={},o=null;if(t!=null)for(a in t.key!==void 0&&(o=""+t.key),t)hu.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=t[a]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var s=Array(r),u=0;u<r;u++)s[u]=arguments[u+2];i.children=s}if(e&&e.defaultProps)for(a in r=e.defaultProps,r)i[a]===void 0&&(i[a]=r[a]);return or(e,o,i)};C.createRef=function(){return{current:null}};C.forwardRef=function(e){return{$$typeof:Ug,render:e}};C.isValidElement=lr;C.lazy=function(e){return{$$typeof:pu,_payload:{_status:-1,_result:e},_init:Gg}};C.memo=function(e,t){return{$$typeof:Bg,type:e,compare:t===void 0?null:t}};C.startTransition=function(e){var t=X.T,n={};X.T=n;try{var a=e(),i=X.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(tr,uu)}catch(o){uu(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),X.T=t}};C.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()};C.use=function(e){return X.H.use(e)};C.useActionState=function(e,t,n){return X.H.useActionState(e,t,n)};C.useCallback=function(e,t){return X.H.useCallback(e,t)};C.useContext=function(e){return X.H.useContext(e)};C.useDebugValue=function(){};C.useDeferredValue=function(e,t){return X.H.useDeferredValue(e,t)};C.useEffect=function(e,t){return X.H.useEffect(e,t)};C.useEffectEvent=function(e){return X.H.useEffectEvent(e)};C.useId=function(){return X.H.useId()};C.useImperativeHandle=function(e,t,n){return X.H.useImperativeHandle(e,t,n)};C.useInsertionEffect=function(e,t){return X.H.useInsertionEffect(e,t)};C.useLayoutEffect=function(e,t){return X.H.useLayoutEffect(e,t)};C.useMemo=function(e,t){return X.H.useMemo(e,t)};C.useOptimistic=function(e,t){return X.H.useOptimistic(e,t)};C.useReducer=function(e,t,n){return X.H.useReducer(e,t,n)};C.useRef=function(e){return X.H.useRef(e)};C.useState=function(e){return X.H.useState(e)};C.useSyncExternalStore=function(e,t,n){return X.H.useSyncExternalStore(e,t,n)};C.useTransition=function(){return X.H.useTransition()};C.version="19.2.6"});var F=rt((I_,bu)=>{"use strict";bu.exports=_u()});var Eu=rt($=>{"use strict";function ur(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<po(i,t))e[a]=t,e[n]=i,n=a;else break e}}function st(e){return e.length===0?null:e[0]}function mo(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,o=i>>>1;a<o;){var r=2*(a+1)-1,s=e[r],u=r+1,p=e[u];if(0>po(s,n))u<i&&0>po(p,s)?(e[a]=p,e[u]=n,a=u):(e[a]=s,e[r]=n,a=r);else if(u<i&&0>po(p,n))e[a]=p,e[u]=n,a=u;else break e}}return t}function po(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}$.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(vu=performance,$.unstable_now=function(){return vu.now()}):(rr=Date,yu=rr.now(),$.unstable_now=function(){return rr.now()-yu});var vu,rr,yu,gt=[],qt=[],Ig=1,Ye=null,ze=3,pr=!1,La=!1,Ga=!1,dr=!1,wu=typeof setTimeout=="function"?setTimeout:null,Au=typeof clearTimeout=="function"?clearTimeout:null,xu=typeof setImmediate<"u"?setImmediate:null;function fo(e){for(var t=st(qt);t!==null;){if(t.callback===null)mo(qt);else if(t.startTime<=e)mo(qt),t.sortIndex=t.expirationTime,ur(gt,t);else break;t=st(qt)}}function fr(e){if(Ga=!1,fo(e),!La)if(st(gt)!==null)La=!0,Vn||(Vn=!0,Gn());else{var t=st(qt);t!==null&&mr(fr,t.startTime-e)}}var Vn=!1,Va=-1,Su=5,Nu=-1;function Tu(){return dr?!0:!($.unstable_now()-Nu<Su)}function sr(){if(dr=!1,Vn){var e=$.unstable_now();Nu=e;var t=!0;try{e:{La=!1,Ga&&(Ga=!1,Au(Va),Va=-1),pr=!0;var n=ze;try{t:{for(fo(e),Ye=st(gt);Ye!==null&&!(Ye.expirationTime>e&&Tu());){var a=Ye.callback;if(typeof a=="function"){Ye.callback=null,ze=Ye.priorityLevel;var i=a(Ye.expirationTime<=e);if(e=$.unstable_now(),typeof i=="function"){Ye.callback=i,fo(e),t=!0;break t}Ye===st(gt)&&mo(gt),fo(e)}else mo(gt);Ye=st(gt)}if(Ye!==null)t=!0;else{var o=st(qt);o!==null&&mr(fr,o.startTime-e),t=!1}}break e}finally{Ye=null,ze=n,pr=!1}t=void 0}}finally{t?Gn():Vn=!1}}}var Gn;typeof xu=="function"?Gn=function(){xu(sr)}:typeof MessageChannel<"u"?(cr=new MessageChannel,zu=cr.port2,cr.port1.onmessage=sr,Gn=function(){zu.postMessage(null)}):Gn=function(){wu(sr,0)};var cr,zu;function mr(e,t){Va=wu(function(){e($.unstable_now())},t)}$.unstable_IdlePriority=5;$.unstable_ImmediatePriority=1;$.unstable_LowPriority=4;$.unstable_NormalPriority=3;$.unstable_Profiling=null;$.unstable_UserBlockingPriority=2;$.unstable_cancelCallback=function(e){e.callback=null};$.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Su=0<e?Math.floor(1e3/e):5};$.unstable_getCurrentPriorityLevel=function(){return ze};$.unstable_next=function(e){switch(ze){case 1:case 2:case 3:var t=3;break;default:t=ze}var n=ze;ze=t;try{return e()}finally{ze=n}};$.unstable_requestPaint=function(){dr=!0};$.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=ze;ze=e;try{return t()}finally{ze=n}};$.unstable_scheduleCallback=function(e,t,n){var a=$.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:Ig++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,ur(qt,e),st(gt)===null&&e===st(qt)&&(Ga?(Au(Va),Va=-1):Ga=!0,mr(fr,n-a))):(e.sortIndex=i,ur(gt,e),La||pr||(La=!0,Vn||(Vn=!0,Gn()))),e};$.unstable_shouldYield=Tu;$.unstable_wrapCallback=function(e){var t=ze;return function(){var n=ze;ze=t;try{return e.apply(this,arguments)}finally{ze=n}}}});var ku=rt((K_,Cu)=>{"use strict";Cu.exports=Eu()});var Mu=rt(Ae=>{"use strict";var Yg=F();function Du(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ht(){}var we={d:{f:Ht,r:function(){throw Error(Du(522))},D:Ht,C:Ht,L:Ht,m:Ht,X:Ht,S:Ht,M:Ht},p:0,findDOMNode:null},Kg=Symbol.for("react.portal");function Xg(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Kg,key:a==null?null:""+a,children:e,containerInfo:t,implementation:n}}var Ia=Yg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function go(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ae.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=we;Ae.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Du(299));return Xg(e,t,null,n)};Ae.flushSync=function(e){var t=Ia.T,n=we.p;try{if(Ia.T=null,we.p=2,e)return e()}finally{Ia.T=t,we.p=n,we.d.f()}};Ae.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,we.d.C(e,t))};Ae.prefetchDNS=function(e){typeof e=="string"&&we.d.D(e)};Ae.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=go(n,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?we.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:o}):n==="script"&&we.d.X(e,{crossOrigin:a,integrity:i,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ae.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=go(t.as,t.crossOrigin);we.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&we.d.M(e)};Ae.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=go(n,t.crossOrigin);we.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ae.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=go(t.as,t.crossOrigin);we.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else we.d.m(e)};Ae.requestFormReset=function(e){we.d.r(e)};Ae.unstable_batchedUpdates=function(e,t){return e(t)};Ae.useFormState=function(e,t,n){return Ia.H.useFormState(e,t,n)};Ae.useFormStatus=function(){return Ia.H.useHostTransitionStatus()};Ae.version="19.2.6"});var gr=rt((F_,ju)=>{"use strict";function Ou(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ou)}catch(e){console.error(e)}}Ou(),ju.exports=Mu()});var Km=rt(Zl=>{"use strict";var fe=ku(),ld=F(),Fg=gr();function y(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function rd(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Di(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function sd(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function cd(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Uu(e){if(Di(e)!==e)throw Error(y(188))}function Jg(e){var t=e.alternate;if(!t){if(t=Di(e),t===null)throw Error(y(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return Uu(i),e;if(o===a)return Uu(i),t;o=o.sibling}throw Error(y(188))}if(n.return!==a.return)n=i,a=o;else{for(var r=!1,s=i.child;s;){if(s===n){r=!0,n=i,a=o;break}if(s===a){r=!0,a=i,n=o;break}s=s.sibling}if(!r){for(s=o.child;s;){if(s===n){r=!0,n=o,a=i;break}if(s===a){r=!0,a=o,n=i;break}s=s.sibling}if(!r)throw Error(y(189))}}if(n.alternate!==a)throw Error(y(190))}if(n.tag!==3)throw Error(y(188));return n.stateNode.current===n?e:t}function ud(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=ud(e),t!==null)return t;e=e.sibling}return null}var P=Object.assign,Wg=Symbol.for("react.element"),ho=Symbol.for("react.transitional.element"),$a=Symbol.for("react.portal"),Jn=Symbol.for("react.fragment"),pd=Symbol.for("react.strict_mode"),Fr=Symbol.for("react.profiler"),dd=Symbol.for("react.consumer"),wt=Symbol.for("react.context"),Vs=Symbol.for("react.forward_ref"),Jr=Symbol.for("react.suspense"),Wr=Symbol.for("react.suspense_list"),Is=Symbol.for("react.memo"),Zt=Symbol.for("react.lazy"),Pr=Symbol.for("react.activity"),Pg=Symbol.for("react.memo_cache_sentinel"),Ru=Symbol.iterator;function Ya(e){return e===null||typeof e!="object"?null:(e=Ru&&e[Ru]||e["@@iterator"],typeof e=="function"?e:null)}var $g=Symbol.for("react.client.reference");function $r(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===$g?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Jn:return"Fragment";case Fr:return"Profiler";case pd:return"StrictMode";case Jr:return"Suspense";case Wr:return"SuspenseList";case Pr:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case $a:return"Portal";case wt:return e.displayName||"Context";case dd:return(e._context.displayName||"Context")+".Consumer";case Vs:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Is:return t=e.displayName||null,t!==null?t:$r(e.type)||"Memo";case Zt:t=e._payload,e=e._init;try{return $r(e(t))}catch{}}return null}var ei=Array.isArray,T=ld.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,q=Fg.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,An={pending:!1,data:null,method:null,action:null},es=[],Wn=-1;function ft(e){return{current:e}}function he(e){0>Wn||(e.current=es[Wn],es[Wn]=null,Wn--)}function I(e,t){Wn++,es[Wn]=e.current,e.current=t}var dt=ft(null),_i=ft(null),Wt=ft(null),Fo=ft(null);function Jo(e,t){switch(I(Wt,t),I(_i,e),I(dt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Gp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Gp(t),e=Om(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}he(dt),I(dt,e)}function ga(){he(dt),he(_i),he(Wt)}function ts(e){e.memoizedState!==null&&I(Fo,e);var t=dt.current,n=Om(t,e.type);t!==n&&(I(_i,e),I(dt,n))}function Wo(e){_i.current===e&&(he(dt),he(_i)),Fo.current===e&&(he(Fo),Ei._currentValue=An)}var hr,Bu;function yn(e){if(hr===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);hr=t&&t[1]||"",Bu=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+hr+e+Bu}var _r=!1;function br(e,t){if(!e||_r)return"";_r=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var b=function(){throw Error()};if(Object.defineProperty(b.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(b,[])}catch(m){var h=m}Reflect.construct(e,[],b)}else{try{b.call()}catch(m){h=m}e.call(b.prototype)}}else{try{throw Error()}catch(m){h=m}(b=e())&&typeof b.catch=="function"&&b.catch(function(){})}}catch(m){if(m&&h&&typeof m.stack=="string")return[m.stack,h.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),r=o[0],s=o[1];if(r&&s){var u=r.split(`
`),p=s.split(`
`);for(i=a=0;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;for(;i<p.length&&!p[i].includes("DetermineComponentFrameRoot");)i++;if(a===u.length||i===p.length)for(a=u.length-1,i=p.length-1;1<=a&&0<=i&&u[a]!==p[i];)i--;for(;1<=a&&0<=i;a--,i--)if(u[a]!==p[i]){if(a!==1||i!==1)do if(a--,i--,0>i||u[a]!==p[i]){var g=`
`+u[a].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=a&&0<=i);break}}}finally{_r=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?yn(n):""}function eh(e,t){switch(e.tag){case 26:case 27:case 5:return yn(e.type);case 16:return yn("Lazy");case 13:return e.child!==t&&t!==null?yn("Suspense Fallback"):yn("Suspense");case 19:return yn("SuspenseList");case 0:case 15:return br(e.type,!1);case 11:return br(e.type.render,!1);case 1:return br(e.type,!0);case 31:return yn("Activity");default:return""}}function qu(e){try{var t="",n=null;do t+=eh(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var ns=Object.prototype.hasOwnProperty,Ys=fe.unstable_scheduleCallback,vr=fe.unstable_cancelCallback,th=fe.unstable_shouldYield,nh=fe.unstable_requestPaint,Ze=fe.unstable_now,ah=fe.unstable_getCurrentPriorityLevel,fd=fe.unstable_ImmediatePriority,md=fe.unstable_UserBlockingPriority,Po=fe.unstable_NormalPriority,ih=fe.unstable_LowPriority,gd=fe.unstable_IdlePriority,oh=fe.log,lh=fe.unstable_setDisableYieldValue,Mi=null,Qe=null;function Yt(e){if(typeof oh=="function"&&lh(e),Qe&&typeof Qe.setStrictMode=="function")try{Qe.setStrictMode(Mi,e)}catch{}}var Le=Math.clz32?Math.clz32:ch,rh=Math.log,sh=Math.LN2;function ch(e){return e>>>=0,e===0?32:31-(rh(e)/sh|0)|0}var _o=256,bo=262144,vo=4194304;function xn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Al(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,o=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var s=a&134217727;return s!==0?(a=s&~o,a!==0?i=xn(a):(r&=s,r!==0?i=xn(r):n||(n=s&~e,n!==0&&(i=xn(n))))):(s=a&~o,s!==0?i=xn(s):r!==0?i=xn(r):n||(n=a&~e,n!==0&&(i=xn(n)))),i===0?0:t!==0&&t!==i&&(t&o)===0&&(o=i&-i,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:i}function Oi(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function uh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hd(){var e=vo;return vo<<=1,(vo&62914560)===0&&(vo=4194304),e}function yr(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ji(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ph(e,t,n,a,i,o){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,u=e.expirationTimes,p=e.hiddenUpdates;for(n=r&~n;0<n;){var g=31-Le(n),b=1<<g;s[g]=0,u[g]=-1;var h=p[g];if(h!==null)for(p[g]=null,g=0;g<h.length;g++){var m=h[g];m!==null&&(m.lane&=-536870913)}n&=~b}a!==0&&_d(e,a,0),o!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=o&~(r&~t))}function _d(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Le(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function bd(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Le(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function vd(e,t){var n=t&-t;return n=(n&42)!==0?1:Ks(n),(n&(e.suspendedLanes|t))!==0?0:n}function Ks(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Xs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function yd(){var e=q.p;return e!==0?e:(e=window.event,e===void 0?32:Vm(e.type))}function Hu(e,t){var n=q.p;try{return q.p=e,t()}finally{q.p=n}}var pn=Math.random().toString(36).slice(2),be="__reactFiber$"+pn,Me="__reactProps$"+pn,Na="__reactContainer$"+pn,as="__reactEvents$"+pn,dh="__reactListeners$"+pn,fh="__reactHandles$"+pn,Zu="__reactResources$"+pn,Ui="__reactMarker$"+pn;function Fs(e){delete e[be],delete e[Me],delete e[as],delete e[dh],delete e[fh]}function Pn(e){var t=e[be];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Na]||n[be]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Xp(e);e!==null;){if(n=e[be])return n;e=Xp(e)}return t}e=n,n=e.parentNode}return null}function Ta(e){if(e=e[be]||e[Na]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ti(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(y(33))}function sa(e){var t=e[Zu];return t||(t=e[Zu]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ge(e){e[Ui]=!0}var xd=new Set,zd={};function jn(e,t){ha(e,t),ha(e+"Capture",t)}function ha(e,t){for(zd[e]=t,e=0;e<t.length;e++)xd.add(t[e])}var mh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Qu={},Lu={};function gh(e){return ns.call(Lu,e)?!0:ns.call(Qu,e)?!1:mh.test(e)?Lu[e]=!0:(Qu[e]=!0,!1)}function jo(e,t,n){if(gh(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function yo(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function ht(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}function Xe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function wd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function hh(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,o=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(r){n=""+r,o.call(this,r)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function is(e){if(!e._valueTracker){var t=wd(e)?"checked":"value";e._valueTracker=hh(e,t,""+e[t])}}function Ad(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=wd(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function $o(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var _h=/[\n"\\]/g;function We(e){return e.replace(_h,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function os(e,t,n,a,i,o,r,s){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Xe(t)):e.value!==""+Xe(t)&&(e.value=""+Xe(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?ls(e,r,Xe(t)):n!=null?ls(e,r,Xe(n)):a!=null&&e.removeAttribute("value"),i==null&&o!=null&&(e.defaultChecked=!!o),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+Xe(s):e.removeAttribute("name")}function Sd(e,t,n,a,i,o,r,s){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){is(e);return}n=n!=null?""+Xe(n):"",t=t!=null?""+Xe(t):n,s||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=s?e.checked:!!a,e.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),is(e)}function ls(e,t,n){t==="number"&&$o(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function ca(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Xe(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Nd(e,t,n){if(t!=null&&(t=""+Xe(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Xe(n):""}function Td(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(y(92));if(ei(a)){if(1<a.length)throw Error(y(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Xe(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),is(e)}function _a(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gu(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||bh.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Ed(e,t,n){if(t!=null&&typeof t!="object")throw Error(y(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&Gu(e,i,a)}else for(var o in t)t.hasOwnProperty(o)&&Gu(e,o,t[o])}function Js(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Uo(e){return yh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function At(){}var rs=null;function Ws(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $n=null,ua=null;function Vu(e){var t=Ta(e);if(t&&(e=t.stateNode)){var n=e[Me]||null;e:switch(e=t.stateNode,t.type){case"input":if(os(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+We(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Me]||null;if(!i)throw Error(y(90));os(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Ad(a)}break e;case"textarea":Nd(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ca(e,!!n.multiple,t,!1)}}}var xr=!1;function Cd(e,t,n){if(xr)return e(t,n);xr=!0;try{var a=e(t);return a}finally{if(xr=!1,($n!==null||ua!==null)&&(Rl(),$n&&(t=$n,e=ua,ua=$n=null,Vu(t),e)))for(t=0;t<e.length;t++)Vu(e[t])}}function bi(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Me]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(y(231,t,typeof n));return n}var Ct=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ss=!1;if(Ct)try{In={},Object.defineProperty(In,"passive",{get:function(){ss=!0}}),window.addEventListener("test",In,In),window.removeEventListener("test",In,In)}catch{ss=!1}var In,Kt=null,Ps=null,Ro=null;function kd(){if(Ro)return Ro;var e,t=Ps,n=t.length,a,i="value"in Kt?Kt.value:Kt.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var r=n-e;for(a=1;a<=r&&t[n-a]===i[o-a];a++);return Ro=i.slice(e,1<a?1-a:void 0)}function Bo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function xo(){return!0}function Iu(){return!1}function Oe(e){function t(n,a,i,o,r){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=o,this.target=r,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(o):o[s]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?xo:Iu,this.isPropagationStopped=Iu,this}return P(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=xo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=xo)},persist:function(){},isPersistent:xo}),t}var Un={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sl=Oe(Un),Ri=P({},Un,{view:0,detail:0}),xh=Oe(Ri),zr,wr,Ka,Nl=P({},Ri,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$s,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ka&&(Ka&&e.type==="mousemove"?(zr=e.screenX-Ka.screenX,wr=e.screenY-Ka.screenY):wr=zr=0,Ka=e),zr)},movementY:function(e){return"movementY"in e?e.movementY:wr}}),Yu=Oe(Nl),zh=P({},Nl,{dataTransfer:0}),wh=Oe(zh),Ah=P({},Ri,{relatedTarget:0}),Ar=Oe(Ah),Sh=P({},Un,{animationName:0,elapsedTime:0,pseudoElement:0}),Nh=Oe(Sh),Th=P({},Un,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Eh=Oe(Th),Ch=P({},Un,{data:0}),Ku=Oe(Ch),kh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Mh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Oh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Mh[e])?!!t[e]:!1}function $s(){return Oh}var jh=P({},Ri,{key:function(e){if(e.key){var t=kh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Bo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Dh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$s,charCode:function(e){return e.type==="keypress"?Bo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Bo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Uh=Oe(jh),Rh=P({},Nl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xu=Oe(Rh),Bh=P({},Ri,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$s}),qh=Oe(Bh),Hh=P({},Un,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zh=Oe(Hh),Qh=P({},Nl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Lh=Oe(Qh),Gh=P({},Un,{newState:0,oldState:0}),Vh=Oe(Gh),Ih=[9,13,27,32],ec=Ct&&"CompositionEvent"in window,ii=null;Ct&&"documentMode"in document&&(ii=document.documentMode);var Yh=Ct&&"TextEvent"in window&&!ii,Dd=Ct&&(!ec||ii&&8<ii&&11>=ii),Fu=" ",Ju=!1;function Md(e,t){switch(e){case"keyup":return Ih.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Od(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ea=!1;function Kh(e,t){switch(e){case"compositionend":return Od(t);case"keypress":return t.which!==32?null:(Ju=!0,Fu);case"textInput":return e=t.data,e===Fu&&Ju?null:e;default:return null}}function Xh(e,t){if(ea)return e==="compositionend"||!ec&&Md(e,t)?(e=kd(),Ro=Ps=Kt=null,ea=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Dd&&t.locale!=="ko"?null:t.data;default:return null}}var Fh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Fh[e.type]:t==="textarea"}function jd(e,t,n,a){$n?ua?ua.push(a):ua=[a]:$n=a,t=_l(t,"onChange"),0<t.length&&(n=new Sl("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var oi=null,vi=null;function Jh(e){km(e,0)}function Tl(e){var t=ti(e);if(Ad(t))return e}function Pu(e,t){if(e==="change")return t}var Ud=!1;Ct&&(Ct?(wo="oninput"in document,wo||(Sr=document.createElement("div"),Sr.setAttribute("oninput","return;"),wo=typeof Sr.oninput=="function"),zo=wo):zo=!1,Ud=zo&&(!document.documentMode||9<document.documentMode));var zo,wo,Sr;function $u(){oi&&(oi.detachEvent("onpropertychange",Rd),vi=oi=null)}function Rd(e){if(e.propertyName==="value"&&Tl(vi)){var t=[];jd(t,vi,e,Ws(e)),Cd(Jh,t)}}function Wh(e,t,n){e==="focusin"?($u(),oi=t,vi=n,oi.attachEvent("onpropertychange",Rd)):e==="focusout"&&$u()}function Ph(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Tl(vi)}function $h(e,t){if(e==="click")return Tl(t)}function e0(e,t){if(e==="input"||e==="change")return Tl(t)}function t0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ve=typeof Object.is=="function"?Object.is:t0;function yi(e,t){if(Ve(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!ns.call(t,i)||!Ve(e[i],t[i]))return!1}return!0}function ep(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function tp(e,t){var n=ep(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ep(n)}}function Bd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Bd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function qd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=$o(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=$o(e.document)}return t}function tc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var n0=Ct&&"documentMode"in document&&11>=document.documentMode,ta=null,cs=null,li=null,us=!1;function np(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;us||ta==null||ta!==$o(a)||(a=ta,"selectionStart"in a&&tc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),li&&yi(li,a)||(li=a,a=_l(cs,"onSelect"),0<a.length&&(t=new Sl("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=ta)))}function vn(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var na={animationend:vn("Animation","AnimationEnd"),animationiteration:vn("Animation","AnimationIteration"),animationstart:vn("Animation","AnimationStart"),transitionrun:vn("Transition","TransitionRun"),transitionstart:vn("Transition","TransitionStart"),transitioncancel:vn("Transition","TransitionCancel"),transitionend:vn("Transition","TransitionEnd")},Nr={},Hd={};Ct&&(Hd=document.createElement("div").style,"AnimationEvent"in window||(delete na.animationend.animation,delete na.animationiteration.animation,delete na.animationstart.animation),"TransitionEvent"in window||delete na.transitionend.transition);function Rn(e){if(Nr[e])return Nr[e];if(!na[e])return e;var t=na[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Hd)return Nr[e]=t[n];return e}var Zd=Rn("animationend"),Qd=Rn("animationiteration"),Ld=Rn("animationstart"),a0=Rn("transitionrun"),i0=Rn("transitionstart"),o0=Rn("transitioncancel"),Gd=Rn("transitionend"),Vd=new Map,ps="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ps.push("scrollEnd");function lt(e,t){Vd.set(e,t),jn(t,[e])}var el=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ke=[],aa=0,nc=0;function El(){for(var e=aa,t=nc=aa=0;t<e;){var n=Ke[t];Ke[t++]=null;var a=Ke[t];Ke[t++]=null;var i=Ke[t];Ke[t++]=null;var o=Ke[t];if(Ke[t++]=null,a!==null&&i!==null){var r=a.pending;r===null?i.next=i:(i.next=r.next,r.next=i),a.pending=i}o!==0&&Id(n,i,o)}}function Cl(e,t,n,a){Ke[aa++]=e,Ke[aa++]=t,Ke[aa++]=n,Ke[aa++]=a,nc|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function ac(e,t,n,a){return Cl(e,t,n,a),tl(e)}function Bn(e,t){return Cl(e,null,null,t),tl(e)}function Id(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,o=e.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(i=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,i&&t!==null&&(i=31-Le(n),e=o.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),o):null}function tl(e){if(50<gi)throw gi=0,Ms=null,Error(y(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ia={};function l0(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qe(e,t,n,a){return new l0(e,t,n,a)}function ic(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Nt(e,t){var n=e.alternate;return n===null?(n=qe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Yd(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function qo(e,t,n,a,i,o){var r=0;if(a=e,typeof e=="function")ic(e)&&(r=1);else if(typeof e=="string")r=c_(e,n,dt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Pr:return e=qe(31,n,t,i),e.elementType=Pr,e.lanes=o,e;case Jn:return Sn(n.children,i,o,t);case pd:r=8,i|=24;break;case Fr:return e=qe(12,n,t,i|2),e.elementType=Fr,e.lanes=o,e;case Jr:return e=qe(13,n,t,i),e.elementType=Jr,e.lanes=o,e;case Wr:return e=qe(19,n,t,i),e.elementType=Wr,e.lanes=o,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case wt:r=10;break e;case dd:r=9;break e;case Vs:r=11;break e;case Is:r=14;break e;case Zt:r=16,a=null;break e}r=29,n=Error(y(130,e===null?"null":typeof e,"")),a=null}return t=qe(r,n,t,i),t.elementType=e,t.type=a,t.lanes=o,t}function Sn(e,t,n,a){return e=qe(7,e,a,t),e.lanes=n,e}function Tr(e,t,n){return e=qe(6,e,null,t),e.lanes=n,e}function Kd(e){var t=qe(18,null,null,0);return t.stateNode=e,t}function Er(e,t,n){return t=qe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ap=new WeakMap;function Pe(e,t){if(typeof e=="object"&&e!==null){var n=ap.get(e);return n!==void 0?n:(t={value:e,source:t,stack:qu(t)},ap.set(e,t),t)}return{value:e,source:t,stack:qu(t)}}var oa=[],la=0,nl=null,xi=0,Fe=[],Je=0,rn=null,ct=1,ut="";function xt(e,t){oa[la++]=xi,oa[la++]=nl,nl=e,xi=t}function Xd(e,t,n){Fe[Je++]=ct,Fe[Je++]=ut,Fe[Je++]=rn,rn=e;var a=ct;e=ut;var i=32-Le(a)-1;a&=~(1<<i),n+=1;var o=32-Le(t)+i;if(30<o){var r=i-i%5;o=(a&(1<<r)-1).toString(32),a>>=r,i-=r,ct=1<<32-Le(t)+i|n<<i|a,ut=o+e}else ct=1<<o|n<<i|a,ut=e}function oc(e){e.return!==null&&(xt(e,1),Xd(e,1,0))}function lc(e){for(;e===nl;)nl=oa[--la],oa[la]=null,xi=oa[--la],oa[la]=null;for(;e===rn;)rn=Fe[--Je],Fe[Je]=null,ut=Fe[--Je],Fe[Je]=null,ct=Fe[--Je],Fe[Je]=null}function Fd(e,t){Fe[Je++]=ct,Fe[Je++]=ut,Fe[Je++]=rn,ct=t.id,ut=t.overflow,rn=e}var ve=null,W=null,U=!1,Pt=null,$e=!1,ds=Error(y(519));function sn(e){var t=Error(y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zi(Pe(t,e)),ds}function ip(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[be]=e,t[Me]=a,n){case"dialog":M("cancel",t),M("close",t);break;case"iframe":case"object":case"embed":M("load",t);break;case"video":case"audio":for(n=0;n<Ni.length;n++)M(Ni[n],t);break;case"source":M("error",t);break;case"img":case"image":case"link":M("error",t),M("load",t);break;case"details":M("toggle",t);break;case"input":M("invalid",t),Sd(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":M("invalid",t);break;case"textarea":M("invalid",t),Td(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Mm(t.textContent,n)?(a.popover!=null&&(M("beforetoggle",t),M("toggle",t)),a.onScroll!=null&&M("scroll",t),a.onScrollEnd!=null&&M("scrollend",t),a.onClick!=null&&(t.onclick=At),t=!0):t=!1,t||sn(e,!0)}function op(e){for(ve=e.return;ve;)switch(ve.tag){case 5:case 31:case 13:$e=!1;return;case 27:case 3:$e=!0;return;default:ve=ve.return}}function Yn(e){if(e!==ve)return!1;if(!U)return op(e),U=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Bs(e.type,e.memoizedProps)),n=!n),n&&W&&sn(e),op(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));W=Kp(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));W=Kp(e)}else t===27?(t=W,dn(e.type)?(e=Qs,Qs=null,W=e):W=t):W=ve?tt(e.stateNode.nextSibling):null;return!0}function Cn(){W=ve=null,U=!1}function Cr(){var e=Pt;return e!==null&&(ke===null?ke=e:ke.push.apply(ke,e),Pt=null),e}function zi(e){Pt===null?Pt=[e]:Pt.push(e)}var fs=ft(null),qn=null,St=null;function Lt(e,t,n){I(fs,t._currentValue),t._currentValue=n}function Tt(e){e._currentValue=fs.current,he(fs)}function ms(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function gs(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var r=i.child;o=o.firstContext;e:for(;o!==null;){var s=o;o=i;for(var u=0;u<t.length;u++)if(s.context===t[u]){o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),ms(o.return,n,e),a||(r=null);break e}o=s.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(y(341));r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),ms(r,n,e),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===e){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Ea(e,t,n,a){e=null;for(var i=t,o=!1;i!==null;){if(!o){if((i.flags&524288)!==0)o=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(y(387));if(r=r.memoizedProps,r!==null){var s=i.type;Ve(i.pendingProps.value,r.value)||(e!==null?e.push(s):e=[s])}}else if(i===Fo.current){if(r=i.alternate,r===null)throw Error(y(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Ei):e=[Ei])}i=i.return}e!==null&&gs(t,e,n,a),t.flags|=262144}function al(e){for(e=e.firstContext;e!==null;){if(!Ve(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function kn(e){qn=e,St=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ye(e){return Jd(qn,e)}function Ao(e,t){return qn===null&&kn(e),Jd(e,t)}function Jd(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},St===null){if(e===null)throw Error(y(308));St=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else St=St.next=t;return n}var r0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},s0=fe.unstable_scheduleCallback,c0=fe.unstable_NormalPriority,ce={$$typeof:wt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rc(){return{controller:new r0,data:new Map,refCount:0}}function Bi(e){e.refCount--,e.refCount===0&&s0(c0,function(){e.controller.abort()})}var ri=null,hs=0,ba=0,pa=null;function u0(e,t){if(ri===null){var n=ri=[];hs=0,ba=Mc(),pa={status:"pending",value:void 0,then:function(a){n.push(a)}}}return hs++,t.then(lp,lp),t}function lp(){if(--hs===0&&ri!==null){pa!==null&&(pa.status="fulfilled");var e=ri;ri=null,ba=0,pa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function p0(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var rp=T.S;T.S=function(e,t){pm=Ze(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&u0(e,t),rp!==null&&rp(e,t)};var Nn=ft(null);function sc(){var e=Nn.current;return e!==null?e:V.pooledCache}function Ho(e,t){t===null?I(Nn,Nn.current):I(Nn,t.pool)}function Wd(){var e=sc();return e===null?null:{parent:ce._currentValue,pool:e}}var Ca=Error(y(460)),cc=Error(y(474)),kl=Error(y(542)),il={then:function(){}};function sp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Pd(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(At,At),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,up(e),e;default:if(typeof t.status=="string")t.then(At,At);else{if(e=V,e!==null&&100<e.shellSuspendCounter)throw Error(y(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,up(e),e}throw Tn=t,Ca}}function zn(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Tn=n,Ca):n}}var Tn=null;function cp(){if(Tn===null)throw Error(y(459));var e=Tn;return Tn=null,e}function up(e){if(e===Ca||e===kl)throw Error(y(483))}var da=null,wi=0;function So(e){var t=wi;return wi+=1,da===null&&(da=[]),Pd(da,e,t)}function Xa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function No(e,t){throw t.$$typeof===Wg?Error(y(525)):(e=Object.prototype.toString.call(t),Error(y(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function $d(e){function t(d,f){if(e){var _=d.deletions;_===null?(d.deletions=[f],d.flags|=16):_.push(f)}}function n(d,f){if(!e)return null;for(;f!==null;)t(d,f),f=f.sibling;return null}function a(d){for(var f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function i(d,f){return d=Nt(d,f),d.index=0,d.sibling=null,d}function o(d,f,_){return d.index=_,e?(_=d.alternate,_!==null?(_=_.index,_<f?(d.flags|=67108866,f):_):(d.flags|=67108866,f)):(d.flags|=1048576,f)}function r(d){return e&&d.alternate===null&&(d.flags|=67108866),d}function s(d,f,_,v){return f===null||f.tag!==6?(f=Tr(_,d.mode,v),f.return=d,f):(f=i(f,_),f.return=d,f)}function u(d,f,_,v){var S=_.type;return S===Jn?g(d,f,_.props.children,v,_.key):f!==null&&(f.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Zt&&zn(S)===f.type)?(f=i(f,_.props),Xa(f,_),f.return=d,f):(f=qo(_.type,_.key,_.props,null,d.mode,v),Xa(f,_),f.return=d,f)}function p(d,f,_,v){return f===null||f.tag!==4||f.stateNode.containerInfo!==_.containerInfo||f.stateNode.implementation!==_.implementation?(f=Er(_,d.mode,v),f.return=d,f):(f=i(f,_.children||[]),f.return=d,f)}function g(d,f,_,v,S){return f===null||f.tag!==7?(f=Sn(_,d.mode,v,S),f.return=d,f):(f=i(f,_),f.return=d,f)}function b(d,f,_){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=Tr(""+f,d.mode,_),f.return=d,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case ho:return _=qo(f.type,f.key,f.props,null,d.mode,_),Xa(_,f),_.return=d,_;case $a:return f=Er(f,d.mode,_),f.return=d,f;case Zt:return f=zn(f),b(d,f,_)}if(ei(f)||Ya(f))return f=Sn(f,d.mode,_,null),f.return=d,f;if(typeof f.then=="function")return b(d,So(f),_);if(f.$$typeof===wt)return b(d,Ao(d,f),_);No(d,f)}return null}function h(d,f,_,v){var S=f!==null?f.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return S!==null?null:s(d,f,""+_,v);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ho:return _.key===S?u(d,f,_,v):null;case $a:return _.key===S?p(d,f,_,v):null;case Zt:return _=zn(_),h(d,f,_,v)}if(ei(_)||Ya(_))return S!==null?null:g(d,f,_,v,null);if(typeof _.then=="function")return h(d,f,So(_),v);if(_.$$typeof===wt)return h(d,f,Ao(d,_),v);No(d,_)}return null}function m(d,f,_,v,S){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return d=d.get(_)||null,s(f,d,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ho:return d=d.get(v.key===null?_:v.key)||null,u(f,d,v,S);case $a:return d=d.get(v.key===null?_:v.key)||null,p(f,d,v,S);case Zt:return v=zn(v),m(d,f,_,v,S)}if(ei(v)||Ya(v))return d=d.get(_)||null,g(f,d,v,S,null);if(typeof v.then=="function")return m(d,f,_,So(v),S);if(v.$$typeof===wt)return m(d,f,_,Ao(f,v),S);No(f,v)}return null}function z(d,f,_,v){for(var S=null,D=null,x=f,N=f=0,E=null;x!==null&&N<_.length;N++){x.index>N?(E=x,x=null):E=x.sibling;var R=h(d,x,_[N],v);if(R===null){x===null&&(x=E);break}e&&x&&R.alternate===null&&t(d,x),f=o(R,f,N),D===null?S=R:D.sibling=R,D=R,x=E}if(N===_.length)return n(d,x),U&&xt(d,N),S;if(x===null){for(;N<_.length;N++)x=b(d,_[N],v),x!==null&&(f=o(x,f,N),D===null?S=x:D.sibling=x,D=x);return U&&xt(d,N),S}for(x=a(x);N<_.length;N++)E=m(x,d,N,_[N],v),E!==null&&(e&&E.alternate!==null&&x.delete(E.key===null?N:E.key),f=o(E,f,N),D===null?S=E:D.sibling=E,D=E);return e&&x.forEach(function(Ue){return t(d,Ue)}),U&&xt(d,N),S}function w(d,f,_,v){if(_==null)throw Error(y(151));for(var S=null,D=null,x=f,N=f=0,E=null,R=_.next();x!==null&&!R.done;N++,R=_.next()){x.index>N?(E=x,x=null):E=x.sibling;var Ue=h(d,x,R.value,v);if(Ue===null){x===null&&(x=E);break}e&&x&&Ue.alternate===null&&t(d,x),f=o(Ue,f,N),D===null?S=Ue:D.sibling=Ue,D=Ue,x=E}if(R.done)return n(d,x),U&&xt(d,N),S;if(x===null){for(;!R.done;N++,R=_.next())R=b(d,R.value,v),R!==null&&(f=o(R,f,N),D===null?S=R:D.sibling=R,D=R);return U&&xt(d,N),S}for(x=a(x);!R.done;N++,R=_.next())R=m(x,d,N,R.value,v),R!==null&&(e&&R.alternate!==null&&x.delete(R.key===null?N:R.key),f=o(R,f,N),D===null?S=R:D.sibling=R,D=R);return e&&x.forEach(function(co){return t(d,co)}),U&&xt(d,N),S}function A(d,f,_,v){if(typeof _=="object"&&_!==null&&_.type===Jn&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case ho:e:{for(var S=_.key;f!==null;){if(f.key===S){if(S=_.type,S===Jn){if(f.tag===7){n(d,f.sibling),v=i(f,_.props.children),v.return=d,d=v;break e}}else if(f.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Zt&&zn(S)===f.type){n(d,f.sibling),v=i(f,_.props),Xa(v,_),v.return=d,d=v;break e}n(d,f);break}else t(d,f);f=f.sibling}_.type===Jn?(v=Sn(_.props.children,d.mode,v,_.key),v.return=d,d=v):(v=qo(_.type,_.key,_.props,null,d.mode,v),Xa(v,_),v.return=d,d=v)}return r(d);case $a:e:{for(S=_.key;f!==null;){if(f.key===S)if(f.tag===4&&f.stateNode.containerInfo===_.containerInfo&&f.stateNode.implementation===_.implementation){n(d,f.sibling),v=i(f,_.children||[]),v.return=d,d=v;break e}else{n(d,f);break}else t(d,f);f=f.sibling}v=Er(_,d.mode,v),v.return=d,d=v}return r(d);case Zt:return _=zn(_),A(d,f,_,v)}if(ei(_))return z(d,f,_,v);if(Ya(_)){if(S=Ya(_),typeof S!="function")throw Error(y(150));return _=S.call(_),w(d,f,_,v)}if(typeof _.then=="function")return A(d,f,So(_),v);if(_.$$typeof===wt)return A(d,f,Ao(d,_),v);No(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,f!==null&&f.tag===6?(n(d,f.sibling),v=i(f,_),v.return=d,d=v):(n(d,f),v=Tr(_,d.mode,v),v.return=d,d=v),r(d)):n(d,f)}return function(d,f,_,v){try{wi=0;var S=A(d,f,_,v);return da=null,S}catch(x){if(x===Ca||x===kl)throw x;var D=qe(29,x,null,d.mode);return D.lanes=v,D.return=d,D}}}var Dn=$d(!0),ef=$d(!1),Qt=!1;function uc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _s(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function $t(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function en(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(B&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=tl(e),Id(e,null,n),t}return Cl(e,a,t,n),tl(e)}function si(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,bd(e,n)}}function kr(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?i=o=r:o=o.next=r,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var bs=!1;function ci(){if(bs){var e=pa;if(e!==null)throw e}}function ui(e,t,n,a){bs=!1;var i=e.updateQueue;Qt=!1;var o=i.firstBaseUpdate,r=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var u=s,p=u.next;u.next=null,r===null?o=p:r.next=p,r=u;var g=e.alternate;g!==null&&(g=g.updateQueue,s=g.lastBaseUpdate,s!==r&&(s===null?g.firstBaseUpdate=p:s.next=p,g.lastBaseUpdate=u))}if(o!==null){var b=i.baseState;r=0,g=p=u=null,s=o;do{var h=s.lane&-536870913,m=h!==s.lane;if(m?(j&h)===h:(a&h)===h){h!==0&&h===ba&&(bs=!0),g!==null&&(g=g.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var z=e,w=s;h=t;var A=n;switch(w.tag){case 1:if(z=w.payload,typeof z=="function"){b=z.call(A,b,h);break e}b=z;break e;case 3:z.flags=z.flags&-65537|128;case 0:if(z=w.payload,h=typeof z=="function"?z.call(A,b,h):z,h==null)break e;b=P({},b,h);break e;case 2:Qt=!0}}h=s.callback,h!==null&&(e.flags|=64,m&&(e.flags|=8192),m=i.callbacks,m===null?i.callbacks=[h]:m.push(h))}else m={lane:h,tag:s.tag,payload:s.payload,callback:s.callback,next:null},g===null?(p=g=m,u=b):g=g.next=m,r|=h;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;m=s,s=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(!0);g===null&&(u=b),i.baseState=u,i.firstBaseUpdate=p,i.lastBaseUpdate=g,o===null&&(i.shared.lanes=0),un|=r,e.lanes=r,e.memoizedState=b}}function tf(e,t){if(typeof e!="function")throw Error(y(191,e));e.call(t)}function nf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)tf(n[e],t)}var va=ft(null),ol=ft(0);function pp(e,t){e=Ot,I(ol,e),I(va,t),Ot=e|t.baseLanes}function vs(){I(ol,Ot),I(va,va.current)}function pc(){Ot=ol.current,he(va),he(ol)}var Ie=ft(null),et=null;function Gt(e){var t=e.alternate;I(oe,oe.current&1),I(Ie,e),et===null&&(t===null||va.current!==null||t.memoizedState!==null)&&(et=e)}function ys(e){I(oe,oe.current),I(Ie,e),et===null&&(et=e)}function af(e){e.tag===22?(I(oe,oe.current),I(Ie,e),et===null&&(et=e)):Vt(e)}function Vt(){I(oe,oe.current),I(Ie,Ie.current)}function Be(e){he(Ie),et===e&&(et=null),he(oe)}var oe=ft(0);function ll(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Hs(n)||Zs(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var kt=0,k=null,G=null,re=null,rl=!1,fa=!1,Mn=!1,sl=0,Ai=0,ma=null,d0=0;function ae(){throw Error(y(321))}function dc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ve(e[n],t[n]))return!1;return!0}function fc(e,t,n,a,i,o){return kt=o,k=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?Uf:Ac,Mn=!1,o=n(a,i),Mn=!1,fa&&(o=lf(t,n,a,i)),of(e),o}function of(e){T.H=Si;var t=G!==null&&G.next!==null;if(kt=0,re=G=k=null,rl=!1,Ai=0,ma=null,t)throw Error(y(300));e===null||ue||(e=e.dependencies,e!==null&&al(e)&&(ue=!0))}function lf(e,t,n,a){k=e;var i=0;do{if(fa&&(ma=null),Ai=0,fa=!1,25<=i)throw Error(y(301));if(i+=1,re=G=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}T.H=Rf,o=t(n,a)}while(fa);return o}function f0(){var e=T.H,t=e.useState()[0];return t=typeof t.then=="function"?qi(t):t,e=e.useState()[0],(G!==null?G.memoizedState:null)!==e&&(k.flags|=1024),t}function mc(){var e=sl!==0;return sl=0,e}function gc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function hc(e){if(rl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}rl=!1}kt=0,re=G=k=null,fa=!1,Ai=sl=0,ma=null}function Se(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return re===null?k.memoizedState=re=e:re=re.next=e,re}function le(){if(G===null){var e=k.alternate;e=e!==null?e.memoizedState:null}else e=G.next;var t=re===null?k.memoizedState:re.next;if(t!==null)re=t,G=e;else{if(e===null)throw k.alternate===null?Error(y(467)):Error(y(310));G=e,e={memoizedState:G.memoizedState,baseState:G.baseState,baseQueue:G.baseQueue,queue:G.queue,next:null},re===null?k.memoizedState=re=e:re=re.next=e}return re}function Dl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function qi(e){var t=Ai;return Ai+=1,ma===null&&(ma=[]),e=Pd(ma,e,t),t=k,(re===null?t.memoizedState:re.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?Uf:Ac),e}function Ml(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return qi(e);if(e.$$typeof===wt)return ye(e)}throw Error(y(438,String(e)))}function _c(e){var t=null,n=k.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=k.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Dl(),k.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=Pg;return t.index++,n}function Dt(e,t){return typeof t=="function"?t(e):t}function Zo(e){var t=le();return bc(t,G,e)}function bc(e,t,n){var a=e.queue;if(a===null)throw Error(y(311));a.lastRenderedReducer=n;var i=e.baseQueue,o=a.pending;if(o!==null){if(i!==null){var r=i.next;i.next=o.next,o.next=r}t.baseQueue=i=o,a.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var s=r=null,u=null,p=t,g=!1;do{var b=p.lane&-536870913;if(b!==p.lane?(j&b)===b:(kt&b)===b){var h=p.revertLane;if(h===0)u!==null&&(u=u.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),b===ba&&(g=!0);else if((kt&h)===h){p=p.next,h===ba&&(g=!0);continue}else b={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},u===null?(s=u=b,r=o):u=u.next=b,k.lanes|=h,un|=h;b=p.action,Mn&&n(o,b),o=p.hasEagerState?p.eagerState:n(o,b)}else h={lane:b,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},u===null?(s=u=h,r=o):u=u.next=h,k.lanes|=b,un|=b;p=p.next}while(p!==null&&p!==t);if(u===null?r=o:u.next=s,!Ve(o,e.memoizedState)&&(ue=!0,g&&(n=pa,n!==null)))throw n;e.memoizedState=o,e.baseState=r,e.baseQueue=u,a.lastRenderedState=o}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Dr(e){var t=le(),n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var r=i=i.next;do o=e(o,r.action),r=r.next;while(r!==i);Ve(o,t.memoizedState)||(ue=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function rf(e,t,n){var a=k,i=le(),o=U;if(o){if(n===void 0)throw Error(y(407));n=n()}else n=t();var r=!Ve((G||i).memoizedState,n);if(r&&(i.memoizedState=n,ue=!0),i=i.queue,vc(uf.bind(null,a,i,e),[e]),i.getSnapshot!==t||r||re!==null&&re.memoizedState.tag&1){if(a.flags|=2048,ya(9,{destroy:void 0},cf.bind(null,a,i,n,t),null),V===null)throw Error(y(349));o||(kt&127)!==0||sf(a,t,n)}return n}function sf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=k.updateQueue,t===null?(t=Dl(),k.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function cf(e,t,n,a){t.value=n,t.getSnapshot=a,pf(t)&&df(e)}function uf(e,t,n){return n(function(){pf(t)&&df(e)})}function pf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ve(e,n)}catch{return!0}}function df(e){var t=Bn(e,2);t!==null&&De(t,e,2)}function xs(e){var t=Se();if(typeof e=="function"){var n=e;if(e=n(),Mn){Yt(!0);try{n()}finally{Yt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dt,lastRenderedState:e},t}function ff(e,t,n,a){return e.baseState=n,bc(e,G,typeof a=="function"?a:Dt)}function m0(e,t,n,a,i){if(jl(e))throw Error(y(485));if(e=t.action,e!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){o.listeners.push(r)}};T.T!==null?n(!0):o.isTransition=!1,a(o),n=t.pending,n===null?(o.next=t.pending=o,mf(t,o)):(o.next=n.next,t.pending=n.next=o)}}function mf(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var o=T.T,r={};T.T=r;try{var s=n(i,a),u=T.S;u!==null&&u(r,s),dp(e,t,s)}catch(p){zs(e,t,p)}finally{o!==null&&r.types!==null&&(o.types=r.types),T.T=o}}else try{o=n(i,a),dp(e,t,o)}catch(p){zs(e,t,p)}}function dp(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){fp(e,t,a)},function(a){return zs(e,t,a)}):fp(e,t,n)}function fp(e,t,n){t.status="fulfilled",t.value=n,gf(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,mf(e,n)))}function zs(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,gf(t),t=t.next;while(t!==a)}e.action=null}function gf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function hf(e,t){return t}function mp(e,t){if(U){var n=V.formState;if(n!==null){e:{var a=k;if(U){if(W){t:{for(var i=W,o=$e;i.nodeType!==8;){if(!o){i=null;break t}if(i=tt(i.nextSibling),i===null){i=null;break t}}o=i.data,i=o==="F!"||o==="F"?i:null}if(i){W=tt(i.nextSibling),a=i.data==="F!";break e}}sn(a)}a=!1}a&&(t=n[0])}}return n=Se(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hf,lastRenderedState:t},n.queue=a,n=Mf.bind(null,k,a),a.dispatch=n,a=xs(!1),o=wc.bind(null,k,!1,a.queue),a=Se(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=m0.bind(null,k,i,o,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function gp(e){var t=le();return _f(t,G,e)}function _f(e,t,n){if(t=bc(e,t,hf)[0],e=Zo(Dt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=qi(t)}catch(r){throw r===Ca?kl:r}else a=t;t=le();var i=t.queue,o=i.dispatch;return n!==t.memoizedState&&(k.flags|=2048,ya(9,{destroy:void 0},g0.bind(null,i,n),null)),[a,o,e]}function g0(e,t){e.action=t}function hp(e){var t=le(),n=G;if(n!==null)return _f(t,n,e);le(),t=t.memoizedState,n=le();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ya(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=k.updateQueue,t===null&&(t=Dl(),k.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function bf(){return le().memoizedState}function Qo(e,t,n,a){var i=Se();k.flags|=e,i.memoizedState=ya(1|t,{destroy:void 0},n,a===void 0?null:a)}function Ol(e,t,n,a){var i=le();a=a===void 0?null:a;var o=i.memoizedState.inst;G!==null&&a!==null&&dc(a,G.memoizedState.deps)?i.memoizedState=ya(t,o,n,a):(k.flags|=e,i.memoizedState=ya(1|t,o,n,a))}function _p(e,t){Qo(8390656,8,e,t)}function vc(e,t){Ol(2048,8,e,t)}function h0(e){k.flags|=4;var t=k.updateQueue;if(t===null)t=Dl(),k.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function vf(e){var t=le().memoizedState;return h0({ref:t,nextImpl:e}),function(){if((B&2)!==0)throw Error(y(440));return t.impl.apply(void 0,arguments)}}function yf(e,t){return Ol(4,2,e,t)}function xf(e,t){return Ol(4,4,e,t)}function zf(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function wf(e,t,n){n=n!=null?n.concat([e]):null,Ol(4,4,zf.bind(null,t,e),n)}function yc(){}function Af(e,t){var n=le();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&dc(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Sf(e,t){var n=le();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&dc(t,a[1]))return a[0];if(a=e(),Mn){Yt(!0);try{e()}finally{Yt(!1)}}return n.memoizedState=[a,t],a}function xc(e,t,n){return n===void 0||(kt&1073741824)!==0&&(j&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=fm(),k.lanes|=e,un|=e,n)}function Nf(e,t,n,a){return Ve(n,t)?n:va.current!==null?(e=xc(e,n,a),Ve(e,t)||(ue=!0),e):(kt&42)===0||(kt&1073741824)!==0&&(j&261930)===0?(ue=!0,e.memoizedState=n):(e=fm(),k.lanes|=e,un|=e,t)}function Tf(e,t,n,a,i){var o=q.p;q.p=o!==0&&8>o?o:8;var r=T.T,s={};T.T=s,wc(e,!1,t,n);try{var u=i(),p=T.S;if(p!==null&&p(s,u),u!==null&&typeof u=="object"&&typeof u.then=="function"){var g=p0(u,a);pi(e,t,g,Ge(e))}else pi(e,t,a,Ge(e))}catch(b){pi(e,t,{then:function(){},status:"rejected",reason:b},Ge())}finally{q.p=o,r!==null&&s.types!==null&&(r.types=s.types),T.T=r}}function _0(){}function ws(e,t,n,a){if(e.tag!==5)throw Error(y(476));var i=Ef(e).queue;Tf(e,i,t,An,n===null?_0:function(){return Cf(e),n(a)})}function Ef(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:An,baseState:An,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dt,lastRenderedState:An},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dt,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Cf(e){var t=Ef(e);t.next===null&&(t=e.alternate.memoizedState),pi(e,t.next.queue,{},Ge())}function zc(){return ye(Ei)}function kf(){return le().memoizedState}function Df(){return le().memoizedState}function b0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ge();e=$t(n);var a=en(t,e,n);a!==null&&(De(a,t,n),si(a,t,n)),t={cache:rc()},e.payload=t;return}t=t.return}}function v0(e,t,n){var a=Ge();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},jl(e)?Of(t,n):(n=ac(e,t,n,a),n!==null&&(De(n,e,a),jf(n,t,a)))}function Mf(e,t,n){var a=Ge();pi(e,t,n,a)}function pi(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(jl(e))Of(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var r=t.lastRenderedState,s=o(r,n);if(i.hasEagerState=!0,i.eagerState=s,Ve(s,r))return Cl(e,t,i,0),V===null&&El(),!1}catch{}if(n=ac(e,t,i,a),n!==null)return De(n,e,a),jf(n,t,a),!0}return!1}function wc(e,t,n,a){if(a={lane:2,revertLane:Mc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},jl(e)){if(t)throw Error(y(479))}else t=ac(e,n,a,2),t!==null&&De(t,e,2)}function jl(e){var t=e.alternate;return e===k||t!==null&&t===k}function Of(e,t){fa=rl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function jf(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,bd(e,n)}}var Si={readContext:ye,use:Ml,useCallback:ae,useContext:ae,useEffect:ae,useImperativeHandle:ae,useLayoutEffect:ae,useInsertionEffect:ae,useMemo:ae,useReducer:ae,useRef:ae,useState:ae,useDebugValue:ae,useDeferredValue:ae,useTransition:ae,useSyncExternalStore:ae,useId:ae,useHostTransitionStatus:ae,useFormState:ae,useActionState:ae,useOptimistic:ae,useMemoCache:ae,useCacheRefresh:ae};Si.useEffectEvent=ae;var Uf={readContext:ye,use:Ml,useCallback:function(e,t){return Se().memoizedState=[e,t===void 0?null:t],e},useContext:ye,useEffect:_p,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Qo(4194308,4,zf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Qo(4194308,4,e,t)},useInsertionEffect:function(e,t){Qo(4,2,e,t)},useMemo:function(e,t){var n=Se();t=t===void 0?null:t;var a=e();if(Mn){Yt(!0);try{e()}finally{Yt(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Se();if(n!==void 0){var i=n(t);if(Mn){Yt(!0);try{n(t)}finally{Yt(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=v0.bind(null,k,e),[a.memoizedState,e]},useRef:function(e){var t=Se();return e={current:e},t.memoizedState=e},useState:function(e){e=xs(e);var t=e.queue,n=Mf.bind(null,k,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:yc,useDeferredValue:function(e,t){var n=Se();return xc(n,e,t)},useTransition:function(){var e=xs(!1);return e=Tf.bind(null,k,e.queue,!0,!1),Se().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=k,i=Se();if(U){if(n===void 0)throw Error(y(407));n=n()}else{if(n=t(),V===null)throw Error(y(349));(j&127)!==0||sf(a,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,_p(uf.bind(null,a,o,e),[e]),a.flags|=2048,ya(9,{destroy:void 0},cf.bind(null,a,o,n,t),null),n},useId:function(){var e=Se(),t=V.identifierPrefix;if(U){var n=ut,a=ct;n=(a&~(1<<32-Le(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=sl++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=d0++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:zc,useFormState:mp,useActionState:mp,useOptimistic:function(e){var t=Se();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=wc.bind(null,k,!0,n),n.dispatch=t,[e,t]},useMemoCache:_c,useCacheRefresh:function(){return Se().memoizedState=b0.bind(null,k)},useEffectEvent:function(e){var t=Se(),n={impl:e};return t.memoizedState=n,function(){if((B&2)!==0)throw Error(y(440));return n.impl.apply(void 0,arguments)}}},Ac={readContext:ye,use:Ml,useCallback:Af,useContext:ye,useEffect:vc,useImperativeHandle:wf,useInsertionEffect:yf,useLayoutEffect:xf,useMemo:Sf,useReducer:Zo,useRef:bf,useState:function(){return Zo(Dt)},useDebugValue:yc,useDeferredValue:function(e,t){var n=le();return Nf(n,G.memoizedState,e,t)},useTransition:function(){var e=Zo(Dt)[0],t=le().memoizedState;return[typeof e=="boolean"?e:qi(e),t]},useSyncExternalStore:rf,useId:kf,useHostTransitionStatus:zc,useFormState:gp,useActionState:gp,useOptimistic:function(e,t){var n=le();return ff(n,G,e,t)},useMemoCache:_c,useCacheRefresh:Df};Ac.useEffectEvent=vf;var Rf={readContext:ye,use:Ml,useCallback:Af,useContext:ye,useEffect:vc,useImperativeHandle:wf,useInsertionEffect:yf,useLayoutEffect:xf,useMemo:Sf,useReducer:Dr,useRef:bf,useState:function(){return Dr(Dt)},useDebugValue:yc,useDeferredValue:function(e,t){var n=le();return G===null?xc(n,e,t):Nf(n,G.memoizedState,e,t)},useTransition:function(){var e=Dr(Dt)[0],t=le().memoizedState;return[typeof e=="boolean"?e:qi(e),t]},useSyncExternalStore:rf,useId:kf,useHostTransitionStatus:zc,useFormState:hp,useActionState:hp,useOptimistic:function(e,t){var n=le();return G!==null?ff(n,G,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:_c,useCacheRefresh:Df};Rf.useEffectEvent=vf;function Mr(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:P({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var As={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Ge(),i=$t(a);i.payload=t,n!=null&&(i.callback=n),t=en(e,i,a),t!==null&&(De(t,e,a),si(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Ge(),i=$t(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=en(e,i,a),t!==null&&(De(t,e,a),si(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ge(),a=$t(n);a.tag=2,t!=null&&(a.callback=t),t=en(e,a,n),t!==null&&(De(t,e,n),si(t,e,n))}};function bp(e,t,n,a,i,o,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,r):t.prototype&&t.prototype.isPureReactComponent?!yi(n,a)||!yi(i,o):!0}function vp(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&As.enqueueReplaceState(t,t.state,null)}function On(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=P({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function Bf(e){el(e)}function qf(e){console.error(e)}function Hf(e){el(e)}function cl(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function yp(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Ss(e,t,n){return n=$t(n),n.tag=3,n.payload={element:null},n.callback=function(){cl(e,t)},n}function Zf(e){return e=$t(e),e.tag=3,e}function Qf(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var o=a.value;e.payload=function(){return i(o)},e.callback=function(){yp(t,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){yp(t,n,a),typeof i!="function"&&(tn===null?tn=new Set([this]):tn.add(this));var s=a.stack;this.componentDidCatch(a.value,{componentStack:s!==null?s:""})})}function y0(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Ea(t,n,i,!0),n=Ie.current,n!==null){switch(n.tag){case 31:case 13:return et===null?ml():n.alternate===null&&ie===0&&(ie=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===il?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Gr(e,a,i)),!1;case 22:return n.flags|=65536,a===il?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Gr(e,a,i)),!1}throw Error(y(435,n.tag))}return Gr(e,a,i),ml(),!1}if(U)return t=Ie.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==ds&&(e=Error(y(422),{cause:a}),zi(Pe(e,n)))):(a!==ds&&(t=Error(y(423),{cause:a}),zi(Pe(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=Pe(a,n),i=Ss(e.stateNode,a,i),kr(e,i),ie!==4&&(ie=2)),!1;var o=Error(y(520),{cause:a});if(o=Pe(o,n),mi===null?mi=[o]:mi.push(o),ie!==4&&(ie=2),t===null)return!0;a=Pe(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Ss(n.stateNode,a,e),kr(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(tn===null||!tn.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Zf(i),Qf(i,e,n,a),kr(n,i),!1}n=n.return}while(n!==null);return!1}var Sc=Error(y(461)),ue=!1;function _e(e,t,n,a){t.child=e===null?ef(t,null,n,a):Dn(t,e.child,n,a)}function xp(e,t,n,a,i){n=n.render;var o=t.ref;if("ref"in a){var r={};for(var s in a)s!=="ref"&&(r[s]=a[s])}else r=a;return kn(t),a=fc(e,t,n,r,o,i),s=mc(),e!==null&&!ue?(gc(e,t,i),Mt(e,t,i)):(U&&s&&oc(t),t.flags|=1,_e(e,t,a,i),t.child)}function zp(e,t,n,a,i){if(e===null){var o=n.type;return typeof o=="function"&&!ic(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,Lf(e,t,o,a,i)):(e=qo(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Nc(e,i)){var r=o.memoizedProps;if(n=n.compare,n=n!==null?n:yi,n(r,a)&&e.ref===t.ref)return Mt(e,t,i)}return t.flags|=1,e=Nt(o,a),e.ref=t.ref,e.return=t,t.child=e}function Lf(e,t,n,a,i){if(e!==null){var o=e.memoizedProps;if(yi(o,a)&&e.ref===t.ref)if(ue=!1,t.pendingProps=a=o,Nc(e,i))(e.flags&131072)!==0&&(ue=!0);else return t.lanes=e.lanes,Mt(e,t,i)}return Ns(e,t,n,a,i)}function Gf(e,t,n,a){var i=a.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~o}else a=0,t.child=null;return wp(e,t,o,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ho(t,o!==null?o.cachePool:null),o!==null?pp(t,o):vs(),af(t);else return a=t.lanes=536870912,wp(e,t,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(Ho(t,o.cachePool),pp(t,o),Vt(t),t.memoizedState=null):(e!==null&&Ho(t,null),vs(),Vt(t));return _e(e,t,i,n),t.child}function ni(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function wp(e,t,n,a,i){var o=sc();return o=o===null?null:{parent:ce._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&Ho(t,null),vs(),af(t),e!==null&&Ea(e,t,a,!0),t.childLanes=i,null}function Lo(e,t){return t=ul({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ap(e,t,n){return Dn(t,e.child,null,n),e=Lo(t,t.pendingProps),e.flags|=2,Be(t),t.memoizedState=null,e}function x0(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(U){if(a.mode==="hidden")return e=Lo(t,a),t.lanes=536870912,ni(null,e);if(ys(t),(e=W)?(e=Um(e,$e),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:rn!==null?{id:ct,overflow:ut}:null,retryLane:536870912,hydrationErrors:null},n=Kd(e),n.return=t,t.child=n,ve=t,W=null)):e=null,e===null)throw sn(t);return t.lanes=536870912,null}return Lo(t,a)}var o=e.memoizedState;if(o!==null){var r=o.dehydrated;if(ys(t),i)if(t.flags&256)t.flags&=-257,t=Ap(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(y(558));else if(ue||Ea(e,t,n,!1),i=(n&e.childLanes)!==0,ue||i){if(a=V,a!==null&&(r=vd(a,n),r!==0&&r!==o.retryLane))throw o.retryLane=r,Bn(e,r),De(a,e,r),Sc;ml(),t=Ap(e,t,n)}else e=o.treeContext,W=tt(r.nextSibling),ve=t,U=!0,Pt=null,$e=!1,e!==null&&Fd(t,e),t=Lo(t,a),t.flags|=4096;return t}return e=Nt(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Go(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(y(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Ns(e,t,n,a,i){return kn(t),n=fc(e,t,n,a,void 0,i),a=mc(),e!==null&&!ue?(gc(e,t,i),Mt(e,t,i)):(U&&a&&oc(t),t.flags|=1,_e(e,t,n,i),t.child)}function Sp(e,t,n,a,i,o){return kn(t),t.updateQueue=null,n=lf(t,a,n,i),of(e),a=mc(),e!==null&&!ue?(gc(e,t,o),Mt(e,t,o)):(U&&a&&oc(t),t.flags|=1,_e(e,t,n,o),t.child)}function Np(e,t,n,a,i){if(kn(t),t.stateNode===null){var o=ia,r=n.contextType;typeof r=="object"&&r!==null&&(o=ye(r)),o=new n(a,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=As,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=a,o.state=t.memoizedState,o.refs={},uc(t),r=n.contextType,o.context=typeof r=="object"&&r!==null?ye(r):ia,o.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Mr(t,n,r,a),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(r=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),r!==o.state&&As.enqueueReplaceState(o,o.state,null),ui(t,a,o,i),ci(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){o=t.stateNode;var s=t.memoizedProps,u=On(n,s);o.props=u;var p=o.context,g=n.contextType;r=ia,typeof g=="object"&&g!==null&&(r=ye(g));var b=n.getDerivedStateFromProps;g=typeof b=="function"||typeof o.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,g||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s||p!==r)&&vp(t,o,a,r),Qt=!1;var h=t.memoizedState;o.state=h,ui(t,a,o,i),ci(),p=t.memoizedState,s||h!==p||Qt?(typeof b=="function"&&(Mr(t,n,b,a),p=t.memoizedState),(u=Qt||bp(t,n,u,a,h,p,r))?(g||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=p),o.props=a,o.state=p,o.context=r,a=u):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{o=t.stateNode,_s(e,t),r=t.memoizedProps,g=On(n,r),o.props=g,b=t.pendingProps,h=o.context,p=n.contextType,u=ia,typeof p=="object"&&p!==null&&(u=ye(p)),s=n.getDerivedStateFromProps,(p=typeof s=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(r!==b||h!==u)&&vp(t,o,a,u),Qt=!1,h=t.memoizedState,o.state=h,ui(t,a,o,i),ci();var m=t.memoizedState;r!==b||h!==m||Qt||e!==null&&e.dependencies!==null&&al(e.dependencies)?(typeof s=="function"&&(Mr(t,n,s,a),m=t.memoizedState),(g=Qt||bp(t,n,g,a,h,m,u)||e!==null&&e.dependencies!==null&&al(e.dependencies))?(p||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,m,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,m,u)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=m),o.props=a,o.state=m,o.context=u,a=g):(typeof o.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),a=!1)}return o=a,Go(e,t),a=(t.flags&128)!==0,o||a?(o=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&a?(t.child=Dn(t,e.child,null,i),t.child=Dn(t,null,n,i)):_e(e,t,n,i),t.memoizedState=o.state,e=t.child):e=Mt(e,t,i),e}function Tp(e,t,n,a){return Cn(),t.flags|=256,_e(e,t,n,a),t.child}var Or={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function jr(e){return{baseLanes:e,cachePool:Wd()}}function Ur(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=He),e}function Vf(e,t,n){var a=t.pendingProps,i=!1,o=(t.flags&128)!==0,r;if((r=o)||(r=e!==null&&e.memoizedState===null?!1:(oe.current&2)!==0),r&&(i=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(U){if(i?Gt(t):Vt(t),(e=W)?(e=Um(e,$e),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:rn!==null?{id:ct,overflow:ut}:null,retryLane:536870912,hydrationErrors:null},n=Kd(e),n.return=t,t.child=n,ve=t,W=null)):e=null,e===null)throw sn(t);return Zs(e)?t.lanes=32:t.lanes=536870912,null}var s=a.children;return a=a.fallback,i?(Vt(t),i=t.mode,s=ul({mode:"hidden",children:s},i),a=Sn(a,i,n,null),s.return=t,a.return=t,s.sibling=a,t.child=s,a=t.child,a.memoizedState=jr(n),a.childLanes=Ur(e,r,n),t.memoizedState=Or,ni(null,a)):(Gt(t),Ts(t,s))}var u=e.memoizedState;if(u!==null&&(s=u.dehydrated,s!==null)){if(o)t.flags&256?(Gt(t),t.flags&=-257,t=Rr(e,t,n)):t.memoizedState!==null?(Vt(t),t.child=e.child,t.flags|=128,t=null):(Vt(t),s=a.fallback,i=t.mode,a=ul({mode:"visible",children:a.children},i),s=Sn(s,i,n,null),s.flags|=2,a.return=t,s.return=t,a.sibling=s,t.child=a,Dn(t,e.child,null,n),a=t.child,a.memoizedState=jr(n),a.childLanes=Ur(e,r,n),t.memoizedState=Or,t=ni(null,a));else if(Gt(t),Zs(s)){if(r=s.nextSibling&&s.nextSibling.dataset,r)var p=r.dgst;r=p,a=Error(y(419)),a.stack="",a.digest=r,zi({value:a,source:null,stack:null}),t=Rr(e,t,n)}else if(ue||Ea(e,t,n,!1),r=(n&e.childLanes)!==0,ue||r){if(r=V,r!==null&&(a=vd(r,n),a!==0&&a!==u.retryLane))throw u.retryLane=a,Bn(e,a),De(r,e,a),Sc;Hs(s)||ml(),t=Rr(e,t,n)}else Hs(s)?(t.flags|=192,t.child=e.child,t=null):(e=u.treeContext,W=tt(s.nextSibling),ve=t,U=!0,Pt=null,$e=!1,e!==null&&Fd(t,e),t=Ts(t,a.children),t.flags|=4096);return t}return i?(Vt(t),s=a.fallback,i=t.mode,u=e.child,p=u.sibling,a=Nt(u,{mode:"hidden",children:a.children}),a.subtreeFlags=u.subtreeFlags&65011712,p!==null?s=Nt(p,s):(s=Sn(s,i,n,null),s.flags|=2),s.return=t,a.return=t,a.sibling=s,t.child=a,ni(null,a),a=t.child,s=e.child.memoizedState,s===null?s=jr(n):(i=s.cachePool,i!==null?(u=ce._currentValue,i=i.parent!==u?{parent:u,pool:u}:i):i=Wd(),s={baseLanes:s.baseLanes|n,cachePool:i}),a.memoizedState=s,a.childLanes=Ur(e,r,n),t.memoizedState=Or,ni(e.child,a)):(Gt(t),n=e.child,e=n.sibling,n=Nt(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Ts(e,t){return t=ul({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ul(e,t){return e=qe(22,e,null,t),e.lanes=0,e}function Rr(e,t,n){return Dn(t,e.child,null,n),e=Ts(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ep(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),ms(e.return,t,n)}function Br(e,t,n,a,i,o){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:o}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=n,r.tailMode=i,r.treeForkCount=o)}function If(e,t,n){var a=t.pendingProps,i=a.revealOrder,o=a.tail;a=a.children;var r=oe.current,s=(r&2)!==0;if(s?(r=r&1|2,t.flags|=128):r&=1,I(oe,r),_e(e,t,a,n),a=U?xi:0,!s&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ep(e,n,t);else if(e.tag===19)Ep(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&ll(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Br(t,!1,i,n,o,a);break;case"backwards":case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ll(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Br(t,!0,n,null,o,a);break;case"together":Br(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function Mt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),un|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ea(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(y(153));if(t.child!==null){for(e=t.child,n=Nt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Nt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Nc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&al(e)))}function z0(e,t,n){switch(t.tag){case 3:Jo(t,t.stateNode.containerInfo),Lt(t,ce,e.memoizedState.cache),Cn();break;case 27:case 5:ts(t);break;case 4:Jo(t,t.stateNode.containerInfo);break;case 10:Lt(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ys(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(Gt(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Vf(e,t,n):(Gt(t),e=Mt(e,t,n),e!==null?e.sibling:null);Gt(t);break;case 19:var i=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||(Ea(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return If(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),I(oe,oe.current),a)break;return null;case 22:return t.lanes=0,Gf(e,t,n,t.pendingProps);case 24:Lt(t,ce,e.memoizedState.cache)}return Mt(e,t,n)}function Yf(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ue=!0;else{if(!Nc(e,n)&&(t.flags&128)===0)return ue=!1,z0(e,t,n);ue=(e.flags&131072)!==0}else ue=!1,U&&(t.flags&1048576)!==0&&Xd(t,xi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=zn(t.elementType),t.type=e,typeof e=="function")ic(e)?(a=On(e,a),t.tag=1,t=Np(null,t,e,a,n)):(t.tag=0,t=Ns(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===Vs){t.tag=11,t=xp(null,t,e,a,n);break e}else if(i===Is){t.tag=14,t=zp(null,t,e,a,n);break e}}throw t=$r(e)||e,Error(y(306,t,""))}}return t;case 0:return Ns(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=On(a,t.pendingProps),Np(e,t,a,i,n);case 3:e:{if(Jo(t,t.stateNode.containerInfo),e===null)throw Error(y(387));a=t.pendingProps;var o=t.memoizedState;i=o.element,_s(e,t),ui(t,a,null,n);var r=t.memoizedState;if(a=r.cache,Lt(t,ce,a),a!==o.cache&&gs(t,[ce],n,!0),ci(),a=r.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Tp(e,t,a,n);break e}else if(a!==i){i=Pe(Error(y(424)),t),zi(i),t=Tp(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,W=tt(e.firstChild),ve=t,U=!0,Pt=null,$e=!0,n=ef(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Cn(),a===i){t=Mt(e,t,n);break e}_e(e,t,a,n)}t=t.child}return t;case 26:return Go(e,t),e===null?(n=Jp(t.type,null,t.pendingProps,null))?t.memoizedState=n:U||(n=t.type,e=t.pendingProps,a=bl(Wt.current).createElement(n),a[be]=t,a[Me]=e,xe(a,n,e),ge(a),t.stateNode=a):t.memoizedState=Jp(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ts(t),e===null&&U&&(a=t.stateNode=Rm(t.type,t.pendingProps,Wt.current),ve=t,$e=!0,i=W,dn(t.type)?(Qs=i,W=tt(a.firstChild)):W=i),_e(e,t,t.pendingProps.children,n),Go(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&U&&((i=a=W)&&(a=J0(a,t.type,t.pendingProps,$e),a!==null?(t.stateNode=a,ve=t,W=tt(a.firstChild),$e=!1,i=!0):i=!1),i||sn(t)),ts(t),i=t.type,o=t.pendingProps,r=e!==null?e.memoizedProps:null,a=o.children,Bs(i,o)?a=null:r!==null&&Bs(i,r)&&(t.flags|=32),t.memoizedState!==null&&(i=fc(e,t,f0,null,null,n),Ei._currentValue=i),Go(e,t),_e(e,t,a,n),t.child;case 6:return e===null&&U&&((e=n=W)&&(n=W0(n,t.pendingProps,$e),n!==null?(t.stateNode=n,ve=t,W=null,e=!0):e=!1),e||sn(t)),null;case 13:return Vf(e,t,n);case 4:return Jo(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Dn(t,null,a,n):_e(e,t,a,n),t.child;case 11:return xp(e,t,t.type,t.pendingProps,n);case 7:return _e(e,t,t.pendingProps,n),t.child;case 8:return _e(e,t,t.pendingProps.children,n),t.child;case 12:return _e(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,Lt(t,t.type,a.value),_e(e,t,a.children,n),t.child;case 9:return i=t.type._context,a=t.pendingProps.children,kn(t),i=ye(i),a=a(i),t.flags|=1,_e(e,t,a,n),t.child;case 14:return zp(e,t,t.type,t.pendingProps,n);case 15:return Lf(e,t,t.type,t.pendingProps,n);case 19:return If(e,t,n);case 31:return x0(e,t,n);case 22:return Gf(e,t,n,t.pendingProps);case 24:return kn(t),a=ye(ce),e===null?(i=sc(),i===null&&(i=V,o=rc(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:a,cache:i},uc(t),Lt(t,ce,i)):((e.lanes&n)!==0&&(_s(e,t),ui(t,null,null,n),ci()),i=e.memoizedState,o=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Lt(t,ce,a)):(a=o.cache,Lt(t,ce,a),a!==i.cache&&gs(t,[ce],n,!0))),_e(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(y(156,t.tag))}function _t(e){e.flags|=4}function qr(e,t,n,a,i){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(hm())e.flags|=8192;else throw Tn=il,cc}else e.flags&=-16777217}function Cp(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Hm(t))if(hm())e.flags|=8192;else throw Tn=il,cc}function To(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?hd():536870912,e.lanes|=t,xa|=t)}function Fa(e,t){if(!U)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function J(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&65011712,a|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function w0(e,t,n){var a=t.pendingProps;switch(lc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return J(t),null;case 1:return J(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Tt(ce),ga(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Yn(t)?_t(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Cr())),J(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(_t(t),o!==null?(J(t),Cp(t,o)):(J(t),qr(t,i,null,a,n))):o?o!==e.memoizedState?(_t(t),J(t),Cp(t,o)):(J(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&_t(t),J(t),qr(t,i,e,a,n)),null;case 27:if(Wo(t),n=Wt.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&_t(t);else{if(!a){if(t.stateNode===null)throw Error(y(166));return J(t),null}e=dt.current,Yn(t)?ip(t,e):(e=Rm(i,a,n),t.stateNode=e,_t(t))}return J(t),null;case 5:if(Wo(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&_t(t);else{if(!a){if(t.stateNode===null)throw Error(y(166));return J(t),null}if(o=dt.current,Yn(t))ip(t,o);else{var r=bl(Wt.current);switch(o){case 1:o=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:o=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":o=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":o=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":o=r.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?r.createElement(i,{is:a.is}):r.createElement(i)}}o[be]=t,o[Me]=a;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)o.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=o;e:switch(xe(o,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&_t(t)}}return J(t),qr(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&_t(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(y(166));if(e=Wt.current,Yn(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=ve,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[be]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Mm(e.nodeValue,n)),e||sn(t,!0)}else e=bl(e).createTextNode(a),e[be]=t,t.stateNode=e}return J(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Yn(t),n!==null){if(e===null){if(!a)throw Error(y(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(557));e[be]=t}else Cn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;J(t),e=!1}else n=Cr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Be(t),t):(Be(t),null);if((t.flags&128)!==0)throw Error(y(558))}return J(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Yn(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(y(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(y(317));i[be]=t}else Cn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;J(t),i=!1}else i=Cr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Be(t),t):(Be(t),null)}return Be(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),To(t,t.updateQueue),J(t),null);case 4:return ga(),e===null&&Oc(t.stateNode.containerInfo),J(t),null;case 10:return Tt(t.type),J(t),null;case 19:if(he(oe),a=t.memoizedState,a===null)return J(t),null;if(i=(t.flags&128)!==0,o=a.rendering,o===null)if(i)Fa(a,!1);else{if(ie!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=ll(e),o!==null){for(t.flags|=128,Fa(a,!1),e=o.updateQueue,t.updateQueue=e,To(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Yd(n,e),n=n.sibling;return I(oe,oe.current&1|2),U&&xt(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Ze()>dl&&(t.flags|=128,i=!0,Fa(a,!1),t.lanes=4194304)}else{if(!i)if(e=ll(o),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,To(t,e),Fa(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!U)return J(t),null}else 2*Ze()-a.renderingStartTime>dl&&n!==536870912&&(t.flags|=128,i=!0,Fa(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(e=a.last,e!==null?e.sibling=o:t.child=o,a.last=o)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Ze(),e.sibling=null,n=oe.current,I(oe,i?n&1|2:n&1),U&&xt(t,a.treeForkCount),e):(J(t),null);case 22:case 23:return Be(t),pc(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(J(t),t.subtreeFlags&6&&(t.flags|=8192)):J(t),n=t.updateQueue,n!==null&&To(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&he(Nn),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Tt(ce),J(t),null;case 25:return null;case 30:return null}throw Error(y(156,t.tag))}function A0(e,t){switch(lc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Tt(ce),ga(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Wo(t),null;case 31:if(t.memoizedState!==null){if(Be(t),t.alternate===null)throw Error(y(340));Cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Be(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(y(340));Cn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return he(oe),null;case 4:return ga(),null;case 10:return Tt(t.type),null;case 22:case 23:return Be(t),pc(),e!==null&&he(Nn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Tt(ce),null;case 25:return null;default:return null}}function Kf(e,t){switch(lc(t),t.tag){case 3:Tt(ce),ga();break;case 26:case 27:case 5:Wo(t);break;case 4:ga();break;case 31:t.memoizedState!==null&&Be(t);break;case 13:Be(t);break;case 19:he(oe);break;case 10:Tt(t.type);break;case 22:case 23:Be(t),pc(),e!==null&&he(Nn);break;case 24:Tt(ce)}}function Hi(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var o=n.create,r=n.inst;a=o(),r.destroy=a}n=n.next}while(n!==i)}}catch(s){Q(t,t.return,s)}}function cn(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var o=i.next;a=o;do{if((a.tag&e)===e){var r=a.inst,s=r.destroy;if(s!==void 0){r.destroy=void 0,i=t;var u=n,p=s;try{p()}catch(g){Q(i,u,g)}}}a=a.next}while(a!==o)}}catch(g){Q(t,t.return,g)}}function Xf(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{nf(t,n)}catch(a){Q(e,e.return,a)}}}function Ff(e,t,n){n.props=On(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Q(e,t,a)}}function di(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(i){Q(e,t,i)}}function pt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){Q(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){Q(e,t,i)}else n.current=null}function Jf(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){Q(e,e.return,i)}}function Hr(e,t,n){try{var a=e.stateNode;V0(a,e.type,n,t),a[Me]=t}catch(i){Q(e,e.return,i)}}function Wf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&dn(e.type)||e.tag===4}function Zr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&dn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Es(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=At));else if(a!==4&&(a===27&&dn(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Es(e,t,n),e=e.sibling;e!==null;)Es(e,t,n),e=e.sibling}function pl(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&dn(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(pl(e,t,n),e=e.sibling;e!==null;)pl(e,t,n),e=e.sibling}function Pf(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);xe(t,a,n),t[be]=e,t[Me]=n}catch(o){Q(e,e.return,o)}}var zt=!1,se=!1,Qr=!1,kp=typeof WeakSet=="function"?WeakSet:Set,me=null;function S0(e,t){if(e=e.containerInfo,Us=zl,e=qd(e),tc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var i=a.anchorOffset,o=a.focusNode;a=a.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var r=0,s=-1,u=-1,p=0,g=0,b=e,h=null;t:for(;;){for(var m;b!==n||i!==0&&b.nodeType!==3||(s=r+i),b!==o||a!==0&&b.nodeType!==3||(u=r+a),b.nodeType===3&&(r+=b.nodeValue.length),(m=b.firstChild)!==null;)h=b,b=m;for(;;){if(b===e)break t;if(h===n&&++p===i&&(s=r),h===o&&++g===a&&(u=r),(m=b.nextSibling)!==null)break;b=h,h=b.parentNode}b=m}n=s===-1||u===-1?null:{start:s,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Rs={focusedElem:e,selectionRange:n},zl=!1,me=t;me!==null;)if(t=me,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,me=e;else for(;me!==null;){switch(t=me,o=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)i=e[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&o!==null){e=void 0,n=t,i=o.memoizedProps,o=o.memoizedState,a=n.stateNode;try{var z=On(n.type,i);e=a.getSnapshotBeforeUpdate(z,o),a.__reactInternalSnapshotBeforeUpdate=e}catch(w){Q(n,n.return,w)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)qs(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":qs(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(y(163))}if(e=t.sibling,e!==null){e.return=t.return,me=e;break}me=t.return}}function $f(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:vt(e,n),a&4&&Hi(5,n);break;case 1:if(vt(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Q(n,n.return,r)}else{var i=On(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Q(n,n.return,r)}}a&64&&Xf(n),a&512&&di(n,n.return);break;case 3:if(vt(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{nf(e,t)}catch(r){Q(n,n.return,r)}}break;case 27:t===null&&a&4&&Pf(n);case 26:case 5:vt(e,n),t===null&&a&4&&Jf(n),a&512&&di(n,n.return);break;case 12:vt(e,n);break;case 31:vt(e,n),a&4&&nm(e,n);break;case 13:vt(e,n),a&4&&am(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=j0.bind(null,n),P0(e,n))));break;case 22:if(a=n.memoizedState!==null||zt,!a){t=t!==null&&t.memoizedState!==null||se,i=zt;var o=se;zt=a,(se=t)&&!o?yt(e,n,(n.subtreeFlags&8772)!==0):vt(e,n),zt=i,se=o}break;case 30:break;default:vt(e,n)}}function em(e){var t=e.alternate;t!==null&&(e.alternate=null,em(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Fs(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ee=null,Ce=!1;function bt(e,t,n){for(n=n.child;n!==null;)tm(e,t,n),n=n.sibling}function tm(e,t,n){if(Qe&&typeof Qe.onCommitFiberUnmount=="function")try{Qe.onCommitFiberUnmount(Mi,n)}catch{}switch(n.tag){case 26:se||pt(n,t),bt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:se||pt(n,t);var a=ee,i=Ce;dn(n.type)&&(ee=n.stateNode,Ce=!1),bt(e,t,n),hi(n.stateNode),ee=a,Ce=i;break;case 5:se||pt(n,t);case 6:if(a=ee,i=Ce,ee=null,bt(e,t,n),ee=a,Ce=i,ee!==null)if(Ce)try{(ee.nodeType===9?ee.body:ee.nodeName==="HTML"?ee.ownerDocument.body:ee).removeChild(n.stateNode)}catch(o){Q(n,t,o)}else try{ee.removeChild(n.stateNode)}catch(o){Q(n,t,o)}break;case 18:ee!==null&&(Ce?(e=ee,Ip(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Sa(e)):Ip(ee,n.stateNode));break;case 4:a=ee,i=Ce,ee=n.stateNode.containerInfo,Ce=!0,bt(e,t,n),ee=a,Ce=i;break;case 0:case 11:case 14:case 15:cn(2,n,t),se||cn(4,n,t),bt(e,t,n);break;case 1:se||(pt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Ff(n,t,a)),bt(e,t,n);break;case 21:bt(e,t,n);break;case 22:se=(a=se)||n.memoizedState!==null,bt(e,t,n),se=a;break;default:bt(e,t,n)}}function nm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Sa(e)}catch(n){Q(t,t.return,n)}}}function am(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Sa(e)}catch(n){Q(t,t.return,n)}}function N0(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new kp),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new kp),t;default:throw Error(y(435,e.tag))}}function Eo(e,t){var n=N0(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=U0.bind(null,e,a);a.then(i,i)}})}function Te(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a],o=e,r=t,s=r;e:for(;s!==null;){switch(s.tag){case 27:if(dn(s.type)){ee=s.stateNode,Ce=!1;break e}break;case 5:ee=s.stateNode,Ce=!1;break e;case 3:case 4:ee=s.stateNode.containerInfo,Ce=!0;break e}s=s.return}if(ee===null)throw Error(y(160));tm(o,r,i),ee=null,Ce=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)im(t,e),t=t.sibling}var ot=null;function im(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Te(t,e),Ee(e),a&4&&(cn(3,e,e.return),Hi(3,e),cn(5,e,e.return));break;case 1:Te(t,e),Ee(e),a&512&&(se||n===null||pt(n,n.return)),a&64&&zt&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var i=ot;if(Te(t,e),Ee(e),a&512&&(se||n===null||pt(n,n.return)),a&4){var o=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,i=i.ownerDocument||i;t:switch(a){case"title":o=i.getElementsByTagName("title")[0],(!o||o[Ui]||o[be]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=i.createElement(a),i.head.insertBefore(o,i.querySelector("head > title"))),xe(o,a,n),o[be]=e,ge(o),a=o;break e;case"link":var r=Pp("link","href",i).get(a+(n.href||""));if(r){for(var s=0;s<r.length;s++)if(o=r[s],o.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&o.getAttribute("rel")===(n.rel==null?null:n.rel)&&o.getAttribute("title")===(n.title==null?null:n.title)&&o.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(s,1);break t}}o=i.createElement(a),xe(o,a,n),i.head.appendChild(o);break;case"meta":if(r=Pp("meta","content",i).get(a+(n.content||""))){for(s=0;s<r.length;s++)if(o=r[s],o.getAttribute("content")===(n.content==null?null:""+n.content)&&o.getAttribute("name")===(n.name==null?null:n.name)&&o.getAttribute("property")===(n.property==null?null:n.property)&&o.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(s,1);break t}}o=i.createElement(a),xe(o,a,n),i.head.appendChild(o);break;default:throw Error(y(468,a))}o[be]=e,ge(o),a=o}e.stateNode=a}else $p(i,e.type,e.stateNode);else e.stateNode=Wp(i,a,e.memoizedProps);else o!==a?(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,a===null?$p(i,e.type,e.stateNode):Wp(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Hr(e,e.memoizedProps,n.memoizedProps)}break;case 27:Te(t,e),Ee(e),a&512&&(se||n===null||pt(n,n.return)),n!==null&&a&4&&Hr(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Te(t,e),Ee(e),a&512&&(se||n===null||pt(n,n.return)),e.flags&32){i=e.stateNode;try{_a(i,"")}catch(z){Q(e,e.return,z)}}a&4&&e.stateNode!=null&&(i=e.memoizedProps,Hr(e,i,n!==null?n.memoizedProps:i)),a&1024&&(Qr=!0);break;case 6:if(Te(t,e),Ee(e),a&4){if(e.stateNode===null)throw Error(y(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(z){Q(e,e.return,z)}}break;case 3:if(Yo=null,i=ot,ot=vl(t.containerInfo),Te(t,e),ot=i,Ee(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{Sa(t.containerInfo)}catch(z){Q(e,e.return,z)}Qr&&(Qr=!1,om(e));break;case 4:a=ot,ot=vl(e.stateNode.containerInfo),Te(t,e),Ee(e),ot=a;break;case 12:Te(t,e),Ee(e);break;case 31:Te(t,e),Ee(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Eo(e,a)));break;case 13:Te(t,e),Ee(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Ul=Ze()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Eo(e,a)));break;case 22:i=e.memoizedState!==null;var u=n!==null&&n.memoizedState!==null,p=zt,g=se;if(zt=p||i,se=g||u,Te(t,e),se=g,zt=p,Ee(e),a&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||u||zt||se||wn(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){u=n=t;try{if(o=u.stateNode,i)r=o.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{s=u.stateNode;var b=u.memoizedProps.style,h=b!=null&&b.hasOwnProperty("display")?b.display:null;s.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(z){Q(u,u.return,z)}}}else if(t.tag===6){if(n===null){u=t;try{u.stateNode.nodeValue=i?"":u.memoizedProps}catch(z){Q(u,u.return,z)}}}else if(t.tag===18){if(n===null){u=t;try{var m=u.stateNode;i?Yp(m,!0):Yp(u.stateNode,!1)}catch(z){Q(u,u.return,z)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Eo(e,n))));break;case 19:Te(t,e),Ee(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Eo(e,a)));break;case 30:break;case 21:break;default:Te(t,e),Ee(e)}}function Ee(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Wf(a)){n=a;break}a=a.return}if(n==null)throw Error(y(160));switch(n.tag){case 27:var i=n.stateNode,o=Zr(e);pl(e,o,i);break;case 5:var r=n.stateNode;n.flags&32&&(_a(r,""),n.flags&=-33);var s=Zr(e);pl(e,s,r);break;case 3:case 4:var u=n.stateNode.containerInfo,p=Zr(e);Es(e,p,u);break;default:throw Error(y(161))}}catch(g){Q(e,e.return,g)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function om(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;om(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function vt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)$f(e,t.alternate,t),t=t.sibling}function wn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:cn(4,t,t.return),wn(t);break;case 1:pt(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Ff(t,t.return,n),wn(t);break;case 27:hi(t.stateNode);case 26:case 5:pt(t,t.return),wn(t);break;case 22:t.memoizedState===null&&wn(t);break;case 30:wn(t);break;default:wn(t)}e=e.sibling}}function yt(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,i=e,o=t,r=o.flags;switch(o.tag){case 0:case 11:case 15:yt(i,o,n),Hi(4,o);break;case 1:if(yt(i,o,n),a=o,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(p){Q(a,a.return,p)}if(a=o,i=a.updateQueue,i!==null){var s=a.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)tf(u[i],s)}catch(p){Q(a,a.return,p)}}n&&r&64&&Xf(o),di(o,o.return);break;case 27:Pf(o);case 26:case 5:yt(i,o,n),n&&a===null&&r&4&&Jf(o),di(o,o.return);break;case 12:yt(i,o,n);break;case 31:yt(i,o,n),n&&r&4&&nm(i,o);break;case 13:yt(i,o,n),n&&r&4&&am(i,o);break;case 22:o.memoizedState===null&&yt(i,o,n),di(o,o.return);break;case 30:break;default:yt(i,o,n)}t=t.sibling}}function Tc(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Bi(n))}function Ec(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bi(e))}function it(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)lm(e,t,n,a),t=t.sibling}function lm(e,t,n,a){var i=t.flags;switch(t.tag){case 0:case 11:case 15:it(e,t,n,a),i&2048&&Hi(9,t);break;case 1:it(e,t,n,a);break;case 3:it(e,t,n,a),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Bi(e)));break;case 12:if(i&2048){it(e,t,n,a),e=t.stateNode;try{var o=t.memoizedProps,r=o.id,s=o.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(u){Q(t,t.return,u)}}else it(e,t,n,a);break;case 31:it(e,t,n,a);break;case 13:it(e,t,n,a);break;case 23:break;case 22:o=t.stateNode,r=t.alternate,t.memoizedState!==null?o._visibility&2?it(e,t,n,a):fi(e,t):o._visibility&2?it(e,t,n,a):(o._visibility|=2,Xn(e,t,n,a,(t.subtreeFlags&10256)!==0||!1)),i&2048&&Tc(r,t);break;case 24:it(e,t,n,a),i&2048&&Ec(t.alternate,t);break;default:it(e,t,n,a)}}function Xn(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,r=t,s=n,u=a,p=r.flags;switch(r.tag){case 0:case 11:case 15:Xn(o,r,s,u,i),Hi(8,r);break;case 23:break;case 22:var g=r.stateNode;r.memoizedState!==null?g._visibility&2?Xn(o,r,s,u,i):fi(o,r):(g._visibility|=2,Xn(o,r,s,u,i)),i&&p&2048&&Tc(r.alternate,r);break;case 24:Xn(o,r,s,u,i),i&&p&2048&&Ec(r.alternate,r);break;default:Xn(o,r,s,u,i)}t=t.sibling}}function fi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:fi(n,a),i&2048&&Tc(a.alternate,a);break;case 24:fi(n,a),i&2048&&Ec(a.alternate,a);break;default:fi(n,a)}t=t.sibling}}var ai=8192;function Kn(e,t,n){if(e.subtreeFlags&ai)for(e=e.child;e!==null;)rm(e,t,n),e=e.sibling}function rm(e,t,n){switch(e.tag){case 26:Kn(e,t,n),e.flags&ai&&e.memoizedState!==null&&u_(n,ot,e.memoizedState,e.memoizedProps);break;case 5:Kn(e,t,n);break;case 3:case 4:var a=ot;ot=vl(e.stateNode.containerInfo),Kn(e,t,n),ot=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=ai,ai=16777216,Kn(e,t,n),ai=a):Kn(e,t,n));break;default:Kn(e,t,n)}}function sm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ja(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];me=a,um(a,e)}sm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)cm(e),e=e.sibling}function cm(e){switch(e.tag){case 0:case 11:case 15:Ja(e),e.flags&2048&&cn(9,e,e.return);break;case 3:Ja(e);break;case 12:Ja(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Vo(e)):Ja(e);break;default:Ja(e)}}function Vo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];me=a,um(a,e)}sm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:cn(8,t,t.return),Vo(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Vo(t));break;default:Vo(t)}e=e.sibling}}function um(e,t){for(;me!==null;){var n=me;switch(n.tag){case 0:case 11:case 15:cn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Bi(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,me=a;else e:for(n=e;me!==null;){a=me;var i=a.sibling,o=a.return;if(em(a),a===n){me=null;break e}if(i!==null){i.return=o,me=i;break e}me=o}}}var T0={getCacheForType:function(e){var t=ye(ce),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ye(ce).controller.signal}},E0=typeof WeakMap=="function"?WeakMap:Map,B=0,V=null,O=null,j=0,Z=0,Re=null,Xt=!1,ka=!1,Cc=!1,Ot=0,ie=0,un=0,En=0,kc=0,He=0,xa=0,mi=null,ke=null,Cs=!1,Ul=0,pm=0,dl=1/0,fl=null,tn=null,de=0,nn=null,za=null,Et=0,ks=0,Ds=null,dm=null,gi=0,Ms=null;function Ge(){return(B&2)!==0&&j!==0?j&-j:T.T!==null?Mc():yd()}function fm(){if(He===0)if((j&536870912)===0||U){var e=bo;bo<<=1,(bo&3932160)===0&&(bo=262144),He=e}else He=536870912;return e=Ie.current,e!==null&&(e.flags|=32),He}function De(e,t,n){(e===V&&(Z===2||Z===9)||e.cancelPendingCommit!==null)&&(wa(e,0),Ft(e,j,He,!1)),ji(e,n),((B&2)===0||e!==V)&&(e===V&&((B&2)===0&&(En|=n),ie===4&&Ft(e,j,He,!1)),mt(e))}function mm(e,t,n){if((B&6)!==0)throw Error(y(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Oi(e,t),i=a?D0(e,t):Lr(e,t,!0),o=a;do{if(i===0){ka&&!a&&Ft(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!C0(n)){i=Lr(e,t,!1),o=!1;continue}if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var s=e;i=mi;var u=s.current.memoizedState.isDehydrated;if(u&&(wa(s,r).flags|=256),r=Lr(s,r,!1),r!==2){if(Cc&&!u){s.errorRecoveryDisabledLanes|=o,En|=o,i=4;break e}o=ke,ke=i,o!==null&&(ke===null?ke=o:ke.push.apply(ke,o))}i=r}if(o=!1,i!==2)continue}}if(i===1){wa(e,0),Ft(e,t,0,!0);break}e:{switch(a=e,o=i,o){case 0:case 1:throw Error(y(345));case 4:if((t&4194048)!==t)break;case 6:Ft(a,t,He,!Xt);break e;case 2:ke=null;break;case 3:case 5:break;default:throw Error(y(329))}if((t&62914560)===t&&(i=Ul+300-Ze(),10<i)){if(Ft(a,t,He,!Xt),Al(a,0,!0)!==0)break e;Et=t,a.timeoutHandle=jm(Dp.bind(null,a,n,ke,fl,Cs,t,He,En,xa,Xt,o,"Throttled",-0,0),i);break e}Dp(a,n,ke,fl,Cs,t,He,En,xa,Xt,o,null,-0,0)}}break}while(!0);mt(e)}function Dp(e,t,n,a,i,o,r,s,u,p,g,b,h,m){if(e.timeoutHandle=-1,b=t.subtreeFlags,b&8192||(b&16785408)===16785408){b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:At},rm(t,o,b);var z=(o&62914560)===o?Ul-Ze():(o&4194048)===o?pm-Ze():0;if(z=p_(b,z),z!==null){Et=o,e.cancelPendingCommit=z(Op.bind(null,e,t,o,n,a,i,r,s,u,g,b,null,h,m)),Ft(e,o,r,!p);return}}Op(e,t,o,n,a,i,r,s,u)}function C0(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],o=i.getSnapshot;i=i.value;try{if(!Ve(o(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ft(e,t,n,a){t&=~kc,t&=~En,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var o=31-Le(i),r=1<<o;a[o]=-1,i&=~r}n!==0&&_d(e,n,t)}function Rl(){return(B&6)===0?(Zi(0,!1),!1):!0}function Dc(){if(O!==null){if(Z===0)var e=O.return;else e=O,St=qn=null,hc(e),da=null,wi=0,e=O;for(;e!==null;)Kf(e.alternate,e),e=e.return;O=null}}function wa(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,K0(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Et=0,Dc(),V=e,O=n=Nt(e.current,null),j=t,Z=0,Re=null,Xt=!1,ka=Oi(e,t),Cc=!1,xa=He=kc=En=un=ie=0,ke=mi=null,Cs=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var i=31-Le(a),o=1<<i;t|=e[i],a&=~o}return Ot=t,El(),n}function gm(e,t){k=null,T.H=Si,t===Ca||t===kl?(t=cp(),Z=3):t===cc?(t=cp(),Z=4):Z=t===Sc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Re=t,O===null&&(ie=1,cl(e,Pe(t,e.current)))}function hm(){var e=Ie.current;return e===null?!0:(j&4194048)===j?et===null:(j&62914560)===j||(j&536870912)!==0?e===et:!1}function _m(){var e=T.H;return T.H=Si,e===null?Si:e}function bm(){var e=T.A;return T.A=T0,e}function ml(){ie=4,Xt||(j&4194048)!==j&&Ie.current!==null||(ka=!0),(un&134217727)===0&&(En&134217727)===0||V===null||Ft(V,j,He,!1)}function Lr(e,t,n){var a=B;B|=2;var i=_m(),o=bm();(V!==e||j!==t)&&(fl=null,wa(e,t)),t=!1;var r=ie;e:do try{if(Z!==0&&O!==null){var s=O,u=Re;switch(Z){case 8:Dc(),r=6;break e;case 3:case 2:case 9:case 6:Ie.current===null&&(t=!0);var p=Z;if(Z=0,Re=null,ra(e,s,u,p),n&&ka){r=0;break e}break;default:p=Z,Z=0,Re=null,ra(e,s,u,p)}}k0(),r=ie;break}catch(g){gm(e,g)}while(!0);return t&&e.shellSuspendCounter++,St=qn=null,B=a,T.H=i,T.A=o,O===null&&(V=null,j=0,El()),r}function k0(){for(;O!==null;)vm(O)}function D0(e,t){var n=B;B|=2;var a=_m(),i=bm();V!==e||j!==t?(fl=null,dl=Ze()+500,wa(e,t)):ka=Oi(e,t);e:do try{if(Z!==0&&O!==null){t=O;var o=Re;t:switch(Z){case 1:Z=0,Re=null,ra(e,t,o,1);break;case 2:case 9:if(sp(o)){Z=0,Re=null,Mp(t);break}t=function(){Z!==2&&Z!==9||V!==e||(Z=7),mt(e)},o.then(t,t);break e;case 3:Z=7;break e;case 4:Z=5;break e;case 7:sp(o)?(Z=0,Re=null,Mp(t)):(Z=0,Re=null,ra(e,t,o,7));break;case 5:var r=null;switch(O.tag){case 26:r=O.memoizedState;case 5:case 27:var s=O;if(r?Hm(r):s.stateNode.complete){Z=0,Re=null;var u=s.sibling;if(u!==null)O=u;else{var p=s.return;p!==null?(O=p,Bl(p)):O=null}break t}}Z=0,Re=null,ra(e,t,o,5);break;case 6:Z=0,Re=null,ra(e,t,o,6);break;case 8:Dc(),ie=6;break e;default:throw Error(y(462))}}M0();break}catch(g){gm(e,g)}while(!0);return St=qn=null,T.H=a,T.A=i,B=n,O!==null?0:(V=null,j=0,El(),ie)}function M0(){for(;O!==null&&!th();)vm(O)}function vm(e){var t=Yf(e.alternate,e,Ot);e.memoizedProps=e.pendingProps,t===null?Bl(e):O=t}function Mp(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Sp(n,t,t.pendingProps,t.type,void 0,j);break;case 11:t=Sp(n,t,t.pendingProps,t.type.render,t.ref,j);break;case 5:hc(t);default:Kf(n,t),t=O=Yd(t,Ot),t=Yf(n,t,Ot)}e.memoizedProps=e.pendingProps,t===null?Bl(e):O=t}function ra(e,t,n,a){St=qn=null,hc(t),da=null,wi=0;var i=t.return;try{if(y0(e,i,t,n,j)){ie=1,cl(e,Pe(n,e.current)),O=null;return}}catch(o){if(i!==null)throw O=i,o;ie=1,cl(e,Pe(n,e.current)),O=null;return}t.flags&32768?(U||a===1?e=!0:ka||(j&536870912)!==0?e=!1:(Xt=e=!0,(a===2||a===9||a===3||a===6)&&(a=Ie.current,a!==null&&a.tag===13&&(a.flags|=16384))),ym(t,e)):Bl(t)}function Bl(e){var t=e;do{if((t.flags&32768)!==0){ym(t,Xt);return}e=t.return;var n=w0(t.alternate,t,Ot);if(n!==null){O=n;return}if(t=t.sibling,t!==null){O=t;return}O=t=e}while(t!==null);ie===0&&(ie=5)}function ym(e,t){do{var n=A0(e.alternate,e);if(n!==null){n.flags&=32767,O=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){O=e;return}O=e=n}while(e!==null);ie=6,O=null}function Op(e,t,n,a,i,o,r,s,u){e.cancelPendingCommit=null;do ql();while(de!==0);if((B&6)!==0)throw Error(y(327));if(t!==null){if(t===e.current)throw Error(y(177));if(o=t.lanes|t.childLanes,o|=nc,ph(e,n,o,r,s,u),e===V&&(O=V=null,j=0),za=t,nn=e,Et=n,ks=o,Ds=i,dm=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,R0(Po,function(){return Sm(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=T.T,T.T=null,i=q.p,q.p=2,r=B,B|=4;try{S0(e,t,n)}finally{B=r,q.p=i,T.T=a}}de=1,xm(),zm(),wm()}}function xm(){if(de===1){de=0;var e=nn,t=za,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=T.T,T.T=null;var a=q.p;q.p=2;var i=B;B|=4;try{im(t,e);var o=Rs,r=qd(e.containerInfo),s=o.focusedElem,u=o.selectionRange;if(r!==s&&s&&s.ownerDocument&&Bd(s.ownerDocument.documentElement,s)){if(u!==null&&tc(s)){var p=u.start,g=u.end;if(g===void 0&&(g=p),"selectionStart"in s)s.selectionStart=p,s.selectionEnd=Math.min(g,s.value.length);else{var b=s.ownerDocument||document,h=b&&b.defaultView||window;if(h.getSelection){var m=h.getSelection(),z=s.textContent.length,w=Math.min(u.start,z),A=u.end===void 0?w:Math.min(u.end,z);!m.extend&&w>A&&(r=A,A=w,w=r);var d=tp(s,w),f=tp(s,A);if(d&&f&&(m.rangeCount!==1||m.anchorNode!==d.node||m.anchorOffset!==d.offset||m.focusNode!==f.node||m.focusOffset!==f.offset)){var _=b.createRange();_.setStart(d.node,d.offset),m.removeAllRanges(),w>A?(m.addRange(_),m.extend(f.node,f.offset)):(_.setEnd(f.node,f.offset),m.addRange(_))}}}}for(b=[],m=s;m=m.parentNode;)m.nodeType===1&&b.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<b.length;s++){var v=b[s];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}zl=!!Us,Rs=Us=null}finally{B=i,q.p=a,T.T=n}}e.current=t,de=2}}function zm(){if(de===2){de=0;var e=nn,t=za,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=T.T,T.T=null;var a=q.p;q.p=2;var i=B;B|=4;try{$f(e,t.alternate,t)}finally{B=i,q.p=a,T.T=n}}de=3}}function wm(){if(de===4||de===3){de=0,nh();var e=nn,t=za,n=Et,a=dm;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?de=5:(de=0,za=nn=null,Am(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(tn=null),Xs(n),t=t.stateNode,Qe&&typeof Qe.onCommitFiberRoot=="function")try{Qe.onCommitFiberRoot(Mi,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=T.T,i=q.p,q.p=2,T.T=null;try{for(var o=e.onRecoverableError,r=0;r<a.length;r++){var s=a[r];o(s.value,{componentStack:s.stack})}}finally{T.T=t,q.p=i}}(Et&3)!==0&&ql(),mt(e),i=e.pendingLanes,(n&261930)!==0&&(i&42)!==0?e===Ms?gi++:(gi=0,Ms=e):gi=0,Zi(0,!1)}}function Am(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Bi(t)))}function ql(){return xm(),zm(),wm(),Sm()}function Sm(){if(de!==5)return!1;var e=nn,t=ks;ks=0;var n=Xs(Et),a=T.T,i=q.p;try{q.p=32>n?32:n,T.T=null,n=Ds,Ds=null;var o=nn,r=Et;if(de=0,za=nn=null,Et=0,(B&6)!==0)throw Error(y(331));var s=B;if(B|=4,cm(o.current),lm(o,o.current,r,n),B=s,Zi(0,!1),Qe&&typeof Qe.onPostCommitFiberRoot=="function")try{Qe.onPostCommitFiberRoot(Mi,o)}catch{}return!0}finally{q.p=i,T.T=a,Am(e,t)}}function jp(e,t,n){t=Pe(n,t),t=Ss(e.stateNode,t,2),e=en(e,t,2),e!==null&&(ji(e,2),mt(e))}function Q(e,t,n){if(e.tag===3)jp(e,e,n);else for(;t!==null;){if(t.tag===3){jp(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(tn===null||!tn.has(a))){e=Pe(n,e),n=Zf(2),a=en(t,n,2),a!==null&&(Qf(n,a,t,e),ji(a,2),mt(a));break}}t=t.return}}function Gr(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new E0;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(Cc=!0,i.add(n),e=O0.bind(null,e,t,n),t.then(e,e))}function O0(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,V===e&&(j&n)===n&&(ie===4||ie===3&&(j&62914560)===j&&300>Ze()-Ul?(B&2)===0&&wa(e,0):kc|=n,xa===j&&(xa=0)),mt(e)}function Nm(e,t){t===0&&(t=hd()),e=Bn(e,t),e!==null&&(ji(e,t),mt(e))}function j0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Nm(e,n)}function U0(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(y(314))}a!==null&&a.delete(t),Nm(e,n)}function R0(e,t){return Ys(e,t)}var gl=null,Fn=null,Os=!1,hl=!1,Vr=!1,Jt=0;function mt(e){e!==Fn&&e.next===null&&(Fn===null?gl=Fn=e:Fn=Fn.next=e),hl=!0,Os||(Os=!0,q0())}function Zi(e,t){if(!Vr&&hl){Vr=!0;do for(var n=!1,a=gl;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var o=0;else{var r=a.suspendedLanes,s=a.pingedLanes;o=(1<<31-Le(42|e)+1)-1,o&=i&~(r&~s),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,Up(a,o))}else o=j,o=Al(a,a===V?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||Oi(a,o)||(n=!0,Up(a,o));a=a.next}while(n);Vr=!1}}function B0(){Tm()}function Tm(){hl=Os=!1;var e=0;Jt!==0&&Y0()&&(e=Jt);for(var t=Ze(),n=null,a=gl;a!==null;){var i=a.next,o=Em(a,t);o===0?(a.next=null,n===null?gl=i:n.next=i,i===null&&(Fn=n)):(n=a,(e!==0||(o&3)!==0)&&(hl=!0)),a=i}de!==0&&de!==5||Zi(e,!1),Jt!==0&&(Jt=0)}function Em(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var r=31-Le(o),s=1<<r,u=i[r];u===-1?((s&n)===0||(s&a)!==0)&&(i[r]=uh(s,t)):u<=t&&(e.expiredLanes|=s),o&=~s}if(t=V,n=j,n=Al(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Z===2||Z===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&vr(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Oi(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&vr(a),Xs(n)){case 2:case 8:n=md;break;case 32:n=Po;break;case 268435456:n=gd;break;default:n=Po}return a=Cm.bind(null,e),n=Ys(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&vr(a),e.callbackPriority=2,e.callbackNode=null,2}function Cm(e,t){if(de!==0&&de!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(ql()&&e.callbackNode!==n)return null;var a=j;return a=Al(e,e===V?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(mm(e,a,t),Em(e,Ze()),e.callbackNode!=null&&e.callbackNode===n?Cm.bind(null,e):null)}function Up(e,t){if(ql())return null;mm(e,t,!0)}function q0(){X0(function(){(B&6)!==0?Ys(fd,B0):Tm()})}function Mc(){if(Jt===0){var e=ba;e===0&&(e=_o,_o<<=1,(_o&261888)===0&&(_o=256)),Jt=e}return Jt}function Rp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Uo(""+e)}function Bp(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function H0(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var o=Rp((i[Me]||null).action),r=a.submitter;r&&(t=(t=r[Me]||null)?Rp(t.formAction):r.getAttribute("formAction"),t!==null&&(o=t,r=null));var s=new Sl("action","action",null,a,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Jt!==0){var u=r?Bp(i,r):new FormData(i);ws(n,{pending:!0,data:u,method:i.method,action:o},null,u)}}else typeof o=="function"&&(s.preventDefault(),u=r?Bp(i,r):new FormData(i),ws(n,{pending:!0,data:u,method:i.method,action:o},o,u))},currentTarget:i}]})}}for(Co=0;Co<ps.length;Co++)ko=ps[Co],qp=ko.toLowerCase(),Hp=ko[0].toUpperCase()+ko.slice(1),lt(qp,"on"+Hp);var ko,qp,Hp,Co;lt(Zd,"onAnimationEnd");lt(Qd,"onAnimationIteration");lt(Ld,"onAnimationStart");lt("dblclick","onDoubleClick");lt("focusin","onFocus");lt("focusout","onBlur");lt(a0,"onTransitionRun");lt(i0,"onTransitionStart");lt(o0,"onTransitionCancel");lt(Gd,"onTransitionEnd");ha("onMouseEnter",["mouseout","mouseover"]);ha("onMouseLeave",["mouseout","mouseover"]);ha("onPointerEnter",["pointerout","pointerover"]);ha("onPointerLeave",["pointerout","pointerover"]);jn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));jn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));jn("onBeforeInput",["compositionend","keypress","textInput","paste"]);jn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));jn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));jn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ni="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Z0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ni));function km(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var r=a.length-1;0<=r;r--){var s=a[r],u=s.instance,p=s.currentTarget;if(s=s.listener,u!==o&&i.isPropagationStopped())break e;o=s,i.currentTarget=p;try{o(i)}catch(g){el(g)}i.currentTarget=null,o=u}else for(r=0;r<a.length;r++){if(s=a[r],u=s.instance,p=s.currentTarget,s=s.listener,u!==o&&i.isPropagationStopped())break e;o=s,i.currentTarget=p;try{o(i)}catch(g){el(g)}i.currentTarget=null,o=u}}}}function M(e,t){var n=t[as];n===void 0&&(n=t[as]=new Set);var a=e+"__bubble";n.has(a)||(Dm(t,e,2,!1),n.add(a))}function Ir(e,t,n){var a=0;t&&(a|=4),Dm(n,e,a,t)}var Do="_reactListening"+Math.random().toString(36).slice(2);function Oc(e){if(!e[Do]){e[Do]=!0,xd.forEach(function(n){n!=="selectionchange"&&(Z0.has(n)||Ir(n,!1,e),Ir(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Do]||(t[Do]=!0,Ir("selectionchange",!1,t))}}function Dm(e,t,n,a){switch(Vm(t)){case 2:var i=m_;break;case 8:i=g_;break;default:i=Bc}n=i.bind(null,t,n,e),i=void 0,!ss||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Yr(e,t,n,a,i){var o=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var s=a.stateNode.containerInfo;if(s===i)break;if(r===4)for(r=a.return;r!==null;){var u=r.tag;if((u===3||u===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;s!==null;){if(r=Pn(s),r===null)return;if(u=r.tag,u===5||u===6||u===26||u===27){a=o=r;continue e}s=s.parentNode}}a=a.return}Cd(function(){var p=o,g=Ws(n),b=[];e:{var h=Vd.get(e);if(h!==void 0){var m=Sl,z=e;switch(e){case"keypress":if(Bo(n)===0)break e;case"keydown":case"keyup":m=Uh;break;case"focusin":z="focus",m=Ar;break;case"focusout":z="blur",m=Ar;break;case"beforeblur":case"afterblur":m=Ar;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Yu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=wh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=qh;break;case Zd:case Qd:case Ld:m=Nh;break;case Gd:m=Zh;break;case"scroll":case"scrollend":m=xh;break;case"wheel":m=Lh;break;case"copy":case"cut":case"paste":m=Eh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Xu;break;case"toggle":case"beforetoggle":m=Vh}var w=(t&4)!==0,A=!w&&(e==="scroll"||e==="scrollend"),d=w?h!==null?h+"Capture":null:h;w=[];for(var f=p,_;f!==null;){var v=f;if(_=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||_===null||d===null||(v=bi(f,d),v!=null&&w.push(Ti(f,v,_))),A)break;f=f.return}0<w.length&&(h=new m(h,z,null,n,g),b.push({event:h,listeners:w}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",h&&n!==rs&&(z=n.relatedTarget||n.fromElement)&&(Pn(z)||z[Na]))break e;if((m||h)&&(h=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,m?(z=n.relatedTarget||n.toElement,m=p,z=z?Pn(z):null,z!==null&&(A=Di(z),w=z.tag,z!==A||w!==5&&w!==27&&w!==6)&&(z=null)):(m=null,z=p),m!==z)){if(w=Yu,v="onMouseLeave",d="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(w=Xu,v="onPointerLeave",d="onPointerEnter",f="pointer"),A=m==null?h:ti(m),_=z==null?h:ti(z),h=new w(v,f+"leave",m,n,g),h.target=A,h.relatedTarget=_,v=null,Pn(g)===p&&(w=new w(d,f+"enter",z,n,g),w.target=_,w.relatedTarget=A,v=w),A=v,m&&z)t:{for(w=Q0,d=m,f=z,_=0,v=d;v;v=w(v))_++;v=0;for(var S=f;S;S=w(S))v++;for(;0<_-v;)d=w(d),_--;for(;0<v-_;)f=w(f),v--;for(;_--;){if(d===f||f!==null&&d===f.alternate){w=d;break t}d=w(d),f=w(f)}w=null}else w=null;m!==null&&Zp(b,h,m,w,!1),z!==null&&A!==null&&Zp(b,A,z,w,!0)}}e:{if(h=p?ti(p):window,m=h.nodeName&&h.nodeName.toLowerCase(),m==="select"||m==="input"&&h.type==="file")var D=Pu;else if(Wu(h))if(Ud)D=e0;else{D=Ph;var x=Wh}else m=h.nodeName,!m||m.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?p&&Js(p.elementType)&&(D=Pu):D=$h;if(D&&(D=D(e,p))){jd(b,D,n,g);break e}x&&x(e,h,p),e==="focusout"&&p&&h.type==="number"&&p.memoizedProps.value!=null&&ls(h,"number",h.value)}switch(x=p?ti(p):window,e){case"focusin":(Wu(x)||x.contentEditable==="true")&&(ta=x,cs=p,li=null);break;case"focusout":li=cs=ta=null;break;case"mousedown":us=!0;break;case"contextmenu":case"mouseup":case"dragend":us=!1,np(b,n,g);break;case"selectionchange":if(n0)break;case"keydown":case"keyup":np(b,n,g)}var N;if(ec)e:{switch(e){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else ea?Md(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(Dd&&n.locale!=="ko"&&(ea||E!=="onCompositionStart"?E==="onCompositionEnd"&&ea&&(N=kd()):(Kt=g,Ps="value"in Kt?Kt.value:Kt.textContent,ea=!0)),x=_l(p,E),0<x.length&&(E=new Ku(E,e,null,n,g),b.push({event:E,listeners:x}),N?E.data=N:(N=Od(n),N!==null&&(E.data=N)))),(N=Yh?Kh(e,n):Xh(e,n))&&(E=_l(p,"onBeforeInput"),0<E.length&&(x=new Ku("onBeforeInput","beforeinput",null,n,g),b.push({event:x,listeners:E}),x.data=N)),H0(b,e,p,n,g)}km(b,t)})}function Ti(e,t,n){return{instance:e,listener:t,currentTarget:n}}function _l(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,o=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||o===null||(i=bi(e,n),i!=null&&a.unshift(Ti(e,i,o)),i=bi(e,t),i!=null&&a.push(Ti(e,i,o))),e.tag===3)return a;e=e.return}return[]}function Q0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Zp(e,t,n,a,i){for(var o=t._reactName,r=[];n!==null&&n!==a;){var s=n,u=s.alternate,p=s.stateNode;if(s=s.tag,u!==null&&u===a)break;s!==5&&s!==26&&s!==27||p===null||(u=p,i?(p=bi(n,o),p!=null&&r.unshift(Ti(n,p,u))):i||(p=bi(n,o),p!=null&&r.push(Ti(n,p,u)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var L0=/\r\n?/g,G0=/\u0000|\uFFFD/g;function Qp(e){return(typeof e=="string"?e:""+e).replace(L0,`
`).replace(G0,"")}function Mm(e,t){return t=Qp(t),Qp(e)===t}function L(e,t,n,a,i,o){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||_a(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&_a(e,""+a);break;case"className":yo(e,"class",a);break;case"tabIndex":yo(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":yo(e,n,a);break;case"style":Ed(e,a,o);break;case"data":if(t!=="object"){yo(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Uo(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&L(e,t,"name",i.name,i,null),L(e,t,"formEncType",i.formEncType,i,null),L(e,t,"formMethod",i.formMethod,i,null),L(e,t,"formTarget",i.formTarget,i,null)):(L(e,t,"encType",i.encType,i,null),L(e,t,"method",i.method,i,null),L(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Uo(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=At);break;case"onScroll":a!=null&&M("scroll",e);break;case"onScrollEnd":a!=null&&M("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(y(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(y(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Uo(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":M("beforetoggle",e),M("toggle",e),jo(e,"popover",a);break;case"xlinkActuate":ht(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":ht(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":ht(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":ht(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":ht(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":ht(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":ht(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":ht(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":ht(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":jo(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=vh.get(n)||n,jo(e,n,a))}}function js(e,t,n,a,i,o){switch(n){case"style":Ed(e,a,o);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(y(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(y(60));e.innerHTML=n}}break;case"children":typeof a=="string"?_a(e,a):(typeof a=="number"||typeof a=="bigint")&&_a(e,""+a);break;case"onScroll":a!=null&&M("scroll",e);break;case"onScrollEnd":a!=null&&M("scrollend",e);break;case"onClick":a!=null&&(e.onclick=At);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!zd.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),t=n.slice(2,i?n.length-7:void 0),o=e[Me]||null,o=o!=null?o[n]:null,typeof o=="function"&&e.removeEventListener(t,o,i),typeof a=="function")){typeof o!="function"&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,i);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):jo(e,n,a)}}}function xe(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":M("error",e),M("load",e);var a=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var r=n[o];if(r!=null)switch(o){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(y(137,t));default:L(e,t,o,r,n,null)}}i&&L(e,t,"srcSet",n.srcSet,n,null),a&&L(e,t,"src",n.src,n,null);return;case"input":M("invalid",e);var s=o=r=i=null,u=null,p=null;for(a in n)if(n.hasOwnProperty(a)){var g=n[a];if(g!=null)switch(a){case"name":i=g;break;case"type":r=g;break;case"checked":u=g;break;case"defaultChecked":p=g;break;case"value":o=g;break;case"defaultValue":s=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(y(137,t));break;default:L(e,t,a,g,n,null)}}Sd(e,o,s,u,p,r,i,!1);return;case"select":M("invalid",e),a=r=o=null;for(i in n)if(n.hasOwnProperty(i)&&(s=n[i],s!=null))switch(i){case"value":o=s;break;case"defaultValue":r=s;break;case"multiple":a=s;default:L(e,t,i,s,n,null)}t=o,n=r,e.multiple=!!a,t!=null?ca(e,!!a,t,!1):n!=null&&ca(e,!!a,n,!0);return;case"textarea":M("invalid",e),o=i=a=null;for(r in n)if(n.hasOwnProperty(r)&&(s=n[r],s!=null))switch(r){case"value":a=s;break;case"defaultValue":i=s;break;case"children":o=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(y(91));break;default:L(e,t,r,s,n,null)}Td(e,a,i,o);return;case"option":for(u in n)n.hasOwnProperty(u)&&(a=n[u],a!=null)&&(u==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":L(e,t,u,a,n,null));return;case"dialog":M("beforetoggle",e),M("toggle",e),M("cancel",e),M("close",e);break;case"iframe":case"object":M("load",e);break;case"video":case"audio":for(a=0;a<Ni.length;a++)M(Ni[a],e);break;case"image":M("error",e),M("load",e);break;case"details":M("toggle",e);break;case"embed":case"source":case"link":M("error",e),M("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in n)if(n.hasOwnProperty(p)&&(a=n[p],a!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(y(137,t));default:L(e,t,p,a,n,null)}return;default:if(Js(t)){for(g in n)n.hasOwnProperty(g)&&(a=n[g],a!==void 0&&js(e,t,g,a,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null&&L(e,t,s,a,n,null))}function V0(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,o=null,r=null,s=null,u=null,p=null,g=null;for(m in n){var b=n[m];if(n.hasOwnProperty(m)&&b!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":u=b;default:a.hasOwnProperty(m)||L(e,t,m,null,a,b)}}for(var h in a){var m=a[h];if(b=n[h],a.hasOwnProperty(h)&&(m!=null||b!=null))switch(h){case"type":o=m;break;case"name":i=m;break;case"checked":p=m;break;case"defaultChecked":g=m;break;case"value":r=m;break;case"defaultValue":s=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(y(137,t));break;default:m!==b&&L(e,t,h,m,a,b)}}os(e,r,s,u,p,g,o,i);return;case"select":m=r=s=h=null;for(o in n)if(u=n[o],n.hasOwnProperty(o)&&u!=null)switch(o){case"value":break;case"multiple":m=u;default:a.hasOwnProperty(o)||L(e,t,o,null,a,u)}for(i in a)if(o=a[i],u=n[i],a.hasOwnProperty(i)&&(o!=null||u!=null))switch(i){case"value":h=o;break;case"defaultValue":s=o;break;case"multiple":r=o;default:o!==u&&L(e,t,i,o,a,u)}t=s,n=r,a=m,h!=null?ca(e,!!n,h,!1):!!a!=!!n&&(t!=null?ca(e,!!n,t,!0):ca(e,!!n,n?[]:"",!1));return;case"textarea":m=h=null;for(s in n)if(i=n[s],n.hasOwnProperty(s)&&i!=null&&!a.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:L(e,t,s,null,a,i)}for(r in a)if(i=a[r],o=n[r],a.hasOwnProperty(r)&&(i!=null||o!=null))switch(r){case"value":h=i;break;case"defaultValue":m=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(y(91));break;default:i!==o&&L(e,t,r,i,a,o)}Nd(e,h,m);return;case"option":for(var z in n)h=n[z],n.hasOwnProperty(z)&&h!=null&&!a.hasOwnProperty(z)&&(z==="selected"?e.selected=!1:L(e,t,z,null,a,h));for(u in a)h=a[u],m=n[u],a.hasOwnProperty(u)&&h!==m&&(h!=null||m!=null)&&(u==="selected"?e.selected=h&&typeof h!="function"&&typeof h!="symbol":L(e,t,u,h,a,m));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var w in n)h=n[w],n.hasOwnProperty(w)&&h!=null&&!a.hasOwnProperty(w)&&L(e,t,w,null,a,h);for(p in a)if(h=a[p],m=n[p],a.hasOwnProperty(p)&&h!==m&&(h!=null||m!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(y(137,t));break;default:L(e,t,p,h,a,m)}return;default:if(Js(t)){for(var A in n)h=n[A],n.hasOwnProperty(A)&&h!==void 0&&!a.hasOwnProperty(A)&&js(e,t,A,void 0,a,h);for(g in a)h=a[g],m=n[g],!a.hasOwnProperty(g)||h===m||h===void 0&&m===void 0||js(e,t,g,h,a,m);return}}for(var d in n)h=n[d],n.hasOwnProperty(d)&&h!=null&&!a.hasOwnProperty(d)&&L(e,t,d,null,a,h);for(b in a)h=a[b],m=n[b],!a.hasOwnProperty(b)||h===m||h==null&&m==null||L(e,t,b,h,a,m)}function Lp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function I0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],o=i.transferSize,r=i.initiatorType,s=i.duration;if(o&&s&&Lp(r)){for(r=0,s=i.responseEnd,a+=1;a<n.length;a++){var u=n[a],p=u.startTime;if(p>s)break;var g=u.transferSize,b=u.initiatorType;g&&Lp(b)&&(u=u.responseEnd,r+=g*(u<s?1:(s-p)/(u-p)))}if(--a,t+=8*(o+r)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Us=null,Rs=null;function bl(e){return e.nodeType===9?e:e.ownerDocument}function Gp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Om(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Bs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Kr=null;function Y0(){var e=window.event;return e&&e.type==="popstate"?e===Kr?!1:(Kr=e,!0):(Kr=null,!1)}var jm=typeof setTimeout=="function"?setTimeout:void 0,K0=typeof clearTimeout=="function"?clearTimeout:void 0,Vp=typeof Promise=="function"?Promise:void 0,X0=typeof queueMicrotask=="function"?queueMicrotask:typeof Vp<"u"?function(e){return Vp.resolve(null).then(e).catch(F0)}:jm;function F0(e){setTimeout(function(){throw e})}function dn(e){return e==="head"}function Ip(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),Sa(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")hi(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,hi(n);for(var o=n.firstChild;o;){var r=o.nextSibling,s=o.nodeName;o[Ui]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=r}}else n==="body"&&hi(e.ownerDocument.body);n=i}while(n);Sa(t)}function Yp(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function qs(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":qs(n),Fs(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function J0(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Ui])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=tt(e.nextSibling),e===null)break}return null}function W0(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=tt(e.nextSibling),e===null))return null;return e}function Um(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=tt(e.nextSibling),e===null))return null;return e}function Hs(e){return e.data==="$?"||e.data==="$~"}function Zs(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function P0(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function tt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Qs=null;function Kp(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return tt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Xp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Rm(e,t,n){switch(t=bl(n),e){case"html":if(e=t.documentElement,!e)throw Error(y(452));return e;case"head":if(e=t.head,!e)throw Error(y(453));return e;case"body":if(e=t.body,!e)throw Error(y(454));return e;default:throw Error(y(451))}}function hi(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Fs(e)}var nt=new Map,Fp=new Set;function vl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var jt=q.d;q.d={f:$0,r:e_,D:t_,C:n_,L:a_,m:i_,X:l_,S:o_,M:r_};function $0(){var e=jt.f(),t=Rl();return e||t}function e_(e){var t=Ta(e);t!==null&&t.tag===5&&t.type==="form"?Cf(t):jt.r(e)}var Da=typeof document>"u"?null:document;function Bm(e,t,n){var a=Da;if(a&&typeof t=="string"&&t){var i=We(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),Fp.has(i)||(Fp.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),xe(t,"link",e),ge(t),a.head.appendChild(t)))}}function t_(e){jt.D(e),Bm("dns-prefetch",e,null)}function n_(e,t){jt.C(e,t),Bm("preconnect",e,t)}function a_(e,t,n){jt.L(e,t,n);var a=Da;if(a&&e&&t){var i='link[rel="preload"][as="'+We(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+We(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+We(n.imageSizes)+'"]')):i+='[href="'+We(e)+'"]';var o=i;switch(t){case"style":o=Aa(e);break;case"script":o=Ma(e)}nt.has(o)||(e=P({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),nt.set(o,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(Qi(o))||t==="script"&&a.querySelector(Li(o))||(t=a.createElement("link"),xe(t,"link",e),ge(t),a.head.appendChild(t)))}}function i_(e,t){jt.m(e,t);var n=Da;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+We(a)+'"][href="'+We(e)+'"]',o=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Ma(e)}if(!nt.has(o)&&(e=P({rel:"modulepreload",href:e},t),nt.set(o,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Li(o)))return}a=n.createElement("link"),xe(a,"link",e),ge(a),n.head.appendChild(a)}}}function o_(e,t,n){jt.S(e,t,n);var a=Da;if(a&&e){var i=sa(a).hoistableStyles,o=Aa(e);t=t||"default";var r=i.get(o);if(!r){var s={loading:0,preload:null};if(r=a.querySelector(Qi(o)))s.loading=5;else{e=P({rel:"stylesheet",href:e,"data-precedence":t},n),(n=nt.get(o))&&jc(e,n);var u=r=a.createElement("link");ge(u),xe(u,"link",e),u._p=new Promise(function(p,g){u.onload=p,u.onerror=g}),u.addEventListener("load",function(){s.loading|=1}),u.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Io(r,t,a)}r={type:"stylesheet",instance:r,count:1,state:s},i.set(o,r)}}}function l_(e,t){jt.X(e,t);var n=Da;if(n&&e){var a=sa(n).hoistableScripts,i=Ma(e),o=a.get(i);o||(o=n.querySelector(Li(i)),o||(e=P({src:e,async:!0},t),(t=nt.get(i))&&Uc(e,t),o=n.createElement("script"),ge(o),xe(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(i,o))}}function r_(e,t){jt.M(e,t);var n=Da;if(n&&e){var a=sa(n).hoistableScripts,i=Ma(e),o=a.get(i);o||(o=n.querySelector(Li(i)),o||(e=P({src:e,async:!0,type:"module"},t),(t=nt.get(i))&&Uc(e,t),o=n.createElement("script"),ge(o),xe(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(i,o))}}function Jp(e,t,n,a){var i=(i=Wt.current)?vl(i):null;if(!i)throw Error(y(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Aa(n.href),n=sa(i).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Aa(n.href);var o=sa(i).hoistableStyles,r=o.get(e);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,r),(o=i.querySelector(Qi(e)))&&!o._p&&(r.instance=o,r.state.loading=5),nt.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},nt.set(e,n),o||s_(i,e,n,r.state))),t&&a===null)throw Error(y(528,""));return r}if(t&&a!==null)throw Error(y(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ma(n),n=sa(i).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(y(444,e))}}function Aa(e){return'href="'+We(e)+'"'}function Qi(e){return'link[rel="stylesheet"]['+e+"]"}function qm(e){return P({},e,{"data-precedence":e.precedence,precedence:null})}function s_(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),xe(t,"link",n),ge(t),e.head.appendChild(t))}function Ma(e){return'[src="'+We(e)+'"]'}function Li(e){return"script[async]"+e}function Wp(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+We(n.href)+'"]');if(a)return t.instance=a,ge(a),a;var i=P({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),ge(a),xe(a,"style",i),Io(a,n.precedence,e),t.instance=a;case"stylesheet":i=Aa(n.href);var o=e.querySelector(Qi(i));if(o)return t.state.loading|=4,t.instance=o,ge(o),o;a=qm(n),(i=nt.get(i))&&jc(a,i),o=(e.ownerDocument||e).createElement("link"),ge(o);var r=o;return r._p=new Promise(function(s,u){r.onload=s,r.onerror=u}),xe(o,"link",a),t.state.loading|=4,Io(o,n.precedence,e),t.instance=o;case"script":return o=Ma(n.src),(i=e.querySelector(Li(o)))?(t.instance=i,ge(i),i):(a=n,(i=nt.get(o))&&(a=P({},n),Uc(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),ge(i),xe(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(y(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Io(a,n.precedence,e));return t.instance}function Io(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,o=i,r=0;r<a.length;r++){var s=a[r];if(s.dataset.precedence===t)o=s;else if(o!==i)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function jc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Uc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Yo=null;function Pp(e,t,n){if(Yo===null){var a=new Map,i=Yo=new Map;i.set(n,a)}else i=Yo,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var o=n[i];if(!(o[Ui]||o[be]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var r=o.getAttribute(t)||"";r=e+r;var s=a.get(r);s?s.push(o):a.set(r,[o])}}return a}function $p(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function c_(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Hm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function u_(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=Aa(a.href),o=t.querySelector(Qi(i));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=yl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,ge(o);return}o=t.ownerDocument||t,a=qm(a),(i=nt.get(i))&&jc(a,i),o=o.createElement("link"),ge(o);var r=o;r._p=new Promise(function(s,u){r.onload=s,r.onerror=u}),xe(o,"link",a),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=yl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Xr=0;function p_(e,t){return e.stylesheets&&e.count===0&&Ko(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&Ko(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Xr===0&&(Xr=62500*I0());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ko(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Xr?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function yl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ko(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var xl=null;function Ko(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,xl=new Map,t.forEach(d_,e),xl=null,yl.call(e))}function d_(e,t){if(!(t.state.loading&4)){var n=xl.get(e);if(n)var a=n.get(null);else{n=new Map,xl.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<i.length;o++){var r=i[o];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),a=r)}a&&n.set(null,a)}i=t.instance,r=i.getAttribute("data-precedence"),o=n.get(r)||a,o===a&&n.set(null,i),n.set(r,i),this.count++,a=yl.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),o?o.parentNode.insertBefore(i,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Ei={$$typeof:wt,Provider:null,Consumer:null,_currentValue:An,_currentValue2:An,_threadCount:0};function f_(e,t,n,a,i,o,r,s,u){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yr(0),this.hiddenUpdates=yr(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=o,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=u,this.incompleteTransitions=new Map}function Zm(e,t,n,a,i,o,r,s,u,p,g,b){return e=new f_(e,t,n,r,u,p,g,b,s),t=1,o===!0&&(t|=24),o=qe(3,null,null,t),e.current=o,o.stateNode=e,t=rc(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:t},uc(o),e}function Qm(e){return e?(e=ia,e):ia}function Lm(e,t,n,a,i,o){i=Qm(i),a.context===null?a.context=i:a.pendingContext=i,a=$t(t),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=en(e,a,t),n!==null&&(De(n,e,t),si(n,e,t))}function ed(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Rc(e,t){ed(e,t),(e=e.alternate)&&ed(e,t)}function Gm(e){if(e.tag===13||e.tag===31){var t=Bn(e,67108864);t!==null&&De(t,e,67108864),Rc(e,67108864)}}function td(e){if(e.tag===13||e.tag===31){var t=Ge();t=Ks(t);var n=Bn(e,t);n!==null&&De(n,e,t),Rc(e,t)}}var zl=!0;function m_(e,t,n,a){var i=T.T;T.T=null;var o=q.p;try{q.p=2,Bc(e,t,n,a)}finally{q.p=o,T.T=i}}function g_(e,t,n,a){var i=T.T;T.T=null;var o=q.p;try{q.p=8,Bc(e,t,n,a)}finally{q.p=o,T.T=i}}function Bc(e,t,n,a){if(zl){var i=Ls(a);if(i===null)Yr(e,t,a,wl,n),nd(e,a);else if(__(i,e,t,n,a))a.stopPropagation();else if(nd(e,a),t&4&&-1<h_.indexOf(e)){for(;i!==null;){var o=Ta(i);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var r=xn(o.pendingLanes);if(r!==0){var s=o;for(s.pendingLanes|=2,s.entangledLanes|=2;r;){var u=1<<31-Le(r);s.entanglements[1]|=u,r&=~u}mt(o),(B&6)===0&&(dl=Ze()+500,Zi(0,!1))}}break;case 31:case 13:s=Bn(o,2),s!==null&&De(s,o,2),Rl(),Rc(o,2)}if(o=Ls(a),o===null&&Yr(e,t,a,wl,n),o===i)break;i=o}i!==null&&a.stopPropagation()}else Yr(e,t,a,null,n)}}function Ls(e){return e=Ws(e),qc(e)}var wl=null;function qc(e){if(wl=null,e=Pn(e),e!==null){var t=Di(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=sd(t),e!==null)return e;e=null}else if(n===31){if(e=cd(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return wl=e,null}function Vm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ah()){case fd:return 2;case md:return 8;case Po:case ih:return 32;case gd:return 268435456;default:return 32}default:return 32}}var Gs=!1,an=null,on=null,ln=null,Ci=new Map,ki=new Map,It=[],h_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function nd(e,t){switch(e){case"focusin":case"focusout":an=null;break;case"dragenter":case"dragleave":on=null;break;case"mouseover":case"mouseout":ln=null;break;case"pointerover":case"pointerout":Ci.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ki.delete(t.pointerId)}}function Wa(e,t,n,a,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[i]},t!==null&&(t=Ta(t),t!==null&&Gm(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function __(e,t,n,a,i){switch(t){case"focusin":return an=Wa(an,e,t,n,a,i),!0;case"dragenter":return on=Wa(on,e,t,n,a,i),!0;case"mouseover":return ln=Wa(ln,e,t,n,a,i),!0;case"pointerover":var o=i.pointerId;return Ci.set(o,Wa(Ci.get(o)||null,e,t,n,a,i)),!0;case"gotpointercapture":return o=i.pointerId,ki.set(o,Wa(ki.get(o)||null,e,t,n,a,i)),!0}return!1}function Im(e){var t=Pn(e.target);if(t!==null){var n=Di(t);if(n!==null){if(t=n.tag,t===13){if(t=sd(n),t!==null){e.blockedOn=t,Hu(e.priority,function(){td(n)});return}}else if(t===31){if(t=cd(n),t!==null){e.blockedOn=t,Hu(e.priority,function(){td(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ls(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);rs=a,n.target.dispatchEvent(a),rs=null}else return t=Ta(n),t!==null&&Gm(t),e.blockedOn=n,!1;t.shift()}return!0}function ad(e,t,n){Xo(e)&&n.delete(t)}function b_(){Gs=!1,an!==null&&Xo(an)&&(an=null),on!==null&&Xo(on)&&(on=null),ln!==null&&Xo(ln)&&(ln=null),Ci.forEach(ad),ki.forEach(ad)}function Mo(e,t){e.blockedOn===t&&(e.blockedOn=null,Gs||(Gs=!0,fe.unstable_scheduleCallback(fe.unstable_NormalPriority,b_)))}var Oo=null;function id(e){Oo!==e&&(Oo=e,fe.unstable_scheduleCallback(fe.unstable_NormalPriority,function(){Oo===e&&(Oo=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(qc(a||n)===null)continue;break}var o=Ta(n);o!==null&&(e.splice(t,3),t-=3,ws(o,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function Sa(e){function t(u){return Mo(u,e)}an!==null&&Mo(an,e),on!==null&&Mo(on,e),ln!==null&&Mo(ln,e),Ci.forEach(t),ki.forEach(t);for(var n=0;n<It.length;n++){var a=It[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<It.length&&(n=It[0],n.blockedOn===null);)Im(n),n.blockedOn===null&&It.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],o=n[a+1],r=i[Me]||null;if(typeof o=="function")r||id(n);else if(r){var s=null;if(o&&o.hasAttribute("formAction")){if(i=o,r=o[Me]||null)s=r.formAction;else if(qc(i)!==null)continue}else s=r.action;typeof s=="function"?n[a+1]=s:(n.splice(a,3),a-=3),id(n)}}}function Ym(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Hc(e){this._internalRoot=e}Hl.prototype.render=Hc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(y(409));var n=t.current,a=Ge();Lm(n,a,e,t,null,null)};Hl.prototype.unmount=Hc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Lm(e.current,2,null,e,null,null),Rl(),t[Na]=null}};function Hl(e){this._internalRoot=e}Hl.prototype.unstable_scheduleHydration=function(e){if(e){var t=yd();e={blockedOn:null,target:e,priority:t};for(var n=0;n<It.length&&t!==0&&t<It[n].priority;n++);It.splice(n,0,e),n===0&&Im(e)}};var od=ld.version;if(od!=="19.2.6")throw Error(y(527,od,"19.2.6"));q.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(y(188)):(e=Object.keys(e).join(","),Error(y(268,e)));return e=Jg(t),e=e!==null?ud(e):null,e=e===null?null:e.stateNode,e};var v_={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:T,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Pa=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Pa.isDisabled&&Pa.supportsFiber))try{Mi=Pa.inject(v_),Qe=Pa}catch{}var Pa;Zl.createRoot=function(e,t){if(!rd(e))throw Error(y(299));var n=!1,a="",i=Bf,o=qf,r=Hf;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Zm(e,1,!1,null,null,n,a,null,i,o,r,Ym),e[Na]=t.current,Oc(e),new Hc(t)};Zl.hydrateRoot=function(e,t,n){if(!rd(e))throw Error(y(299));var a=!1,i="",o=Bf,r=qf,s=Hf,u=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError),n.formState!==void 0&&(u=n.formState)),t=Zm(e,1,!0,t,n??null,a,i,u,o,r,s,Ym),t.context=Qm(null),n=t.current,a=Ge(),a=Ks(a),i=$t(a),i.callback=null,en(n,i,a),n=a,t.current.lanes=n,ji(t,n),mt(t),e[Na]=t.current,Oc(e),new Hl(t)};Zl.version="19.2.6"});var Jm=rt((W_,Fm)=>{"use strict";function Xm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xm)}catch(e){console.error(e)}}Xm(),Fm.exports=Km()});var Pm=rt(Ql=>{"use strict";var x_=Symbol.for("react.transitional.element"),z_=Symbol.for("react.fragment");function Wm(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:x_,type:e,key:a,ref:t!==void 0?t:null,props:n}}Ql.Fragment=z_;Ql.jsx=Wm;Ql.jsxs=Wm});var eg=rt((eb,$m)=>{"use strict";$m.exports=Pm()});var vg=K(F()),yg=K(Jm()),xg=K(gr());var Ua=K(F());var Oa={privacy:{normal:{title:'\uC8FC\uC2DD\uD68C\uC0AC\uC81C\uD54F(\uC774\uD558 "\uC81C\uD54F" \uB610\uB294 "\uD68C\uC0AC")\uB294 \uC11C\uBE44\uC2A4 \uAE30\uD68D\uBD80\uD130 \uC885\uB8CC\uAE4C\uC9C0 \uC815\uBCF4\uD1B5\uC2E0\uB9DD \uC774\uC6A9\uCD09\uC9C4 \uBC0F \uC815\uBCF4\uBCF4\uD638 \uB4F1\uC5D0 \uAD00\uD55C \uBC95\uB960(\uC774\uD558 "\uC815\uBCF4\uD1B5\uC2E0\uB9DD\uBC95"), \uAC1C\uC778\uC815\uBCF4\uBCF4\uD638\uBC95 \uB4F1 \uAD6D\uB0B4\uC758 \uAC1C\uC778\uC815\uBCF4 \uBCF4\uD638 \uBC95\uB839\uC744 \uCCA0\uC800\uD788 \uC900\uC218\uD569\uB2C8\uB2E4.',title_en:"From the planning stage through the end of each service, Zefit Inc. (\u201CZefit\u201D or \u201Cthe Company\u201D) strictly complies with Korean privacy laws, including the Act on Promotion of Information and Communications Network Utilization and Information Protection (the \u201CInformation and Communications Network Act\u201D) and the Personal Information Protection Act.",content:["(1) \uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68\uC758 \uC758\uC758\uC81C\uD54F\uC740 \uBCF8 \uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68\uC744 \uC815\uBCF4\uD1B5\uC2E0\uB9DD\uBC95\uC744 \uAE30\uC900\uC73C\uB85C \uC791\uC131\uD558\uB418, \uC81C\uD54F \uB0B4\uC5D0\uC11C\uC758 \uC774\uC6A9\uC790 \uAC1C\uC778\uC815\uBCF4 \uCC98\uB9AC \uD604\uD669\uC744 \uCD5C\uB300\uD55C \uC54C\uAE30 \uC27D\uACE0 \uC0C1\uC138\uD558\uAC8C \uC124\uBA85\uD558\uAE30 \uC704\uD574 \uB178\uB825\uD558\uC600\uC2B5\uB2C8\uB2E4.","(2) \uC218\uC9D1\uD558\uB294 \uAC1C\uC778\uC815\uBCF4\uC774\uC6A9\uC790\uB294 \uBB38\uC758\uD558\uAE30\uB97C \uC774\uC6A9\uD558\uC5EC \uC81C\uD54F\uC5D0\uAC8C \uBB38\uC758\uB97C \uD55C \uACBD\uC6B0\uC5D0 \uC774\uB984, \uC774\uBA54\uC77C, \uD68C\uC0AC\uBA85\uC744 \uD544\uC218\uD56D\uBAA9\uC73C\uB85C \uC218\uC9D1\uD569\uB2C8\uB2E4. \uADF8\uB9AC\uACE0 \uD68C\uC0AC\uC758 \uB300\uD45C\uC790\uBA85\uC744 \uC120\uD0DD\uD56D\uBAA9\uC73C\uB85C \uC218\uC9D1\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","(3) \uC218\uC9D1\uD55C \uAC1C\uC778\uC815\uBCF4\uC758 \uC774\uC6A9\uC81C\uD54F\uC740 \uC81C\uD54F\uC758 \uC11C\uBE44\uC2A4 \uAC1C\uBC1C\u2219\uC81C\uACF5 \uBC0F \uD5A5\uC0C1, \uBB38\uC758\uC790 \uBAA9\uB85D \uAD00\uB9AC \uB4F1\uC758 \uBAA9\uC801\uC73C\uB85C\uB9CC \uAC1C\uC778\uC815\uBCF4\uB97C \uC774\uC6A9\uD569\uB2C8\uB2E4.","(4) \uAC1C\uC778\uC815\uBCF4\uC758 \uC81C\uACF5 \uBC0F \uC704\uD0C1\uC81C\uD54F\uC740 \uC6D0\uCE59\uC801\uC73C\uB85C \uC774\uC6A9\uC790 \uB3D9\uC758\uC5C6\uC774 \uAC1C\uC778\uC815\uBCF4\uB97C \uC678\uBD80\uC5D0 \uC81C\uACF5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB2E8, \uC774\uC6A9\uC790\uAC00 \uC678\uBD80 \uC81C\uD734\uC0AC\uC758 \uC11C\uBE44\uC2A4\uB97C \uC774\uC6A9\uD558\uAE30 \uC704\uD558\uC5EC \uAC1C\uC778\uC815\uBCF4 \uC81C\uACF5\uC5D0 \uC9C1\uC811 \uB3D9\uC758\uB97C \uD55C \uACBD\uC6B0, \uAD00\uB828 \uBC95\uB839\uC5D0 \uC758\uAC70\uD558\uC5EC \uC81C\uD54F\uC5D0 \uAC1C\uC778\uC815\uBCF4 \uC81C\uCD9C \uC758\uBB34\uAC00 \uBC1C\uC0DD\uD55C \uACBD\uC6B0, \uC774\uC6A9\uC790\uC758 \uC0DD\uBA85\uC774\uB098 \uC548\uC804\uC5D0 \uAE09\uBC15\uD55C \uC704\uD5D8\uC774 \uD655\uC778\uB418\uC5B4 \uC774\uB97C \uD574\uC18C\uD558\uAE30 \uC704\uD55C \uACBD\uC6B0\uC5D0 \uD55C\uD558\uC5EC \uAC1C\uC778\uC815\uBCF4\uB97C \uC81C\uACF5\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.","(5) \uAC1C\uC778\uC815\uBCF4\uC758 \uD30C\uAE30\uD68C\uC0AC\uB294 \uC6D0\uCE59\uC801\uC73C\uB85C \uC774\uC6A9\uC790\uC758 \uAC1C\uC778\uC815\uBCF4\uB97C \uB9C8\uC9C0\uB9C9 \uC5F0\uB77D(\uBB38\uC758\uD558\uAE30, \uC774\uBA54\uC77C \uB4F1) \uC2DC\uC810\uC73C\uB85C\uBD80\uD130 5\uB144 \uD6C4\uC5D0 \uC9C0\uCCB4\uC5C6\uC774 \uD30C\uAE30\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB2E8, \uC774\uC6A9\uC790\uC5D0\uAC8C \uAC1C\uC778\uC815\uBCF4 \uBCF4\uAD00\uAE30\uAC04\uC5D0 \uB300\uD574 \uBCC4\uB3C4\uC758 \uB3D9\uC758\uB97C \uC5BB\uC740 \uACBD\uC6B0, \uB610\uB294 \uBC95\uB839\uC5D0\uC11C \uC77C\uC815 \uAE30\uAC04 \uC815\uBCF4\uBCF4\uAD00 \uC758\uBB34\uB97C \uBD80\uACFC\uD558\uB294 \uACBD\uC6B0\uC5D0\uB294 \uD574\uB2F9 \uAE30\uAC04 \uB3D9\uC548 \uAC1C\uC778\uC815\uBCF4\uB97C \uC548\uC804\uD558\uAC8C \uBCF4\uAD00\uD569\uB2C8\uB2E4.",`(6) \uAC1C\uC815 \uC804 \uACE0\uC9C0 \uC758\uBB34\uBCF8 \uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68\uC758 \uB0B4\uC6A9 \uCD94\uAC00, \uC0AD\uC81C \uBC0F \uC218\uC815\uC774 \uC788\uC744 \uACBD\uC6B0 \uAC1C\uC815 \uCD5C\uC18C 7\uC77C \uC804\uC5D0 "\uACF5\uC9C0\uC0AC\uD56D"\uC744 \uD1B5\uD574 \uC0AC\uC804 \uACF5\uC9C0\uB97C \uD560 \uAC83\uC785\uB2C8\uB2E4.

\uB2E4\uB9CC, \uC218\uC9D1\uD558\uB294 \uAC1C\uC778\uC815\uBCF4\uC758 \uD56D\uBAA9, \uC774\uC6A9\uBAA9\uC801\uC758 \uBCC0\uACBD \uB4F1\uACFC \uAC19\uC774 \uC774\uC6A9\uC790 \uAD8C\uB9AC\uC758 \uC911\uB300\uD55C \uBCC0\uACBD\uC774 \uBC1C\uC0DD\uD560 \uB54C\uC5D0\uB294 \uCD5C\uC18C 30\uC77C \uC804\uC5D0 \uACF5\uC9C0\uD558\uBA70, \uD544\uC694 \uC2DC \uC774\uC6A9\uC790 \uB3D9\uC758\uB97C \uB2E4\uC2DC \uBC1B\uC744 \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4.`],content_en:["(1) Purpose of this policy. We based this privacy policy on the Information and Communications Network Act. It explains how Zefit handles your personal information as clearly and thoroughly as possible.","(2) Information we collect. When you submit an inquiry, we require your name, email address and company name. You may also provide the name of your company\u2019s representative.","(3) How we use your information. Zefit uses your personal information only to develop, provide and improve its services and to manage its list of inquiries.","(4) Sharing and outsourcing. As a rule, Zefit does not share your personal information with third parties without your consent. We disclose it only if you expressly agree to share it to use a partner\u2019s services, if applicable law requires us to disclose it, or if disclosure is necessary to address an immediate, confirmed threat to your life or safety.","(5) Deletion of personal information. As a rule, Zefit deletes your personal information promptly once five years have passed since your last contact with us, including inquiries and emails. If you separately agree to a retention period or the law requires us to keep your information for a specific period, we store it securely for that period.",`(6) Notice of changes. We will announce additions, deletions or changes to this policy in the Notices section of our website at least seven days before they take effect.

If a change significantly affects your rights, such as a change to the information we collect or how we use it, we will give you at least 30 days\u2019 notice. We may ask for your consent again if necessary.`]},manager:{title:"\uAC1C\uC778\uC815\uBCF4 \uAD00\uB9AC \uCC45\uC784\uC790",title_en:"Personal Information Protection Officer",content:[["(1) \uC8FC\uC2DD\uD68C\uC0AC \uC81C\uD54F\uC740(\uB294) \uACE0\uAC1D\uC758 \uAC1C\uC778\uC815\uBCF4\uB97C \uBCF4\uD638\uD558\uACE0 \uAC1C\uC778\uC815\uBCF4\uC640 \uAD00\uB828\uD55C \uBD88\uB9CC\uC744 \uCC98\uB9AC\uD558\uAE30 \uC704\uD558\uC5EC \uC544\uB798\uC640 \uAC19\uC774 \uAD00\uB828 \uBD80\uC11C \uBC0F \uAC1C\uC778\uC815\uBCF4\uAD00\uB9AC\uCC45\uC784\uC790\uB97C \uC9C0\uC815\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4."],["(2) \uAC1C\uC778\uC815\uBCF4\uAD00\uB9AC\uCC45\uC784\uC790 \uC815\uBCF4","\uC131\uBA85 : \uAC15\uC2B9\uD658","\uC804\uD654\uBC88\uD638 : 053-716-0816 (\uD3C9\uC77C : \uC624\uC804 9:00 ~ \uC624\uD6C4 6:00 \uAE4C\uC9C0)","\uC774\uBA54\uC77C : yusw0324@zefit.co.kr"],["(3)\uAE30\uD0C0 \uAC1C\uC778\uC815\uBCF4\uCE68\uD574\uC5D0 \uB300\uD55C \uC2E0\uACE0\uB098 \uC0C1\uB2F4\uC774 \uD544\uC694\uD558\uC2E0 \uACBD\uC6B0\uC5D0\uB294 \uC544\uB798 \uAE30\uAD00\uC5D0 \uBB38\uC758\uD558\uC2DC\uAE30 \uBC14\uB78D\uB2C8\uB2E4."," 1.\uAC1C\uC778\uBD84\uC7C1\uC870\uC815\uC704\uC6D0\uD68C (www.1336.or.kr/1336)"," 2.\uC815\uBCF4\uBCF4\uD638\uB9C8\uD06C\uC778\uC99D\uC704\uC6D0\uD68C (www.eprivacy.or.kr/02-580-0533~4)"," 3.\uB300\uAC80\uCC30\uCCAD \uC778\uD130\uB137\uBC94\uC8C4\uC218\uC0AC\uC13C\uD130 (http://icic.sppo.go.kr/02-3480-3600)"," 4.\uACBD\uCC30\uCCAD \uC0AC\uC774\uBC84\uD14C\uB7EC\uB300\uC751\uC13C\uD130 (www.ctrc.go.kr/02-392-0330)"],["\uB2E4\uB9CC, \uC218\uC9D1\uD558\uB294 \uAC1C\uC778\uC815\uBCF4\uC758 \uD56D\uBAA9, \uC774\uC6A9\uBAA9\uC801\uC758 \uBCC0\uACBD \uB4F1\uACFC \uAC19\uC774 \uC774\uC6A9\uC790 \uAD8C\uB9AC\uC758 \uC911\uB300\uD55C \uBCC0\uACBD\uC774 \uBC1C\uC0DD\uD560 \uB54C\uC5D0\uB294 \uCD5C\uC18C 30\uC77C \uC804\uC5D0 \uACF5\uC9C0\uD558\uBA70, \uD544\uC694 \uC2DC \uC774\uC6A9\uC790 \uB3D9\uC758\uB97C \uB2E4\uC2DC \uBC1B\uC744 \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4."]],content_en:[["(1) Zefit has designated the following privacy contact to protect customers\u2019 personal information and handle privacy complaints."],["(2) Personal Information Protection Officer","James Kang","053-716-0816 (weekdays, 9 a.m. to 6 p.m.)","yusw0324@zefit.co.kr"],["(3) To report a privacy violation or seek advice, please contact one of the following organizations.","1. Personal Dispute Mediation Committee (www.1336.or.kr/ +82-1336)","2. Information Protection Mark Certification Committee (www.eprivacy.or.kr/ +82-2-580-0533~4)","3. The Internet Crime Investigation Center of the Supreme Prosecutors' Office (http://icic.sppo.go.kr/ +82-2-3480-3600)","4. National Police Agency Cyber Terror Response Center (www.ctrc.go.kr/ +82-2-392-0330)"],["If a change significantly affects your rights, such as a change to the information we collect or how we use it, we will give you at least 30 days\u2019 notice. We may ask for your consent again if necessary."]]}},use:[{title:"\uC81C1\uC7A5 \uCD1D \uCE59",title_en:"Chapter 1. General Provisions",content:['\uC81C1\uC870 (\uBAA9\uC801)\uBCF8 \uC57D\uAD00\uC740 \u321C\uC81C\uD54F(\uC774\uD558 "\uD68C\uC0AC"\uB77C \uCE6D\uD568)\uC774 \uC81C\uACF5\uD558\uB294 \uBAA8\uB4E0 \uC11C\uBE44\uC2A4(\uC774\uD558 "\uC11C\uBE44\uC2A4")\uC758 \uC774\uC6A9\uC870\uAC74 \uBC0F \uC808\uCC28, \uC774\uC6A9\uC790\uC640 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC758 \uAD8C\uB9AC, \uC758\uBB34 \uBC0F \uCC45\uC784\uC0AC\uD56D\uACFC \uAE30\uD0C0 \uD544\uC694\uD55C \uC0AC\uD56D\uC744 \uADDC\uC815\uD568\uC744 \uBAA9\uC801\uC73C\uB85C \uD569\uB2C8\uB2E4.',"\uC81C2\uC870 (\uC57D\uAD00\uC758 \uD6A8\uB825\uACFC \uBCC0\uACBD)","(1) \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC5D0\uC11C \uC81C\uACF5\uD558\uB294 \uBAA8\uB4E0 \uC11C\uBE44\uC2A4\uB294 \uC774\uC6A9\uC790\uAC00 \uBCF8 \uC57D\uAD00\uC758 \uB0B4\uC6A9\uC5D0 \uB3D9\uC758\uD558\uB294 \uAC83\uC744 \uC870\uAC74\uC73C\uB85C \uD558\uBA70, \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC758 \uC11C\uBE44\uC2A4 \uC81C\uACF5 \uD589\uC704 \uBC0F \uC774\uC6A9\uC790\uC758 \uC11C\uBE44\uC2A4 \uC0AC\uC6A9 \uD589\uC704\uC5D0\uB294 \uBCF8 \uC57D\uAD00\uC774 \uC6B0\uC120\uC801\uC73C\uB85C \uC801\uC6A9\uB429\uB2C8\uB2E4.","(2) \uD68C\uC0AC\uB294 \uD569\uB9AC\uC801\uC778 \uC0AC\uC720\uAC00 \uBC1C\uC0DD\uD560 \uACBD\uC6B0 \uBCF8 \uC57D\uAD00\uC744 \uC0AC\uC804 \uACE0\uC9C0 \uC5C6\uC774 \uBCC0\uACBD\uD560 \uC218 \uC788\uACE0, \uBCC0\uACBD\uB41C \uC57D\uAD00\uC740 \uD68C\uC0AC \uC0AC\uC774\uD2B8 \uB0B4\uC5D0 \uACF5\uC9C0\uD558\uAC70\uB098 \uC774\uBA54\uC77C\uC744 \uD1B5\uD574 \uBB38\uC758 \uACE0\uAC1D\uC5D0\uAC8C \uACF5\uC9C0\uD558\uBA70, \uACF5\uC9C0\uC640 \uB3D9\uC2DC\uC5D0 \uADF8 \uD6A8\uB825\uC774 \uBC1C\uC0DD\uB429\uB2C8\uB2E4.","(3) \uC774\uC6A9\uC790\uAC00 \uBCC0\uACBD\uB41C \uC57D\uAD00\uC5D0 \uB3D9\uC758\uD558\uC9C0 \uC54A\uB294 \uACBD\uC6B0, \uC774\uC6A9\uC790\uB294 \uBCF8\uC778\uC758 \uBB38\uC758\uB97C \uCDE8\uC18C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC774\uC6A9\uC790\uAC00 \uC57D\uAD00\uC774 \uBCC0\uACBD\uB41C \uB0A0\uB85C\uBD80\uD130 7\uC77C \uC774\uD6C4\uC5D0\uB3C4 \uAC70\uBD80\uC758\uC0AC\uB97C \uD45C\uC2DC\uD558\uC9C0 \uC544\uB2C8\uD558\uACE0 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uB97C \uACC4\uC18D \uC774\uC6A9\uD558\uB294 \uACBD\uC6B0\uB294 \uC57D\uAD00\uC758 \uBCC0\uACBD\uC5D0 \uB300\uD574 \uB3D9\uC758\uD55C \uAC83\uC73C\uB85C \uAC04\uC8FC\uB429\uB2C8\uB2E4.","(4) \uC774 \uC57D\uAD00\uC5D0 \uB3D9\uC758\uD558\uB294 \uAC83\uC740 \uC815\uAE30\uC801\uC73C\uB85C \uD68C\uC0AC \uC0AC\uC774\uD2B8\uB97C \uBC29\uBB38\uD558\uC5EC \uC57D\uAD00\uC758 \uBCC0\uACBD\uC0AC\uD56D\uC744 \uD655\uC778\uD558\uB294 \uAC83\uC5D0 \uB3D9\uC758\uD568\uC744 \uC758\uBBF8\uD569\uB2C8\uB2E4. \uBCC0\uACBD\uB41C \uC57D\uAD00\uC5D0 \uB300\uD55C \uC815\uBCF4\uB97C \uC54C\uC9C0 \uBABB\uD574 \uBC1C\uC0DD\uD558\uB294 \uC774\uC6A9\uC790\uC758 \uD53C\uD574\uB294 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uAC00 \uCC45\uC784\uC744 \uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","\uC81C3\uC870 (\uC57D\uAD00 \uC678 \uC900\uCE59)","(1) \uBCF8 \uC57D\uAD00\uC5D0 \uBA85\uC2DC\uB418\uC9C0 \uC54A\uC740 \uC0AC\uD56D\uC740 \uC804\uAE30\uD1B5\uC2E0\uAE30\uBCF8\uBC95, \uC804\uAE30\uD1B5\uC2E0\uC0AC\uC5C5\uBC95, \uC815\uBCF4\uD1B5\uC2E0\uC724\uB9AC\uC704\uC6D0\uD68C \uC2EC\uC758\uADDC\uC815, \uC815\uBCF4\uD1B5\uC2E0 \uC724\uB9AC\uAC15\uB839, \uD504\uB85C\uADF8\uB7A8\uBCF4\uD638\uBC95 \uBC0F \uAE30\uD0C0 \uAD00\uB828 \uBC95\uB839\uC758 \uADDC\uC815\uC5D0 \uC758\uD569\uB2C8\uB2E4.","\uC81C4\uC870 (\uC6A9\uC5B4\uC758 \uC815\uC758)","\uBCF8 \uC57D\uAD00\uC5D0\uC11C \uC0AC\uC6A9\uD558\uB294 \uC6A9\uC5B4\uC758 \uC815\uC758\uB294 \uB2E4\uC74C\uACFC \uAC19\uC2B5\uB2C8\uB2E4.",'(1) "\uC774\uC6A9\uC790"\uB294 \uBCF8 \uC57D\uAD00\uC5D0 \uB530\uB77C \uD68C\uC0AC \uC0AC\uC774\uD2B8\uAC00 \uC81C\uACF5\uD558\uB294 \uC11C\uBE44\uC2A4\uB97C \uBC1B\uB294 \uC790(\uB0B4\uC6A9\uC744 \uBCF4\uB294 \uAC83\uB3C4 \uD3EC\uD568)\uB97C \uB9D0\uD569\uB2C8\uB2E4.','(2) "\uBB38\uC758"\uB294 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC5D0\uC11C \uC81C\uACF5\uD558\uB294 \uC2E0\uCCAD\uC11C \uC591\uC2DD\uC774\uB098 \uD68C\uC0AC \uC774\uBA54\uC77C\uC744 \uD1B5\uD574 \uC815\uBCF4\uB97C \uAE30\uC785\uD558\uACE0, \uBCF8 \uC57D\uAD00\uC5D0 \uB3D9\uC758\uD558\uC5EC \uC11C\uBE44\uC2A4 \uB4F1\uACFC \uAC19\uC740 \uBB38\uC758\uB97C \uD558\uB294 \uD589\uC704\uB97C \uB9D0\uD569\uB2C8\uB2E4.','(3) "\uD0C8\uD1F4"\uB294 \uC774\uC6A9\uC790\uAC00 \uC774\uC6A9\uACC4\uC57D\uC744 \uC885\uB8CC\uC2DC\uD0A4\uB294 \uD589\uC704\uB97C \uB9D0\uD569\uB2C8\uB2E4.'],content_en:["Article 1 (Purpose) These Terms govern the conditions and procedures for using all services (the \u201CServices\u201D) provided by Zefit Inc. (the \u201CCompany\u201D). They also set out the rights, duties and responsibilities of users and the Company in connection with its website, along with other necessary matters.","Article 2 (Effect and Amendment of These Terms)","(1) Users must agree to these Terms to use any Services available on the Company\u2019s website. These Terms take precedence in governing how the Company provides the Services and how users use them.","(2) The Company may amend these Terms without prior notice if it has reasonable grounds to do so. It will announce amendments on its website or notify customers who have submitted inquiries by email. Amendments take effect upon notice.","(3) Users who disagree with an amendment may cancel their inquiries. Users who continue to use the website more than seven days after the amendment without objecting are deemed to have accepted it.","(4) By accepting these Terms, users agree to visit the website regularly to check for changes. The Company is not liable for losses resulting from a user\u2019s lack of awareness of amended Terms.","Article 3 (Other Applicable Rules)","(1) Matters not covered by these Terms are governed by the Framework Act on Telecommunications, the Telecommunications Business Act, the review regulations of the Information and Communication Ethics Committee, the Code of Information and Communication Ethics, the Computer Programs Protection Act and other applicable laws and regulations.","Article 4 (Definitions)","The following definitions apply throughout these Terms.","(1) A \u201Cuser\u201D is anyone who receives the Services through the website under these Terms, including anyone who views its content.","(2) An \u201Cinquiry\u201D means a request for information about the Services or other matters made by providing information through the website form or by email to the Company and accepting these Terms.","(3) \u201CWithdrawal\u201D means that a user ends the service agreement."]},{title:"\uC81C2\uC7A5 \uC774\uC6A9\uACC4\uC57D",title_en:"Chapter 2. Service Agreement",content:["\uC81C5\uC870 (\uC774\uC6A9\uACC4\uC57D\uC758 \uC131\uB9BD)","(1) \uC774\uC6A9\uACC4\uC57D\uC740 \uC2E0\uCCAD\uC790\uAC00 \uC628\uB77C\uC778\uC73C\uB85C \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC758 \uC774\uC6A9\uC57D\uAD00\uC5D0 \uB3D9\uC758\uD558\uACE0 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC758 \uBB38\uC758\uD558\uAE30\uB098 \uC774\uBA54\uC77C\uC744 \uD1B5\uD574 \uC81C\uACF5\uD558\uB294 \uC694\uAD6C \uC0AC\uD56D\uC744 \uC785\uB825\uD558\uC5EC \uBB38\uC758\uB97C \uC644\uB8CC\uD558\uB294 \uAC83\uC73C\uB85C \uC131\uB9BD\uB429\uB2C8\uB2E4.",'(2) \uBCF8 \uC774\uC6A9\uC57D\uAD00\uC5D0 \uB300\uD55C \uB3D9\uC758\uB294 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC758 \uAD00\uB828 \uD398\uC774\uC9C0\uC5D0\uC11C "\uD648\uD398\uC774\uC9C0 \uC774\uC6A9\uC57D\uAD00\uC5D0 \uB3D9\uC758\uD569\uB2C8\uB2E4"\uC758 \uCCB4\uD06C\uBC15\uC2A4\uC5D0 \uD45C\uC2DC\uD568\uC73C\uB85C\uC368 \uC758\uC0AC\uD45C\uC2DC\uB97C \uD569\uB2C8\uB2E4.',"\uC81C6\uC870 (\uC11C\uBE44\uC2A4 \uC774\uC6A9 \uC2E0\uCCAD)","(1) \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC758 \uC11C\uBE44\uC2A4\uB97C \uC774\uC6A9\uD558\uACE0\uC790 \uD558\uB294 \uC2E0\uCCAD\uC790\uB294 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC5D0\uC11C \uC694\uCCAD\uD558\uB294 \uC815\uBCF4\uB97C \uC81C\uACF5\uD558\uC5EC \uBB38\uC758\uD55C \uD6C4 \uC774\uC6A9\uC774 \uAC00\uB2A5\uD569\uB2C8\uB2E4. \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC5D0\uC11C \uC694\uCCAD\uD558\uB294 \uC815\uBCF4\uC5D0\uB294 \uC774\uB984, \uC18C\uC18D\uC815\uBCF4, \uC774\uBA54\uC77C \uB4F1\uC774 \uD3EC\uD568\uB429\uB2C8\uB2E4.","(2) \uBAA8\uB4E0 \uC774\uC6A9\uC790\uB294 \uBC18\uB4DC\uC2DC \uC2E0\uC6D0\uD655\uC778\uC5D0 \uD544\uC694\uD55C \uC774\uC6A9\uC790 \uBCF8\uC778\uC758 \uC774\uB984, \uC774\uBA54\uC77C\uC744 \uC81C\uACF5\uD558\uC5EC\uC57C\uB9CC \uC11C\uBE44\uC2A4\uC758 \uC774\uC6A9\uC774 \uAC00\uB2A5\uD558\uBA70 \uC2E4\uBA85\uC774 \uD655\uC778\uD558\uAE30 \uC5B4\uB824\uC6B4 \uACBD\uC6B0 \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC5D0 \uC81C\uD55C\uC744 \uBC1B\uC73C\uC2E4 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","(3) \uBB38\uC758\uB294 \uBC18\uB4DC\uC2DC \uBCF8\uC778 \uC2E4\uBA85\uC73C\uB85C\uB9CC \uC2E0\uCCAD \uAC00\uB2A5\uD569\uB2C8\uB2E4.","(4) \uD0C0\uC778\uC758 \uBA85\uC758(\uC774\uB984 \uB610\uB294 \uAC1C\uC778\uC815\uBCF4)\uB97C \uB3C4\uC6A9\uD558\uC5EC \uC774\uC6A9\uC2E0\uCCAD\uC744 \uD55C \uC774\uC6A9\uC790\uC758 \uBB38\uC758 \uB0B4\uC6A9 \uBC0F \uC815\uBCF4\uB294 \uC0AC\uC804 \uC608\uACE0 \uC5C6\uC774 \uC0AD\uC81C\uB420 \uC218 \uC788\uC73C\uBA70, \uAD00\uACC4\uBC95\uB839\uC5D0 \uB530\uB77C \uCC98\uBC8C\uC744 \uBC1B\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","\uC81C7\uC870 (\uAC1C\uC778\uC815\uBCF4\uC758 \uBCF4\uD638 \uBC0F \uC0AC\uC6A9)","(1) \uD68C\uC0AC\uB294 \uAD00\uACC4\uBC95\uB839\uC774 \uC815\uD558\uB294 \uBC14\uC5D0 \uB530\uB77C \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC790\uC758 \uAC1C\uC778\uC815\uBCF4\uB97C \uBCF4\uD638\uD558\uAE30 \uC704\uD574 \uAC1C\uC778\uC815\uBCF4 \uCDE8\uAE09\uBC29\uCE68\uC744 \uC2DC\uD589\uD569\uB2C8\uB2E4. \uC774\uC6A9\uC790 \uAC1C\uC778\uC815\uBCF4\uC758 \uBCF4\uD638 \uBC0F \uC0AC\uC6A9\uC5D0 \uB300\uD574\uC11C\uB294 \uAD00\uB828\uBC95\uB839 \uBC0F \uD68C\uC0AC\uC758 \uAC1C\uC778\uC815\uBCF4 \uCDE8\uAE09\uBC29\uCE68\uC774 \uC801\uC6A9\uB429\uB2C8\uB2E4. \uADF8\uB7EC\uB098 \uD68C\uC0AC\uB294 \uC774\uC6A9\uC790\uC758 \uADC0\uCC45\uC0AC\uC720\uB85C \uC778\uD574 \uB178\uCD9C\uB41C \uC815\uBCF4\uC5D0 \uB300\uD574\uC11C \uC77C\uCCB4\uC758 \uCC45\uC784\uC744 \uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","(2) \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC758 \uC774\uC6A9\uC790 \uC815\uBCF4\uB294 \uB2E4\uC74C\uACFC \uAC19\uC774 \uC0AC\uC6A9, \uAD00\uB9AC, \uBCF4\uD638\uB429\uB2C8\uB2E4."," 1. \uAC1C\uC778\uC815\uBCF4\uC758 \uC0AC\uC6A9: \uD68C\uC0AC \uC0AC\uC774\uD2B8\uB294 \uC11C\uBE44\uC2A4 \uC81C\uACF5\uACFC \uAD00\uB828\uD574\uC11C \uC218\uC9D1\uB41C \uC774\uC6A9\uC790\uC758 \uC2E0\uC0C1\uC815\uBCF4\uB97C \uBCF8\uC778\uC758 \uC2B9\uB099 \uC5C6\uC774 \uC81C 3\uC790\uC5D0\uAC8C \uB204\uC124, \uBC30\uD3EC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB2E8, \uC804\uAE30\uD1B5\uC2E0\uAE30\uBCF8\uBC95 \uB4F1 \uBC95\uB960\uC758 \uADDC\uC815\uC5D0 \uC758\uD574 \uAD6D\uAC00\uAE30\uAD00\uC758 \uC694\uAD6C\uAC00 \uC788\uB294 \uACBD\uC6B0, \uBC94\uC8C4\uC5D0 \uB300\uD55C \uC218\uC0AC\uC0C1\uC758 \uBAA9\uC801\uC774 \uC788\uAC70\uB098 \uC815\uBCF4\uD1B5\uC2E0\uC724\uB9AC\uC704\uC6D0\uD68C\uC758 \uC694\uCCAD\uC774 \uC788\uB294 \uACBD\uC6B0 \uB610\uB294 \uAE30\uD0C0 \uAD00\uACC4\uBC95\uB839\uC5D0\uC11C \uC815\uD55C \uC808\uCC28\uC5D0 \uB530\uB978 \uC694\uCCAD\uC774 \uC788\uB294 \uACBD\uC6B0, \uC774\uC6A9\uC790\uAC00 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC5D0 \uC81C\uACF5\uD55C \uAC1C\uC778\uC815\uBCF4\uB97C \uC2A4\uC2A4\uB85C \uACF5\uAC1C\uD55C \uACBD\uC6B0\uC5D0\uB294 \uADF8\uB7EC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."," 2. \uAC1C\uC778\uC815\uBCF4\uC758 \uAD00\uB9AC: \uC774\uC6A9\uC790\uB294 \uAC1C\uC778\uC815\uBCF4\uC758 \uBCF4\uD638 \uBC0F \uAD00\uB9AC\uB97C \uC704\uD558\uC5EC \uC11C\uBE44\uC2A4\uC758 \uAC1C\uC778\uC815\uBCF4\uAD00\uB9AC\uC5D0\uC11C \uC218\uC2DC\uB85C \uC774\uC6A9\uC790\uC758 \uAC1C\uC778\uC815\uBCF4\uB97C \uC218\uC815/\uC0AD\uC81C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."," 3. \uAC1C\uC778\uC815\uBCF4\uC758 \uBCF4\uD638: \uC774\uC6A9\uC790\uC758 \uAC1C\uC778\uC815\uBCF4\uB294 \uC624\uC9C1 \uAD00\uB9AC\uC790\uB9CC\uC774 \uC5F4\uB78C/\uC0AD\uC81C \uD560 \uC218 \uC788\uC73C\uBA70, \uC774\uB294 \uC804\uC801\uC73C\uB85C \uAD00\uB9AC\uC790\uC5D0 \uC758\uD574 \uC77C\uCC28\uC801\uC73C\uB85C \uAD00\uB9AC\uB418\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB530\uB77C\uC11C \uAD00\uB9AC\uC790\uB294 \uAC1C\uC778\uC815\uBCF4\uC758 \uC0AC\uC6A9\uC6D0\uCE59\uC5D0 \uB9DE\uAC8C \uC774\uC6A9\uD558\uACE0\uC790 \uD569\uB2C8\uB2E4.","(3) \uC774\uC6A9\uC790\uAC00 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC5D0\uC11C \uBCF8 \uC57D\uAD00\uC5D0 \uB530\uB77C \uC774\uC6A9\uC2E0\uCCAD\uC744 \uD558\uB294 \uAC83\uC740 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC5D0\uC11C \uC2E0\uCCAD\uC11C\uC5D0 \uAE30\uC7AC\uB41C \uC774\uC6A9\uC790\uC815\uBCF4\uB97C \uC218\uC9D1, \uC774\uC6A9\uD558\uB294 \uAC83\uC5D0 \uB3D9\uC758\uD558\uB294 \uAC83\uC73C\uB85C \uAC04\uC8FC\uB429\uB2C8\uB2E4.","\uC81C8\uC870 (\uC774\uC6A9 \uC2E0\uCCAD\uC758 \uC2B9\uB099\uACFC \uC81C\uD55C)","(1) \uD68C\uC0AC\uB294 \uC81C6\uC870\uC758 \uADDC\uC815\uC5D0 \uC758\uD55C \uC774\uC6A9\uC2E0\uCCAD\uC790\uC5D0 \uB300\uD558\uC5EC \uC5C5\uBB34 \uC218\uD589 \uC0C1 \uB610\uB294 \uAE30\uC220 \uC0C1 \uC9C0\uC7A5\uC774 \uC5C6\uB294 \uACBD\uC6B0\uC5D0 \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC744 \uC2B9\uB099\uD569\uB2C8\uB2E4.","(2) \uD68C\uC0AC\uB294 \uC544\uB798\uC0AC\uD56D\uC5D0 \uD574\uB2F9\uD558\uB294 \uACBD\uC6B0\uC5D0 \uB300\uD574\uC11C \uC2B9\uB099\uD558\uC9C0 \uC544\uB2C8\uD569\uB2C8\uB2E4."," 1. \uB2E4\uB978 \uC0AC\uB78C\uC758 \uBA85\uC758\uB97C \uC0AC\uC6A9\uD558\uC5EC \uC2E0\uCCAD\uD558\uC600\uAC70\uB098 \uC774\uB984\uC774 \uC2E4\uBA85\uC774 \uC544\uB2CC \uACBD\uC6B0"," 2. \uBB38\uC758 \uC2E0\uCCAD\uC11C\uC758 \uB0B4\uC6A9\uC744 \uD5C8\uC704\uB85C \uAE30\uC7AC\uD558\uC600\uAC70\uB098 \uC2E0\uCCAD\uD558\uC600\uC744 \uACBD\uC6B0"," 3. \uB2E4\uB978 \uC0AC\uB78C\uC758 \uD68C\uC0AC \uC0AC\uC774\uD2B8 \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC744 \uBC29\uD574\uD558\uAC70\uB098 \uADF8 \uC815\uBCF4\uB97C \uB3C4\uC6A9\uD558\uB294 \uB4F1\uC758 \uD589\uC704\uB97C \uD558\uC600\uC744 \uB54C"," 4. \uD68C\uC0AC \uC0AC\uC774\uD2B8\uB97C \uC774\uC6A9\uD558\uC5EC \uBC95\uB839\uACFC \uBCF8 \uC57D\uAD00\uC774 \uAE08\uC9C0\uD558\uB294 \uD589\uC704\uB97C \uD558\uB294 \uACBD\uC6B0"," 5. \uAE30\uD0C0 \uD68C\uC0AC\uAC00 \uC815\uD55C \uC774\uC6A9\uC2E0\uCCAD \uC694\uAC74\uC774 \uB9CC\uC871\uB418\uC9C0 \uC54A\uC558\uC744 \uACBD\uC6B0","(3) \uD68C\uC0AC\uB294 \uC11C\uBE44\uC2A4 \uC774\uC6A9 \uC2E0\uCCAD\uC774 \uB2E4\uC74C \uAC01 \uD638\uC5D0 \uD574\uB2F9\uD558\uB294 \uACBD\uC6B0\uC5D0\uB294 \uADF8 \uC2E0\uCCAD\uC5D0 \uB300\uD558\uC5EC \uC2B9\uB099 \uC81C\uD55C \uC0AC\uC720\uAC00 \uD574\uC18C\uB420 \uB54C\uAE4C\uC9C0 \uC2B9\uB099\uC744 \uC720\uBCF4\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."," 1. \uD68C\uC0AC \uC0AC\uC774\uD2B8\uAC00 \uC6F9 \uC6B4\uC601 \uC124\uBE44\uC758 \uC5EC\uC720\uAC00 \uC5C6\uB294 \uACBD\uC6B0"," 2. \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC758 \uC6F9 \uC6B4\uC601 \uAE30\uC220 \uC0C1 \uC9C0\uC7A5\uC774 \uC788\uB294 \uACBD\uC6B0"," 3. \uAE30\uD0C0 \uD68C\uC0AC\uC758 \uADC0\uCC45\uC0AC\uC720\uB85C \uC774\uC6A9 \uC2B9\uB099\uC774 \uACE4\uB780\uD55C \uACBD\uC6B0","(4) \uD68C\uC0AC\uB294 \uADDC\uC815\uC5D0 \uC758\uD558\uC5EC \uC774\uC6A9 \uC2E0\uCCAD\uC774 \uC2B9\uB099\uB418\uC9C0 \uC54A\uAC70\uB098 \uC2B9\uB099\uC744 \uC81C\uD55C\uD558\uB294 \uACBD\uC6B0\uC5D0\uB294 \uC774\uB97C \uC774\uC6A9 \uC2E0\uCCAD\uC790\uC5D0\uAC8C \uC989\uC2DC \uC54C\uB824\uC57C \uD569\uB2C8\uB2E4. \uB2E8, \uC774\uC6A9 \uC2E0\uCCAD\uC790\uC5D0 \uB300\uD55C \uC815\uBCF4 \uBD80\uC871\uC73C\uB85C \uC54C\uB9AC\uAE30 \uC5B4\uB824\uC6B4 \uACBD\uC6B0\uC5D0\uB294 \uC54C\uB9AC\uC9C0 \uBABB\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."],content_en:["Article 5 (Formation of the Agreement)","(1) The service agreement takes effect when an applicant accepts these Terms online, provides the required information and submits an inquiry through the website or by email.","(2) Applicants indicate their acceptance by checking \u201CI agree to the website terms of use\u201D on the relevant page.","Article 6 (Applying to Use the Services)","(1) Applicants may use the Services after submitting an inquiry with the information requested on the website, including their name, affiliation and email address.","(2) Users must provide their own name and email address for identification. The Company may restrict access if it cannot verify a user\u2019s real name.","(3) Users must submit inquiries under their own real names.","(4) If a user applies using another person\u2019s name or personal information without permission, the Company may delete the inquiry and related information without prior notice. The user may also face penalties under applicable law.","Article 7 (Protection and Use of Personal Information)","(1) The Company maintains a privacy policy to protect users\u2019 personal information in accordance with applicable law. Applicable laws and the Company\u2019s privacy policy govern the protection and use of personal information. The Company is not responsible for disclosures attributable to the user.","(2) The Company uses, manages and protects information about website users as described below.","1. Use of personal information. The Company does not disclose or distribute information collected in connection with the Services to third parties without the user\u2019s consent. Exceptions apply to requests by government agencies under the Framework Act on Telecommunications or other laws, criminal investigations, requests by the Information and Communication Ethics Committee, requests made under other applicable legal procedures, and information users have themselves made public after providing it to the website.","2. Management of personal information. Users may edit or delete their information at any time through the personal information management section of the Services.","3. Protection of personal information. Only the administrator may view or delete users\u2019 personal information. The administrator has primary responsibility for managing the information and seeks to use it in accordance with the principles governing its use.","(3) By applying to use the website under these Terms, users are deemed to consent to the Company\u2019s collection and use of the information they enter on the application form.","Article 8 (Approval and Restrictions)","(1) The Company approves applications submitted under Article 6 unless there are operational or technical obstacles.","(2) The Company will reject applications in the following circumstances.","1. The applicant uses another person\u2019s name or a name other than their real name.","2. The applicant supplies false information on the inquiry form or submits a false application.","3. The applicant interferes with someone else\u2019s use of the Services or misappropriates their information.","4. The applicant uses the website for activities prohibited by law or these Terms.","5. The applicant fails to meet any other application requirements set by the Company.","(3) In the following circumstances, the Company may defer approval until the obstacle is resolved.","1. The website\u2019s operating infrastructure has insufficient capacity.","2. Technical issues interfere with website operations.","3. Other circumstances attributable to the Company make approval difficult.","(4) The Company must promptly notify applicants of any rejection or restriction, unless it lacks sufficient information to reach them."]},{title:"\uC81C3\uC7A5 \uACC4\uC57D \uB2F9\uC0AC\uC790\uC758 \uAD8C\uB9AC\uC640 \uC758\uBB34",title_en:"Chapter 3. Rights and Duties of the Parties",content:["\uC81C9\uC870 (\uD68C\uC0AC\uC758 \uAD8C\uB9AC\uC640 \uC758\uBB34)","(1) \uD68C\uC0AC\uB294 \uC774\uC6A9\uC790\uAC00 \uC548\uC804\uD558\uAC8C \uD68C\uC0AC \uC11C\uBE44\uC2A4\uB97C \uC774\uC6A9\uD560 \uC218 \uC788\uB3C4\uB85D \uC774\uC6A9\uC790\uC758 \uAC1C\uC778\uC815\uBCF4 \uBCF4\uD638\uB97C \uC704\uD55C \uBCF4\uC548\uC2DC\uC2A4\uD15C\uC744 \uAC16\uCD94\uC5B4\uC57C \uD569\uB2C8\uB2E4.","(2) \uD68C\uC0AC\uB294 \uD68C\uC0AC\uAC00 \uC81C\uC815\uD55C \uAC1C\uC778\uC815\uBCF4 \uCDE8\uAE09\uBC29\uCE68\uC5D0 \uB530\uB77C\uC11C \uC774\uC6A9\uC790\uC758 \uAC1C\uC778\uC815\uBCF4\uB97C \uBCF4\uD638\uD560 \uC758\uBB34\uB97C \uAC00\uC9D1\uB2C8\uB2E4. \uD68C\uC0AC\uB294 \uC774\uC6A9\uC790\uC758 \uAC1C\uC778 \uC2E0\uC0C1 \uC815\uBCF4\uB97C \uBCF8\uC778\uC758 \uC2B9\uB099 \uC5C6\uC774 \uD0C0\uC778\uC5D0\uAC8C \uB204\uC124, \uBC30\uD3EC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB2E4\uB9CC, \uC804\uAE30\uD1B5\uC2E0\uAD00\uB828\uBC95\uB839 \uB4F1 \uAD00\uACC4\uBC95\uB839\uC5D0 \uC758\uD558\uC5EC \uAD00\uACC4 \uAD6D\uAC00\uAE30\uAD00 \uB4F1\uC758 \uC694\uAD6C\uAC00 \uC788\uB294 \uACBD\uC6B0\uC5D0\uB294 \uADF8\uB7EC\uD558\uC9C0 \uC544\uB2C8\uD569\uB2C8\uB2E4.","(3) \uD68C\uC0AC\uAC00 \uC81C2\uD56D\uC758 \uADDC\uC815\uC5D0\uB3C4 \uBD88\uAD6C\uD558\uACE0 \uACE0\uC9C0 \uB610\uB294 \uBA85\uC2DC\uD55C \uBC94\uC704\uB97C \uCD08\uACFC\uD558\uC5EC \uC774\uC6A9\uC790\uC758 \uAC1C\uC778 \uC815\uBCF4\uB97C \uC774\uC6A9\uD558\uAC70\uB098 \uC81C3\uC790\uC5D0\uAC8C \uC81C\uACF5\uD558\uACE0\uC790 \uD558\uB294 \uACBD\uC6B0\uC5D0\uB294 \uBC18\uB4DC\uC2DC \uD574\uB2F9 \uC774\uC6A9\uC790\uC5D0\uAC8C \uAC1C\uBCC4\uC801\uC73C\uB85C \uACF5\uC9C0\uD558\uC5EC \uB3D9\uC758\uB97C \uBC1B\uC544\uC57C \uD569\uB2C8\uB2E4.","(4) \uD68C\uC0AC\uB294 \uACC4\uC18D\uC801\uC774\uACE0 \uC548\uC815\uC801\uC778 \uC11C\uBE44\uC2A4\uC758 \uC81C\uACF5\uC744 \uC704\uD558\uC5EC \uC124\uBE44\uC5D0 \uC7A5\uC560\uAC00 \uC0DD\uAE30\uAC70\uB098 \uBA78\uC2E4\uB41C \uB54C\uC5D0\uB294 \uC9C0\uCCB4 \uC5C6\uC774 \uC774\uB97C \uC218\uB9AC \uB610\uB294 \uBCF5\uAD6C\uD569\uB2C8\uB2E4. \uB2E4\uB9CC, \uCC9C\uC7AC\uC9C0\uBCC0, \uBE44\uC0C1\uC0AC\uD0DC \uB610\uB294 \uADF8\uBC16\uC5D0 \uBD80\uB4DD\uC774\uD55C \uACBD\uC6B0\uC5D0\uB294 \uADF8 \uC11C\uBE44\uC2A4\uB97C \uC77C\uC2DC \uC911\uB2E8\uD558\uAC70\uB098 \uC911\uC9C0\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","(5) \uD68C\uC0AC\uB294 \uC774\uC6A9\uACC4\uC57D\uC758 \uCCB4\uACB0, \uACC4\uC57D\uC0AC\uD56D\uC758 \uBCC0\uACBD \uBC0F \uD574\uC9C0 \uB4F1 \uC774\uC6A9\uC790\uC640\uC758 \uACC4\uC57D\uAD00\uB828 \uC808\uCC28 \uBC0F \uB0B4\uC6A9 \uB4F1\uC5D0 \uC788\uC5B4 \uC774\uC6A9\uC790\uC5D0\uAC8C \uD3B8\uC758\uB97C \uC81C\uACF5\uD574\uC57C \uD569\uB2C8\uB2E4.","(6) \uD68C\uC0AC\uB294 \uC774\uC6A9\uC790\uB85C\uBD80\uD130 \uC81C\uAE30\uB418\uB294 \uC758\uACAC\uC774\uB098 \uBD88\uB9CC\uC774 \uC815\uB2F9\uD558\uB2E4\uACE0 \uC778\uC815\uD560 \uACBD\uC6B0\uC5D0\uB294 \uC989\uC2DC \uCC98\uB9AC\uD558\uC5EC\uC57C \uD569\uB2C8\uB2E4. \uB2E4\uB9CC, \uC989\uC2DC \uCC98\uB9AC\uAC00 \uACE4\uB780\uD55C \uACBD\uC6B0\uC5D0\uB294 \uC774\uC6A9\uC790\uC5D0\uAC8C \uADF8 \uC0AC\uC720\uC640 \uCC98\uB9AC \uC77C\uC815\uC744 \uC11C\uBA74, \uC804\uC790\uC6B0\uD3B8 \uB610\uB294 \uC804\uD654 \uB4F1\uC73C\uB85C \uD1B5\uBCF4\uD558\uC5EC\uC57C \uD569\uB2C8\uB2E4.","(7) \uD68C\uC0AC\uB294 \uC5C5\uBB34\uC640 \uAD00\uB828\uD558\uC5EC \uC774\uC6A9\uC790\uC758 \uC0AC\uC804 \uB3D9\uC758\uD558\uC5D0 \uC774\uC6A9\uC790 \uC804\uCCB4 \uB610\uB294 \uC77C\uBD80\uC758 \uAC1C\uC778\uC815\uBCF4\uC5D0 \uB300\uD55C \uD1B5\uACC4 \uC790\uB8CC\uB97C \uC791\uC131\uD558\uC5EC \uC774\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC788\uACE0, \uC11C\uBE44\uC2A4\uB97C \uD1B5\uD558\uC5EC \uC774\uC6A9\uC790\uC758 \uCEF4\uD4E8\uD130\uC5D0 \uCFE0\uD0A4\uB97C \uC804\uC1A1\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uCFE0\uD0A4(cookie)\uB294 \uC6F9\uC0AC\uC774\uD2B8 \uC11C\uBC84\uAC00 \uC774\uC6A9\uC790\uC758 \uCEF4\uD4E8\uD130\uB85C \uC804\uC1A1\uD558\uB294 \uC18C\uB7C9\uC758 \uC815\uBCF4\uC774\uBA70, \uC5EC\uAE30\uC5D0\uB294 \uBC29\uBB38\uD55C \uC6F9\uC0AC\uC774\uD2B8\uC758 \uC815\uBCF4 \uBC0F \uC11C\uBE44\uC2A4 \uC81C\uACF5 \uC2DC \uD655\uC778\uC5D0 \uD544\uC694\uD55C \uC774\uC6A9\uC790\uC758 \uAC1C\uC778\uC815\uBCF4 \uB4F1\uC774 \uB2F4\uACA8 \uC788\uC2B5\uB2C8\uB2E4. \uC774\uC6A9\uC790\uB294 \uCFE0\uD0A4 \uC124\uCE58\uC5D0 \uB300\uD55C \uC120\uD0DD\uAD8C\uC744 \uAC00\uC9C0\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB530\uB77C\uC11C \uC774\uC6A9\uC790\uB294 \uC6F9\uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uC635\uC158\uC744 \uC124\uC815\uD568\uC73C\uB85C\uC368 \uBAA8\uB4E0 \uCFE0\uD0A4\uB97C \uD5C8\uC6A9\uD558\uAC70\uB098, \uCFE0\uD0A4\uAC00 \uC800\uC7A5\uB420 \uB54C\uB9C8\uB2E4 \uD655\uC778\uC744 \uAC70\uCE58\uAC70\uB098, \uC544\uB2C8\uBA74 \uBAA8\uB4E0 \uCFE0\uD0A4\uC758 \uC800\uC7A5\uC744 \uAC70\uBD80\uD560 \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4. \uB2E4\uB9CC, \uCFE0\uD0A4\uC758 \uC800\uC7A5\uC744 \uAC70\uBD80\uD560 \uACBD\uC6B0\uC5D0\uB294 \uBB38\uC758 \uC2E0\uCCAD\uC2DC \uD544\uC694\uD55C \uD68C\uC0AC \uC77C\uBD80 \uC11C\uBE44\uC2A4\uB294 \uC774\uC6A9\uC5D0 \uC5B4\uB824\uC6C0\uC774 \uC788\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","\uC81C10\uC870 (\uC774\uC6A9\uC790\uC758 \uAD8C\uB9AC\uC640 \uC758\uBB34)","(1) \uC774\uC6A9\uC790\uB294 \uBB38\uC758 \uC2E0\uCCAD \uC2DC\uC5D0 \uC694\uAD6C\uB418\uB294 \uC815\uBCF4\uB97C \uC815\uD655\uD558\uAC8C \uAE30\uC785\uD558\uC5EC\uC57C \uD569\uB2C8\uB2E4. \uB610\uD55C \uC774\uBBF8 \uC81C\uACF5\uB41C \uC774\uC6A9\uC790\uC5D0 \uB300\uD55C \uC815\uBCF4\uAC00 \uC815\uD655\uD55C \uC815\uBCF4\uAC00 \uB418\uB3C4\uB85D \uC720\uC9C0 \uBC0F \uAC31\uC2E0\uD558\uC5EC\uC57C \uD569\uB2C8\uB2E4.","(2) \uC774\uC6A9\uC790\uB294 \uC11C\uBE44\uC2A4\uC758 \uC774\uC6A9\uC57D\uAD00, \uAE30\uD0C0 \uC774\uC6A9\uACC4\uC57D \uC0C1 \uC9C0\uC704\uB97C \uD0C0\uC778\uC5D0\uAC8C \uC591\uB3C4, \uC99D\uC5EC\uD560 \uC218 \uC5C6\uC73C\uBA70, \uC774\uB97C \uB2F4\uBCF4\uB85C \uC81C\uACF5\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.","(3) \uC774\uC6A9\uC790\uB294 \uD68C\uC0AC\uC758 \uC0AC\uC804 \uC2B9\uB099 \uC5C6\uC774\uB294 \uC11C\uBE44\uC2A4\uC758 \uC804\uBD80 \uB610\uB294 \uC77C\uBD80 \uB0B4\uC6A9 \uBC0F \uAE30\uB2A5\uC744 \uC804\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.","(4) \uC774\uC6A9\uC790\uB294 \uD68C\uC0AC\uC758 \uBA85\uC2DC\uC801\uC778 \uC0AC\uC804 \uB3D9\uC758\uAC00 \uC5C6\uC774 \uC11C\uBE44\uC2A4\uB97C \uC774\uC6A9\uD558\uC5EC \uC601\uB9AC\uD65C\uB3D9\uC744 \uD560 \uC218 \uC5C6\uC73C\uBA70, \uC774\uC5D0 \uC704\uBC18\uD558\uC5EC \uBC1C\uC0DD\uD55C \uACB0\uACFC\uC5D0 \uB300\uD558\uC5EC \uD68C\uC0AC\uB294 \uCC45\uC784\uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC774\uC6A9\uC790\uB294 \uC774\uC640 \uAC19\uC740 \uC601\uB9AC\uD65C\uB3D9\uACFC \uAD00\uB828\uD558\uC5EC \uD68C\uC0AC\uC5D0 \uB300\uD558\uC5EC \uC190\uD574\uBC30\uC0C1 \uC758\uBB34\uB97C \uC9D1\uB2C8\uB2E4.","(5) \uC774\uC6A9\uC790\uB294 \uC11C\uBE44\uC2A4\uB97C \uC774\uC6A9\uD560 \uB54C \uB2E4\uC74C\uC758 \uD589\uC704\uB97C \uD558\uC9C0 \uC54A\uC544\uC57C \uD569\uB2C8\uB2E4."," 1. \uD68C\uC0AC \uC0AC\uC774\uD2B8 \uC11C\uBE44\uC2A4\uC758 \uC548\uC815\uC801\uC778 \uC6B4\uC601\uC5D0 \uC9C0\uC7A5\uC744 \uC8FC\uAC70\uB098 \uC904 \uC6B0\uB824\uAC00 \uC788\uB294 \uC77C\uCCB4\uC758 \uD589\uC704"," 2. \uC11C\uBE44\uC2A4\uB97C \uC774\uC6A9\uD558\uC5EC \uC5BB\uC740 \uC815\uBCF4\uB97C \uC774\uC6A9\uC790\uC758 \uAC1C\uC778\uC801\uC778 \uC774\uC6A9 \uC678\uC5D0 \uBCF5\uC0AC, \uAC00\uACF5, \uBC88\uC5ED, 2\uCC28\uC801 \uC800\uC791 \uB4F1\uC744 \uD1B5\uD558\uC5EC \uBCF5\uC81C, \uACF5\uC5F0, \uBC29\uC1A1, \uC804\uC2DC, \uBC30\uD3EC, \uCD9C\uD310 \uB4F1\uC5D0 \uC0AC\uC6A9\uD558\uAC70\uB098 \uC81C3\uC790\uC5D0\uAC8C \uC81C\uACF5\uD558\uB294 \uD589\uC704"," 3. \uD68C\uC0AC\uC758 \uC800\uC791\uAD8C, \uC81C3\uC790\uC758 \uC800\uC791\uAD8C \uB4F1 \uAE30\uD0C0 \uAD8C\uB9AC\uB97C \uCE68\uD574\uD558\uB294 \uD589\uC704, \uD0C0\uC778\uC758 \uD2B9\uD5C8, \uC0C1\uD45C, \uC601\uC5C5\uBE44\uBC00, \uC800\uC791\uAD8C, \uAE30\uD0C0 \uC9C0\uC801\uC7AC\uC0B0\uAD8C\uC744 \uCE68\uD574\uD558\uB294 \uB0B4\uC6A9\uC744 \uAC8C\uC2DC, \uAC8C\uC7AC, \uC804\uC1A1, \uBC30\uD3EC\uD558\uB294 \uD589\uC704"," 4. \uD0C0\uC778\uC758 \uBA85\uC608\uB97C \uC190\uC0C1\uC2DC\uD0A4\uAC70\uB098 \uBD88\uC774\uC775\uC744 \uC8FC\uB294 \uD589\uC704"," 5. \uBC95\uB960, \uACC4\uC57D\uC5D0 \uC758\uD574 \uC774\uC6A9\uD560 \uC218 \uC5C6\uB294 \uB0B4\uC6A9 \uB610\uB294 \uC800\uC18D, \uC74C\uB780, \uBAA8\uC695, \uC704\uD611\uC801\uC774\uAC70\uB098 \uD0C0\uC778\uC758 \uC0AC\uC0DD\uD65C\uC744 \uCE68\uD574\uD560 \uC218 \uC788\uB294 \uB0B4\uC6A9\uC744 \uC804\uC1A1, \uAC8C\uC2DC, \uAC8C\uC7AC, \uC804\uC790\uC6B0\uD3B8 \uB610\uB294 \uAE30\uD0C0\uC758 \uBC29\uBC95\uC73C\uB85C \uBC30\uD3EC, \uC804\uC1A1\uD558\uB294 \uD589\uC704"," 6. \uACF5\uACF5\uC9C8\uC11C \uBC0F \uBBF8\uD48D\uC591\uC18D\uC5D0 \uC704\uBC18\uB418\uB294 \uB0B4\uC6A9\uC758 \uC815\uBCF4, \uBB38\uC7A5, \uB3C4\uD615, \uC74C\uC131 \uB4F1\uC744 \uD0C0\uC778\uC5D0\uAC8C \uC720\uD3EC\uD558\uB294 \uD589\uC704"," 7. \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC758 \uC2B9\uC778\uC744 \uBC1B\uC9C0 \uC544\uB2C8\uD55C \uAD11\uACE0, \uD310\uCD09\uBB3C, \uC2A4\uD338\uBA54\uC77C, \uD589\uC6B4\uC758 \uD3B8\uC9C0, \uD53C\uB77C\uBBF8\uB4DC \uD310\uB9E4\uAD11\uACE0, \uAE30\uD0C0 \uB2E4\uB978 \uD615\uD0DC\uC758 \uAD8C\uC720\uBB3C\uC744 \uAC8C\uC2DC, \uAC8C\uC7AC, \uC804\uC1A1, \uBC30\uD3EC\uD558\uB294 \uD589\uC704"," 8. \uC11C\uBE44\uC2A4\uC640 \uAD00\uB828\uB41C \uC124\uBE44\uC758 \uC624\uB3D9\uC791\uC774\uB098 \uC815\uBCF4 \uB4F1\uC758 \uD30C\uAD34 \uBC0F \uD63C\uB780\uC744 \uC720\uBC1C\uC2DC\uD0A4\uB294 \uCEF4\uD4E8\uD130 \uBC14\uC774\uB7EC\uC2A4, \uC545\uC131\uCF54\uB4DC \uC720\uD3EC, \uD574\uD0B9\uC744 \uBAA9\uC801\uC73C\uB85C \uD558\uB294 \uD589\uC704"," 9. \uC815\uBCF4\uD1B5\uC2E0\uC724\uB9AC\uC704\uC6D0\uD68C, \uC18C\uBE44\uC790\uBCF4\uD638\uB2E8\uCCB4 \uB4F1 \uACF5\uC2E0\uB825 \uC788\uB294 \uAE30\uAD00\uC73C\uB85C\uBD80\uD130 \uC2DC\uC815\uC694\uAD6C\uB97C \uBC1B\uB294 \uD589\uC704, \uC120\uAC70\uAD00\uB9AC\uC704\uC6D0\uD68C\uC758 \uC911\uC9C0, \uACBD\uACE0 \uB610\uB294 \uC2DC\uC815\uBA85\uB839\uC744 \uBC1B\uB294 \uC120\uAC70\uBC95 \uC704\uBC18 \uD589\uC704, \uC804\uAE30\uD1B5\uC2E0\uC0AC\uC5C5\uBC95 \uC81C53\uC870 \uC81C1\uD56D\uACFC \uC804\uAE30\uD1B5\uC2E0\uC0AC\uC5C5\uBC95 \uC2DC\uD589\uB839 16\uC870(\uBD88\uC628\uD1B5\uC2E0)\uC5D0 \uC704\uBC30\uB418\uB294 \uD589\uC704 "," 10. \uBC94\uC8C4 \uD589\uC704\uB97C \uBAA9\uC801\uC73C\uB85C \uD558\uAC70\uB098 \uAE30\uD0C0 \uBC94\uBC95 \uD589\uC704\uC640 \uAD00\uB828\uB41C \uD589\uC704"," 11. \uAE30\uD0C0 \uAD00\uACC4\uBC95\uB839\uC5D0 \uC704\uBC30\uB418\uB294 \uD589\uC704","(7) \uC774\uC6A9\uC790\uB294 \uC774 \uC57D\uAD00\uC5D0 \uADDC\uC815\uD558\uB294 \uC0AC\uD56D\uACFC \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC548\uB0B4 \uB610\uB294 \uC8FC\uC758\uC0AC\uD56D\uC744 \uC900\uC218\uD558\uC5EC\uC57C \uD558\uBA70 \uD68C\uC0AC\uAC00 \uACF5\uC9C0\uD558\uAC70\uB098 \uBCC4\uB3C4\uB85C \uAC8C\uC2DC\uD55C \uC0AC\uD56D\uC744 \uC900\uC218\uD558\uC5EC\uC57C \uD569\uB2C8\uB2E4."],content_en:["Article 9 (Rights and Duties of the Company)","(1) The Company must maintain a security system that protects users\u2019 personal information so that users can use the Services safely.","(2) The Company must protect users\u2019 personal information under its privacy policy. It will not disclose or distribute this information to others without the user\u2019s consent, except at the request of competent government bodies under telecommunications laws or other applicable laws and regulations.","(3) Notwithstanding paragraph (2), if the Company intends to use personal information or disclose it to a third party beyond the stated or previously disclosed scope, it must notify the user individually and obtain consent.","(4) To maintain continuous and stable service, the Company will promptly repair or restore damaged or lost equipment. It may temporarily interrupt or suspend the Services in the event of natural disasters, emergencies or other unavoidable circumstances.","(5) The Company must make it easy for users to enter into, amend and terminate their agreements and to handle related contractual matters.","(6) The Company must promptly address feedback or complaints it considers justified. If it cannot do so immediately, it must inform the user of the reason and expected schedule in writing, by email or by telephone.","(7) With users\u2019 prior consent, the Company may compile and use statistics based on personal information from some or all users for business purposes. It may also send cookies to users\u2019 computers through the Services. A cookie is a small piece of information that a website server sends to a user\u2019s computer. It may contain information about websites visited and personal information needed for verification when providing the Services. Users may configure their browsers to allow all cookies, ask for confirmation each time a cookie is stored, or block all cookies. Blocking cookies may make it difficult to use some Services needed to submit an inquiry.","Article 10 (Rights and Duties of Users)","(1) Users must provide accurate information when submitting an inquiry and keep that information accurate and up to date.","(2) Users may not transfer or give away their rights or status under these Terms or any other service agreement, or offer them as collateral.","(3) Users may not repurpose any part of the Services\u2019 content or functionality without the Company\u2019s prior approval.","(4) Users may not use the Services for profit without the Company\u2019s express prior consent. The Company is not responsible for the consequences of a breach of this provision. Users must compensate the Company for losses arising from such commercial activities.","(5) Users must refrain from the following activities when using the Services.","1. Disrupting or threatening the stable operation of the Services.","2. Other than for personal use, copying, processing, translating or adapting information obtained through the Services for reproduction, performance, broadcasting, display, distribution or publication, or providing it to third parties.","3. Infringing the rights of the Company or third parties, including copyrights, or posting, publishing, transmitting or distributing content that infringes patents, trademarks, trade secrets, copyrights or other intellectual property rights.","4. Damaging another person\u2019s reputation or causing them harm.","5. Posting, sending, emailing or otherwise distributing material prohibited by law or contract, or material that is vulgar, obscene, insulting, threatening or potentially invasive of another person\u2019s privacy.","6. Distributing information, text, images or audio that violates public order or accepted standards of conduct.","7. Posting, publishing, transmitting or distributing advertisements, promotional materials, spam, chain letters, pyramid sales promotions or other solicitations without the website\u2019s approval.","8. Distributing computer viruses or malicious code, or attempting to hack systems, in ways that disrupt service equipment or destroy or corrupt information.","9. Engaging in conduct that prompts a corrective request from a recognized body such as the Information and Communication Ethics Committee or a consumer protection organization, violating election law in a way that results in a stop order, warning or corrective order from the Election Commission, or violating Article 53(1) of the Telecommunications Business Act or Article 16 of its Enforcement Decree on prohibited communications.","10. Engaging in activities intended to facilitate a crime or connected with other unlawful conduct.","11. Violating any other applicable laws or regulations.","(7) Users must comply with these Terms, service instructions and precautions, and any notices or separate postings issued by the Company."]},{title:"\uC81C4\uC7A5 \uC11C\uBE44\uC2A4 \uC774\uC6A9",title_en:"Chapter 4. Use of the Services",content:["\uC81C11\uC870 (\uC11C\uBE44\uC2A4 \uC774\uC6A9 \uC2DC\uAC04)","(1) \uC11C\uBE44\uC2A4\uC758 \uC774\uC6A9\uC740 \uD68C\uC0AC\uC758 \uC5C5\uBB34\uC0C1 \uB610\uB294 \uAE30\uC220\uC0C1 \uD2B9\uBCC4\uD55C \uC9C0\uC7A5\uC774 \uC5C6\uB294 \uD55C \uC5F0\uC911\uBB34\uD734 1\uC77C 24\uC2DC\uAC04\uC744 \uC6D0\uCE59\uC73C\uB85C \uD569\uB2C8\uB2E4.","(2) \uD68C\uC0AC\uB294 \uC2DC\uC2A4\uD15C \uC815\uAE30\uC810\uAC80, \uC99D\uC124 \uBC0F \uAD50\uCCB4\uB97C \uC704\uD574 \uD68C\uC0AC\uAC00 \uC815\uD55C \uB0A0\uC774\uB098 \uC2DC\uAC04\uC5D0 \uC11C\uBE44\uC2A4\uB97C \uC77C\uC2DC \uC911\uB2E8\uD560 \uC218 \uC788\uC73C\uBA70, \uC608\uC815\uB41C \uC791\uC5C5\uC73C\uB85C \uC778\uD55C \uC11C\uBE44\uC2A4 \uC77C\uC2DC \uC911\uB2E8\uC740 \uC6F9\uC744 \uD1B5\uD574 \uC0AC\uC804\uC5D0 \uACF5\uC9C0\uD569\uB2C8\uB2E4.","(3) \uD68C\uC0AC\uB294 \uD68C\uC0AC\uAC00 \uD1B5\uC81C\uD560 \uC218 \uC5C6\uB294 \uC0AC\uC720(\uC2DC\uC2A4\uD15C\uAD00\uB9AC\uC790\uC758 \uACE0\uC758, \uACFC\uC2E4 \uC5C6\uB294 \uB514\uC2A4\uD06C \uC7A5\uC560, \uC2DC\uC2A4\uD15C \uB2E4\uC6B4 \uB4F1)\uB85C \uC778\uD55C \uC11C\uBE44\uC2A4 \uC911\uB2E8\uC758 \uACBD\uC6B0\uC5D0\uB294 \uC0AC\uC804 \uD1B5\uC9C0\uAC00 \uBD88\uAC00\uB2A5\uD558\uBA70 \uD0C0\uC778(PC\uD1B5\uC2E0\uD68C\uC0AC, \uAE30\uAC04\uD1B5\uC2E0\uC0AC\uC5C5\uC790 \uB4F1)\uC758 \uACE0\uC758, \uACFC\uC2E4\uB85C \uC778\uD55C \uC2DC\uC2A4\uD15C \uC911\uB2E8 \uB4F1\uC758 \uACBD\uC6B0\uC5D0\uB294 \uD1B5\uC9C0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","\uC81C12\uC870 (\uC774\uC6A9\uC790\uC758 \uC815\uBCF4 \uBCF4\uC548)","(1) \uC774\uC6A9\uC790\uB294 \uD68C\uC0AC \uC0AC\uC774\uD2B8 \uC11C\uBE44\uC2A4 \uBB38\uC758 \uC2E0\uCCAD\uC774 \uC644\uB8CC\uB41C \uC2DC\uC810\uBD80\uD130 \uC774\uC6A9\uC790\uAC00 \uC785\uB825\uD55C \uC815\uBCF4\uC758 \uBE44\uBC00\uC744 \uC720\uC9C0\uD560 \uCC45\uC784\uC774 \uC788\uC2B5\uB2C8\uB2E4.","(2) \uC774\uC6A9\uC790\uB294 \uD68C\uC0AC \uC0AC\uC774\uD2B8 \uC11C\uBE44\uC2A4\uC758 \uC0AC\uC6A9 \uC885\uB8CC \uC2DC\uB9C8\uB2E4 \uC815\uD655\uD788 \uC811\uC18D\uC744 \uC885\uB8CC\uD574\uC57C \uD558\uBA70, \uD68C\uC0AC \uC0AC\uC774\uD2B8\uB294 \uC774\uC6A9\uC790\uC758 \uC815\uBCF4\uC5D0 \uB300\uD55C \uC81C3\uC790\uC758 \uC774\uC6A9\uC5D0 \uB300\uD574\uC11C \uCC45\uC784\uC744 \uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","\uC81C13\uC870 (\uAC8C\uC2DC\uBB3C\uC758 \uAD00\uB9AC)","(1) \uD68C\uC0AC\uB294 \uB2E4\uC74C \uAC01 \uD638\uC5D0 \uD574\uB2F9\uD558\uB294 \uAC8C\uC2DC\uBB3C\uC774\uB098 \uC790\uB8CC\uB97C \uC0AC\uC804\uD1B5\uC9C0 \uC5C6\uC774 \uC0AD\uC81C\uD558\uAC70\uB098 \uC774\uB3D9 \uB610\uB294 \uB4F1\uB85D \uAC70\uBD80\uB97C \uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."," 1. \uB2E4\uB978 \uC774\uC6A9\uC790 \uB610\uB294 \uC81C 3\uC790\uC5D0\uAC8C \uC2EC\uD55C \uBAA8\uC695\uC744 \uC8FC\uAC70\uB098 \uBA85\uC608\uB97C \uC190\uC0C1\uC2DC\uD0A4\uB294 \uB0B4\uC6A9\uC778 \uACBD\uC6B0"," 2. \uACF5\uACF5\uC9C8\uC11C \uBC0F \uBBF8\uD48D\uC591\uC18D\uC5D0 \uC704\uBC18\uB418\uB294 \uB0B4\uC6A9\uC744 \uC720\uD3EC\uD558\uAC70\uB098 \uB9C1\uD06C\uC2DC\uD0A4\uB294 \uACBD\uC6B0"," 3. \uBD88\uBC95\uBCF5\uC81C \uB610\uB294 \uD574\uD0B9\uC744 \uC870\uC7A5\uD558\uB294 \uB0B4\uC6A9\uC778 \uACBD\uC6B0"," 4. \uC601\uB9AC\uB97C \uBAA9\uC801\uC73C\uB85C \uD558\uB294 \uAD11\uACE0\uC77C \uACBD\uC6B0"," 5. \uBC94\uC8C4\uC640 \uACB0\uBD80\uB41C\uB2E4\uACE0 \uAC1D\uAD00\uC801\uC73C\uB85C \uC778\uC815\uB418\uB294 \uB0B4\uC6A9\uC77C \uACBD\uC6B0"," 6. \uB2E4\uB978 \uC774\uC6A9\uC790 \uB610\uB294 \uC81C 3\uC790\uC758 \uC800\uC791\uAD8C \uB4F1 \uAE30\uD0C0 \uAD8C\uB9AC\uB97C \uCE68\uD574\uD558\uB294 \uB0B4\uC6A9\uC778 \uACBD\uC6B0"," 7. \uD68C\uC0AC\uC5D0\uC11C \uADDC\uC815\uD55C \uAC8C\uC2DC\uBB3C \uC6D0\uCE59\uC5D0 \uC5B4\uAE0B\uB098\uAC70\uB098, \uAC8C\uC2DC\uD310 \uC131\uACA9\uC5D0 \uBD80\uD569\uD558\uC9C0 \uC54A\uB294 \uACBD\uC6B0"," 8. \uAE30\uD0C0 \uAD00\uACC4\uBC95\uB839\uC5D0 \uC704\uBC30\uB41C\uB2E4\uACE0 \uD310\uB2E8\uB418\uB294 \uACBD\uC6B0","(2) \uD68C\uC0AC \uC0AC\uC774\uD2B8\uB294 \uBCF8 \uC11C\uBE44\uC2A4\uC5D0 \uAC8C\uC7AC\uB41C \uC774\uC6A9\uC790\uC758 \uAC8C\uC2DC\uBB3C, \uC790\uB8CC \uB4F1\uC5D0 \uB300\uD558\uC5EC \uC81C\uD55C\uB41C \uBC94\uC704 \uB0B4\uC5D0\uC11C \uAD00\uB9AC\uD560 \uC758\uBB34\uB97C \uAC16\uC2B5\uB2C8\uB2E4. \uADF8\uB7EC\uB098 \uD68C\uC0AC\uB294 \uC774\uC6A9\uC790\uAC00 \uAC8C\uC7AC\uD55C \uC815\uBCF4, \uC790\uB8CC\uC758 \uC2E0\uB8B0\uB3C4, \uC815\uD655\uC131 \uB4F1 \uB0B4\uC6A9\uC5D0 \uB300\uD558\uC5EC\uB294 \uCC45\uC784\uC744 \uC9C0\uC9C0 \uC54A\uC73C\uBA70, \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC790\uAC00 \uAC8C\uC7AC\uD55C \uC815\uBCF4\uC758 \uB0B4\uC6A9\uC73C\uB85C \uC778\uD574 \uBC1C\uC0DD\uD558\uB294 \uC190\uD574 \uB4F1\uC5D0 \uB300\uD558\uC5EC\uB3C4 \uCC45\uC784\uC744 \uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","\uC81C14\uC870 (\uAC8C\uC2DC\uBB3C\uC758 \uC800\uC791\uAD8C)","(1) \uAC8C\uC2DC\uBB3C\uC5D0 \uB300\uD55C \uAD8C\uB9AC\uC640 \uCC45\uC784\uC740 \uAC8C\uC2DC\uC790\uC5D0\uAC8C \uC788\uC73C\uBA70 \uD68C\uC0AC\uB294 \uAC8C\uC2DC\uC790\uC758 \uB3D9\uC758 \uC5C6\uC774\uB294 \uC774\uB97C \uC11C\uBE44\uC2A4 \uB0B4 \uAC8C\uC7AC \uC774\uC678\uC5D0 \uC601\uB9AC\uC801 \uBAA9\uC801\uC73C\uB85C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.","(2) \uC774\uC6A9\uC790\uB294 \uC11C\uBE44\uC2A4\uB97C \uC774\uC6A9\uD558\uC5EC \uC5BB\uC740 \uC815\uBCF4\uB97C \uAC00\uACF5, \uD310\uB9E4\uD558\uB294 \uD589\uC704 \uB4F1 \uC11C\uBE44\uC2A4\uC5D0 \uAC8C\uC7AC\uB41C \uC790\uB8CC\uB97C \uC0C1\uC5C5\uC801\uC73C\uB85C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.","(3) \uD68C\uC0AC\uB294 \uAC8C\uC2DC\uC790\uC758 \uB3D9\uC758 \uC5C6\uC774 \uAC8C\uC2DC\uBB3C\uC744 \uC0C1\uC5C5\uC801\uC73C\uB85C \uC774\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB2E8, \uBE44\uC601\uB9AC \uBAA9\uC801\uC778 \uACBD\uC6B0\uB294 \uADF8\uB7EC\uD558\uC9C0 \uC544\uB2C8\uD558\uBA70, \uB610\uD55C \uC11C\uBE44\uC2A4 \uB0B4\uC758 \uAC8C\uC7AC\uAD8C\uC744 \uAC16\uC2B5\uB2C8\uB2E4.","(4) \uD68C\uC0AC\uB294 \uC774\uC6A9\uC790\uAC00 \uAC8C\uC2DC\uD558\uAC70\uB098 \uB4F1\uB85D\uD558\uB294 \uC11C\uBE44\uC2A4 \uB0B4\uC758 \uB0B4\uC6A9\uBB3C, \uAC8C\uC2DC \uB0B4\uC6A9\uC5D0 \uB300\uD574 \uC81C13\uC870 \uAC01 \uD638\uC5D0 \uD574\uB2F9\uB41C\uB2E4\uACE0 \uD310\uB2E8\uB418\uB294 \uACBD\uC6B0 \uC0AC\uC804\uD1B5\uC9C0 \uC5C6\uC774 \uC0AD\uC81C\uD558\uAC70\uB098 \uC774\uB3D9 \uB610\uB294 \uB4F1\uB85D \uAC70\uBD80\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","\uC81C15\uC870 (\uC815\uBCF4\uC758 \uC81C\uACF5)","\uD68C\uC0AC\uB294 \uD68C\uC0AC\uAC00 \uC81C\uACF5\uD558\uB294 \uC11C\uBE44\uC2A4 \uC774\uC6A9\uACFC \uAD00\uB828\uD558\uC5EC \uC774\uC6A9\uC790\uC5D0\uAC8C \uD544\uC694\uD558\uB2E4\uACE0 \uC778\uC815\uB418\uB294 \uAC01\uC885 \uC815\uBCF4\uC5D0 \uB300\uD574\uC11C \uC804\uC790\uC6B0\uD3B8\uC774\uB098 \uC11C\uC2E0\uC6B0\uD3B8 \uB4F1\uC758 \uBC29\uBC95\uC73C\uB85C \uC774\uC6A9\uC790\uC5D0\uAC8C \uC81C\uACF5\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."],content_en:["Article 11 (Service Hours)","(1) In principle, the Services are available 24 hours a day, every day of the year, unless significant operational or technical issues arise.","(2) The Company may temporarily suspend the Services at designated times for routine inspections, system expansion or replacement. It will announce scheduled interruptions on the website in advance.","(3) The Company cannot give advance notice of interruptions beyond its control, such as disk failures or system outages for which the system administrator is not at fault. It does not give notice of outages resulting from the intentional acts or negligence of third parties, such as network providers or telecommunications carriers.","Article 12 (Security of User Information)","(1) From the time they submit an inquiry, users are responsible for keeping the information they enter confidential.","(2) Users must properly end their session each time they finish using the Services. The Company is not responsible for third parties\u2019 use of user information.","Article 13 (Management of Posts)","(1) The Company may delete, move or refuse to publish posts or materials without prior notice in the following circumstances.","1. They seriously insult or defame other users or third parties.","2. They distribute or link to content that violates public order or accepted standards of conduct.","3. They encourage unauthorized copying or hacking.","4. They contain advertising for commercial gain.","5. They have an objectively established connection to criminal activity.","6. They infringe the copyrights or other rights of other users or third parties.","7. They violate the Company\u2019s posting guidelines or are inconsistent with the purpose of the relevant message board.","8. The Company considers them to violate other applicable laws or regulations.","(2) The Company has a limited duty to manage posts and materials published by users through the Services. It is not responsible for their content, reliability or accuracy, or for any losses arising from information users post.","Article 14 (Copyright in Posts)","(1) Authors retain the rights to their posts and are responsible for them. Beyond displaying posts within the Services, the Company may not use them for commercial purposes without the author\u2019s consent.","(2) Users may not use materials posted through the Services for commercial purposes, including processing or selling information obtained through the Services.","(3) The Company may not use posts commercially without the author\u2019s consent. This restriction does not apply to noncommercial use. The Company retains the right to display posts within the Services.","(4) If the Company determines that content posted or registered by a user falls under any provision of Article 13, it may delete, move or refuse to publish the content without prior notice.","Article 15 (Provision of Information)","The Company may send users information it considers necessary for their use of the Services by email, postal mail or similar means."]},{title:"\uC81C5\uC7A5 \uACC4\uC57D \uD574\uC9C0 \uBC0F \uC774\uC6A9 \uC81C\uD55C",title_en:"Chapter 5. Termination and Restrictions on Use",content:["\uC81C16\uC870 (\uACC4\uC57D \uBCC0\uACBD \uBC0F \uD574\uC9C0)","(1) \uC774\uC6A9\uC790\uAC00 \uBB38\uC758 \uC2E0\uCCAD \uD6C4 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uC5D0\uC11C \uC81C\uACF5\uD558\uB294 \uC11C\uBE44\uC2A4\uB97C \uBC1B\uACE0\uC790 \uD558\uB294 \uC758\uC0AC\uAC00 \uC5C6\uC744 \uACBD\uC6B0\uC5D0\uB294 \uC5B8\uC81C\uB4E0\uC9C0 \uD0C8\uD1F4\uD560 \uC218 \uC788\uC73C\uBA70, \uBB38\uC758 \uC2E0\uCCAD \uC2DC \uC785\uB825\uD55C \uC815\uBCF4\uB294 \uC989\uC2DC \uC0AD\uC81C\uB429\uB2C8\uB2E4.","(2) \uC774\uC6A9\uC790\uAC00 \uACC4\uC57D\uC744 \uD574\uC9C0\uD558\uACE0\uC790 \uD560 \uACBD\uC6B0\uC5D0\uB294 \uC774\uC6A9\uC790 \uBCF8\uC778\uC774 \uD68C\uC0AC \uC6F9\uC744 \uD1B5\uD558\uAC70\uB098 \uD68C\uC0AC \uC774\uBA54\uC77C\uC744 \uD1B5\uD574 \uD0C8\uD1F4 \uC2E0\uCCAD\uC744 \uD558\uC5EC\uC57C \uD569\uB2C8\uB2E4.","\uC81C17\uC870 (\uC11C\uBE44\uC2A4 \uC774\uC6A9\uC81C\uD55C)","(1) \uD68C\uC0AC\uB294 \uC774\uC6A9\uC790\uAC00 \uBCF8 \uC57D\uAD00\uC758 \uC81C10\uC870 \uB0B4\uC6A9\uC744 \uC704\uBC18\uD558\uAC70\uB098 \uB2E4\uC74C \uAC01 \uD638\uC5D0 \uD574\uB2F9\uD558\uB294 \uACBD\uC6B0 \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC744 \uC81C\uD55C\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."," 1. \uBBF8\uD48D\uC591\uC18D\uC744 \uC800\uD574\uD558\uB294 \uBE44\uC18D\uD55C \uC5B8\uC5B4 \uC0AC\uC6A9"," 2. \uD0C0 \uC774\uC6A9\uC790\uC5D0\uAC8C \uC2EC\uD55C \uBAA8\uC695\uC744 \uC8FC\uAC70\uB098 \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC744 \uBC29\uD574\uD55C \uACBD\uC6B0"," 3. \uC815\uBCF4\uD1B5\uC2E0\uC124\uBE44\uC758 \uC624\uC791\uB3D9\uC774\uB098 \uC815\uBCF4 \uB4F1\uC758 \uD30C\uAD34\uB97C \uC720\uBC1C\uC2DC\uD0A4\uB294 \uCEF4\uD4E8\uD130 \uBC14\uC774\uB7EC\uC2A4 \uD504\uB85C\uADF8\uB7A8 \uB4F1\uC744 \uC720\uD3EC\uD558\uB294 \uACBD\uC6B0"," 4. \uC815\uBCF4\uD1B5\uC2E0\uC724\uB9AC\uC704\uC6D0\uD68C \uB4F1 \uAD00\uB828 \uACF5\uACF5\uAE30\uAD00\uC758 \uC2DC\uC815 \uC694\uAD6C\uAC00 \uC788\uB294 \uACBD\uC6B0"," 5. \uBD88\uBC95 \uD648\uD398\uC774\uC9C0\uC778 \uACBD\uC6B0","  \uAC00. \uC0C1\uC6A9\uC18C\uD504\uD2B8\uC6E8\uC5B4\uB098 \uD06C\uB799\uD30C\uC77C\uC744 \uC62C\uB9B0 \uACBD\uC6B0","  \uB098. \uC815\uBCF4\uD1B5\uC2E0\uC724\uB9AC \uC704\uC6D0\uD68C\uC758 \uC2EC\uC758 \uC138\uCE59 \uC81C 7\uC870\uC5D0 \uC5B4\uAE0B\uB098\uB294 \uC74C\uB780\uBB3C\uC744 \uAC8C\uC7AC\uD55C \uACBD\uC6B0","  \uB2E4. \uBC18\uAD6D\uAC00\uC801 \uD589\uC704\uC758 \uC218\uD589\uC744 \uBAA9\uC801\uC73C\uB85C \uD558\uB294 \uB0B4\uC6A9\uC744 \uD3EC\uD568\uD55C \uACBD\uC6B0","  \uB77C. \uC800\uC791\uAD8C\uC774 \uC788\uB294 \uAE00\uC744 \uBB34\uB2E8 \uBCF5\uC81C\uD558\uAC70\uB098 mp3 \uD30C\uC77C\uC744 \uC62C\uB9B0 \uACBD\uC6B0"," 6. \uC815\uBCF4\uD1B5\uC2E0\uC124\uBE44\uC758 \uC624\uC791\uB3D9\uC774\uB098 \uC815\uBCF4 \uB4F1\uC758 \uD30C\uAD34\uB97C \uC720\uBC1C\uC2DC\uD0A4\uB294 \uCEF4\uD4E8\uD130 \uBC14\uC774\uB7EC\uC2A4 \uD504\uB85C\uADF8\uB7A8 \uB4F1\uC744 \uC720\uD3EC\uD558\uB294 \uACBD\uC6B0","(2) \uC0C1\uAE30 \uC774\uC6A9\uC81C\uD55C \uADDC\uC815\uC5D0 \uB530\uB77C \uC11C\uBE44\uC2A4\uB97C \uC774\uC6A9\uD558\uB294 \uC774\uC6A9\uC790\uC5D0\uAC8C \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC5D0 \uB300\uD558\uC5EC \uBCC4\uB3C4 \uACF5\uC9C0 \uC5C6\uC774 \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC758 \uC77C\uC2DC\uC815\uC9C0, \uCD08\uAE30\uD654, \uC774\uC6A9\uACC4\uC57D \uD574\uC9C0 \uB4F1\uC744 \uBD88\uB7C9 \uC774\uC6A9\uC790 \uCC98\uB9AC\uADDC\uC815\uC5D0 \uB530\uB77C \uCDE8\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."],content_en:["Article 16 (Amendment and Termination of the Agreement)","(1) Users who no longer wish to receive the Services after submitting an inquiry may withdraw at any time. The information they entered when submitting the inquiry will be deleted immediately upon withdrawal.","(2) To terminate the agreement, users must personally request withdrawal through the Company\u2019s website or by email to the Company.","Article 17 (Restrictions on Use)","(1) The Company may restrict access to the Services if a user violates Article 10 or any of the following circumstances apply.","1. The user uses vulgar language that violates accepted standards of conduct.","2. The user seriously insults another user or interferes with their use of the Services.","3. The user distributes computer viruses or similar programs that cause telecommunications equipment to malfunction or destroy information.","4. A relevant public body, such as the Information and Communication Ethics Committee, requests corrective action.","5. The website is unlawful, including in any of the following cases.","A. Commercial software or software cracks are uploaded.","B. Obscene material is posted in violation of Article 7 of the detailed review rules of the Information and Communication Ethics Committee.","C. The website includes material intended to facilitate actions against the state.","D. Copyrighted text is reproduced without authorization or MP3 files are uploaded.","6. The user distributes computer viruses or similar programs that cause telecommunications equipment to malfunction or destroy information.","(2) Under these restrictions and its rules for handling user misconduct, the Company may temporarily suspend or reset access to the Services or terminate the service agreement without separate notice."]},{title:"\uC81C6\uC7A5 \uC190\uD574\uBC30\uC0C1 \uBC0F \uAE30\uD0C0\uC0AC\uD56D",title_en:"Chapter 6. Damages and Other Matters",content:["\uC81C18\uC870 (\uC190\uD574\uBC30\uC0C1\uC758 \uBC94\uC704 \uBC0F \uCCAD\uAD6C)","(1) \uD68C\uC0AC \uC0AC\uC774\uD2B8\uB294 \uBB34\uB8CC\uB85C \uC81C\uACF5\uD558\uB294 \uC11C\uBE44\uC2A4\uC640 \uAD00\uB828\uD558\uC5EC \uC774\uC6A9\uC790\uC5D0\uAC8C \uC5B4\uB5A0\uD55C \uC190\uD574\uAC00 \uBC1C\uC0DD\uD558\uB354\uB77C\uB3C4 \uD68C\uC0AC \uC0AC\uC774\uD2B8\uAC00 \uACE0\uC758\uB85C \uD589\uD55C \uBC94\uC8C4\uD589\uC704\uB97C \uC81C\uC678\uD558\uACE0\uB294 \uC774\uC5D0 \uB300\uD558\uC5EC \uCC45\uC784\uC744 \uBD80\uB2F4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","(2) \uD68C\uC0AC\uAC00 \uC774\uC6A9\uC790\uB85C\uBD80\uD130 \uC81C\uAE30\uB418\uB294 \uC190\uD574\uBC30\uC0C1 \uCCAD\uAD6C, \uC18C\uC1A1 \uBC0F \uAE30\uD0C0 \uC774\uC758\uC81C\uAE30\uC5D0 \uB300\uD574 \uC774\uC6A9\uC790\uAC00 \uD589\uD55C \uBD88\uBC95\uD589\uC704\uB97C \uC6D0\uC778\uC73C\uB85C \uD558\uB294 \uACBD\uC6B0 \uD68C\uC0AC\uB97C \uBA74\uCC45\uC2DC\uCF1C\uC57C \uD558\uBA70, \uD68C\uC0AC\uAC00 \uBA74\uCC45\uB418\uC9C0 \uC54A\uC744 \uACBD\uC6B0 \uC774\uC6A9\uC790\uB294 \uADF8\uC5D0 \uB530\uB978 \uBAA8\uB4E0 \uC190\uD574\uB97C \uD68C\uC0AC\uC5D0 \uBC30\uC0C1\uD558\uC5EC\uC57C \uD569\uB2C8\uB2E4.","\uC81C19\uC870 (\uBA74\uCC45\uC0AC\uD56D)","(1) \uD68C\uC0AC\uB294 \uCC9C\uC7AC\uC9C0\uBCC0, \uC804\uC7C1 \uBC0F \uAE30\uD0C0 \uC774\uC5D0 \uC900\uD558\uB294 \uBD88\uAC00\uD56D\uB825\uC73C\uB85C \uC778\uD558\uC5EC \uC11C\uBE44\uC2A4\uB97C \uC81C\uACF5\uD560 \uC218 \uC5C6\uB294 \uACBD\uC6B0\uC5D0\uB294 \uC11C\uBE44\uC2A4 \uC81C\uACF5\uC5D0 \uB300\uD55C \uCC45\uC784\uC774 \uBA74\uC81C\uB429\uB2C8\uB2E4.","(2) \uD68C\uC0AC\uB294 \uAE30\uAC04\uD1B5\uC2E0 \uC0AC\uC5C5\uC790\uAC00 \uC804\uAE30\uD1B5\uC2E0 \uC11C\uBE44\uC2A4\uB97C \uC911\uC9C0\uD558\uAC70\uB098 \uC815\uC0C1\uC801\uC73C\uB85C \uC81C\uACF5\uD558\uC9C0 \uC544\uB2C8\uD558\uC5EC \uC190\uD574\uAC00 \uBC1C\uC0DD\uD55C \uACBD\uC6B0 \uCC45\uC784\uC774 \uBA74\uC81C\uB429\uB2C8\uB2E4.","(3) \uD68C\uC0AC\uB294 \uC11C\uBE44\uC2A4\uC6A9 \uC124\uBE44\uC758 \uBCF4\uC218, \uAD50\uCCB4, \uC815\uAE30\uC810\uAC80, \uACF5\uC0AC \uB4F1 \uBD80\uB4DD\uC774\uD55C \uC0AC\uC720\uB85C \uBC1C\uC0DD\uD55C \uC190\uD574\uC5D0 \uB300\uD55C \uCC45\uC784\uC774 \uBA74\uC81C\uB429\uB2C8\uB2E4.","(4) \uD68C\uC0AC\uB294 \uC774\uC6A9\uC790\uC758 \uADC0\uCC45\uC0AC\uC720\uB85C \uC778\uD55C \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC758 \uC7A5\uC560 \uB610\uB294 \uC190\uD574\uC5D0 \uB300\uD558\uC5EC \uCC45\uC784\uC744 \uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","(5) \uD68C\uC0AC\uB294 \uC774\uC6A9\uC790\uC758 \uCEF4\uD4E8\uD130 \uC624\uB958\uC5D0 \uC758\uD574 \uC190\uD574\uAC00 \uBC1C\uC0DD\uD55C \uACBD\uC6B0, \uB610\uB294 \uC774\uC6A9\uC790\uAC00 \uAC1C\uC778\uC815\uBCF4 \uBC0F \uC804\uC790\uC6B0\uD3B8 \uC8FC\uC18C\uB97C \uBD80\uC2E4\uD558\uAC8C \uAE30\uC7AC\uD558\uC5EC \uC190\uD574\uAC00 \uBC1C\uC0DD\uD55C \uACBD\uC6B0 \uCC45\uC784\uC744 \uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","(6) \uD68C\uC0AC\uB294 \uC774\uC6A9\uC790\uAC00 \uC11C\uBE44\uC2A4\uB97C \uC2E0\uCCAD\uD558\uBA74\uC11C \uAE30\uC7AC\uD55C \uAC01\uC885 \uC815\uBCF4, \uC790\uB8CC, \uC0AC\uC2E4\uC758 \uC2E0\uB8B0\uB3C4, \uC815\uD655\uC131 \uB4F1 \uB0B4\uC6A9\uC5D0 \uB300\uD558\uC5EC \uCC45\uC784\uC744 \uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","(7) \uD68C\uC0AC \uC0AC\uC774\uD2B8\uB294 \uC774\uC6A9\uC790 \uC0C1\uD638\uAC04 \uBC0F \uC774\uC6A9\uC790\uC640 \uC81C3\uC790 \uC0C1\uD638 \uAC04\uC5D0 \uC11C\uBE44\uC2A4\uB97C \uB9E4\uAC1C\uB85C \uBC1C\uC0DD\uD55C \uBD84\uC7C1\uC5D0 \uB300\uD574 \uAC1C\uC785\uD560 \uC758\uBB34\uAC00 \uC5C6\uC73C\uBA70, \uC774\uB85C \uC778\uD55C \uC190\uD574\uB97C \uBC30\uC0C1\uD560 \uCC45\uC784\uB3C4 \uC5C6\uC2B5\uB2C8\uB2E4.","(8) \uD68C\uC0AC \uC0AC\uC774\uD2B8\uB294 \uC774\uC6A9\uC790\uAC00 \uC11C\uBE44\uC2A4\uC758 \uC774\uC6A9\uACFC \uAD00\uB828\uD558\uC5EC \uAE30\uB300\uD558\uB294 \uC774\uC775\uC5D0 \uAD00\uD558\uC5EC \uCC45\uC784\uC744 \uBD80\uB2F4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","\uC81C20\uC870 (\uAD00\uD560\uBC95\uC6D0 \uBC0F \uC900\uAC70\uBC95)","(1) \uBCF8 \uC57D\uAD00\uC5D0 \uBA85\uC2DC\uB418\uC9C0 \uC54A\uC740 \uC0AC\uD56D\uC740 \uC804\uAE30\uD1B5\uC2E0\uC0AC\uC5C5\uBC95 \uB4F1 \uAD00\uACC4\uBC95\uB839\uACFC \uC0C1\uAD00\uC2B5\uC5D0 \uB530\uB985\uB2C8\uB2E4.","(2) \uC11C\uBE44\uC2A4 \uC774\uC6A9\uC73C\uB85C \uBC1C\uC0DD\uD55C \uBD84\uC7C1\uC5D0 \uB300\uD574 \uC18C\uC1A1\uC774 \uC81C\uAE30\uB418\uB294 \uACBD\uC6B0 \uD68C\uC0AC\uC758 \uBCF8\uC0AC \uC18C\uC7AC\uC9C0\uB97C \uAD00\uD560\uD558\uB294 \uBC95\uC6D0\uC744 \uAD00\uD560 \uBC95\uC6D0\uC73C\uB85C \uD569\uB2C8\uB2E4.","[\uBD80\uCE59]","\uC81C1\uC870 (\uC2DC\uD589\uC77C) \uC774 \uC57D\uAD00\uC740 2020\uB144 6\uC6D4 6\uC77C\uBD80\uD130 \uC2DC\uD589\uD569\uB2C8\uB2E4.","\uBCF8 \uC57D\uAD00\uC5D0 \uB300\uD55C \uC800\uC791\uAD8C\uC740 \uD68C\uC0AC\uC5D0 \uADC0\uC18D\uD558\uBA70 \uBB34\uB2E8 \uBCF5\uC81C, \uBC30\uD3EC, \uC804\uC1A1 \uB4F1\uC758 \uD589\uC704\uB294 \uBC95\uC5D0 \uC800\uCD09\uB429\uB2C8\uB2E4."],content_en:["Article 18 (Scope of Damages and Claims)","(1) The Company is not liable for losses users suffer in connection with free Services, except for losses caused by intentional criminal acts by the Company through its website.","(2) If a claim for damages, lawsuit or other objection brought against the Company by a user arises from the user\u2019s unlawful conduct, the user must indemnify the Company. If the Company remains liable, the user must compensate it for all resulting losses.","Article 19 (Limitations of Liability)","(1) The Company is relieved of its duty to provide the Services when natural disasters, war or comparable events beyond its control prevent it from doing so.","(2) The Company is not liable for losses resulting from a telecommunications carrier\u2019s suspension of service or failure to provide normal service.","(3) The Company is not liable for losses arising from unavoidable circumstances such as repairs, replacement, routine inspections or construction work involving service equipment.","(4) The Company is not responsible for service disruptions or losses attributable to the user.","(5) The Company is not liable for losses caused by errors on a user\u2019s computer or by incomplete or inaccurate personal information or email addresses supplied by the user.","(6) The Company is not responsible for the content, reliability or accuracy of information, materials or statements users provide when applying for the Services.","(7) The Company has no obligation to intervene in disputes arising through the Services between users or between users and third parties. It is not liable for losses resulting from those disputes.","(8) The Company is not responsible for benefits users expect to obtain from using the Services.","Article 20 (Jurisdiction and Governing Law)","(1) Matters not covered by these Terms are governed by applicable laws and regulations, including the Telecommunications Business Act, and by customary commercial practices.","(2) Lawsuits arising from disputes over the use of the Services fall under the jurisdiction of the court serving the location of the Company\u2019s head office.","[Supplementary Provisions]","Article 1 (Effective Date) These Terms took effect on June 6, 2020.","The Company owns the copyright in these Terms. Unauthorized reproduction, distribution, transmission or similar acts violate the law."]}]};var ja=K(eg()),Ll=ja.Fragment;function tg(e){return function(t,n,a){let i=typeof window<"u"&&window.zImg;return i&&typeof t=="string"&&n&&((n.src||n.srcSet)&&(n={...n},n.src&&(n.src=i(n.src)),n.srcSet&&(n.srcSet=i(n.srcSet))),n.style?.backgroundImage&&(n={...n,style:{...n.style,backgroundImage:window.zCSS(n.style.backgroundImage)}})),e(t,n,a)}}var l=tg(ja.jsx),c=tg(ja.jsxs);var Gl=!1;function Zc({en:e}){let t=(m,z)=>e?z:m,[n,a]=(0,Ua.useState)("ready"),i=(0,Ua.useRef)(!1),o=(0,Ua.useRef)(null),r=(0,Ua.useRef)(null),s=e?"title_en":"title",u=e?"content_en":"content",p=[t("\uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8","Zebrafish studies"),t("NeuroFIT AI","NeuroFIT AI"),t("AcuteFIT","AcuteFIT"),t("\uACF5\uB3D9\uC5F0\uAD6C","Research collaboration"),t("ZAIA \uC0DD\uCCB4 \uB370\uC774\uD130 \uC0DD\uC0B0","ZAIA data generation"),t("\uAE30\uD0C0","General inquiries")],g={ready:"",invalid:t("\uC131\uD568, \uC774\uBA54\uC77C \uC8FC\uC18C, \uC18C\uC18D, \uBB38\uC758 \uC81C\uBAA9\uACFC \uB0B4\uC6A9\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.","Please check your name, email address, organization, subject and message."),busy:t("\uBB38\uC758\uB97C \uC811\uC218\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.","Sending your inquiry\u2026"),preview:t("\uC785\uB825 \uB0B4\uC6A9\uC744 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. \uBBF8\uB9AC\uBCF4\uAE30\uC5D0\uC11C\uB294 \uBB38\uC758\uAC00 \uC800\uC7A5\uB418\uAC70\uB098 \uBA54\uC77C\uC774 \uBC1C\uC1A1\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","Your form is complete. This preview does not save any data or send email."),sent:t("\uBB38\uC758\uAC00 \uC811\uC218\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2F4\uB2F9\uC790\uAC00 \uC785\uB825\uD558\uC2E0 \uC774\uBA54\uC77C\uB85C \uB2F5\uBCC0\uB4DC\uB9AC\uACA0\uC2B5\uB2C8\uB2E4.","Your inquiry has been received. We will reply by email."),saved:t("\uBB38\uC758\uAC00 \uC811\uC218\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC81C\uCD9C\uD558\uC9C0 \uC54A\uC73C\uC154\uB3C4 \uB429\uB2C8\uB2E4.","We have received your inquiry. Please do not resubmit it."),limit:t("\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694. \uC785\uB825\uD55C \uB0B4\uC6A9\uC740 \uADF8\uB300\uB85C \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4.","Please wait and try again. Your entries are still here."),disabled:t("\uD604\uC7AC \uC628\uB77C\uC778 \uBB38\uC758\uB97C \uC811\uC218\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. info@zefit.co.kr\uB85C \uC9C1\uC811 \uBB38\uC758\uD574 \uC8FC\uC138\uC694.","Online inquiries are temporarily unavailable. Please email info@zefit.co.kr."),error:t("\uC811\uC218 \uC5EC\uBD80\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC785\uB825\uD55C \uB0B4\uC6A9\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uAC70\uB098 info@zefit.co.kr\uB85C \uBB38\uC758\uD574 \uC8FC\uC138\uC694.","We could not confirm receipt. Your entries are still here. Please try again or email info@zefit.co.kr.")},b=n==="sent"||n==="saved";async function h(m){if(m.preventDefault(),i.current||b)return;let z=m.currentTarget;if(!z.reportValidity())return;let w=new FormData(z),A=Ue=>String(w.get(Ue)??"").trim(),d=A("name"),f=A("email"),_=A("company"),v=A("subject"),S=A("content"),D=w.has("privacy"),x=w.has("terms"),N="["+A("topic")+"] "+v;if(!d||!_||!v||!S||!D||!x||!/^\S+@[^\s@]+\.[^\s@]+$/.test(f)||N.length>160){a("invalid");return}if(Gl){a("preview");return}i.current=!0,a("busy");let E=new AbortController,R=window.setTimeout(()=>E.abort(),29e3);try{let Ue={name:d,email:f,company:_,title:N,content:S,privacy:D,terms:x,website:A("website"),lang:e?"en":"ko"},co=JSON.stringify(Ue);(!o.current||o.current.signature!==co)&&(o.current={id:crypto.randomUUID(),signature:co});let bn=await fetch("/api/inquiry",{method:"POST",mode:"same-origin",redirect:"error",credentials:"omit",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({...Ue,requestId:o.current.id}),signal:E.signal});if(!bn.ok){a(bn.status===429?"limit":bn.status===400?"invalid":bn.status===503?"disabled":"error");return}if((await bn.json())?.ok!==!0||![200,202].includes(bn.status)){a("error");return}z.reset(),o.current=null,a(bn.status===202?"saved":"sent"),requestAnimationFrame(()=>r.current?.focus())}catch{a("error")}finally{window.clearTimeout(R),i.current=!1}}return c("form",{className:"zf-inquiry","data-mode":Gl?"preview":"send",method:"post",onSubmit:h,onChange:()=>{!i.current&&!b&&a("ready")},"aria-busy":n==="busy",children:[Gl&&l("p",{className:"zi-preview-note",children:t("\uBBF8\uB9AC\uBCF4\uAE30\uC5D0\uC11C\uB294 \uC785\uB825 \uD56D\uBAA9\uB9CC \uD655\uC778\uD558\uBA70 \uBB38\uC758 \uB0B4\uC6A9\uC740 \uC800\uC7A5\uD558\uAC70\uB098 \uBC1C\uC1A1\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","This preview checks the form only. It does not store or send inquiries.")}),!b&&c("fieldset",{disabled:n==="busy",className:"zi-fields",children:[l("legend",{children:t("\uBB38\uC758 \uC815\uBCF4","Inquiry details")}),c("div",{className:"zi-row",children:[c("label",{children:[t("\uC131\uD568","Full name"),l("input",{required:!0,name:"name",autoComplete:"name",maxLength:50})]}),c("label",{children:[t("\uB2F5\uBCC0\uBC1B\uC744 \uC774\uBA54\uC77C","Reply email"),l("input",{required:!0,type:"email",name:"email",autoComplete:"email",maxLength:254})]})]}),c("div",{className:"zi-row",children:[c("label",{children:[t("\uD68C\uC0AC \uB610\uB294 \uC18C\uC18D \uAE30\uAD00","Company or institution"),l("input",{required:!0,name:"company",autoComplete:"organization",maxLength:80})]}),c("label",{children:[t("\uBB38\uC758 \uBD84\uC57C","Topic"),c("select",{name:"topic",required:!0,defaultValue:"",children:[l("option",{disabled:!0,value:"",children:t("\uC120\uD0DD\uD574 \uC8FC\uC138\uC694","Select a topic")}),p.map(m=>l("option",{value:m,children:m},m))]})]})]}),c("label",{children:[t("\uBB38\uC758 \uC81C\uBAA9","Subject"),l("input",{required:!0,name:"subject",maxLength:120})]}),c("label",{children:[t("\uBB38\uC758 \uB0B4\uC6A9","Message"),l("textarea",{required:!0,name:"content",rows:6,maxLength:4e3,placeholder:t("\uC5F0\uAD6C \uBAA9\uC801, \uAD81\uAE08\uD55C \uC810, \uD76C\uB9DD \uC77C\uC815 \uB4F1\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694.","Tell us about your research question, objectives or timeline.")})]}),l("div",{className:"zi-hp","aria-hidden":"true",children:l("input",{type:"text",autoComplete:"off",tabIndex:-1,name:"website","aria-label":"Leave empty"})}),l("div",{className:"zi-agreements",children:["privacy","terms"].map(m=>{let z=m==="privacy";return c("div",{className:"zi-consent",children:[c("label",{children:[l("input",{type:"checkbox",name:m,required:!0}),l("span",{children:z?t("\uAC1C\uC778\uC815\uBCF4 \uC218\uC9D1 \uBC0F \uC774\uC6A9\uC5D0 \uB3D9\uC758\uD569\uB2C8\uB2E4. (\uD544\uC218)","I consent to the collection and use of my personal data. (Required)"):t("\uD648\uD398\uC774\uC9C0 \uC774\uC6A9\uC57D\uAD00\uC5D0 \uB3D9\uC758\uD569\uB2C8\uB2E4. (\uD544\uC218)","I agree to the website terms of use. (Required)")})]}),c("details",{children:[l("summary",{children:z?t("\uAC1C\uC778\uC815\uBCF4 \uCC98\uB9AC\uBC29\uCE68","Privacy policy"):t("\uC774\uC6A9\uC57D\uAD00","Terms of use")}),l("div",{className:"zi-policy",tabIndex:0,children:(z?[Oa.privacy.normal,Oa.privacy.manager]:Oa.use).map((w,A)=>c("section",{children:[l("strong",{children:w[s]}),w[u].flat().map((d,f)=>l("p",{children:d},f))]},A))})]})]},m)})}),c("button",{className:"zi-send",type:"submit",children:[n==="busy"?t("\uC811\uC218 \uC911\u2026","Sending\u2026"):Gl?t("\uBB38\uC758 \uB0B4\uC6A9 \uD655\uC778","Check inquiry"):t("\uBB38\uC758 \uBCF4\uB0B4\uAE30","Send inquiry")," ",l("span",{"aria-hidden":"true",children:"\u2192"})]})]}),l("p",{ref:r,className:"zi-result","data-state":n,role:"status","aria-live":"polite",tabIndex:-1,children:g[n]}),b&&l("button",{className:"zi-next",type:"button",onClick:()=>a("ready"),children:t("\uC0C8 \uBB38\uC758 \uC791\uC131","New inquiry")})]})}function H(){return window.zview.path}function Vl(){return{service:H().split("/").pop()}}var Yi=K(F());var Gi=[{id:"\uD68C\uC0AC\uAC1C\uC694",id_en:"Overview",href:"/content/company",href_en:"/en/content/company",list:void 0},{id:"\uC5F0\uD601",id_en:"History",href:"/content/history",href_en:"/en/content/history",list:void 0},{id:"\uC778\uC99D \uBC0F \uD30C\uD2B8\uB108 \uD604\uD669",id_en:"Certifications & Partners",href:"/status",href_en:"/en/status",list:void 0},{id:"\uC624\uC2DC\uB294 \uAE38",id_en:"Location",href:"/content/contact",href_en:"/en/content/contact",list:void 0}],Ut=[{id:"\uBAA8\uB378",id_en:"Model",href:"/content/zebrafish",href_en:"/en/content/zebrafish",criteria:"/content/zebrafish",list:void 0},{id:"CRO \uC11C\uBE44\uC2A4",id_en:"CRO Service",href:"/content/service/Overview",href_en:"/en/content/service/Overview",criteria:"/content/service",list:[{id:"Overview",en:"Overview",href:"/content/service/Overview",href_en:"/en/content/service/Overview"},{id:"CNS_FIT",en:"CNS_FIT",href:"/content/service/CNS_FIT",href_en:"/en/content/service/CNS_FIT"},{id:"Meta_FIT",en:"Meta_FIT",href:"/content/service/Meta_FIT",href_en:"/en/content/service/Meta_FIT"},{id:"Onco_FIT",en:"Onco_FIT",href:"/content/service/Onco_FIT",href_en:"/en/content/service/Onco_FIT"},{id:"Gene_FIT",en:"Gene_FIT",href:"/content/service/Gene_FIT",href_en:"/en/content/service/Gene_FIT"},{id:"Tox_FIT",en:"Tox_FIT",href:"/content/service/Tox_FIT",href_en:"/en/content/service/Tox_FIT"}]},{id:"AI \uC608\uCE21",id_en:"AI Prediction",href:"/#platforms",href_en:"/en#platforms",criteria:"/content/ai_platform",list:[{id:"NeuroFIT AI",en:"NeuroFIT AI",href:"/content/ai_platform/NeuroFIT",href_en:"/en/content/ai_platform/NeuroFIT"},{id:"AcuteFIT",en:"AcuteFIT",href:"/content/ai_platform/AcuteFIT",href_en:"/en/content/ai_platform/AcuteFIT"}]},{id:"\uBC14\uC774\uC624\uD30C\uC6B4\uB354\uB9AC",id_en:"Biofoundry",href:"/content/biofoundry",href_en:"/en/content/biofoundry",criteria:"/content/biofoundry",list:void 0}],Il=[{id:"\uACF5\uC9C0\uC0AC\uD56D",id_en:"Notice",criteria:"/notice",href:"/notice",href_en:"/en/notice",list:void 0},{id:"\uBCF4\uB3C4\uC790\uB8CC",id_en:"News",criteria:"/news",href:"/news",href_en:"/en/news",list:void 0},{id:"\uBB38\uC758\uD558\uAE30",id_en:"Contact",criteria:"/requests",href:"/requests",href_en:"/en/requests",list:void 0}];function fn(e){let t=(s,u)=>e?u:s,n=s=>e&&s.startsWith("/")?"/en"+s:s,a=(s,u,p)=>({label:t(s,u),url:n(p)}),i=s=>(e?"/en#":"/#")+s,o=Ut.find(s=>s.criteria==="/content/service"),r=s=>({label:t(s.id,s.id_en),url:t(s.href,s.href_en)});return[{id:"ai",label:t("AI \uC608\uCE21","AI Prediction"),url:i("platforms"),children:[a("NeuroFIT AI","NeuroFIT AI","/content/ai_platform/NeuroFIT"),a("AcuteFIT","AcuteFIT","/content/ai_platform/AcuteFIT")]},{id:"cro",...a("CRO \uC11C\uBE44\uC2A4","CRO Services","/content/service/Overview"),children:(o?.list??[]).map(s=>({label:s.id==="Overview"?t("\uAC1C\uBC1C \uB2E8\uACC4\uBCC4 \uC11C\uBE44\uC2A4","By stage"):t(s.id,s.en),url:t(s.href,s.href_en)}))},{id:"tech",...a("\uD575\uC2EC \uAE30\uC220","Technology","/content/zebrafish"),children:[a("\uC81C\uBE0C\uB77C\uD53C\uC26C","Zebrafish","/content/zebrafish"),a("\uBC14\uC774\uC624\uD30C\uC6B4\uB354\uB9AC","Biofoundry","/content/biofoundry")]},{id:"research",label:t("\uC5F0\uAD6C \uC131\uACFC","Research"),url:i("research"),children:[{label:t("\uB17C\uBB38 \uBC0F \uD2B9\uD5C8","Papers & patents"),url:i("research")},a("\uC778\uC99D \uBC0F \uD30C\uD2B8\uB108","Partners","/status")]},{id:"about",...a("\uD68C\uC0AC\uC18C\uAC1C","About us","/content/company"),children:[...Gi.slice(0,1).map(r),a("\uBBF8\uC158","Mission","/content/company#mission"),...Gi.slice(1).map(r),...Il.filter(s=>s.href!=="/requests").map(r)]},{id:"contact",...a("\uC2DC\uD5D8 \uBB38\uC758","Contact","/requests"),children:[a("\uBB38\uC758\uD558\uAE30","Contact us","/requests"),a("\uC624\uC2DC\uB294 \uAE38","Location","/content/contact")]}]}function Vi({path:e,position:t,navOpen:n,setNavOpen:a}){return n?l("div",{className:"nav_modal_container zefit-menu",style:{backgroundColor:(e==="/"||e==="/en")&&!t?"#fffffffa":"white"},children:c("div",{className:"nav_modal_in_container",children:[l("div",{className:"empty_left_box"}),l("div",{className:"nav_button_wrapper",children:fn(!!e?.startsWith("/en")).map(o=>l("ul",{className:"length_lane_wrapper","aria-label":o.label,onMouseEnter:()=>a(o.id),children:o.children.map(r=>l("li",{className:"nav_modal_button_box",children:l("a",{className:"nav_modal_button",href:r.url,onFocus:()=>a(o.id),onClick:()=>a(null),children:r.label})},r.url))},o.id))}),l("div",{className:"empty_right_box"})]})}):null}var ng=K(F());function at(e){let t=matchMedia("(max-width: "+e.maxWidth+"px)");return(0,ng.useSyncExternalStore)(n=>(t.addEventListener("change",n),()=>t.removeEventListener("change",n)),()=>t.matches,()=>t.matches)}var Qc=K(F());function Ii(){let e=H(),t=e?.includes("/en"),[n,a]=(0,Qc.useState)({menu:!1,trans:!1}),[i,o]=(0,Qc.useState)(null),{menu:r,trans:s}=n,u=()=>{a({menu:!1,trans:!1}),o(null)},p=b=>{if(b===i)return o(null);o(b)},g=(b,h)=>{if(b.stopPropagation(),h==="en"){if(t)return a({...n,trans:!1});window.zview.go(`/en${e}`)}else{if(!t)return a({...n,trans:!1});let m=e?.split("/en").join("")===""?"/":e?.split("/en").join("");window.zview.go(m)}};return c("header",{className:"mobile_header_container",children:[s&&l("div",{onClick:()=>a({...n,trans:!1}),className:"trans_modal_background_container",children:c("div",{className:"trans_modal_container",children:[c("button",{type:"button",onClick:b=>g(b,"en"),className:"trans_modal_button",children:[l("img",{className:"button_flag_icon",src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/us.svg",alt:""}),"ENG"]}),c("button",{type:"button",onClick:b=>g(b,"ko"),className:"trans_modal_button",children:[l("img",{className:"button_flag_icon",src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/kr.svg",alt:""}),"KOR"]})]})}),c("nav",{className:"mobile_header_wrapper",children:[l("button",{onClick:()=>a({...n,menu:!r,trans:!1}),type:"button","aria-expanded":r,"aria-label":t?"Menu":"\uBA54\uB274",className:"mobile_header_icon_box",children:l("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:l("path",{d:r?"M5 5 L19 19 M5 19 L19 5":"M2 5 H22 M2 12 H22 M2 19 H22"})})}),l("a",{href:t?"/en":"/",className:"mobile_header_logo_box",children:l("img",{className:"mobile_header_logo",src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_logo-dark.png",alt:"ZEFIT"})}),l("button",{type:"button",className:"zf-language-trigger","aria-label":t?"Language":"\uC5B8\uC5B4 \uBCC0\uACBD",onClick:()=>a({...n,menu:!1,trans:!s}),children:l("img",{alt:t?"ENG":"KOR",className:"mobile_button_box",src:t?"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/us.svg":"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/kr.svg"})})]}),r&&l("ul",{className:"menu_modal_wrapper",id:"mobile-site-menu",children:fn(!!t).map(b=>c("li",{className:"zefit-mobile-group",children:[c("div",{className:"menu_modal_lane_wrapper",children:[l("a",{href:b.url,onClick:u,children:b.label}),l("button",{type:"button","aria-label":b.label,"aria-expanded":b.id===i,onClick:()=>p(b.id),children:b.id===i?"\u2212":"+"})]}),b.id===i&&l("ul",{className:"menu_modal_detail_wrapper",children:b.children.map(h=>l("li",{children:l("a",{href:h.url,className:"menu_modal_detail_lane_wrapper",onClick:u,children:h.label})},h.url))})]},b.id))})]})}function Y(){let e=H(),t=at({maxWidth:1170}),n=e?.startsWith("/en"),[a,i]=(0,Yi.useState)(null),[o,r]=(0,Yi.useState)(0),s=u=>{let p=window.scrollY;r(p)};return(0,Yi.useEffect)(()=>(r(window.scrollY),document.addEventListener("scroll",s),()=>{document.removeEventListener("scroll",s)}),[]),t?l(Ii,{}):c("header",{style:{height:o>0?"60px":"",color:o>0?"#333333":"",backgroundColor:o>0?"white":"",boxShadow:o>0?"0 0 10px rgba(0, 0, 0, 0.1)":""},onMouseLeave:()=>i(null),onKeyDown:u=>{u.key==="Escape"&&i(null)},onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||i(null)},className:"page_header_container",children:[c("nav",{className:"main_header_navlist",children:[l("div",{className:"logo_box",children:l("a",{href:n?"/en":"/",children:l("img",{style:{width:o>0?"75px":"126px"},className:"logo",title:"zefit logo",src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_logo.png",alt:"ZEFIT"})})}),l("ul",{className:"nav_button_wrapper",children:fn(!!n).map(u=>l("li",{className:"nav_button_box",children:l("a",{href:u.url,className:"page_header_nav_button",onMouseEnter:()=>i(u.id),onFocus:()=>i(u.id),onClick:()=>i(null),style:{borderBottom:a===u.id?"4px solid #0190D6":"4px solid transparent"},children:u.label})},u.id))}),c("ul",{className:"translate_button_wrapper",children:[l("li",{className:"translate_button_box",children:l("a",{style:{fontWeight:e?.includes("/en")?"800":"400",color:e?.includes("/en")?"#0190D6":"#333333",borderBottom:e?.includes("/en")?"3px solid":"3px solid #ffffff00"},href:`${e?.includes("/en")?e:`/en${e}`}`,className:"translate_button",children:"ENG"})}),l("li",{className:"translate_button_box",children:l("a",{style:{fontWeight:e?.includes("/en")?"400":"800",color:e?.includes("/en")?"#333333":"#0190D6",borderBottom:e?.includes("/en")?"3px solid #ffffff00":"3px solid"},href:`${e==="/en"?"/":e?.split("/en").join("")}`,className:"translate_button",children:"KOR"})})]})]}),l(Vi,{path:e,position:o,navOpen:a,setNavOpen:i})]})}function te({pageTitle:e}){let t=H();return l("section",{className:"page_top_banner_container",children:c("div",{className:"page_top_banner_text_box",children:[l("h1",{className:"page_top_banner_title",children:e}),l("p",{className:"page_top_banner_sub_title",children:t?.includes("/en")?"Towards a world without animal testing":"\uB3D9\uBB3C\uC2E4\uD5D8 \uC5C6\uB294 \uC138\uC0C1\uC744 \uD5A5\uD574"})]})})}function ne({tap:e}){let t=H(),n=t?.includes("/en"),a=()=>{if(e==="company")return Gi?.map((i,o)=>l("li",{children:l("a",{href:n?t!==i.href_en?i.href_en:null:t!==i.href?i.href:null,style:{cursor:n?t===i.href_en?"default":"pointer":t===i.href?"default":"pointer"},className:n?t===i.href_en?"page_tap_click_button":"page_tap_button":t===i.href?"page_tap_click_button":"page_tap_button",children:n?i.id_en:i.id})},o));if(e==="community")return Il?.map((i,o)=>l("li",{children:l("a",{href:t?.includes(i.criteria)?null:n?i.href_en:i.href,style:{cursor:t?.includes(i.criteria)?"default":"pointer"},className:t?.includes(i.criteria)?"page_tap_click_button":"page_tap_button",children:n?i.id_en:i.id})},o));if(e==="business")return Ut?.map((i,o)=>l("li",{children:l("a",{href:t?.includes(i.criteria)?null:n?i.href_en:i.href,style:{cursor:t?.includes(i.criteria)?"default":"pointer"},className:t?.includes(i.criteria)?"page_tap_click_button":"page_tap_button",children:n?i.id_en:i.id})},o));if(e==="requests")return l("li",{children:l("a",{style:{cursor:t?.includes("requests")?"default":"pointer"},className:t?.includes("requests")?"page_tap_click_button":"page_tap_button",children:n?"Contact":"\uBB38\uC758\uD558\uAE30"})})};return l("section",{style:{borderBottom:t?.includes("requests")?"none":"1px solid #d9d9d9"},className:"page_tap_container",children:c("nav",{className:"page_tap_out_wrapper",children:[l("a",{href:n?"/en":"/",className:"home_button_tap",children:l("img",{src:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAlUAAAGqCAYAAAAiKrHjAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAABKtSURBVHgB7d3dcRtZkgXg7I0xYEwoE2QCxgPIArI9GFqwJpAekB4MPZAJTQ9UHqw8wN6LuqPWHymQTKDqVn1fREW/dOhBIoETyIPMCIAFOxwOH8rzqf43AAB4vRKk/n343r8DAIDTlQB1e/i1/w0AAF5WQtM/27jvJX+VZwgAAH7W+lOfD6f5LFgBAPygBKSr8vzf4XXq/69nBQBQ1Z7U4X30rACA7Tqc1p861X/qnxcAAFtSAtBwOL0/darPBz0rAGArSvDZH17fnzpV/XP3AQCwZof396dOpWcFAKzPYepP3R8u6/6gZwUArMVh6k/9dZjH54OeFQDQuxJodofz9adO9bk8uwAA6NHh54PIc9OzAgD6cZj6U7eHZboNgDP4IwASHab+0n/K8yGW66k8H//4448xAJIIVUCaEqhqkKqBaojlG2MKVk8BkOB/AiDBYTps/Ff0EaiqoTx/HRxkBgCW4rDc/tSpFNiBdzP+A97sMC3WrOO+XfRPzwp4F6EKeJNDX/2pU43l+ZdgBbyFThXwaiVQXZX/fIp1BapqCD0rAOASDpc7iDw3PSvgVYz/gJMc1tWfOtVjef4s48AvAfAbQhXwW4dpoecax32nGEPPCjiBThXwohKo9tHX/qlsQ0w9q30AvECoAp7VekV15PfP2Lbj6FPPCniJ8R/wk9afqoeHr4MfPZTnRs8K+JFQBXzn0MdB5LmNoWcF/MD4D/iqBKpdTP0pgeplQ3k+tb8vgCOhCjg6TAsv6zf8tt6fOtUQU7DSswKOjP9g41p/qgYDW8Tf7q6MAm8C2DShCjZMfyqVg8ywcUIVbNRhnQeR5zbGFKyeAtgcnSrYoNaf2vJCz3MZwkFm2CyhCjamvOHX/VO3wTndKrDD9hj/wUZs9CDy3PSsYEOEKtgA/alZjWFRKGyC8R+sXAlUVzHtnxqCOQyhZwWbIFTBirVez0NY6Dm34y1FPStYN+M/WCH9qUV7LM+fDjLD+ghVsDJtoadx37KNoWcFq2P8BytSAtU+7J/qwRBTz2ofwGoIVbASra9TR376U304jmj1rGA9jP+gc60/VZd5Xge9eijPjZ4V9E2ogo45iLwqY+hZQdeM/6BTJVDtYupPCVTrMJTnU/t3BTokVEGH2iLJ+g0//al1GWIKVnpW0CHjP+hI60/VN1zbudfvrowCbwLohlAFndCf2iQHmaEjQhV0wEHkTRtjClZPASyaThUsXOtPWei5XUM4yAxdEKpgwcobad0/dRvgIDMsnvEfLJCDyLxAzwoWSqiChdGf4gRjWBQKi2P8BwtSAtVVTPunhoDnDaFnBYsjVMFCtL7MQ1joyWmONx/1rGA5jP9gZvpTJHgsz58OMsO8hCqYUVvoadxHhjH0rGBWxn8wkxKo9mH/FHmGmHpW+wBmIVTBDFoPpo789KfIdBwl61nBPIz/4IJaf6ou87wOOK+H8tzoWcHlCFVwIQ4iM4Mx9KzgYoz/4AJKoNrF1J8SqLikoTyf2s8fcGZCFZxZW9BYv+GnP8UchpiClZ4VnJnxH5xJ60/VNzJbr1mKuzIKvAngLIQqOAP9KRbMQWY4E6EKkjmITAfGmILVUwBpdKogUetPWejJ0g3hIDOkE6ogSXmDqvunbgP64SAzJDL+g3dq/an7cBCZfulZQQKhCt5Bf4oVGcOiUHgX4z94oxKormLaPzUE9G8IPSt4F6EK3qD1UB7CQk/W5XibUs8K3sb4D16hLfSs475dwLo9xnSQeQzgJEIVnKgV0o372JIx9KzgZMZ/cIISqPZh/xTbM8TUs9oH8FtCFfxG65fUkZ/+FFt0HHnrWcHvGf/BM1p/qi7zvA6geoipZ/UlgJ8IVfAL+lPwrDH0rOCXjP/gByVQ7UJ/Cp4zlOdT+z0BviFUwTfa4sP6CZX+FDxviClY6VnBN4z/IL72p+obhG3S8Dp3ZRR4E4BQBa0/Vb/d9yGAtxhDzwqM/9i2dhC5jvsEKni7IaZxoN8jNk2oYrNaf0ohHXIM4SAzGydUsUnlhb/un7oNIJuDzGyWThWb0vpT9+EgMpzbU3k+6lmxJUIVm9H6HrWQPgRwCWMosLMhxn9sQglUV2FDOlzaEHpWbIhQxeq1fsdDWOgJczje0NSzYguM/1itttCzjvt2ASzBY0wHmceAFRKqWCUHkWGxxtCzYqWM/1idEqj2Yf8ULNUQU89qH7AyQhWr0nobdeSnPwXLdRzN61mxNsZ/rELrT9VlntcB9OQhpp7Vl4DOCVV0T38KujeGnhUrYPxH10qg2oX+FPRuiOkg8y6gY0IV3WoLBesnVPpT0L8hpmClZ0W3jP/oTutP1RdeW5phne7KKPAmoDNCFV1p/an67b4PAazZGHpWdMb4j260g8h13CdQwfoNMY0D/b7TDaGKLrT+lEI6bMsQDjLTEaGKxSsvqHX/1G0AW+UgM13QqWKxWn/qPhxEBiZP5fmoZ8VSCVUsUutR1EL6EAB/G0OBnYUy/mNxSqC6ChvSgV8bQs+KhRKqWJTWm3gICz2B5x1vfepZsTTGfyxCW+hZx327ADjdY0wHmceAmQlVzM5BZOCdxtCzYgGM/5hVCVT7sH8KeJ8hpp7VPmBGQhWzaX2IOvLTnwLe61gh0LNiTsZ/XFzrT9VlntcBkO8hpp7Vl4ALEqq4KP0p4ELG0LPiwoz/uJgSqHahPwVcxhDTQeZdwIUIVVxEW9RXP6HSnwIuZYgpWOlZcRHGf5xV60/VFzTbj4E53ZVR4E3AGQlVnE3rT9Vv930IgPmNoWfFGRn/cRbtIHId9wlUwFIMMY0DvS5xFkIV6Vp/SiEdWKIhHGTmTIQqUpUXqrp/6jYAls1BZtLpVJGi9afuw0FkoC9P5fmoZ0UGoYp3a/2EWkgfAqA/Yyiwk8D4j3cpgeoqbEgH+jaEnhUJhCrerPURHsJCT6B/x5ukela8h/Efr9YWetZx3y4A1ucxpoPMY8ArCFW8ioPIwEaMoWfFKxn/cbISqPZh/xSwDUNMPat9wImEKk7SegZ15Kc/BWzFseqgZ8WpjP94UetP1WWe1wGwXQ8x9ay+BDxDqOJZ+lMA3xlDz4oXGP/xSyVQ7UJ/CuBbQ0wHmXcBvyBU8ZO2AK9+QqU/BfC9IaZgpWfFT4z/+Kr1p+oLha3CAL93V0aBNwGNUMVR60/Vb/d9CABONYaeFY3xH/89iFzHfQIVwOsMMY0DvX4iVG1d608ppAO83RAOMhNC1aaVF4C6f+o2AMjgIPPG6VRtUOtP3YeDyADn8FSej3pW2yNUbUyb+9dC+hAAnMsYCuybY/y3ISVQXYUN6QCXMISe1eYIVRvR5vwPYaEnwKUcb6fqWW2H8d/KtYWeddy3CwDm8hjTQeYxWC2hasUcRAZYlDH0rFbN+G+lSqDah/1TAEsyxNSz2gerJFStUJvf15Gf/hTAshwrGXpW62T8tyKtP1WXeV4HAEv3EFPP6kuwCkLVSuhPAXRpDD2r1TD+W4ESqHahPwXQoyGmg8y7oHtCVefaYrn6CZX+FECfhpiClZ5V54z/OtX6U/UX0LZegPW4K6PAm6BLQlWHWn+qfrvvQwCwNmPoWXXJ+K8z7SByHfcJVADrNMQ0DvQ63xmhqiOtP6WQDrB+QzjI3B2hqhPlF6vun7oNALbEQeaO6FQtXOtP3YeDyABb9lSej3pWyyZULVibp9dC+hAAbN0YCuyLZvy3UCVQXYUN6QD8bQg9q0UTqhaozc8fwkJPAL53vPGqZ7VMxn8L0hZ61nHfLgDgZY8xHWQeg0UQqhbCQWQA3mAMPavFMP5bgBKo9mH/FACvN8TUs9oHsxOqZtbm4nXkpz8FwFscqyN6VvMz/ptJ60/VZZ7XAQA5HmLqWX0JLk6omoH+FABnNIae1SyM/y6sBKpd6E8BcD5DTAeZd8FFCVUX1Ba21U+o9KcAOKchpmClZ3VBxn8X0PpT9QfbFlwALu2ujAJvgrMTqs6s9afqt/s+BADMYww9q7Mz/jujdhC5jvsEKgDmNMQ0DvR+dEZC1Zm0/pRCOgBLMYSDzGclVJ1B+YGt+6duAwCWx0HmM9GpStT6U/fhIDIAy/dUno96VnmEqiRtTl0L6UMAQB/GUGBPY/yXoASqq7AhHYD+DKFnlUaoeqc2l34ICz0B6NPxFq2e1fsZ/71RW+hZx327AIB1eIzpIPMYvJpQ9QYOIgOwYmPoWb2J8d8rlUC1D/unAFivIaae1T54FaHqFdq8uY789KcAWLNjxUXP6nWM/07Q+lN1med1AMC2PMTUs/oSvEio+g39KQDQszqF8d8LSqDahf4UAAwxHWTeBc8Sqp7RFqHVT6j0pwDg72ClZ/UM478ftP5U/YGxXRYAfu2ujAJvgu8IVd9o/an67b4PAQC8ZAw9q+8Y/zXtIHId9wlUAPB7Q0zjQO+bjVAVX/tTCukA8DpDOMj81eZDVflBqPunbgMAeCsHmWPDnarWn7oPB5EBIMtTeT5utWe1yVDV5r+1kD4EAJBpjI0W2Dc3/iuB6ipsSAeAcxlioz2rTYWqNu99CAs9AeCcjjdzt9az2sT4ry30rOO+XQAAl/QY00HmMVZu9aHKQWQAmN0YG+hZrXr8VwLVPuyfAoC5DTH1rPaxYqsNVW2OW0d++lMAML9jFWfNPavVjf9af6ou87wOAGCJHmLqWX2JFVlVqNKfAoBujLGyntVqxn8lUO1CfwoAejHEdJB5FyuxilDVFozVT6j0pwCgH0NMwWoVPauux3+tP1X/IVzHBoC+3ZVR4E10rNtQ1fpT9dt9HwIAWIMxOu5ZdTn+aweR67hPoAKA9RhiGgd2+f7eXahq/SmFdABYpyE6Pcjc1fiv/AXX/VP6UwCwDV31rLoIVa0/dR8OIgPA1jyV52MPPavFh6o2V62F9CEAgC0ao4MC+z+iD38G2T4FAJn+FZzT4ndRru72H6cpnwAeAoA05VMU76kbt5ozNQAAcxKqAAASCFUAAAmEKgCABEIVAEACoQoAIIFQBQCQQKgCAEggVAEAJBCqAAASCFUAAAmEKgCABEIVAEACoQoAIIFQBQCQQKgCAEggVAEAJBCqAAASCFUAAAmEKgCABEIVAEACoQoAIIFQBQCQQKgCAEggVAEAJBCqAAASCFUAAAmEKgCABEIVAEACoQoAIIFQBQCQQKgCAEggVAEAJBCqAAASCFUAAAmEKgCABEIVAEACoQoAIIFQBQCQQKgCAEggVAEAJBCqAAASCFUAAAmEKgCABEIVAEACoQoAIIFQBQCQQKgCAEggVAEAJBCqAAASCFUAAAmEKgCABEIVAEACoQoAIIFQBQCQQKgCAEggVAEAJBCqAAASCFUAAAmEKgCABEIVAEACoQoAIIFQBQCQQKgCAEggVAEAJBCqAAASCFUAAAmEKgCABEIVAEACoQoAIIFQBQCQQKgCAEggVAEAJBCqAAASCFUAAAmEKgCABEIVAEACoQoAIIFQBQCQQKgCAEggVAEAJBCqAAASCFUAAAn+EcDq/FEEi3MoAlgtn1QBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJhCoAgARCFQBAAqEKACCBUAUAkECoAgBIIFQBACQQqgAAEghVAAAJ/h8aHkoSAK2JCAAAAABJRU5ErkJggg==",alt:n?"Home":"\uD648",className:"home_icon"})}),l("ul",{className:"page_tap_in_wrapper",children:a()})]})})}function zefitRouteOwnsTitle(a){return ["home","service","ai"].includes(Wl[bg(a)]?.[2])}function zefitPageTitle(a){let i=a==="/en"||a.startsWith("/en/"),o=Wl[bg(a)];return o[2]==="ai"?(a.endsWith("/NeuroFIT")?"NeuroFIT AI":"AcuteFIT")+" | ZEFIT":i?"ZEFIT | AI Based Preclinical CRO":"ZEFIT | AI \uAE30\uBC18 \uBE44\uC784\uC0C1 CRO"}function pe({title:e,ko:t=!0,description:n="",keywords:a=[]}){return c(Ll,{children:[zefitRouteOwnsTitle(window.zview.path)?null:l("title",{children:e?.length>0?`${e} | ${t?"\uC81C\uD54F":"ZEFIT"}`:`${t?"\uC81C\uD54F":"ZEFIT"}`}),l("meta",{name:"description",content:n}),l("meta",{name:"keywords",content:a?.join(", ")}),l("meta",{property:"og:title",content:e}),l("meta",{property:"og:description",content:n})]})}var w_=[["2026",[["10","\uBBF8\uAD6D FDA, ISTAND \uD504\uB85C\uADF8\uB7A8\uC5D0\uC11C \uC81C\uD54F\uC758 \uBC1C\uB2EC\uB3C5\uC131 \uD3C9\uAC00 \uD50C\uB7AB\uD3FC zDART \uC758\uD5A5\uC11C \uC218\uC6A9","The US FDA accepted Zefit\u2019s letter of intent for zDART, a developmental toxicity assessment platform, under its ISTAND program."]]],["2025",[["11","Onco-FIT\uC73C\uB85C CES 2026 \uC778\uB958 \uC548\uBCF4 \uBD80\uBB38 \uD601\uC2E0\uC0C1 \uC218\uC0C1","Onco-FIT was named a CES 2026 Innovation Awards Honoree in the Human Security for All category."],["09","\uD55C\uAD6D\uD615 ARPA-H \uD504\uB85C\uC81D\uD2B8 \uACF5\uB3D9\uC5F0\uAD6C\uAE30\uAD00 \uC120\uC815","Selected as a research partner for the Korean ARPA-H project."]]],["2024",[["11","\uC2DD\uD488\uC758\uC57D\uD488\uC548\uC804\uCC98 \uB3D9\uBB3C\uC2E4\uD5D8\uC2DC\uC124 \uB4F1\uB85D \uC644\uB8CC","Registered the animal testing facility with Korea\u2019s Ministry of Food and Drug Safety."],["10","\uB300\uAD6C\uACBD\uBD81\uC9C0\uBC29\uC911\uC18C\uBCA4\uCC98\uAE30\uC5C5\uCCAD\uC7A5\uC0C1 \uC218\uC0C1","Received an award from the head of the Daegu\u2013Gyeongbuk Regional Office of SMEs and Startups."],["06","Laimabio \uBC0F VITAL 3D TECHNOLOGIES\uC640 \uC5C5\uBB34\uD611\uC57D \uCCB4\uACB0","Signed agreements with Laimabio and VITAL 3D TECHNOLOGIES."],["05","\uC624\uAC00\uB178\uC774\uB4DC\uC0AC\uC774\uC5B8\uC2A4 \uBC0F \uB78C\uB2E4\uBC14\uC774\uC624\uB85C\uC9C1\uC2A4\uC640 \uC5C5\uBB34\uD611\uC57D \uCCB4\uACB0","Signed agreements with Organoid Sciences and Lambda Biologics."],["01","\uC11C\uC6B8 \uB9C8\uACE1 \uC9C0\uC810 \uC124\uB9BD","Opened the Magok branch in Seoul."]]],["2023",[["10","\uC911\uC18C\uBCA4\uCC98\uAE30\uC5C5\uBD80 \uC2A4\uCF00\uC77C\uC5C5 \uD301\uC2A4 \uD22C\uC790\uC5F0\uACC4\uD615 R&D \uC0AC\uC5C5 \uC120\uC815","Selected for the Ministry of SMEs and Startups\u2019 Scale-up TIPS R&D program."],["09","\uBC30\uB824\uC774\uB178\uBCA0\uC774\uC158\uACFC \uC2E0\uC57D \uD6C4\uBCF4\uBB3C\uC9C8 \uC804\uC784\uC0C1 \uC5F0\uAD6C \uD611\uC57D \uCCB4\uACB0","Entered into a preclinical research agreement with BaeRyeo Innovation."],["08","\uACFC\uD559\uAE30\uC220\uC815\uBCF4\uD1B5\uC2E0\uBD80 \uC804\uBB38\uC5F0\uAD6C\uC0AC\uC5C5\uC790 \uC9C0\uC815","Designated as a specialized research service provider by the Ministry of Science and ICT."],["08","\uB86F\uB370\uC911\uC559\uC5F0\uAD6C\uC18C \uD478\uB4DC\uD14C\uD06C\uBC38\uB9AC 1\uAE30 \uBC0F \uC11C\uC6B8\uACBD\uC81C\uC9C4\uD765\uC6D0 \uC704\uCF54\uB178\uBBF8 \uC2A4\uD0C0\uD2B8\uC5C5 \uCC4C\uB9B0\uC9C0 \uC120\uC815","Joined the first cohort of Lotte Food Tech Valley and the Seoul Business Agency\u2019s Weconomy Startup Challenge."],["07","\uC2E0\uD14C\uCE74\uBC14\uC774\uC624\uC640 \uBE44\uC784\uC0C1 \uC5F0\uAD6C \uBAA8\uB378\uC744 \uD65C\uC6A9\uD55C \uC2E0\uC57D \uC5F0\uAD6C \uC5C5\uBB34\uD611\uC57D \uCCB4\uACB0","Signed an agreement with Syntekabio to study drug candidates using preclinical models."],["04","JW\uC911\uC678\uC81C\uC57D\uACFC \uC9C8\uBCD1 \uBAA8\uB378\uC744 \uC774\uC6A9\uD55C \uC2E0\uC57D \uD6C4\uBCF4\uBB3C\uC9C8 \uACF5\uB3D9\uC5F0\uAD6C \uC5C5\uBB34\uD611\uC57D \uCCB4\uACB0","Signed a research agreement with JW Pharmaceutical to investigate drug candidates using disease models."],["04","\uC911\uC18C\uBCA4\uCC98\uAE30\uC5C5\uBD80 \uC911\uC18C\uAE30\uC5C5\uAE30\uC220\uD601\uC2E0\uAC1C\uBC1C \uC0AC\uC5C5 \uC120\uC815","Selected for the Ministry of SMEs and Startups\u2019 technology innovation R&D program."]]],["2022",[["10","\uCF00\uC774\uBA54\uB514\uCF10\uACFC \uC5C5\uBB34\uD611\uC57D \uCCB4\uACB0","Signed a memorandum of understanding with Kmedichem."],["06","\uC2E0\uD55C \uC2A4\uD018\uC5B4\uBE0C\uB9BF\uC9C0 \uB300\uAD6C SDGs \uC778\uD050\uBCA0\uC774\uC158 1\uAE30 \uC120\uC815","Joined the first Daegu SDGs incubation cohort at Shinhan S\xB2 Bridge."],["04","\uC911\uC18C\uBCA4\uCC98\uAE30\uC5C5\uBD80 \uC758\uB8CC\uCC3D\uC5C5 \uD65C\uC131\uD654 \uC9C0\uC6D0\uC0AC\uC5C5 \uC120\uC815","Selected for the Ministry of SMEs and Startups\u2019 healthcare startup support program."]]],["2021",[["08","\uAE30\uC5C5\uBD80\uC124\uC5F0\uAD6C\uC18C LMO \uC5F0\uAD6C\uC2DC\uC124 2\uB4F1\uAE09 \uB4F1\uB85D","Registered the company laboratory as a Level 2 LMO research facility."],["07","TIPS \uCC3D\uC5C5\uAE30\uC5C5 R&D, \uCC3D\uC5C5\uC0AC\uC5C5\uD654 \uBC0F \uD574\uC678\uB9C8\uCF00\uD305 \uC9C0\uC6D0\uC0AC\uC5C5 \uC120\uC815","Selected for TIPS funding for R&D, commercialization and international marketing."],["06","Ephyx Neuroscience \uBC0F \uC6B0\uC815\uBC14\uC774\uC624\uC640 \uC81C\uBE0C\uB77C\uD53C\uC26C \uBE44\uC784\uC0C1 CRO \uC5C5\uBB34\uD611\uC57D \uCCB4\uACB0","Signed agreements with Ephyx Neuroscience and Woojung Bio on preclinical zebrafish studies."],["06","\uB300\uAD6C \uD301\uC2A4 \uC9C0\uC6D0\uC0AC\uC5C5 \uC120\uC815","Selected for the Daegu TIPS support program."],["02","\uD55C\uAD6D\uAE30\uACC4\uC804\uAE30\uC804\uC790\uC2DC\uD5D8\uC5F0\uAD6C\uC6D0(KTC)\uC5D0\uC11C \uC81C\uBE0C\uB77C\uD53C\uC26C 12\uCC44\uB110 \uB1CC\uD30C \uCE21\uC815 \uC2DC\uC2A4\uD15C \uC131\uB2A5\uD3C9\uAC00 \uC644\uB8CC","Completed performance testing of the 12-channel zebrafish EEG system at KTC."]]],["2020",[["11","KTC\uC5D0\uC11C \uC81C\uBE0C\uB77C\uD53C\uC26C \uCE58\uC5B4 \uB2E8\uC77C \uAC1C\uCCB4 \uB1CC\uD30C \uCE21\uC815 \uC2DC\uC2A4\uD15C \uC131\uB2A5\uD3C9\uAC00 \uC644\uB8CC","Completed performance testing at KTC for an EEG system that records individual zebrafish larvae."],["07","\uC548\uC804\uC131\uD3C9\uAC00\uC5F0\uAD6C\uC18C\uC640 \uC81C\uBE0C\uB77C\uD53C\uC26C \uD654\uD569\uBB3C \uB3C5\uC131 \uC2DC\uD5D8 \uACC4\uC57D \uCCB4\uACB0","Signed a contract with the Korea Institute of Toxicology to evaluate compound toxicity in zebrafish."],["04","\uAE30\uC5C5\uBD80\uC124\uC5F0\uAD6C\uC18C \uC124\uB9BD \uBC0F \uD22C\uC790\uC5F0\uACC4\uD615 \uACF5\uACF5\uAE30\uC220\uC0AC\uC5C5\uD654\uAE30\uC5C5 \uC131\uC7A5\uC9C0\uC6D0\uC0AC\uC5C5 \uC120\uC815","Established the company laboratory and secured support to commercialize public research."]]],["2019",[["12","\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300\uD559\uAD50\uC640 \uC911\uCD94\uC2E0\uACBD\uACC4 \uB3C5\uC131 \uACF5\uB3D9\uC5F0\uAD6C \uC218\uD589 \uBC0F Pre-TIPS \uC9C0\uC6D0\uC0AC\uC5C5 \uC120\uC815","Studied central nervous system toxicity with SeoulTech and joined the Pre-TIPS program."],["10","\uD55C\uAD6D\uD654\uD559\uC5F0\uAD6C\uC6D0\uACFC \uB1CC\uC804\uC99D \uC2E0\uC57D\uAC1C\uBC1C \uACF5\uB3D9\uC5F0\uAD6C \uC218\uD589","Conducted joint research on epilepsy drug discovery with the Korea Research Institute of Chemical Technology (KRICT)."],["06","\uAE30\uC220\uBCF4\uC99D\uAE30\uAE08 \uBCA4\uCC98\uAE30\uC5C5 \uC778\uC99D","Obtained venture certification from the Korea Technology Finance Corporation."],["05","\uB300\uAD6C\uC5F0\uAD6C\uAC1C\uBC1C\uD2B9\uAD6C \uD22C\uC790\uC5F0\uACC4\uD615 R&BD \uAE30\uC220\uC774\uC804\uC0AC\uC5C5\uD654 \uC9C0\uC6D0\uC0AC\uC5C5 \uC120\uC815","Selected for Daegu Innopolis support for technology transfer and commercialization."],["04","\uD55C\uAD6D\uD654\uD559\uC5F0\uAD6C\uC6D0\uACFC \uC5C5\uBB34\uD611\uC57D \uCCB4\uACB0","Signed a memorandum of understanding with KRICT."],["03","\uCDA9\uB0A8\uB300\uD559\uAD50 \uC9C8\uD658\uBAA8\uB378\uB9C1 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC740\uD589\uACFC \uC5C5\uBB34\uD611\uC57D \uCCB4\uACB0","Signed an agreement with the zebrafish disease modeling resource bank at Chungnam National University."],["02","\uB300\uAD6C\uACBD\uBD81\uACFC\uD559\uAE30\uC220\uC6D0(DGIST) \uB1CC\uC2E0\uD638\uC870\uC808\uC5F0\uAD6C\uC2E4\uACFC \uC9C8\uBCD1 \uBAA8\uB378 \uACF5\uB3D9\uC5F0\uAD6C \uC218\uD589","Collaborated with DGIST on disease models."],["01","DGIST\uC640 \uBCF5\uC218 \uAC1C\uCCB4 \uC81C\uBE0C\uB77C\uD53C\uC26C \uB1CC\uD30C \uCE21\uC815 \uAE30\uC220 \uB4F1 2\uAC74\uC758 \uAE30\uC220\uC774\uC804 \uACC4\uC57D \uCCB4\uACB0","Signed two technology transfer agreements with DGIST, including one for simultaneous EEG recording in multiple zebrafish."]]],["2018",[["08","\uC8FC\uC2DD\uD68C\uC0AC \uC81C\uD54F \uBC95\uC778 \uC124\uB9BD","Incorporated Zefit, Inc."]]]],A_=[["\uBCF8\uC0AC","Head office","\uB300\uAD6C\uAD11\uC5ED\uC2DC \uC11C\uAD6C \uC640\uB8E1\uB85C 307 \uB514\uC13C\uD1301976 \uC9C0\uC2DD\uC0B0\uC5C5\uC13C\uD130 422\uD638","Room 422, D-Center 1976, 307 Waryong-ro, Seo-gu, Daegu, Republic of Korea","\uB300\uAD6C\uAD11\uC5ED\uC2DC \uC11C\uAD6C \uC640\uB8E1\uB85C 307"],["\uAE30\uC5C5\uBD80\uC124\uC5F0\uAD6C\uC18C","Research laboratory","\uB300\uAD6C\uAD11\uC5ED\uC2DC \uC11C\uAD6C \uC640\uB8E1\uB85C 307 \uB514\uC13C\uD1301976 \uC9C0\uC2DD\uC0B0\uC5C5\uC13C\uD130 424\uD638","Room 424, D-Center 1976, 307 Waryong-ro, Seo-gu, Daegu, Republic of Korea","\uB300\uAD6C\uAD11\uC5ED\uC2DC \uC11C\uAD6C \uC640\uB8E1\uB85C 307"],["\uAE30\uC5C5\uBD80\uC124\uC5F0\uAD6C\uC18C \uC804\uBD81\uC9C0\uC810","Jeonbuk research branch","\uC804\uBD81\uD2B9\uBCC4\uC790\uCE58\uB3C4 \uC775\uC0B0\uC2DC \uD568\uC5F4\uC74D \uC775\uC0B0\uB300\uB85C78\uAE38 13-6 \uC758\uB8CC\uC735\uD569\uB3D9 209\uD638","Room 209, 13-6 Iksan-daero 78-gil, Hamyeol-eup, Iksan-si, Jeonbuk-do, Republic of Korea","\uC804\uBD81\uD2B9\uBCC4\uC790\uCE58\uB3C4 \uC775\uC0B0\uC2DC \uD568\uC5F4\uC74D \uC775\uC0B0\uB300\uB85C78\uAE38 13-6"]],ag="info@zefit.co.kr";function mn(){let e=H()||"/requests",t=e.startsWith("/en/"),n=(u,p)=>t?p:u,a=u=>(t?"/en":"")+u,i=e.endsWith("/history"),o=e.endsWith("/contact"),r=i?n("\uC5F0\uD601","History"):o?n("\uC624\uC2DC\uB294 \uAE38","Locations"):n("\uC2DC\uD5D8 \uBB38\uC758","Contact us"),s=c("address",{className:"zi-contacts",children:[l("a",{href:"mailto:"+ag,children:ag}),l("a",{href:"tel:+82537160816",children:n("\uC804\uD654 053-716-0816","Tel +82 53 716 0816")}),l("span",{children:n("\uD329\uC2A4 053-719-0654","Fax +82 53 719 0654")})]});return c("article",{className:"zi",lang:t?"en":"ko",children:[l(pe,{title:r,ko:!t}),l(Y,{}),l(te,{pageTitle:r}),l(ne,{tap:i||o?"company":"requests"}),l("div",{className:"page_layout",children:i?c("section",{className:"zi-wrap",children:[l("h2",{className:"page_title",children:n("\uC8FC\uC694 \uC5F0\uD601","Milestones")}),l("p",{className:"zi-lead",children:n("\uC81C\uBE0C\uB77C\uD53C\uC26C \uB1CC\uD30C \uCE21\uC815 \uAE30\uC220\uC5D0\uC11C \uBC1C\uB2EC\uB3C5\uC131 \uD3C9\uAC00 \uD50C\uB7AB\uD3FC\uAE4C\uC9C0, \uC81C\uD54F\uC758 \uC8FC\uC694 \uBC1C\uC790\uCDE8\uB97C \uC18C\uAC1C\uD569\uB2C8\uB2E4.","From zebrafish EEG technology to a platform for assessing developmental toxicity.")}),l("div",{className:"zi-time",children:w_.map(([u,p])=>c("section",{children:[l("h3",{children:u}),l("ul",{children:p.map(([g,b,h],m)=>c("li",{children:[l("time",{dateTime:g?u+"-"+g:u,children:g?n(g+"\uC6D4",["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][Number(g)-1]):u}),l("p",{children:n(b,h)})]},m))})]},u))}),c("a",{className:"zi-go",href:a("/content/company#mission"),children:[n("\uC81C\uD54F\uC758 \uBBF8\uC158","Our mission")," \u2192"]})]}):o?c("section",{className:"zi-wrap",children:[l("h2",{className:"page_title",children:n("\uC81C\uD54F \uC0AC\uC5C5\uC7A5","Zefit offices")}),l("div",{className:"zi-address",children:A_.map(([u,p,g,b,h])=>c("section",{children:[l("h3",{children:n(u,p)}),l("p",{children:n(g,b)}),c("a",{href:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(h),target:"_blank",rel:"noopener noreferrer","aria-label":n(u+" \uC9C0\uB3C4 \uBCF4\uAE30","View map for "+p),children:[n("\uC9C0\uB3C4 \uBCF4\uAE30","View map")," \u2197"]})]},u))}),s,c("a",{className:"zi-go",href:a("/requests"),children:[n("\uC2DC\uD5D8 \uBB38\uC758\uD558\uAE30","Discuss a study")," \u2192"]})]}):c("section",{className:"zi-wrap",children:[l("h2",{className:"page_title",children:n("\uC5B4\uB5A4 \uC5F0\uAD6C\uB97C \uACC4\uD68D\uD558\uACE0 \uACC4\uC2E0\uAC00\uC694?","What are you planning to study?")}),l("p",{className:"zi-lead",children:n("AI \uC608\uCE21\uACFC \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uC5D0 \uAD00\uD574 \uAD81\uAE08\uD55C \uC810\uC744 \uC54C\uB824 \uC8FC\uC138\uC694.","Tell us what you would like to learn from AI predictions or zebrafish studies.")}),s,l(Zc,{en:t}),c("a",{className:"zi-link",href:a("/content/contact"),children:[n("\uC624\uC2DC\uB294 \uAE38","Locations")," \u2192"]})]})})]})}var ig=K(F());function Ra(){let e=H()||"/notice",t=e.startsWith("/en/"),n=e.endsWith("/news"),a=(d,f)=>t?f:d,i=d=>(t?"/en":"")+d,[o,r]=(0,ig.useState)(""),s=n?a("\uBCF4\uB3C4\uC790\uB8CC","News"):a("\uACF5\uC9C0\uC0AC\uD56D","Notices"),u=n?[{label:a("\uC870\uC120\uBE44\uC988","ChosunBiz"),date:"2026-10-16",title:a("\uBBF8\uAD6D FDA, \uC81C\uD54F\uC758 \uBC1C\uB2EC\uB3C5\uC131 \uD3C9\uAC00 \uD50C\uB7AB\uD3FC zDART \uC758\uD5A5\uC11C \uC218\uC6A9","FDA accepts Zefit\u2019s letter of intent for zDART under ISTAND"),details:[a("\uC81C\uD54F\uC774 \uC81C\uBE0C\uB77C\uD53C\uC26C \uBC30\uC544\uB85C \uC758\uC57D\uD488\uC758 \uBC1C\uB2EC\uB3C5\uC131\uC744 \uD3C9\uAC00\uD558\uB294 zDART\uC5D0 \uB300\uD574 \uBBF8\uAD6D FDA\uC5D0 \uC81C\uCD9C\uD55C \uC758\uD5A5\uC11C\uAC00 ISTAND \uD504\uB85C\uADF8\uB7A8\uC5D0 \uC218\uC6A9\uB410\uC2B5\uB2C8\uB2E4.","The US FDA accepted Zefit\u2019s letter of intent for zDART through its ISTAND program. The assay uses zebrafish embryos to assess how drug candidates may affect development."),a("\uC758\uD5A5\uC11C \uC218\uC6A9\uC740 \uC801\uACA9\uC131 \uAC80\uD1A0\uC758 \uCCAB \uB2E8\uACC4\uC785\uB2C8\uB2E4. \uC81C\uD54F\uC740 \uB2E4\uC74C \uC808\uCC28\uC5D0 \uD544\uC694\uD55C \uC801\uACA9\uC131 \uD3C9\uAC00 \uACC4\uD68D\uC11C\uB97C \uC900\uBE44\uD55C\uB2E4\uACE0 \uBC1D\uD614\uC2B5\uB2C8\uB2E4.","Acceptance of the letter marks the first step in the qualification process. Zefit announced plans to prepare a qualification plan for the next stage.")],url:"https://biz.chosun.com/industry/business_info/2026/10/16/BVHZTKSKJJEEVGYF5A2JGITHVM/",action:a("\uC870\uC120\uBE44\uC988 \uBCF4\uB3C4 \uC6D0\uBB38","Read ChosunBiz coverage in Korean")},{label:a("JW\uC911\uC678\uC81C\uC57D","JW Pharmaceutical"),date:"2023-04-10",title:a("\uC81C\uD54F\uACFC JW\uC911\uC678\uC81C\uC57D, \uC81C\uBE0C\uB77C\uD53C\uC26C \uD65C\uC6A9 \uC2E0\uC57D\uAC1C\uBC1C \uD611\uB825","Zefit and JW Pharmaceutical partner on zebrafish drug discovery"),details:[a("\uC81C\uD54F\uACFC JW\uC911\uC678\uC81C\uC57D\uC740 \uC2E0\uC57D\uAC1C\uBC1C\uC5D0 \uC81C\uBE0C\uB77C\uD53C\uC26C \uBAA8\uB378\uC744 \uD65C\uC6A9\uD558\uAE30 \uC704\uD55C \uC5C5\uBB34\uD611\uC57D\uC744 \uCCB4\uACB0\uD588\uC2B5\uB2C8\uB2E4.","Zefit and JW Pharmaceutical signed a memorandum of understanding to use zebrafish models in drug discovery."),a("\uC81C\uD54F\uC740 \uC9C8\uD658\uBCC4 \uC81C\uBE0C\uB77C\uD53C\uC26C \uBAA8\uB378\uACFC \uC57D\uBB3C \uC2A4\uD06C\uB9AC\uB2DD \uD50C\uB7AB\uD3FC\uC744 \uC81C\uACF5\uD569\uB2C8\uB2E4. JW\uC911\uC678\uC81C\uC57D\uC740 \uAE30\uC874 \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uC0C8\uB85C\uC6B4 \uC801\uC751\uC99D\uC744 \uCC3E\uACE0 \uC2E0\uC57D \uACFC\uC81C\uB97C \uBC1C\uAD74\uD558\uB294 \uB370 \uC774\uB97C \uD65C\uC6A9\uD560 \uACC4\uD68D\uC774\uB77C\uACE0 \uBC1D\uD614\uC2B5\uB2C8\uB2E4.","Under the agreement, Zefit provides disease-specific zebrafish models and a drug screening platform. JW Pharmaceutical plans to use them to explore new indications for existing candidates and identify new drug development opportunities.")],url:"https://www.jw-pharma.co.kr/mobile/pharma/ko/promotion/m_all_view.jsp?contentsCd=230410085300146UTQ55",action:a("JW\uC911\uC678\uC81C\uC57D \uBC1C\uD45C \uC6D0\uBB38","Read the announcement in Korean")},{label:a("\uBE0C\uB808\uC778\uBBF8\uB514\uC5B4","Brain Media"),date:"2021-11-02",title:a("\uC81C\uD54F\uACFC \uB274\uB85C\uBE44\uD2B8\uC0AC\uC774\uC5B8\uC2A4, \uD30C\uD0A8\uC2A8\uBCD1\xB7\uB1CC\uC804\uC99D \uCE58\uB8CC\uC81C \uACF5\uB3D9\uC5F0\uAD6C \uD611\uC57D","Zefit and Neurobit Science agree to collaborate on Parkinson\u2019s disease and epilepsy"),details:[a("\uC81C\uD54F\uACFC \uB274\uB85C\uBE44\uD2B8\uC0AC\uC774\uC5B8\uC2A4\uB294 \uC2E0\uACBD\uACC4 \uC9C8\uD658 \uCE58\uB8CC\uC81C \uD6C4\uBCF4\uBB3C\uC9C8\uC744 \uBC1C\uAD74\uD558\uAE30 \uC704\uD55C \uBE44\uC784\uC0C1 \uC5F0\uAD6C \uD611\uC57D\uC744 \uCCB4\uACB0\uD588\uC2B5\uB2C8\uB2E4.","Zefit and Neurobit Science signed an agreement on preclinical research to identify candidates for neurological disorders."),a("\uB450 \uD68C\uC0AC\uB294 \uD30C\uD0A8\uC2A8\uBCD1\uACFC \uB1CC\uC804\uC99D \uCE58\uB8CC\uC81C \uD6C4\uBCF4\uB97C \uCC3E\uACE0 \uC0C1\uC6A9\uD654 \uAC00\uB2A5\uC131\uC744 \uAC80\uD1A0\uD558\uB294 \uC5F0\uAD6C\uB97C \uD568\uAED8 \uC9C4\uD589\uD558\uAE30\uB85C \uD588\uC2B5\uB2C8\uB2E4.","The collaboration focuses on identifying potential treatments for Parkinson\u2019s disease and epilepsy and exploring their commercial development.")],url:"https://www.brainmedia.co.kr/MediaContent/MediaContentView.aspx?MenuCd=BRAINSCIENCE&contIdx=22102",action:a("\uBE0C\uB808\uC778\uBBF8\uB514\uC5B4 \uBCF4\uB3C4 \uC6D0\uBB38","Read Brain Media coverage in Korean")}]:[{label:a("\uC774\uC6A9 \uC548\uB0B4","AI services"),title:a("NeuroFIT AI\uC640 AcuteFIT \uC774\uC6A9 \uC548\uB0B4","Choosing between NeuroFIT AI and AcuteFIT"),details:[a("\uC2E0\uACBD\uD65C\uC131\uC774\uB098 \uC801\uC751\uC99D \uD6C4\uBCF4\uB97C \uD0D0\uC0C9\uD558\uB824\uBA74 NeuroFIT AI\uB97C \uC120\uD0DD\uD558\uC138\uC694. \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uAE09\uC131\uB3C5\uC131\uC744 \uC608\uCE21\uD558\uACE0 \uBE44\uAD50\uD558\uB824\uBA74 AcuteFIT\uC744 \uC774\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Choose NeuroFIT AI to explore neuroactivity and potential indications. Use AcuteFIT to predict and compare acute toxicity across candidates."),a("AI \uC608\uCE21\uC740 \uC5B4\uB5A4 \uBB3C\uC9C8\uC744 \uBA3C\uC800 \uAC80\uD1A0\uD560\uC9C0 \uD310\uB2E8\uD558\uB294 \uB370 \uC4F0\uC785\uB2C8\uB2E4. \uC5F0\uAD6C \uBAA9\uC801\uC5D0 \uB530\uB77C \uCD94\uAC00 \uD655\uC778\uC774 \uD544\uC694\uD55C \uACBD\uC6B0 \uC81C\uD54F\uC5D0 \uC2DC\uD5D8\uC744 \uBB38\uC758\uD558\uC2E4 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Predictions help prioritize compounds for review. If your research question requires further evidence, contact Zefit to discuss a study.")],url:i("/#platforms"),action:a("AI \uC608\uCE21 \uC11C\uBE44\uC2A4 \uBCF4\uAE30","Explore AI services")},{label:a("\uC2DC\uD5D8 \uBB38\uC758","Study inquiries"),title:a("\uBE44\uC784\uC0C1 \uC2DC\uD5D8\uC744 \uBB38\uC758\uD560 \uB54C \uC54C\uB824\uC8FC\uC2E4 \uB0B4\uC6A9","What to include in a preclinical study inquiry"),details:[a("\uC5F0\uAD6C \uB2E8\uACC4\uC640 \uC2DC\uD5D8\uC73C\uB85C \uD655\uC778\uD558\uACE0 \uC2F6\uC740 \uC9C8\uBB38\uC744 \uC54C\uB824\uC8FC\uC138\uC694. \uC608\uB97C \uB4E4\uC5B4 \uC5EC\uB7EC \uD6C4\uBCF4\uBB3C\uC9C8 \uC911 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD558\uB824\uB294\uC9C0, \uD2B9\uC815 \uBB3C\uC9C8\uC758 \uC57D\uD6A8\uB098 \uB3C5\uC131\uC744 \uD655\uC778\uD558\uB824\uB294\uC9C0 \uC801\uC5B4 \uC8FC\uC2DC\uBA74 \uB429\uB2C8\uB2E4.","Describe the stage of your work and the question you want to answer. For instance, you may need to prioritize several compounds or examine the efficacy or toxicity of a particular candidate."),a("\uD6C4\uBCF4\uBB3C\uC9C8 \uC218\uC640 \uD76C\uB9DD \uC77C\uC815\uC744 \uD568\uAED8 \uC801\uC5B4 \uC8FC\uC2DC\uBA74 \uC0C1\uB2F4\uC5D0 \uB3C4\uC6C0\uC774 \uB429\uB2C8\uB2E4. \uCC98\uC74C \uBB38\uC758\uD560 \uB54C\uB294 \uACF5\uAC1C\uD574\uB3C4 \uB418\uB294 \uC815\uBCF4\uB9CC \uBCF4\uB0B4 \uC8FC\uC138\uC694.","An approximate compound count and a preferred timeline can help us prepare for the discussion. Please share only nonconfidential information in your initial inquiry.")],url:i("/requests"),action:a("\uC2DC\uD5D8 \uBB38\uC758\uD558\uAE30","Contact Zefit")},{label:a("\uC5F0\uAD6C \uC790\uB8CC","Research"),title:a("\uC81C\uD54F \uAD00\uB828 \uB17C\uBB38\uACFC \uD2B9\uD5C8 \uC790\uB8CC \uD655\uC778 \uBC29\uBC95","Where to find publications and patent records"),details:[a("\uD648\uD398\uC774\uC9C0\uC758 \uC5F0\uAD6C \uC131\uACFC\uC5D0\uC11C \uC5F0\uAD6C \uC8FC\uC81C\uC640 \uBC1C\uD45C \uC5F0\uB3C4, \uD559\uC220\uC9C0 \uB610\uB294 \uD2B9\uD5C8 \uC815\uBCF4\uB97C \uD655\uC778\uD558\uC2E4 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","The research section lists selected studies and patent records, with topics, years and publication details."),a("\uC5F0\uAD6C \uC131\uACFC \uB354 \uBCF4\uAE30\uB97C \uC120\uD0DD\uD558\uBA74 \uCD94\uAC00 \uBAA9\uB85D\uC774 \uC5F4\uB9BD\uB2C8\uB2E4. \uAC01 \uD56D\uBAA9\uC5D0\uC11C \uB17C\uBB38\uC774\uB098 \uD2B9\uD5C8\uC758 \uC6D0\uBB38 \uD398\uC774\uC9C0\uB85C \uC774\uB3D9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Expand the list to see more research. Each entry links to the paper or the published patent record.")],url:i("/#research"),action:a("\uC5F0\uAD6C \uC131\uACFC \uBCF4\uAE30","Explore research")}],p=(d,f,_,v,S=!0)=>({date:d,label:S?a("\uCC44\uC6A9 \uB9C8\uAC10","Closed"):a("\uC9C0\uB09C \uCC44\uC6A9 \uACF5\uACE0","Past posting"),title:a(f+" "+_+" \uCC44\uC6A9",f.replace("\uB144 "," \xB7 Round ").replace("\uCC28","")+" \xB7 "+v),details:[a("\uC81C\uD54F\uC774 "+f+" \uCC44\uC6A9\uC5D0\uC11C "+_+" \uC778\uB825\uC744 \uBAA8\uC9D1\uD588\uC2B5\uB2C8\uB2E4."+(S?" \uD574\uB2F9 \uACF5\uACE0\uB294 \uB9C8\uAC10\uB410\uC2B5\uB2C8\uB2E4.":" \uC9C0\uB09C \uCC44\uC6A9 \uACF5\uACE0\uB85C, \uD604\uC7AC \uBAA8\uC9D1 \uC5EC\uBD80\uB294 \uBCC4\uB3C4\uB85C \uD655\uC778\uD574 \uC8FC\uC138\uC694."),"Zefit advertised a position in "+v.toLowerCase()+". "+(S?"Applications have closed.":"This is a past notice. Please check with Zefit for current openings."))]}),g=(d,f)=>({date:d,label:a("\uC8FC\uC8FC\uCD1D\uD68C","Shareholders"),title:a("\uC81C"+f+"\uAE30 \uC815\uAE30\uC8FC\uC8FC\uCD1D\uD68C \uC18C\uC9D1\uACF5\uACE0","Notice of the "+f+"th annual general meeting"),details:[a("\uC81C\uD54F\uC740 \uC81C"+f+"\uAE30 \uC815\uAE30\uC8FC\uC8FC\uCD1D\uD68C \uAC1C\uCD5C\uB97C \uC8FC\uC8FC \uC5EC\uB7EC\uBD84\uAED8 \uC548\uB0B4\uD588\uC2B5\uB2C8\uB2E4.","Zefit issued a notice to shareholders convening its "+f+"th annual general meeting.")]}),b=(d,f,_,v,S)=>({date:d,label:a("\uBCF4\uB3C4\uC790\uB8CC","Press"),title:a(f,_),details:[a(v,S)]}),h=n?[b("2025-11-17","Onco-FIT, CES 2026 \uD601\uC2E0\uC0C1 \uC218\uC0C1","Onco-FIT receives a CES 2026 Innovation Award","\uC81C\uD54F\uC758 Onco-FIT\uC774 CES 2026 \uC778\uB958 \uC548\uBCF4 \uBD80\uBB38\uC5D0\uC11C \uD601\uC2E0\uC0C1\uC744 \uBC1B\uC558\uC2B5\uB2C8\uB2E4.","Zefit\u2019s Onco-FIT received a CES 2026 Innovation Award in the Human Security for All category."),b("2025-09-19","\uD55C\uAD6D\uD615 ARPA-H \uC18C\uC544 \uD76C\uADC0\uB1CC\uC804\uC99D \uC5F0\uAD6C \uCC38\uC5EC","Zefit joins a Korean ARPA-H project on rare pediatric epilepsies","\uC81C\uD54F\uC774 \uC18C\uC544 \uD76C\uADC0\uB1CC\uC804\uC99D\uC744 \uC5F0\uAD6C\uD558\uB294 \uD55C\uAD6D\uD615 ARPA-H \uD504\uB85C\uC81D\uD2B8\uC758 \uACF5\uB3D9\uC5F0\uAD6C\uAE30\uAD00\uC73C\uB85C \uC120\uC815\uB410\uC2B5\uB2C8\uB2E4.","Zefit was selected as a research partner for a Korean ARPA-H project focused on rare forms of epilepsy in children."),b("2025-05-09","\uBC14\uC774\uC624XP\uC640 AI \uAE30\uBC18 \uB1CC\uC9C8\uD658 \uCE58\uB8CC\uAE30\uC804 \uC5F0\uAD6C","AI research on brain disorders with BioXP","\uC81C\uD54F\uACFC \uBC14\uC774\uC624XP\uAC00 AI\uB97C \uD65C\uC6A9\uD574 \uB1CC\uC9C8\uD658 \uCE58\uB8CC\uAE30\uC804\uC744 \uC5F0\uAD6C\uD558\uB294 \uC18C\uC2DD\uC744 \uC804\uD588\uC2B5\uB2C8\uB2E4.","Zefit and BioXP shared news of their work using AI to study mechanisms of treatment for brain disorders."),b("2025-02-20","iQure Pharma\uC758 \uB4DC\uB77C\uBCB3 \uC99D\uD6C4\uAD70 \uCE58\uB8CC \uD6C4\uBCF4, \uBBF8\uAD6D FDA \uD76C\uADC0\uC758\uC57D\uD488 \uC9C0\uC815","FDA grants orphan drug designation to an iQure Pharma candidate for Dravet syndrome","iQure Pharma\uC758 \uB4DC\uB77C\uBCB3 \uC99D\uD6C4\uAD70 \uCE58\uB8CC \uD6C4\uBCF4\uBB3C\uC9C8\uC774 \uBBF8\uAD6D FDA\uC758 \uD76C\uADC0\uC758\uC57D\uD488 \uC9C0\uC815\uC744 \uBC1B\uC558\uC2B5\uB2C8\uB2E4.","The US FDA granted orphan drug designation to iQure Pharma\u2019s investigational treatment for Dravet syndrome."),b("2024-10-07","\uB300\uAD6C\uACBD\uBD81 \uC2A4\uD0C0\uD2B8\uC5C5 \uD398\uC2A4\uD2F0\uBC8C \uC18C\uC2DD","Daegu\u2013Gyeongbuk Startup Festival","\uB300\uAD6C\uACBD\uBD81 \uC9C0\uC5ED\uC758 \uC2A4\uD0C0\uD2B8\uC5C5\uC744 \uC18C\uAC1C\uD558\uB294 \uD398\uC2A4\uD2F0\uBC8C \uAD00\uB828 \uC18C\uC2DD\uC785\uB2C8\uB2E4.","Coverage of the festival featuring startups in the Daegu and Gyeongbuk region."),b("2024-08-06","\uB300\uAD6C\uBC14\uB978\uC758\uB8CC\uB3D9\uBB3C\uC13C\uD130\uC640 \uBC18\uB824\uB3D9\uBB3C \uB9DE\uCDA4 \uD56D\uC554 \uC5F0\uAD6C \uD611\uB825","Personalized cancer care for companion animals","\uC81C\uD54F\uACFC \uB300\uAD6C\uBC14\uB978\uC758\uB8CC\uB3D9\uBB3C\uC13C\uD130\uAC00 \uBC18\uB824\uB3D9\uBB3C\uC758 \uD2B9\uC131\uC5D0 \uB9DE\uCD98 \uD56D\uC554 \uCE58\uB8CC \uBD84\uC57C\uC5D0\uC11C \uD611\uB825\uD558\uAE30\uB85C \uD588\uC2B5\uB2C8\uB2E4.","Zefit and Daegu Barun Animal Medical Center agreed to collaborate on personalized cancer treatment for companion animals."),b("2023-10-06","\uBC30\uB824\uC774\uB178\uBCA0\uC774\uC158\uACFC \uD56D\uB178\uD654 \uC5F0\uAD6C \uD611\uB825","Aging research with Baeryeo Innovation","\uC81C\uD54F\uACFC \uBC30\uB824\uC774\uB178\uBCA0\uC774\uC158\uC758 \uD56D\uB178\uD654 \uBD84\uC57C \uACF5\uB3D9\uC5F0\uAD6C \uC18C\uC2DD\uC785\uB2C8\uB2E4.","Zefit and Baeryeo Innovation reported on their joint research into aging."),b("2023-07-20","\uC2E0\uD14C\uCE74\uBC14\uC774\uC624\uC640 \uC720\uD6A8\uC131 \uAC80\uC99D \uC5C5\uBB34\uD611\uC57D \uCCB4\uACB0","Efficacy studies with Syntekabio","\uC81C\uD54F\uC740 \uC2E0\uD14C\uCE74\uBC14\uC774\uC624\uC640 \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uC720\uD6A8\uC131\uC744 \uAC80\uC99D\uD558\uAE30 \uC704\uD55C \uC5C5\uBB34\uD611\uC57D\uC744 \uCCB4\uACB0\uD588\uC2B5\uB2C8\uB2E4.","Zefit and Syntekabio signed a memorandum of understanding to evaluate the efficacy of candidate compounds."),b("2023-07-12","\uCCAD\uC1A1\uAD70 \uD56D\uB178\uD654 U\uC2DC\uD2F0 \uAE30\uC5C5 \uC720\uCE58 \uD611\uC57D","Cheongsong County\u2019s U-City initiative","\uCCAD\uC1A1\uAD70 \uD56D\uB178\uD654 U\uC2DC\uD2F0 \uC0AC\uC5C5\uACFC \uAD00\uB828\uD574 \uAE30\uC5C5 \uC720\uCE58\uB97C \uC704\uD55C \uD611\uC57D \uC18C\uC2DD\uC744 \uC804\uD588\uC2B5\uB2C8\uB2E4.","The agreement covers efforts to attract businesses to Cheongsong County\u2019s U-City initiative on aging."),u[1],b("2022-10-17","\uCF00\uC774\uBA54\uB514\uCF10\xB7\uC624\uC9C0\uC6CD\uC2A4\uC640 \uACF5\uB3D9 \uC5F0\uAD6C\uAC1C\uBC1C \uD611\uC57D","Joint R&D with K-Medichem and OG Works","\uC81C\uD54F\uC774 \uCF00\uC774\uBA54\uB514\uCF10, \uC624\uC9C0\uC6CD\uC2A4\uC640 \uC5F0\uAD6C\uAC1C\uBC1C \uD611\uB825\uC744 \uC704\uD55C \uD611\uC57D\uC744 \uCCB4\uACB0\uD588\uC2B5\uB2C8\uB2E4.","Zefit signed a joint research and development agreement with K-Medichem and OG Works."),u[2]]:[p("2026-11-05","2026\uB144 7\uCC28","\uACBD\uC601\uC9C0\uC6D0\uD300","Business administration"),p("2026-08-24","2026\uB144 6\uCC28","\uC11D\uC0AC\uAE09 \uC5F0\uAD6C\uC9C1","Research, master\u2019s level",!1),p("2026-08-21","2026\uB144 5\uCC28","PL\uAE09 \uC5F0\uAD6C\uC9C1","Research, project lead"),p("2026-05-11","2026\uB144 4\uCC28","\uD558\uB4DC\uC6E8\uC5B4\xB7\uC2DC\uC2A4\uD15C R&D \uC5F0\uAD6C\uC9C1","Hardware and systems research"),p("2026-04-27","2026\uB144 3\uCC28","\uC18C\uD504\uD2B8\uC6E8\uC5B4\xB7\uC2DC\uC2A4\uD15C R&D \uC5F0\uAD6C\uC9C1","Software and systems research"),p("2026-03-17","2026\uB144 2\uCC28","\uBC14\uC774\uC624 R&D \uC5F0\uAD6C\uC9C1","Biological research"),g("2026-03-11",8),p("2025-12-23","2026\uB144 1\uCC28","\uAE30\uC220\uC601\uC5C5\uC9C1","Technical sales"),p("2025-12-15","2026\uB144 1\uCC28","\uAE30\uC220\uC601\uC5C5\uC9C1 \uBC0F \uACBD\uC601\uC9C0\uC6D0","Technical sales and business administration"),p("2025-05-27","2025\uB144 3\uCC28","\uC5F0\uAD6C\uC9C1","Research"),p("2025-04-11","2025\uB144 2\uCC28","\uC5F0\uAD6C\uBCF4\uC870\uC9C1","Research support"),g("2025-03-05",7),p("2025-01-17","2025\uB144 1\uCC28","\uB9C8\uCF00\uD305\uC9C1","Marketing"),{date:"2020-06-03",label:a("\uD68C\uC0AC \uC18C\uC2DD","Company"),title:a("\uC81C\uD54F \uC6F9\uC0AC\uC774\uD2B8 \uC624\uD508","Zefit website launch"),details:[a("\uC81C\uD54F\uC774 \uD68C\uC0AC\uC640 \uC5F0\uAD6C \uC11C\uBE44\uC2A4\uB97C \uC18C\uAC1C\uD558\uB294 \uACF5\uC2DD \uC6F9\uC0AC\uC774\uD2B8\uB97C \uC5F4\uC5C8\uC2B5\uB2C8\uB2E4.","Zefit launched its website to introduce the company and its research services.")]}],m=n?u.slice(0,1):u,z=d=>d.toLowerCase().replace(/\s+/g,""),w=[...m,...h].filter(d=>z([d.title,d.label,d.date||"",...d.details].join(" ")).includes(z(o))),A=a("\uC81C\uBAA9 \uB610\uB294 \uB0B4\uC6A9 \uAC80\uC0C9","Search titles and text");return c("article",{lang:t?"en":"ko",className:"zf-community",children:[l(Y,{}),l(te,{pageTitle:s}),l(ne,{tap:"community"}),c("section",{className:"zf-board",children:[l("h2",{className:"page_title",children:n?a("\uC5B8\uB860\uC5D0 \uC18C\uAC1C\uB41C \uC81C\uD54F","Zefit in the news"):a("\uC11C\uBE44\uC2A4 \uC774\uC6A9 \uC548\uB0B4","Service information")}),c("div",{className:"zf-board-tools",children:[l("span",{role:"status",children:t?w.length+(w.length===1?" result":" results"):"\uC804\uCCB4 "+w.length+"\uAC74"}),c("label",{children:[c("svg",{width:"19",height:"19",viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[l("circle",{cx:"10",cy:"10",r:"7"}),l("path",{d:"m15 15 6 6"})]}),l("input",{"aria-label":A,type:"search",autoComplete:"off",placeholder:A,value:o,onChange:d=>r(d.target.value)})]})]}),w.length===0&&c("div",{className:"zf-board-empty",children:[a("\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.","No matching results.")," ",l("button",{type:"button",onClick:()=>r(""),children:a("\uC804\uCCB4 \uBCF4\uAE30","Show all")})]}),[m,h].map((d,f)=>d.some(_=>w.includes(_))&&c("div",{children:[l("h3",{className:"zf-board-group",children:f===1?n?a("\uBCF4\uB3C4\uC790\uB8CC \uBAA8\uC74C \xB7 \uC694\uC57D","Press archive \xB7 Summaries"):a("\uC9C0\uB09C \uACF5\uC9C0\uC0AC\uD56D \xB7 \uC694\uC57D","Notice archive \xB7 Summaries"):n?a("\uCD5C\uADFC \uBCF4\uB3C4 \xB7 \uC694\uC57D","Latest coverage \xB7 Summary"):a("\uC774\uC6A9 \uC548\uB0B4","Guides")}),d.filter(_=>w.includes(_)).map(_=>c("details",{className:"zf-board-post",children:[c("summary",{children:[l("span",{children:_.label}),l("strong",{children:_.title}),_.date&&l("time",{dateTime:_.date,children:_.date.replace(/-/g,".")}),l("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","aria-hidden":"true",strokeWidth:"1.8",children:l("path",{d:"m5 9 7 7 7-7"})})]}),c("div",{className:"zf-post-body",children:[_.details.map(v=>l("p",{children:v},v)),_.url&&c("a",{href:_.url,target:n?"_blank":void 0,rel:n?"noopener noreferrer":void 0,children:[_.action," ",l("span",{"aria-hidden":"true",children:n?"\u2197":"\u2192"})]})]})]},_.title))]},f))]})]})}var og=JSON.parse(JSON.stringify(Oa).replace(/\b(?:Jefit|Zepit|Jepit)\b/g,"Zefit"));function Ba(){let e=H().replace(/\/+$/,""),t=e.startsWith("/en/"),n=e.endsWith("/privacy"),a=t?"title_en":"title",i=t?"content_en":"content",{normal:o,manager:r}=og.privacy,s=t?"Privacy Policy":"\uAC1C\uC778\uC815\uBCF4 \uCC98\uB9AC\uBC29\uCE68",u=t?"Terms of Use":"\uC11C\uBE44\uC2A4 \uC774\uC6A9\uC57D\uAD00",p=t?"/en/content/":"/content/";return c("article",{className:"zf-policies",lang:t?"en":"ko",children:[l(Y,{}),l(te,{pageTitle:n?s:u}),l("div",{className:"page_layout",children:c("div",{className:"zf-policies-body",children:[c("nav",{"aria-label":t?"Website policies":"\uC57D\uAD00 \uBC0F \uC815\uCC45",children:[l("a",{"aria-current":n?"page":void 0,href:p+"privacy",children:s}),l("a",{"aria-current":n?void 0:"page",href:p+"provision",children:u})]}),n?c(Ll,{children:[c("section",{className:"zf-policies-privacy",children:[l("h2",{children:o[a]}),o[i].map((g,b)=>l("p",{children:g},b))]}),c("section",{className:"zf-policies-officer",children:[l("h2",{children:r[a]}),r[i].map((g,b)=>l("div",{children:g.map((h,m)=>l("p",{children:h},m))},b))]})]}):og.use.map((g,b)=>c("section",{children:[l("h2",{children:g[a]}),g[i].map((h,m)=>l("p",{children:h},m))]},b))]})})]})}var Xi=K(F());var Ki=K(F());function Rt({items:e,english:t=!1,compact:n=!1,inPage:a=!1}){let[i,o]=(0,Ki.useState)(null),[r,s]=(0,Ki.useState)(!1);(0,Ki.useEffect)(()=>{let m=window.matchMedia("(prefers-reduced-motion: reduce)"),z=()=>s(m.matches);return z(),m.addEventListener("change",z),()=>m.removeEventListener("change",z)},[]);let u=e.filter(m=>m.image);if(!u.length)return null;let p=i??r,g=Array.from({length:Math.ceil(6/u.length)},()=>u).flat(),b=p?t?"Play partner logos":"\uD30C\uD2B8\uB108 \uB85C\uACE0 \uC7AC\uC0DD":t?"Pause partner logos":"\uD30C\uD2B8\uB108 \uB85C\uACE0 \uC77C\uC2DC\uC815\uC9C0",h={"--zf-partner-count":g.length,"--zf-partner-time":g.length*3.6+"s"};return c("section",{className:"zf-partners"+(n?" zf-partners-small":""),"aria-label":t?"Our partners":"\uD30C\uD2B8\uB108",children:[c("div",{className:"zf-partner-heading",children:[l("h2",{children:"THE PARTNERS"}),l("button",{type:"button","aria-label":b,title:b,onClick:()=>o(!p),children:l("svg",{width:"15",height:"15",viewBox:"0 0 20 20","aria-hidden":"true",children:l("path",{fill:"currentColor",d:p?"M5 2 L18 10 L5 18 Z":"M4 3 H8 V17 H4 Z M12 3 H16 V17 H12 Z"})})})]}),l("a",{className:"zf-partner-window",href:(t?"/en/status":"/status")+(a?"#partners":""),"aria-label":a?t?"Partner directory":"\uD30C\uD2B8\uB108 \uBAA9\uB85D":t?"View partnerships and certifications":"\uC778\uC99D \uBC0F \uD30C\uD2B8\uB108 \uD604\uD669 \uBCF4\uAE30",onClick:a?()=>{let m=document.querySelector("#partners details");m&&(m.open=!0)}:void 0,children:l("div",{className:"zf-partner-track",style:h,"data-state":p?"paused":"running",children:[0,1].map(m=>l("ul",{className:"zf-partner-cycle","aria-hidden":m===1,children:g.map((z,w)=>l("li",{children:l("img",{src:z.image,decoding:"async",alt:m||w>=u.length?"":z.title||""})},w))},m))})})]})}var Yl=[{title:"JW\uC911\uC678\uC81C\uC57D",title_en:"JW Pharmaceutical",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/partner_jw.jpg?t=2024-10-22T00%3A55%3A39.150Z"},{title:"\uC6B0\uC815\uBC14\uC774\uC624",title_en:"WooJung Bio",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/WooJung%20Bio.png"},{title:"Ephyx Neuroscience",title_en:"Ephyx Neuroscience",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/partner_ephy.jpg?t=2024-10-22T00%3A55%3A36.924Z"},{title:"\uC544\uC2A4\uD2B8\uB85C\uC820",title_en:"Astrogen",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/Astrogen.jpg"},{title:"\uACBD\uBD81\uB300\uD559\uAD50",title_en:"Kyungpook National University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-1.KNU.png"},{title:"\uAC15\uC6D0\uB300\uD559\uAD50",title_en:"Kangwon National University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-2.KNU.png"},{title:"\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300\uD559\uAD50",title_en:"Seoul National University of Science and Technology",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-3.SEOUL%20TECH.gif"},{title:"\uACE0\uB824\uB300\uD559\uAD50",title_en:"Korea University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-4.Korea%20Univ.png"},{title:"\uB178\uC2A4\uC6E8\uC2A4\uD134\uB300\uD559\uAD50",title_en:"Northwestern University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-5.Northwestern%20Univ..png"},{title:"\uC9C8\uD658\uBAA8\uB378\uB9C1\uC81C\uBE0C\uB77C\uD53C\uC26C\uC740\uD589",title_en:"Zebrafish Center for Disease Modeling",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-6.ZCDM.jpg"},{title:"\uD55C\uAD6D\uD654\uD559\uC5F0\uAD6C\uC6D0",title_en:"Korea Research Institute of Chemical Technology",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-7.KRICT.png"},{title:"\uB274\uB85C\uBE44\uD2B8\uC0AC\uC774\uC5B8\uC2A4",title_en:"Neurobit Science",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/6.Neuro%20bit%20Science.jpg"},{title:"\uACBD\uC0C1\uBD81\uB3C4\uCCAD",title_en:"Gyeongsangbuk-do",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/7-1.GyeongsangBukDo.png"},{title:"\uB300\uAD6C\uAC00\uD1A8\uB9AD\uB300\uD559\uAD50",title_en:"Daegu Catholic University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/7-2.DCU.jpg"},{title:"\uC2E0\uD14C\uCE74\uBC14\uC774\uC624",title_en:"Syntekabio",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/8.Syntekabio.jpg"},{title:"\uBC30\uB824\uC774\uB178\uBCA0\uC774\uC158",title_en:"BaeRyeo Innovation",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/9.BaeRyeo%20Innovation.png"},{title:"\uC624\uAC00\uB178\uC774\uB4DC\uC0AC\uC774\uC5B8\uC2A4",title_en:"Organoid Sciences",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/10.Organoid%20Science.png"},{title:"\uB78C\uB2E4\uBC14\uC774\uC624\uB85C\uC9C1\uC2A4",title_en:"Lambda Biologics",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/11.Lambda%20Biologics.png"},{title:"GCM Pharma",title_en:"GCM Pharma",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/12.GCMPharma.png"},{title:"\uBC14\uB978\uB3D9\uBB3C\uC758\uB8CC\uC13C\uD130",title_en:"Barun Animal Medical Center",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/13.Barun.png"},{title:"Laima",title_en:"Laima",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/14.Laima.png"},{title:"VITAL 3D TECHNOLOGIES",title_en:"VITAL 3D TECHNOLOGIES",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/15.VITAL%203D%20TECHNOLOGIES.png"},{title:"\uCF00\uC774\uBA54\uB514\uCF10",title_en:"Kmedichem",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/Kmedichem.jpg"},{title:"iQure Pharma",title_en:"iQure Pharma",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/17.iQure.png"},{title:"\uB300\uC6C5\uC81C\uC57D",title_en:"Daewoong Pharmaceutical",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/18.Daewoong%20Pharmaceutical.jpg"}];var qa=[["\uD488\uC9C8\uACBD\uC601\uC2DC\uC2A4\uD15C \uC778\uC99D\uC11C","Quality management system certificate","ISO 9001:2015 \xB7 KOR"],["\uD488\uC9C8\uACBD\uC601\uC2DC\uC2A4\uD15C \uC778\uC99D\uC11C","Quality management system certificate","ISO 9001:2015 \xB7 ENG"],["\uAE30\uC5C5\uBD80\uC124\uC5F0\uAD6C\uC18C \uC778\uC815\uC11C","Corporate research institute","R&D"],["\uC0DD\uCCB4\uC2E0\uD638 \uCE21\uC815 \uC2DC\uC2A4\uD15C","Biosignal measurement system","KR 10-2309516"],["\uB3D9\uBB3C\uC758 \uC0DD\uCCB4\uC2E0\uD638 \uCE21\uC815 \uC7A5\uCE58","Animal biosignal measurement device","KR 10-2475475"],["\uB3D9\uBB3C\uC2E4\uD5D8\uC2DC\uC124 \uB4F1\uB85D\uC99D","Animal research facility registration","MFDS"],["\uBCA4\uCC98\uAE30\uC5C5\uD655\uC778\uC11C","Venture enterprise certificate","KOR"],["\uBCA4\uCC98\uAE30\uC5C5\uD655\uC778\uC11C","Venture enterprise certificate","ENG"]],lg=e=>"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/evidence/certificate"+e+".webp";function Kl(){let e=H().startsWith("/en/"),t=(g,b)=>e?b:g,n=(0,Xi.useRef)(null),[a,i]=(0,Xi.useState)(0),[o,r]=(0,Xi.useState)(!1),s=t("\uC778\uC99D \uBC0F \uD30C\uD2B8\uB108 \uD604\uD669","Certifications & Partners"),u=e?"/en":"",p=g=>{r(!1),i((g+qa.length)%qa.length),n.current&&!n.current.open&&n.current.showModal()};return c("article",{className:"zc-status",lang:e?"en":"ko",children:[l(Y,{}),l(te,{pageTitle:s}),l(ne,{tap:"company"}),c("section",{className:"zc-main",children:[l("h2",{children:t("\uC778\uC99D\xB7\uB4F1\uB85D \uBC0F \uD2B9\uD5C8","Certificates, registrations and patents")}),l("p",{children:t("\uC81C\uD54F\uC758 \uC5F0\uAD6C\uC2DC\uC124\uACFC \uD488\uC9C8\uAD00\uB9AC \uCCB4\uACC4, \uC0DD\uCCB4\uC2E0\uD638 \uCE21\uC815 \uAE30\uC220\uC5D0 \uAD00\uD55C \uBB38\uC11C\uC785\uB2C8\uB2E4.","Explore documents covering our research facilities, quality management and biosignal measurement technology.")}),l("ul",{className:"zc-list",children:qa.map(([g,b,h],m)=>l("li",{children:c("button",{type:"button",onClick:()=>p(m),"aria-label":t(g+" \uD655\uB300 \uBCF4\uAE30 ","View "+b+" ")+h,children:[c("span",{className:"zc-doc",children:[l("img",{alt:"",src:lg(m),loading:"lazy"}),l("span",{"aria-hidden":"true",children:"\uFF0B"})]}),l("b",{children:t(g,b)}),l("small",{children:h})]})},m))})]}),c("dialog",{"aria-labelledby":"zc-title",className:"zc-reader",ref:n,onClick:g=>{g.target===n.current&&n.current?.close()},children:[c("header",{children:[l("button",{"aria-label":t("\uC774\uC804 \uBB38\uC11C","Previous document"),onClick:()=>p(a-1),children:"\u2039"}),c("h2",{id:"zc-title",children:[qa[a][e?1:0]," ",c("small",{children:[a+1," / ",qa.length]})]}),l("button",{"aria-label":t("\uB2E4\uC74C \uBB38\uC11C","Next document"),onClick:()=>p(a+1),children:"\u203A"}),l("button",{onClick:()=>n.current?.close(),"aria-label":t("\uB2EB\uAE30","Close"),children:"\xD7"})]}),l("div",{className:"zc-paper",children:l("button",{type:"button","aria-label":t("\uD655\uB300 \uB610\uB294 \uCD95\uC18C","Toggle zoom"),className:o?"zc-zoom":"",onClick:()=>r(!o),children:l("img",{src:lg(a),alt:qa[a][e?1:0]})})},a)]}),l(Rt,{inPage:!0,items:Yl.map(g=>({image:g.image,title:e?g.title_en:g.title})),english:e}),c("section",{className:"zc-bottom",id:"partners",children:[c("details",{children:[c("summary",{children:[t("\uD30C\uD2B8\uB108 \uAE30\uC5C5 \uBC0F \uAE30\uAD00 \uC804\uCCB4 \uBCF4\uAE30","View all partner companies and institutions")," ",l("span",{children:Yl.length})]}),l("ul",{children:Yl.map(g=>l("li",{children:e?g.title_en:g.title},g.image))})]}),c("a",{href:u+"/#research",children:[t("\uC5F0\uAD6C \uC131\uACFC \uBCF4\uAE30","Explore our research")," \u2192"]})]})]})}var N_="https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/",T_="/content/ai_platform/";function Ha(){let e=H()||"",t=e.startsWith("/en/"),n=t?"/en":"",a=(p,g)=>t?g:p,i=e.replace(/\/+$/,"").endsWith("/NeuroFIT"),o=i?"NeuroFIT AI":"AcuteFIT",r=i?"https://neurofitai.zefit.co.kr/":"https://acutefit.zefit.co.kr/?lang="+(t?"en":"ko"),s=i?{topic:a("\uC2E0\uACBD\uD65C\uC131 \uC608\uCE21\uACFC \uC801\uC751\uC99D \uD0D0\uC0C9","Neuroactivity and indication screening"),lead:a("\uD654\uD569\uBB3C\uC758 \uBD84\uC790\uAD6C\uC870\uB85C \uC2E0\uACBD\uD65C\uC131\uC744 \uC608\uCE21\uD558\uACE0, \uAD00\uB828 \uD45C\uC801\uACFC \uC801\uC751\uC99D \uD6C4\uBCF4\uB97C \uD0D0\uC0C9\uD569\uB2C8\uB2E4. \uC5EC\uB7EC \uD6C4\uBCF4\uBB3C\uC9C8 \uC911 \uC5B4\uB5A4 \uBB3C\uC9C8\uC744 \uBA3C\uC800 \uC2DC\uD5D8\uD560\uC9C0 \uD310\uB2E8\uD558\uB294 \uB370 \uD65C\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Explore potential indications and related targets, and predict neuroactivity from molecular structure. Use these predictions to decide which compounds to test first."),image:"static_CNS_FIT.jpg",features:[[a("\uC2E0\uACBD\uD65C\uC131 \uC608\uCE21","Neuroactivity"),a("\uBD84\uC790\uAD6C\uC870\uB97C \uAC1C\uBCC4 \uC785\uB825\uD558\uAC70\uB098 \uC5D1\uC140\uB85C \uC62C\uB9AC\uBA74 \uBB3C\uC9C8\uBCC4 \uC2E0\uACBD\uD65C\uC131 \uC810\uC218\uB97C \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC810\uC218\uB97C \uBE44\uAD50\uD574 \uBA3C\uC800 \uC2DC\uD5D8\uD560 \uD6C4\uBCF4\uB97C \uACE0\uB985\uB2C8\uB2E4.","Enter a molecular structure or upload a spreadsheet. Compare predicted neuroactivity scores to select candidates for testing.")],[a("\uC801\uC751\uC99D \uD0D0\uC0C9","Indication screening"),a("\uBB3C\uC9C8\uACFC \uAD00\uB828\uC774 \uC788\uC744 \uAC83\uC73C\uB85C \uC608\uCE21\uD55C \uC9C8\uD658\uACFC \uD45C\uC801\uC744 \uD568\uAED8 \uC0B4\uD3B4\uBCF4\uACE0, \uC5B4\uB5A4 \uC9C8\uD658 \uBAA8\uB378\uC5D0\uC11C \uC57D\uD6A8\uB97C \uD655\uC778\uD560\uC9C0 \uAC80\uD1A0\uD569\uB2C8\uB2E4.","Review candidate indications alongside related targets to choose disease models for further study.")],[a("\uD45C\uC801\uACFC \uC791\uC6A9\uAE30\uC804 \uC608\uCE21","Targets and mechanisms"),a("\uBD84\uC790\uAD6C\uC870\uB85C \uC608\uCE21\uD55C \uD45C\uC801 \uD6C4\uBCF4\uB97C \uBC14\uD0D5\uC73C\uB85C \uC791\uC6A9\uAE30\uC804\uC744 \uCD94\uC815\uD569\uB2C8\uB2E4. \uC81C\uBE0C\uB77C\uD53C\uC26C \uD589\uB3D9 \uC2DC\uD5D8\uC744 \uC758\uB8B0\uD558\uBA74 \uAE30\uC874 \uC57D\uBB3C\uACFC \uC2E4\uC81C \uC0DD\uCCB4 \uBC18\uC751\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Use predicted targets to explore possible mechanisms of action. A separate zebrafish study lets you compare observed responses with those of existing drugs.")]],note:a("\uBD84\uC790\uAD6C\uC870\uB97C \uC774\uC6A9\uD55C \uC608\uCE21\uC740 \uBB34\uB8CC\uC785\uB2C8\uB2E4. \uC81C\uBE0C\uB77C\uD53C\uC26C \uD589\uB3D9 \uC2DC\uD5D8\uC744 \uD1B5\uD55C \uBE44\uAD50\xB7\uAC80\uC99D\uC740 \uBCC4\uB3C4 \uC758\uB8B0\uAC00 \uD544\uC694\uD55C \uC720\uB8CC \uC11C\uBE44\uC2A4\uC785\uB2C8\uB2E4.","Structure-based predictions are free. Zebrafish behavioral studies are available separately as a paid service."),question:a("\uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uAE09\uC131\uB3C5\uC131\uB3C4 \uD655\uC778\uD558\uACE0 \uC2F6\uC73C\uC2E0\uAC00\uC694?","Interested in acute toxicity predictions?"),related:"AcuteFIT",otherPath:"AcuteFIT"}:{topic:a("\uAE09\uC131\uB3C5\uC131 \uC608\uCE21\uACFC \uD6C4\uBCF4\uBB3C\uC9C8 \uBE44\uAD50","Acute toxicity and compound comparison"),lead:a("\uBD84\uC790\uAD6C\uC870\uB85C \uC81C\uBE0C\uB77C\uD53C\uC26C\uC640 \uC124\uCE58\uB958\uC758 \uAE09\uC131\uB3C5\uC131\uC744 \uC608\uCE21\uD569\uB2C8\uB2E4. \uC57D\uD6A8\uAC00 \uBE44\uC2B7\uD55C \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uB3C5\uC131\uC744 \uBE44\uAD50\uD558\uACE0, \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2E4\uCE21\uAC12\uC744 \uB354\uD574 \uB7AB\uB4DC\uC758 \uCD5C\uB300\uB0B4\uC57D\uC6A9\uB7C9\uC744 \uCD94\uC815\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Predict acute toxicity in zebrafish and rodents from molecular structure. Compare candidates with similar efficacy and use measured zebrafish data to estimate the maximum tolerated dose in rats."),image:"static_main_img2.jpg",features:[[a("\uC81C\uBE0C\uB77C\uD53C\uC26C \uB3C5\uC131 \uC608\uCE21","Zebrafish toxicity"),a("\uBD84\uC790\uAD6C\uC870\uB97C \uBC14\uD0D5\uC73C\uB85C \uC81C\uBE0C\uB77C\uD53C\uC26C\uC758 \uBC18\uC218\uCE58\uC0AC\uB18D\uB3C4(LC50)\uC640 \uB3C5\uC131 \uAE30\uC900\uB18D\uB3C4(BMC10)\uB97C \uC608\uCE21\uD574 \uBB3C\uC9C8\uBCC4 \uCC28\uC774\uB97C \uBE44\uAD50\uD569\uB2C8\uB2E4.","Compare predicted zebrafish median lethal concentrations (LC50) and benchmark concentrations (BMC10) across compounds.")],[a("\uC124\uCE58\uB958 \uAE09\uC131\uB3C5\uC131 \uBE44\uAD50","Rodent acute toxicity"),a("\uB9C8\uC6B0\uC2A4\uC640 \uB7AB\uB4DC\uC758 \uACBD\uAD6C \uBC18\uC218\uCE58\uC0AC\uB7C9(LD50) \uC608\uCE21\uAC12\uC744 \uAC01\uAC01 \uD655\uC778\uD558\uACE0, \uAC19\uC740 \uBB3C\uC9C8\uC758 \uC608\uCE21 \uACB0\uACFC\uAC00 \uB3D9\uBB3C \uC885\uC5D0 \uB530\uB77C \uC5B4\uB5BB\uAC8C \uB2E4\uB978\uC9C0 \uC0B4\uD3B4\uBD05\uB2C8\uB2E4.","Review predicted oral median lethal doses (LD50) in mice and rats and compare results between species.")],[a("\uCD5C\uB300\uB0B4\uC57D\uC6A9\uB7C9 \uCD94\uC815","Maximum tolerated dose"),a("\uC81C\uD54F\uC774 \uC720\uB8CC \uC2DC\uD5D8\uC5D0\uC11C \uC5BB\uC740 \uC81C\uBE0C\uB77C\uD53C\uC26C LC50 \uC2E4\uCE21\uAC12\uC744 \uACC4\uC815\uC5D0 \uB4F1\uB85D\uD558\uBA74, \uBD84\uC790\uAD6C\uC870\uC640 \uD568\uAED8 \uBD84\uC11D\uD574 \uB7AB\uB4DC\uC758 5\uC77C \uBC18\uBCF5 \uACBD\uAD6C\uD22C\uC5EC \uCD5C\uB300\uB0B4\uC57D\uC6A9\uB7C9(MTD)\uC744 \uCD94\uC815\uD569\uB2C8\uB2E4.","Once Zefit adds measured LC50 results from a paid zebrafish study to your account, AcuteFIT combines them with molecular structure to estimate the five-day oral maximum tolerated dose (MTD) in rats.")]],note:a("\uC608\uCE21\uAC12\uC740 \uD6C4\uBCF4\uBB3C\uC9C8\uC744 \uBE44\uAD50\uD558\uAE30 \uC704\uD55C \uC5F0\uAD6C\uC6A9 \uCC38\uACE0 \uC790\uB8CC\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uC548\uC804\uC131\uC774\uB098 \uD22C\uC5EC\uB7C9\uC744 \uD310\uB2E8\uD558\uB824\uBA74 \uCD94\uAC00 \uAC80\uC99D\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.","These estimates support research and compound comparisons. Safety and dosing decisions require further evidence."),question:a("\uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uC2E0\uACBD\uD65C\uC131\uACFC \uC801\uC751\uC99D\uC774 \uAD81\uAE08\uD558\uC2E0\uAC00\uC694?","Exploring neuroactivity or potential indications?"),related:"NeuroFIT AI",otherPath:"NeuroFIT"},u=a(o+" \uC11C\uBE44\uC2A4 \uBC14\uB85C\uAC00\uAE30","Open "+o);return c("article",{className:"fit-intro",lang:t?"en":"ko","data-product":i?"neuro":"acute",children:[l(pe,{title:o,ko:!t,description:s.lead}),l(Y,{}),l(ne,{tap:"business"}),l("section",{className:"fit-hero","aria-labelledby":"fit-name",children:c("div",{className:"fit-contain",children:[l("div",{className:"fit-photo","aria-hidden":"true",children:l("img",{src:N_+s.image,alt:""})}),c("div",{className:"fit-copy",children:[l("p",{className:"fit-accent",children:s.topic}),l("h1",{id:"fit-name",children:o}),l("p",{className:"fit-lead",children:s.lead}),c("a",{className:"fit-launch",href:r,target:"_blank",rel:"noopener noreferrer","aria-label":u+a(" (\uC0C8 \uD0ED)"," (opens in a new tab)"),children:[u,l("svg",{viewBox:"0 0 24 24",width:"20",height:"20",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none","aria-hidden":"true",children:l("path",{d:"M5 19 19 5M6 5h13v13"})})]})]})]})}),c("section",{className:"fit-contain fit-details","aria-labelledby":"features-title",children:[l("h2",{id:"features-title",children:a("\uC8FC\uC694 \uAE30\uB2A5","Key features")}),l("ul",{children:s.features.map(([p,g],b)=>c("li",{children:[c("div",{className:"fit-index","aria-hidden":"true",children:["0",b+1]}),l("h3",{children:p}),l("p",{children:g})]},p))}),l("p",{className:"fit-note",children:s.note}),c("div",{className:"fit-related",children:[l("p",{children:s.question}),c("a",{href:n+T_+s.otherPath,children:[t?"Explore "+s.related:s.related+" \uC18C\uAC1C \uBCF4\uAE30"," ",l("span",{"aria-hidden":"true",children:"\u2192"})]})]}),c("a",{className:"fit-return",href:n+"/#platforms",children:[l("span",{"aria-hidden":"true",children:"\u2190"})," ",a("AI \uC608\uCE21 \uC11C\uBE44\uC2A4 \uBAA9\uB85D","All AI prediction services")]})]})]})}var Bt=K(F());var Fi=[{ko:"\uC2E4\uD5D8",en:"Experiment",k:"ZAIA\uC5D0\uC11C \uBB3C\uC9C8\uBCC4\uB85C \uB098\uD0C0\uB098\uB294 \uC81C\uBE0C\uB77C\uD53C\uC26C\uC758 \uC0DD\uCCB4 \uBC18\uC751\uC744 \uAC19\uC740 \uAE30\uC900\uC73C\uB85C \uCE21\uC815\uD558\uACE0 \uAE30\uB85D\uD569\uB2C8\uB2E4.",e:"ZAIA measures and records how zebrafish respond to different compounds under consistent conditions.",dk:"ZAIA\uC5D0\uC11C \uC81C\uBE0C\uB77C\uD53C\uC26C\uB97C \uAC19\uC740 \uC870\uAC74\uC73C\uB85C \uCD2C\uC601\uD569\uB2C8\uB2E4. \uC601\uC0C1 \uBD84\uC11D\uC73C\uB85C \uC2DC\uAC04\uC5D0 \uB530\uB978 \uC774\uB3D9 \uAC70\uB9AC\uC640 \uD65C\uB3D9\uB7C9\uC758 \uBCC0\uD654\uB97C \uCE21\uC815\uD569\uB2C8\uB2E4.",de:"ZAIA records zebrafish movements under consistent imaging conditions. Image analysis measures distance traveled and changes in activity."},{ko:"\uD559\uC2B5",en:"Training",k:"ZEREUS\uAC00 \uBB3C\uC9C8\uC758 \uD2B9\uC131\uACFC \uC0DD\uCCB4 \uBC18\uC751 \uC0AC\uC774\uC758 \uAD00\uACC4\uB97C \uD559\uC2B5\uD569\uB2C8\uB2E4.",e:"ZEREUS learns how the properties of a compound relate to biological responses.",dk:"\uD488\uC9C8\uACFC \uC0AC\uC6A9 \uAD8C\uD55C\uC744 \uD655\uC778\uD55C \uB370\uC774\uD130\uB97C \uC120\uBCC4\uD569\uB2C8\uB2E4. ZEREUS\uB294 \uBB3C\uC9C8\uC758 \uD2B9\uC131\uACFC \uC81C\uBE0C\uB77C\uD53C\uC26C\uC758 \uD589\uB3D9 \uBCC0\uD654 \uC0AC\uC774\uC758 \uAD00\uACC4\uB97C \uD559\uC2B5\uD569\uB2C8\uB2E4.",de:"We check data quality and usage permissions. ZEREUS learns how a compound\u2019s properties relate to changes in zebrafish behavior."},{ko:"\uC608\uCE21",en:"Prediction",k:"\uC544\uC9C1 \uC2DC\uD5D8\uD558\uC9C0 \uC54A\uC740 \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uBC18\uC751\uC744 \uC608\uCE21\uD574 \uBA3C\uC800 \uD655\uC778\uD560 \uBB3C\uC9C8\uC744 \uC815\uD569\uB2C8\uB2E4.",e:"Predictions for untested compounds help researchers decide which candidates to examine first.",dk:"\uC0C8 \uD6C4\uBCF4\uBB3C\uC9C8\uC774 \uC81C\uBE0C\uB77C\uD53C\uC26C\uC758 \uD65C\uB3D9\uB7C9\uC5D0 \uC5B4\uB5A4 \uC601\uD5A5\uC744 \uC904\uC9C0 \uC608\uCE21\uD569\uB2C8\uB2E4. \uC774 \uACB0\uACFC\uB97C \uBC14\uD0D5\uC73C\uB85C \uC2DC\uD5D8\uD560 \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD569\uB2C8\uB2E4.",de:"ZEREUS predicts how a new compound might affect activity. Researchers use the prediction to prioritize candidates for testing."},{ko:"\uAC80\uC99D",en:"Validation",k:"\uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uC5D0\uC11C \uC2E4\uC81C\uB85C \uB098\uD0C0\uB09C \uBC18\uC751\uACFC \uC608\uCE21\uC744 \uBE44\uAD50\uD558\uACE0, \uCC28\uC774\uAC00 \uB09C \uC0AC\uB840\uB97C \uBD84\uC11D\uD569\uB2C8\uB2E4.",e:"We compare predicted and observed responses in zebrafish and examine where they differ.",dk:"\uC120\uBCC4\uD55C \uBB3C\uC9C8\uC744 ZAIA\uC5D0\uC11C \uC2DC\uD5D8\uD569\uB2C8\uB2E4. \uC2E4\uC81C \uD65C\uB3D9\uB7C9\uC774 \uC608\uCE21\uACFC \uC5BC\uB9C8\uB098 \uB2EC\uB790\uB294\uC9C0, \uC5B4\uB5A4 \uBB3C\uC9C8\uC5D0\uC11C \uCC28\uC774\uAC00 \uCEF8\uB294\uC9C0 \uD655\uC778\uD569\uB2C8\uB2E4.",de:"ZAIA tests the selected compounds. We compare observed activity with predictions and identify which compounds showed the largest discrepancies."},{ko:"\uC7AC\uD559\uC2B5",en:"Retraining",k:"\uC608\uCE21\uC774 \uBE57\uB098\uAC04 \uC0AC\uB840\uAE4C\uC9C0 \uAC80\uD1A0\uD574 \uD559\uC2B5\uC5D0 \uC801\uD569\uD55C \uB370\uC774\uD130\uB97C \uC120\uBCC4\uD558\uACE0, ZEREUS\uB97C \uB2E4\uC2DC \uD559\uC2B5\uC2DC\uD0B5\uB2C8\uB2E4.",e:"We review discrepancies and retrain ZEREUS on data checked for quality and cleared for training.",dk:"\uC0C8\uB85C \uD655\uBCF4\uD55C \uCE21\uC815\uAC12 \uC911 \uD559\uC2B5\uC5D0 \uC801\uD569\uD55C \uB370\uC774\uD130\uB97C \uBC18\uC601\uD574 \uBAA8\uB378\uC744 \uAC1C\uC120\uD569\uB2C8\uB2E4. \uAC1C\uC120\uD55C \uBAA8\uB378\uC758 \uC608\uCE21\uC740 \uB2E4\uC74C \uC2DC\uD5D8\uC5D0\uC11C \uD655\uC778\uD560 \uBB3C\uC9C8\uC744 \uC815\uD558\uB294 \uB370 \uC4F0\uC785\uB2C8\uB2E4.",de:"We update ZEREUS with eligible measurements from the study. The updated model helps select compounds for the next round of experiments."}],rg=e=>e*Math.PI/180,Za=(e,t=192)=>[270+t*Math.sin(rg(e)),264-t*Math.cos(rg(e))].map(n=>Math.round(n*1e3)/1e3),E_=Fi.map((e,t)=>{let n=t*72,[a,i]=Za(n),o=Za(n+20),r=n+52,s=Za(r-4);return{x:a,y:i,path:"M "+o.join(" ")+" A 192 192 0 0 1 "+s.join(" "),arrow:[Za(r),Za(r-5,181),Za(r-5,203)].map(u=>u.join(",")).join(" ")}});function C_(e){return(e+1)%Fi.length}function Ji({english:e=!1,example:t=!1}){let n=(h,m)=>e?m:h,[a,i]=(0,Bt.useState)(0),[o,r]=(0,Bt.useState)(!1),[s,u]=(0,Bt.useState)(!1),p=(0,Bt.useRef)(null),g=t?"flywheel-example":"flywheel-home";(0,Bt.useEffect)(()=>{let h=window.matchMedia("(prefers-reduced-motion: reduce)"),m=()=>r(!h.matches);m(),h.addEventListener("change",m);let z=typeof IntersectionObserver>"u"?null:new IntersectionObserver(([w])=>u(w.isIntersecting),{threshold:.05});return z&&p.current?z.observe(p.current):u(!0),()=>{z?.disconnect(),h.removeEventListener("change",m)}},[]),(0,Bt.useEffect)(()=>{if(!o||!s)return;let h=window.setInterval(()=>i(C_),4200);return()=>window.clearInterval(h)},[o,s]);let b=h=>{i(h),r(!1)};return c("div",{ref:p,className:"zfw"+(t?" zfw-example":""),lang:e?"en":"ko","data-flywheel":t?"example":"overview",children:[c("div",{className:"zfw-head",children:[l("div",{className:"zfw-kicker",children:t?n("\uC81C\uBE0C\uB77C\uD53C\uC26C \uD589\uB3D9 \uBD84\uC11D \uC608\uC2DC","ZEBRAFISH BEHAVIOR STUDY"):n("ZAIA \xD7 ZEREUS","ZAIA \xD7 ZEREUS")}),l("h2",{id:g+"-title",children:t?n("\uC2E4\uD5D8 \uB370\uC774\uD130\uAC00 \uB2E4\uC74C \uC608\uCE21\uC744 \uC5B4\uB5BB\uAC8C \uBC14\uAFC0\uAE4C\uC694?","How does each study inform the next prediction?"):n("\uC2E4\uD5D8\uACFC \uAC80\uC99D\uC744 \uBC18\uBCF5\uD574 AI \uC608\uCE21\uB825\uC744 \uB192\uC785\uB2C8\uB2E4","Improving AI predictions with each round of testing")}),l("p",{children:t?n("\uB450 \uBB3C\uC9C8\uC5D0 \uB178\uCD9C\uB41C \uC81C\uBE0C\uB77C\uD53C\uC26C\uC758 \uC6C0\uC9C1\uC784\uC774 \uB2E4\uB974\uB2E4\uBA74 \uBB3C\uC9C8\uC758 \uC601\uD5A5\uC77C\uAE4C\uC694, \uCD2C\uC601 \uC870\uAC74\uC758 \uCC28\uC774\uC77C\uAE4C\uC694? \uC81C\uD54F\uC740 \uAD00\uCC30 \uC870\uAC74\uC744 \uC77C\uC815\uD558\uAC8C \uC720\uC9C0\uD574 \uBB3C\uC9C8\uC5D0 \uB530\uB978 \uBC18\uC751 \uCC28\uC774\uB97C \uBE44\uAD50\uD569\uB2C8\uB2E4.","If zebrafish move differently after exposure to two compounds, is it the compound or the imaging conditions? We keep observation conditions consistent so researchers can compare the effects of each compound."):n("\uC0DD\uCCB4 \uB370\uC774\uD130 \uC0DD\uC0B0 \uC790\uB3D9\uD654 \uD30C\uC6B4\uB354\uB9AC ZAIA(\uC790\uC774\uC544)\uB294 \uD1B5\uD569 AI \uC608\uCE21 \uC2DC\uC2A4\uD15C ZEREUS(\uC81C\uB808\uC6B0\uC2A4)\uC5D0 \uD559\uC2B5 \uB370\uC774\uD130\uB97C \uAFB8\uC900\uD788 \uACF5\uAE09\uD569\uB2C8\uB2E4. ZAIA\uC5D0\uC11C \uC608\uCE21\uC744 \uAC80\uC99D\uD560 \uB54C\uB9C8\uB2E4 \uC0C8\uB85C\uC6B4 \uC2E4\uD5D8 \uB370\uC774\uD130\uAC00 \uC313\uC785\uB2C8\uB2E4. \uC774 \uB370\uC774\uD130\uB85C ZEREUS\uB97C \uB2E4\uC2DC \uD559\uC2B5\uC2DC\uD0A4\uB294 \uACFC\uC815\uC774 \uC81C\uD54F\uC758 \uB370\uC774\uD130 \uD50C\uB77C\uC774\uD720\uC785\uB2C8\uB2E4.","ZAIA, our automated biological data foundry, supplies training data to ZEREUS, our integrated AI prediction system. We test its predictions in ZAIA and feed the results back into training. This is our data flywheel.")})]}),c("div",{className:"zfw-layout",children:[c("div",{className:"zfw-graphic",children:[c("svg",{className:"zfw-wheel",viewBox:"0 0 540 492","aria-hidden":"true",focusable:"false",xmlns:"http://www.w3.org/2000/svg",children:[c("defs",{children:[c("linearGradient",{id:g+"-deep",x1:"0",y1:"0",x2:".9",y2:"1",children:[l("stop",{stopColor:"#164e91"}),l("stop",{offset:"1",stopColor:"#082c56"})]}),c("linearGradient",{id:g+"-blue",x1:"0",y1:"0",x2:".8",y2:"1",children:[l("stop",{stopColor:"#127cc0"}),l("stop",{offset:"1",stopColor:"#13589e"})]})]}),l("circle",{cx:"270",cy:"264",r:"192",fill:"none",stroke:"#dfebf6",strokeWidth:"13"}),l("circle",{cx:"270",cy:"264",r:"118",fill:"none",stroke:"#bbd4ea",strokeWidth:"2",strokeDasharray:"2 7"}),l("circle",{cx:"270",cy:"264",r:"103",fill:"#d4e6f5"}),l("circle",{cx:"270",cy:"264",r:"95",fill:"url(#"+g+"-deep)"}),c("g",{textAnchor:"middle",fontFamily:"inherit",children:[l("text",{x:"270",y:"222",fill:"#a4def9",letterSpacing:"1.15",fontSize:"12",fontWeight:"600",children:"DATA FLYWHEEL"}),l("text",{x:"270",y:"252",fill:"#fff",fontSize:"25",letterSpacing:"1.3",fontWeight:"750",children:"ZAIA"}),l("text",{x:"270",y:"275",fill:"#8ad9ff",fontSize:"23",fontWeight:"500",children:"\xD7"}),l("text",{x:"270",y:"303",fill:"#fff",fontSize:"25",letterSpacing:".8",fontWeight:"750",children:"ZEREUS"})]}),E_.map(({path:h,arrow:m,x:z,y:w},A)=>{let d=A===a,f=d?"#087ab9":"#799fc8";return c("g",{"data-arc":A+1,children:[l("path",{d:h,stroke:f,strokeWidth:d?6:4,strokeLinecap:"round",fill:"none"}),l("polygon",{points:m,fill:f}),c("g",{transform:"translate("+z+" "+w+")",textAnchor:"middle",className:"zfw-hotspot",onClick:()=>b(A),children:[l("circle",{r:"64",fill:d?"#d4e9fb":"#e8f1f9"}),l("circle",{r:"57",stroke:d?"#1b65ac":"#9cbddd",strokeWidth:"1.6",fill:d?"url(#"+g+"-blue)":"white"}),l("text",{y:"-10",fontFamily:"inherit",fontSize:"16",fontWeight:"650",fill:d?"#d3f0ff":"#3479b4",children:"0"+(A+1)}),l("text",{y:"19",fontFamily:"inherit",fontSize:e?16.7:23,fontWeight:"700",fill:d?"#fff":"#173d68",children:n(Fi[A].ko,Fi[A].en)})]})]},A)})]}),c("button",{type:"button",className:"zfw-player",onClick:()=>r(!o),"aria-controls":g+"-stages",children:[l("svg",{width:"13",height:"13",viewBox:"0 0 16 16","aria-hidden":"true",children:l("path",{fill:"currentColor",d:o?"M3 2H6.5V14H3ZM9.5 2H13V14H9.5Z":"M3 1L15 8L3 15Z"})}),o?n("\uC21C\uD658 \uC77C\uC2DC\uC815\uC9C0","Pause cycle"):n("\uC790\uB3D9 \uC21C\uD658 \uC2DC\uC791","Play cycle")]})]}),l("ol",{className:"zfw-stages",id:g+"-stages","aria-labelledby":g+"-title",children:Fi.map((h,m)=>l("li",{"data-stage":m+1,children:c("button",{type:"button","aria-pressed":a===m,onClick:()=>b(m),children:[l("span",{className:"zfw-num","aria-hidden":"true",children:"0"+(m+1)}),c("span",{className:"zfw-detail",children:[c("strong",{children:[n(h.ko,h.en),l("small",{className:"zfw-owner",children:m===0||m===3?"ZAIA":"ZEREUS"})]}),l("span",{children:t?n(h.dk,h.de):n(h.k,h.e)})]})]})},h.en))})]}),c("div",{className:"zfw-feedback",children:[l("svg",{"aria-hidden":"true",viewBox:"0 0 26 26",width:"25",height:"25",fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round",children:l("path",{d:"M4 10a9 9 0 0 1 15-4l2 2m0-6v6h-6M22 16a9 9 0 0 1-15 4l-2-2m0 6v-6h6"})}),l("p",{children:t?n("\uC608\uCE21\uC774 \uBE57\uB098\uAC04 \uC0AC\uB840\uB294 \uBAA8\uB378\uC774 \uC5B4\uB5A4 \uBC18\uC751\uC744 \uB193\uCCE4\uB294\uC9C0 \uC54C\uB824 \uC90D\uB2C8\uB2E4. \uC774 \uCC28\uC774\uB97C \uBD84\uC11D\uD558\uACE0 \uC0C8 \uB370\uC774\uD130\uB97C \uD559\uC2B5\uC5D0 \uBC18\uC601\uD558\uB294 \uACFC\uC815\uC744 \uBC18\uBCF5\uD574 ZEREUS\uC758 \uC608\uCE21\uB825\uC744 \uAFB8\uC900\uD788 \uB192\uC5EC \uAC11\uB2C8\uB2E4.","Missed predictions reveal which responses the model failed to capture. Repeatedly analyzing these gaps and incorporating new observations into training helps improve ZEREUS over time."):n("\uC7AC\uD559\uC2B5\uD55C ZEREUS\uC758 \uC608\uCE21\uC744 \uBC14\uD0D5\uC73C\uB85C \uB2E4\uC74C \uC2E4\uD5D8\uC5D0\uC11C \uD655\uC778\uD560 \uBB3C\uC9C8\uC744 \uACE0\uB985\uB2C8\uB2E4. \uC774 \uC21C\uD658\uC744 \uBC18\uBCF5\uD558\uBA70 \uC608\uCE21\uACFC \uC2E4\uCE21\uC758 \uCC28\uC774\uB97C \uC904\uC774\uACE0, \uC0C8\uB85C\uC6B4 \uD6C4\uBCF4\uBB3C\uC9C8\uC5D0 \uB300\uD55C \uC608\uCE21\uB825\uC744 \uAFB8\uC900\uD788 \uB192\uC5EC \uAC11\uB2C8\uB2E4.","The updated model suggests which compounds to test next. Each round gives researchers more evidence about where predictions fell short and how to improve them.")})]})]})}var sg=()=>{},je=()=>[!1,sg],cg=()=>sg;var Hn=K(F());var ug={hero:{eyebrow:"DATA FLYWHEEL",eyebrow_en:"DATA FLYWHEEL",title_line1:"\uC2E4\uD5D8 \uB370\uC774\uD130\uB85C \uC608\uCE21\uD558\uACE0",title_line1_en:"Learning from experiments,",title_line2:"\uAC80\uC99D \uACB0\uACFC\uB85C \uB2E4\uC2DC \uBC30\uC6C1\uB2C8\uB2E4",title_line2_en:"improving through validation",lead:"자동화 바이오 파운더리 ZAIA에서 제브라피쉬의 생체 반응을 측정합니다.\nZEREUS의 예측과 실제 시험 결과를 비교하고, 그 차이를 다음 학습에 반영합니다.",lead_en:"Our automated biofoundry, ZAIA, measures how zebrafish respond to compounds.\nWe compare ZEREUS predictions with the observed responses and use the differences to refine the model.",cta_primary:"\uB370\uC774\uD130 \uC0DD\uC0B0 \uACFC\uC815",cta_primary_en:"Data generation"},workflow:{tag:"ZAIA",tag_en:"ZAIA",title:"\uC0DD\uCCB4 \uB370\uC774\uD130\uAC00 \uB04A\uC784\uC5C6\uC774 \uC19F\uB294 \uC0D8, \uC790\uC774\uC544",title_en:"ZAIA, a continuous source of biological data",desc:`ZAIA(\uC790\uC774\uC544)\uB294 \uC81C\uD54F(ZEFIT)\uC758 Z\uC640 \uADF8\uB9AC\uC2A4 \uC2E0\uD654 \uC18D \uC0D8\uC758 \uC694\uC815 \uB098\uC774\uC544\uB370\uC2A4\uC5D0\uC11C \uB530\uC628 \uC774\uB984\uC785\uB2C8\uB2E4. \uC0D8\uC5D0\uC11C \uBB3C\uC774 \uC19F\uB4EF, ZEREUS\uC5D0 \uC0DD\uCCB4 \uB370\uC774\uD130\uB97C \uAFB8\uC900\uD788 \uACF5\uAE09\uD55C\uB2E4\uB294 \uC758\uBBF8\uB97C \uB2F4\uC558\uC2B5\uB2C8\uB2E4.
\uC2DC\uB8CC \uAD00\uB9AC\uBD80\uD130 \uC601\uC0C1 \uBD84\uC11D\uAE4C\uC9C0 \uC5EC\uC12F \uB2E8\uACC4\uB97C \uC790\uB3D9\uD654\uD574 \uAC19\uC740 \uAE30\uC900\uC73C\uB85C \uC0DD\uCCB4 \uBC18\uC751\uC744 \uAE30\uB85D\uD569\uB2C8\uB2E4.`,desc_en:`ZAIA pairs the Z in ZEFIT with a name inspired by the Naiads, the nymphs of springs and streams in Greek mythology. Like a spring, ZAIA supplies a steady flow of biological data to ZEREUS.
Six automated steps, from sample handling to image analysis, keep measurements consistent across compounds.`,steps:[{title:"\uC0D8\uD50C \uBC30\uC591\xB7\uC720\uC9C0",title_en:"Sample Culture & Maintenance",desc:"\uBC00\uD3D0\uD615 \uBC30\uC591\uAE30\uB85C \uD658\uACBD \uBCC0\uD654\uC640 \uC624\uC5FC \uC704\uD5D8\uC744 \uC904\uC785\uB2C8\uB2E4.",desc_en:"An enclosed incubator helps limit environmental fluctuations and contamination risks."},{title:"\uC790\uB3D9 \uC774\uC1A1",title_en:"Automated Loading & Transport",desc:"\uC720\uCCB4\uAD00\uC73C\uB85C \uC2DC\uB8CC\uB97C \uCD2C\uC601 \uC704\uCE58\uAE4C\uC9C0 \uC62E\uAE41\uB2C8\uB2E4.",desc_en:`Tube-based fluidic transport rapidly moves samples between workflow stages without
manual handling.`},{title:"\uC790\uB3D9 \uCD2C\uC601",title_en:"Imaging",desc:"\uAD11\uC6D0\uACFC \uCD08\uC810\uC744 \uC870\uC808\uD574 \uC77C\uC815\uD55C \uC870\uAC74\uC5D0\uC11C \uCD2C\uC601\uD569\uB2C8\uB2E4.",desc_en:"A precision stage, multi-wavelength light source and autofocus support image acquisition."},{title:"\uC57D\uBB3C \uCC98\uB9AC",title_en:"Compound Treatment",desc:"\uC601\uC0C1\uC73C\uB85C \uC2DC\uB8CC\uC758 \uC704\uCE58\uB97C \uD655\uC778\uD558\uACE0 \uC8FC\uC785 \uC7A5\uCE58\uB97C \uC81C\uC5B4\uD569\uB2C8\uB2E4.",desc_en:"Computer vision locates the sample and guides the injector."},{title:"\uC790\uB3D9 \uD68C\uC218\xB7\uC7AC\uBC30\uC591",title_en:`Automated Recovery &
Re-culture`,desc:"\uCD2C\uC601\uC744 \uB9C8\uCE5C \uC2DC\uB8CC\uB97C \uBC30\uC591\uAE30\uB85C \uB3CC\uB824\uBCF4\uB0B4 \uAC19\uC740 \uC2DC\uB8CC\uB97C \uC5EC\uB7EC \uC2DC\uC810\uC5D0 \uAD00\uCC30\uD569\uB2C8\uB2E4.",desc_en:"Samples return to culture for repeat imaging over time."},{title:"AI \uC601\uC0C1 \uBD84\uC11D",title_en:"AI Image Analysis",desc:"\uC601\uC0C1\uC5D0\uC11C \uC2DC\uB8CC\uB97C \uC778\uC2DD\uD558\uACE0 \uCD94\uC801\uD574 \uC2DC\uAC04\uC5D0 \uB530\uB978 \uBCC0\uD654\uB97C \uC815\uB7C9\uD654\uD569\uB2C8\uB2E4.",desc_en:"Image analysis detects and tracks samples to measure changes over time."}]},modules:{tag:"INSIDE ZAIA",tag_en:"INSIDE ZAIA",title:"\uC77C\uAD00\uB41C \uB370\uC774\uD130\uB97C \uB9CC\uB4DC\uB294 \uB450 \uAC00\uC9C0 \uAE30\uC220",title_en:"Two technologies for consistent measurements",desc:"\uAC19\uC740 \uBB3C\uC9C8\uB3C4 \uAD00\uCC30 \uC870\uAC74\uC774 \uB2EC\uB77C\uC9C0\uBA74 \uACB0\uACFC\uAC00 \uB2EC\uB77C\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4. ZAIA\uB294 \uC2DC\uB8CC\uC758 \uC704\uCE58\uC640 \uCD2C\uC601 \uC870\uAC74\uC744 \uC77C\uC815\uD558\uAC8C \uC720\uC9C0\uD574 \uBB3C\uC9C8 \uAC04 \uCC28\uC774\uB97C \uBE44\uAD50\uD569\uB2C8\uB2E4.",desc_en:"Observation conditions can affect results. ZAIA controls sample position and imaging conditions so researchers can compare responses across compounds.",cards:[{eyebrow:"01 \xB7 \uC704\uCE58 \uC81C\uC5B4",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/lab_dx/01.png",alt:"ZAIA \uB0B4\uBD80\uC758 \uD604\uBBF8\uACBD\uACFC \uC815\uBC00 \uC8FC\uC785\uBD80",alt_en:"Microscope and precision injector inside ZAIA",title:"\uC2DC\uB8CC \uC704\uCE58 \uC778\uC2DD\uACFC \uC815\uBC00 \uC81C\uC5B4",title_en:"Image-guided positioning",desc:"\uCE74\uBA54\uB77C\uAC00 \uC2DC\uB8CC\uC758 \uC704\uCE58\uB97C \uCD94\uC801\uD569\uB2C8\uB2E4. \uB85C\uBD07\uACFC \uD604\uBBF8\uACBD\uC774 \uC601\uC0C1\uC5D0 \uB9DE\uCDB0 \uC6C0\uC9C1\uC5EC \uC791\uC5C5\uC790\uC5D0 \uB530\uB77C \uC0DD\uAE38 \uC218 \uC788\uB294 \uCC28\uC774\uB97C \uC904\uC785\uB2C8\uB2E4.",desc_en:"Computer vision tracks sample positions. Coordinated robotics and optics help reduce variation between operators.",eyebrow_en:"01 \xB7 POSITIONING"},{eyebrow:"02 \xB7 \uC601\uC0C1 \uAE30\uB85D",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/lab_dx/02.png",alt:"\uC2DC\uB8CC \uC774\uC1A1\uACFC \uCD2C\uC601\uC744 \uC790\uB3D9\uD654\uD55C ZAIA \uB0B4\uBD80 \uC2DC\uC2A4\uD15C",alt_en:"Automated transport and imaging inside ZAIA",title:"\uC790\uB3D9 \uC774\uC1A1\uACFC \uBC18\uBCF5 \uCD2C\uC601",title_en:"Automated transport and repeat imaging",desc:"\uC2DC\uB8CC\uB97C \uCD2C\uC601\uD55C \uB4A4 \uC790\uB3D9\uC73C\uB85C \uD68C\uC218\uD569\uB2C8\uB2E4. \uAC19\uC740 \uC2DC\uB8CC\uB97C \uC5EC\uB7EC \uC2DC\uC810\uC5D0 \uB2E4\uC2DC \uAD00\uCC30\uD574 \uC2DC\uAC04\uC774 \uC9C0\uB098\uBA74\uC11C \uC0DD\uCCB4 \uBC18\uC751\uC774 \uC5B4\uB5BB\uAC8C \uBCC0\uD558\uB294\uC9C0 \uD655\uC778\uD569\uB2C8\uB2E4.",desc_en:"ZAIA returns samples after imaging. Repeated observations of the same sample show how responses change over time.",eyebrow_en:"02 \xB7 IMAGING"}]},arch:{tag:"ZAIA \xD7 ZEREUS",tag_en:"ZAIA \xD7 ZEREUS",title_line1:"\uC2E4\uD5D8 \uC601\uC0C1\uC774",title_line1_en:"From recorded images",title_line2:"AI \uD559\uC2B5 \uB370\uC774\uD130\uAC00 \uB418\uAE30\uAE4C\uC9C0",title_line2_en:"to AI training data",desc:"ZAIA\uAC00 \uAE30\uB85D\uD55C \uC601\uC0C1\uC5D0\uC11C \uC0DD\uCCB4 \uBC18\uC751\uC744 \uC218\uCE58\uB85C \uCD94\uCD9C\uD569\uB2C8\uB2E4. \uD488\uC9C8\uACFC \uC0AC\uC6A9 \uAD8C\uD55C\uC744 \uD655\uC778\uD55C \uB370\uC774\uD130\uAC00 ZEREUS\uC758 \uD559\uC2B5\uC5D0 \uC4F0\uC785\uB2C8\uB2E4.",desc_en:"Measurements derived from ZAIA images are checked for quality and permission before they enter ZEREUS training.",layers:[{badge:"LAYER 01",title:"\uC2E4\uD5D8 \uC790\uB3D9\uD654",title_en:"Experiment automation",desc:"\uC2DC\uB8CC\uC758 \uC774\uC1A1\uACFC \uCD2C\uC601\uC744 \uC5F0\uB3D9\uD574 \uC77C\uC815\uD55C \uC870\uAC74\uC5D0\uC11C \uC601\uC0C1\uC744 \uAE30\uB85D\uD569\uB2C8\uB2E4.",desc_en:"Coordinated sample transport and imaging keep recording conditions consistent.",items:["\uC2DC\uB8CC \uC774\uC1A1\uACFC \uD68C\uC218","\uCD08\uC810 \uC790\uB3D9 \uC870\uC808","\uC2DC\uAC04\uC5D0 \uB530\uB978 \uBC18\uBCF5 \uCD2C\uC601"],items_en:["Transport and recovery","Automatic focus","Repeat imaging over time"]},{badge:"LAYER 02",title:"\uC601\uC0C1 \uC815\uB7C9 \uBD84\uC11D",title_en:"Quantitative image analysis",desc:"\uD604\uBBF8\uACBD\uC73C\uB85C \uCD2C\uC601\uD55C \uC601\uC0C1\uC5D0\uC11C \uC81C\uBE0C\uB77C\uD53C\uC26C\uC758 \uD615\uD0DC, \uC7A5\uAE30\uC758 \uBCC0\uD654, \uD615\uAD11 \uC2E0\uD638, \uD589\uB3D9\uC744 \uAC1C\uCCB4\uBCC4\uB85C \uC815\uB7C9\uD654\uD569\uB2C8\uB2E4.",desc_en:"We analyze microscope images and videos to quantify body shape, changes in organs, fluorescence signals and behavior in individual zebrafish.",items:["\uAC1C\uCCB4\uC758 \uD615\uD0DC\uC640 \uC7A5\uAE30 \uBCC0\uD654 \uBD84\uC11D","\uD615\uAD11 \uC2E0\uD638\uC758 \uC138\uAE30 \uCE21\uC815","\uC774\uB3D9 \uAC70\uB9AC\uC640 \uD65C\uB3D9\uB7C9 \uCE21\uC815"],items_en:["Body shape and organ changes","Fluorescence intensity","Distance traveled and activity levels"]},{badge:"LAYER 03",title:"\uD559\uC2B5\uACFC \uAC80\uC99D",title_en:"Training and validation",desc:"ZEREUS\uC758 \uD559\uC2B5\uC5D0 \uC4F8 \uC790\uB8CC\uB97C \uC120\uBCC4\uD558\uACE0, \uC608\uCE21 \uACB0\uACFC\uB97C \uC2E4\uCE21 \uB370\uC774\uD130\uC640 \uBE44\uAD50\uD569\uB2C8\uB2E4.",desc_en:"We select data for training ZEREUS and compare its predictions with measured responses.",items:["\uB370\uC774\uD130 \uD488\uC9C8 \uAC80\uD1A0","\uC608\uCE21 \uC624\uCC28 \uBD84\uC11D","\uAC80\uC99D \uB370\uC774\uD130 \uC120\uBCC4\uACFC \uC7AC\uD559\uC2B5"],items_en:["Quality review","Prediction error analysis","Data selection and retraining"]}]},orch:{tag:"ZAIA",tag_en:"ZAIA",title_line1:"\uD558\uB098\uC758 \uD30C\uC6B4\uB354\uB9AC\uC5D0\uC11C",title_line1_en:"Continuous observation",title_line2:"\uC0DD\uCCB4 \uBC18\uC751\uC744 \uC5F0\uC18D\uC73C\uB85C \uAD00\uCC30\uD569\uB2C8\uB2E4",title_line2_en:"in one integrated foundry",desc:"\uBC30\uC591\uAE30\uC640 \uB85C\uBD07, \uD604\uBBF8\uACBD\uC774 \uC5F0\uB3D9\uB3FC \uBC18\uBCF5 \uAD00\uCC30\uACFC \uB370\uC774\uD130 \uC0DD\uC0B0\uC774 \uC774\uC5B4\uC9D1\uB2C8\uB2E4.",desc_en:"Coordinated incubation, robotics and microscopy support repeated observations and data collection.",nodes:{incubator:"\uBC30\uC591\uAE30",incubator_en:"Incubator",microscope:"\uD604\uBBF8\uACBD",microscope_en:"Microscope",liquid_handler:"\uB9AC\uD034\uB4DC \uD578\uB4E4\uB7EC",liquid_handler_en:"Liquid Handler",robot_arm:"\uB85C\uBD07",robot_arm_en:"Robot Arm",center_sub:"\uD1B5\uD569 \uC81C\uC5B4",center_sub_en:"Control"}},cta:{title_line1:"\uC5B4\uB5A4 \uC0DD\uCCB4 \uBC18\uC751\uC744",title_line1_en:"Which responses",title_line2:"\uD655\uC778\uD558\uACE0 \uC2F6\uC73C\uC2E0\uAC00\uC694?",title_line2_en:"would you like to study?",desc:"\uC5F0\uAD6C \uBAA9\uC801\uC5D0 \uB9DE\uB294 \uB370\uC774\uD130 \uC0DD\uC0B0\uACFC AI \uC608\uCE21, \uC81C\uBE0C\uB77C\uD53C\uC26C \uAC80\uC99D \uBC29\uBC95\uC744 \uD568\uAED8 \uAC80\uD1A0\uD569\uB2C8\uB2E4.",desc_en:"Talk with our team about data generation, AI predictions and zebrafish studies for your research question.",cta_primary:"\uC2DC\uD5D8 \uBB38\uC758\uD558\uAE30",cta_primary_en:"Discuss a study"}},k_=async()=>({ok:!0,json:async()=>ug});function ZefitZereusSection({english}) {
 const tr=(ko,en)=>english?en:ko;
 const icon=d=>l("svg",{"aria-hidden":true,viewBox:"0 0 32 32",width:34,height:34,fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:l("path",{d})});
 function node(iconData,name,detail){
  return c("div",{className:"zr-node",children:[icon(iconData),c("div",{children:[l("strong",{children:name}),l("span",{children:detail})]})]})
 }
 const join=(out)=>c("svg",{className:"zr-link","aria-hidden":true,viewBox:"0 0 100 200",preserveAspectRatio:"none",fill:"none",stroke:out?"#3787c2":"#349c9c",strokeWidth:2.2,strokeLinecap:"round",strokeLinejoin:"round",children:[
  l("path",{d:out?"M0 100C50 100 35 45 82 45H96M0 100C50 100 35 155 82 155H96":"M0 45C52 45 32 100 84 100H96M0 155C52 155 32 100 84 100",vectorEffect:"non-scaling-stroke"}),
  l("path",{d:out?"M85 39L97 45L85 51 M85 149L97 155L85 161":"M85 94L97 100L85 106",vectorEffect:"non-scaling-stroke"})]});
 return l("section",{id:"zereus-ai","aria-labelledby":"zr-heading",children:c("div",{className:"container",children:[
   l("h2",{id:"zr-heading",children:tr("ZEREUS의 학습과 예측","How ZEREUS learns and predicts")}),
   l("p",{className:"zr-intro",children:tr("ZEREUS는 임상 데이터와 제브라피쉬 시험 데이터를 함께 학습해 약물의 효력과 독성을 예측하는 통합 AI 시스템입니다.","ZEREUS is an integrated AI system that learns from both clinical data and zebrafish test data to predict drug efficacy and toxicity.")}),
   c("div",{className:"zr-figure",children:[
    c("div",{className:"zr-input",children:[
      node("M11 6H7a2 2 0 0 0-2 2v19a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-4 M11 4h10v5H11z M9 19h4l2-5 3 10 2-5h3",tr("임상 데이터","Clinical data"),tr("사람에게서 관찰한 약물 반응","Drug responses observed in people")),
      node("M2 16Q9 6 20 12L26 15L30 12L29 16L30 20L26 17L20 19Q14 20 11 22Q5 22 2 16Z M11 11Q15 15 11 21 M8 15a1 1 0 1 0 .01 0 M14 16h10",tr("제브라피쉬 시험 데이터","Zebrafish test data"),tr("ZAIA가 측정한 치어의 생체 반응","Larval responses measured by ZAIA"))]}),
    join(false),
    c("div",{className:"zr-core",children:[l("strong",{children:"ZEREUS"}),l("span",{children:tr("통합 학습","Joint training")})]}),
    join(true),
    c("div",{className:"zr-output",children:[
      node("M27 16a11 11 0 1 1-11-11M22 16a6 6 0 1 1-6-6M16 16L28 4M22 5v5h5",tr("효력 예측","Efficacy prediction"),tr("기대하는 효과가 나타날까?","Could the drug have the intended effect?")),
      node("M16 3Q21 7 27 7V15Q27 24 16 29Q5 24 5 15V7Q11 7 16 3Z M16 10v7 M16 21v.5",tr("독성 예측","Toxicity prediction"),tr("유해한 반응이 나타날까?","Could the drug cause harm?"))]})
   ]})
 ]})})
}
function Xl(){let t=!!H()?.includes("/en"),n=(d,f)=>t?f:d,a=t?"/en":"",i=n("ZAIA \xD7 ZEREUS","ZAIA \xD7 ZEREUS"),[,o]=je(!1),[r,s]=(0,Hn.useState)(ug),u=(0,Hn.useRef)(null),p=(d,f)=>d?t?d[`${f}_en`]??d[f]??"":d[f]??"":"";(0,Hn.useEffect)(()=>{k_("/data/lab_dx.json").then(d=>{if(!d.ok)throw new Error("Network response was not ok");return d.json()}).then(d=>s(d)).catch(d=>console.error("Fetch error:",d)).finally(()=>o(!1))},[]),(0,Hn.useEffect)(()=>{if(!u.current)return;if(!("IntersectionObserver"in window)){u.current.querySelectorAll(".reveal").forEach(_=>_.classList.add("in"));return}let d=u.current.querySelectorAll(".reveal"),f=new IntersectionObserver(_=>{_.forEach(v=>{v.isIntersecting&&v.target.classList.add("in")})},{threshold:.12});return d.forEach(_=>f.observe(_)),()=>f.disconnect()},[r]);let g=[c("svg",{className:"icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[l("path",{d:"M6 2v6a6 6 0 0 0 12 0V2"}),l("path",{d:"M6 2h12"}),l("path",{d:"M9 22h6"}),l("path",{d:"M12 14v8"})]},"w0"),c("svg",{className:"icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[l("path",{d:"M3 12h13"}),l("path",{d:"M16 6l6 6-6 6"}),l("circle",{cx:"6",cy:"12",r:"2"})]},"w1"),c("svg",{className:"icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[l("circle",{cx:"11",cy:"11",r:"7"}),l("path",{d:"M21 21l-4.3-4.3"}),l("circle",{cx:"11",cy:"11",r:"3"})]},"w2"),c("svg",{className:"icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[l("path",{d:"M9 2h6v6l5 9a4 4 0 0 1-3.5 6h-9A4 4 0 0 1 4 17l5-9z"}),l("path",{d:"M9 8h6"})]},"w3"),c("svg",{className:"icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[l("path",{d:"M21 12h-13"}),l("path",{d:"M8 6L2 12l6 6"}),l("circle",{cx:"18",cy:"12",r:"2"})]},"w4"),c("svg",{className:"icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[l("path",{d:"M3 3v18h18"}),l("path",{d:"M7 14l4-4 4 4 5-6"})]},"w5")];if(!r)return c("article",{className:"zf-biofoundry",lang:t?"en":"ko",children:[l(pe,{title:i,ko:!t}),l(Y,{}),l(te,{pageTitle:i}),l(ne,{tap:"business"})]});let{hero:b,workflow:h,modules:m,arch:z,orch:w,cta:A}=r;return c("article",{className:"zf-biofoundry",lang:t?"en":"ko",children:[l(pe,{title:i,ko:!t}),l(Y,{}),l(te,{pageTitle:i}),l(ne,{tap:"business"}),c("div",{className:"lab_dx_page",ref:u,children:[c("header",{className:"hero",id:"lab_dx",children:[l("div",{className:"hero-grid"}),c("div",{className:"container hero-inner",children:[c("span",{className:"eyebrow",children:[l("span",{className:"pulse"})," ",p(b,"eyebrow")]}),c("h2",{className:"bio-heading",children:[l("span",{className:t?"grad":void 0,children:p(b,"title_line1")}),l("br",{}),l("span",{className:t?void 0:"grad",children:p(b,"title_line2")})]}),l("p",{className:"lead",children:p(b,"lead")}),c("div",{className:"hero-cta",children:[c("a",{className:"btn btn-primary",href:"#biofoundry",children:[n("AI \uD50C\uB77C\uC774\uD720","AI flywheel")," \u2193"]}),c("a",{className:"btn btn-outline",href:"#lab_dx_workflow",children:[p(b,"cta_primary")," \u2193"]}),c("a",{className:"btn btn-outline",href:"#lab_dx_modules",children:[n("\uD30C\uC6B4\uB354\uB9AC \uB0B4\uBD80","Inside ZAIA")," \u2193"]}),c("a",{className:"btn btn-outline",href:"#lab_dx_contact",children:[n("\uC5F0\uAD6C \uC0C1\uB2F4","Contact us")," \u2193"]})]}),c("div",{className:"ze-system",children:[c("div",{children:[l("b",{children:"ZAIA"}),l("strong",{children:n("\uC0DD\uCCB4 \uB370\uC774\uD130 \uC0DD\uC0B0 \uC790\uB3D9\uD654 \uD30C\uC6B4\uB354\uB9AC","Automated biological data foundry")}),l("p",{children:n("\uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8 \uB370\uC774\uD130\uB97C \uC0DD\uC0B0\uD558\uACE0 AI\uAC00 \uC608\uCE21\uD55C \uBC18\uC751\uC744 \uAC80\uC99D\uD569\uB2C8\uB2E4.","Generates zebrafish data and tests predictions against observed responses.")})]}),l("svg",{width:"64",height:"52",viewBox:"0 0 64 52","aria-hidden":"true",fill:"none",stroke:"#2877af",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:l("path",{d:"M4 15h54m-8-8 8 8-8 8M60 37H6m8-8-8 8 8 8"})}),c("div",{children:[l("b",{children:"ZEREUS"}),l("strong",{children:n("효력 및 독성 예측 AI 시스템","AI for efficacy and toxicity prediction")}),l("p",{children:n("임상 데이터와 제브라피쉬 시험 데이터를 바탕으로 신약 후보물질의 효력과 독성을 예측합니다.","Uses clinical and zebrafish data to predict the efficacy and toxicity of drug candidates.")}),l("a",{className:"zr-more",href:"#zereus-ai",children:n("ZEREUS 알아보기 ↓","Explore ZEREUS ↓")})]})]})]})]}),l(ZefitZereusSection,{english:t}),c("section",{id:"biofoundry","aria-labelledby":"flywheel-example-title",children:[l(Ji,{english:t,example:!0}),l("div",{className:"container",children:c("div",{className:"bio-proof",children:[l("h3",{children:n("\uAD81\uADF9\uC801\uC778 \uBAA9\uD45C\uB294 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uAE4C\uC9C0 AI\uB85C \uB300\uCCB4\uD558\uB294 \uAC83\uC785\uB2C8\uB2E4.","Our goal is to replace animal testing, including our own zebrafish studies.")}),l("p",{children:n("\uBB3C\uC9C8\uACFC \uD3C9\uAC00 \uD56D\uBAA9\uC5D0 \uB530\uB77C \uC608\uCE21\uC744 \uC5B4\uB514\uAE4C\uC9C0 \uC2E0\uB8B0\uD560 \uC218 \uC788\uB294\uC9C0 \uD655\uC778\uD558\uACE0, \uAC80\uC99D\uB41C \uBC94\uC704\uBD80\uD130 \uCD94\uAC00 \uB3D9\uBB3C\uC2E4\uD5D8\uC744 \uC904\uC5EC \uB098\uAC11\uB2C8\uB2E4.","We assess reliability for each type of compound and outcome to identify where AI can reduce the need for further animal testing.")}),c("a",{className:"bio-ref",href:a+"/#platforms",children:[n("AI \uC608\uCE21 \uC11C\uBE44\uC2A4 \uBCF4\uAE30","AI prediction services")," \u2192"]}),c("a",{className:"bio-ref",href:a+"/content/company#mission",children:[n("\uC81C\uD54F\uC758 \uBBF8\uC158","Our mission")," \u2192"]})]})})]}),l("section",{className:"workflow",id:"lab_dx_workflow",children:c("div",{className:"container",children:[c("div",{className:"section-head",children:[l("span",{className:"tag",children:p(h,"tag")}),l("h2",{children:p(h,"title")}),l("p",{children:p(h,"desc")})]}),l("div",{className:"workflow-bar","aria-hidden":"true"}),l("div",{className:"steps",children:h.steps.map((d,f)=>c("div",{className:"step reveal",children:[l("div",{className:"num"}),g[f],l("h4",{children:p(d,"title")}),l("p",{children:p(d,"desc")})]},f))})]})}),l("section",{className:"modules",id:"lab_dx_modules",children:c("div",{className:"container",children:[c("div",{className:"section-head",children:[l("span",{className:"tag",children:p(m,"tag")}),l("h2",{children:p(m,"title")}),l("p",{children:p(m,"desc")})]}),l("div",{className:"module-grid",children:m.cards.map((d,f)=>c("article",{className:"module-card reveal",children:[l("div",{className:"module-media",children:l("img",{src:d.image,alt:p(d,"alt"),loading:"lazy"})}),c("div",{className:"module-body",children:[l("span",{className:"module-eyebrow",children:p(d,"eyebrow")}),l("h3",{children:p(d,"title")}),l("p",{children:p(d,"desc")})]})]},f))}),l("div",{className:"bio-reference",children:c("a",{className:"bio-ref",href:a+"/#research",children:[n("\uBBF8\uC138\uC8FC\uC785 \uC790\uB3D9\uD654 \uB17C\uBB38\uACFC \uC5F0\uAD6C \uC131\uACFC \uBCF4\uAE30","Explore research on automated microinjection")," \u2192"]})})]})}),l("section",{className:"arch",children:c("div",{className:"container arch-head",children:[c("div",{className:"section-head",children:[l("span",{className:"tag",children:p(z,"tag")}),c("h2",{children:[p(z,"title_line1"),l("br",{}),p(z,"title_line2")]}),l("p",{children:p(z,"desc")})]}),l("div",{className:"layers",children:z.layers.map((d,f)=>c("div",{className:"layer reveal",children:[l("span",{className:"badge",children:d.badge}),l("h3",{children:p(d,"title")}),l("p",{children:p(d,"desc")}),l("ul",{children:(t?d.items_en:d.items).map((_,v)=>l("li",{children:_},v))})]},f))})]})}),l("section",{className:"orch",children:c("div",{className:"container orch-inner",children:[l("span",{className:"tag",children:p(w,"tag")}),c("h2",{children:[p(w,"title_line1"),l("br",{}),p(w,"title_line2")]}),l("p",{children:p(w,"desc")}),l("div",{className:"orch-diagram",children:c("svg",{viewBox:"0 0 720 280",xmlns:"http://www.w3.org/2000/svg",children:[l("defs",{children:c("linearGradient",{id:"lab_dx_line",x1:"0",y1:"0",x2:"1",y2:"0",children:[l("stop",{offset:"0",stopColor:"#1E5799",stopOpacity:"0.0"}),l("stop",{offset:"0.5",stopColor:"#1EA3DD",stopOpacity:"0.9"}),l("stop",{offset:"1",stopColor:"#1E5799",stopOpacity:"0.0"})]})}),l("circle",{cx:"360",cy:"140",r:"56",fill:"rgba(30,163,221,0.12)",stroke:"#1EA3DD",strokeWidth:"1.5"}),l("circle",{cx:"360",cy:"140",r:"36",fill:"rgba(30,87,153,0.6)",stroke:"#6da7ff",strokeWidth:"1.5"}),l("text",{x:"360",y:"135",textAnchor:"middle",fill:"#fff",fontSize:"14",fontWeight:"700",children:"ZAIA"}),l("text",{x:"360",y:"152",textAnchor:"middle",fill:"#c8d2e6",fontSize:"10",children:p(w.nodes,"center_sub")}),c("g",{fontSize:"13",children:[c("g",{transform:"translate(80, 60)",children:[l("rect",{width:"120",height:"44",rx:"10",fill:"rgba(255,255,255,0.06)",stroke:"rgba(255,255,255,0.2)"}),l("text",{x:"60",y:"27",textAnchor:"middle",fill:"#fff",children:p(w.nodes,"incubator")})]}),c("g",{transform:"translate(80, 180)",children:[l("rect",{width:"120",height:"44",rx:"10",fill:"rgba(255,255,255,0.06)",stroke:"rgba(255,255,255,0.2)"}),l("text",{x:"60",y:"27",textAnchor:"middle",fill:"#fff",children:p(w.nodes,"microscope")})]}),c("g",{transform:"translate(520, 60)",children:[l("rect",{width:"120",height:"44",rx:"10",fill:"rgba(255,255,255,0.06)",stroke:"rgba(255,255,255,0.2)"}),l("text",{x:"60",y:"27",textAnchor:"middle",fill:"#fff",children:p(w.nodes,"liquid_handler")})]}),c("g",{transform:"translate(520, 180)",children:[l("rect",{width:"120",height:"44",rx:"10",fill:"rgba(255,255,255,0.06)",stroke:"rgba(255,255,255,0.2)"}),l("text",{x:"60",y:"27",textAnchor:"middle",fill:"#fff",children:p(w.nodes,"robot_arm")})]})]}),l("line",{x1:"200",y1:"82",x2:"304",y2:"120",stroke:"url(#lab_dx_line)",strokeWidth:"2"}),l("line",{x1:"200",y1:"202",x2:"304",y2:"160",stroke:"url(#lab_dx_line)",strokeWidth:"2"}),l("line",{x1:"520",y1:"82",x2:"416",y2:"120",stroke:"url(#lab_dx_line)",strokeWidth:"2"}),l("line",{x1:"520",y1:"202",x2:"416",y2:"160",stroke:"url(#lab_dx_line)",strokeWidth:"2"}),l("circle",{r:"4",fill:"#1EA3DD",children:l("animateMotion",{dur:"2.5s",repeatCount:"indefinite",path:"M 200 82 L 304 120"})}),l("circle",{r:"4",fill:"#1EA3DD",children:l("animateMotion",{dur:"2.5s",repeatCount:"indefinite",begin:"0.6s",path:"M 200 202 L 304 160"})}),l("circle",{r:"4",fill:"#6da7ff",children:l("animateMotion",{dur:"2.5s",repeatCount:"indefinite",begin:"1.2s",path:"M 416 120 L 520 82"})}),l("circle",{r:"4",fill:"#6da7ff",children:l("animateMotion",{dur:"2.5s",repeatCount:"indefinite",begin:"1.8s",path:"M 416 160 L 520 202"})})]})})]})}),l("section",{className:"cta",id:"lab_dx_contact",children:l("div",{className:"container",children:l("div",{className:"cta-box",children:c("div",{className:"cta-inner",children:[c("div",{children:[c("h2",{children:[p(A,"title_line1"),l("br",{}),p(A,"title_line2")]}),l("p",{children:p(A,"desc")})]}),c("div",{className:"cta-actions",children:[c("a",{className:"btn btn-primary",href:a+"/requests",children:[p(A,"cta_primary"),l("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",children:l("path",{d:"M5 12h14M13 6l6 6-6 6"})})]}),c("a",{className:"btn btn-outline",href:a+"/#platforms",children:[n("AI \uC608\uCE21 \uC11C\uBE44\uC2A4","AI predictions")," \u2192"]})]})]})})})})]})]})}var Wi=K(F());var pg={topics:[["\uC2E0\uACBD\uACC4 \uC9C8\uD658","Neuroscience"],["\uB3C5\uC131\xB7\uC548\uC804\uC131","Toxicology"],["\uC885\uC591\xB7\uD56D\uC554","Oncology"],["\uB300\uC0AC\uC9C8\uD658","Metabolism"],["\uC2EC\uC7A5 \uAE30\uB2A5","Cardiac function"],["\uC790\uB3D9\uD654","Automation"],["동물대체시험법","Alternatives to animal testing"]],publications:[{id:1,year:2020,topic:0,ko:"GM-90432\uC758 \uD56D\uACBD\uB828 \uD6A8\uACFC\uC640 \uC57D\uB3D9\uD559 \uD3C9\uAC00",en:"Antiseizure activity and pharmacokinetics of GM-90432",title:"Efficacy and pharmacokinetics evaluation of 4-(2-chloro-4-fluorobenzyl)-3-(2-thienyl)-1,2,4-oxadiazol-5(4H)-one (GM-90432) as an anti-seizure agent",journal:"Neurochemistry International",keywords:"\uB1CC\uC804\uC99D, \uC131\uC5B4 EEG, \uD589\uB3D9\uBD84\uC11D",url:"https://doi.org/10.1016/j.neuint.2020.104870",patent:!1},{id:2,year:2021,topic:1,ko:"\uC0B4\uCDA9\uC81C EPN\uC774 \uC81C\uBE0C\uB77C\uD53C\uC26C \uBC30\uC544\uC758 \uC2EC\uC7A5 \uBC1C\uB2EC\uACFC \uBC1C\uC791 \uC720\uC0AC \uBC18\uC751\uC5D0 \uBBF8\uCE58\uB294 \uC601\uD5A5",en:"Acute toxicity of EPN in zebrafish embryos and effects on heart development and seizure-like events",title:"Acute toxicity of the insecticide EPN upon zebrafish (Danio rerio) embryos and its related adverse effects: Verification of abnormal cardiac development and seizure-like events",journal:"Ecotoxicology and Environmental Safety",keywords:"\uBC1C\uC0DD\uB3C5\uC131, \uC2EC\uC7A5\uB3C5\uC131, \uBC1C\uC791\uB3C5\uC131",url:"https://doi.org/10.1016/j.ecoenv.2021.112544",patent:!1},{id:3,year:2022,topic:1,ko:"\uD3F4\uB9AC\uC2A4\uD2F0\uB80C \uBBF8\uC138\uD50C\uB77C\uC2A4\uD2F1 \uD06C\uAE30\uC5D0 \uB530\uB978 \uC81C\uBE0C\uB77C\uD53C\uC26C \uBC30\uC544\uC758 \uBC1C\uC791 \uC720\uBC1C \uD6A8\uACFC",en:"Particle size and seizure-like effects of polystyrene microplastics in zebrafish embryos",title:"Size-dependent seizurogenic effect of polystyrene microplastics in zebrafish embryos",journal:"Journal of Hazardous Materials",keywords:"\uC2E0\uACBD\uB3C5\uC131, \uBC1C\uC791\uB3C5\uC131, EEG, \uD589\uB3D9\uBD84\uC11D",url:"https://doi.org/10.1016/j.jhazmat.2022.129616",patent:!1},{id:4,year:2022,topic:1,ko:"\uD3F4\uB9AC\uC2A4\uD2F0\uB80C \uB098\uB178\uC785\uC790 \uD06C\uAE30\uC5D0 \uB530\uB978 \uC81C\uBE0C\uB77C\uD53C\uC26C \uCE58\uC5B4\uC758 \uD589\uB3D9\uACFC \uC2E0\uACBD\uD654\uD559 \uBB3C\uC9C8 \uBCC0\uD654",en:"Effects of polystyrene nanoparticle size on larval zebrafish behavior and neurochemistry",title:"Size-Dependent Effects of Polystyrene Nanoparticles (PS-NPs) on Behaviors and Endogenous Neurochemicals in Zebrafish Larvae",journal:"International Journal of Molecular Sciences",keywords:"\uC2E0\uACBD\uB3C5\uC131, \uCE58\uC5B4 EEG, \uB098\uB178\uBB3C\uC9C8 \uB3C5\uC131\uD3C9\uAC00",url:"https://doi.org/10.3390/ijms231810682",patent:!1},{id:5,year:2022,topic:0,ko:"\uACC4\uD53C \uC815\uC720\uC640 \uC2E0\uB0A8\uC54C\uB370\uD558\uC774\uB4DC\uC758 \uD56D\uBD88\uC548 \uC720\uC0AC \uD6A8\uACFC",en:"Anxiolytic-like effects of inhaled cinnamon essential oil and cinnamaldehyde",title:"Anxiolytic-like Effect of Inhaled Cinnamon Essential Oil and Its Main Component Cinnamaldehyde in Animal Models",journal:"Molecules",keywords:"\uBD88\uC548\uC7A5\uC560, \uC131\uC5B4 EEG",url:"https://doi.org/10.3390/molecules27227997",patent:!1},{id:6,year:2022,topic:0,ko:"\uC81C\uBE0C\uB77C\uD53C\uC26C \uB1CC\uD30C\uB97C \uC774\uC6A9\uD55C \uD56D\uB1CC\uC804\uC99D \uC57D\uBB3C\uC758 \uD6A8\uB2A5 \uC608\uCE21",en:"Zebrafish EEG predicts the efficacy of antiepileptic drugs",title:"Zebrafish EEG predicts the efficacy of antiepileptic drugs",journal:"Frontiers in Pharmacology",keywords:"\uB1CC\uC804\uC99D, \uC131\uC5B4 EEG, ED50 \uD3C9\uAC00",url:"https://doi.org/10.3389/fphar.2022.1055424",patent:!1},{id:7,year:2024,topic:0,ko:"\uBA74\uC5ED\uC870\uC808 \uC544\uB9C8\uC774\uB4DC \uC720\uB3C4\uCCB4\uC640 \uC81C\uC870 \uBC29\uBC95 \uBC0F \uC6A9\uB3C4",en:"Immunomodulatory amide derivatives, their preparation and uses",title:"Novel immunomodulatory amide derivatives, manufacturing method thereof and use thereof",journal:"KR20240002206A",keywords:"\uD30C\uD0A8\uC2A8\uBCD1, MPTP \uBAA8\uB378",url:"https://patents.google.com/patent/KR20240002206A/en",patent:!0},{id:8,year:2024,topic:0,ko:"\uC6E8\uC2A4\uD2B8\uC99D\uD6C4\uAD70\uC744 \uD3EC\uD568\uD55C \uB1CC\uC804\uC99D\uC758 \uC608\uBC29\xB7\uCE58\uB8CC\uC6A9 \uC870\uC131\uBB3C",en:"Composition for preventing or treating epilepsy, including West syndrome",title:"Pharmaceutical composition for prevention or treatment of epilepsy included West\u2019s syndrome",journal:"KR20240025252A",keywords:"\uD76C\uADC0 \uB1CC\uC804\uC99D, West syndrome",url:"https://patents.google.com/patent/KR20240025252A/en",patent:!0},{id:9,year:2024,topic:0,ko:"\uC81C\uBE0C\uB77C\uD53C\uC26C \uB1CC\uC804\uC99D \uBAA8\uB378\uC5D0\uC11C \uBC1C\uB9AC\uB2E4\uB9C8\uC774\uC2E0 A\uC758 \uD56D\uACBD\uB828 \uD6A8\uACFC \uD3C9\uAC00",en:"Assessment of validamycin A in a zebrafish model of epilepsy",title:"Assessment of the Novel Anti-Seizure Potential of Validamycin A Using Zebrafish Epilepsy Model",journal:"Molecules",keywords:"\uB1CC\uC804\uC99D, PTZ \uBAA8\uB378, EEG, \uBC1C\uC0DD\uB3C5\uC131, \uAE09\uC131\uB3C5\uC131",url:"https://doi.org/10.3390/molecules29112572",patent:!1},{id:10,year:2025,topic:1,ko:"\uC5D4\uB3C4\uC124\uD310\uC758 \uC2E0\uACBD\uB3C5\uC131\uACFC \uC778\uC9C0\uAE30\uB2A5 \uBCC0\uD654\uC5D0 \uB300\uD55C \uB3C4\uB124\uD398\uC9C8\uC758 \uC601\uD5A5",en:"Endosulfan neurotoxicity, cognitive changes and the effects of donepezil",title:"Neurotoxic effects of endosulfan on zebrafish (Danio rerio): Cognitive impairments, metallomic alterations, and impact of donepezil treatment",journal:"Science of the Total Environment",keywords:"\uC2E0\uACBD\uB3C5\uC131, \uC778\uC9C0\uAE30\uB2A5, \uC131\uC5B4 EEG",url:"https://doi.org/10.1016/j.scitotenv.2025.180218",patent:!1},{id:11,year:2025,topic:0,ko:"\uC544\uBC00\uB85C\uC774\uB4DC \uBCA0\uD0C0\uB85C \uC720\uB3C4\uD55C \uC54C\uCE20\uD558\uC774\uBA38\uBCD1 \uB3D9\uBB3C\uBAA8\uB378\uACFC \uCE58\uB8CC\uC81C \uC120\uBCC4 \uBC29\uBC95",en:"Amyloid beta-induced animal model of Alzheimer\u2019s disease and screening for potential treatments",title:"Amyloid beta-induced animal model of Alzheimer\u2019s disease and a screening method for potential treatments",journal:"KR20250119690A",keywords:"\uC54C\uCE20\uD558\uC774\uBA38\uBCD1, \uC778\uC9C0\uAE30\uB2A5 \uAC1C\uC120",url:"https://patents.google.com/patent/KR20250119690A/ko",patent:!0},{id:12,year:2025,topic:0,ko:"\uCE74\uB098\uBE44\uB514\uC62C \uC720\uB3C4\uCCB4\uB97C \uD3EC\uD568\uD558\uB294 \uB1CC\uC804\uC99D \uC608\uBC29\xB7\uCE58\uB8CC\uC6A9 \uC870\uC131\uBB3C",en:"Cannabidiol derivative composition for preventing or treating epilepsy",title:"Composition for preventing or treating epilepsy, comprising cannabidiol derivative",journal:"KR20250136252A",keywords:"\uB1CC\uC804\uC99D, PTZ \uBAA8\uB378, \uD589\uB3D9\uBD84\uC11D",url:"https://patents.google.com/patent/KR20250136252A/en",patent:!0},{id:13,year:2025,topic:5,ko:"\uC601\uC0C1 \uC778\uC2DD\uACFC \uB85C\uBD07\uC744 \uC774\uC6A9\uD55C \uC81C\uBE0C\uB77C\uD53C\uC26C \uBBF8\uC138\uC8FC\uC785 \uC790\uB3D9\uD654",en:"Image-guided automation of microinjection in zebrafish",title:"Automation in microinjection for zebrafish pericardial space with image-based motion control and batch agarose microplate",journal:"PLOS ONE",keywords:"CDX, AI \uC601\uC0C1\uC778\uC2DD, \uC790\uB3D9 \uBBF8\uC138\uC8FC\uC785, \uC790\uC728\uC2E4\uD5D8\uC2E4",url:"https://doi.org/10.1371/journal.pone.0333369",patent:!1},{id:14,year:2025,topic:4,ko:"\uC81C\uBE0C\uB77C\uD53C\uC26C\uC758 ATF3 \uACFC\uBC1C\uD604\uACFC \uC2EC\uC7A5\uBE44\uB300 \uBC0F \uC2EC\uC7A5 \uC804\uAE30\uD65C\uB3D9 \uC774\uC0C1\uC758 \uC5F0\uAD00\uC131",en:"ATF3 overexpression, cardiac hypertrophy and electrical dysfunction in zebrafish",title:"ATF3 overexpression is associated with cardiac hypertrophy and electrical dysfunction accompanied by enhanced cardiac cell proliferation in zebrafish",journal:"Scientific Reports",keywords:"\uC2EC\uC7A5 \uAE30\uB2A5, \uC131\uC5B4 ECG, QT/QTc interval",url:"https://doi.org/10.1038/s41598-025-33025-3",patent:!1},{id:15,year:2026,topic:2,ko:"QAL333\uC758 \uD56D\uC554 \uD6A8\uACFC\uC640 \uC57D\uBB3C \uAC10\uC218\uC131 \uC608\uCE21",en:"Antitumor activity of QAL333 and prediction of drug sensitivity",title:"QAL333\u2019s antitumor activity and predictive modeling: integrated transcriptomic-bioinformatic analysis reveals selective cytotoxicity and sensitivity determinants",journal:"Scientific Reports",keywords:"CDX, \uD56D\uC554\uC81C \uD6A8\uB825\uD3C9\uAC00, \uC57D\uBB3C \uAC10\uC218\uC131 \uC608\uCE21 AI",url:"https://doi.org/10.1038/s41598-026-36430-4",patent:!1},{id:16,year:2026,topic:0,ko:"\uB4DC\uB77C\uBCB3\uC99D\uD6C4\uAD70 \uC608\uBC29\xB7\uCE58\uB8CC\uB97C \uC704\uD55C \uAE00\uB8E8\uD0D0\uC0B0 \uC218\uC1A1\uCCB4 EAAT2/GLT-1 \uC870\uC808\uC81C",en:"EAAT2/GLT-1 modulation for the treatment or prevention of Dravet syndrome",title:"Positive allosteric modulator of the EAAT2/GLT-1 glutamate transporter for use in the treatment or prevention of Dravet syndrome",journal:"WO2026150001A1",keywords:"\uB4DC\uB77C\uBCB3 \uC99D\uD6C4\uAD70, \uC720\uC804\uC131 \uB1CC\uC804\uC99D, \uCE58\uC5B4 EEG",url:"https://patents.google.com/patent/WO2026150001A1/en",patent:!0},{id:17,year:2026,topic:2,ko:"\uC804\uC0AC\uCCB4 \uB370\uC774\uD130\uB97C \uC774\uC6A9\uD55C \uD56D\uC554\uC81C \uBC18\uC751 \uC608\uCE21\uACFC \uAD00\uB828 \uC0DD\uBB3C\uD559\uC801 \uACBD\uB85C \uBD84\uC11D",en:"Predicting anticancer drug responses and interpreting pathways from baseline transcriptomes",title:"Probabilistic representation learning of baseline transcriptomes enables prediction and pathway-level interpretation of anticancer drug responses",journal:"Scientific Reports",keywords:"\uD56D\uC554\uC81C \uBC18\uC751 \uC608\uCE21 AI, \uC0DD\uCCB4 \uBC18\uC751 \uB370\uC774\uD130 \uD65C\uC6A9",url:"https://doi.org/10.1038/s41598-026-77428-2",patent:!1},{id:18,year:2026,topic:2,ko:"\uACFC\uBD88\uD654\uC625\uD0C4\uC0B0(PFOA)\uC774 \uAC1C \uC720\uC120\uC885\uC591 \uC138\uD3EC\uC758 \uC774\uB3D9\uC5D0 \uBBF8\uCE58\uB294 \uC601\uD5A5",en:"Perfluorooctanoic acid and migration of canine mammary tumor cells",title:"Perfluorooctanoic acid promotes migration of canine mammary tumor cells",journal:"BMC Veterinary Research",keywords:"\uBC18\uB824\uB3D9\uBB3C \uC885\uC591 CDX, \uC554 \uC131\uC7A5\xB7\uC804\uC774 \uAD00\uB828 \uD3C9\uAC00",url:"https://doi.org/10.1186/s12917-026-06145-9",patent:!1},{id:19,year:2026,topic:0,ko:"\uC54C\uCE20\uD558\uC774\uBA38\uBCD1 \uC804\uAD6C\uAE30\uC758 \uBCC4\uC544\uAD50\uC138\uD3EC PTGDS \uBCC0\uD654\uC640 \uB300\uC0AC \uCDE8\uC57D\uC131",en:"Astrocytic PTGDS and metabolic vulnerability in prodromal Alzheimer\u2019s disease",title:"A biphasic astrocytic PTGDS trajectory marks a metabolic vulnerability stage in prodromal Alzheimer\u2019s disease",journal:"Alzheimer's Research & Therapy",keywords:"\uC54C\uCE20\uD558\uC774\uBA38\uBCD1, \uACBD\uB3C4\uC778\uC9C0\uC7A5\uC560, \uC778\uC9C0\uD589\uB3D9 \uBD84\uC11D",url:"https://doi.org/10.1186/s13195-026-02290-3",patent:!1},{id:20,year:2026,topic:3,ko:"\uC2E0\uADDC \uC0AC\uC774\uD074\uB85C\uB371\uC2A4\uD2B8\uB9B0 \uACE0\uBD84\uC790\uC758 \uB3C5\uC131\uACFC \uC138\uD3EC \uB0B4 \uCF5C\uB808\uC2A4\uD14C\uB864 \uAC10\uC18C \uD6A8\uACFC",en:"Toxicity and intracellular cholesterol reduction with a new cyclodextrin polymer",title:"A safer path forward: A novel hydroxypropyl-gamma-cyclodextrin polymer with reduced toxicity and selective intracellular cholesterol reduction",journal:"Biochimica et Biophysica Acta (BBA) \u2013 Molecular Basis of Disease",keywords:"\uB300\uC0AC\uC774\uC0C1 \uC9C0\uBC29\uAC04\uC9C8\uD658 MASLD \uAC04 \uC9C0\uBC29 \uCD95\uC801 \uCF5C\uB808\uC2A4\uD14C\uB864 \uB3C5\uC131 cyclodextrin Meta_FIT",url:"https://doi.org/10.1016/j.bbadis.2026.168559",patent:!1},{"id":21,"year":2027,"topic":6,"anchor":"research-nams","ko":"동물대체시험법의 수용 기준과 활용 현황 — ICH 가이드라인과 FDA 신약 365건의 공개 심사자료 비교","en":"How ICH guidance on alternatives to animal testing compares with public FDA reviews of 365 new drugs","title":"New approach methodologies in nonclinical safety assessment: Acceptance in ICH guideline provisions as updated to October 2026 and use documented in public FDA reviews of new molecular entities approved 2015–2025","journal":"Computational Toxicology","author":["이기백 (Ki-Baek Lee)","Ki-Baek Lee"],"citation":["Computational Toxicology 41, 100476 (2027년 3월호) · 2026년 12월 14일 온라인 공개","Computational Toxicology 41, 100476 (March 2027) · Online 14 December 2026"],"keywords":"2026-12-14 이기백 Ki-Baek Lee Kibaek Lee Lee KB 동물실험 대체시험 동물실험대체법 동물대체시험법 독성 안전성 평가 비임상 규제 신약 허가 심사 자료 NAMs NAM new approach methodologies nonclinical safety assessment October 2026 documented use in public FDA approval reviews new molecular entities approved 2015–2025 animal alternatives regulatory guidelines animal testing alternatives","url":"https://doi.org/10.1016/j.comtox.2026.100476","patent":false}]};var{publications:fg,topics:Lc}=pg,M_=Array.from(new Set(fg.map(e=>e.year))).sort((e,t)=>e-t),dg=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·–—_\-./:]+/g,""),O_=(e,t)=>!e.patent||!e.journal.startsWith("KR")?e.url:e.url.replace(/\/(en|ko)$/,t?"/en":"/ko");function j_(e,t,n,a){let i=e.trim().toLowerCase().split(/\s+/).map(dg).filter(Boolean),o=fg.filter(r=>{if(t!==0&&r.year!==t||n!==-1&&r.topic!==n)return!1;let s=dg([r.year,r.ko,r.en,r.title,r.journal,r.keywords,r.url,...Lc[r.topic],r.patent?"\uACF5\uAC1C\uD2B9\uD5C8 \uD2B9\uD5C8 \uCD9C\uC6D0 Patent application":"\uB17C\uBB38 journal article paper"].join(" "));return i.every(u=>s.includes(u))});return a?[...o].reverse():o}function Gc({english:e=!1}){let[t,n]=(0,Wi.useState)(0),[a,i]=(0,Wi.useState)(-1),[o,r]=(0,Wi.useState)(""),[s,u]=(0,Wi.useState)(!1),p=(A,d)=>e?d:A,g=j_(o,t,a,s),b=Array.from(new Set(g.map(A=>A.year))),h=g.filter(A=>!A.patent).length,m=g.length-h,z=p("\uB17C\uBB38 "+h+"\uD3B8 \xB7 \uACF5\uAC1C\uD2B9\uD5C8 "+m+"\uAC74",h+(h===1?" paper":" papers")+" \xB7 "+m+(m===1?" published patent application":" published patent applications")),w=()=>{n(0),i(-1),r(""),u(!1)};return c("section",{id:"research",className:"zr-library","aria-labelledby":"zr-title",children:[c("div",{className:"zr-intro",children:[l("span",{children:M_[0]+"–"+M_[M_.length-1]}),l("h2",{id:"zr-title",children:p("\uC5F0\uAD6C \uC131\uACFC","Research")}),l("p",{children:p("\uC81C\uBE0C\uB77C\uD53C\uC26C \uB1CC\uD30C\uB97C \uC774\uC6A9\uD55C \uC57D\uD6A8 \uD3C9\uAC00\uBD80\uD130 \uC2E4\uD5D8 \uC790\uB3D9\uD654\uC640 AI \uAE30\uBC18 \uD56D\uC554\uC81C \uBC18\uC751 \uC608\uCE21\uAE4C\uC9C0, \uC81C\uD54F\uACFC \uAD00\uB828\uB41C \uB17C\uBB38\uACFC \uD2B9\uD5C8\uB97C \uC18C\uAC1C\uD569\uB2C8\uB2E4.","Explore research connected with Zefit, from zebrafish EEG studies to laboratory automation and AI models of anticancer drug response.")})]}),c("div",{className:"zr-toolbar",children:[l("div",{className:"zr-years",role:"group","aria-label":p("\uBC1C\uD45C \uC5F0\uB3C4","Publication year"),children:[0,...M_].map(A=>l("button",{type:"button",onClick:()=>n(A),"aria-pressed":A===t,children:A||p("\uC804\uCCB4","All")},A))}),c("div",{className:"zr-filters",children:[c("select",{"aria-label":p("\uC5F0\uAD6C \uBD84\uC57C","Research area"),value:a,onChange:A=>i(Number(A.target.value)),children:[l("option",{value:-1,children:p("\uC804\uCCB4 \uBD84\uC57C","All topics")}),Lc.map((A,d)=>l("option",{value:d,children:A[e?1:0]},A[1]))]}),c("label",{className:"zr-search",children:[c("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9","aria-hidden":"true",children:[l("circle",{cx:"10.6",cy:"10.6",r:"7.25"}),l("path",{d:"m16.4 16.4 5 5"})]}),l("input",{type:"search",autoComplete:"off","aria-label":p("\uC81C\uBAA9, \uD559\uC220\uC9C0, \uD2B9\uD5C8\uBC88\uD638 \uAC80\uC0C9","Search titles, journals and patent numbers"),placeholder:p("\uC81C\uBAA9, \uD559\uC220\uC9C0, \uD2B9\uD5C8\uBC88\uD638","Search publications"),value:o,onChange:A=>r(A.target.value)})]})]})]}),c("div",{className:"zr-count",children:[c("span",{"aria-live":"polite",children:[l("b",{children:g.length}),p("\uAC74",g.length===1?" result":" results"),l("i",{"aria-hidden":"true"})," ",z]}),c("div",{children:[(t!==0||a!==-1||o.length>0)&&l("button",{className:"zr-reset",type:"button",onClick:w,children:p("\uCD08\uAE30\uD654","Reset")}),c("select",{"aria-label":p("\uC815\uB82C \uC21C\uC11C","Order by year"),value:s?"new":"old",onChange:A=>u(A.target.value==="new"),children:[l("option",{value:"old",children:p("\uC624\uB798\uB41C \uC21C","Oldest first")}),l("option",{value:"new",children:p("\uCD5C\uC2E0\uC21C","Newest first")})]})]})]}),c("div",{className:"zr-timeline",children:[b.map(A=>c("div",{className:"zr-year",children:[l("h3",{children:A}),l("ul",{children:g.filter(d=>d.year===A).map(d=>{let f=e?d.en:d.ko,_=d.patent?p("\uD2B9\uD5C8 \uACF5\uAC1C\uBC88\uD638 ","Publication no. ")+d.journal:d.author?d.author[e?1:0]+" · "+d.citation[e?1:0]:d.journal;return l("li",{"data-publication":d.id,id:d.anchor,style:d.anchor?{scrollMarginTop:"108px"}:void 0,children:c("a",{className:"zr-entry",href:O_(d,e),target:"_blank",rel:"noopener noreferrer",title:!e&&d.id===11?"\uC544\uBC00\uB85C\uC774\uB4DC-\uBCA0\uD0C0 \uC720\uB3C4\uB41C \uC54C\uCE20\uD558\uC774\uBA38\uBCD1 \uB3D9\uBB3C\uBAA8\uB378 \uBC0F \uC774\uB97C \uC774\uC6A9\uD55C \uC54C\uCE20\uD558\uC774\uBA38\uBCD1 \uCE58\uB8CC\uC81C\uC758 \uC2A4\uD06C\uB9AC\uB2DD \uBC29\uBC95":d.title,"aria-label":f+" \xB7 "+_+p(" \uC6D0\uBB38 \uBCF4\uAE30 (\uC0C8 \uCC3D)"," \xB7 View original (new tab)"),children:[l("span",{className:"zr-theme",children:Lc[d.topic][e?1:0]}),l("span",{className:"zr-title",children:f}),l("span",{className:"zr-source",children:_}),l("svg",{"aria-hidden":"true",viewBox:"0 0 22 22",width:"18",height:"18",fill:"none",stroke:"currentColor",strokeWidth:"1.6",children:l("path",{d:"M4.5 17.5 17 5M5.5 5H17v11.5"})})]})},d.id)})})]},A)),!g.length&&c("div",{className:"zr-empty",children:[l("p",{children:p("\uC870\uAC74\uC5D0 \uB9DE\uB294 \uC5F0\uAD6C \uC131\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.","No publications match your filters.")}),l("button",{type:"button",onClick:w,children:p("\uC5F0\uAD6C \uC131\uACFC \uC804\uCCB4 \uBCF4\uAE30","Show all publications")})]})]}),c("div",{className:"zr-end",children:[c("a",{href:e?"/en/status":"/status",children:[p("\uC778\uC99D\uC11C\uC640 \uD2B9\uD5C8\uC99D \uBCF4\uAE30","Certificates and granted patents")," \u2192"]}),c("button",{type:"button",onClick:()=>document.getElementById("research")?.scrollIntoView(),children:[p("\uC5F0\uB3C4 \uC120\uD0DD\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30","Back to publication years")," \u2191"]})]})]})}var eo=K(F());var Pi=K(F());function Vc(){let e=H(),t=at({maxWidth:1170}),n=e?.startsWith("/en"),[a,i]=(0,Pi.useState)(null),[o,r]=(0,Pi.useState)(0),s=g=>{let b=window.scrollY;r(b)},u=()=>a||o>0?n?"#0190D6":"#333333":n?"#ffffff":"#cecece",p=()=>a||o>0?n?"#333333":"#0190D6":n?"#cecece":"#ffffff";return(0,Pi.useEffect)(()=>(r(window.scrollY),document.addEventListener("scroll",s),()=>{document.removeEventListener("scroll",s)}),[]),t?l(Ii,{}):c("header",{onMouseLeave:()=>i(null),onKeyDown:g=>{g.key==="Escape"&&i(null)},onBlur:g=>{g.currentTarget.contains(g.relatedTarget)||i(null)},style:{height:o>0?"60px":"",color:a||o>0?"#333333":"",backgroundColor:a||o>0?"white":"",boxShadow:o>0?"0 0 10px rgba(0, 0, 0, 0.1)":""},className:"main_header",children:[c("nav",{className:"main_header_navlist",children:[l("div",{className:"logo_box",children:l("a",{href:n?"/en":"/",children:l("img",{style:{width:o>0?"75px":"126px"},className:"logo",title:"zefit logo",src:a||o>0?"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_logo.png":"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_logo-dark.png",alt:"ZEFIT"})})}),l("ul",{className:"nav_button_wrapper",children:fn(!!n).map(g=>l("li",{className:"nav_button_box",children:l("a",{href:g.url,className:"nav_button",onMouseEnter:()=>i(g.id),onFocus:()=>i(g.id),onClick:()=>i(null),style:{borderBottom:a===g.id?"4px solid #0190D6":"4px solid transparent"},children:g.label})},g.id))}),c("ul",{className:"translate_button_wrapper",children:[l("li",{className:"translate_button_box",children:l("a",{style:{fontWeight:n?"800":"400",color:u(),borderBottom:n?"3px solid":"3px solid #ffffff00"},href:n?e||"/en":e==="/"?"/en":"/en"+e,className:"translate_button",children:"ENG"})}),l("li",{className:"translate_button_box",children:l("a",{style:{fontWeight:n?"400":"800",color:p(),borderBottom:n?"3px solid #ffffff00":"3px solid"},href:`${e==="/en"?"/":e?.split("/en").join("")}`,className:"translate_button",children:"KOR"})})]})]}),l(Vi,{path:e,position:o,navOpen:a,setNavOpen:i})]})}function Ic(){return null}var $i=K(F());function Yc(){let t=H()?.includes("/en"),n=(0,$i.useRef)(null),a=(0,$i.useRef)(null);return(0,$i.useEffect)(()=>{let i=()=>{if(!n.current||!a.current)return;window.scrollY===0?(n.current.style.animation="scroll_guide_text_move 1.5s linear infinite forwards",a.current.style.animation="scroll_guide_arrow_move 1.5s linear infinite forwards"):(n.current.style.animation="none",a.current.style.animation="none")};return window.addEventListener("scroll",i),()=>{window.removeEventListener("scroll",i)}},[]),c("span",{className:"top_banner_scroll_guide",children:[l("div",{ref:n,className:"scroll_guide_text",children:t?"Scroll Down":"\uC544\uB798\uB85C \uC2A4\uD06C\uB864"}),c("div",{ref:a,className:"scroll_guide_arrow_box",children:[l("i",{className:"icon-arrow-down"}),l("i",{className:"icon-arrow-down"})]})]})}var Kc={from(e){return{select(){return this},eq(){return this},order(){return e==="partners"?{data:[{title:"JW\uC911\uC678\uC81C\uC57D",title_en:"JW Pharmaceutical",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/partner_jw.jpg?t=2024-10-22T00%3A55%3A39.150Z"},{title:"\uC6B0\uC815\uBC14\uC774\uC624",title_en:"WooJung Bio",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/WooJung%20Bio.png"},{title:"Ephyx Neuroscience",title_en:"Ephyx Neuroscience",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/partner_ephy.jpg?t=2024-10-22T00%3A55%3A36.924Z"},{title:"\uC544\uC2A4\uD2B8\uB85C\uC820",title_en:"Astrogen",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/Astrogen.jpg"},{title:"\uACBD\uBD81\uB300\uD559\uAD50",title_en:"Kyungpook National University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-1.KNU.png"},{title:"\uAC15\uC6D0\uB300\uD559\uAD50",title_en:"Kangwon National University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-2.KNU.png"},{title:"\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300\uD559\uAD50",title_en:"Seoul National University of Science and Technology",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-3.SEOUL%20TECH.gif"},{title:"\uACE0\uB824\uB300\uD559\uAD50",title_en:"Korea University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-4.Korea%20Univ.png"},{title:"\uB178\uC2A4\uC6E8\uC2A4\uD134\uB300\uD559\uAD50",title_en:"Northwestern University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-5.Northwestern%20Univ..png"},{title:"\uC9C8\uD658\uBAA8\uB378\uB9C1\uC81C\uBE0C\uB77C\uD53C\uC26C\uC740\uD589",title_en:"Zebrafish Center for Disease Modeling",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-6.ZCDM.jpg"},{title:"\uD55C\uAD6D\uD654\uD559\uC5F0\uAD6C\uC6D0",title_en:"Korea Research Institute of Chemical Technology",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-7.KRICT.png"},{title:"\uB274\uB85C\uBE44\uD2B8\uC0AC\uC774\uC5B8\uC2A4",title_en:"Neurobit Science",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/6.Neuro%20bit%20Science.jpg"},{title:"\uACBD\uC0C1\uBD81\uB3C4\uCCAD",title_en:"Gyeongsangbuk-do",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/7-1.GyeongsangBukDo.png"},{title:"\uB300\uAD6C\uAC00\uD1A8\uB9AD\uB300\uD559\uAD50",title_en:"Daegu Catholic University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/7-2.DCU.jpg"},{title:"\uC2E0\uD14C\uCE74\uBC14\uC774\uC624",title_en:"Syntekabio",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/8.Syntekabio.jpg"},{title:"\uBC30\uB824\uC774\uB178\uBCA0\uC774\uC158",title_en:"BaeRyeo Innovation",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/9.BaeRyeo%20Innovation.png"},{title:"\uC624\uAC00\uB178\uC774\uB4DC\uC0AC\uC774\uC5B8\uC2A4",title_en:"Organoid Sciences",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/10.Organoid%20Science.png"},{title:"\uB78C\uB2E4\uBC14\uC774\uC624\uB85C\uC9C1\uC2A4",title_en:"Lambda Biologics",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/11.Lambda%20Biologics.png"},{title:"GCM Pharma",title_en:"GCM Pharma",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/12.GCMPharma.png"},{title:"\uBC14\uB978\uB3D9\uBB3C\uC758\uB8CC\uC13C\uD130",title_en:"Barun Animal Medical Center",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/13.Barun.png"},{title:"Laima",title_en:"Laima",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/14.Laima.png"},{title:"VITAL 3D TECHNOLOGIES",title_en:"VITAL 3D TECHNOLOGIES",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/15.VITAL%203D%20TECHNOLOGIES.png"},{title:"\uCF00\uC774\uBA54\uB514\uCF10",title_en:"Kmedichem",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/Kmedichem.jpg"},{title:"iQure Pharma",title_en:"iQure Pharma",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/17.iQure.png"},{title:"\uB300\uC6C5\uC81C\uC57D",title_en:"Daewoong Pharmaceutical",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/18.Daewoong%20Pharmaceutical.jpg"}]}:{limit(){return{data:[]}}}}}}};var mg="https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/",Xc=Ut.find(e=>e.criteria==="/content/service"),U_={CNS_FIT:["\uC911\uCD94\uC2E0\uACBD\uACC4 \uC9C8\uD658","Central nervous system disorders"],Meta_FIT:["\uB300\uC0AC\uC9C8\uD658","Metabolic disorders"],Onco_FIT:["\uD56D\uC554 \uD6A8\uB2A5 \uD3C9\uAC00","Oncology"],Gene_FIT:["\uC720\uC804\uC790 \uD3B8\uC9D1 \uBC0F \uC9C8\uD658 \uBAA8\uB378 \uC81C\uC791","Gene editing and disease models"],Tox_FIT:["\uB3C5\uC131 \uD3C9\uAC00","Toxicology"]};function gg({items:e}){return l("ul",{className:"zf-resource-list",children:e.map(({name:t,summary:n,url:a})=>l("li",{children:c("a",{href:a,"aria-label":a.includes("/ai_platform/")?a.startsWith("/en/")?"About "+t:t+" \uC11C\uBE44\uC2A4 \uC18C\uAC1C":void 0,children:[l("strong",{children:t}),l("span",{children:n}),l("span",{"aria-hidden":"true",children:a.startsWith("https:")?"\u2197":"\u2192"})]})},a))})}function to({english:e=!1}){let[t,n]=(0,eo.useState)([{title:"JW\uC911\uC678\uC81C\uC57D",title_en:"JW Pharmaceutical",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/partner_jw.jpg?t=2024-10-22T00%3A55%3A39.150Z"},{title:"\uC6B0\uC815\uBC14\uC774\uC624",title_en:"WooJung Bio",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/WooJung%20Bio.png"},{title:"Ephyx Neuroscience",title_en:"Ephyx Neuroscience",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/partner_ephy.jpg?t=2024-10-22T00%3A55%3A36.924Z"},{title:"\uC544\uC2A4\uD2B8\uB85C\uC820",title_en:"Astrogen",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/Astrogen.jpg"},{title:"\uACBD\uBD81\uB300\uD559\uAD50",title_en:"Kyungpook National University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-1.KNU.png"},{title:"\uAC15\uC6D0\uB300\uD559\uAD50",title_en:"Kangwon National University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-2.KNU.png"},{title:"\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300\uD559\uAD50",title_en:"Seoul National University of Science and Technology",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-3.SEOUL%20TECH.gif"},{title:"\uACE0\uB824\uB300\uD559\uAD50",title_en:"Korea University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-4.Korea%20Univ.png"},{title:"\uB178\uC2A4\uC6E8\uC2A4\uD134\uB300\uD559\uAD50",title_en:"Northwestern University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-5.Northwestern%20Univ..png"},{title:"\uC9C8\uD658\uBAA8\uB378\uB9C1\uC81C\uBE0C\uB77C\uD53C\uC26C\uC740\uD589",title_en:"Zebrafish Center for Disease Modeling",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-6.ZCDM.jpg"},{title:"\uD55C\uAD6D\uD654\uD559\uC5F0\uAD6C\uC6D0",title_en:"Korea Research Institute of Chemical Technology",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/5-7.KRICT.png"},{title:"\uB274\uB85C\uBE44\uD2B8\uC0AC\uC774\uC5B8\uC2A4",title_en:"Neurobit Science",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/6.Neuro%20bit%20Science.jpg"},{title:"\uACBD\uC0C1\uBD81\uB3C4\uCCAD",title_en:"Gyeongsangbuk-do",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/7-1.GyeongsangBukDo.png"},{title:"\uB300\uAD6C\uAC00\uD1A8\uB9AD\uB300\uD559\uAD50",title_en:"Daegu Catholic University",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/7-2.DCU.jpg"},{title:"\uC2E0\uD14C\uCE74\uBC14\uC774\uC624",title_en:"Syntekabio",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/8.Syntekabio.jpg"},{title:"\uBC30\uB824\uC774\uB178\uBCA0\uC774\uC158",title_en:"BaeRyeo Innovation",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/9.BaeRyeo%20Innovation.png"},{title:"\uC624\uAC00\uB178\uC774\uB4DC\uC0AC\uC774\uC5B8\uC2A4",title_en:"Organoid Sciences",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/10.Organoid%20Science.png"},{title:"\uB78C\uB2E4\uBC14\uC774\uC624\uB85C\uC9C1\uC2A4",title_en:"Lambda Biologics",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/11.Lambda%20Biologics.png"},{title:"GCM Pharma",title_en:"GCM Pharma",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/12.GCMPharma.png"},{title:"\uBC14\uB978\uB3D9\uBB3C\uC758\uB8CC\uC13C\uD130",title_en:"Barun Animal Medical Center",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/13.Barun.png"},{title:"Laima",title_en:"Laima",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/14.Laima.png"},{title:"VITAL 3D TECHNOLOGIES",title_en:"VITAL 3D TECHNOLOGIES",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/15.VITAL%203D%20TECHNOLOGIES.png"},{title:"\uCF00\uC774\uBA54\uB514\uCF10",title_en:"Kmedichem",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/Kmedichem.jpg"},{title:"iQure Pharma",title_en:"iQure Pharma",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/17.iQure.png"},{title:"\uB300\uC6C5\uC81C\uC57D",title_en:"Daewoong Pharmaceutical",image:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/18.Daewoong%20Pharmaceutical.jpg"}]),[a,i]=(0,eo.useState)([]),o=cg(!1),r=m=>e?"/en"+m:m,s=(m,z)=>e?z:m,u=(e?Xc?.href_en:Xc?.href)||r("/content/service/Overview");(0,eo.useEffect)(()=>{o(!1);let m=window.location.hash.slice(1);m&&document.getElementById(m)?.scrollIntoView();let z=!0;async function w(){let{data:d,error:f}=await Kc.from("notices").select("*").eq("is_special",!0).order("created_at",{ascending:!1}).limit(3);if(f)throw f;z&&i(d??[])}async function A(){let{data:d,error:f}=await Kc.from("partners").select("*").eq("state","partner").order("created_at",{ascending:!0});if(f)throw f;z&&n(d??[])}return w().catch(d=>console.error("Notices",d)),A().catch(d=>console.error("Partners",d)),()=>{z=!1}},[o]);let p=[{name:s("\uC81C\uBE0C\uB77C\uD53C\uC26C \uBAA8\uB378","Zebrafish models"),url:r("/content/zebrafish"),summary:s("\uC720\uC804\uC790 \uC5F0\uAD6C\uC640 \uB300\uB7C9 \uD3C9\uAC00 \uADFC\uAC70","Genetics and screening studies")},{name:s("\uD68C\uC0AC\uC18C\uAC1C","About Zefit"),url:r("/content/company"),summary:s("\uC124\uB9BD \uBBF8\uC158\uACFC \uC5F0\uAD6C \uC5ED\uB7C9","Our mission and capabilities")}],g=[{name:s("AI \uC608\uCE21","AI Prediction"),url:"#platforms",image:"static_main_img10.jpg",summary:s("\uC2E0\uACBD\uD65C\uC131\xB7\uAE09\uC131\uB3C5\uC131 \uC608\uCE21\uACFC \uC801\uC751\uC99D \uD0D0\uC0C9","Neuroactivity, acute toxicity and potential indications")},{name:s("CRO \uC11C\uBE44\uC2A4","CRO Services"),url:u,image:"static_main_img3.jpg",summary:s("\uC81C\uBE0C\uB77C\uD53C\uC26C\uB97C \uC774\uC6A9\uD55C \uC57D\uD6A8\xB7\uB3C5\uC131 \uD3C9\uAC00","In vivo efficacy and toxicity testing")},{name:s("\uC81C\uBE0C\uB77C\uD53C\uC26C \uBAA8\uB378","Zebrafish Models"),url:r("/content/zebrafish"),image:"static_main_img2.jpg",summary:s("\uC9C8\uD658\uBCC4 \uC2DC\uD5D8 \uBAA8\uB378\uACFC \uC5F0\uAD6C \uD65C\uC6A9","Disease models for preclinical research")}],b=[{name:"NeuroFIT AI",url:r("/content/ai_platform/NeuroFIT"),summary:s("\uC2E0\uACBD\uD65C\uC131 \uC608\uCE21\uACFC \uD45C\uC801\xB7\uC801\uC751\uC99D \uD0D0\uC0C9","Explore neuroactivity, targets and indications")},{name:"AcuteFIT",url:r("/content/ai_platform/AcuteFIT"),summary:s("\uAE09\uC131\uB3C5\uC131 \uC608\uCE21\uACFC \uD6C4\uBCF4\uBB3C\uC9C8 \uBE44\uAD50","Predict acute toxicity and rank compounds")}],h=(Xc?.list||[]).filter(m=>m.id!=="Overview").map(m=>({name:e?m.en:m.id,summary:U_[m.id]?.[e?1:0]??"",url:e?m.href_en:m.href}));return c("article",{className:"zf-home",lang:e?"en":"ko",children:[a.length>0&&l(Ic,{popupData:a}),l(Vc,{}),c("section",{className:"landing_top_banner_container",children:[l("div",{className:"landing_top_banner"}),c("div",{className:"top_banner_text_box",children:[c("h1",{className:"top_banner_title",children:[s("AI\uB85C \uC0DD\uCCB4 \uBC18\uC751\uC744 \uC608\uCE21\uD558\uACE0","Predict responses with AI."),l("br",{}),s("\uC81C\uBE0C\uB77C\uD53C\uC26C\uB85C \uAC80\uC99D\uD569\uB2C8\uB2E4","Test them in zebrafish.")]}),l("p",{className:"top_banner_caption",children:s("\uC81C\uD54F\uC740 AI\uB85C \uC2E0\uC57D \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uC57D\uD6A8\uC640 \uB3C5\uC131\uC744 \uC608\uCE21\uD558\uACE0 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uC73C\uB85C \uAC80\uC99D\uD558\uB294 \uBE44\uC784\uC0C1 CRO\uC785\uB2C8\uB2E4. \uC790\uB3D9\uD654 \uBC14\uC774\uC624 \uD30C\uC6B4\uB354\uB9AC(ZAIA)\uAC00 \uC0DD\uC0B0\uD55C \uC0DD\uCCB4 \uB370\uC774\uD130\uB85C \uD6A8\uB825 \uBC0F \uB3C5\uC131 \uC608\uCE21 AI \uC2DC\uC2A4\uD15C(ZEREUS)\uC744 \uD559\uC2B5\uC2DC\uCF1C \uAD81\uADF9\uC801\uC73C\uB85C \uB3D9\uBB3C\uC2E4\uD5D8\uC744 \uB300\uCCB4\uD558\uACE0\uC790 \uD569\uB2C8\uB2E4.","Zefit is a preclinical CRO that predicts drug efficacy and toxicity with AI and tests those predictions in zebrafish. We use data from ZAIA to train ZEREUS, with the long-term goal of replacing animal testing.")}),c("div",{className:"zf-hero-links",children:[c("a",{href:"#platforms",children:[s("AI \uC608\uCE21 \uC11C\uBE44\uC2A4","AI Predictions")," ",l("span",{"aria-hidden":"true",children:"\u2193"})]}),c("a",{href:u,children:[s("CRO \uC11C\uBE44\uC2A4 \uBCF4\uAE30","CRO Services")," ",l("span",{"aria-hidden":"true",children:"\u2192"})]})]})]}),l(Yc,{})]}),c("div",{className:"landing_content_wrapper",children:[c("section",{className:"landing_company_intro_wrapper",id:"our-mission",children:[l("h2",{className:"company_title",children:"OUR MISSION"}),c("div",{className:"zf-intro",children:[l("h3",{children:s("\uB3D9\uBB3C\uC2E4\uD5D8 \uC5C6\uB294 \uC138\uC0C1\uC744 \uD5A5\uD574","Towards a world without animal testing")}),l("p",{className:"company_sub_title",children:s("\uC2E0\uC57D \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uC57D\uD6A8\uC640 \uC548\uC804\uC131\uC744 \uD3C9\uAC00\uD558\uB294 \uB3D9\uBB3C\uC2E4\uD5D8\uC740 \uB9CE\uC740 \uC2DC\uAC04\uACFC \uBE44\uC6A9\uC774 \uB4E4\uC5B4 \uCE58\uB8CC\uC81C \uAC1C\uBC1C\uC758 \uC8FC\uC694 \uC7A5\uBCBD \uC911 \uD558\uB098\uC785\uB2C8\uB2E4. \uC2E4\uD5D8\uB3D9\uBB3C\uC758 \uACE0\uD1B5\uC744 \uC904\uC5EC\uC57C \uD55C\uB2E4\uB294 \uC724\uB9AC\uC801 \uCC45\uC784\uB3C4 \uB530\uB985\uB2C8\uB2E4.","Animal studies to assess drug efficacy and safety can take considerable time and money, creating a major barrier to developing new treatments. Researchers also have an ethical responsibility to reduce animal suffering.")}),l("p",{className:"company_sub_title",children:s("\uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uB3C4 \uB3D9\uBB3C\uC2E4\uD5D8\uC785\uB2C8\uB2E4. \uC81C\uD54F\uC740 \uC624\uB298\uC758 \uC2E4\uD5D8\uC774 \uC55E\uC73C\uB85C \uD544\uC694\uD55C \uB3D9\uBB3C\uC2E4\uD5D8\uC744 \uC904\uC774\uB294 \uB370 \uC4F0\uC774\uB3C4\uB85D, \uAC80\uC99D \uACFC\uC815\uC5D0\uC11C \uC5BB\uC740 \uC0DD\uCCB4 \uBC18\uC751 \uB370\uC774\uD130\uB97C ZEREUS\uC758 \uD559\uC2B5\uC5D0 \uD65C\uC6A9\uD569\uB2C8\uB2E4.","Zebrafish studies are animal tests, too. We want today\u2019s studies to reduce the need for future animal testing. That is why we use eligible data from validation studies to retrain ZEREUS.")}),l("p",{className:"company_sub_title zf-mission-goal",children:s("\uC758\uC57D\uD488\uACFC \uD654\uD559\uC81C\uD488 \uAC1C\uBC1C\uC5D0\uC11C AI \uC608\uCE21\uC744 \uC2E0\uB8B0\uD560 \uC218 \uC788\uB294 \uBD84\uC57C\uBD80\uD130 \uB3D9\uBB3C\uC2E4\uD5D8\uC744 \uC904\uC5EC \uB098\uAC00\uB824 \uD569\uB2C8\uB2E4. \uAD81\uADF9\uC801\uC778 \uBAA9\uD45C\uB294 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uAE4C\uC9C0 AI\uB85C \uB300\uCCB4\uD558\uB294 \uAC83\uC785\uB2C8\uB2E4.","We aim to reduce new animal studies where predictions have proved reliable. Ultimately, we want AI to replace all animal testing in drug and chemical development, including tests in zebrafish.")})]}),c("a",{className:"zf-mission-link",href:r("/content/company#mission"),children:[s("\uC81C\uD54F\uC774 \uB3D9\uBB3C\uC2E4\uD5D8\uC744 \uB300\uCCB4\uD558\uB824\uB294 \uC774\uC720","Why we aim to replace animal testing")," \u2192"]}),l("img",{className:"company_image",src:mg+"static_main_img1.jpg",width:"800",height:"400",alt:s("\uC2E4\uD5D8\uC2E4\uC5D0\uC11C \uC2DC\uB8CC\uB97C \uAD00\uCC30\uD558\uB294 \uC5F0\uAD6C\uC790","A researcher examining a sample")}),l("h2",{className:"company_title",id:"why-zebrafish",children:"WHY ZEBRAFISH"}),c("div",{className:"zf-intro",children:[l("h3",{children:s("\uC65C \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8 \uB370\uC774\uD130\uC77C\uAE4C\uC694?","Why train AI on zebrafish data?")}),l("p",{className:"company_sub_title",children:s("AI\uAC00 \uBB3C\uC9C8\uC5D0 \uB530\uB978 \uC0DD\uCCB4 \uBC18\uC751\uC758 \uCC28\uC774\uB97C \uBC30\uC6B0\uB824\uBA74 \uAC19\uC740 \uC870\uAC74\uC5D0\uC11C \uC77C\uAD00\uB41C \uAE30\uC900\uC73C\uB85C \uCE21\uC815\uD55C \uB370\uC774\uD130\uAC00 \uB300\uB7C9\uC73C\uB85C \uD544\uC694\uD569\uB2C8\uB2E4.","To learn how compounds affect a living organism, AI needs a large body of responses measured under consistent conditions.")})]}),c("p",{className:"company_sub_title",children:[s("2013\uB144 \uC720\uC804\uCCB4 \uC5F0\uAD6C\uC5D0\uC11C \uB2F9\uC2DC \uC54C\uB824\uC9C4 \uC778\uAC04 \uC9C8\uD658 \uAD00\uB828 \uC720\uC804\uC790\uC758 \uC57D ","A 2013 genome study found zebrafish counterparts for about "),l("b",{className:"company_bold_text",children:"84%"}),s("\uC5D0 \uB300\uC751\uD558\uB294 \uC720\uC804\uC790\uAC00 \uC81C\uBE0C\uB77C\uD53C\uC26C\uC5D0\uC11C \uD655\uC778\uB410\uC2B5\uB2C8\uB2E4. \uB1CC\uC640 \uC2EC\uC7A5, \uAC04, \uC2E0\uC7A5 \uB4F1 \uC5EC\uB7EC \uC7A5\uAE30\uAC00 \uD568\uAED8 \uC791\uB3D9\uD558\uB294 \uC0C1\uD0DC\uC5D0\uC11C \uBB3C\uC9C8\uC758 \uC601\uD5A5\uC744 \uAD00\uCC30\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uD06C\uAE30\uAC00 \uC791\uACE0 \uBC1C\uB2EC\uC774 \uBE68\uB77C \uAC19\uC740 \uAE30\uAC04\uC5D0 \uC124\uCE58\uB958\uBCF4\uB2E4 \uD6E8\uC52C \uB9CE\uC740 \uBB3C\uC9C8\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."," of the human disease genes known at the time. Researchers can observe how a compound affects an organism with a functioning brain, heart, liver and kidneys. Small size and rapid development let researchers screen more compounds in the same time than in rodent studies.")]}),l("ul",{className:"company_link_button_wrapper",children:p.map(m=>l("li",{className:"company_link_button_box",children:c("a",{href:m.url,className:"company_link_button",children:[c("div",{className:"link_button_text_wrapper",children:[l("strong",{className:"link_button_title",children:m.name}),l("p",{className:"link_button_content",children:m.summary})]}),l("span",{className:"link_button_arrow","aria-hidden":"true",children:"\u2192"})]})},m.url))})]}),c("section",{className:"zf-foundry",id:"zereus","aria-labelledby":"flywheel-home-title",children:[l(Ji,{english:e}),l("div",{className:"zf-foundry-links",children:c("a",{className:"zf-all-services",href:r("/content/biofoundry"),children:[s("ZAIA \xD7 ZEREUS \uC790\uC138\uD788 \uBCF4\uAE30","Explore ZAIA \xD7 ZEREUS")," \u2192"]})})]}),l("section",{className:"landing_business_content",children:c("div",{className:"business_content_wrapper",children:[l("h2",{className:"business_title",children:"OUR BUSINESS"}),l("ul",{className:"business_card_wrapper",children:g.map(m=>l("li",{className:"business_card_out_wrapper",children:c("a",{href:m.url,className:"business_card_box",children:[l("div",{className:"business_card_image",style:{backgroundImage:"url("+mg+m.image+")"}}),c("div",{className:"business_card_text_box",children:[l("strong",{className:"business_card_title",children:m.name}),l("p",{className:"business_card_content",children:m.summary})]})]})},m.url))})]})}),c("div",{className:"zf-resources",id:"platforms",children:[c("section",{children:[l("h2",{className:"company_title",children:"AI PREDICTION"}),l(gg,{items:b})]}),c("section",{children:[l("h2",{className:"company_title",children:"CRO SERVICES"}),l(gg,{items:h}),c("a",{className:"zf-all-services",href:u,children:[s("\uAC1C\uBC1C \uB2E8\uACC4\uBCC4 \uC11C\uBE44\uC2A4 \uBCF4\uAE30","Browse by development stage")," \u2192"]})]})]}),l(Gc,{english:e}),l(Rt,{items:e?t.map(m=>({...m,title:m.title_en||m.title})):t,english:e}),l("section",{className:"landing_contact_container",children:c("div",{className:"landing_contact_content_wrapper",children:[l("h2",{className:"contact_title",children:"CONTACT US"}),l("p",{className:"contact_content",children:s("\uD6C4\uBCF4\uBB3C\uC9C8 \uC120\uBCC4\uC774\uB098 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uC744 \uACC4\uD68D\uD558\uACE0 \uACC4\uC2E0\uAC00\uC694?","Planning a screening project or a zebrafish study?")}),c("a",{href:r("/requests"),className:"contact_button",children:[l("svg",{className:"contact_button_svg",viewBox:"0 0 182 56",preserveAspectRatio:"none","aria-hidden":"true",children:l("rect",{className:"contact_button_svg_child",x:"1",y:"1",width:"180",height:"54"})}),c("span",{className:"contact_button_text",children:[s("\uC2DC\uD5D8 \uBB38\uC758\uD558\uAE30","Contact us"),l("img",{className:"contact_button_arrow",src:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGwAAAAgCAYAAAD3/J3aAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAD4SURBVHgB7drbDYJAEEbhWSvADiiBEizFDsQKtBPpgBKwE0qADsbduMZLuL05k5wvIWri25/lkKgIALijqmW8julVYFsea9C3g8CuOFCn3wZOmmE/p+ulE9g0M1hyEdgzcUtUembYxEPHp56eGRRHqRdOGT2zKA7TLIxWC2yJoxT5FkjPvIijVCs9KwS20DOH4jCt0jM/6JlDuWdKzxxZ6VkrsIeeObOhZ5XAlvSQofTMF3rmkC7/FEPPrFnp2UDPDKJnDq307CawZ0vPQv5i+nAS/FuRryljCGEf9PlPnqvAg3MarI9vSoEH407mjyDsKdJgd4EXzQPE3fyDUwXFFAAAAABJRU5ErkJggg==",alt:""})]})]})]})})]})]})}function Fc(){return l(to,{})}function Jc(){return l(to,{english:!0})}var no=[{id:"\uBAA8\uB378",icon:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_i-img2.png",title:`\uB9DE\uCDA4\uD615 \uC81C\uBE0C\uB77C\uD53C\uC26C
\uC9C8\uBCD1\uBAA8\uB378`,title_en:"Customized zebrafish disease model",content:"\uBCF4\uC720\uD55C \uC720\uC804\uC790 \uD3B8\uC9D1\uAE30\uC220\uC744 \uD65C\uC6A9\uD558\uC5EC \uC9C8\uD658 \uB9DE\uCDA4\uD615 \uC9C8\uBCD1\uBAA8\uB378\uC744 \uC81C\uC791\uD560 \uC218 \uC788\uB294 \uC804\uBB38\uC778\uB825\uACFC \uC2E4\uD5D8\uB3D9\uBB3C\uC744 \uC0AC\uC721\uD560 \uC218 \uC788\uB294 \uC2DC\uC124\uC744 \uD655\uBCF4\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",content_en:"Using genome editing, we have specialists who can produce customized disease models, and facilities to raise the models.",color:"#00AEEF",titlecolor:"#",textcolor:"#E7F8FF"},{id:"\uC778\uD504\uB77C",icon:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_i-img3.png",title:`\uC790\uB3D9\uD654\uB41C \uC2E4\uD5D8
\uC778\uD504\uB77C`,title_en:"AI based experimental infrastructure",content:"\uC790\uB3D9\uD654\uB41C \uC2E4\uD5D8 \uC7A5\uBE44\uB294 \uC2E0\uC18D\uD55C \uC2E4\uD5D8\uC774 \uAC00\uB2A5\uD558\uB3C4\uB85D \uD558\uBA70 \uD3B8\uCC28\uAC00 \uC801\uC740 \uB370\uC774\uD130\uB97C \uD655\uBCF4\uD560 \uC218 \uC788\uAC8C \uD569\uB2C8\uB2E4.",content_en:"AI based experimental equipment enables rapid and allows for less deviant data.",color:"#0190D6",titlecolor:"#002a3f",textcolor:"#EEF9FF"},{id:"\uBE45\uB370\uC774\uD130",icon:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_i-img4.png",title:`In-vivo \uB300\uC0C1 \uC57D\uB9AC
\uD6A8\uACFC \uBE45\uB370\uC774\uD130`,title_en:"In-vivo big data with pharmacological effects",content:"In-vivo \uB2E8\uACC4\uC758 \uD654\uD569\uBB3C \uD14C\uC2A4\uD2B8 \uBE45\uB370\uC774\uD130\uB97C \uD655\uBCF4\uD558\uACE0 \uC788\uC73C\uBA70 \uC774\uB97C \uAE30\uBC18\uC73C\uB85C \uD654\uD569\uBB3C\uC758 \uC548\uC804\uC131\uACFC \uC720\uD6A8\uC131\uC744 \uC608\uCE21\uD569\uB2C8\uB2E4.",content_en:"We have compound test big data of in-vivo stage, and based on this, we predict the safety and efficacy of compounds.",color:"#0065c3",titlecolor:"#00182e",textcolor:"#EEF9FF"}],Zn=[{id:0,service:"Overview",model:"Overview",model_en:"Service introduction",thumbnail:"",introduce:[],introduce_en:[]},{id:1,service:"CNS_FIT",model:"\uC911\uCD94\uC2E0\uACBD\uACC4 \uC9C8\uD658 \uBAA8\uB378",model_en:"Central nervous system models",thumbnail:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_CNS_FIT.jpg",introduce:["\uC54C\uCE20\uD558\uC774\uBA38\uBCD1, \uD30C\uD0A8\uC2A8\uBCD1, \uB1CC\uC804\uC99D \uB4F1 \uC911\uCD94\uC2E0\uACBD\uACC4 \uC9C8\uD658\uC758 \uD2B9\uC9D5\uC744 \uBCF4\uC774\uB294 \uC81C\uBE0C\uB77C\uD53C\uC26C\uC5D0\uC11C \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uD6A8\uACFC\uB97C \uD3C9\uAC00\uD569\uB2C8\uB2E4.","AI\uB85C \uC120\uBCC4\uD55C \uBB3C\uC9C8\uC774 \uC2E4\uC81C\uB85C \uC5B4\uB5A4 \uBC18\uC751\uC744 \uC77C\uC73C\uD0A4\uB294\uC9C0 \uD655\uC778\uD569\uB2C8\uB2E4. \uC9C8\uD658\uC5D0 \uB530\uB77C \uC6C0\uC9C1\uC784\uACFC \uC778\uC9C0 \uAE30\uB2A5, \uB1CC\uD30C \uBCC0\uD654\uB97C \uAC19\uC740 \uAE30\uC900\uC73C\uB85C \uCE21\uC815\uD574 \uBB3C\uC9C8\uBCC4 \uACB0\uACFC\uB97C \uBE44\uAD50\uD569\uB2C8\uB2E4."],introduce_en:["We assess drug candidates in zebrafish models of neurological conditions including Alzheimer\u2019s disease, Parkinson\u2019s disease and epilepsy.","For candidates prioritized by AI, we test how the fish respond. Depending on the model, we compare movement, cognition or brain activity across compounds using consistent criteria."],content:[{name:"\uC54C\uCE20\uD558\uC774\uBA38 \uBAA8\uB378 \uC11C\uBE44\uC2A4",name_en:"Alzheimer\u2019s disease model",image:["https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/CNS_FIT_tap1_001.png"],image_info:["\uC9C8\uD658\uBAA8\uB378: Amyloid Beta-induced zebrafish model"],image_info_en:["Disease Model: Amyloid beta\u2013induced zebrafish model"],info:[{title:"\uC778\uC9C0\uB2A5 \uC7A5\uC560 \uBD84\uC11D \uC2DC\uD5D8",text:"Red ball \uBC0F T-maze\uB97C \uD65C\uC6A9\uD558\uC5EC \uD589\uB3D9 \uCD94\uC801\uC744 \uD1B5\uD574 \uC778\uC9C0\uB2A5\uC744 \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"\uBCA0\uD0C0\uC544\uBC00\uB85C\uC774\uB4DC \uBD84\uD574\uB2A5 \uC2DC\uD5D8",text:"\uD615\uAD11 \uD0DC\uAE45\uB41C \uBCA0\uD0C0 \uC544\uBC00\uB85C\uC774\uB4DC\uB97C \uCD2C\uC601\uD558\uC5EC \uBCA0\uD0C0 \uC544\uBC00\uB85C\uC774\uB4DC \uBD84\uD574\uB2A5\uC744 \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"\uC54C\uCE20\uD558\uC774\uBA38 \uBC0F \uC5FC\uC99D \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBD84\uC11D",text:"qPCR \uBC0F Western Blot \uC2DC\uD5D8\uC744 \uD1B5\uD574 \uC9C8\uBCD1 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBCC0\uD654\uB97C \uD3C9\uAC00\uD569\uB2C8\uB2E4."}],info_en:[{title:"Cognitive Impairment Assessment",text:"Cognitive function is evaluated through behavioral tracking using Red Ball and T-maze assays."},{title:"Beta-Amyloid Degradation Assay",text:"Beta-amyloid degradation is assessed by imaging fluorescently labeled beta-amyloid."},{title:"Alzheimer\u2019s Disease and Inflammation-Related Biomarker Analysis",text:"Changes in disease-related biomarkers are analyzed using qPCR and Western blot assays."}]},{name:"\uD30C\uD0A8\uC2A8 \uBAA8\uB378 \uC11C\uBE44\uC2A4",name_en:"Parkinson\u2019s disease model",image:["https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/CNS_FIT_tap2_001.png"],image_info:["\uC9C8\uD658\uBAA8\uB378: MTPT or 6-OHDA-induced zebrafish model"],image_info_en:["Disease Model: MTPT or 6-OHDA-induced zebrafish model"],info:[{title:"\uC6B4\uB3D9\uC131 \uD3C9\uAC00 \uC2DC\uD5D8",text:"\uBE44\uB514\uC624 \uAE30\uBC18 \uD589\uB3D9 \uBD84\uC11D\uC744 \uD1B5\uD574 \uC774\uB3D9\uAC70\uB9AC \uBC0F \uC6B4\uB3D9\uC131\uC744 \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"Dopaminergic neuron \uC870\uC9C1 \uBCF4\uD638 \uBC0F \uC7AC\uC0DD \uD3C9\uAC00 \uC2DC\uD5D8",text:"Dopaminergic neuron\uC744 staining \uD55C \uD6C4 \uC774\uBBF8\uC9C0\uB85C \uBD84\uC11D\uD558\uC5EC \uBCF4\uD638 \uBC0F \uC7AC\uC0DD \uB2A5\uB825\uC744 \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"\uD30C\uD0A8\uC2A8 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBD84\uC11D",text:"qPCR \uBC0F Western Blot \uC2DC\uD5D8\uC744 \uD1B5\uD574 \uC9C8\uBCD1 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBCC0\uD654\uB97C \uD3C9\uAC00\uD569\uB2C8\uB2E4."}],info_en:[{title:"Motor Function Assessment",text:"We use video recordings to assess distance traveled and locomotor activity."},{title:"Dopaminergic Neuron Protection and Regeneration Assay",text:"Neuroprotective and regenerative effects are assessed by staining dopaminergic neurons and analyzing the resulting images."},{title:"Parkinson\u2019s Disease\u2013Related Biomarker Analysis",text:"Changes in disease-associated biomarkers are analyzed using qPCR and Western blot assays."}]},{name:"\uB1CC\uC804\uC99D \uBAA8\uB378 \uC11C\uBE44\uC2A4",name_en:"Epilepsy model",image:["https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/CNS_FIT_tap3_001.png"],image_info:["\uC9C8\uD658\uBAA8\uB378: PTZ-induced or gene modified zebrafish model"],image_info_en:["Disease model \u2014 PTZ-induced or genetically modified zebrafish"],info:[{title:"\uC6B4\uB3D9\uC131 \uD3C9\uAC00 \uC2DC\uD5D8",text:"\uBE44\uB514\uC624 \uAE30\uBC18 \uD589\uB3D9 \uBD84\uC11D\uC744 \uD1B5\uD574 \uC774\uB3D9\uAC70\uB9AC \uBC0F \uBC1C\uC791 \uD328\uD134\uC744 \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"EEG \uD3C9\uAC00 \uC2DC\uD5D8",text:"\uB1CC\uC5D0\uC11C \uBC1C\uC0DD\uD558\uB294 \uC804\uAE30\uC0DD\uB9AC\uD559\uC801 \uC2E0\uD638\uB97C \uC804\uADF9\uC73C\uB85C \uCE21\uC815\uD558\uC5EC \uBC1C\uC791 \uD328\uD134\uC744 \uBD84\uC11D\uD569\uB2C8\uB2E4."},{title:"\uB1CC\uC804\uC99D \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBD84\uC11D",text:"qPCR \uBC0F Western Blot \uC2DC\uD5D8\uC744 \uD1B5\uD574 \uC9C8\uBCD1 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBCC0\uD654\uB97C \uD3C9\uAC00\uD569\uB2C8\uB2E4."}],info_en:[{title:"Motor Activity and Seizure Behavior Assessment",text:"We use video recordings to assess distance traveled and seizure patterns."},{title:"EEG Assessment",text:"Seizure patterns are analyzed by recording electrophysiological signals from the brain using electrodes."},{title:"Epilepsy-Related Biomarker Analysis",text:"Changes in disease-associated biomarkers are analyzed using qPCR and Western blot assays."}]},{name:"\uC6B0\uC6B8\uC99D \uBC0F \uBD88\uC548\uC99D \uBAA8\uB378",name_en:"Depression and anxiety model",image:["https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/CNS_FIT_tap4_001.png"],image_info:["\uC9C8\uD658\uBAA8\uB378: Light-to-darkness transition model"],image_info_en:["Disease Model: Light-to-darkness transition model"],info:[{title:"Thigmotaxis \uD3C9\uAC00 \uC2DC\uD5D8",text:"\uBE44\uB514\uC624 \uAE30\uBC18 \uD589\uB3D9 \uBD84\uC11D\uC744 \uD1B5\uD574 Thigmotaxis \uD589\uB3D9\uC744 \uC815\uB7C9\uC801\uC73C\uB85C \uD3C9\uAC00\uD569\uB2C8\uB2E4."}],info_en:[{title:"Thigmotaxis Assessment",text:"We quantify thigmotaxis using video recordings of zebrafish behavior."}]}]},{id:2,service:"Meta_FIT",model:"\uB300\uC0AC\uC9C8\uD658\uACFC \uAC04 \uC190\uC0C1 \uBAA8\uB378",model_en:"Metabolic disease and liver injury",thumbnail:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_Meta_FIT.jpg",introduce:["\uC81C\uBE0C\uB77C\uD53C\uC26C \uBE44\uB9CC, \uC9C0\uBC29\uAC04, \uAE09\uC131 \uC54C\uCF54\uC62C\uC131 \uAC04 \uC190\uC0C1 \uBAA8\uB378\uC744 \uC774\uC6A9\uD574 \uD6C4\uBCF4\uBB3C\uC9C8\uC774 \uC9C0\uBC29 \uCD95\uC801\uACFC \uAC04 \uC190\uC0C1\uC5D0 \uBBF8\uCE58\uB294 \uC601\uD5A5\uC744 \uD3C9\uAC00\uD569\uB2C8\uB2E4.","\uC601\uC0C1\uC5D0\uC11C \uD655\uC778\uD55C \uBCC0\uD654\uC640 \uC9C8\uD658 \uAD00\uB828 \uC0DD\uCCB4\uC9C0\uD45C\uB97C \uD568\uAED8 \uC0B4\uD3B4\uBD05\uB2C8\uB2E4. \uAC19\uC740 \uBAA8\uB378\uC5D0\uC11C \uC5BB\uC740 \uACB0\uACFC\uB97C \uBB3C\uC9C8\uBCC4\uB85C \uBE44\uAD50\uD574 \uD6C4\uC18D \uC2DC\uD5D8\uC5D0 \uC0AC\uC6A9\uD560 \uD6C4\uBCF4\uB97C \uC881\uD799\uB2C8\uB2E4."],introduce_en:["We use zebrafish models of obesity, fatty liver disease and acute alcohol-related liver injury to assess how compounds affect fat accumulation and liver health.","We interpret imaging results alongside disease biomarkers. Comparing compounds in the same model helps researchers select candidates for further testing."],content:[{name:"\uBE44\uB9CC \uBAA8\uB378",name_en:"Obesity model",image:["https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/Meta_FIT_tab1_02.png"],image_info:["\uC9C8\uD658\uBAA8\uB378: High fat induced Obesity model"],image_info_en:["Disease model \u2014 High-fat diet\u2013induced obesity"],info:[{title:"BMI \uD3C9\uAC00 \uC2DC\uD5D8",text:"BMI \uBD84\uC11D\uC744 \uD1B5\uD574 \uBAB8\uBB34\uAC8C \uC99D\uAC00\uB97C \uC815\uB7C9\uC801\uC73C\uB85C \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"ORO gray value \uD3C9\uAC00 \uC2DC\uD5D8",text:"Oi Red O staining\uC744 \uD1B5\uD574 \uC804\uC2E0\uC5D0 \uCD95\uC801\uB41C \uC9C0\uBC29\uC744 \uC815\uB7C9\uC801\uC73C\uB85C \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"\uBE44\uB9CC \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBD84\uC11D",text:"qPCR \uBC0F Western Blot \uC2DC\uD5D8\uC744 \uD1B5\uD574 \uC9C8\uBCD1 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBCC0\uD654\uB97C \uD3C9\uAC00\uD569\uB2C8\uB2E4."}],info_en:[{title:"BMI Assessment",text:"Weight gain is quantitatively evaluated through BMI analysis."},{title:"Oil Red O (ORO) Gray Value Analysis",text:"Systemic lipid accumulation is quantitatively assessed by analyzing gray values following Oil Red O staining."},{title:"Obesity-Related Biomarker Analysis",text:"Changes in obesity-associated biomarkers are analyzed using qPCR and Western blot assays."}]},{name:"\uAE09\uC131 \uC54C\uCF54\uC62C\uC131 \uAC04 \uC190\uC0C1 \uBAA8\uB378",name_en:"Acute alcohol-related liver injury model",image:["https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_figure1.jpg","https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_figure2.jpg","https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_figure3.jpg"],image_info:["\uC9C8\uD658\uBAA8\uB378: Alcohol induced MASLD/MASH model"],image_info_en:["Disease model \u2014 Alcohol-induced liver injury"],info:[{title:"Liver gray Value \uD3C9\uAC00 \uC2DC\uD5D8",text:"Oi Red O staining\uC744 \uD1B5\uD574 \uAC04\uC5D0 \uCD95\uC801\uB41C \uC9C0\uBC29\uC744 \uC815\uB7C9\uC801\uC73C\uB85C \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"\uAC04 \uC190\uC0C1 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBD84\uC11D",text:"qPCR \uBC0F Western Blot \uC2DC\uD5D8\uC744 \uD1B5\uD574 \uC9C8\uBCD1 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBCC0\uD654\uB97C \uD3C9\uAC00\uD569\uB2C8\uB2E4."}],info_en:[{title:"Liver Lipid Accumulation (Gray Value) Analysis",text:"Hepatic lipid accumulation is quantitatively assessed by gray value analysis following Oil Red O staining."},{title:"Liver Injury\u2013Related Biomarker Analysis",text:"Changes in liver injury\u2013associated biomarkers are analyzed using qPCR and Western blot assays."}]},{name:"\uBE44\uC54C\uCF5C\uC131 \uC9C0\uBC29\uAC04 \uBAA8\uB378(NAFLD/NASH)",name_en:"Nonalcoholic fatty liver disease model (NAFLD/NASH)",image:["https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_figure4.jpeg"],image_info:["\uC9C8\uD658\uBAA8\uB378: High fat induced MASLD/MASH model"],image_info_en:["Disease model \u2014 High-fat diet\u2013induced MASLD/MASH"],info:[{title:"Liver gray Value \uD3C9\uAC00 \uC2DC\uD5D8",text:"Oi Red O staining\uC744 \uD1B5\uD574 \uAC04\uC5D0 \uCD95\uC801\uB41C \uC9C0\uBC29\uC744 \uC815\uB7C9\uC801\uC73C\uB85C \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"\uC9C0\uBC29\uAC04 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBD84\uC11D",text:"qPCR \uBC0F Western Blot \uC2DC\uD5D8\uC744 \uD1B5\uD574 \uC9C8\uBCD1 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBCC0\uD654\uB97C \uD3C9\uAC00\uD569\uB2C8\uB2E4."}],info_en:[{title:"Hepatic Lipid Accumulation (Gray Value) Analysis",text:"Hepatic lipid accumulation is quantitatively assessed by gray value analysis following Oil Red O staining."},{title:"Fatty Liver Disease\u2013Related Biomarker Analysis",text:"Changes in fatty liver disease\u2013associated biomarkers are analyzed using qPCR and Western blot assays."}]}]},{id:3,service:"Onco_FIT",model:"\uC554\uC138\uD3EC\uC8FC \uC774\uC2DD \uBAA8\uB378(CDX)",model_en:"Zebrafish tumor models (CDX)",thumbnail:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_oncofit_image.jpg",introduce:["\uC554\uC138\uD3EC\uC8FC\uB97C \uC774\uC2DD\uD55C \uC81C\uBE0C\uB77C\uD53C\uC26C\uC5D0\uC11C \uD56D\uC554 \uD6C4\uBCF4\uBB3C\uC9C8\uC774 \uC885\uC591\uC758 \uC131\uC7A5\uACFC \uC804\uC774\uC5D0 \uBBF8\uCE58\uB294 \uC601\uD5A5\uC744 \uAD00\uCC30\uD569\uB2C8\uB2E4.","\uD22C\uBA85\uD55C \uC81C\uBE0C\uB77C\uD53C\uC26C \uCE58\uC5B4\uC5D0\uC11C \uC554\uC138\uD3EC\uC758 \uC99D\uC2DD\uACFC \uC774\uB3D9\uC744 \uC601\uC0C1\uC73C\uB85C \uCD94\uC801\uD569\uB2C8\uB2E4. \uC5F0\uAD6C \uBAA9\uC801\uC5D0 \uB530\uB77C \uD608\uAD00 \uD615\uC131\uACFC \uC554 \uAD00\uB828 \uC0DD\uCCB4\uC9C0\uD45C\uB3C4 \uBD84\uC11D\uD574 \uD6C4\uBCF4\uBB3C\uC9C8\uBCC4 \uBC18\uC751\uC744 \uBE44\uAD50\uD569\uB2C8\uB2E4."],introduce_en:["We assess how anticancer candidates affect tumor growth and spread in zebrafish with cell line-derived xenografts (CDX).","Transparent larvae let us track cancer cell growth and movement by imaging. We can also compare blood vessel formation and cancer biomarkers across compounds."],content:[{name:"\uC81C\uACF5 \uB370\uC774\uD130",name_en:"Data provided",image:["https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/Onco_FIT_tap1_01.png"],image_info:["\uC9C8\uD658\uBAA8\uB378: Cell derived xenografts(CDX/PDX) model"],image_info_en:["Disease model \u2014 Xenografts (CDX/PDX)"],info:[{title:"Proliferation \uD3C9\uAC00 \uC2DC\uD5D8",text:"\uC774\uC2DD\uD55C \uC554\uC138\uD3EC\uB97C \uC5FC\uC0C9\uD558\uC5EC \uC138\uD3EC\uC758 \uD06C\uAE30\uB97C \uCE21\uC815\uD558\uC5EC \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"Metastasis \uD3C9\uAC00 \uC2DC\uD5D8",text:"\uC774\uC2DD\uD55C \uC554 \uC138\uD3EC\uB97C \uC5FC\uC0C9\uD558\uC5EC \uC6D0\uBC1C \uC885\uC591 \uBD80\uC704 \uC774\uC678\uC758 \uC554 \uC138\uD3EC \uC0DD\uCC29 \uC815\uB3C4\uB97C \uD3C9\uAC00\uD569\uB2C8\uB2E4. "},{title:"Angiogenesis \uD3C9\uAC00 \uC2DC\uD5D8",text:"\uC774\uC2DD\uD568 \uC554 \uC138\uD3EC \uC870\uC9C1\uC5D0\uC11C\uC758 \uC2E0\uC0DD \uD608\uAD00 \uC99D\uAC00 \uC815\uB3C4\uB97C \uD3C9\uAC00\uD569\uB2C8\uB2E4."},{title:"\uC554 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4 \uBD84\uC11D",text:"IHC staining\uC744 \uD1B5\uD574 \uC9C8\uBCD1 \uC5F0\uAD00 \uBC14\uC774\uC624\uB9C8\uCEE4\uC758 \uBCC0\uD654\uB97C \uD3C9\uAC00\uD569\uB2C8\uB2E4."}],info_en:[{title:"Tumor Cell Proliferation Assessment",text:"We assess proliferation by staining the transplanted cancer cells and measuring their size."},{title:"Metastasis Assessment",text:"Metastatic potential is assessed by staining transplanted cancer cells and evaluating their engraftment at sites outside the primary tumor region."},{title:"Angiogenesis Assessment",text:"Tumor-induced angiogenesis is evaluated by assessing the extent of neovascularization within transplanted cancer cell\u2013derived tissues."},{title:"Cancer-Related Biomarker Analysis",text:"Changes in disease-associated biomarkers are evaluated using immunohistochemistry (IHC) staining."}]},{name:"\uBB3C\uC9C8\uBCC4 \uC81C\uACF5 \uC11C\uBE44\uC2A4",name_en:"Services by compound type",image:[],info:[{title:"\uC18C\uBD84\uC790",text:"\uC0DD\uCCB4 \uB0B4 \uC554 \uBAA8\uB378\uC5D0\uC11C \uB9CE\uC740 \uC18C\uBD84\uC790\uB97C \uC2A4\uD06C\uB9AC\uB2DD\uD558\uC5EC \uCD94\uAC00\uAC1C\uBC1C \uC758\uC0AC\uACB0\uC815\uACFC \uB9AC\uB4DC \uBB3C\uC9C8 \uC120\uD0DD\uC744 \uC704\uD55C \uCD5C\uC0C1\uC758 \uAE30\uBC18\uC744 \uC81C\uACF5\uD569\uB2C8\uB2E4. \uC6B0\uB9AC\uB294 \uC18C\uC218\uC131\uC774 \uAC15\uD55C \uD654\uD569\uBB3C, \uB2E4\uC591\uD55C \uC720\uD615\uC758 \uBE44\uD788\uD074, \uC804\uB2EC \uACBD\uB85C \uBC0F \uD45C\uC801\uD654 \uC694\uBC95\uC744 \uD3EC\uD568\uD558\uC5EC \uB2E4\uC591\uD55C \uC6A9\uD574\uB3C4\uC758 \uD654\uD569\uBB3C\uC5D0 \uB300\uD55C \uC11C\uBE44\uC2A4 \uACBD\uD5D8\uC774 \uC788\uC2B5\uB2C8\uB2E4."},{title:"\uACE0\uBD84\uC790",text:"\uC6B0\uB9AC\uB294 \uD56D\uC554\uCE58\uB8CC\uB97C \uC704\uD55C \uACE0\uCC98\uB9AC\uB7C9 \uC2A4\uD06C\uB9AC\uB2DD \uC11C\uBE44\uC2A4\uB97C \uC81C\uACF5\uD569\uB2C8\uB2E4. ADC \uB610\uB294 \uD56D\uCCB4, \uAE30\uD0C0 \uC0DD\uBB3C\uD559\uC801 \uC81C\uC81C, \uB098\uB178\uC785\uC790 \uC804\uB2EC \uC2DC\uC2A4\uD15C \uB610\uB294 \uC720\uC804\uC790 \uCE58\uB8CC\uC6A9 \uBCA1\uD130\uC640 \uAC19\uC740 \uD070 \uBD84\uC790\uB97C \uAC1C\uBCC4\uC801\uC73C\uB85C \uB610\uB294 \uC870\uD569\uD558\uC5EC \uD14C\uC2A4\uD2B8\uD569\uB2C8\uB2E4. \uD14C\uC2A4\uD2B8 \uBD84\uC790\uB97C \uC885\uC591 \uC138\uD3EC\uC640 \uD568\uAED8 \uC8FC\uC785\uD558\uC5EC \uC885\uC591 \uB0B4 \uBD84\uC790\uC758 \uC548\uC815\uC801\uC774\uACE0 \uC7AC\uD604 \uAC00\uB2A5\uD55C \uB18D\uB3C4\uB97C \uBCF4\uC7A5\uD558\uAC70\uB098 \uD654\uD569\uBB3C\uC758 \uC758\uB3C4\uB41C \uC784\uC0C1 \uC804\uB2EC \uACBD\uB85C\uB97C \uC7AC\uD604\uD558\uAE30 \uC704\uD574 IV\uB85C \uC8FC\uC785\uD569\uB2C8\uB2E4."}],info_en:[{title:"Small molecules",text:"We screen small molecules in living tumor models to help researchers select leads and plan further development. Our experience covers compounds with a range of solubilities, including highly hydrophobic compounds, as well as different vehicles, routes of administration and targeted therapies."},{title:"Large molecules",text:"We provide high-throughput screening for cancer therapies. We assess antibody\u2013drug conjugates, antibodies, other biologics, nanoparticle delivery systems and gene therapy vectors individually or in combination. Our studies can evaluate reproducible exposure within a tumor or reflect the intended clinical route of administration."}]}]},{id:4,service:"Gene_FIT",model:"\uB9DE\uCDA4\uD615 \uC81C\uBE0C\uB77C\uD53C\uC26C \uBAA8\uB378",model_en:"Custom zebrafish models",thumbnail:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_gene_image.jpg",introduce:["\uC5F0\uAD6C \uB300\uC0C1 \uC720\uC804\uC790\uC640 \uD655\uC778\uD558\uB824\uB294 \uC9C8\uD658\uC758 \uD2B9\uC9D5\uC5D0 \uB9DE\uCDB0 \uC81C\uBE0C\uB77C\uD53C\uC26C \uBAA8\uB378\uC744 \uC81C\uC791\uD569\uB2C8\uB2E4. \uC720\uC804\uC790 \uAE30\uB2A5\uC744 \uC5F0\uAD6C\uD558\uAE30 \uC704\uD55C \uB179\uC544\uC6C3, \uB179\uC778, \uB179\uB2E4\uC6B4 \uBAA8\uB378\uC744 \uC81C\uACF5\uD569\uB2C8\uB2E4.","\uBAA8\uB378\uC5D0 \uB098\uD0C0\uB098\uB294 \uBCC0\uD654\uB97C \uBC14\uD0D5\uC73C\uB85C \uC57D\uD6A8\uB97C \uD3C9\uAC00\uD560 \uC9C0\uD45C\uB97C \uC815\uD569\uB2C8\uB2E4. \uC774\uB97C \uD1B5\uD574 \uAC19\uC740 \uC720\uC804\uC801 \uBC30\uACBD\uC5D0\uC11C \uD6C4\uBCF4\uBB3C\uC9C8\uBCC4 \uBC18\uC751\uC744 \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."],introduce_en:["We develop zebrafish models tailored to the gene and disease features under study. Options include knockout, knock-in and knockdown models.","The traits observed in each model guide the choice of efficacy measures. This allows researchers to compare responses to different compounds in the same genetic background."],content:[{name:"Knock-out lines \uC81C\uC791",name_en:"Knockout lines",image:[],info:[{title:"Knock-out lines \uC81C\uC791",text:`CRISPR/Cas9 system\uC744 \uC0AC\uC6A9\uD558\uC5EC \uC720\uC804\uC790\uC758 CDS \uB610\uB294 integral regulatory domains\uC744 \uBC29\uD574\uD558\uAC70\uB098 \uC720\uC804\uC790 \uD06C\uAE30\uC5D0 \uB530\uB978 \uC804\uCCB4 \uB3C4\uBA54\uC778 \uB610\uB294 CDS\uB97C \uC81C\uAC70\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.

\uC774 \uAE30\uC220\uC740 100%\uC5D0 \uAC00\uAE4C\uC6B4 \uB192\uC740 \uD6A8\uC728\uB85C mutagenesis\uAC00 \uAC00\uB2A5\uD558\uACE0, \uB192\uC740 \uC131\uACF5\uB960\uC758 KO \uC138\uB300 \uC81C\uC791\uC774 \uAC00\uB2A5\uD569\uB2C8\uB2E4.
\uC218\uC694\uC790\uAC00 \uC6D0\uD558\uB294 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC720\uC804\uC790 \uBCC0\uD615 \uBAA8\uB378\uC744 \uB9DE\uCDA4\uD615\uC73C\uB85C \uC0DD\uC131\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`}],info_en:[{title:"Knockout lines",text:`We develop custom zebrafish knockout models using CRISPR/Cas9. Depending on the size of the gene, the changes can affect a coding sequence or an essential regulatory region, or remove an entire domain or coding sequence.

Mutagenesis efficiency can approach 100%, supporting a high success rate in generating knockout lines.`}]},{name:"Knock-in lines \uC81C\uC791",name_en:"Knock-in lines",image:[],info:[{title:"Knock-in lines \uC81C\uC791",text:`CRISPR/Cas9 system\uC744 \uC0AC\uC6A9\uD558\uC5EC \uC9E7\uC740 \uB274\uD074\uB808\uC624\uD0C0\uC774\uB4DC \uC11C\uC5F4(IoxP site, \uC810 \uB3CC\uC5F0\uBCC0\uC774, \uB2E8\uBC31\uC9C8 tags) \uB610\uB294 exogenous DNA(\uBCC0\uD615\uB41C CDS \uC720\uC804\uC790 \uB610\uB294 reporter \uC720\uC804\uC790)\uC758 \uAE34 \uC11C\uC5F4\uC744 \uC0BD\uC785\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.

\uC774 \uAE30\uC220\uC740 mRNA injection\uC73C\uB85C \uC778\uD55C \uC720\uC804\uC790 \uACFC\uBC1C\uD604\uACFC \uB2EC\uB9AC \uC81C\uBE0C\uB77C\uD53C\uC26C \uC720\uC804\uC790\uC5D0\uC11C \uC548\uC815\uC801\uC774\uACE0, \uC601\uAD6C\uC801\uC778 \uD3B8\uC9D1\uC744 \uC720\uB3C4\uD569\uB2C8\uB2E4.
Tol2 transgenesis\uC5D0 \uBE44\uD574 CRISPR/Cas9\uC740 \uB35C \uD6A8\uC728\uC801\uC774\uB098, \uD6E8\uC52C \uB354 \uC815\uD655\uD569\uB2C8\uB2E4.`}],info_en:[{title:"Knock-in lines",text:`Our CRISPR/Cas9 knock-in models can incorporate short genetic changes, such as a loxP site, a point mutation or a protein tag, as well as longer sequences such as a modified coding sequence or a reporter gene.

These changes are stable and permanent, unlike the overexpression associated with mRNA injection. CRISPR/Cas9 is less efficient than Tol2 transgenesis but offers greater precision.`}]},{name:"Knock-down lines \uC81C\uC791",name_en:"Knockdown lines",image:[],info:[{title:"Knock-down lines \uC81C\uC791",text:`morpholino oligonucleotides(MO)\uB97C \uC0AC\uC6A9\uD558\uC5EC F0\uC5D0\uC11C KD\uC744 \uC0DD\uC131\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. Genome DNA\uB97C \uC190\uC0C1\uC2DC\uD0A4\uC9C0 \uC54A\uC73C\uBA74\uC11C \uC804\uC0AC\uB41C mRNA\uB97C \uBCC0\uACBD\uD569\uB2C8\uB2E4.

\uC774 \uAE30\uC220\uC744 \uD65C\uC6A9\uD558\uBA74 \uC5EC\uB7EC \uD6C4\uBCF4 \uC720\uC804\uC790\uC758 High-throughput screeening\uC774 \uAC00\uB2A5\uD558\uACE0,
KO line \uC81C\uC791 \uC804\uC5D0 \uD45C\uD604\uD615\uC744 \uBBF8\uB9AC \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.
\uB610\uD55C, KO \uC720\uBC1C \uD45C\uD604\uD615\uC744 \uC138\uD3EC, \uC870\uC9C1 \uB610\uB294 \uAE30\uAD00 \uC218\uC900\uC5D0\uC11C detection \uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.`}],info_en:[{title:"Knockdown lines",text:`Our F0 zebrafish knockdown models use morpholino oligonucleotides to affect mRNA without damaging genomic DNA.

These models support high-throughput screening of multiple candidate genes and let researchers examine phenotypes before developing knockout lines. Researchers can also assess knockout phenotypes at the cell, tissue or organ level.`}]}]},{id:5,service:"Tox_FIT",model:"\uC0DD\uCCB4 \uB3C5\uC131 \uD3C9\uAC00",model_en:"In vivo toxicity assessment",thumbnail:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_Toxicology.jpg",introduce:["\uC81C\uBE0C\uB77C\uD53C\uC26C\uC758 \uC0DD\uC874\uC728\uACFC \uBC1C\uB2EC \uC0C1\uD0DC\uB97C \uC0B4\uD53C\uACE0 \uC2EC\uC7A5, \uC2E0\uC7A5, \uAC04, \uC2E0\uACBD\uACC4\uC5D0 \uB098\uD0C0\uB098\uB294 \uB3C5\uC131 \uBC18\uC751\uC744 \uD3C9\uAC00\uD569\uB2C8\uB2E4.","AI\uB85C \uB3C5\uC131\uC744 \uC608\uCE21\uD55C \uBB3C\uC9C8\uC740 \uC608\uCE21\uACFC \uC9C1\uC811 \uBE44\uAD50\uD560 \uC218 \uC788\uB294 \uC9C0\uD45C\uB97C \uC911\uC2EC\uC73C\uB85C \uC2DC\uD5D8 \uACB0\uACFC\uB97C \uAC80\uD1A0\uD569\uB2C8\uB2E4. \uC5F0\uAD6C\uC9C4\uC740 \uC2E4\uC81C\uB85C \uAD00\uCC30\uB41C \uBC18\uC751\uC744 \uBC14\uD0D5\uC73C\uB85C \uCD94\uAC00 \uD3C9\uAC00\uAC00 \uD544\uC694\uD55C \uBB3C\uC9C8\uACFC \uC7A5\uAE30\uB97C \uD310\uB2E8\uD569\uB2C8\uB2E4."],introduce_en:["We assess survival and development in zebrafish and look for adverse effects on the heart, kidneys, liver and nervous system.","When AI predictions are available, we compare them with matching measurements in zebrafish. The observed effects help identify compounds and organs that warrant further study."],content:[{name:"\uC77C\uBC18\uC801\uC778 \uC548\uC804\uC131\uC2DC\uD5D8",name_en:"General safety test",image:["https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_Toxicology2.jpg"],info:[{title:"Survival rate \uD3C9\uAC00 \uC2DC\uD5D8",text:"\uBB3C\uC9C8 \uD22C\uC5EC\uC2DC \uC0DD\uC874\uC728\uC744 \uCE21\uC815\uD558\uC5EC LC/LD50 \uAC12\uC744 \uD655\uC778\uD569\uB2C8\uB2E4."}],info_en:[{title:"Survival Rate Assessment",text:"Survival rate is evaluated following compound treatment to determine LC50/LD50 values."}]},{name:"\uAE30\uAD00 \uD2B9\uC774\uC801 \uC548\uC804\uC131\uC2DC\uD5D8",name_en:"Organ-specific safety test",image:["https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/Tox_FIT_tap2_01.png","https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/Tox_FIT_tap2_02.png"],info:[{title:"Cardiotoxicity",text:"Beat frequency, ECG"},{title:"Nephrotoxicity",text:"Renal function"},{title:"Hepatotoxicity",text:"Steatosis, hepatomegaly, liver injury"},{title:"Neurotoxicity",text:"Behavior, EEG"},{title:"Teratogenicity",text:"Developmental defects"}],info_en:[{title:"Cardiotoxicity",text:"Beat frequency, ECG"},{title:"Nephrotoxicity",text:"Renal function"},{title:"Hepatotoxicity",text:"Steatosis, hepatomegaly, liver injury"},{title:"Neurotoxicity",text:"Behavior, EEG"},{title:"Teratogenicity",text:"Developmental defects"}]}]}];var gn=async e=>({ok:!0,json:async()=>e.includes("/company")?no:Zn});var io=K(F());var ao=[{title:`\uB9DE\uCDA4\uD615
\uC9C8\uD658 \uBAA8\uB378`,content:"\uC5F0\uAD6C \uBAA9\uC801\uC5D0 \uB9DE\uB294 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC9C8\uD658 \uBAA8\uB378\uC744 \uC81C\uC791\uD569\uB2C8\uB2E4."},{title:`\uC0DD\uCCB4 \uB370\uC774\uD130 \uC0DD\uC0B0
ZAIA`,content:"\uBB3C\uC9C8\uBCC4 \uC0DD\uCCB4 \uBC18\uC751\uC744 \uAC19\uC740 \uAE30\uC900\uC73C\uB85C \uCE21\uC815\uD558\uACE0 \uAE30\uB85D\uD569\uB2C8\uB2E4."},{title:`AI \uC608\uCE21 \uC2DC\uC2A4\uD15C
ZEREUS`,content:"\uC2E4\uCE21 \uB370\uC774\uD130\uB97C \uBC18\uC601\uD574 \uC608\uCE21 \uBAA8\uB378\uC744 \uAC1C\uC120\uD569\uB2C8\uB2E4."}];function Wc(){let e=at({maxWidth:1170}),[,t]=je(!1),[n,a]=(0,io.useState)(no);return(0,io.useEffect)(()=>{gn("/api/inquiry/company").then(i=>{if(!i.ok)throw new Error("Network response was not ok");return i.json()}).then(i=>{a(i)}).catch(i=>console.error("Fetch error:",i)).finally(()=>{t(!1)})},[]),(0,io.useEffect)(()=>{let i=window.location.hash.slice(1);n&&(i==="foundry"||i==="mission")&&document.getElementById(i)?.scrollIntoView()},[n]),c("article",{className:"zf-company",lang:"ko",children:[l(pe,{title:"\uD68C\uC0AC\uAC1C\uC694",description:"\uC81C\uD54F\uC740 AI \uC608\uCE21 \uC2DC\uC2A4\uD15C ZEREUS\uC640 \uC0DD\uCCB4 \uB370\uC774\uD130 \uC0DD\uC0B0 \uC790\uB3D9\uD654 \uD30C\uC6B4\uB354\uB9AC ZAIA\uB97C \uAC16\uCD98 \uC81C\uBE0C\uB77C\uD53C\uC26C \uAE30\uBC18 \uBE44\uC784\uC0C1 CRO\uC785\uB2C8\uB2E4."}),l(Y,{}),l(te,{pageTitle:"\uD68C\uC0AC\uAC1C\uC694"}),l(ne,{tap:"company"}),c("div",{className:"page_layout",children:[c("section",{className:"company_introduce_container",children:[l("h2",{className:"page_title",children:"About Us"}),c("h3",{className:"company_introduce_sub_title",children:["\uC81C\uD54F\uC740 ",l("b",{className:"sub_title_span",children:"AI\uB85C \uC2E0\uC57D \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uC0DD\uCCB4 \uBC18\uC751\uC744 \uC608\uCE21"}),"\uD558\uACE0",l("br",{}),l("b",{className:"sub_title_span",children:"\uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uC73C\uB85C \uC9C1\uC811 \uAC80\uC99D"}),"\uD558\uB294 \uBE44\uC784\uC0C1 CRO\uC785\uB2C8\uB2E4."]}),l("div",{className:"company_center_bar"}),c("div",{className:"introduce_additional_wrapper",children:[l("p",{className:"introduce_additional",children:"\uC5EC\uB7EC \uD6C4\uBCF4\uBB3C\uC9C8 \uC911 \uC5B4\uB5A4 \uBB3C\uC9C8\uC744 \uBA3C\uC800 \uC2DC\uD5D8\uD574\uC57C \uD560\uAE4C\uC694?"}),l("p",{className:"introduce_additional",children:"\uC81C\uD54F\uC740 AI \uC608\uCE21\uC744 \uBC14\uD0D5\uC73C\uB85C \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD558\uACE0, \uC5F0\uAD6C \uBAA9\uC801\uC5D0 \uB9DE\uB294 \uC81C\uBE0C\uB77C\uD53C\uC26C \uBAA8\uB378\uC5D0\uC11C \uC57D\uD6A8\uC640 \uB3C5\uC131\uC744 \uD3C9\uAC00\uD569\uB2C8\uB2E4. \uC5F0\uAD6C\uC790\uB294 \uC608\uCE21\uACFC \uC2E4\uC81C \uBC18\uC751\uC744 \uBE44\uAD50\uD574 \uD6C4\uC18D \uC5F0\uAD6C\uC5D0 \uC0AC\uC6A9\uD560 \uBB3C\uC9C8\uC744 \uC120\uD0DD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."}),c("a",{className:"zf-company-link",href:"/content/zebrafish",children:["\uC81C\uBE0C\uB77C\uD53C\uC26C\uB97C \uC120\uD0DD\uD55C \uC774\uC720 ",l("span",{"aria-hidden":"true",children:"\u2192"})]})]})]}),l("section",{className:"mission_container",id:"mission",children:c("div",{className:"mission_in_wrapper",children:[c("div",{className:"mission_content_container",children:[l("h3",{className:"mission_content_title",children:"Mission"}),l("p",{className:"mission_content_sub_title",children:"\uB3D9\uBB3C\uC2E4\uD5D8 \uC5C6\uB294 \uC138\uC0C1\uC744 \uD5A5\uD574"}),l("p",{className:"mission_content_text",children:"\uC2E0\uC57D \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uC57D\uD6A8\uC640 \uC548\uC804\uC131\uC744 \uD655\uC778\uD558\uB294 \uB3D9\uBB3C\uC2E4\uD5D8\uC5D0\uB294 \uB9CE\uC740 \uC2DC\uAC04\uACFC \uBE44\uC6A9\uC774 \uB4ED\uB2C8\uB2E4. \uC774\uB294 \uCE58\uB8CC\uC81C \uAC1C\uBC1C\uC758 \uC8FC\uC694 \uC7A5\uBCBD \uC911 \uD558\uB098\uC785\uB2C8\uB2E4. \uC5F0\uAD6C\uC790\uC5D0\uAC8C\uB294 \uC2E4\uD5D8\uC5D0 \uC4F0\uC774\uB294 \uB3D9\uBB3C\uC758 \uC218\uC640 \uB3D9\uBB3C\uC774 \uACAA\uB294 \uACE0\uD1B5\uC744 \uC904\uC5EC\uC57C \uD560 \uC724\uB9AC\uC801 \uCC45\uC784\uB3C4 \uC788\uC2B5\uB2C8\uB2E4."}),l("p",{className:"mission_content_text",children:"\uC81C\uD54F\uC740 \uC758\uC57D\uD488\uACFC \uD654\uD559\uC81C\uD488 \uAC1C\uBC1C\uC5D0\uC11C \u2018\uB3D9\uBB3C\uC2E4\uD5D8 \uC5C6\uB294 \uC138\uC0C1\u2019\uC744 \uB9CC\uB4E4\uAE30 \uC704\uD574 \uC124\uB9BD\uB410\uC2B5\uB2C8\uB2E4. \uADF8\uB807\uB2E4\uBA74 \uC65C \uC9C0\uAE08\uB3C4 \uC81C\uBE0C\uB77C\uD53C\uC26C\uB85C \uC2DC\uD5D8\uD560\uAE4C\uC694?"}),l("p",{className:"mission_content_text",children:"\uC81C\uBE0C\uB77C\uD53C\uC26C\uB3C4 \uB3D9\uBB3C\uC785\uB2C8\uB2E4. \uC81C\uD54F\uC740 \uC9C0\uAE08 \uC218\uD589\uD558\uB294 \uC2DC\uD5D8\uC774 \uC55E\uC73C\uB85C \uD544\uC694\uD55C \uB3D9\uBB3C\uC2E4\uD5D8\uC744 \uC904\uC774\uB294 \uB370 \uC4F0\uC774\uB3C4\uB85D, \uBB3C\uC9C8\uC5D0 \uB530\uB978 \uC0DD\uCCB4 \uBC18\uC751\uC744 \uAC19\uC740 \uAE30\uC900\uC73C\uB85C \uCE21\uC815\uD558\uACE0 \uCD95\uC801\uD569\uB2C8\uB2E4. AI \uC608\uCE21 \uC2DC\uC2A4\uD15C ZEREUS\uB294 \uC774 \uB370\uC774\uD130\uB85C \uC0C8\uB85C\uC6B4 \uBB3C\uC9C8\uC774 \uC0DD\uCCB4\uC5D0 \uC5B4\uB5A4 \uBCC0\uD654\uB97C \uC77C\uC73C\uD0AC\uC9C0 \uC608\uCE21\uD558\uB294 \uBC95\uC744 \uBC30\uC6C1\uB2C8\uB2E4."}),l("p",{className:"mission_content_text zf-mission-goal",children:"\uC5F0\uAD6C\uC9C4\uC740 \uC608\uCE21\uACFC \uC2E4\uC81C \uBC18\uC751\uC744 \uBE44\uAD50\uD574 AI\uB97C \uC2E0\uB8B0\uD560 \uC218 \uC788\uB294 \uBC94\uC704\uB97C \uD655\uC778\uD569\uB2C8\uB2E4. \uAC80\uC99D\uB41C \uC601\uC5ED\uBD80\uD130 \uB3D9\uBB3C\uC2E4\uD5D8\uC744 \uC904\uC774\uACE0, \uAD81\uADF9\uC801\uC73C\uB85C\uB294 \uC9C0\uAE08\uC758 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uAE4C\uC9C0 AI\uB85C \uB300\uCCB4\uD558\uB294 \uAC83\uC774 \uC81C\uD54F\uC758 \uBAA9\uD45C\uC785\uB2C8\uB2E4."})]}),l("img",{className:"mission_first_image",src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_main_img8.jpg",alt:""}),l("img",{className:"mission_second_image",src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_main_img7.jpg",alt:""})]})}),c("section",{className:"different_develop_intro_container",id:"foundry",children:[l("div",{className:"different_develop_background_image"}),l("div",{className:"different_develop_gradient_back"}),c("div",{className:"different_develop_content_container",children:[c("div",{className:"different_develop_title_container",children:[l("h3",{className:"different_develop_title",children:"ZAIA \xD7 ZEREUS"}),l("p",{className:"different_develop_sub_title",children:"\uC2E4\uD5D8 \u2192 \uD559\uC2B5 \u2192 \uC608\uCE21 \u2192 \uAC80\uC99D \u2192 \uC7AC\uD559\uC2B5"}),l("div",{className:"company_center_bar"}),l("p",{className:"different_develop_introduce",children:"\uC0DD\uCCB4 \uB370\uC774\uD130 \uC0DD\uC0B0 \uC790\uB3D9\uD654 \uD30C\uC6B4\uB354\uB9AC ZAIA(\uC790\uC774\uC544)\uB294 \uD1B5\uD569 AI \uC608\uCE21 \uC2DC\uC2A4\uD15C ZEREUS(\uC81C\uB808\uC6B0\uC2A4)\uC5D0 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8 \uB370\uC774\uD130\uB97C \uACF5\uAE09\uD569\uB2C8\uB2E4. ZEREUS\uAC00 \uC0C8 \uBB3C\uC9C8\uC758 \uBC18\uC751\uC744 \uC608\uCE21\uD558\uBA74 ZAIA\uC5D0\uC11C \uAC80\uC99D\uD569\uB2C8\uB2E4. \uADF8 \uACB0\uACFC\uB97C \uB2E4\uC2DC \uD559\uC2B5\uC5D0 \uBC18\uC601\uD558\uB294 \uB370\uC774\uD130 \uD50C\uB77C\uC774\uD720\uC744 \uD1B5\uD574 \uC608\uCE21\uB825\uC744 \uB192\uC5EC \uAC11\uB2C8\uB2E4."}),l("a",{className:"zf-company-link",style:{display:"inline-block",marginTop:20},href:"/content/biofoundry",children:"\uB370\uC774\uD130 \uD50C\uB77C\uC774\uD720 \uC790\uC138\uD788 \uBCF4\uAE30 \u2192"})]}),l("ul",{className:"shape_wrapper",children:n?.slice(0,ao.length).map((i,o)=>e?l("li",{style:{backgroundColor:`${i.color}99`},className:"mobile_card_box",children:c("div",{className:"hexagon_card_content_container",children:[c("div",{className:"card_content_top_lane",children:[l("img",{className:"card_content_icon",src:i.icon,alt:""}),l("strong",{className:"card_content_title",style:{color:i.titlecolor},children:ao[o].title})]}),l("p",{className:"card_content_text",style:{color:i.textcolor},children:ao[o].content})]})},o):c("li",{className:"hexagon_card_border_box",style:{marginTop:o===1?"80px":"0px"},children:[l("svg",{width:"400",height:"400",viewBox:"0 0 400 400",children:l("polygon",{points:"200,20 370,110 370,290 200,380 30,290 30,110",style:{fill:"transparent",stroke:i.color,strokeWidth:1}})}),c("svg",{className:"hexagon_card",viewBox:"0 0 350 350",children:[l("defs",{children:l("filter",{id:"shadow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:l("feDropShadow",{dx:"0",dy:"4",stdDeviation:"4",floodColor:"rgba(255, 255, 255, 0.5)"})})}),l("polygon",{points:"175,20 315,97.5 315,252.5 175,330 35,252.5 35,97.5",style:{fill:`${i.color}99`}})]}),c("div",{className:"hexagon_card_content_container",children:[c("div",{className:"card_content_top_lane",children:[l("img",{className:"card_content_icon",src:i.icon,alt:""}),l("strong",{className:"card_content_title",style:{color:i.titlecolor},children:ao[o].title})]}),l("p",{className:"card_content_text",style:{color:i.textcolor},children:ao[o].content})]})]},o))})]})]})]})]})}var lo=K(F());var oo=[{title:"Disease models",content:"We develop zebrafish models tailored to each research question."},{title:`Data generation
ZAIA`,content:"We measure responses to different compounds under consistent conditions."},{title:"ZEREUS AI",content:"We use measured responses to refine predictions."}];function Pc(){let[,e]=je(!1),t=at({maxWidth:1170}),[n,a]=(0,lo.useState)(no);return(0,lo.useEffect)(()=>{gn("/api/inquiry/company").then(i=>{if(!i.ok)throw new Error("Network response was not ok");return i.json()}).then(i=>{a(i)}).catch(i=>console.error("Fetch error:",i)).finally(()=>{e(!1)})},[]),(0,lo.useEffect)(()=>{let i=window.location.hash.slice(1);n&&(i==="foundry"||i==="mission")&&document.getElementById(i)?.scrollIntoView()},[n]),c("article",{className:"zf-company",lang:"en",children:[l(pe,{title:"About Zefit",ko:!1,description:"Zefit is a preclinical CRO that uses ZEREUS to predict biological responses and tests those predictions in zebrafish."}),l(Y,{}),l(te,{pageTitle:"About Zefit"}),l(ne,{tap:"company"}),c("div",{className:"page_layout",children:[c("section",{className:"company_introduce_container",children:[l("h2",{className:"page_title",children:"About Us"}),c("h3",{className:"company_introduce_sub_title",children:["Zefit is a preclinical CRO. We ",l("b",{className:"sub_title_span",children:"predict biological responses with AI"})," and ",l("b",{className:"sub_title_span",children:"test those predictions in zebrafish"}),"."]}),l("div",{className:"company_center_bar"}),c("div",{className:"introduce_additional_wrapper",children:[l("p",{className:"introduce_additional",children:"Which compounds should you test first?"}),l("p",{className:"introduce_additional",children:"We use AI to prioritize drug candidates, then assess efficacy and toxicity in zebrafish models tailored to your study. Comparing predictions with observed responses helps your team decide which compounds to advance."}),c("a",{className:"zf-company-link",href:"/en/content/zebrafish",children:["Why we chose zebrafish ",l("span",{"aria-hidden":"true",children:"\u2192"})]})]})]}),l("section",{className:"mission_container",id:"mission",children:c("div",{className:"mission_in_wrapper",children:[c("div",{className:"mission_content_container",children:[l("h3",{className:"mission_content_title",children:"Mission"}),l("p",{className:"mission_content_sub_title",children:"Towards a world without animal testing"}),l("p",{className:"mission_content_text",children:"Animal studies to assess drug efficacy and safety take time and money. They can be a major barrier to developing new treatments. We also have an ethical responsibility to use fewer animals and minimize their suffering."}),l("p",{className:"mission_content_text",children:"We founded Zefit to make it possible to develop medicines and chemical products without animal testing. Why, then, do we still conduct zebrafish studies?"}),l("p",{className:"mission_content_text",children:"Zebrafish are animals, too. We want the studies we conduct today to reduce the need for future tests. We record how zebrafish respond to different compounds under consistent conditions. Our AI system, ZEREUS, learns from these data to predict how new compounds will affect a living organism."}),l("p",{className:"mission_content_text zf-mission-goal",children:"We compare predictions with observations to establish where the model is reliable. Our aim is to reduce testing in those areas first and ultimately use AI to replace animal testing, including our own zebrafish studies."})]}),l("img",{className:"mission_first_image",src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_main_img8.jpg",alt:""}),l("img",{className:"mission_second_image",src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_main_img7.jpg",alt:""})]})}),c("section",{className:"different_develop_intro_container",id:"foundry",children:[l("div",{className:"different_develop_background_image"}),l("div",{className:"different_develop_gradient_back"}),c("div",{className:"different_develop_content_container",children:[c("div",{className:"different_develop_title_container",children:[l("h3",{className:"different_develop_title",children:"ZAIA \xD7 ZEREUS"}),l("p",{className:"different_develop_sub_title",children:"Experiment \u2192 Training \u2192 Prediction \u2192 Validation \u2192 Retraining"}),l("div",{className:"company_center_bar"}),l("p",{className:"different_develop_introduce",children:"ZAIA, our automated biological data foundry, supplies measurements to ZEREUS, our integrated prediction system. We test predictions in ZAIA and feed selected results back into training. This cycle helps improve predictions for new compounds."}),l("a",{className:"zf-company-link",style:{display:"inline-block",marginTop:20},href:"/en/content/biofoundry",children:"Explore the data flywheel \u2192"})]}),l("ul",{className:"shape_wrapper",children:n?.slice(0,oo.length).map((i,o)=>t?l("li",{style:{backgroundColor:`${i.color}99`},className:"mobile_card_box",children:c("div",{className:"hexagon_card_content_container",children:[c("div",{className:"card_content_top_lane",children:[l("img",{className:"card_content_icon",src:i.icon,alt:""}),l("strong",{className:"card_content_title",style:{color:i.titlecolor},children:oo[o].title})]}),l("p",{className:"card_content_text",style:{color:i.textcolor},children:oo[o].content})]})},o):c("li",{className:"hexagon_card_border_box",style:{marginTop:o===1?"80px":"0px"},children:[l("svg",{width:"400",height:"400",viewBox:"0 0 400 400",children:l("polygon",{points:"200,20 370,110 370,290 200,380 30,290 30,110",style:{fill:"transparent",stroke:i.color,strokeWidth:1}})}),c("svg",{className:"hexagon_card",viewBox:"0 0 350 350",children:[l("defs",{children:l("filter",{id:"shadow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:l("feDropShadow",{dx:"0",dy:"4",stdDeviation:"4",floodColor:"rgba(255, 255, 255, 0.5)"})})}),l("polygon",{points:"175,20 315,97.5 315,252.5 175,330 35,252.5 35,97.5",style:{fill:`${i.color}99`}})]}),c("div",{className:"hexagon_card_content_container",children:[c("div",{className:"card_content_top_lane",children:[l("img",{className:"card_content_icon",src:i?.icon,alt:""}),l("strong",{className:"card_content_title_en",style:{color:i.titlecolor},children:oo[o].title})]}),l("p",{className:"card_content_text_en",style:{color:i.textcolor},children:oo[o].content})]})]},o))})]})]})]})]})}var hg=K(F());function $c(){let[,e]=je(!1);return(0,hg.useEffect)(()=>{e(!1)},[]),c("article",{className:"zf-model",lang:"ko",children:[l(pe,{title:"\uC65C \uC81C\uBE0C\uB77C\uD53C\uC26C\uC778\uAC00\uC694?",description:"\uC81C\uD54F\uC774 \uC81C\uBE0C\uB77C\uD53C\uC26C\uB97C \uC774\uC6A9\uD574 AI \uD559\uC2B5\uC5D0 \uD544\uC694\uD55C \uC0DD\uCCB4 \uBC18\uC751 \uB370\uC774\uD130\uB97C \uC0DD\uC0B0\uD558\uACE0 \uC608\uCE21\uC744 \uAC80\uC99D\uD558\uB294 \uC774\uC720\uB97C \uC18C\uAC1C\uD569\uB2C8\uB2E4."}),l(Y,{}),l(te,{pageTitle:"\uC81C\uBE0C\uB77C\uD53C\uC26C"}),l(ne,{tap:"business"}),c("div",{className:"page_layout",children:[c("section",{className:"model_page_first_container",children:[l("h2",{className:"page_title",children:"Why Zebrafish?"}),l("zf-larva",{lang:"ko"}),c("div",{className:"model_page_top_info_wrapper",children:[l("h3",{className:"model_page_top_info_title",children:"AI\uB294 \uC0DD\uCCB4 \uBC18\uC751\uC744 \uC5B4\uB5BB\uAC8C \uBC30\uC6B8\uAE4C\uC694?"}),c("div",{className:"top_info_content_wrapper",children:[l("p",{className:"top_info_content",children:"\uB450 \uBB3C\uC9C8\uC744 \uAC01\uAC01 \uCC98\uB9AC\uD55C \uC81C\uBE0C\uB77C\uD53C\uC26C\uC758 \uC0DD\uCCB4 \uBC18\uC751\uC774 \uB2EC\uB790\uC2B5\uB2C8\uB2E4. \uBB3C\uC9C8 \uB54C\uBB38\uC77C\uAE4C\uC694, \uC870\uBA85\uC774\uB098 \uCD2C\uC601 \uC2DC\uAC04\uC774 \uB2EC\uB790\uAE30 \uB54C\uBB38\uC77C\uAE4C\uC694? AI\uAC00 \uBB3C\uC9C8\uC5D0 \uB530\uB978 \uC0DD\uCCB4 \uBC18\uC751\uC758 \uCC28\uC774\uB97C \uBC30\uC6B0\uB824\uBA74 \uAC19\uC740 \uC870\uAC74\uC5D0\uC11C \uCE21\uC815\uD55C \uB370\uC774\uD130\uAC00 \uB300\uB7C9\uC73C\uB85C \uD544\uC694\uD569\uB2C8\uB2E4."}),c("p",{className:"top_info_content",children:["\uC81C\uBE0C\uB77C\uD53C\uC26C\uB294 \uB1CC\uC640 \uC2EC\uC7A5, \uAC04, \uC2E0\uC7A5 \uB4F1 \uC5EC\uB7EC \uC7A5\uAE30\uAC00 \uD568\uAED8 \uC791\uB3D9\uD558\uB294 \uC0C1\uD0DC\uC5D0\uC11C \uBB3C\uC9C8\uC774 \uC0DD\uCCB4\uC5D0 \uBBF8\uCE58\uB294 \uC601\uD5A5\uC744 \uAD00\uCC30\uD560 \uC218 \uC788\uB294 \uCC99\uCD94\uB3D9\uBB3C\uC785\uB2C8\uB2E4. ",l("a",{href:"https://www.genome.gov/genetics-glossary/Zebrafish",target:"_blank",rel:"noopener noreferrer",children:"\uBC1C\uB2EC \uCD08\uAE30\uC5D0\uB294 \uBAB8\uC774 \uD22C\uBA85\uD574"})," \uC2EC\uC7A5 \uBC15\uB3D9\uACFC \uD608\uC561\uC758 \uD750\uB984\uB3C4 \uC9C1\uC811 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4."]})]})]})]}),l("section",{className:"model_page_second_container",children:l("div",{className:"model_intro_wrapper",children:c("div",{className:"model_intro_box",children:[l("h3",{className:"model_intro_title",children:"\uC0AC\uB78C\uC758 \uC9C8\uD658\uACFC \uC5F0\uACB0\uB418\uB294 \uC720\uC804\uC790"}),c("p",{className:"model_intro_content",children:["2013\uB144 \uC720\uC804\uCCB4 \uBE44\uAD50 \uC5F0\uAD6C\uC5D0\uC11C \uB2F9\uC2DC \uC54C\uB824\uC9C4 \uC778\uAC04 \uC9C8\uD658 \uAD00\uB828 \uC720\uC804\uC790\uC758 ",l("strong",{children:"\uC57D 84%"}),"\uC5D0 \uB300\uC751\uD558\uB294 \uC720\uC804\uC790\uAC00 \uC81C\uBE0C\uB77C\uD53C\uC26C\uC5D0\uC11C \uD655\uC778\uB410\uC2B5\uB2C8\uB2E4. \uC81C\uD54F\uC740 \uC774\uCC98\uB7FC \uB450 \uC885\uC774 \uACF5\uC720\uD558\uB294 \uC720\uC804\uC790\uB97C \uD65C\uC6A9\uD574 \uC5F0\uAD6C \uBAA9\uC801\uC5D0 \uB9DE\uB294 \uC9C8\uD658 \uBAA8\uB378\uC744 \uB9CC\uB4ED\uB2C8\uB2E4."]}),l("a",{className:"model-reference",href:"https://www.sanger.ac.uk/news_item/2013-04-17-family-ties-relationship-between-human-and-zebrafish-genomes/",target:"_blank",rel:"noopener noreferrer",children:"\uC601\uAD6D \uC0DD\uC5B4\uC5F0\uAD6C\uC18C \uC5F0\uAD6C \uC18C\uAC1C (2013) \u2197"})]})})}),l("section",{className:"model_page_third_container",children:c("div",{className:"model_development_intro_wrapper",children:[l("h3",{className:"model_development_intro_title",children:"\uAC19\uC740 \uAE30\uAC04\uC5D0 \uB354 \uB9CE\uC740 \uBB3C\uC9C8\uC744 \uBE44\uAD50\uD569\uB2C8\uB2E4"}),c("div",{className:"top_info_content_wrapper",children:[c("p",{className:"model_development_intro_content",children:[l("a",{href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13397348/",target:"_blank",rel:"noopener noreferrer",children:"\uC81C\uBE0C\uB77C\uD53C\uC26C\uB97C \uD65C\uC6A9\uD55C \uC2E0\uC57D\uAC1C\uBC1C \uC5F0\uAD6C\uB97C \uC885\uD569\uD55C \uBB38\uD5CC"}),"\uC5D0 \uB530\uB974\uBA74, \uD55C \uC2DC\uC124\uC5D0\uC11C \uC8FC\uB2F9 \uC57D 1,000~10,000\uC885\uC758 \uBB3C\uC9C8\uC744 \uC2DC\uD5D8\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC790\uB3D9\uD654 \uC218\uC900\uACFC \uD3C9\uAC00 \uD56D\uBAA9\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9C0\uBA70, \uAC19\uC740 \uAE30\uAC04\uC5D0 \uB9C8\uC6B0\uC2A4\uB098 \uB7AB\uD2B8\uB85C \uD3C9\uAC00\uD560 \uC218 \uC788\uB294 \uBB3C\uC9C8\uC740 \uB300\uCCB4\uB85C \uC218\uC2ED \uC885\uC785\uB2C8\uB2E4."]}),l("p",{className:"model_development_intro_content",children:"\uC81C\uD54F\uC740 \uC0DD\uCCB4 \uB370\uC774\uD130 \uC0DD\uC0B0 \uC790\uB3D9\uD654 \uD30C\uC6B4\uB354\uB9AC ZAIA\uC5D0\uC11C \uC81C\uBE0C\uB77C\uD53C\uC26C\uC758 \uC6C0\uC9C1\uC784\uACFC \uC2EC\uC7A5 \uBC15\uB3D9 \uAC19\uC740 \uC0DD\uCCB4 \uBC18\uC751\uC744 \uAC19\uC740 \uAE30\uC900\uC73C\uB85C \uCE21\uC815\uD574 \uCD95\uC801\uD569\uB2C8\uB2E4. ZEREUS\uAC00 \uC774 \uB370\uC774\uD130\uB97C \uD559\uC2B5\uD574 \uC0C8 \uBB3C\uC9C8\uC758 \uC601\uD5A5\uC744 \uC608\uCE21\uD558\uBA74 \uC5F0\uAD6C\uC9C4\uC740 \uC2E4\uC81C \uAD00\uCC30 \uACB0\uACFC\uC640 \uBE44\uAD50\uD569\uB2C8\uB2E4. \uCC28\uC774\uAC00 \uB09C \uC0AC\uB840\uAE4C\uC9C0 \uBD84\uC11D\uD574 \uB2E4\uC2DC \uD559\uC2B5\uC5D0 \uBC18\uC601\uD569\uB2C8\uB2E4. \uBAA9\uD45C\uB294 \uC608\uCE21\uC758 \uC2E0\uB8B0\uC131\uC774 \uD655\uC778\uB41C \uD56D\uBAA9\uBD80\uD130 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uC744 AI\uB85C \uB300\uCCB4\uD558\uB294 \uAC83\uC785\uB2C8\uB2E4."}),c("a",{className:"model-foundry-link",href:"/content/biofoundry",children:["ZAIA \xD7 ZEREUS \uBCF4\uAE30 ",l("span",{"aria-hidden":"true",children:"\u2192"})]})]})]})})]})]})}var _g=K(F());function eu(){let[,e]=je(!1);return(0,_g.useEffect)(()=>{e(!1)},[]),c("article",{className:"zf-model",lang:"en",children:[l(pe,{title:"Why Zebrafish?",ko:!1,description:"How Zefit uses standardized zebrafish data to train and evaluate models that predict biological responses."}),l(Y,{}),l(te,{pageTitle:"Zebrafish"}),l(ne,{tap:"business"}),c("div",{className:"page_layout",children:[c("section",{className:"model_page_first_container",children:[l("h2",{className:"page_title",children:"Why Zebrafish?"}),l("zf-larva",{lang:"en"}),c("div",{className:"model_page_top_info_wrapper",children:[l("h3",{className:"model_page_top_info_title",children:"What can AI learn from a living organism?"}),c("div",{className:"top_info_content_wrapper",children:[l("p",{className:"top_info_content",children:"Zebrafish exposed to two different compounds showed different biological responses. Could lighting or the time of observation explain the difference? To learn which changes are linked to a compound, AI needs large datasets collected under consistent conditions."}),c("p",{className:"top_info_content",children:["Zebrafish let us observe behavior and organ responses in a living vertebrate. Because ",l("a",{href:"https://www.genome.gov/genetics-glossary/Zebrafish",target:"_blank",rel:"noopener noreferrer",children:"early embryos are transparent"}),", researchers can watch the heart beat and blood circulate as the organism develops."]})]})]})]}),l("section",{className:"model_page_second_container",children:l("div",{className:"model_intro_wrapper",children:c("div",{className:"model_intro_box",children:[l("h3",{className:"model_intro_title",children:"A genetic link to human disease"}),c("p",{className:"model_intro_content",children:["A 2013 genome study found that ",l("strong",{children:"84%"})," of the genes then known to be associated with human disease have a counterpart in zebrafish. We use these shared genes to develop models for specific research questions."]}),l("a",{className:"model-reference",href:"https://www.sanger.ac.uk/news_item/2013-04-17-family-ties-relationship-between-human-and-zebrafish-genomes/",target:"_blank",rel:"noopener noreferrer",children:"Wellcome Sanger Institute, 2013 \u2197"})]})})}),l("section",{className:"model_page_third_container",children:c("div",{className:"model_development_intro_wrapper",children:[l("h3",{className:"model_development_intro_title",children:"Comparing thousands of compounds"}),c("div",{className:"top_info_content_wrapper",children:[c("p",{className:"model_development_intro_content",children:["A ",l("a",{href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13397348/",target:"_blank",rel:"noopener noreferrer",children:"review of zebrafish screening"})," reports that one facility can test roughly 1,000 to 10,000 compounds per week, depending on automation and the responses measured. Mouse and rat screens rarely exceed a few dozen in the same period."]}),l("p",{className:"model_development_intro_content",children:"Our automated data foundry, ZAIA, records responses such as movement and heartbeat under consistent conditions. ZEREUS learns from these data to predict the effects of new compounds. We compare predictions with observations and use discrepancies to guide retraining. Our aim is to replace zebrafish tests where predictions are reliable."}),c("a",{className:"model-foundry-link",href:"/en/content/biofoundry",children:["Explore ZAIA \xD7 ZEREUS ",l("span",{"aria-hidden":"true",children:"\u2192"})]})]})]})})]})]})}var hn=K(F());var Qa=K(F());function ro({tap:e,content:t}){let n=window.innerHeight,a=H(),i=a?.includes("/en"),o=(0,Qa.useRef)(null),[r,s]=(0,Qa.useState)(0),u=p=>{if(t==="ai_platform"){let g=i?Ut[2].list?.find(m=>m.en===p):Ut[2].list?.find(m=>m.id===p),b=g?.href,h=g?.href_en;return i?h:b}else return i?`/en/content/${t}/${p}`:`/content/${t}/${p}`};return(0,Qa.useEffect)(()=>{let p=()=>{s(window.scrollY)};return window.addEventListener("scroll",p),()=>{window.removeEventListener("scroll",p)}},[]),l("section",{className:"service_side_tap_wrapper",children:l("ul",{className:"service_side_tap_list",children:e?.map((p,g)=>l("li",{children:l("a",{href:u(p),className:a===u(p)?"select_side_tap_button":"service_side_tap_button",children:p})},g))})})}function so({serviceTap:e,onClickTapHandler:t,findData:n,present:a,prev:i,lang:o="ko"}){let r=at({maxWidth:1170}),s=e?.map(p=>p?.image),u=p=>p==="width"?r?s[a]?.length<=1?"90dvw":"calc((100dvw / 2) - 10px)":s[a]?.length<=1?"800px":"500px":r?s[a]?.length<=1?"200px":"100px":s[a]?.length<=1?"500px":"350px";return c("section",{className:"service_page_detail_container",children:[c("div",{className:"service_page_detail_wrapper",children:[l("ul",{className:"detail_tap_wrapper",children:n?.content&&n.content.map((p,g)=>l("li",{className:"detail_tap_button_list",children:l("button",{onClick:()=>t(g),style:{fontWeight:a===g?"700":"400",backgroundColor:a===g?"#0055a7":"#e9e9e9",color:a===g?"#ffffff":"#6B6B6B"},className:"detail_tap_button",children:o==="en"?p.name_en:p.name})},g))}),(o==="en"?e?.[a]?.image_info_en:e?.[a]?.image_info)?.length>0&&l("div",{className:"detail_tap_image_info",children:(o==="en"?e?.[a]?.image_info_en:e?.[a]?.image_info).map((p,g)=>c("p",{className:"detail_text_content",style:{marginTop:"100px",marginBottom:"20px",fontWeight:"700"},children:["\u{1F4CC} ",p]},g))}),l("ul",{className:"detail_tap_image_wrapper",children:s&&s[a]&&s[a]?.map((p,g)=>l("li",{children:l("img",{style:{width:u("width"),maxHeight:u("height"),height:"auto"},className:"detail_tap_image",src:p,alt:o==="en"?(n?.content?.[a]?.name_en||"Service")+" \u2013 "+(g+1):(n?.content?.[a]?.name||"\uC11C\uBE44\uC2A4")+" \u2013 "+(g+1)})},g))})]}),l("div",{className:"detail_text_wrapper",children:o==="en"?e&&e[a]?.info_en.length>0&&l("ul",{className:"detail_text_box",children:e[a]?.info_en.map((p,g)=>c("li",{className:"detail_text_lane_box",children:[c("div",{className:"detail_text_title_box",children:[l("div",{className:"detail_text_title_point"}),l("strong",{className:"detail_text_title",children:p.title})]}),l("p",{className:"detail_text_content",children:p.text})]},g))}):e&&e[a]?.info.length>0&&l("ul",{className:"detail_text_box",children:e[a]?.info.map((p,g)=>c("li",{className:"detail_text_lane_box",children:[c("div",{className:"detail_text_title_box",children:[l("div",{className:"detail_text_title_point"}),l("strong",{className:"detail_text_title",children:p.title})]}),l("p",{className:"detail_text_content",children:p.text})]},g))})})]})}function Fl(e){e.preventDefault()}var R_=22,B_="https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/logo_img/logo_";function tu(){let{service:e}=Vl(),[,t]=je(!1),[n,a]=(0,hn.useState)(Zn),[i,o]=(0,hn.useState)(Zn.find(x=>x.service===e)?.content),[r,s]=(0,hn.useState)(0),[u,p]=(0,hn.useState)(null),[g,b]=(0,hn.useState)({name:"",email:"",company:"",title:"",content:""}),{name:h,email:m,company:z,title:w,content:A}=g,d=n?.find(x=>x?.service===e),f=n?.map(x=>x?.service),_=x=>{s(x),p(r)},v=x=>{let{name:N,value:E}=x.target;b({...g,[N]:E})},S=x=>{x.preventDefault(),Fl(x,g,"ko")};(0,hn.useEffect)(()=>{t(!0),e&&gn(`/api/inquiry/service/${e}`).then(x=>{if(!x.ok)throw new Error("Network response was not ok");return x.json()}).then(x=>{let N=x?.find(E=>E?.service===e);a(x),o(N.content)}).catch(x=>console.error("Fetch error:",x)).finally(()=>{t(!1)})},[e]);let D=Array.from({length:R_},(x,N)=>({image:B_+String(N+1).padStart(2,"0")+".png"}));return c("article",{style:{position:"relative"},children:[l(pe,{title:e==="Overview"?"CRO \uC11C\uBE44\uC2A4":String(e).replace("_","-")}),l(Y,{}),l(te,{pageTitle:e==="Overview"?"CRO \uC11C\uBE44\uC2A4":String(e).replace("_","-")}),l(ne,{tap:"business"}),l(ro,{tap:f,content:"service"}),e==="Overview"?l("div",{className:"page_layout",children:c("section",{className:"overview_page_container",children:[c("header",{className:"overview_page_header",children:[l("h2",{className:"overview_page_title",children:"\uAC1C\uBC1C \uB2E8\uACC4\uBCC4 CRO \uC11C\uBE44\uC2A4"}),l("p",{className:"overview_page_subtitle",children:"\uC9C0\uAE08 \uACB0\uC815\uD574\uC57C \uD560 \uC77C\uC5D0 \uB9DE\uCDB0 \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uC744 \uC120\uD0DD\uD558\uC138\uC694."}),c("picture",{className:"overview_page_title_image",children:[l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//main_title_img.png",media:"(min-width: 1170px)"}),l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/main_title_mobile_img.png",media:"(max-width: 1169px)"}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//main_title_img_mobile.png",alt:"overview_image"})]}),l(Rt,{items:D,compact:!0}),l("p",{className:"overview_page_paragraph",children:"ZEREUS \xD7 ZEFIT CRO"}),l("h3",{className:"overview_page_subsubtitle",children:"\uC608\uCE21\uD55C \uBC18\uC751\uC744 \uC9C1\uC811 \uD655\uC778\uD569\uB2C8\uB2E4"}),c("p",{className:"overview_page_paragraph paragraph_center",children:["ZAIA\uAC00 \uC0DD\uC0B0\uD55C \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8 \uB370\uC774\uD130\uB97C \uD559\uC2B5\uD55C ZEREUS\uB85C \uD6C4\uBCF4\uBB3C\uC9C8\uC758 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD569\uB2C8\uB2E4.",l("br",{}),"\uC5F0\uAD6C\uC9C4\uC740 \uAE30\uC874 \uC790\uB8CC\uC640 AI \uC608\uCE21\uC744 \uD568\uAED8 \uAC80\uD1A0\uD574 \uCD94\uAC00 \uB3D9\uBB3C\uC2E4\uD5D8\uC774 \uD544\uC694\uD55C \uD6C4\uBCF4\uBB3C\uC9C8\uACFC \uD3C9\uAC00 \uD56D\uBAA9\uC744 \uC120\uBCC4\uD569\uB2C8\uB2E4."]}),l("p",{className:"paragraph_small nowrap",children:l("a",{className:"zf-overview-link",href:"/content/biofoundry",children:"ZAIA \xD7 ZEREUS \uC54C\uC544\uBCF4\uAE30 \u2192"})}),c("div",{className:"certificates",children:[c("div",{className:"overview_page_certificate_box",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_left.png",alt:"certificate_icon_left"}),c("p",{className:"paragraph_small",children:["\uC81C\uBE0C\uB77C\uD53C\uC26C \uC720\uD6A8\uC131 \uC2DC\uD5D8",l("br",{}),"ISO 9001:2015",l("br",{}),"\uD488\uC9C8 \uACBD\uC601\uC2DC\uC2A4\uD15C \uC778\uC99D"]}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_right.png",alt:"certificate_icon_right"})]}),c("div",{className:"overview_page_certificate_box",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_left.png",alt:"certificate_icon_left"}),c("p",{className:"paragraph_small",children:["\uD55C\uAD6D\uC0DD\uBA85\uACF5\uD559\uC5F0\uAD6C\uC6D0",l("br",{}),"LMO 2\uB4F1\uAE09 \uB4F1\uB85D",l("br",{})]}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_right.png",alt:"certificate_icon_right"})]}),c("div",{className:"overview_page_certificate_box",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_left.png",alt:"certificate_icon_left"}),c("p",{className:"paragraph_small",children:["\uACFC\uD559\uAE30\uC220\uC815\uBCF4\uD1B5\uC2E0\uBD80",l("br",{}),"\uC804\uBB38\uC5F0\uAD6C\uC0AC\uC5C5\uC790 \uB4F1\uB85D",l("br",{})]}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_right.png",alt:"certificate_icon_right"})]}),c("div",{className:"overview_page_certificate_box",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_left.png",alt:"certificate_icon_left"}),c("p",{className:"paragraph_small",children:["\uC2DD\uD488\uC758\uC57D\uD488\uC548\uC804\uCC98",l("br",{}),"\uB3D9\uBB3C\uC2E4\uD5D8\uC2DC\uC124 \uB4F1\uB85D",l("br",{})]}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_right.png",alt:"certificate_icon_right"})]})]})]}),c("section",{className:"overview_page_content_section overview_why_section",children:[c("div",{className:"overview_why_head",children:[l("p",{className:"overview_why_eyebrow",children:"Why Zebrafish"}),l("h3",{className:"overview_why_title",children:"\uC5EC\uB7EC \uC7A5\uAE30\uAC00 \uD568\uAED8 \uC791\uB3D9\uD560 \uB54C\uC758 \uBC18\uC751"}),l("p",{className:"overview_why_subtitle",children:"\uC81C\uBE0C\uB77C\uD53C\uC26C\uB97C \uC774\uC6A9\uD558\uBA74 \uB9CE\uC740 \uD6C4\uBCF4\uBB3C\uC9C8\uC774 \uD589\uB3D9\uACFC \uC7A5\uAE30 \uAE30\uB2A5\uC5D0 \uBBF8\uCE58\uB294 \uC601\uD5A5\uC744 \uAC19\uC740 \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."})]}),c("div",{className:"overview_page_content_divider overview_why_divider",children:[l("div",{className:"overview_why_image",children:l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/overview_01.png",alt:"\uC81C\uBE0C\uB77C\uD53C\uC26C \uC2E0\uC57D\uAC1C\uBC1C \uBAA8\uB378",loading:"lazy"})}),c("div",{className:"overview_why_text",children:[l("span",{className:"overview_why_line"}),c("h4",{className:"overview_why_text_title",children:["\uAC19\uC740 \uAE30\uC900\uC73C\uB85C",l("br",{}),"\uBB3C\uC9C8\uBCC4 \uBC18\uC751 \uBE44\uAD50"]}),l("p",{className:"overview_why_paragraph",children:"\uBB3C\uC9C8\uB9C8\uB2E4 \uB2E4\uB978 \uBC18\uC751\uC744 \uCC3E\uC73C\uB824\uBA74 \uAD00\uCC30 \uC870\uAC74\uBD80\uD130 \uC77C\uC815\uD574\uC57C \uD569\uB2C8\uB2E4. \uC81C\uD54F\uC740 \uC2DC\uD5D8 \uBAA9\uC801\uC5D0 \uB9DE\uCDB0 \uCD2C\uC601 \uD658\uACBD\uACFC \uD310\uB3C5 \uAE30\uC900\uC744 \uD1B5\uC77C\uD574 \uC6C0\uC9C1\uC784\uACFC \uC2EC\uC7A5 \uBC15\uB3D9 \uAC19\uC740 \uC0DD\uCCB4 \uBC18\uC751\uC744 \uAE30\uB85D\uD569\uB2C8\uB2E4."})]})]}),c("div",{className:"overview_page_content_divider overview_why_divider overview_why_model",children:[c("div",{className:"overview_why_model_label",children:[l("p",{className:"overview_why_model_eyebrow",children:"Disease models"}),c("h4",{className:"overview_why_model_title",children:["\uC9C8\uD658\uC5D0 \uB9DE\uB294",l("br",{}),"\uD3C9\uAC00 \uC9C0\uD45C \uC120\uD0DD"]})]}),c("div",{className:"overview_why_model_text",children:[l("p",{className:"overview_why_paragraph",children:"\uB1CC\uC804\uC99D \uC5F0\uAD6C\uC5D0\uC11C\uB294 \uC6C0\uC9C1\uC784\uACFC \uB1CC\uD30C\uB97C, \uD56D\uC554 \uC5F0\uAD6C\uC5D0\uC11C\uB294 \uC885\uC591\uC758 \uBCC0\uD654\uB97C \uC0B4\uD3B4\uBD05\uB2C8\uB2E4."}),l("p",{className:"overview_why_paragraph",children:"\uC5F0\uAD6C \uBAA9\uC801\uC5D0 \uB9DE\uB294 \uC81C\uBE0C\uB77C\uD53C\uC26C \uBAA8\uB378\uC744 \uC815\uD55C \uB4A4 \uD6C4\uBCF4\uBB3C\uC9C8\uC5D0 \uB530\uB77C \uC5B4\uB5A4 \uCC28\uC774\uAC00 \uB098\uD0C0\uB098\uB294\uC9C0 \uD655\uC778\uD569\uB2C8\uB2E4."}),l("p",{className:"overview_why_paragraph",children:l("a",{className:"zf-overview-link",href:"/content/zebrafish",children:"\uC81C\uBE0C\uB77C\uD53C\uC26C\uB97C \uC120\uD0DD\uD55C \uC774\uC720 \u2192"})})]})]}),l("hr",{})]}),c("section",{className:"overview_page_content_section",children:[c("div",{className:"overview_page_content_divider",children:[c("div",{className:"overview_page_content_box",children:[c("div",{className:"overview_page_content_box_icon",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//section_title_icon.png",alt:"section_title_icon"}),l("span",{children:"Screen-FIT\u2122"})]}),l("h3",{className:"overview_page_subtitle",children:"\uC5B4\uB5A4 \uD6C4\uBCF4\uBB3C\uC9C8\uC744 \uBA3C\uC800 \uAC80\uC99D\uD560\uAE4C\uC694?"}),l("p",{className:"overview_page_content_subheader",children:"\uD6C4\uBCF4\uBB3C\uC9C8 \uC120\uBCC4\uACFC \uC0DD\uCCB4 \uBC18\uC751 \uBE44\uAD50"}),l("p",{className:"overview_page_paragraph",children:"AI \uC608\uCE21\uC774\uB098 \uC138\uD3EC \uC2DC\uD5D8\uC5D0\uC11C \uAC00\uB2A5\uC131\uC774 \uBCF4\uC778 \uD6C4\uBCF4\uBB3C\uC9C8\uC744 \uC81C\uBE0C\uB77C\uD53C\uC26C\uC5D0\uC11C \uBE44\uAD50\uD569\uB2C8\uB2E4."}),l("p",{className:"overview_page_paragraph",children:"\uC57D\uD6A8\uC640 \uB3C5\uC131 \uC2E0\uD638\uB97C \uD568\uAED8 \uC0B4\uD3B4\uBCF4\uACE0, \uD6C4\uC18D \uC5F0\uAD6C\uC5D0 \uC0AC\uC6A9\uD560 \uBB3C\uC9C8\uC758 \uC6B0\uC120\uC21C\uC704\uB97C \uC815\uD569\uB2C8\uB2E4."})]}),c("picture",{className:"overview_page_content_image",children:[l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Screen-FIT_img.png",media:"(min-width: 1170px)"}),l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/Screen-FIT_mobile_img.png",media:"(max-width: 1169px)"}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/Screen-FIT_img.png",alt:"Screen-FIT"})]})]}),l("hr",{}),c("div",{className:"overview_page_content_three",children:[c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Screen-FIT_icon01.png",alt:"Screen-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"\uD3C9\uAC00 \uBAA8\uB378 \uC120\uC815"}),l("p",{children:"\uBAA9\uD45C \uC9C8\uD658\uC758 \uD2B9\uC9D5\uC744 \uAD00\uCC30\uD560 \uC218 \uC788\uB294 \uBAA8\uB378\uACFC \uC9C0\uD45C\uB97C \uC815\uD569\uB2C8\uB2E4."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Screen-FIT_icon02.png",alt:"Screen-FIT_icon",className:"overview_page_content_three_icon "}),l("h4",{children:"\uD6C4\uBCF4\uBB3C\uC9C8 \uBE44\uAD50"}),l("p",{children:"\uB3D9\uC77C\uD55C \uC9C0\uD45C\uB97C \uAE30\uC900\uC73C\uB85C \uAC01 \uBB3C\uC9C8\uC758 \uD6A8\uACFC\uB97C \uBE44\uAD50\uD569\uB2C8\uB2E4."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Screen-FIT_icon03.png",alt:"Screen-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"\uD6C4\uC18D \uC2DC\uD5D8 \uC6B0\uC120\uC21C\uC704"}),l("p",{children:"\uC57D\uD6A8\uC640 \uB3C5\uC131 \uACB0\uACFC\uB97C \uD568\uAED8 \uAC80\uD1A0\uD574 \uD6C4\uC18D \uC2DC\uD5D8 \uB300\uC0C1\uC744 \uC881\uD799\uB2C8\uB2E4."})]})]})]}),c("section",{className:"overview_page_content_section",children:[c("div",{className:"overview_page_content_divider_right",children:[c("div",{className:"overview_page_content_box",children:[c("div",{className:"overview_page_content_box_icon_right",children:[l("span",{children:"Pre-FIT\u2122"}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//section_title_icon.png",alt:"section_title_icon"})]}),l("h3",{className:"overview_page_subtitle",children:"\uD6A8\uACFC\uC640 \uB3C5\uC131\uC740 \uC5B4\uB5A4 \uBC94\uC704\uC5D0\uC11C \uB098\uD0C0\uB0A0\uAE4C\uC694?"}),l("p",{className:"overview_page_content_subheader",children:"\uB18D\uB3C4\uC5D0 \uB530\uB978 \uC57D\uD6A8\uC640 \uB3C5\uC131 \uD3C9\uAC00"}),l("p",{className:"overview_page_paragraph",children:"\uAC19\uC740 \uBB3C\uC9C8\uC774\uB77C\uB3C4 \uB18D\uB3C4\uC5D0 \uB530\uB77C \uAE30\uB300\uD55C \uD6A8\uACFC\uC640 \uC6D0\uCE58 \uC54A\uB294 \uBC18\uC751\uC774 \uB2EC\uB77C\uC9D1\uB2C8\uB2E4."}),l("p",{className:"overview_page_paragraph",children:"\uC81C\uBE0C\uB77C\uD53C\uC26C\uC5D0\uC11C \uD6A8\uACFC\uAC00 \uAD00\uCC30\uB418\uB294 \uBC94\uC704\uC640 \uC774\uC0C1 \uBC18\uC751\uC774 \uB098\uD0C0\uB098\uB294 \uBC94\uC704\uB97C \uBE44\uAD50\uD574 \uB2E4\uC74C \uBE44\uC784\uC0C1\uC2DC\uD5D8\uC758 \uC124\uACC4\uB97C \uB3D5\uC2B5\uB2C8\uB2E4."})]}),c("picture",{className:"overview_page_content_image",children:[l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Pre-FIT_img.png",media:"(min-width: 1170px)"}),l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/Pre-FIT_mobile_img.png",media:"(max-width: 1169px)"}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Pre-FIT_img.png",alt:"Pre-FIT"})]})]}),l("hr",{}),c("div",{className:"overview_page_content_three",children:[c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Pre-FIT_icon01.png",alt:"Pre-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"\uD6A8\uACFC\uAC00 \uB098\uD0C0\uB098\uB294 \uBC94\uC704"}),l("p",{children:"\uC9C8\uD658 \uBAA8\uB378\uC758 \uC9C0\uD45C\uAC00 \uC5B4\uB5BB\uAC8C \uB2EC\uB77C\uC9C0\uB294\uC9C0 \uD655\uC778\uD569\uB2C8\uB2E4."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Pre-FIT_icon02.png",alt:"Pre-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"\uB3C5\uC131 \uC2E0\uD638 \uD655\uC778"}),l("p",{children:"\uD589\uB3D9\uACFC \uC8FC\uC694 \uC7A5\uAE30\uC5D0\uC11C \uB098\uD0C0\uB098\uB294 \uBCC0\uD654\uB97C \uD568\uAED8 \uC0B4\uD3B4\uBD05\uB2C8\uB2E4."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Pre-FIT_icon03.png",alt:"Pre-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"\uD6C4\uC18D \uC2DC\uD5D8 \uC124\uACC4"}),l("p",{children:"\uC57D\uD6A8\uC640 \uB3C5\uC131 \uC2E0\uD638\uAC00 \uACB9\uCE58\uB294 \uAD6C\uAC04\uC744 \uD655\uC778\uD574 \uB2E4\uC74C \uC2DC\uD5D8 \uC870\uAC74\uC744 \uB17C\uC758\uD569\uB2C8\uB2E4."})]})]})]}),c("section",{className:"overview_page_content_section",children:[c("div",{className:"overview_page_content_divider",children:[c("div",{className:"overview_page_content_box",children:[c("div",{className:"overview_page_content_box_icon",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//section_title_icon.png",alt:"section_title_icon"}),l("span",{children:"IND-FIT\u2122"})]}),l("h3",{className:"overview_page_subtitle",children:"\uC784\uC0C1\uC2DC\uD5D8\uACC4\uD68D\uC744 \uC900\uBE44\uD560 \uB54C \uC5B4\uB5A4 \uADFC\uAC70\uAC00 \uB354 \uD544\uC694\uD560\uAE4C\uC694?"}),l("p",{className:"overview_page_content_subheader",children:"\uC784\uC0C1\uC2DC\uD5D8\uACC4\uD68D \uAC80\uD1A0\uB97C \uC704\uD55C \uBCF4\uC644 \uC790\uB8CC"}),l("p",{className:"overview_page_paragraph",children:"\uAE30\uC874 \uBE44\uC784\uC0C1 \uC790\uB8CC\uB97C \uAC80\uD1A0\uD558\uACE0, \uC81C\uBE0C\uB77C\uD53C\uC26C \uC2DC\uD5D8\uC73C\uB85C \uCD94\uAC00\uB85C \uD655\uC778\uD560 \uC9C8\uBB38\uC744 \uC815\uD569\uB2C8\uB2E4."}),l("p",{className:"overview_page_paragraph",children:"\uC2DC\uD5D8 \uC870\uAC74\uACFC \uACB0\uACFC, \uD574\uC11D\uC758 \uD55C\uACC4\uB97C \uD568\uAED8 \uC815\uB9AC\uD574 \uAC1C\uBC1C\uD300\uC774 \uD6C4\uC18D \uC790\uB8CC\uB97C \uC900\uBE44\uD558\uB3C4\uB85D \uB3D5\uC2B5\uB2C8\uB2E4."})]}),c("picture",{className:"overview_page_content_image",children:[l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//IND-FIT_img.png",media:"(min-width: 1170px)"}),l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/IND-FIT_mobile_img.png",media:"(max-width: 1169px)"}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/IND-FIT_img.png",alt:"IND-FIT"})]})]}),l("hr",{}),c("div",{className:"overview_page_content_three",children:[c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//IND-FIT_icon01.png",alt:"IND-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"\uC790\uB8CC \uAC80\uD1A0"}),l("p",{children:"\uAE30\uC874 \uACB0\uACFC\uC640 \uBE44\uAD50\uD560 \uC218 \uC788\uB294 \uC9C0\uD45C\uB97C \uC120\uC815\uD569\uB2C8\uB2E4."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//IND-FIT_icon02.png",alt:"IND-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"\uC0DD\uCCB4 \uAC80\uC99D"}),l("p",{children:"\uC120\uC815\uD55C \uC9C0\uD45C\uB97C \uBC14\uD0D5\uC73C\uB85C \uC57D\uD6A8\uC640 \uC548\uC804\uC131\uC5D0 \uAD00\uD55C \uAC00\uC124\uC744 \uAC80\uD1A0\uD569\uB2C8\uB2E4."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//IND-FIT_icon03.png",alt:"IND-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"\uACB0\uACFC \uD574\uC11D"}),l("p",{children:"\uAD00\uCC30\uD55C \uC0AC\uC2E4\uACFC \uCD94\uAC00 \uAC80\uC99D\uC774 \uD544\uC694\uD55C \uBD80\uBD84\uC744 \uAD6C\uBD84\uD574 \uBCF4\uACE0\uD569\uB2C8\uB2E4."})]})]})]}),c("footer",{className:"overview_page_footer",children:[l("h3",{className:"overview_page_subsubtitle",children:"\uC2DC\uD5D8 \uC0C1\uB2F4"}),l("p",{className:"overview_page_paragraph",children:"\uAC1C\uBC1C \uB2E8\uACC4\uC640 \uD655\uC778\uD558\uACE0 \uC2F6\uC740 \uC0DD\uCCB4 \uBC18\uC751\uC744 \uC54C\uB824\uC8FC\uC138\uC694."}),c("div",{className:"overview_page_footer_divider",children:[l("div",{className:"previewContact",children:l("a",{href:"/requests",children:"\uC2DC\uD5D8 \uBB38\uC758\uD558\uAE30"})}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//contact_us_img.png",alt:"contact_us_img",className:"overview_page_footer_image"})]})]})]})}):c("div",{className:"page_layout",children:[c("section",{className:"service_page_container",children:[c("h2",{className:"service_page_title",children:[l("div",{className:"service_page_side_bar"}),e]}),c("div",{className:"service_page_info_wrapper",children:[c("div",{className:"service_page_info_box",children:[l("h3",{className:"service_page_info_box_title",children:d?.model}),d?.introduce.map((x,N)=>l("p",{className:"service_page_info_box_content",children:x},N))]}),l("img",{className:"service_info_image",src:d?.thumbnail,alt:d?.service})]})]}),l(so,{findData:d,serviceTap:i,onClickTapHandler:_,present:r,prev:u}),c("nav",{className:"zf-next-study","aria-label":"\uD568\uAED8 \uBCF4\uAE30",children:[l("a",{href:"/#platforms",children:"AI \uC608\uCE21 \uC11C\uBE44\uC2A4 \u2192"}),l("a",{href:"/#research",children:"\uC5F0\uAD6C \uC131\uACFC \u2192"}),l("a",{href:"/requests",children:"\uC2DC\uD5D8 \uBB38\uC758 \u2192"})]})]})]})}var _n=K(F());var q_=22,H_="https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/logo_img/logo_";function nu(){let{service:e}=Vl(),[,t]=je(!1),[n,a]=(0,_n.useState)(Zn),[i,o]=(0,_n.useState)(Zn.find(x=>x.service===e)?.content),[r,s]=(0,_n.useState)(0),[u,p]=(0,_n.useState)(null),[g,b]=(0,_n.useState)({name:"",email:"",company:"",title:"",content:""}),{name:h,email:m,company:z,title:w,content:A}=g,d=n?.find(x=>x?.service===e),f=n?.map(x=>x?.service),_=x=>{s(x),p(r)},v=x=>{let{name:N,value:E}=x.target;b({...g,[N]:E})},S=x=>{x.preventDefault(),Fl(x,g,"ko")};(0,_n.useEffect)(()=>{e&&gn(`/api/inquiry/service/${e}`).then(x=>{if(!x.ok)throw new Error("Network response was not ok");return x.json()}).then(x=>{let N=x?.find(E=>E?.service===e);a(x),o(N.content)}).catch(x=>console.error("Fetch error:",x)).finally(()=>{t(!1)})},[e]);let D=Array.from({length:q_},(x,N)=>({image:H_+String(N+1).padStart(2,"0")+".png"}));return c("article",{style:{position:"relative"},children:[l(pe,{title:e==="Overview"?"CRO Services":String(e).replace("_","-"),ko:!1}),l(Y,{}),l(te,{pageTitle:e==="Overview"?"CRO Services":String(e).replace("_","-")}),l(ne,{tap:"business"}),l(ro,{tap:f,content:"service"}),e==="Overview"?l("div",{className:"page_layout",children:c("section",{className:"overview_page_container",children:[c("header",{className:"overview_page_header",children:[l("h2",{className:"overview_page_title",children:"Preclinical CRO Services"}),l("p",{className:"overview_page_subtitle",children:"Choose a zebrafish study for your next research decision."}),c("picture",{className:"overview_page_title_image",children:[l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//main_title_img.png",media:"(min-width: 1170px)"}),l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/main_title_mobile_img.png",media:"(max-width: 1169px)"}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//main_title_img_mobile.png",alt:"overview_image"})]}),l(Rt,{items:D,compact:!0,english:!0}),l("p",{className:"overview_page_paragraph",children:"ZEREUS \xD7 ZEFIT CRO"}),l("h3",{className:"overview_page_subsubtitle",children:"From AI predictions to observations"}),c("p",{className:"overview_page_paragraph paragraph_center",children:["We prioritize compounds using ZEREUS, trained on zebrafish data from ZAIA.",l("br",{}),"We review predictions alongside existing evidence to identify which compounds and outcomes still need animal testing."]}),l("p",{className:"paragraph_small nowrap",children:l("a",{className:"zf-overview-link",href:"/en/content/biofoundry",children:"Explore ZAIA \xD7 ZEREUS \u2192"})}),c("div",{className:"certificates",children:[c("div",{className:"overview_page_certificate_box",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_left.png",alt:"certificate_icon_left"}),c("p",{className:"paragraph_small",children:["Zebrafish Efficacy Test",l("br",{}),"ISO 9001:2015",l("br",{}),"Quality Management System"]}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_right.png",alt:"certificate_icon_right"})]}),c("div",{className:"overview_page_certificate_box",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_left.png",alt:"certificate_icon_left"}),c("p",{className:"paragraph_small",children:["Korean Research Institute",l("br",{}),"of Bioscience & Biotechnology",l("br",{}),"LMO Biosafety Level 2"]}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_right.png",alt:"certificate_icon_right"})]}),c("div",{className:"overview_page_certificate_box",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_left.png",alt:"certificate_icon_left"}),c("p",{className:"paragraph_small",children:["Ministry of Science and ICT",l("br",{}),"Specialized Research Business"]}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_right.png",alt:"certificate_icon_right"})]}),c("div",{className:"overview_page_certificate_box",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_left.png",alt:"certificate_icon_left"}),c("p",{className:"paragraph_small",children:["Ministry of Food and Drug Safety",l("br",{}),"Laboratory Animal Facility"]}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//certificate_icon_right.png",alt:"certificate_icon_right"})]})]})]}),c("section",{className:"overview_page_content_section overview_why_section",children:[c("div",{className:"overview_why_head",children:[l("p",{className:"overview_why_eyebrow",children:"Why Zebrafish"}),l("h3",{className:"overview_why_title",children:"Observe responses across a living organism"}),l("p",{className:"overview_why_subtitle",children:"Zebrafish help us compare the effects of many compounds on behavior and organ function under consistent conditions."})]}),c("div",{className:"overview_page_content_divider overview_why_divider",children:[l("div",{className:"overview_why_image",children:l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/overview_01.png",alt:"Globally validated zebrafish drug discovery model",loading:"lazy"})}),c("div",{className:"overview_why_text",children:[l("span",{className:"overview_why_line"}),c("h4",{className:"overview_why_text_title",children:["Comparable data",l("br",{}),"across compounds"]}),l("p",{className:"overview_why_paragraph",children:"A change in activity can reflect the conditions of an observation as well as the compound itself. We standardize imaging and scoring within each study to compare movement, heartbeat and other responses."})]})]}),c("div",{className:"overview_page_content_divider overview_why_divider overview_why_model",children:[c("div",{className:"overview_why_model_label",children:[l("p",{className:"overview_why_model_eyebrow",children:"Disease models"}),c("h4",{className:"overview_why_model_title",children:["Choosing what",l("br",{}),"to measure"]})]}),c("div",{className:"overview_why_model_text",children:[l("p",{className:"overview_why_paragraph",children:"An epilepsy study can compare behavior and brain activity. An oncology study can track changes in tumor growth."}),l("p",{className:"overview_why_paragraph",children:"We select a zebrafish model for the question at hand and compare responses across candidates."}),l("p",{className:"overview_why_paragraph",children:l("a",{className:"zf-overview-link",href:"/en/content/zebrafish",children:"Why we use zebrafish \u2192"})})]})]}),l("hr",{})]}),c("section",{className:"overview_page_content_section",children:[c("div",{className:"overview_page_content_divider",children:[c("div",{className:"overview_page_content_box",children:[c("div",{className:"overview_page_content_box_icon",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//section_title_icon.png",alt:"section_title_icon"}),l("span",{children:"Screen-FIT\u2122"})]}),l("h3",{className:"overview_page_subtitle",children:"Which compounds should you test first?"}),l("p",{className:"overview_page_content_subheader",children:"Candidate screening and response profiling"}),l("p",{className:"overview_page_paragraph",children:"We compare candidates identified by AI predictions or cell-based studies in zebrafish."}),l("p",{className:"overview_page_paragraph",children:"By considering activity alongside signs of toxicity, you can decide which candidates to advance."})]}),c("picture",{className:"overview_page_content_image",children:[l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Screen-FIT_img.png",media:"(min-width: 1170px)"}),l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/Screen-FIT_mobile_img.png",media:"(max-width: 1169px)"}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/Screen-FIT_img.png",alt:"Screen-FIT"})]})]}),l("hr",{}),c("div",{className:"overview_page_content_three",children:[c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Screen-FIT_icon01.png",alt:"Screen-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"Select a model"}),l("p",{children:"Choose a model and measures that capture the disease features of interest."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Screen-FIT_icon02.png",alt:"Screen-FIT_icon",className:"overview_page_content_three_icon "}),l("h4",{children:"Compare candidates"}),l("p",{children:"Compare the effects of each compound using the same measures."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Screen-FIT_icon03.png",alt:"Screen-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"Prioritize further studies"}),l("p",{children:"Use activity and toxicity findings together to prioritize follow-up studies."})]})]})]}),c("section",{className:"overview_page_content_section",children:[c("div",{className:"overview_page_content_divider_right",children:[c("div",{className:"overview_page_content_box",children:[c("div",{className:"overview_page_content_box_icon_right",children:[l("span",{children:"Pre-FIT\u2122"}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//section_title_icon.png",alt:"section_title_icon"})]}),l("h3",{className:"overview_page_subtitle",children:"Where do activity and toxicity emerge?"}),l("p",{className:"overview_page_content_subheader",children:"Efficacy and toxicity across concentrations"}),l("p",{className:"overview_page_paragraph",children:"Beneficial and unwanted effects of a compound can vary with concentration."}),l("p",{className:"overview_page_paragraph",children:"We compare the ranges where desired and adverse responses appear in zebrafish to inform the next preclinical study."})]}),c("picture",{className:"overview_page_content_image",children:[l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Pre-FIT_img.png",media:"(min-width: 1170px)"}),l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/Pre-FIT_mobile_img.png",media:"(max-width: 1169px)"}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Pre-FIT_img.png",alt:"Pre-FIT"})]})]}),l("hr",{}),c("div",{className:"overview_page_content_three",children:[c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Pre-FIT_icon01.png",alt:"Pre-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"Activity range"}),l("p",{children:"Examine changes in disease-related measures across concentrations."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Pre-FIT_icon02.png",alt:"Pre-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"Safety signals"}),l("p",{children:"Review changes in behavior and organ function together."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//Pre-FIT_icon03.png",alt:"Pre-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"Study planning"}),l("p",{children:"Identify overlap between activity and toxicity to guide the next study."})]})]})]}),c("section",{className:"overview_page_content_section",children:[c("div",{className:"overview_page_content_divider",children:[c("div",{className:"overview_page_content_box",children:[c("div",{className:"overview_page_content_box_icon",children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//section_title_icon.png",alt:"section_title_icon"}),l("span",{children:"IND-FIT\u2122"})]}),l("h3",{className:"overview_page_subtitle",children:"What evidence is still needed for your IND?"}),l("p",{className:"overview_page_content_subheader",children:"Supporting evidence for an IND"}),l("p",{className:"overview_page_paragraph",children:"We review the existing preclinical evidence and identify questions a zebrafish study can address."}),l("p",{className:"overview_page_paragraph",children:"We document study conditions, observations and limitations so your team can plan further work."})]}),c("picture",{className:"overview_page_content_image",children:[l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//IND-FIT_img.png",media:"(min-width: 1170px)"}),l("source",{srcSet:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/IND-FIT_mobile_img.png",media:"(max-width: 1169px)"}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/mobile_img/IND-FIT_img.png",alt:"IND-FIT"})]})]}),l("hr",{}),c("div",{className:"overview_page_content_three",children:[c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//IND-FIT_icon01.png",alt:"IND-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"Evidence review"}),l("p",{children:"Identify measures that enable comparison with earlier studies."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//IND-FIT_icon02.png",alt:"IND-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"In vivo evaluation"}),l("p",{children:"Evaluate specific efficacy and safety questions in zebrafish."})]}),c("div",{children:[l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//IND-FIT_icon03.png",alt:"IND-FIT_icon",className:"overview_page_content_three_icon"}),l("h4",{children:"Interpretation"}),l("p",{children:"Distinguish direct observations from questions that still require testing."})]})]})]}),c("footer",{className:"overview_page_footer",children:[l("h3",{className:"overview_page_subsubtitle",children:"Discuss a study"}),l("p",{className:"overview_page_paragraph",children:"Tell us your development stage and the response you would like to evaluate."}),c("div",{className:"overview_page_footer_divider",children:[l("div",{className:"previewContact",children:l("a",{href:"/en/requests",children:"Contact Zefit"})}),l("img",{src:"https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public//contact_us_img.png",alt:"contact_us_img",className:"overview_page_footer_image"})]})]})]})}):c("div",{className:"page_layout",children:[c("section",{className:"service_page_container",children:[c("h2",{className:"service_page_title",children:[l("div",{className:"service_page_side_bar"}),e]}),c("div",{className:"service_page_info_wrapper",children:[c("div",{className:"service_page_info_box",children:[l("h3",{className:"service_page_info_box_title",children:d?.model_en}),d?.introduce_en.map((x,N)=>l("p",{className:"service_page_info_box_content",children:x},N))]}),l("img",{className:"service_info_image",src:d?.thumbnail,alt:d?.service})]})]}),l(so,{findData:d,serviceTap:i,onClickTapHandler:_,present:r,prev:u,lang:"en"}),c("nav",{className:"zf-next-study","aria-label":"Related resources",children:[l("a",{href:"/en#platforms",children:"AI prediction tools \u2192"}),l("a",{href:"/en#research",children:"Research \u2192"}),l("a",{href:"/en/requests",children:"Discuss a study \u2192"})]})]})]})}var Jl=K(F());function au(){let e=H(),t=at({maxWidth:1170}),n=window.innerHeight,a=e?.includes("/en"),i=()=>{window.scrollTo({top:0,behavior:"smooth"})},[o,r]=(0,Jl.useState)(0);return(0,Jl.useEffect)(()=>{let s=()=>{r(window.scrollY)};return window.addEventListener("scroll",s),()=>{window.removeEventListener("scroll",s)}},[]),c("div",{style:{position:"absolute",top:`${n-(t?90:150)+o}px`,transition:"top 0.2s ease-out",display:e?.includes("/adm")?"none":"flex"},className:"floating_button_container",children:[c("a",{href:a?"/en/requests":"/requests",className:"contact_floating_button",children:[l("i",{style:{fontSize:t?"14px":"24px"},className:"icon-envelope"}),"Contact"]}),c("button",{onClick:i,className:"scroll_top_floating_button",children:[l("i",{style:{fontSize:t?"14px":"24px"},className:"icon-arrow-up"}),"TOP"]})]})}function iu(){let e=H();return c("footer",{style:{display:e?.includes("/adm")?"none":""},className:"footer_container",children:[l("div",{className:"wave"}),l("h4",{children:l("nav",{children:c("ul",{className:"footer_link_wrapper",children:[l("li",{children:l("a",{href:e?.includes("/en")?"/en/content/provision":"/content/provision",className:"footer_link",children:e?.includes("/en")?"Terms of use":"\uC774\uC6A9\uC57D\uAD00"})}),l("li",{children:l("a",{href:e?.includes("/en")?"/en/content/privacy":"/content/privacy",className:"footer_link",children:e?.includes("/en")?"Privacy policy":"\uAC1C\uC778\uC815\uBCF4\uCDE8\uAE09\uBC29\uCE68"})}),l("li",{children:l("a",{href:e?.includes("/en")?"/en/content/contact":"/content/contact",className:"footer_link",children:e?.includes("/en")?"Location":"\uC624\uC2DC\uB294\uAE38"})})]})})}),c("p",{className:"footer_content_wrapper",children:["307, Waryong-ro, Seo-gu, Daegu, Republic of Korea",l("br",{}),l("i",{className:"icon-envelope"}),"info@zefit.co.kr \xB7\xA0\xA0",l("i",{className:"icon-earphones"}),"053 716 0816 \xB7",l("br",{}),"Copyright \u24D2 2018 Zefit. All rights reserved."]})]})}var Z_=(0,yg.createRoot)(document.getElementById("preview")),Wl={"/":[Fc,Jc,"home"],"/content/ai_platform/NeuroFIT":[Ha,Ha,"ai"],"/content/ai_platform/AcuteFIT":[Ha,Ha,"ai"],"/content/biofoundry":[Xl,Xl,"lab"],"/content/company":[Wc,Pc,"company"],"/content/zebrafish":[$c,eu,"zebrafish"]};Object.assign(Wl,{"/content/history":[mn,mn,"info"],"/content/contact":[mn,mn,"info"],"/requests":[mn,mn,"info"],"/status":[Kl,Kl,"credentials"],"/content/privacy":[Ba,Ba,"policies"],"/content/provision":[Ba,Ba,"policies"],"/notice":[Ra,Ra,"board"],"/news":[Ra,Ra,"board"]});for(let e of["Overview","CNS_FIT","Meta_FIT","Onco_FIT","Gene_FIT","Tox_FIT"])Wl["/content/service/"+e]=[tu,nu,"service"];var Pl=e=>e.replace(/\/+$/,"").replace(/\/content\/(?:foundry|lab_dx)$/,"/content/biofoundry")||"/",bg=e=>Pl(Pl(e).replace(/^\/en(?=\/|$)/,""));function ou(e){if(!e.startsWith("/")&&!e.startsWith("#")||e.startsWith("#/"))return e;if(e==="#lab_dx_contact"||e.startsWith("#"))return"#"+window.zview.path+e;let[t,n]=e.split("#");return"#"+Pl(t)+(n?"#"+n:"")}var Q_={credentials:`.zc-status{word-break:keep-all;overflow-wrap:anywhere}.zc-main,.zc-bottom{width:min(90%,1170px);margin:76px auto 94px}.zc-main h2{font-size:clamp(24px,3vw,34px);color:#172f4b;font-weight:700;line-height:1.35;letter-spacing:-.03em}.zc-main>p{margin:16px 0 34px;line-height:1.75;font-size:18px;color:#526375}
.zc-list{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:38px 22px}.zc-list button{display:block;width:100%;text-align:left}.zc-doc{display:flex;width:100%;justify-content:center;position:relative;background:#eef3f8;border-radius:4px;padding:10%;margin-bottom:16px}.zc-doc img{aspect-ratio:1/1.415;width:90%;object-fit:contain;background:white;box-shadow:0 4px 18px #17355e24;transition:transform .22s}.zc-doc>span{position:absolute;right:12px;bottom:12px;border-radius:50%;background:#fff;display:grid;place-items:center;width:34px;height:34px;color:#15538a;font-size:24px;box-shadow:0 4px 14px #153e641c}.zc-list button:is(:hover,:focus-visible) img{transform:scale(1.04)}.zc-list b{font-size:17px;line-height:1.55;font-weight:600;color:#1c324b}.zc-list small{display:block;font-size:14px;margin-top:6px;color:#1d5ba2}.zc-reader{padding:0;margin:auto;border:none;max-width:94vw;width:900px;height:92vh;max-height:92dvh;background:#e7edf4;color:#123655;border-radius:10px;overflow:hidden}.zc-reader::backdrop{background:#091937cc}.zc-reader header{display:flex;position:static;align-items:center;gap:10px;background:white;height:64px;padding:6px 12px;width:100%}.zc-reader header button{font-size:28px;width:42px;height:42px;flex:none}.zc-reader h2{flex:auto;font-size:17px;text-align:center;font-weight:600;line-height:1.3}.zc-reader small{font-size:14px;color:#48647e;white-space:nowrap}.zc-paper{height:calc(100% - 64px);overflow:auto;overscroll-behavior:contain}.zc-paper button{display:block;width:100%;height:100%;cursor:zoom-in}.zc-paper button img{width:100%;height:100%;object-fit:contain}.zc-paper button.zc-zoom{width:max(100%,1300px);height:auto;cursor:zoom-out}.zc-zoom img{height:auto}.zc-bottom{margin-top:32px;text-align:center;scroll-margin-top:95px}.zc-bottom details{text-align:left;border-top:1px solid #b4cce1;border-bottom:1px solid #b4cce1;margin:0 auto 38px}.zc-bottom summary{font-size:18px;padding:22px 0;cursor:pointer;color:#233f60;font-weight:600}.zc-bottom summary span{color:#1d5ba2;margin-left:10px}.zc-bottom ul{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;color:#405875;margin-bottom:32px}.zc-bottom a{font-size:17px;font-weight:600;color:#1d5ba2}
@media(max-width:900px){.zc-list,.zc-bottom ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 14px}.zc-main{margin:44px auto 60px}.zc-main>p,.zc-list b,.zc-bottom ul{font-size:15px}.zc-reader h2,.zc-list small{font-size:13px}.zc-reader header{gap:2px;padding:5px}.zc-reader header button{width:36px}.zc-doc>span{width:26px;height:26px;font-size:19px}}`,info:`.zi-wrap{width:min(92%,1120px);margin:0 auto;padding:72px 0 100px;color:#20344a;text-align:center;line-height:1.72;word-break:keep-all;overflow-wrap:anywhere}
.zi-wrap .page_title{font-size:clamp(24px,3vw,36px);margin:0 auto 22px;font-weight:700;line-height:1.38;text-align:center}
.zi-lead{font-size:clamp(16px,1.6vw,20px);text-wrap:balance;margin:0 auto 48px;color:#51647c}
.zi-time{max-width:980px;margin:55px auto;text-align:left}
.zi-time section{display:grid;grid-template-columns:145px 1fr}
.zi-time h3{color:#1d5ba2;font-size:31px;line-height:1.16;font-weight:700}
.zi-time ul{border-left:2px solid #bfd7eb;padding:5px 0 46px 48px;position:relative}
.zi-time section:last-child ul{border-color:transparent;padding-bottom:0}
.zi-time ul:before{content:"";position:absolute;top:9px;left:-10px;border-radius:50%;border:4px solid #1d5ba2;background:white;width:18px;height:18px}
.zi-time section:first-child ul:before{background:#00aeef}
.zi-time li{display:grid;grid-template-columns:62px 1fr;line-height:1.65;font-size:17px}
.zi-time li+li{margin-top:15px}
.zi-time time{font-weight:600;color:#1d5ba2}
.zi-address{margin:50px 0 36px;border-top:2px solid #1d5ba2;text-align:left}
.zi-address section{display:grid;grid-template-columns:235px 1fr auto;gap:22px;padding:28px 10px;border-bottom:1px solid #cbd9e5;align-items:center}
.zi-address h3{font-size:19px;font-weight:700}
.zi-address a,.zi-link,.zi-contacts a{color:#1d5ba2;font-weight:600}
.zi-wrap a:hover{text-decoration:underline;text-underline-offset:5px}
.zi-contacts{display:flex;justify-content:center;gap:8px 35px;flex-wrap:wrap;font-style:normal;padding-bottom:35px}
.zi-mail{padding:38px;background:#f3f7fc;display:grid;grid-template-columns:1fr 1fr;gap:40px;text-align:left;margin-bottom:35px}
.zi-fields{display:flex;flex-direction:column;gap:15px;min-width:0}
.zi-fields label{display:flex;flex-direction:column;gap:5px;font-weight:600;min-width:0}
.zi-fields :is(input,textarea,select){min-width:0;width:100%;color:#21374f;font:inherit;font-weight:400;padding:10px 12px;border:1px solid #cbd9e5;border-radius:5px;background:#fff;line-height:1.55}
.zi-fields textarea{resize:vertical;min-height:115px}
.zi-fields p{font-size:15px;color:#445e78}
.zi-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.zi-actions{display:flex;flex-wrap:wrap;gap:12px}
.zi-wrap a.zi-go,.zi-actions button{display:inline-flex;justify-content:center;align-items:center;border-radius:32px;min-height:48px;font-weight:600;padding:10px 26px;background:#1d5ba2;color:white}
.zi-actions button{background:white;color:#1d5ba2;border:1px solid #1d5ba2}
.zi-actions button:hover{background:#deedfc}
.zi-wrap a.zi-go:hover{background:#184d88;text-decoration:none}
.zi-wrap :focus-visible{outline:3px solid #0087cc;outline-offset:4px}
@media(max-width:860px){
.zi-wrap{padding:44px 0 60px;width:90%}
.zi-time{margin:37px auto}
.zi-time section{grid-template-columns:76px 1fr}
.zi-time h3{font-size:21px;margin-top:4px}
.zi-time ul{padding:2px 0 30px 20px}
.zi-time li{grid-template-columns:43px 1fr;font-size:15px}
.zi-time ul:before{width:14px;height:14px;left:-8px;border-width:3px}
.zi-address section{display:block;padding:20px 0}
.zi-address p{margin:7px 0}
.zi-contacts{flex-direction:column}
.zi-mail{grid-template-columns:1fr;gap:24px;padding:22px 16px}
.zi-wrap a.zi-go,.zi-actions button{padding:10px 16px}
}
@media(max-width:440px){.zi-time li{display:block}.zi-time li time{display:block;margin-bottom:3px}.zi-row{grid-template-columns:1fr}}.zi .zf-inquiry{max-width:885px;margin:0 auto 36px;text-align:left;padding:clamp(20px,3vw,42px);background:#f4f8fc;border-top:3px solid #1d5ba2;position:relative}
.zf-inquiry .zi-fields{border:none;min-inline-size:0;margin:0;padding:0;gap:20px}
.zf-inquiry .zi-fields legend{font-weight:700;font-size:21px;color:#1d4675;padding:0 0 20px}
.zf-inquiry .zi-fields :is(input,textarea,select){margin:0}
.zf-inquiry .zi-fields input,.zf-inquiry .zi-fields select{height:49px}
.zf-inquiry .zi-fields :is(input,textarea,select):focus{border-color:#1773a7}
.zf-inquiry .zi-hp{position:absolute!important;left:0;top:0;opacity:0;pointer-events:none;width:1px;height:1px;overflow:hidden}
.zf-inquiry .zi-consent{padding:12px 0;border-block-start:1px solid #d2e0ee}
.zf-inquiry .zi-consent label{display:flex;flex-direction:row;align-items:flex-start;gap:10px;color:#21374f;font-weight:500;cursor:pointer}
.zf-inquiry .zi-consent input{flex:0 0 auto;width:18px;height:18px;accent-color:#1d5ba2;margin:5px 0 0}
.zf-inquiry summary{margin:4px 0 0 28px;cursor:pointer;font-size:14px;color:#185b98;font-weight:550;text-decoration:underline;text-underline-offset:4px;width:fit-content}
.zf-inquiry .zi-policy{max-height:220px;overflow:auto;padding:18px;background:#fff;border:1px solid #d4dfed;margin-top:13px}
.zf-inquiry .zi-policy p{font-size:14px;margin:.4em 0;white-space:pre-line}
.zf-inquiry .zi-policy section+section{margin-top:15px}
.zf-inquiry .zi-send{background:#1d5ba2;color:white;font-weight:600;font-size:17px;display:flex;align-items:center;justify-content:center;gap:20px;min-height:52px;border-radius:6px;align-self:center;padding:12px 36px;cursor:pointer;min-width:220px}
.zf-inquiry .zi-send:hover{background:#12467f}
.zf-inquiry fieldset[disabled] .zi-send{opacity:.6;cursor:wait}
.zf-inquiry .zi-preview-note{background:#e2effc;padding:12px 15px;color:#1d4a74;margin:0 auto 26px;font-size:15px}
.zf-inquiry .zi-result{margin:18px 0 0;text-align:center;color:#a02f28}
.zf-inquiry .zi-result:empty{margin:0}
.zf-inquiry .zi-result:is([data-state="sent"],[data-state="saved"],[data-state="preview"],[data-state="busy"]){color:#13557b}
.zf-inquiry .zi-next{margin:17px auto;display:block;color:#1d5ba2;text-decoration:underline;cursor:pointer;font-size:16px}
@media(max-width:550px){.zf-inquiry .zi-row{grid-template-columns:minmax(0,1fr)}.zf-inquiry .zi-send{min-width:0;width:100%;padding-inline:14px}.zf-inquiry .zi-fields :is(input,textarea,select){font-size:16px}.zf-inquiry .zi-consent label{font-size:15px}}
`,ai:`.fit-intro{padding-top:100px;--night:#071c36;--cyan:#85dfff;background:#fff;color:#16344e;line-height:1.6;overflow-wrap:anywhere}
.fit-intro[data-product="acute"]{--night:#051e2b;--cyan:#7ce5d9}
.fit-intro[lang="ko"]{word-break:keep-all}
.fit-intro .fit-contain{width:min(90%,1170px);margin-inline:auto;position:relative}
.fit-hero{overflow:hidden;background:var(--night);color:white}
.fit-intro .fit-photo{position:absolute;right:-6%;top:0;bottom:0;width:60%;pointer-events:none}
.fit-photo img{width:100%;height:100%;object-fit:cover;object-position:center 44%;display:block}
.fit-photo:after{content:'';position:absolute;inset:-1px;background:linear-gradient(to right,var(--night) 0%,rgba(6,25,47,.45) 30%,transparent 71%,var(--night) 100%),linear-gradient(0deg,rgba(4,23,43,.4),transparent 60%)}
.fit-intro .fit-copy{position:relative;max-width:54%;padding:clamp(50px,5.8vw,82px) 0}
.fit-intro .fit-accent{font-size:clamp(16px,1.36vw,19px);font-weight:600;color:var(--cyan);margin:0 0 6px}
.fit-intro .fit-copy h1{font-size:clamp(48px,5.5vw,76px);letter-spacing:-.035em;font-weight:750;line-height:1.2;margin:0 0 21px;color:white}
.fit-intro .fit-lead{color:#f0f7ff;font-size:clamp(17px,1.4vw,20px);line-height:1.72;text-wrap:pretty;margin:0;max-width:97%}
.fit-intro .fit-launch{display:inline-flex;align-items:center;justify-content:center;gap:20px;min-height:53px;margin:30px 0 0;background:#fff;color:#134d83;border-radius:6px;padding:14px 25px;font-weight:700;font-size:17px;line-height:1.4;transition:background .2s}
.fit-intro .fit-launch:hover{background:var(--cyan);color:#062c4a}
.fit-intro a:focus-visible{outline:3px solid #2bb7f1;outline-offset:5px}
.fit-intro .fit-details{padding:clamp(46px,5vw,74px) 0 76px}
.fit-intro .fit-details h2{color:#152f4d;font-size:clamp(25px,2.4vw,34px);font-weight:700;margin:0 0 25px;letter-spacing:-.03em}
.fit-intro .fit-details ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,46px)}
.fit-intro .fit-details li{border-top:2px solid #2569a8;padding:20px 3px 12px}
.fit-intro .fit-index{color:#196ba9;font-size:15px;letter-spacing:.08em;font-weight:650}
.fit-intro .fit-details h3{font-size:clamp(20px,1.7vw,24px);line-height:1.4;font-weight:700;margin:6px 0 13px;color:#153c66}
.fit-intro .fit-details li p{font-size:17px;text-wrap:pretty;line-height:1.79;color:#455e75;margin:0}
.fit-intro .fit-note{font-size:15px;line-height:1.75;color:#415d78;border-left:3px solid #5fa7d5;background:#f2f7fc;padding:17px 22px;margin:25px 0 40px}
.fit-intro .fit-related{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px 30px;padding:23px 0;border-block:1px solid #d5e2ef}
.fit-intro .fit-related p{font-size:18px;margin:0}
.fit-intro .fit-details a{font-weight:650;color:#1d5ba2;font-size:17px;display:inline-flex;align-items:center;gap:10px}
.fit-intro .fit-details a:hover{text-decoration:underline;text-underline-offset:4px}
.fit-intro .fit-details .fit-return{margin-top:27px;font-size:16px}
@media(max-width:1170px){.fit-intro{padding-top:60px}.fit-intro .fit-copy{max-width:61%}.fit-intro .fit-photo{width:55%}.fit-intro .fit-details li p{font-size:16px}}
@media(max-width:820px){.fit-intro .fit-details ul{grid-template-columns:1fr;gap:15px}.fit-intro .fit-details li{padding:19px 0 6px;border-top-width:1px}.fit-intro .fit-index,.fit-intro .fit-details h3{display:inline}.fit-intro .fit-index{margin-right:12px}.fit-intro .fit-details li p{margin-top:9px}.fit-intro .fit-copy{max-width:73%}.fit-intro .fit-photo{opacity:.66}}
@media(max-width:600px){
.fit-intro .fit-contain{width:89%}
.fit-intro .fit-photo{width:98%;height:87%;right:-21%;opacity:.73}
.fit-intro .fit-photo:after{background:linear-gradient(to right,var(--night) 0%,transparent 90%),linear-gradient(to top,var(--night) 0%,rgba(5,24,43,.76) 50%,rgba(3,22,41,.2) 100%)}
.fit-intro .fit-copy{max-width:none;padding:45px 0 40px}
.fit-intro .fit-copy h1{font-size:clamp(39px,10.8vw,54px);margin:6px auto 20px}
.fit-intro .fit-lead{font-size:16px;max-width:none}
.fit-intro .fit-launch{margin-top:26px;min-height:50px;font-size:16px;padding:13px 18px;gap:14px}
.fit-intro .fit-note{padding:15px 16px;margin-bottom:25px}
.fit-intro .fit-details{padding:34px 0 48px}
.fit-intro .fit-details h2{margin-bottom:16px}
.fit-intro .fit-related p{font-size:16px}
}`,policies:`.zf-policies .zf-policies-body {
    width: min(90%, 1040px);
    margin: 0 auto;
    padding: 56px 0 90px;
    text-align: left;
    overflow-wrap: anywhere;
}
.zf-policies[lang="ko"] .zf-policies-body {word-break: keep-all;}
.zf-policies-body nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 30px;
    border-bottom: 1px solid #d9e2ec;
}
.zf-policies-body nav a {color: #485565; font-size: 16px; padding: 10px 0 14px;}
.zf-policies-body nav a[aria-current="page"] {
    color: #1D5BA2;
    font-weight: 700;
    border-bottom: 3px solid currentColor;
}
.zf-policies-body nav a:hover {color: #1D5BA2;}
.zf-policies-body section {margin-top: 44px;}
.zf-policies-body h2 {font-size: 19px; font-weight: 700; line-height: 1.7; margin: 0 0 14px; color: #153b60;}
.zf-policies-body p {margin: 0; font-size: 16px; line-height: 1.8; white-space: pre-line;}
.zf-policies-body p:empty {min-height: 0.8em;}
.zf-policies-body .zf-policies-privacy h2 {font-size: 17px;}
.zf-policies-body .zf-policies-privacy p + p,
.zf-policies-body .zf-policies-officer div + div {margin-top: 22px;}
.zf-policies-body .zf-policies-officer {border-top: 1px solid #d9e2ec; padding-top: 34px;}
@media (max-width: 700px) {
    .zf-policies .zf-policies-body {padding: 24px 0 56px;}
    .zf-policies-body nav {column-gap: 18px;}
    .zf-policies-body nav a, .zf-policies-body p {font-size: 15px;}
    .zf-policies-body h2 {font-size: 17px;}
    .zf-policies-body .zf-policies-privacy h2 {font-size: 16px;}
    .zf-policies-body section {margin-top: 30px;}
}`,board:`.zf-board{width:min(90%,1170px);margin:0 auto;padding:60px 0 110px;word-break:keep-all;overflow-wrap:anywhere;}
.zf-board .page_title{text-align:center;line-height:1.4;}
.zf-board-tools{display:flex;justify-content:space-between;align-items:center;gap:18px;margin-top:40px;padding-bottom:18px;border-bottom:2px solid #1d5ba2;color:#425366;font-size:16px;}
.zf-board-tools label{display:flex;align-items:center;gap:10px;border:1px solid #cbd5e0;padding:10px 16px;width:min(65%,360px);border-radius:4px;color:#1d5ba2;}
.zf-board-tools label:focus-within{outline:2px solid #1d5ba2;}
.zf-board-tools input{min-width:0;flex:1;outline:0;background:transparent;color:#24374d;}
.zf-board-post{border-bottom:1px solid #d8e0e9;}
.zf-board-post summary{display:grid;grid-template-columns:165px 1fr auto 24px;align-items:center;gap:24px;padding:28px 22px;cursor:pointer;list-style:none;}
.zf-board-post summary::-webkit-details-marker{display:none;}
.zf-board-post summary span{color:#1d5ba2;font-size:16px;font-weight:600;}
.zf-board-post summary strong{color:#192f47;font-size:19px;font-weight:600;line-height:1.55;}
.zf-board-post summary time{font-size:15px;color:#546273;}
.zf-board-post summary svg{grid-column:4;color:#1d5ba2;}
.zf-board-post[open] summary svg{transform:rotate(180deg);}
.zf-board-post summary:hover strong,.zf-board-post[open] strong{color:#1d5ba2;}
.zf-post-body{background:#f4f8fc;padding:32px 42px 34px 211px;font-size:17px;line-height:1.85;color:#334960;}
.zf-post-body p+p{margin-top:12px;}
.zf-post-body a,.zf-board-empty button{display:inline-block;color:#15589c;font-weight:600;margin-top:22px;}
.zf-post-body a:hover,.zf-board-empty button{text-decoration:underline;text-underline-offset:5px;}
.zf-board-empty{padding:50px 0;text-align:center;}
.zf-board-empty button{margin:0 0 0 10px;}
@media(max-width:850px){
 .zf-board{padding:34px 0 65px;}
 .zf-board .page_title{font-size:25px;}
 .zf-board-tools{margin-top:25px;font-size:14px;}
 .zf-board-tools label{padding:9px;gap:6px;}
 .zf-board-tools input{font-size:16px;}
 .zf-board-post summary{grid-template-columns:1fr auto 22px;gap:8px 13px;padding:20px 2px;}
 .zf-board-post summary time{font-size:13px;grid-column:2;grid-row:1;}
 .zf-board-post summary strong{font-size:17px;grid-column:1/3;grid-row:2;}
 .zf-board-post summary svg{grid-column:3;grid-row:1/3;}
 .zf-board-post summary span{font-size:14px;}
 .zf-post-body{padding:22px 18px;font-size:16px;}
}
.zf-board-group{font-weight:600;color:#1d5ba2;letter-spacing:-.01em;font-size:19px;line-height:1.55;padding:18px 22px;background:#f2f6fa;border-bottom:1px solid #d8e0e9;} .zf-board>div+div:not(.zf-board-tools+div) .zf-board-group{margin-top:42px;border-top:2px solid #1d5ba2;}@media(max-width:850px){.zf-board-group{font-size:17px;padding:14px 12px;}}`,home:`


.landing_top_banner_container {
    width: 100%;
    height: 100dvh;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
}


.landing_top_banner {
    width: 140%;
    height: 140%;
    background-image: url('https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_3551210086_0f617416_20811665.jpg');
    background-position: center center;
    background-size: cover;
    background-repeat: no-repeat;
    animation: banner_fade_in 3s ease-in-out forwards;
}


.landing_top_banner::after {
    content: '';
    background-color: rgba(0, 0, 0, 0.3);
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
}


.top_banner_text_box {
    position: absolute;
    top: 0;
    left: calc(50% - 575px);
    z-index: 1;
    width: 1170px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: start;
    color: white;
    user-select: none;
}


.top_banner_title {
    font-size: 64px;
    font-weight: 700;
    text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.15);
    opacity: 0;
    animation: top_banner_title_fade_in 0.8s 0.5s forwards;
}


.top_banner_caption {
    font-size: 24px;
    font-weight: 300;
    margin-top: 30px;
    margin-bottom: 10px;
    opacity: 0;
    animation: top_banner_title_fade_in 0.8s 0.5s forwards;
}


.landing_content_wrapper {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    margin-top: 80px;
}


.landing_company_intro_wrapper {
    width: 800px;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    gap: 32px;
    margin-bottom: 80px;
}


.company_title {
    font-size: 28px;
    font-weight: 700;
    color: #00AEEF;
    user-select: none;
}


.company_sub_title {
    text-align: start;
    font-size: 24px;
    white-space: pre-line;
}


.company_bold_text {
    font-weight: 700;
}


.company_image {
    width: 800px;
    height: 400px;
    object-fit: cover;
}


.company_link_button_wrapper {
    width: 100%;
    display: flex;
    align-items: start;
}


.company_link_button_box {
    width: 100%;
    display: flex;
    justify-content: center;
}


.company_link_center_bar {
    min-width: 1px;
    height: 80px;
    background-color: #cccccc;
}


.company_link_button {
    display: flex;
    justify-content: center;
    align-items: start;
    gap: 24px;
    transition: all 0.3s;
    padding: 0px 30px;
    cursor: pointer;
}


.link_button_text_wrapper {
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: start;
    gap: 8px;
}


.link_button_title {
    font-size: 22px;
    font-weight: 700;
}


.link_button_content {
    text-align: start;
    font-size: 14px;
    white-space: pre-line;
}


.link_button_arrow {
    font-size: 20px;
    transition: all 0.3s;
}


.company_link_button:hover {
    color: #1D5BA2;
}


.company_link_button:hover .link_button_arrow {
    transform: translateX(6px);
}


.landing_business_content {
    width: 100%;
    height: 680px;
    background-image: url('https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_main_img4.jpg');
    background-position: center center;
    background-size: cover;
    background-repeat: no-repeat;
    background-attachment: fixed;
    position: relative;
}


.business_content_wrapper {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 70px;
    padding: 70px 0px;
    background-color: #0000004c;
}


.business_title {
    font-size: 28px;
    font-weight: 700;
    color: white;
    user-select: none;
}


.business_card_wrapper {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 30px;
}


.business_card_out_wrapper {
    width: fit-content;
    display: flex;
    justify-content: center;
    align-items: center;
}


.business_card_box {
    width: 370px;
    height: 390px;
    display: flex;
    flex-direction: column;
    background-color: #ffffff80;
    transition: all 0.3s;
    box-shadow: 0px 0px 10px 0px #0000003f;
    overflow: hidden;
    position: relative;
    cursor: pointer;
}


.business_card_image {
    width: 100%;
    min-height: 260px;
    background-position: center;
    background-size: 100%;
    background-repeat: no-repeat;
    transition: all 0.3s;
}


.business_card_text_box {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: start;
    padding: 16px;
    gap: 10px;
    transition: all 0.3s;
}


.business_card_title {
    width: 100%;
    text-align: start;
    font-size: 28px;
    font-weight: 800;
}


.business_card_content {
    width: 100%;
    text-align: start;
    font-size: 18px;
    font-weight: 500;
}


.business_card_box:hover {
    background-color: #00AEEF80;
}


.business_card_box:hover .business_card_text_box {
    color: white;
}


.business_card_box:hover .business_card_image {
    background-size: 110%;
}


.landing_contact_container {
    width: 100%;
    height: 380px;
    background-image: url('https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_main_bg.jpg');
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    background-attachment: fixed;
    position: relative;
}


.landing_contact_content_wrapper {
    width: 100%;
    height: 100%;
    background-color: #0000004c;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    gap: 40px;
    padding: 70px 0px 0px 0px;
}


.contact_title {
    font-size: 28px;
    font-weight: 700;
    color: white;
    user-select: none;
}


.contact_content {
    font-size: 24px;
    font-weight: 500;
    color: white;
}


.contact_button {
    width: 180px;
    height: 54px;
    position: relative;
}


.contact_button_text {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 18px;
    font-size: 20px;
    color: white;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    cursor: pointer;
}


.contact_button_arrow {
    width: 24px;
    height: 8px;
    object-fit: contain;
    transition: all 0.4s ease-in-out;
}


.contact_button_svg {
    width: 180px;
    height: 54px;
    position: absolute;
    top: 0;
    left: 0;
    color: white;
    background-color: transparent;
}


.contact_button_svg_child {
    fill: none;
    stroke: white;
    stroke-width: 1;
    stroke-dasharray: 468;
    stroke-dashoffset: 468; 
    background-color: white;
    stroke-linecap: round;
    transition: stroke-dashoffset 0.4s ease-in-out;
    rx: 30;
    ry: 30;
}


.contact_button:hover .contact_button_arrow {
    transform: translateX(8px);
}


.contact_button:hover .contact_button_svg_child  {
    stroke-dashoffset: 0;
}



@media screen and (max-width: 1170px) {

    
    .landing_top_banner_container {
        height: 300px;
    }

    .top_banner_text_box {
        width: 94%;
        left: 2%;
    }

    .top_banner_title {
        font-size: 24px;
    }

    .top_banner_caption {
        font-size: 14px;
        margin-top: 10px;
    }

    
    .landing_company_intro_wrapper {
        width: 94%;
        gap: 24px;
        margin-bottom: 40px;
    }

    .company_image {
        width: 100%;
        height: 300px;
    }

    .company_title {
        font-size: 20px;
    }

    .company_sub_title {
        font-size: 18px;
        white-space: normal;
    }

    .company_link_button_wrapper {
        flex-direction: column;
        gap: 24px;
    }

    .company_link_button_box {
        justify-content: start;
    }

    .company_link_center_bar {
        display: none;
    }

    .company_link_button {
        width: 100%;
        justify-content: space-between;
        align-items: center;
        border: 1px solid;
        padding: 16px 30px;
        border-radius: 20px;
    }

    
    .landing_business_content {
        height: fit-content;
    }

    .business_content_wrapper {
        gap: 32px;
        padding: 40px 0px;
    }

    .business_title {
        font-size: 20px;
    }

    .business_card_wrapper {
        flex-direction: column;
        gap: 16px;
    }

    .business_card_out_wrapper {
        width: 100%;
    }

    .business_card_box {
        width: 94%;
        height: 180px;
    }

    .business_card_image {
        min-height: 100%;
    }

    .business_card_image::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: #0000004c;
    }

    .business_card_text_box {
        position: absolute;
        top: 0;
        left: 0;
        color: white;
    }

    
    .landing_contact_container {
        height: 270px;
    }

    .landing_contact_content_wrapper {
        gap: 24px;
        padding: 40px 0px 0px 0px;
    }

    .contact_title {
        font-size: 20px;
    }

    .contact_content {
        font-size: 18px;
    }

    .contact_button_svg_child {
        stroke-dashoffset: 0;
    }
}





@keyframes banner_fade_in {
    to {
        width: 120%;
        height: 120%;
    }
}


@keyframes top_banner_title_fade_in {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0px);
    }
}


.zf-home {
    word-break: keep-all;
    overflow-wrap: break-word;
    background: #fff;
}

.zf-home .landing_top_banner_container {
    min-height: 610px;
    background: #244f7f;
}

.zf-home .landing_top_banner::after {
    background: linear-gradient(96deg, rgba(9, 37, 78, .64), rgba(14, 42, 76, .28));
}

.zf-home .top_banner_text_box {
    padding-top: 50px;
    left: calc(50% - 585px);
}

.zf-home .top_banner_title {
    line-height: 1.28;
    letter-spacing: -.045em;
    text-wrap: balance;
}

.zf-home .top_banner_caption {
    font-weight: 400;
    font-size: 22px;
    margin: 24px 0 0;
    line-height: 1.65;
    text-wrap: balance;
}

.zf-hero-links {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 36px;
}

.zf-hero-links a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    column-gap: 15px;
    min-width: 196px;
    padding: 0 25px;
    min-height: 54px;
    border: 1px solid #fff;
    border-radius: 30px;
    background: #fff;
    color: #145698;
    font-size: 17px;
    font-weight: 700;
    transition: color .2s, background-color .2s;
}

.zf-hero-links a + a {
    color: white;
    background: rgba(14, 52, 96, .35);
}

.zf-hero-links a:hover, .zf-hero-links a:focus-visible {
    background: #006da5;
    color: #fff;
}

.zf-hero-links span { font-size: 21px; font-weight: 400; }
.zf-home .company_sub_title { font-size: 22px; line-height: 1.75; letter-spacing: -.02em; }
.zf-home .company_link_button_box + li { border-left: 1px solid #ccc; }
.zf-home .business_card_box { background: rgba(255, 255, 255, .94); }
.zf-home .business_card_box:hover { background: #126c9f; }
.zf-home .business_card_text_box { padding: 17px 20px; gap: 6px; }
.zf-home .business_card_content { font-size: 17px; line-height: 1.46; }
.zf-home .contact_content { text-align: center; width: 92%; text-wrap: balance; }

.zf-resources {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: min(1170px, 92%);
    gap: 6%;
    padding: 78px 0;
    scroll-margin-top: 60px;
}

.zf-resources h2 { text-align: center; margin-bottom: 28px; }
.zf-resource-list { border-top: 2px solid #1d5ba2; }
.zf-resource-list li { border-bottom: 1px solid #d9e3eb; }
.zf-resource-list a {
    display: grid;
    grid-template-columns: 132px 1fr auto;
    align-items: center;
    gap: 10px;
    padding: 17px 12px;
    font-size: 16px;
    line-height: 1.55;
    transition: color .2s, background-color .2s;
}

.zf-resource-list strong { color: #164e85; font-weight: 700; font-size: 19px; }
.zf-resource-list a span:last-child { color: #097eb6; font-size: 20px; }
.zf-resource-list a:hover, .zf-resource-list a:focus-visible { color: #15518e; background-color: #f0f9ff; }
.zf-all-services { display: inline-block; color: #185b98; font-weight: 500; margin-top: 18px; }
.zf-all-services:hover { text-decoration: underline; }

@media screen and (max-width: 1170px) {
    .zf-home .landing_top_banner_container { min-height: 500px; height: auto; }
    .zf-home .landing_top_banner { position: absolute; top: 0; }
    .zf-home .top_banner_text_box { position: relative; left: auto; width: 90%; padding: 110px 0 90px; }
    .zf-home .top_banner_title { font-size: clamp(28px, 5.9vw, 50px); }
    .zf-home .top_banner_caption { font-size: 18px; max-width: 620px; margin: 18px 0 0; }
    .zf-home .landing_content_wrapper { margin-top: 48px; }
    .zf-home .landing_company_intro_wrapper { width: min(90%, 800px); }
    .zf-home .company_sub_title { font-size: 18px; }
    .zf-home .company_link_button_box + li { border: none; }
    .zf-home .company_image { height: auto; aspect-ratio: 2 / 1; }
    .zf-home .business_card_image::after { background: linear-gradient(90deg, #082d55df, #082d552b); }
    .zf-home .business_card_text_box { justify-content: center; padding: 24px; }
    .zf-home .business_card_box { width: min(90%, 800px); }
    .zf-home .business_card_content { max-width: 90%; }
    .zf-home .landing_business_content, .zf-home .landing_contact_container { background-attachment: scroll; }
    .zf-resources { width: 90%; padding: 50px 0; gap: 32px; }
    .zf-resource-list a { grid-template-columns: 115px 1fr auto; padding: 15px 4px; font-size: 15px; }
    .zf-resource-list strong { font-size: 17px; }
}

@media screen and (max-width: 900px) {
    .zf-resources { grid-template-columns: 1fr; gap: 48px; }
    .zf-resources h2 { margin-bottom: 20px; }
}

@media screen and (max-width: 600px) {
    .zf-home .landing_top_banner_container { min-height: 460px; }
    .zf-home .top_banner_title { font-size: clamp(23px, 7vw, 38px); }
    .zf-home[lang="en"] .top_banner_title { font-size: clamp(21px, 6.35vw, 35px); }
    .zf-home .top_banner_caption { max-width: 96%; font-size: 16px; }
    .zf-hero-links { margin-top: 26px; gap: 8px; }
    .zf-hero-links a { min-width: 0; min-height: 46px; padding: 0 4vw; column-gap: 2vw; font-size: clamp(13px, 3.65vw, 16px); }
    .zf-hero-links span { font-size: 16px; }
    .zf-home .company_sub_title { font-size: 17px; }
    .zf-home .business_card_title { font-size: 23px; }
    .zf-home .business_card_content { font-size: 16px; }
    .zf-home .company_link_button { padding: 16px 20px; }
    .zf-home .company_link_button_wrapper { gap: 12px; }
    .zf-resource-list a { grid-template-columns: 1fr auto; row-gap: 3px; padding: 14px 6px; }
    .zf-resource-list a span:last-child { grid-area: 1 / 2 / 3 / 3; }
    .zf-resource-list a span:not(:last-child) { grid-column: 1; }
    .zf-home .contact_content { width: 82%; }
}

@media (prefers-reduced-motion: reduce) {
    .zf-home .landing_top_banner, .zf-home .top_banner_title, .zf-home .top_banner_caption,
    .zf-home .main_header, .zf-home .scroll_guide_text, .zf-home .scroll_guide_arrow_box {
        animation: none !important;
        opacity: 1;
    }
}


.zf-home .landing_top_banner { flex-shrink: 0; }
.zf-home .top_banner_text_box { width: min(1170px, 93%); left: max(3.5%, calc(50% - 585px)); }
.zf-home .top_banner_caption { max-width: 770px; }
.zf-home .zf-intro { display: grid; gap: 14px; width:100%; }
.zf-intro h3, .zf-foundry h3 { font-size: 32px; font-weight: 700; letter-spacing: -.04em; line-height: 1.45; text-align: center; text-wrap: balance; }
.zf-home .company_sub_title { font-size: 20px; line-height: 1.78; text-wrap: pretty; }
.zf-home .company_bold_text { color: #1d5ba2; }
.zf-foundry { width: 100%; text-align: center; padding: 78px 4%; background: #f5f9fc; }
.zf-foundry h3 { margin: 14px auto 0; }
.zf-home [id] { scroll-margin-top: 90px; }
.zf-home #platforms { scroll-margin-top: 50px; }
.zf-home .business_card_box { background-color: rgba(255,255,255,.91); }
.zf-home .business_card_box:hover { background: #126c9f; }
.zf-home .landing_contact_container, .zf-home .landing_business_content {background-color: #1d5ba2;}
.zf-home .business_card_image { background-color: #1367a9; }
.zf-home .business_card_text_box { line-height:1.35; }
.zf-home .top_banner_title { font-size: clamp(38px,4.75vw,64px); }
.zf-home .top_banner_title, .zf-home .top_banner_caption { word-break:keep-all; }
@media (max-width:1170px) {
    .zf-home .top_banner_text_box { width:90%; left:auto; }
    .zf-home .top_banner_title { font-size:clamp(25px,5.9vw,50px); }
    .zf-intro h3,.zf-foundry h3 {font-size:26px;}
    .zf-home .company_sub_title {font-size:18px;}
    .zf-home .business_card_box {background:#185782;}
}
@media (max-width:850px) {
    .zf-foundry {padding:48px 5%;}
}
@media (max-width:600px) {
    .zf-home .top_banner_title { font-size:clamp(20px,6.55vw,38px); line-height:1.42; }
    .zf-home[lang="en"] .top_banner_title {font-size:clamp(20px,6vw,34px);}
    .zf-home .company_sub_title {font-size:16px;}
    .zf-home .landing_company_intro_wrapper {gap:23px;margin-bottom:48px;}
    .zf-home .top_banner_caption {text-wrap: pretty; line-height:1.65;}
    .zf-home .zf-intro { gap: 10px; }
    .zf-intro h3,.zf-foundry h3 {font-size:23px;}
}

@media (min-width:901px) {
    .zf-home #platforms > section:first-child .zf-resource-list a {
        grid-template-columns: 1fr auto; row-gap: 10px; padding-block: 28px;
    }
    .zf-home #platforms > section:first-child .zf-resource-list strong { font-size: 23px; }
    .zf-home #platforms > section:first-child .zf-resource-list a span:last-child { grid-area: 1 / 2 / 3 / 3; }
}
@media (max-width:600px) {
}

.zf-home .zf-foundry-links { display:flex; justify-content:center; gap:8px 35px; flex-wrap:wrap; }
.zf-home .zf-foundry-links .zf-all-services {font-size:16px;} 

.zf-home .zf-mission-link {color:#1d5ba2; font-size:16px;font-weight:600;padding:3px 0; margin:-8px 0 4px;}
.zf-home .zf-mission-link:hover {text-decoration:underline; text-underline-offset:4px;}
.zf-home #why-zebrafish {margin-top:28px;}
.zf-home .zf-intro h3 { margin-bottom:5px; }

.zf-home .zf-intro .zf-mission-goal { color:#1d5ba2; font-weight:600; text-wrap:balance; }


.zr-library{width:min(1170px,90%);padding:28px 0 54px;text-align:left;scroll-margin-top:92px;color:#182f47;word-break:keep-all;overflow-wrap:anywhere}
.zr-library:lang(en){word-break:normal}
.zr-intro{text-align:center;max-width:755px;margin:0 auto 38px}
.zr-intro>span{display:block;font-size:16px;letter-spacing:.08em;font-weight:700;color:#16669f;font-variant-numeric:tabular-nums}
.zr-intro h2{font-size:clamp(29px,3.4vw,42px);font-weight:700;line-height:1.35;letter-spacing:-.045em;margin:9px auto 15px}
.zr-intro p{font-size:18px;line-height:1.75;color:#495e73;letter-spacing:-.02em;text-wrap:balance}
.zr-toolbar,.zr-years,.zr-filters,.zr-search,.zr-count,.zr-count>div,.zr-end{display:flex;align-items:center;gap:10px}
.zr-toolbar,.zr-count,.zr-end{justify-content:space-between}
.zr-toolbar,.zr-count{flex-wrap:wrap}
.zr-years{gap:3px;flex-wrap:wrap}
.zr-library :is(input,button,select){font:inherit;margin:0;color:inherit;border-radius:0}
.zr-library :is(button,select){cursor:pointer}
.zr-library :focus-visible{outline:3px solid #1686c0;outline-offset:3px}
.zr-years button{font-size:16px;font-weight:500;color:#49617a;border-radius:24px;padding:10px 15px;font-variant-numeric:tabular-nums}
.zr-years button:hover,.zr-years button:focus-visible{background:#eff6fd}
.zr-years button[aria-pressed=true]{background:#1d5ba2;color:#fff;font-weight:600}
.zr-filters select,.zr-search{font-size:15px;border:1px solid #cbd8e5;background:white;height:44px;border-radius:6px;padding:0 11px}
.zr-search{width:min(250px,30vw);gap:9px}
.zr-search input{width:100%;min-width:0;padding:0;background:transparent;border:none;outline:none;font-size:15px}
.zr-search:focus-within{border-color:#1d5ba2;box-shadow:0 0 0 1px #1d5ba2}
.zr-search svg{width:19px;flex:none;color:#416787}
.zr-search input::placeholder{color:#60758a}
.zr-count{font-size:14px;color:#4b6379;padding:21px 0 14px;min-height:62px}
.zr-count b{font-size:17px;color:#1d5ba2;font-weight:700}
.zr-count i{display:inline-block;vertical-align:middle;margin:0 9px;height:13px;border-left:1px solid #cdd8e4}
.zr-count select{background:transparent;min-height:32px;border:0;padding:0 3px}
.zr-count .zr-reset,.zr-empty button{color:#1d5ba2;font-weight:600;text-decoration:underline;text-underline-offset:3px}
.zr-timeline{border-top:2px solid #1d5ba2;border-bottom:1px solid #abbfd3}
.zr-year{display:grid;grid-template-columns:132px minmax(0,1fr);align-items:start;gap:14px}
.zr-year+.zr-year{border-top:1px solid #b7cce1}
.zr-year h3{font-size:29px;line-height:1.2;margin:27px 0 0 5px;font-weight:650;letter-spacing:-.045em;color:#174f8b}
.zr-year ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:40px;align-items:stretch;margin:0;padding:0;list-style:none}
.zr-year li:only-child{grid-column:1/-1}
.zr-year li:nth-child(n+3){border-top:1px solid #e4ebf2}
.zr-entry{position:relative;display:flex;flex-direction:column;gap:6px;height:100%;padding:23px 35px 23px 0;line-height:1.5}
.zr-entry .zr-theme{font-size:14px;font-weight:600;color:#1d69a5}
.zr-entry .zr-title{font-size:18px;color:#162f48;font-weight:600;letter-spacing:-.025em;text-wrap:pretty}
.zr-entry .zr-source{font-size:14px;line-height:1.56;color:#576e85;overflow-wrap:anywhere}
.zr-entry svg{position:absolute;right:5px;top:28px;color:#426986;transition:transform .18s}
.zr-entry:is(:focus-visible,:hover) .zr-title{color:#1d5ba2;text-decoration:underline;text-underline-offset:4px}
.zr-entry:is(:focus-visible,:hover) svg{transform:translate(2px,-2px);color:#1d5ba2}
.zr-end{padding-top:24px;flex-wrap:wrap;font-size:15px;color:#1d5ba2;font-weight:600}
.zr-end button{color:#495e73;font-weight:500}
.zr-empty{padding:50px 10px;font-size:16px;text-align:center}
.zr-empty p{margin-bottom:20px}
@media(max-width:1100px){.zr-toolbar{gap:18px}.zr-year{grid-template-columns:94px minmax(0,1fr)}.zr-year ul{column-gap:24px}.zr-entry .zr-title{font-size:17px}.zr-filters{width:100%}.zr-search{flex:1;max-width:360px}.zr-years button{font-size:15px}}
@media(max-width:760px){.zr-library{padding:15px 0 38px;scroll-margin-top:72px}.zr-intro{margin-bottom:25px}.zr-intro p{font-size:16px}.zr-year{display:block}.zr-year h3{margin:0;padding:17px 0 0;font-size:23px}.zr-year ul{display:block}.zr-year li+li{border-top:1px solid #e4ebf2}.zr-entry{padding:16px 28px 19px 0;gap:5px}.zr-entry svg{top:20px;right:1px}.zr-entry .zr-title{font-size:16px}.zr-entry .zr-theme,.zr-entry .zr-source{font-size:13px}.zr-years{gap:5px;width:100%}.zr-years button{padding:9px 10px;font-size:14px;flex:1 0 auto}.zr-filters{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px}.zr-search{width:100%;max-width:none;min-width:0;gap:5px;padding:0 7px}.zr-filters select,.zr-search input{font-size:14px}.zr-filters select{max-width:38vw;padding-inline:6px}.zr-count{font-size:13px;gap:4px;padding:11px 0}.zr-count>div{margin-left:auto}.zr-end{font-size:14px;gap:14px}}
@media(max-width:520px){.zr-years{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}.zr-years button{padding:8px 3px}.zr-years button:first-child{grid-column:span 2}.zr-entry .zr-title{letter-spacing:-.035em}.zr-count i{margin:0 4px}}
`,lab:`



.lab_dx_page {
    
    --primary: #1EA3DD;
    --primary-deep: #1E5799;
    --primary-soft: #E8F5FC;

    --bg: #ffffff;
    --bg-soft: #f7fafc;
    --bg-soft-2: #eef5fa;
    --bg-dark: #0b2545;
    --bg-deep: #061a35;
    --ink: #0b2545;
    --ink-2: #1f3a63;
    --ink-muted: #5a7090;
    --line: #e3ecf3;
    --line-2: #d4e0eb;

    --grad: linear-gradient(135deg, #1EA3DD 0%, #1E5799 100%);
    --grad-soft: linear-gradient(135deg, #1EA3DD 0%, #3a7bc8 100%);
    --grad-dark: linear-gradient(135deg, #0b2545 0%, #1E5799 100%);

    --radius: 16px;
    --radius-sm: 10px;
    --shadow-1: 0 1px 2px rgba(30,87,153,.04), 0 8px 24px rgba(30,87,153,.06);
    --shadow-2: 0 20px 60px rgba(30,87,153,.10);

    font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
    color: var(--ink);
    background: var(--bg);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;

    
    width: 100%;
}

.lab_dx_page * { box-sizing: border-box; }
.lab_dx_page img { max-width: 100%; display: block; }
.lab_dx_page a { color: inherit; text-decoration: none; }
.lab_dx_page button { font-family: inherit; cursor: pointer; }

.lab_dx_page .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }


.lab_dx_page .lab_dx_ph {
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: center;
    background: var(--grad-dark);
    color: rgba(255,255,255,.7);
    font-size: 14px; font-weight: 700; letter-spacing: .04em;
}


.lab_dx_page .hero {
    position: relative;
    color: var(--ink);
    overflow: hidden;
    padding: 80px 0 90px;
    border-bottom: 1px solid var(--line);
    
    background: linear-gradient(165deg, #ffffff 0%, #f1f8fd 55%, #e6f3fb 100%);
}
.lab_dx_page .hero::before {
    content: ""; position: absolute; inset: 0;
    background:
        radial-gradient(900px 500px at 85% 15%, rgba(30,163,221,.12), transparent 60%),
        radial-gradient(700px 500px at 5% 90%, rgba(30,87,153,.10), transparent 55%);
    pointer-events: none;
}
.lab_dx_page .hero-grid {
    position: absolute; inset: 0; opacity: .5;
    background-image:
        linear-gradient(rgba(30,87,153,.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(30,87,153,.06) 1px, transparent 1px);
    background-size: 48px 48px;
    -webkit-mask-image: radial-gradient(ellipse 85% 85% at 50% 40%, #000 45%, transparent 95%);
    mask-image: radial-gradient(ellipse 85% 85% at 50% 40%, #000 45%, transparent 95%);
}
.lab_dx_page .hero-inner { position: relative; z-index: 1; }
.lab_dx_page .eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 8px 14px; border-radius: 999px;
    background: var(--primary-soft); border: 1px solid rgba(30,163,221,.35);
    color: var(--primary-deep); font-size: 13px; font-weight: 700; letter-spacing: .04em;
}
.lab_dx_page .eyebrow .pulse {
    width: 8px; height: 8px; border-radius: 50%; background: var(--primary);
    box-shadow: 0 0 0 0 rgba(30,163,221,.7); animation: lab_dx_pulse 2s infinite;
}
@keyframes lab_dx_pulse {
    0% { box-shadow: 0 0 0 0 rgba(30,163,221,.5); }
    70% { box-shadow: 0 0 0 12px rgba(30,163,221,0); }
    100% { box-shadow: 0 0 0 0 rgba(30,163,221,0); }
}
.lab_dx_page .hero .bio-heading {
    font-size: clamp(34px, 5.5vw, 60px);
    line-height: 1.18; letter-spacing: -0.035em;
    margin: 22px 0 18px; font-weight: 800;
    color: var(--ink);
}
.lab_dx_page .hero .bio-heading .grad {
    background: var(--grad);
    -webkit-background-clip: text; background-clip: text; color: transparent;
}
.lab_dx_page .hero p.lead {
    font-size: clamp(16px, 1.55vw, 18px);
    color: var(--ink-muted); max-width: 760px; margin: 0 0 32px;
}

@media (min-width: 961px) {
    .lab_dx_page .hero p.lead { max-width: 1060px; white-space: pre-line; }
}
.lab_dx_page .hero-slogan {
    display: block; font-size: 14px; color: var(--primary-deep);
    margin-top: 10px; font-weight: 600; letter-spacing: .02em; font-style: italic;
    opacity: .8;
}
.lab_dx_page .hero-cta { display: flex; gap: 12px; flex-wrap: wrap; }
.lab_dx_page .btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 14px 22px; border-radius: 999px; font-size: 15px; font-weight: 600;
    border: 1px solid transparent; transition: transform .15s ease, box-shadow .2s ease;
}
.lab_dx_page .btn-primary {
    background: var(--grad); color: #fff;
    box-shadow: 0 12px 30px rgba(30,87,153,.25);
    
    background-origin: border-box;
}
.lab_dx_page .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 16px 36px rgba(30,87,153,.32); }
.lab_dx_page .btn-ghost { background: rgba(255,255,255,.08); color: #fff; border-color: rgba(255,255,255,.20); }
.lab_dx_page .btn-ghost:hover { background: rgba(255,255,255,.14); }
.lab_dx_page .btn-outline { background: #fff; color: var(--ink); border: 1px solid var(--line-2); }
.lab_dx_page .btn-outline:hover { background: var(--bg-soft); border-color: var(--primary); color: var(--primary-deep); }

.lab_dx_page .hero-meta {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 24px; margin-top: 60px;
    padding-top: 32px; border-top: 1px solid var(--line);
}
.lab_dx_page .hero-meta .item .num {
    font-size: 32px; font-weight: 800; letter-spacing: -0.02em;
    background: var(--grad);
    -webkit-background-clip: text; background-clip: text; color: transparent;
}
.lab_dx_page .hero-meta .item .lab { font-size: 13px; color: var(--ink-muted); margin-top: 4px; }
@media (max-width: 720px) {
    .lab_dx_page .hero { padding: 64px 0 64px; }
    .lab_dx_page .hero-meta { grid-template-columns: repeat(2, 1fr); margin-top: 48px; }
}


.lab_dx_page section { padding: 90px 0; }
.lab_dx_page .section-head { max-width: 760px; margin: 0 auto 64px; text-align: center; }
.lab_dx_page .tag {
    display: inline-block; font-size: 12px; font-weight: 800;
    color: var(--primary-deep); letter-spacing: .08em; text-transform: uppercase;
    margin-bottom: 14px;
    padding: 5px 12px; background: var(--primary-soft); border-radius: 999px;
}
.lab_dx_page .section-head h2 {
    font-size: clamp(28px, 3.6vw, 44px);
    line-height: 1.2; letter-spacing: -0.03em; margin: 0 0 16px; font-weight: 800;
    white-space: pre-line;
}
.lab_dx_page .section-head p { color: var(--ink-muted); font-size: 17px; margin: 0; white-space: pre-line; }


.lab_dx_page .intro { background: var(--bg-soft); }
.lab_dx_page .intro-grid { display: grid; grid-template-columns: 1.05fr 1fr; gap: 56px; align-items: stretch; }
.lab_dx_page .intro-copy { align-self: center; }
.lab_dx_page .intro h2 {
    font-size: clamp(28px, 3.6vw, 42px); line-height: 1.2;
    letter-spacing: -0.03em; margin: 0 0 18px; font-weight: 800;
}
.lab_dx_page .intro h2 em {
    font-style: normal; background: var(--grad);
    -webkit-background-clip: text; background-clip: text; color: transparent;
    white-space: pre-line;
}
.lab_dx_page .intro .lead { color: var(--ink-muted); font-size: 17px; margin-bottom: 28px; }

@media (min-width: 961px) {
    .lab_dx_page .intro .lead { white-space: pre-line; }
}
.lab_dx_page .feature-list { display: grid; gap: 16px; padding: 0; margin: 0; grid-auto-rows: 1fr; align-content: stretch; }
.lab_dx_page .feature-list li {
    list-style: none; display: flex; gap: 14px; align-items: center;
    padding: 20px 22px; background: #fff; border: 1px solid var(--line);
    border-radius: var(--radius-sm);
}
.lab_dx_page .check {
    flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%;
    background: var(--grad); color: #fff;
    display: inline-flex; align-items: center; justify-content: center;
    font-size: 12px; margin-top: 2px;
}
.lab_dx_page .feature-list b { display: block; margin-bottom: 2px; }
.lab_dx_page .feature-list span { font-size: 14px; color: var(--ink-muted); }

@media (max-width: 900px) {
    .lab_dx_page .intro-grid { grid-template-columns: 1fr; gap: 32px; }
    .lab_dx_page .feature-list { grid-auto-rows: auto; }
}


.lab_dx_page .workflow { background: #fff; }
.lab_dx_page .workflow-bar {
    position: relative; margin: 40px auto 60px;
    height: 4px; background: var(--line); border-radius: 999px;
    max-width: 980px;
}
.lab_dx_page .workflow-bar::before {
    content: ""; position: absolute; inset: 0;
    background: var(--grad); border-radius: 999px;
}
.lab_dx_page .steps { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; counter-reset: step; }
.lab_dx_page .step {
    position: relative; padding: 28px 20px 22px;
    border: 1px solid var(--line); border-radius: var(--radius);
    background: #fff; transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
}
.lab_dx_page .step:hover { transform: translateY(-4px); box-shadow: var(--shadow-2); border-color: transparent; }
.lab_dx_page .step .num {
    counter-increment: step;
    position: absolute; top: -16px; left: 20px;
    width: 36px; height: 36px; border-radius: 10px;
    background: var(--grad); color: #fff;
    font-weight: 800; font-size: 14px;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 8px 20px rgba(30,87,153,.25);
}
.lab_dx_page .step .num::before { content: "0" counter(step); }
.lab_dx_page .step .icon { width: 40px; height: 40px; margin: 6px 0 14px; color: var(--primary); }
.lab_dx_page .step h4 { font-size: 16px; margin: 0 0 6px; font-weight: 700; letter-spacing: -0.02em; }
.lab_dx_page .step p { font-size: 13.5px; color: var(--ink-muted); margin: 0; line-height: 1.55; }

@media (min-width: 1001px) {
    .lab_dx_page .step p { white-space: pre-line; }
    .lab_dx_page .step h4 { white-space: pre-line; }
}
@media (max-width: 1000px) {
    .lab_dx_page .steps { grid-template-columns: repeat(3, 1fr); }
    .lab_dx_page .workflow-bar { display: none; }
}
@media (max-width: 560px) { .lab_dx_page .steps { grid-template-columns: repeat(2, 1fr); } }


.lab_dx_page .modules { background: var(--bg-soft); }
.lab_dx_page .module-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
.lab_dx_page .module-card {
    background: #0b2545; color: #fff;
    border-radius: 22px; overflow: hidden;
    box-shadow: var(--shadow-2);
    position: relative; display: flex; flex-direction: column;
    transition: transform .25s ease;
    isolation: isolate; transform: translateZ(0);
}
.lab_dx_page .module-card:hover { transform: translateZ(0) translateY(-6px); }
.lab_dx_page .module-media { aspect-ratio: 16 / 10; background: #000; position: relative; overflow: hidden; border-radius: 22px 22px 0 0; }
.lab_dx_page .module-media img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
.lab_dx_page .module-body { padding: 32px 28px; }
.lab_dx_page .module-eyebrow {
    display: inline-block; font-size: 11px; font-weight: 800; letter-spacing: .12em;
    color: #8ed5f5; margin-bottom: 10px;
}
.lab_dx_page .module-body h3 { font-size: 26px; margin: 0 0 12px; font-weight: 800; letter-spacing: -0.02em; }
.lab_dx_page .module-body p { color: #c8d2e6; font-size: 14.5px; margin: 0 0 18px; line-height: 1.7; }

@media (min-width: 901px) {
    .lab_dx_page .module-body p { white-space: pre-line; }
}
.lab_dx_page .module-specs { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.lab_dx_page .spec-chip {
    padding: 6px 12px; border-radius: 999px;
    background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12);
    color: #c8d2e6; font-size: 12px; font-weight: 600; text-align: center;
}
@media (max-width: 900px) { .lab_dx_page .module-grid { grid-template-columns: 1fr; } }


.lab_dx_page .arch { background: var(--bg-dark); color: #fff; position: relative; overflow: hidden; }
.lab_dx_page .arch::before {
    content: ""; position: absolute; inset: 0;
    background:
        radial-gradient(800px 500px at 90% 0%, rgba(30,163,221,.18), transparent 60%),
        radial-gradient(800px 500px at 0% 100%, rgba(30,163,221,.10), transparent 60%);
}
.lab_dx_page .arch-head { position: relative; }
.lab_dx_page .arch .section-head h2 { color: #fff; }
.lab_dx_page .arch .section-head p { color: #b8c8df; }
.lab_dx_page .arch .tag { color: var(--primary); background: rgba(30,163,221,.15); }
.lab_dx_page .layers { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 32px; }
.lab_dx_page .layer {
    padding: 32px 28px; border-radius: 18px;
    background: rgba(255,255,255,.04);
    border: 1px solid rgba(255,255,255,.1);
    backdrop-filter: blur(8px);
    transition: transform .25s ease, border-color .2s ease, background .2s ease;
}
.lab_dx_page .layer:hover { transform: translateY(-6px); border-color: rgba(30,163,221,.5); background: rgba(255,255,255,.06); }
.lab_dx_page .layer .badge {
    display: inline-block; padding: 6px 12px; border-radius: 999px;
    font-size: 12px; font-weight: 800; letter-spacing: .08em;
    background: rgba(30,163,221,.15); color: var(--primary);
    margin-bottom: 18px;
}
.lab_dx_page .layer h3 { font-size: 22px; margin: 0 0 12px; font-weight: 700; letter-spacing: -0.02em; }
.lab_dx_page .layer p { color: #c8d2e6; font-size: 14.5px; margin: 0 0 16px; }

@media (min-width: 901px) {
    .lab_dx_page .layer p { white-space: pre-line; line-height: 1.6; min-height: calc(14.5px * 1.6 * 5); }
}
.lab_dx_page .layer ul { padding: 0; margin: 0; list-style: none; }
.lab_dx_page .layer ul li { padding: 8px 0; border-top: 1px solid rgba(255,255,255,.08); font-size: 13.5px; color: #9eaac7; }
.lab_dx_page .layer ul li::before { content: "\u25B8 "; color: var(--primary); }
@media (max-width: 900px) { .lab_dx_page .layers { grid-template-columns: 1fr; } }


.lab_dx_page .advantage { background: #fff; }
.lab_dx_page .advantage-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.lab_dx_page .ad-card {
    padding: 32px 24px; border-radius: var(--radius);
    border: 1px solid var(--line);
    position: relative; overflow: hidden;
    transition: transform .25s ease, box-shadow .25s ease;
}
.lab_dx_page .ad-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-2); }
.lab_dx_page .ad-card::before {
    content: ""; position: absolute; left: 0; top: 0; bottom: 0;
    width: 4px; background: var(--grad);
}
.lab_dx_page .ad-num {
    font-size: 44px; font-weight: 800; letter-spacing: -0.03em;
    background: var(--grad);
    -webkit-background-clip: text; background-clip: text; color: transparent;
    line-height: 1.1; margin-bottom: 16px;
}
.lab_dx_page .ad-card h4 { font-size: 16px; margin: 4px 0 8px; font-weight: 700; }
.lab_dx_page .ad-card p { font-size: 13.5px; color: var(--ink-muted); margin: 0; line-height: 1.55; white-space: pre-line; }
@media (max-width: 900px) { .lab_dx_page .advantage-grid { grid-template-columns: repeat(2, 1fr); } }


.lab_dx_page .diff { background: var(--bg-soft); }
.lab_dx_page .diff-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
.lab_dx_page .diff-card {
    background: #fff; border-radius: var(--radius);
    padding: 36px 32px; border: 1px solid var(--line);
    display: flex; gap: 20px; align-items: flex-start;
}
.lab_dx_page .diff-icon {
    flex-shrink: 0; width: 52px; height: 52px;
    border-radius: 14px; background: var(--grad);
    display: flex; align-items: center; justify-content: center;
    color: #fff;
    box-shadow: 0 10px 24px rgba(30,87,153,.20);
}
.lab_dx_page .diff-card h3 { font-size: 19px; margin: 0 0 10px; font-weight: 700; letter-spacing: -0.02em; }
.lab_dx_page .diff-card p { font-size: 14.5px; color: var(--ink-muted); margin: 0 0 10px; line-height: 1.7; white-space: pre-line; }
.lab_dx_page .diff-card .label {
    display: inline-block; font-size: 12px; font-weight: 700;
    color: var(--primary); margin-bottom: 6px; letter-spacing: .04em;
}
@media (max-width: 800px) {
    .lab_dx_page .diff-grid { grid-template-columns: 1fr; }
    .lab_dx_page .diff-card { padding: 28px 22px; }
}


.lab_dx_page .orch { background: var(--bg-deep); color: #fff; position: relative; overflow: hidden; }
.lab_dx_page .orch::before {
    content: ""; position: absolute; inset: 0;
    background: radial-gradient(900px 500px at 50% 50%, rgba(30,163,221,.22), transparent 60%);
}
.lab_dx_page .orch-inner { position: relative; text-align: center; max-width: 880px; margin: 0 auto; }
.lab_dx_page .orch .tag { color: var(--primary); background: rgba(30,163,221,.15); }
.lab_dx_page .orch h2 {
    font-size: clamp(28px, 3.6vw, 42px);
    line-height: 1.2; letter-spacing: -0.03em; margin: 14px 0 18px; font-weight: 800;
}
.lab_dx_page .orch p { color: #c8d2e6; font-size: 17px; margin: 0 0 40px; white-space: pre-line; }
.lab_dx_page .orch-diagram { position: relative; max-width: 720px; margin: 0 auto; }
.lab_dx_page .orch-diagram svg { width: 100%; height: auto; }


.lab_dx_page .cta { background: #fff; padding: 110px 0; }
.lab_dx_page .cta-box {
    border-radius: 28px;
    padding: 64px 56px;
    background: var(--grad-dark);
    position: relative; overflow: hidden;
    color: #fff;
}
.lab_dx_page .cta-box::before {
    content: ""; position: absolute; inset: 0;
    background:
        radial-gradient(500px 300px at 90% 10%, rgba(30,163,221,.30), transparent 60%),
        radial-gradient(500px 300px at 10% 90%, rgba(255,255,255,.06), transparent 55%);
}
.lab_dx_page .cta-inner {
    position: relative;
    display: grid; grid-template-columns: 1.4fr 1fr; gap: 40px; align-items: center;
}
.lab_dx_page .cta h2 {
    font-size: clamp(28px, 3.4vw, 40px); line-height: 1.2;
    letter-spacing: -0.03em; margin: 0 0 14px; font-weight: 800;
}
.lab_dx_page .cta p { color: #c8d2e6; font-size: 16px; margin: 0; white-space: pre-line; }
.lab_dx_page .cta-actions { display: flex; flex-direction: column; gap: 12px; }
.lab_dx_page .cta-actions .btn { justify-content: center; }

.lab_dx_page .cta-actions .btn-primary { background: var(--grad-soft); }
@media (max-width: 800px) {
    .lab_dx_page .cta-box { padding: 44px 28px; }
    .lab_dx_page .cta-inner { grid-template-columns: 1fr; }
}


.lab_dx_page .reveal { opacity: 0; transform: translateY(20px); transition: all .7s ease; }
.lab_dx_page .reveal.in { opacity: 1; transform: translateY(0); }


@media print {
    .lab_dx_page .reveal { opacity: 1 !important; transform: none !important; }
    .lab_dx_page * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
}

.lab_dx_page{word-break:keep-all;overflow-wrap:anywhere}.lab_dx_page:lang(en){word-break:normal}
.lab_dx_page section[id]{scroll-margin-top:88px}.lab_dx_page .hero p.lead{max-width:850px;line-height:1.8;text-wrap:pretty}
.lab_dx_page .hero .bio-heading{font-size:clamp(28px,4.4vw,56px);line-height:1.32;text-wrap:balance}
.lab_dx_page .hero-meta{margin-top:42px}.lab_dx_page section{padding-block:76px}
.lab_dx_page .intro-grid{gap:50px}.lab_dx_page .intro .lead{line-height:1.8;text-wrap:pretty;margin-bottom:18px}
.lab_dx_page .section-head{margin-bottom:44px}.lab_dx_page .feature-list>li{display:flex;align-items:flex-start}
.lab_dx_page .bio-proof{margin-top:48px;padding:28px 32px;background:#e9f3fc;border-left:4px solid #1d70ad}
.lab_dx_page .bio-proof h3{font-size:clamp(20px,2.3vw,25px);font-weight:700;color:#133f6b;letter-spacing:-.025em}
.lab_dx_page .bio-proof p{font-size:17px;line-height:1.75;color:#354f68;margin:10px 0 14px;text-wrap:pretty}
.lab_dx_page a.bio-ref{display:inline-block;color:#145995;font-weight:600;font-size:16px}
.lab_dx_page .bio-reference{text-align:center;margin-top:32px}.lab_dx_page a.bio-ref:hover{text-decoration:underline;text-underline-offset:5px}
.lab_dx_page .cta-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.lab_dx_page :focus-visible{outline:3px solid #329bd0;outline-offset:4px}
.lab_dx_page .step p,.lab_dx_page .module-body p,.lab_dx_page .layer p{white-space:normal;text-wrap:pretty}
@media(max-width:960px){.lab_dx_page section{padding-block:52px}.lab_dx_page .intro-grid{gap:24px}.lab_dx_page .hero{padding-block:48px}.lab_dx_page .bio-proof{padding:20px;margin-top:26px}.lab_dx_page .bio-proof p{font-size:16px}.lab_dx_page .hero-cta{gap:9px}.lab_dx_page .hero-cta .btn{padding:12px 15px;font-size:14px}.lab_dx_page section[id]{scroll-margin-top:65px}.lab_dx_page .section-head{margin-bottom:32px}}
@media(max-width:540px){.lab_dx_page .hero-cta{display:grid;grid-template-columns:1fr 1fr}.lab_dx_page .hero-cta .btn{justify-content:center;text-align:center;min-height:46px;padding:9px 4px;font-size:13px}.lab_dx_page .hero .bio-heading{font-size:clamp(23px,6.55vw,30px)}.lab_dx_page .container{padding-inline:18px}.lab_dx_page .intro h2{font-size:25px;line-height:1.35}.lab_dx_page .feature-list span{word-break:keep-all;overflow-wrap:anywhere}.lab_dx_page .hero-meta .item .num{font-size:27px}.lab_dx_page .hero-meta{gap:15px}.lab_dx_page .hero-meta .item{min-width:0}}
.zf-biofoundry .page_top_banner_title{word-break:keep-all;white-space:normal;text-wrap:balance;line-height:1.3}@media(max-width:640px){.zf-biofoundry .page_top_banner_title{font-size:clamp(21px,6.3vw,30px);line-height:1.4;text-align:center}.zf-biofoundry .page_top_banner_sub_title{text-align:center;word-break:keep-all;line-height:1.45;text-wrap:balance}}
.lab_dx_page #zereus-ai{padding:74px 0 82px;scroll-margin-top:82px;text-align:center;background:#fff;word-break:keep-all;overflow-wrap:break-word}
#zereus-ai #zr-heading{margin:0;color:#12365c;letter-spacing:-.035em;font-size:clamp(25px,3.2vw,40px);font-weight:780;line-height:1.3;text-wrap:balance}
#zereus-ai .zr-intro{font-size:clamp(16px,1.6vw,20px);color:#38556e;line-height:1.75;margin:16px auto 0;max-width:760px;text-wrap:balance}
#zereus-ai .zr-figure{display:grid;grid-template-columns:minmax(0,1fr) 10% 18% 10% minmax(0,1fr);align-items:center;max-width:1060px;margin:44px auto 0}
#zereus-ai :is(.zr-input,.zr-output){display:grid;grid-template-rows:1fr 1fr;gap:18px;align-self:stretch}
#zereus-ai .zr-node{display:flex;align-items:center;gap:15px;text-align:left;padding:16px 19px;border:1px solid #c9e7e4;border-radius:14px;background:#f3fbf9;color:#007771}
#zereus-ai .zr-node svg{flex:none}
#zereus-ai .zr-output .zr-node{background:#f3f8fe;border-color:#cfe1f3;color:#185ca0}
#zereus-ai .zr-node strong{display:block;line-height:1.35;font-size:clamp(17px,1.68vw,21px);font-weight:720;letter-spacing:-.03em}
#zereus-ai .zr-node span{display:block;font-size:clamp(14px,1.26vw,16px);line-height:1.53;margin-top:4px;color:#415c73;letter-spacing:-.018em;text-wrap:pretty}
#zereus-ai .zr-core{display:flex;align-items:center;justify-content:center;flex-direction:column;width:90%;margin:0 auto;aspect-ratio:1;border-radius:50%;background:linear-gradient(145deg,#09959b,#145c9f 67%,#173e79);box-shadow:0 0 0 5px #edf7fc,0 0 0 6px #c5e1f1;color:white}
#zereus-ai .zr-core strong{font-size:clamp(20px,2.35vw,29px);letter-spacing:.03em;line-height:1.35;font-weight:750}
#zereus-ai .zr-core span{font-size:clamp(14px,1.28vw,17px);font-weight:550;line-height:1.45;color:#e0fcff;margin-top:3px}
#zereus-ai .zr-link{display:block;width:97%;height:100%;min-height:0}
.lab_dx_page .ze-system a.zr-more{display:inline-flex;align-self:flex-start;font-weight:700;color:#105c99;font-size:16px;padding:5px 0;line-height:1.45}
.lab_dx_page .ze-system a.zr-more:hover,.lab_dx_page .ze-system a.zr-more:focus-visible{text-decoration:underline;text-underline-offset:4px}
@media(max-width:960px){
#zereus-ai .zr-node{gap:10px;padding:12px 11px}
#zereus-ai .zr-node svg{width:26px;height:26px}
#zereus-ai .zr-figure{grid-template-columns:minmax(0,1fr) 8% 19% 8% minmax(0,1fr)}
.lab_dx_page #zereus-ai{padding:54px 0 60px;scroll-margin-top:64px}
}
@media(max-width:760px){
#zereus-ai .zr-figure{display:flex;flex-direction:column;max-width:500px;margin:28px auto 0}
#zereus-ai :is(.zr-input,.zr-output){grid-template-rows:auto;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
#zereus-ai .zr-node{flex-direction:column;justify-content:flex-start;padding:13px 6px;gap:7px;text-align:center}
#zereus-ai .zr-node strong{font-size:16px;text-wrap:balance}
#zereus-ai .zr-node span{font-size:14px;text-wrap:balance;line-height:1.42}
#zereus-ai .zr-core{aspect-ratio:auto;width:auto;padding:11px 23px;border-radius:40px;flex-direction:row;gap:10px;box-shadow:0 0 0 3px #e0f1f8}
#zereus-ai .zr-core span{margin:0}
#zereus-ai .zr-link{display:none}
#zereus-ai .zr-figure:before,#zereus-ai .zr-figure:after{content:"";height:35px;margin:3px 0;width:100%;background:center / 100% 100% no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 36' preserveAspectRatio='none'%3E%3Cpath d='M74 0C74 22 150 7 150 33M226 0C226 22 150 7 150 33M144 26L150 33L156 26' fill='none' stroke='%23349c9c' stroke-width='1.8'/%3E%3C/svg%3E")}
#zereus-ai .zr-input{order:-1}
#zereus-ai .zr-core{order:1}
#zereus-ai .zr-figure:after{order:2;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 36' preserveAspectRatio='none'%3E%3Cpath d='M150 0C150 23 74 6 74 33M150 0C150 23 226 6 226 33M68 26L74 33L80 26M220 26L226 33L232 26' fill='none' stroke='%233787c2' stroke-width='1.8'/%3E%3C/svg%3E")}
#zereus-ai .zr-output{order:3}
.lab_dx_page #zereus-ai .container{padding:0 5%}
.lab_dx_page #zereus-ai{padding:42px 0 48px}
}
#lab_dx_contact{scroll-margin-top:78px}`,company:`


.company_introduce_container {
    width: 1170px;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    gap: 40px;
    padding: 90px 0px;
}



.company_introduce_sub_title {
    font-size: 30px;
    text-align: center;
    white-space: pre-line;
}


.sub_title_span {
    font-weight: 700;
    color: #1D5BA2;
}


.company_center_bar {
    width: 2px;
    height: 30px;
    background-color: #1D5BA2;
}


.introduce_additional_wrapper {
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    gap: 24px;
}


.introduce_additional {
    font-size: 18px;
    font-weight: 400;
    white-space: pre-line;
    text-align: center;
}


.different_develop_intro_container {
    width: 100%;
    height: 900px;
    position: relative;
}


.different_develop_background_image {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    background-image: url('https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_img-bg1.jpg');
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    background-attachment: fixed;
    opacity: 0.2;
}





.different_develop_gradient_back {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    background: linear-gradient(to bottom, #C9C9C9, #00000080);
}







.different_develop_content_container {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 3;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 80px;
}


.different_develop_title_container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
}


.different_develop_title {
    font-size: 24px;
    font-weight: 700;
    color: #1D5BA2;
}


.different_develop_sub_title {
    font-size: 20px;
    font-weight: 700;
    color: white; 
    text-align: center;
    white-space: pre-line;
}


.different_develop_introduce {
    font-size: 18px;
    font-weight: 700;
    color: white; 
    text-align: center;
    white-space: pre-line;
}


.shape_wrapper {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: start;
}


.hexagon_card_border_box {
    width: 400px;
    height: 400px;
    position: relative;
}


.hexagon_card {
    width: 350px;
    height: 350px;
    position: absolute;
    top: 25px;
    left: 25px;
}


.hexagon_card_content_container {
    width: 350px;
    height: 350px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 12px;
    padding: 40px;
    position: absolute;
    top: 25px;
    left: 25px;
    z-index: 4;
}


.card_content_top_lane {
    width: 220px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 2px;
}


.card_content_icon {
    min-width: 60px;
    height: 60px;
    object-fit: contain;
}


.card_content_title {
    width: 100%;
    flex-wrap: wrap;
    text-align: start;
    white-space: pre-line;
    font-size: 18px;
    font-weight: 700;
}


.card_content_title_en {
    width: 100%;
    flex-wrap: wrap;
    text-align: start;
    white-space: pre-line;
    font-size: 15px;
    font-weight: 700;
}


.card_content_text {
    width: 77%;
    flex-wrap: wrap;
    text-align: start;
    white-space: pre-line;
    font-size: 15px;
    font-weight: 500;
}


.card_content_text_en {
    width: 80%;
    flex-wrap: wrap;
    text-align: start;
    white-space: pre-line;
    font-size: 13px;
    font-weight: 500;
}


.mission_container {
    width: 100%;
    height: 840px;
    display: flex;
    justify-content: start;
    align-items: start;
    background-color: #EBEEF9;
    overflow: hidden;
}


.mission_in_wrapper {
    width: 2000px;
    height: 100%;
    position: relative;
}


.mission_content_container {
    width: 1170px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: start;
    position: absolute;
    top: 140px;
    left: calc(50% - 585px);
    z-index: 3;
}


.mission_content_title {
    font-size: 16px;
    color: #1D5BA2;
}


.mission_content_sub_title {
    font-size: 30px;
    font-weight: 700;
    white-space: pre-line;
    text-align: start;
    margin: 20px 0px 40px 0px;
}


.mission_content_text {
    width: 50%;
    font-size: 18px;
    font-weight: 400;
    white-space: pre-line;
    text-align: start;
}


.mission_first_image {
    width: 400px;
    height: 400px;
    object-fit: cover;
    border-radius: 100%;
    box-shadow: 4px 4px 16px 0px #0000003f;
    position: absolute;
    bottom: 0;
    left: 600px;
    z-index: 2;
}


.mission_second_image {
    width: 700px;
    height: 700px;
    object-fit: cover;
    border-radius: 100%;
    box-shadow: 4px 4px 16px 0px #0000003f;
    position: absolute;
    bottom: 0;
    left: 940px;
    z-index: 1;
}


.mobile_card_box {
    width: 260px;
    height: 260px;
    border-radius: 100%;
    position: relative;
}



@media screen and (max-width: 1170px) {
    .company_introduce_container {
        width: 94%;
        padding: 40px 0px;
        gap: 20px;
    }

    .company_introduce_sub_title {
        font-size: 16px;
    }

    .company_center_bar {
        height: 16px;
    }

    .introduce_additional_wrapper {
        gap: 12px;
    }

    .introduce_additional {
        font-size: 12px;
    }

    .different_develop_content_container {
        padding: 40px 3%;
        gap: 30px;
    }

    .different_develop_title_container {
        gap: 10px;
    }

    .different_develop_intro_container {
        height: 1100px;
    } 

    .different_develop_title {
        font-size: 18px;
        text-align: center;
    }

    .different_develop_sub_title, .different_develop_introduce {
        font-size: 12px;
    }

    .shape_wrapper {
        flex-direction: column;
        align-items: center;
        gap: 16px;
    }

    .hexagon_card_content_container {
        width: 100%;
        height: 100%;
        gap: 12px;
        position: static;
    }

    .card_content_top_lane {
        width: 94%;
    }

    .card_content_icon {
        min-width: 50px;
        height: 50px;
    }

    .card_content_title {
        font-size: 14px;
    }

    .card_content_text {
        font-size: 12px;
    }

    .mission_container {
        height: 400px;
    }

    .mission_in_wrapper {
        width: 94%;
    }

    .mission_content_container {
        width: 100%;
        top: 40px;
        left: 3%;
    }

    .mission_content_sub_title {
        font-size: 14px;
        white-space: initial;
        margin: 10px 0px 20px 0px;
    }

    .mission_content_text {
        width: 100%;
        font-size: 10px;
    }

    .mission_first_image {
        width: 160px;
        height: 160px;
        left: 25%;
    }

    .mission_second_image {
        width: 240px;
        height: 240px;
        left: 40%;
    }
}


.zf-company .page_layout { word-break: keep-all; overflow-wrap: anywhere; }
.zf-company #foundry, .zf-company #mission { scroll-margin-top: 66px; height: auto; }
.zf-company .company_introduce_sub_title { max-width: 870px; text-wrap: balance; }
.zf-company .introduce_additional_wrapper, .zf-company .different_develop_title_container { max-width: 790px; line-height: 1.7; text-wrap: pretty; text-align: center; }
.zf-company .zf-company-link { font-size: 17px; color: #1D5BA2; font-weight: 600; }
.zf-company .zf-company-link:hover { text-decoration: underline; text-underline-offset: 5px; }
.zf-company .different_develop_content_container { position: relative; height: auto; gap: 24px; padding: 74px 0; }
.zf-company .different_develop_gradient_back { background: linear-gradient(to bottom, #edf3fa, #ccd9e6); }
.zf-company .different_develop_background_image { opacity: .12; }
.zf-company .different_develop_sub_title, .zf-company .different_develop_introduce { color: #15324c; font-weight: 500; }
.zf-company .shape_wrapper { max-width: 1200px; }
.zf-company .hexagon_card_border_box { flex: 0 0 33.3333%; min-width: 0; }
.zf-company .hexagon_card_border_box > svg:first-child { width: 100%; }
.zf-company .hexagon_card, .zf-company .hexagon_card_content_container { left: 50%; transform: translateX(-50%); }
.zf-company :is(.card_content_title,.card_content_title_en,.card_content_text,.card_content_text_en) { color: #062846 !important; }
.zf-company :is(.hexagon_card_border_box,.mobile_card_box):last-child :is(.card_content_title,.card_content_title_en,.card_content_text,.card_content_text_en) { color: #fff !important; }
.zf-company .hexagon_card_border_box:last-child .hexagon_card polygon { fill: #0c60ac !important; }
.zf-company .mobile_card_box:last-child { background-color: #0c60ac !important; }
.zf-company .mission_in_wrapper { width: min(100%, 2000px); height: auto; margin: auto; }
.zf-company .mission_content_container { position: relative; top: auto; left: auto; margin: auto; padding: 130px 0 320px; }
.zf-company .mission_content_text { width: 48%; line-height: 1.75; text-wrap: pretty; }
.zf-company .mission_content_text + .mission_content_text { margin-top: 16px; }
.zf-company .mission_first_image { left: calc(50% - 295px); height: 330px; width: 330px; }
.zf-company .mission_second_image { left: calc(50% + 28px); height: 650px; width: 650px; }
@media (max-width: 1170px) {
    .zf-company .different_develop_content_container { padding: 46px 5%; }
    .zf-company .different_develop_background_image { background-attachment: scroll; }
    .zf-company .company_introduce_sub_title, .zf-company .mission_content_sub_title { font-size: clamp(19px,3vw,24px); }
    .zf-company .company_introduce_sub_title br, .zf-company .different_develop_sub_title br { display: none; }
    .zf-company .company_introduce_sub_title br + b { margin-left: .25em; }
    .zf-company .introduce_additional, .zf-company .different_develop_sub_title, .zf-company .different_develop_introduce, .zf-company .mission_content_text, .zf-company .zf-company-link { font-size: 16px; }
    .zf-company .hexagon_card_content_container { transform: none; padding: 32px; }
    .zf-company .card_content_text, .zf-company .card_content_text_en { width: 93%; font-size: 14px; }
    .zf-company .mission_content_container { width: min(90%,780px); padding: 56px 0 280px; }
    .zf-company .mission_content_text { width: 100%; }
    .zf-company .mission_first_image { width: 160px; height: 160px; left: calc(50% - 180px); }
    .zf-company .mission_second_image { width: 240px; height: 240px; left: calc(50% - 40px); }
}
@media (min-width: 950px) and (max-width: 1170px) {
    .zf-company .shape_wrapper { flex-direction: row; justify-content: space-evenly; }
}

.zf-company .mission_content_container { padding-top: 90px; }
.zf-company .mission_content_text {line-height:1.8;white-space:normal;}
.zf-company .mission_content_sub_title { margin-top:12px; margin-bottom:28px; }
@media (max-width:1170px){.zf-company .mission_content_container { padding-top: 50px; }.zf-company .mission_content_text {width:100%;}}

.zf-company .mission_content_text.zf-mission-goal { color:#174e89; font-weight:600; }
@media(min-width:1171px){.zf-company .mission_content_container{padding-bottom:360px;}}
`,zebrafish:`


.model_page_first_container {
    width: 1170px;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: start;
    gap: 26px;
    padding: 140px 0px 170px 0px;
}


.model_page_top_info_wrapper {
    width: 100%;
    display: flex;
    justify-content: start;
    align-items: start;
    gap: 80px;
}


.model_page_top_info_title {
    min-width: 240px;
    font-size: 32px;
    font-weight: 700;
    color: #0190D6;
    white-space: pre-line;
    text-align: start;
}


.top_info_content_wrapper {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 40px;
    padding-top: 2px;
}


.top_info_content {
    width: 100%;
    white-space: pre-line;
    text-align: start;
    font-size: 22px;
    font-weight: 400;
}


.model_page_second_container {
    width: 100%;
    height: 720px;
    background-image: url('https://ifvlnreaxggdzpirozcu.supabase.co/storage/v1/object/public/zefit_public/static_main_img2.jpg');
    background-position: 100%;
    background-size: 150% 150%;
    background-repeat: no-repeat;
    background-attachment: fixed;
    display: flex;
    justify-content: center;
    align-items: center;
}


.model_intro_wrapper {
    width: 1170px;
    height: 100%;
    display: flex;
    justify-content: end;
    align-items: end;
}


.model_intro_box {
    width: 630px;
    height: 600px;
    border-radius: 10px 10px 0px 0px;
    background: linear-gradient(to left bottom, #1D5BA2B3, #0190D6B3);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 60px;
    padding: 0px 80px;
    box-shadow: 0px 0px 20px 0px #e5e5e53f;
}


.model_intro_title {
    font-size: 32px;
    font-weight: 700;
    color: #ffffff;
}


.model_intro_content {
    font-size: 22px;
    color: #ffffff;
    white-space: pre-line;
    text-align: start;
    line-height: 180%;
}


.model_page_third_container {
    width: 100%;
    height: 480px;
    display: flex;
    justify-content: center;
    align-items: start;
    background-color: #F6F6F6;
    padding-top: 90px;
}


.model_development_intro_wrapper {
    width: 1170px;
    display: flex;
    justify-content: start;
    align-items: start;
    gap: 80px;
}


.model_development_intro_title {
    font-size: 32px;
    font-weight: 700;
    text-align: start;
    white-space: pre-line;
    min-width: 230px;
}


.model_development_intro_content {
    width: 100%;
    font-size: 22px;
    text-align: start;
    white-space: pre-line;
    padding-top: 2px;
}




@media screen and (max-width: 1170px) {
    .model_page_first_container {
        width: 94%;
        padding: 40px 0px;
    }

    .model_page_top_info_wrapper {
        flex-direction: column;
        gap: 20px;
    }

    .model_page_top_info_title {
        font-size: 16px;
        min-width: 120px;
    }

    .top_info_content_wrapper {
        gap: 16px;
    }

    .top_info_content {
        font-size: 13px;
    }

    .model_page_second_container {
        height: 400px;
    }

    .model_intro_wrapper {
        width: 94%;
        justify-content: center;
    }

    .model_intro_box {
        width: 100%;
        height: 300px;
        padding: 12px;
        gap: 10px;
    }

    .model_intro_title {
        font-size: 16px;
    }

    .model_intro_content {
        font-size: 13px;
    }

    .model_page_third_container {
        height: 400px;
    }

    .model_development_intro_wrapper {
        width: 94%;
        flex-direction: column;
        gap: 20px;
    }

    .model_development_intro_title {
        font-size: 16px;
        min-width: 120px;
    }

    .model_development_intro_content {
        font-size: 13px;
    }
}

.zf-model .page_layout { word-break: keep-all; overflow-wrap: anywhere; }
.zf-model .model_page_top_info_title, .zf-model .model_development_intro_title { flex: 0 0 280px; text-wrap: balance; line-height: 1.42; }
.zf-model .top_info_content_wrapper { gap: 26px; line-height: 1.8; }
.zf-model .model_page_second_container { height: auto; min-height: 660px; align-items: flex-end; background-color: #244f7f; }
.zf-model .model_intro_box { height: auto; min-height: 540px; padding: 60px 70px; gap: 28px; align-items: flex-start; background: linear-gradient(to left bottom,#174f91ed,#0077abe8); }
.zf-model .model_intro_title { text-wrap: balance; }
.zf-model .model_intro_content strong { font-weight: 800; }
.zf-model .model_page_third_container { height: auto; padding: 90px 0; }
.zf-model .top_info_content_wrapper a { color: #1D5BA2; }
.zf-model .model-reference { color: #fff; }
.zf-model .page_layout a { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
.zf-model .page_layout a:hover { text-decoration-thickness: 2px; }
.zf-model a.model-foundry-link { font-size: 18px; font-weight: 700; text-decoration: none; }
.zf-model a.model-foundry-link:hover { text-decoration: underline; }
@media (max-width: 1170px) {
    .zf-model .model_page_first_container, .zf-model .model_development_intro_wrapper { width: min(90%,800px); }
    .zf-model .model_page_top_info_title, .zf-model .model_development_intro_title, .zf-model .model_intro_title { flex: none; font-size: clamp(20px,3vw,26px); }
    .zf-model .top_info_content_wrapper { gap: 16px; }
    .zf-model .model_page_second_container { background-attachment: scroll; background-size: cover; min-height: 0; padding-top: 150px; }
    .zf-model .model_intro_box { width: min(96%,680px); min-height: 0; gap: 16px; padding: 32px 6%; }
    .zf-model .model_page_third_container { padding: 48px 0; }
    .zf-model .top_info_content, .zf-model .model_development_intro_content, .zf-model .model_intro_content, .zf-model a.model-foundry-link { font-size: clamp(16px,2vw,18px); }
    .zf-model .model-reference { font-size: 14px; }
}
`,service:`@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css");




.overview_page_container {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    padding: 60px 0px;
}

.overview_page_header {
    width: 100%;
    background-color: #f2fcff;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 60px 0px;
}

.overview_page_title {
    font-family: "Playfair Display", serif;
    font-optical-sizing: auto;
    font-weight: 600;
    letter-spacing: -0.3rem;
    font-style: normal;
    font-size: 4rem;
    color: #020120;
}

.overview_page_subtitle {
    font-family: "Pretendard";
    font-size: 1.8rem;
    font-weight: 500;
    color: #020120;
    margin: 1rem 0;
}

.overview_page_title_image {
    margin-top: 2rem;
}

.overview_page_subsubtitle {
    font-family: "Playfair Display", serif;
    font-weight: 600;
    letter-spacing: -0.25rem;
    font-size: 3.5rem;
}

.paragraph_center {
    text-align: center;
}

.paragraph_small {
    font-size: 0.7rem;
}

.nowrap {
    white-space: nowrap;
    font-size: clamp(0.5rem, 2.5vw, 1rem);
}

.overview_page_paragraph {
    font-family: "Pretendard";
    font-size: 1rem;
    font-weight: 500;
    color: #020120;
    margin: 1rem 0;
}

.certificates {
    margin: 3rem 0;

    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 2rem;
}

.overview_page_certificate_box {
    display: flex;
    align-items: center;
    font-size: 0.8rem;
    text-align: center;
}  

.overview_page_content_section{
    margin: 5rem 0;
    width: 1170px;
}

.overview_page_content_divider {
    display: flex;
    justify-content: space-between;
}

.overview_page_content_divider_right {
    display: flex;
    justify-content: space-between;
    flex-direction: row-reverse;
}

.overview_page_content_box {
    width: 45%;
}

.overview_page_content_box_icon {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1rem;
    font-weight: 500;
}

.overview_page_content_box_icon_right {
    display: flex;
    align-items: center;
    justify-content: end;
    gap: 0.5rem;
    font-size: 1rem;
    font-weight: 500;
}

.overview_page_content_box_icon img {
    height: 1.2rem;
}

.overview_page_content_box_icon_right img {
    height: 1.2rem;
}

.overview_page_content_subheader {
    font-family: "Pretendard";
    font-size: 1.2rem;
    font-weight: 400;
    color: #393939;
}

hr {
    margin: 3rem 0;
}

.overview_page_content_image {
    width: 40%;
}

.overview_page_content_three {
    display: flex;
    justify-content: space-between;
    gap: 8rem;
}

.overview_page_content_three_icon {
    height: 3rem;
}

.overview_page_content_three h4 {
    font-family: "Pretendard";
    font-size: 1.2rem;
    font-weight: 500;
    color: #020120;

    margin: 0.5rem 0;
}

.overview_page_content_three p {
    font-family: "Pretendard";
    font-size: 1rem;
    font-weight: 400;
    color: #020120;
}

.overview_page_footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    margin-top: 5rem;
}

.overview_page_footer_divider {
    width: 1170px;

    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10%;
}

.overview_page_footer_form {
    width: 40%;

    display: flex;
    flex-direction: column;
    justify-content: space-around; 
    gap: 1rem;
}

.overview_page_footer_form label {
    font-family: "Pretendard";
    font-size: 1rem;
    font-weight: 500;
    color: #020120;
}

.overview_page_footer_form input {
    width: 100%;
    height: 2.5rem;
    border: 1px solid #020120;
    border-radius: 0.2rem;
    padding: 0.5rem;
}

.overview_page_footer_form textarea {
    width: 100%;
    height: 10rem;
    border: 1px solid #020120;
    border-radius: 0.2rem;
    padding: 0.5rem;
}

.overview_page_footer_form button {
    display: inline-block;
    height: 2.5rem;
    border: none;
    border-radius: 0.2rem;
    padding: 0.5rem;
    background-color: #0055A7;
    color: white;
    font-weight: 500;
    cursor: pointer;
    width: 100%;
}

.overview_page_footer_paragraph {
    font-size: 0.8rem;
    color: #020120;
}

.overview_page_footer_form button:hover {
    background-color: #004386;
}

.overview_page_footer_image {
    width: 40%;
    object-fit: cover;
}



.service_page_container {
    width: 1170px;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: start;
    gap: 40px;
    padding: 60px 0px;
}


.service_page_title {
    font-size: 32px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 12px;
    animation: opacity_fade_in 1.5s forwards;
}


.service_page_side_bar {
    width: 8px;
    height: 30px;
    background: linear-gradient(to bottom, #00AEEF, #006489);
}


.service_page_info_wrapper {
    width: 100%;
    height: 450px;
    position: relative;
}


.service_page_info_box {
    width: 680px;
    min-height: 400px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 24px;
    background-color: #1D5BA2;
    color: #ffffff;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 3;
    padding: 30px 60px 40px 60px;
}


.service_page_info_box_title {
    font-size: 32px;
    font-weight: 700;
}


.service_page_info_box_content {
    width: 100%;
    font-size: 18px;
    font-weight: 400;
    line-height: 150%;
    text-align: start;
}


.service_info_image {
    width: 680px;
    height: 400px;
    object-fit: cover;
    position: absolute;
    bottom: 0;
    right: 0;
    z-index: 2;
}




@media screen and (max-width: 1170px) {
    .overview_page_container {
        padding: 40px 0px;
    }

    .overview_page_header {
        padding: 40px 0px;
    }

    .overview_page_title {
        font-size: 2rem;
        letter-spacing: -0.2rem;
    }

    .overview_page_subtitle {
        font-size: 0.7rem;
    }

    .overview_page_paragraph {
        font-size: 0.7rem;
    }

    .overview_page_subsubtitle {
        font-size: 1.5rem;
        letter-spacing: -0.1rem;
    }

    .paragraph_center {
        width: 80%;
    }

    .overview_page_content_section {
        margin: 2rem 0;
        width: 90%;
    }

    .overview_page_content_divider {
        flex-direction: column;
    }

    .overview_page_content_divider_right {
        flex-direction: column;
    }

    .overview_page_content_box {
        width: 100%;
    }

    .overview_page_content_box_icon {
        font-size: 0.7rem;
    }

    .overview_page_content_box_icon_right {
        font-size: 0.7rem;
        flex-direction: row-reverse;
        justify-content: start;
    }

    .overview_page_content_subheader {
        font-size: 0.9rem;
    }

    hr {
        margin: 1rem 0;
    }

    .overview_page_content_image {
        width: 100%;
    }

    .overview_page_content_three {
        flex-direction: column;
        gap: 2rem;
    }

    .overview_page_content_three_icon {
        height: 2rem;
    }

    .overview_page_content_three h4 {
        font-size: 1rem;
    }

    .overview_page_content_three p {
        font-size: 0.7rem;
    }
    
    .overview_page_footer {
        margin-top: 2rem;
    }

    .overview_page_footer_divider {
        width: 100%;
        flex-direction: column;
        gap: 1rem;
    }

    .overview_page_footer_form {
        width: 90%;
    }

    .overview_page_footer_form label {
        font-size: 0.7rem;
    }

    .overview_page_footer_form input {
        font-size: 0.7rem;
    }

    .overview_page_footer_image {
        display: none;
    }
    
    .overview_page_footer_paragraph {
        font-size: 0.7rem;
    }
    




    .service_page_container {
        width: 94%;
        padding: 40px 0px;
        gap: 20px;
    }

    .service_page_title {
        font-size: 16px;
        gap: 6px;
    }

    .service_page_side_bar {
        width: 4px;
        height: 18px;
    }

    .service_page_info_wrapper {
        height: fit-content;
        display: flex;
        justify-content: start;
        align-items: start;
        gap: 12px;
    }

    .service_page_info_box {
        width: 100%;
        min-height: 200px;
        padding: 16px 100px 16px 16px;
        gap: 12px;
        position: static;
        align-items: start;
    }

    .service_page_info_box_title {
        font-size: 14px;
    }

    .service_page_info_box_content {
        font-size: 11px;
    }

    .service_info_image {
        width: 120px;
        min-width: 120px;
        height: 120px;
        border-radius: 100%;
        top: -40px;
        right: 0;
        z-index: 4;
    }
}





.overview_why_section {
    display: flex;
    flex-direction: column;
}

.overview_why_head {
    max-width: 760px;
    margin: 0 auto 4rem;
    text-align: center;
}

.overview_why_eyebrow {
    font-family: "Pretendard";
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: #0190D6;
    margin-bottom: 0.8rem;
}

.overview_why_title {
    font-family: "Pretendard";
    font-size: 2.4rem;
    font-weight: 700;
    letter-spacing: -0.04em;
    color: #020120;
    margin: 0 0 1.2rem;
}

.overview_why_subtitle {
    font-family: "Pretendard";
    font-size: 1.1rem;
    font-weight: 500;
    color: #5a6b80;
    margin: 0;
}

.overview_why_divider {
    align-items: center;
    gap: 4rem;
}


.overview_why_image {
    width: 45%;
    flex-shrink: 0;
    aspect-ratio: 1 / 1;
    border-radius: 24px;
    position: relative;
    overflow: hidden;
    box-shadow: 0 20px 50px rgba(11, 37, 69, 0.18);
    background:
        repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.045) 0 2px, transparent 2px 64px),
        linear-gradient(135deg, #1b3a5b 0%, #0f2740 100%);
}

.overview_why_image img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
}

.overview_why_text {
    width: 50%;
}

.overview_why_line {
    display: block;
    width: 48px;
    height: 3px;
    border-radius: 2px;
    background: #0190D6;
    margin-bottom: 1.6rem;
}

.overview_why_text_title {
    font-family: "Pretendard";
    font-size: 1.8rem;
    font-weight: 700;
    line-height: 1.35;
    letter-spacing: -0.03em;
    color: #020120;
    margin: 0 0 1.5rem;
}

.overview_why_paragraph {
    font-family: "Pretendard";
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.9;
    color: #393939;
    margin: 0 0 1rem;
}

.overview_why_paragraph:last-child {
    margin-bottom: 0;
}

.overview_why_paragraph b {
    font-weight: 700;
    color: #0190D6;
}


.overview_why_model {
    align-items: flex-start;
    margin-top: 6rem;
}

.overview_why_model_label {
    width: 35%;
    flex-shrink: 0;
}

.overview_why_model_eyebrow {
    font-family: "Playfair Display", serif;
    font-size: 2rem;
    font-weight: 700;
    color: #0190D6;
    margin: 0 0 0.6rem;
}

.overview_why_model_title {
    font-family: "Pretendard";
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.4;
    letter-spacing: -0.03em;
    color: #0190D6;
    margin: 0;
}

.overview_why_model_text {
    width: 60%;
}

@media screen and (max-width: 1170px) {
    .overview_why_head {
        width: 90%;
        margin: 0 auto 2.5rem;
    }

    .overview_why_eyebrow {
        font-size: 0.8rem;
    }

    .overview_why_title {
        font-size: 1.5rem;
    }

    .overview_why_subtitle {
        font-size: 0.8rem;
    }

    .overview_why_divider {
        gap: 1.5rem;
    }

    .overview_why_model {
        margin-top: 3rem;
    }

    .overview_why_image,
    .overview_why_text,
    .overview_why_model_label,
    .overview_why_model_text {
        width: 100%;
    }

    .overview_why_text_title {
        font-size: 1.3rem;
        margin: 0 0 1rem;
    }

    .overview_why_paragraph {
        font-size: 0.8rem;
        line-height: 1.8;
    }

    .overview_why_line {
        margin-bottom: 1rem;
    }

    .overview_why_model_eyebrow {
        font-size: 1.5rem;
    }

    .overview_why_model_title {
        font-size: 1.2rem;
        margin-bottom: 1rem;
    }
}
.overview_page_container { word-break: keep-all; overflow-wrap: anywhere; }
.overview_page_container :is(.overview_page_title,.overview_page_subtitle,.overview_page_subsubtitle,.overview_page_content_subheader,.overview_page_paragraph) {
    font-family: 'Noto Sans KR','Malgun Gothic',sans-serif; letter-spacing: -.025em; line-height: 1.58;
}
.overview_page_container .overview_page_title { color: #1d5ba2; font-size: clamp(26px,3vw,40px); text-align: center; }
.overview_page_container .overview_page_subsubtitle { font-size: clamp(22px,2.5vw,34px); text-align: center; }
.overview_page_container .overview_page_subtitle { font-size: clamp(17px,1.6vw,23px); line-height: 1.5; text-wrap: balance; }
.overview_page_header > :is(h2,h3,p) { max-width:min(94%, 1000px); text-align:center; }
.overview_page_container .overview_page_paragraph {font-size: 16px;}
.overview_page_container .overview_page_content_three { gap: clamp(16px,4vw,68px); }
.overview_page_container .overview_page_content_three > div { flex: 1 1 0; min-width: 0; }
.zf-overview-link, .zf-next-study a { font-size:16px; font-weight:600; color:#1d5ba2; }
.zf-overview-link:hover, .zf-next-study a:hover { text-decoration:underline; text-underline-offset: 4px; }
.zf-next-study { max-width:1170px; width:94%; display:flex; gap:14px 42px; flex-wrap:wrap; justify-content:center; margin:0 auto 64px; padding:30px 0; border-top:1px solid #d9e3eb; }
@media(max-width:760px) {
    .overview_page_container .overview_page_paragraph, .overview_page_container .overview_page_content_subheader {font-size:15px;}
    .overview_page_container .overview_page_content_three { flex-direction:column; gap:24px; }
    .overview_page_container .overview_page_content_three > div { width:100%; }
    .zf-next-study { gap:12px 22px; }
    .zf-next-study a { font-size:14px; }
}

.service_page_info_box_content, .service_page_info_box_title { word-break: keep-all; overflow-wrap: anywhere; }
.overview_page_container .overview_page_title_image img {max-width:100%;height:auto;}
.overview_page_container .overview_page_subtitle, .overview_page_container .overview_page_paragraph {text-wrap:pretty;}
@media(max-width:1170px){
    .service_page_info_box .service_page_info_box_content { font-size:14px; line-height:1.7; }
    .service_page_info_box .service_page_info_box_title { font-size:19px; line-height:1.5; }
    .service_page_container .service_page_info_wrapper {height:auto; min-height:240px;}
}
@media(max-width:600px){
    .service_page_container .service_page_info_box {padding:26px 22px 80px;}
    .service_page_container .service_info_image {height:114px; width:114px; min-width:114px; bottom:-52px; right:16px;}
    .service_page_container .service_page_info_wrapper {margin-bottom:55px;}
}



.detail_content_out_box {
    width: 100%;
    height: 700px;
    position: relative;
}


.detail_content_box {
    width: 100%;
    min-height: 400px;
    background-color: #ffffff;
    padding: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 24px;
    box-shadow: 2px 2px 12px 0px #0000004c;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    opacity: 0;
    animation: service_fade_in 0.5s forwards;
}


.detail_content_box_prev {
    width: 100%;
    min-height: 400px;
    background-color: #ffffff;
    padding: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 24px;
    box-shadow: 2px 2px 12px 0px #0000004c;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    opacity: 0;
    animation: service_fade_out 0.5s forwards;
}


.detail_content_box_etc {
    display: none;
}


.detail_content_image_wrapper {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: start;
    flex-wrap: wrap;
    gap: 16px;
}


.detail_content_image {
    width: 240px;
    height: 200px;
    object-fit: contain;
}


.detail_content_text_wrapper {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: start;
    gap: 24px;
}


.detail_text_lane_box {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 12px;
}


.detail_text_title_box {
    gap: 16px;
    display: flex;
    align-items: center;
}


.detail_text_title {
    font-size: 24px;
    font-weight: 700;
}


.detail_text_title_point {
    width: 8px;
    height: 8px;
    border-radius: 100%;
    background-color: #00AEEF;
}


.detail_text_content {
    font-size: 18px;
    font-weight: 400;
    text-align: start;
    white-space: pre-line;
    padding-left: 26px;
}




@media screen and (max-width: 1170px) {
    .detail_content_box {
        min-height: 300px;
        padding: 16px;
        flex-direction: column;
        justify-content: start;
        gap: 32px;
    }
    
    .detail_content_image_wrapper {
        height: 280px;
        gap: 8px;
    }
    
    .detail_content_image {
        width: 120px;
        height: 100px;
    }
    
    .detail_content_text_wrapper {
        gap: 12px;
    }
    
    .detail_text_lane_box {
        gap: 8px;
    }
    
    .detail_text_title_box {
        gap: 8px;
    }
    
    .detail_text_title {
        font-size: 12px;
    }
    
    .detail_text_title_point {
        width: 4px;
        height: 4px;
    }
    
    .detail_text_content {
        font-size: 10px;
        padding-left: 12px;
    }
}




@keyframes service_fade_in {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes service_fade_out {
    from {
        opacity: 1;
    }

    to {
        opacity: 0;
    }
}


.service_page_detail_container {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    gap: 60px;
    margin-top: 90px;
}


.service_page_detail_wrapper {
    width: 1170px;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    gap: 24px;
}


.detail_tap_wrapper {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 24px;
}


.detail_tap_button_list {
    min-width: 260px;
    height: 60px;
}


.detail_tap_button {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    outline: none;
    border: none;
    color: #6B6B6B;
    font-size: 20px;
    background-color: #e9e9e9;
    box-shadow: 4px 4px 4px 0px #0000003f;
    border-radius: 1000px;
    padding: 18px 32px;
}


.detail_tap_image_out_wrapper {
    width: 100%;
    height: 800px;
    position: relative;
}


.detail_tap_image_wrapper {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 60px;
}


.detail_tap_image {
    width: 500px;
    height: 350px;
    object-fit: contain;
}


.detail_text_wrapper {
    width: 100%;
    min-height: 454px;
    display: flex;
    justify-content: center;
    align-items: start;
    padding: 50px 0px 160px 0px;
    background-color: #F6F6F6;
}


.detail_text_wrapper_prev {
    width: 100%;
    min-height: 454px;
    display: flex;
    justify-content: center;
    align-items: start;
    padding: 50px 0px 160px 0px;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    opacity: 0;
    animation: service_fade_out 0.5s forwards;
}


.detail_text_wrapper_etc {
    display: none;
}


.detail_text_box {
    width: 1170px;
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: start;
    padding: 36px 70px;
    background-color: #ffffff;
    gap: 32px;
}


.detail_text_lane_box {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 12px;
}


.detail_text_title_box {
    gap: 16px;
    display: flex;
    align-items: center;
}


.detail_text_title {
    font-size: 26px;
    font-weight: 700;
}


.detail_text_title_point {
    width: 8px;
    height: 8px;
    border-radius: 100%;
    background-color: #00AEEF;
}


.detail_text_content {
    font-size: 22px;
    font-weight: 400;
    text-align: start;
    white-space: pre-line;
    padding-left: 26px;
}




@media screen and (max-width: 1170px) {
    .service_page_detail_container {
        gap: 10px;
        margin-top: 20px;
    }

    .service_page_detail_wrapper {
        width: 94%;
    }

    .detail_tap_wrapper {
        gap: 10px;
    }
    
    .detail_tap_button_list {
        min-width: 140px;
        height: 38px;
    }
    
    .detail_tap_button {
        font-size: 10px;
        padding: 8px 16px;
    }

    .detail_tap_image_wrapper {
        gap: 10px;
    }

    .detail_text_box {
        width: 94%;
        gap: 12px;
        padding: 16px 20px;
    }

    .detail_text_wrapper {
        padding: 30px 0px 60px 0px;
        min-height: 320px;
    }

    .detail_text_lane_box {
        display: flex;
        flex-direction: column;
        align-items: start;
        gap: 8px;
    }
    
    .detail_text_title_box {
        gap: 4px;
        display: flex;
        align-items: center;
    }
    
    .detail_text_title {
        font-size: 12px;
    }
    
    .detail_text_title_point {
        width: 4px;
        height: 4px;
    }
    
    .detail_text_content {
        font-size: 10px;
        padding-left: 8px;
    }
}




@keyframes service_fade_in {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes service_fade_out {
    from {
        opacity: 1;
    }

    to {
        opacity: 0;
    }
}`};function zg(){document.querySelectorAll('a[href^="/"],a[href^="#"]:not([href^="#/"]),a[href^="https:"]:not([target])').forEach(e=>{let t=e.getAttribute("href"),n=ou(t);n.startsWith("#/")&&e.removeAttribute("target"),t!==n&&e.setAttribute("href",n),n.startsWith("https://")&&(e.target="_blank",e.rel="noopener noreferrer")})}function $l(){let e=location.hash.slice(1),t=e.split("#"),n=Pl(t[0].startsWith("/")?t[0]:"/"),a=Wl[bg(n)]?n:"/",i=a==="/en"||a.startsWith("/en/"),o=Wl[bg(a)],r=o[i?1:0],s=e.startsWith("/")?t[1]:t[0];window.zview.path!==a&&(window.zview.path=a,document.documentElement.lang=i?"en":"ko",!zefitRouteOwnsTitle(a)&&(document.title=zefitPageTitle(a)),document.getElementById("route-style").textContent=window.zCSS(Q_[o[2]]),window.scrollTo(0,0),(0,xg.flushSync)(()=>Z_.render(c(vg.default.Fragment,{children:[l(au,{}),l("main",{children:l(r,{})}),l(iu,{})]},a))),zg(),zefitRouteOwnsTitle(a)&&(document.title=zefitPageTitle(a))),requestAnimationFrame(()=>{let u=s&&document.getElementById(s);u?u.scrollIntoView({block:"start"}):window.scrollTo(0,0)})}window.zview={path:null,go(e){let t=ou(e);t===location.hash?$l():location.hash=t}};new MutationObserver(zg).observe(document.getElementById("preview"),{subtree:!0,childList:!0});document.addEventListener("click",e=>{let t=e.target.closest("a[href]");if(!t)return;let n=t.getAttribute("href");n===location.hash?(e.preventDefault(),$l()):n.startsWith("/")&&(e.preventDefault(),location.href=ou(n))});document.addEventListener("submit",e=>{e.target.matches(".zf-inquiry")||e.preventDefault()},!0);window.addEventListener("hashchange",$l);$l();})();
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
*/
