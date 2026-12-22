(()=>{
  const number='1.3.0';
  const version=Object.freeze({number,label:number,talkReadyNumber:'2.3.0'});
  window.TALK_INSIGHT_VERSION=version;
  document.querySelectorAll('[data-ti-version]').forEach(el=>{el.textContent=version.label;});
  document.querySelectorAll('[data-ti-version-number]').forEach(el=>{el.textContent=version.number;});
})();
