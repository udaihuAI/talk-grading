/* Single source of truth for the TALK INSIGHT app version. Update this file only. */
(function(root){
  'use strict';
  const number='1.3.0';
  const version=Object.freeze({number,label:'Beta '+number+' Preview',talkReadyNumber:'2.3.0'});
  root.TALK_INSIGHT_VERSION=version;
  function apply(){
    document.querySelectorAll('[data-ti-version]').forEach(el=>{el.textContent=version.label;});
    document.querySelectorAll('[data-ti-version-number]').forEach(el=>{el.textContent=version.number;});
  }
  if(typeof document!=='undefined'){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});
    else apply();
  }
})(typeof self!=='undefined'?self:window);
