/* TALK INSIGHT — Jubilee Glass theme engine */
(function(){
'use strict';
const KEY='tiAppearancePreferencesV1',defaults={theme:'jubilee',mode:'system'};
let prefs={...defaults};
try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');if(saved&&typeof saved==='object')prefs={theme:saved.theme==='white'?'white':'jubilee',mode:['system','light','dark'].includes(saved.mode)?saved.mode:'system'}}catch(e){}
const media=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
const css=`
:root{
 --ti-page:#eef3fa;--ti-surface:rgba(255,255,255,.78);--ti-surface-strong:rgba(255,255,255,.96);
 --ti-text:#1b304a;--ti-muted-text:#52677f;--ti-edge:rgba(118,151,190,.20);
 --ti-accent:#245da8;--ti-accent-strong:#17447f;--ti-accent-soft:rgba(55,111,190,.12);
 --ti-glow:rgba(55,111,190,.13);color-scheme:light
}
html[data-ti-theme="white"]{
 --ti-page:#f2f4f8;--ti-accent:#526b8c;--ti-accent-strong:#354d6d;
 --ti-accent-soft:rgba(92,119,154,.12);--ti-glow:rgba(125,148,178,.11)
}
html[data-ti-mode="dark"]{
 --ti-page:#0b1727;--ti-surface:rgba(20,37,58,.94);--ti-surface-strong:rgba(25,45,68,.98);
 --ti-text:#f3f6fc;--ti-muted-text:#c3cfdf;--ti-edge:rgba(177,201,230,.23);
 --ti-accent:#9bc5f5;--ti-accent-strong:#b7d6fb;--ti-accent-soft:rgba(111,164,225,.17);
 --ti-glow:rgba(68,125,190,.18);color-scheme:dark
}
html[data-ti-theme="white"][data-ti-mode="dark"]{
 --ti-page:#111a27;--ti-surface:rgba(29,42,59,.96);--ti-surface-strong:rgba(36,51,70,.99);
 --ti-text:#f6f8fc;--ti-muted-text:#d0d9e5;--ti-edge:rgba(211,224,241,.24);
 --ti-accent:#c5d8ef;--ti-accent-strong:#e0ebf8;--ti-accent-soft:rgba(184,205,232,.16);
 --ti-glow:rgba(113,139,172,.16)
}
body{
 color:var(--ti-text)!important;background-color:var(--ti-page)!important;
 background-image:
  radial-gradient(ellipse 70% 32% at 50% 0%,rgba(99,151,213,.15),transparent 100%),
  linear-gradient(180deg,#f4f7fb 0%,var(--ti-page) 34%,var(--ti-page) 70%,#edf2f8 100%)!important;
 background-attachment:fixed!important
}
html[data-ti-mode="dark"] body{
 background-image:
  radial-gradient(ellipse 76% 34% at 50% 0%,rgba(45,91,146,.22),transparent 100%),
  linear-gradient(180deg,#102039 0%,var(--ti-page) 36%,var(--ti-page) 72%,#0a1524 100%)!important
}
html[data-ti-theme="white"] body{
 background-image:
  radial-gradient(ellipse 72% 32% at 50% 0%,rgba(150,169,198,.14),transparent 100%),
  linear-gradient(180deg,#f8f9fb 0%,var(--ti-page) 38%,var(--ti-page) 72%,#eef1f5 100%)!important
}
html[data-ti-theme="white"][data-ti-mode="dark"] body{
 background-image:
  radial-gradient(ellipse 72% 32% at 50% 0%,rgba(101,125,157,.18),transparent 100%),
  linear-gradient(180deg,#1a293c 0%,var(--ti-page) 38%,var(--ti-page) 72%,#0e1724 100%)!important
}
/* Glass surfaces: quiet edges, with a soft gradient only around the perimeter. */
.glass,.panel,.settings-card,.feedback,.mode-card,.hero,.item,.card,main.wrap>section,.wrap>section{
 color:var(--ti-text)!important;border:1px solid transparent!important;
 background:
  linear-gradient(var(--ti-surface),var(--ti-surface)) padding-box,
  linear-gradient(135deg,rgba(142,184,231,.46),var(--ti-edge) 42%,rgba(255,255,255,.12) 72%,rgba(103,150,207,.30)) border-box!important;
 backdrop-filter:blur(18px) saturate(125%);-webkit-backdrop-filter:blur(18px) saturate(125%);
 box-shadow:0 12px 32px rgba(16,42,74,.07),inset 0 1px rgba(255,255,255,.38)!important
}
html[data-ti-mode="dark"] .glass,html[data-ti-mode="dark"] .panel,
html[data-ti-mode="dark"] .settings-card,html[data-ti-mode="dark"] .feedback,
html[data-ti-mode="dark"] .mode-card,html[data-ti-mode="dark"] .hero,
html[data-ti-mode="dark"] .item,html[data-ti-mode="dark"] .card,
html[data-ti-mode="dark"] main.wrap>section,html[data-ti-mode="dark"] .wrap>section{
 background:
  linear-gradient(var(--ti-surface),var(--ti-surface)) padding-box,
  linear-gradient(135deg,rgba(111,164,225,.38),rgba(177,201,230,.17) 48%,rgba(12,28,48,.20)) border-box!important;
 box-shadow:0 14px 34px rgba(0,0,0,.20),inset 0 1px rgba(222,237,255,.06)!important
}
h1,h2,h3,h4,strong,b,.heading,.name,.settings-head h2,.settings-card h3,.feedback h3,.topic h3,.brand strong,.field label,.settings-label,.ti-theme-label{color:var(--ti-text)!important}
p,.hint,.desc,.lead,.settings-card>p,.feedback p,.feedback li,.topic p,.hero p,.brand small,.field label,.stat span,.rank,.rec-label,.empty{color:var(--ti-muted-text)!important}
a{color:var(--ti-accent)}
button,.softbtn,.nav a,select,input,textarea{border-color:var(--ti-edge)}
button.primary,.primary,.mode-card-action{
 background:linear-gradient(120deg,var(--ti-accent),var(--ti-accent-strong))!important;color:#fff!important
}
html[data-ti-mode="dark"] input,html[data-ti-mode="dark"] select,html[data-ti-mode="dark"] textarea,
html[data-ti-mode="dark"] .field input,html[data-ti-mode="dark"] .field select{
 background:#10243a!important;color:#f4f7fc!important;border-color:#647d9d!important
}
html[data-ti-mode="dark"] input::placeholder,html[data-ti-mode="dark"] textarea::placeholder{color:#b4c2d4!important}
html[data-ti-mode="dark"] .tab,html[data-ti-mode="dark"] .softbtn,html[data-ti-mode="dark"] .speaker,
html[data-ti-mode="dark"] .toggle,html[data-ti-mode="dark"] .say,html[data-ti-mode="dark"] .ti-theme-choice{
 background:#1b304a!important;color:#f1f6fd!important;border-color:#647d9d!important
}
html[data-ti-mode="dark"] .tab.active,html[data-ti-mode="dark"] .speaker.active,html[data-ti-mode="dark"] .say.playing{
 background:#315b8d!important;color:#fff!important;border-color:#a4c9f4!important
}
html[data-ti-mode="dark"] .topic,html[data-ti-mode="dark"] .transcript,html[data-ti-mode="dark"] .stat,
html[data-ti-mode="dark"] .config,html[data-ti-mode="dark"] .record-ring{
 background:#1a304a!important;border-color:#647d9d!important;color:#f3f6fc!important
}
html[data-ti-mode="dark"] .feedback p,html[data-ti-mode="dark"] .feedback li,html[data-ti-mode="dark"] .turn,
html[data-ti-mode="dark"] .turn b,html[data-ti-mode="dark"] .score small{color:#dce6f2!important}
html[data-ti-mode="dark"] .score,html[data-ti-mode="dark"] .stat b,html[data-ti-mode="dark"] .timer,
html[data-ti-mode="dark"] .rank{color:#b9d8ff!important}
html[data-ti-mode="dark"] .livepill{background:#173c3b!important;color:#c6f4e9!important;border-color:#57958a!important}
.ti-theme-card .ti-theme-group{display:grid;gap:9px;margin-top:15px}
.ti-theme-label{display:block;font-size:11px;font-weight:800;letter-spacing:.04em;color:var(--ti-muted-text)}
.ti-theme-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.ti-theme-choice{display:flex;align-items:center;gap:10px;text-align:left;padding:12px;border:1px solid var(--ti-edge);border-radius:14px;background:var(--ti-surface-strong);color:var(--ti-text);cursor:pointer;min-width:0}
.ti-theme-choice[aria-pressed="true"]{border:2px solid var(--ti-accent);background:var(--ti-accent-soft);box-shadow:0 0 0 3px var(--ti-glow)}
.ti-theme-choice b{display:block;font-size:11px;color:var(--ti-text)}
.ti-theme-choice small{display:block;font-size:9px;color:var(--ti-muted-text);margin-top:3px}
.ti-theme-swatch{width:32px;height:32px;flex:none;border-radius:10px;border:1px solid rgba(100,130,165,.25)}
.ti-swatch-jubilee{background:linear-gradient(135deg,#071a3b,#2869c7,#b9d9ff)}
.ti-swatch-white{background:linear-gradient(135deg,#fff,#edf2f8,#aabbd0)}
.ti-theme-card select{width:100%;max-width:100%;padding:11px 12px;border-radius:12px;background:var(--ti-surface-strong);color:var(--ti-text);border:1px solid var(--ti-edge)}
.ti-theme-note{font-size:10px!important;margin:0!important;color:var(--ti-muted-text)!important}
:where(a,button,input,select,textarea,[role="button"],[tabindex]):focus-visible{outline:3px solid var(--ti-accent)!important;outline-offset:3px!important;box-shadow:0 0 0 5px var(--ti-glow)!important}
::selection{background:var(--ti-accent-soft);color:var(--ti-text)}
button:disabled,[aria-disabled="true"]{opacity:.6;cursor:not-allowed}
@media(max-width:520px){.ti-theme-choices{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
@media(forced-colors:active){.ti-theme-choice,.ti-theme-card select{border:1px solid ButtonText!important}.ti-theme-choice[aria-pressed="true"]{outline:2px solid Highlight!important}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.glass,.panel,.settings-card,.feedback,.mode-card,.hero,.item,.card,main.wrap>section,.wrap>section{background:var(--ti-surface-strong)!important}}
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