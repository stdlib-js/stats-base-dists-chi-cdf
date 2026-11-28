"use strict";var n=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(a){throw (r=0, a)}};};var f=n(function(C,u){
var q=require('@stdlib/stats-base-dists-gamma-cdf/dist'),i=require('@stdlib/math-base-assert-is-nan/dist');function m(e,r){return i(e)||i(r)||r<0?NaN:r===0?e<0?0:1:e<=0?0:q(e*e,r/2,.5)}u.exports=m
});var s=n(function(D,o){
var y=require('@stdlib/utils-constant-function/dist'),N=require('@stdlib/stats-base-dists-degenerate-cdf/dist').factory,d=require('@stdlib/stats-base-dists-gamma-cdf/dist').factory,c=require('@stdlib/math-base-assert-is-nan/dist');function g(e){var r;if(c(e)||e<0)return y(NaN);if(e===0)return N(0);return r=d(e/2,.5),a;function a(t){return c(t)?NaN:t<0?0:r(t*t)}}o.exports=g
});var p=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),v=f(),F=s();p(v,"factory",F);module.exports=v;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
