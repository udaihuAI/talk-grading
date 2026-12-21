/* TALK INSIGHT — Jubilee Glass theme engine */
(function(){
'use strict';
const KEY='tiAppearancePreferencesV1',defaults={theme:'jubilee',mode:'system'};
let prefs={...defaults};
try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');if(saved&&typeof saved==='object')prefs={theme:saved.theme==='white'?'white':'jubilee',mode:['system','light','dark'].includes(saved.mode)?saved.mode:'system'}}catch(e){}
const media=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
const css=`
:root{--ti-accent:#2869c7;--ti-accent-strong:#174b9b;--ti-accent-soft:#dceaff;--ti-page:#edf4ff;--ti-surface:rgba(255,255,255,.66);--ti-surface-strong:rgba(255,255,255,.86);--ti-text:#17324f;--ti-muted-text:#60758e;--ti-edge:rgba(255,255,255,.86);--ti-glow:rgba(40,105,199,.18);color-scheme:light}
html[data-ti-theme="white"]{--ti-accent:#627d9f;--ti-accent-strong:#3e5878;--ti-accent-soft:#e8eef6;--ti-edge:rgba(255,255,255,.95);--ti-glow:rgba(125,148,178,.15)}
html[data-ti-mode="dark"]{color-scheme:dark;--ti-page:#071629;--ti-surface:rgba(18,39,65,.72);--ti-surface-strong:rgba(23,47,76,.9);--ti-text:#edf5ff;--ti-muted-text:#aec1d8;--ti-edge:rgba(177,211,248,.2);--ti-glow:rgba(55,132,226,.22)}
html[data-ti-theme="white"][data-ti-mode="dark"]{--ti-accent:#c7d5e8;--ti-accent-strong:#9fb6d2;--ti-accent-soft:#263b55;--ti-edge:rgba(222,233,247,.22)}
body{color:var(--ti-text)!important;background:radial-gradient(ellipse at 12% 0%,var(--ti-glow),transparent 38%),linear-gradient(145deg,var(--ti-page),var(--ti-page))!important;background-attachment:fixed!important}
.glass,.panel,.settings-card,.feedback,.mode-card,.hero,.item,.card,main.wrap>section,.wrap>section{border-color:var(--ti-edge)!important;background:var(--ti-surface)!important;backdrop-filter:blur(24px) saturate(145%);-webkit-backdrop-filter:blur(24px) saturate(145%);box-shadow:0 18px 48px var(--ti-glow),inset 0 1px rgba(255,255,255,.48)!important;color:var(--ti-text)}
h1,h2,h3,h4,strong,b,.heading,.name{color:var(--ti-text)}p,.hint,.desc,.lead,.settings-card>p{color:var(--ti-muted-text)}
button,.softbtn,.nav a,select,input,textarea{border-color:var(--ti-edge)}
button.primary,.primary,.mode-card-action{background:linear-gradient(135deg,var(--ti-accent),var(--ti-accent-strong))!important;color:#fff!important}
a{color:var(--ti-accent)}
html[data-ti-theme="white"] .brand,html[data-ti-theme="white"] .kicker,html[data-ti-theme="white"] .eyebrow{color:var(--ti-accent-strong)}
html[data-ti-mode="dark"] input,html[data-ti-mode="dark"] select,html[data-ti-mode="dark"] textarea{background:rgba(8,24,43,.82);color:var(--ti-text);border-color:var(--ti-edge)}
html[data-ti-mode="dark"] .ti-theme-choice{color:var(--ti-text)}html[data-ti-mode="dark"] .ti-theme-choice small{color:var(--ti-muted-text)}html[data-ti-mode="dark"] .ti-theme-choice[aria-pressed="true"]{background:rgba(55,112,183,.2)}html[data-ti-mode="dark"] .settings-toggle,html[data-ti-mode="dark"] .tutorial-help{color:var(--ti-text)}
.ti-theme-card .ti-theme-group{display:grid;gap:9px;margin-top:15px}.ti-theme-label{display:block;font-size:11px;font-weight:800;letter-spacing:.04em;color:var(--ti-muted-text)}.ti-theme-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.ti-theme-choice{display:flex;align-items:center;gap:10px;text-align:left;padding:12px;border:1px solid var(--ti-edge);border-radius:14px;background:var(--ti-surface-strong);color:var(--ti-text);cursor:pointer;min-width:0}.ti-theme-choice[aria-pressed="true"]{border:2px solid var(--ti-accent);background:var(--ti-accent-soft);box-shadow:0 0 0 3px var(--ti-glow)}.ti-theme-choice b{display:block;font-size:11px}.ti-theme-choice small{display:block;font-size:9px;color:var(--ti-muted-text);margin-top:3px}.ti-theme-swatch{width:32px;height:32px;flex:none;border-radius:10px;border:1px solid rgba(100,130,165,.25)}.ti-swatch-jubilee{background:linear-gradient(135deg,#071a3b,#2869c7,#b9d9ff)}.ti-swatch-white{background:linear-gradient(135deg,#fff,#edf2f8,#aabbd0)}.ti-theme-card select{width:100%;max-width:100%;padding:11px 12px;border-radius:12px;background:var(--ti-surface-strong);color:var(--ti-text);border:1px solid var(--ti-edge)}.ti-theme-note{font-size:10px!important;margin:0!important;color:var(--ti-muted-text)!important}
@media(max-width:520px){.ti-theme-choices{grid-template-columns:1fr}}@media(prefers-reduced-motion:no-preference){.glass,.settings-card,.mode-card,button{transition:background .22s ease,border-color .22s ease,box-shadow .22s ease,transform .22s ease}}

/* Accessibility and interaction polish */
:where(a,button,input,select,textarea,[role="button"],[tabindex]):focus-visible{outline:3px solid var(--ti-accent)!important;outline-offset:3px!important;box-shadow:0 0 0 5px var(--ti-glow)!important}
::selection{background:var(--ti-accent-soft);color:var(--ti-text)}
button:disabled,[aria-disabled="true"]{opacity:.55;cursor:not-allowed}
html{scroll-behavior:smooth}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
@media(forced-colors:active){.ti-theme-choice,.ti-theme-card select{border:1px solid ButtonText!important}.ti-theme-choice[aria-pressed="true"]{outline:2px solid Highlight!important}.ti-theme-swatch{forced-color-adjust:none}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.glass,.panel,.settings-card,.feedback,.mode-card,.hero,.item,.card,main.wrap>section,.wrap>section{background:var(--ti-surface-strong)!important}}
.ti-theme-choice:hover{border-color:var(--ti-accent)!important;transform:translateY(-1px)}
.ti-theme-choice:active{transform:translateY(0) scale(.99)}
html[data-ti-mode="dark"] .ti-theme-choice{background:rgba(15,34,57,.88)}
html[data-ti-mode="dark"] .ti-theme-choice[aria-pressed="true"]{background:var(--ti-accent-soft)}

/* Beta 1.3.2 — softer edge gradients and high-contrast dark surfaces */
:root{
 --ti-page:#eef3fa;--ti-surface:rgba(255,255,255,.72);--ti-surface-strong:rgba(255,255,255,.94);
 --ti-text:#172b45;--ti-muted-text:#4d627c;--ti-edge:rgba(255,255,255,.78);
 --ti-accent:#245da8;--ti-accent-strong:#17447f;--ti-accent-soft:rgba(55,111,190,.13);
}
html[data-ti-theme="white"]{
 --ti-page:#f2f4f8;--ti-accent:#526b8c;--ti-accent-strong:#354d6d;
 --ti-accent-soft:rgba(92,119,154,.13);
}
html[data-ti-mode="dark"]{
 --ti-page:#0a1728;--ti-surface:rgba(19,38,61,.88);--ti-surface-strong:rgba(25,47,73,.97);
 --ti-text:#f2f6fc;--ti-muted-text:#c1cfe0;--ti-edge:rgba(174,199,229,.20);
 --ti-accent:#8dbcf3;--ti-accent-strong:#a9cdf7;--ti-accent-soft:rgba(111,164,225,.19);
}
html[data-ti-theme="white"][data-ti-mode="dark"]{
 --ti-page:#111a27;--ti-surface:rgba(29,41,57,.92);--ti-surface-strong:rgba(36,50,68,.98);
 --ti-text:#f5f7fb;--ti-muted-text:#cbd5e1;--ti-edge:rgba(211,224,241,.22);
 --ti-accent:#c2d4eb;--ti-accent-strong:#d7e4f4;--ti-accent-soft:rgba(184,205,232,.18);
}
body{
 color:var(--ti-text)!important;
 background-color:var(--ti-page)!important;
 background-image:
  radial-gradient(ellipse 72% 52% at 0% 0%,rgba(92,153,226,.17),transparent 78%),
  radial-gradient(ellipse 68% 48% at 100% 0%,rgba(122,158,210,.13),transparent 80%),
  radial-gradient(ellipse 72% 55% at 100% 100%,rgba(93,139,196,.12),transparent 82%),
  radial-gradient(ellipse 68% 52% at 0% 100%,rgba(112,165,210,.11),transparent 82%),
  linear-gradient(135deg,#f5f7fb 0%,var(--ti-page) 48%,#f1f5fa 100%)!important;
 background-attachment:fixed!important;
}
html[data-ti-mode="dark"] body{
 background-image:
  radial-gradient(ellipse 72% 55% at 0% 0%,rgba(37,91,151,.24),transparent 78%),
  radial-gradient(ellipse 70% 52% at 100% 100%,rgba(41,76,125,.20),transparent 82%),
  linear-gradient(145deg,#0a1728 0%,#0e1d30 52%,#0a1728 100%)!important;
}
html[data-ti-theme="white"] body{
 background-image:
  radial-gradient(ellipse 72% 52% at 0% 0%,rgba(153,174,205,.16),transparent 78%),
  radial-gradient(ellipse 68% 48% at 100% 100%,rgba(182,193,211,.13),transparent 80%),
  linear-gradient(135deg,#f7f8fa 0%,var(--ti-page) 52%,#f0f3f7 100%)!important;
}
html[data-ti-theme="white"][data-ti-mode="dark"] body{
 background-image:
  radial-gradient(ellipse 72% 52% at 0% 0%,rgba(94,119,151,.20),transparent 78%),
  radial-gradient(ellipse 68% 48% at 100% 100%,rgba(79,104,137,.17),transparent 80%),
  linear-gradient(135deg,#111a27 0%,#172334 52%,#111a27 100%)!important;
}
.glass,.panel,.settings-card,.feedback,.mode-card,.hero,.item,.card,main.wrap>section,.wrap>section{
 background:var(--ti-surface)!important;border-color:var(--ti-edge)!important;
 color:var(--ti-text)!important;
 box-shadow:0 14px 38px rgba(12,34,62,.08),inset 0 1px rgba(255,255,255,.42)!important;
}
html[data-ti-mode="dark"] .glass,html[data-ti-mode="dark"] .panel,
html[data-ti-mode="dark"] .settings-card,html[data-ti-mode="dark"] .feedback,
html[data-ti-mode="dark"] .mode-card,html[data-ti-mode="dark"] .hero,
html[data-ti-mode="dark"] .item,html[data-ti-mode="dark"] .card,
html[data-ti-mode="dark"] main.wrap>section,html[data-ti-mode="dark"] .wrap>section{
 background:var(--ti-surface)!important;
 border-color:var(--ti-edge)!important;
 box-shadow:0 16px 42px rgba(0,0,0,.22),inset 0 1px rgba(220,235,255,.06)!important;
}
h1,h2,h3,h4,strong,b,.heading,.name,.settings-head h2,.settings-card h3,
.feedback h3,.topic h3,.brand strong,.field label,.settings-label,.ti-theme-label{
 color:var(--ti-text)!important;
}
p,.hint,.desc,.lead,.settings-card>p,.feedback p,.feedback li,.topic p,
.hero p,.brand small,.field label,.stat span,.rank,.rec-label,.empty{
 color:var(--ti-muted-text)!important;
}
html[data-ti-mode="dark"] .tab,html[data-ti-mode="dark"] .softbtn,
html[data-ti-mode="dark"] .speaker,html[data-ti-mode="dark"] .toggle,
html[data-ti-mode="dark"] .say,html[data-ti-mode="dark"] .ti-theme-choice{
 background:rgba(27,49,75,.94)!important;color:#edf4ff!important;
 border-color:rgba(183,207,236,.28)!important;
}
html[data-ti-mode="dark"] .tab.active,html[data-ti-mode="dark"] .speaker.active,
html[data-ti-mode="dark"] .say.playing{
 background:#315b8d!important;color:#fff!important;border-color:#8dbcf3!important;
}
html[data-ti-mode="dark"] .field input,html[data-ti-mode="dark"] .field select,
html[data-ti-mode="dark"] input,html[data-ti-mode="dark"] select,
html[data-ti-mode="dark"] textarea{
 background:#10243b!important;color:#f2f6fc!important;
 border-color:#526b89!important;
}
html[data-ti-mode="dark"] input::placeholder,html[data-ti-mode="dark"] textarea::placeholder{color:#aebfd3!important}
html[data-ti-mode="dark"] .topic,html[data-ti-mode="dark"] .transcript,
html[data-ti-mode="dark"] .stat,html[data-ti-mode="dark"] .config,
html[data-ti-mode="dark"] .record-ring{
 background:#192f49!important;border-color:#526b89!important;color:#f2f6fc!important;
}
html[data-ti-mode="dark"] .feedback p,html[data-ti-mode="dark"] .feedback li,
html[data-ti-mode="dark"] .turn,html[data-ti-mode="dark"] .turn b,
html[data-ti-mode="dark"] .turn.s2 b,html[data-ti-mode="dark"] .score small{
 color:#d3deeb!important;
}
html[data-ti-mode="dark"] .score,html[data-ti-mode="dark"] .stat b,
html[data-ti-mode="dark"] .timer,html[data-ti-mode="dark"] .heading,
html[data-ti-mode="dark"] .sub,html[data-ti-mode="dark"] .rank{
 color:#a9cdf7!important;
}
html[data-ti-mode="dark"] .primary,html[data-ti-mode="dark"] button.primary,
html[data-ti-mode="dark"] .export-btn{
 background:linear-gradient(120deg,#376da9,#245184)!important;color:#fff!important;
 border-color:#7199c6!important;
}
html[data-ti-mode="dark"] .livepill{background:#173c3b!important;color:#b8eee3!important;border-color:#39766e!important}
html[data-ti-mode="dark"] .topic small{color:#b5cff0!important}
html[data-ti-mode="dark"] .turn{border-color:#405873!important}
html[data-ti-mode="dark"] .settings-category .settings-card p{color:#c1cfe0!important}
html[data-ti-mode="dark"] .settings-head h2{color:#f2f6fc!important}
html[data-ti-mode="dark"] .settings-card h3{color:#d8e8fb!important}
`;
const st=document.createElement('style');st.id='ti-theme-engine';st.textContent=css;document.head.appendChild(st);
function effective(){return prefs.mode==='system'?(media&&media.matches?'dark':'light'):prefs.mode}
function apply(){const root=document.documentElement;root.dataset.tiTheme=prefs.theme;root.dataset.tiMode=effective();root.dataset.tiModePreference=prefs.mode;const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=effective()==='dark'?'#071629':prefs.theme==='white'?'#F2F5FA':'#174B9B';document.querySelectorAll('[data-ti-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tiThemeChoice===prefs.theme)));const sel=document.getElementById('tiAppearanceMode');if(sel&&sel.value!==prefs.mode)sel.value=prefs.mode;const status=document.getElementById('tiAppearanceStatus');if(status)status.textContent=prefs.mode==='system'?'デバイスの外観設定に自動で合わせます。現在は'+(effective()==='dark'?'ダーク':'ライト')+'表示です。':(prefs.mode==='dark'?'ダーク表示に固定しています。':'ライト表示に固定しています。')}
function save(){try{localStorage.setItem(KEY,JSON.stringify(prefs))}catch(e){}apply()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ti-theme-choice]');if(b){prefs.theme=b.dataset.tiThemeChoice==='white'?'white':'jubilee';save()}});
document.addEventListener('change',e=>{if(e.target.id==='tiAppearanceMode'){prefs.mode=['system','light','dark'].includes(e.target.value)?e.target.value:'system';save()}});
if(media){const change=()=>{if(prefs.mode==='system')apply()};if(media.addEventListener)media.addEventListener('change',change);else if(media.addListener)media.addListener(change)}
apply();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});
})();