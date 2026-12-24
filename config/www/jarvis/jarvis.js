// Jarvis — tableau de bord Home Assistant (interface en français, anglais en option)
// Adaptation d'« Aura domu » v0.12.1 : https://github.com/krystianokris/aura-domu · licence MIT · (c) 2026 krystianokris
// Fichier généré par jarvis_src/build_jarvis.py : ne pas modifier à la main.
const AURA_CSS = `
:host{display:block;font:400 14px/1.45 'Inter Tight',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none;padding:0;text-align:inherit}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
button:disabled{opacity:.45;cursor:default}
h1,h2,h3,p{margin:0}
svg{display:block}
button svg{flex:none}
[hidden]{display:none!important}
.aura{
  --base:#e8ebef;--high:#f6f8fa;--low:#e2e6eb;--edge:#ffffffb2;--glint:#ffffffba;--lift:#ffffffd9;--drop:#21314935;--inset:#26384e24;--tint:#f5cdb7;
  --ink:#20252a;--muted:#59636b;--symbol:#8e989b;--accent:#9d4935;--hot:#e68768;--wash:#fbe6dc;--aqua:#4f8a78;--good:#2f7f55;--warn:#a2670f;--bad:#b33c35;
  --convex:linear-gradient(145deg,var(--high),var(--low));--concave:linear-gradient(145deg,var(--low),var(--high));
  --raised:-7px -7px 15px var(--lift),8px 10px 18px var(--drop),inset 0 1px 0 var(--edge);
  --raised-sm:-4px -4px 9px var(--lift),5px 6px 12px var(--drop),inset 0 1px 0 var(--edge);
  --raised-xs:-2px -2px 5px var(--lift),3px 3px 6px var(--drop);
  --sunken:inset 6px 7px 14px var(--inset),inset -5px -5px 12px var(--lift);
  --sunken-sm:inset 3px 4px 8px var(--inset),inset -3px -3px 7px var(--lift);
  color-scheme:light;min-height:100vh;background:var(--base);color:var(--ink);padding:0 max(20px,calc((100% - 1192px)/2)) 48px;transition:background .4s,color .4s}
.aura[data-theme=dark]{color-scheme:dark;
  --base:#15181e;--high:#242932;--low:#191d24;--edge:#ffffff13;--glint:#ffffff1c;--lift:#ffffff0c;--drop:#0009;--inset:#0008;--tint:#7d4638;
  --ink:#eef0f2;--muted:#a8b1b5;--symbol:#7b878d;--accent:#f6ab8e;--hot:#f29a7c;--wash:#412e2c;--aqua:#a1c6b8;--good:#6fcf9b;--warn:#e9b45a;--bad:#ff9a90}
.tile,.entity,.quiet,.theme,.state-chip,.preset,.round,.mini,.toggle,.activity button,.arrow,.label svg,.entity-icon{background:var(--convex);border:1px solid var(--edge)}
.tile{box-shadow:var(--raised)}
.entity,.activity button{box-shadow:var(--raised-sm)}
.quiet,.theme,.state-chip,.preset,.round,.mini,.toggle,.arrow,.label svg,.entity-icon{box-shadow:var(--raised-xs)}
.quiet:active,.theme:active,.preset:active,.round:active,.mini:active,.toggle:active,.arrow:active,.activity button:active{box-shadow:var(--sunken-sm)}
.preset[aria-pressed=true],.toggle[aria-pressed=true]{background:var(--concave);border-color:transparent;color:var(--accent);box-shadow:var(--sunken-sm),inset 0 0 0 1px color-mix(in srgb,var(--hot) 32%,transparent)}
.search,.filter{border:1px solid transparent;background:var(--concave);box-shadow:var(--sunken-sm);border-radius:14px;min-height:44px;padding:0 14px}
.top{min-height:75px;display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:12px}
.brand{display:flex;align-items:center;gap:10px;white-space:nowrap;font-weight:600;letter-spacing:-.025em;font-size:18px}
.brand-mark{width:27px;height:27px;border:1px solid var(--symbol);border-radius:50%;position:relative;transform:rotate(-33deg)}
.brand-mark::before{content:'';position:absolute;inset:6px -3px;border:1px solid var(--symbol);border-radius:50%;transform:rotate(-12deg)}
.brand-mark::after{content:'';position:absolute;left:19px;top:5px;width:8px;height:8px;border-radius:50%;background:var(--hot);border:2px solid var(--base)}
.nav{display:flex;gap:4px;padding:4px;border-radius:999px;background:var(--low);box-shadow:var(--sunken-sm)}
.nav button{padding:8px 17px;border-radius:999px;color:var(--muted);min-height:38px;border:1px solid transparent;transition:color .2s,background .2s,box-shadow .2s}
.nav button:hover{color:var(--ink)}
.nav [aria-current=page]{color:var(--ink);background:var(--convex);border-color:var(--edge);box-shadow:var(--raised-xs)}
.top-right{display:flex;align-items:center;gap:12px}
.connection{color:var(--muted);white-space:nowrap;font-size:12px}
.led{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--hot);margin-right:6px}
.connection[data-offline] .led{background:var(--symbol)}
.theme{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;color:var(--muted)}
.theme svg{width:17px;height:17px}
.quiet{border-radius:999px;padding:7px 13px;min-height:34px;font-size:12px;color:var(--ink);white-space:nowrap}
.quiet:hover,.theme:hover{color:var(--accent)}
.reset{color:var(--muted);padding:8px 12px;border-radius:999px}
.reset:hover{color:var(--ink)}
.stage{--signal:#a43e2c;--signal-glow:#f9bb952d;--orb-hue:30;--orb-tempo:6s;position:relative;isolation:isolate;display:grid;grid-template-columns:.87fr 1.13fr;min-height:379px;border-radius:33px;overflow:hidden;background:var(--concave);box-shadow:inset 8px 10px 23px var(--inset),inset -8px -9px 22px var(--lift)}
.aura[data-theme=dark] .stage{--signal:#ffd0b8;--signal-glow:#f9bb9526}
.stage[data-kind=laundry]{--signal:#227a63;--signal-glow:#7acdb73d}
.stage[data-kind=energy]{--signal:#925915;--signal-glow:#e7aa5343}
.stage[data-kind=alert]{--signal:#b33c35;--signal-glow:#ee6a6040}
.aura[data-theme=dark] .stage[data-kind=laundry]{--signal:#b7efdc}
.aura[data-theme=dark] .stage[data-kind=energy]{--signal:#fadcaa}
.aura[data-theme=dark] .stage[data-kind=alert]{--signal:#ffb1a9}
.stage::before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 75% 53%,var(--signal-glow),transparent 54%)}
.stage-copy{position:relative;z-index:2;padding:34px 0 68px 41px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-width:0}
.stage-copy.is-event{animation:rise .45s ease both}
.date{font-size:11px;color:var(--muted);letter-spacing:.12em;text-transform:uppercase;display:flex;align-items:center;gap:9px}
.date::before{content:'';width:21px;height:1px;background:var(--signal);box-shadow:0 0 12px var(--signal)}
.clock{font-size:clamp(65px,9.3vw,109px);font-weight:300;letter-spacing:-.09em;line-height:1.04;font-variant-numeric:tabular-nums;margin:5px 0 4px}
.stage-copy.is-event .clock{display:none}
.headline{font-size:clamp(27px,4vw,50px);font-weight:420;letter-spacing:-.06em;line-height:1.1;max-width:17ch;overflow-wrap:anywhere}
.stage-copy:not(.is-event) .headline{font-size:clamp(23px,3vw,33px);letter-spacing:-.04em}
.stage-copy.is-event .headline{margin-top:12px}
#summary{display:flex;flex-wrap:wrap;gap:7px;margin-top:13px;color:var(--muted);min-height:1.45em}
.state-chip{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:5px 9px;font-size:11px;color:var(--ink)}
.state-chip svg{width:13px;height:13px;color:var(--signal)}
.stage-foot{position:absolute;inset:auto 20px 0 41px;min-height:45px;display:flex;align-items:center;gap:10px;z-index:3;color:var(--muted);font-size:12px;border-top:1px solid color-mix(in srgb,var(--muted) 19%,transparent);pointer-events:none}
.stage-foot button{pointer-events:auto;margin-left:auto;min-height:31px;padding:5px 11px}
.weather{display:flex;align-items:center;gap:8px}
.weather svg{width:16px;height:16px;color:var(--signal)}
.weather:empty{display:none}
.orb-zone{position:relative;display:grid;place-items:center;min-height:377px;margin-right:10px;isolation:isolate}
.orbit{position:absolute;width:min(93%,424px);aspect-ratio:1;pointer-events:none;overflow:visible;color:var(--muted);opacity:.59;transform:rotate(-14deg);transition:transform .8s cubic-bezier(.2,.75,.2,1),opacity .55s}
.stage[data-awake=true] .orbit{transform:rotate(19deg) scale(1.07);opacity:.28}
.orbit .track{stroke-dasharray:3 5;opacity:.62}
.orbit .trace{stroke:var(--signal);stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .9s .15s}
.stage[data-awake=true] .trace{stroke-dashoffset:0}
.orbit .point{fill:var(--hot);stroke:none;transform-origin:180px 180px;animation:orbit 28s linear infinite;filter:drop-shadow(0 0 4px var(--hot))}
.orbit .point.secondary{animation-direction:reverse;animation-duration:45s}
.ring-calibration{transform-origin:180px 180px;animation:orbit 88s linear infinite}
.room-signal{fill:var(--muted);stroke:none;opacity:.55;transition:fill .5s,opacity .5s}
.room-signal.active{fill:var(--hot);opacity:1;filter:drop-shadow(0 0 3px var(--hot))}
.orbit-halo{position:absolute;width:min(93%,424px);aspect-ratio:1;border-radius:50%;pointer-events:none;z-index:-1;background:radial-gradient(ellipse,hsl(var(--orb-hue) 78% 63% / .3) 0,transparent 64%);animation:halo var(--orb-tempo) ease-in-out infinite;transition:background 1.2s}
.orb-contact{position:absolute;left:50%;top:74%;width:clamp(66px,12vw,145px);height:21px;transform:translateX(-50%);background:radial-gradient(closest-side,var(--drop),transparent);filter:blur(4px);animation:contact var(--orb-tempo) ease-in-out infinite;pointer-events:none;transition:opacity .4s}
.stage[data-awake=true] .orb-contact{opacity:0;animation:none}
.orb{--orb-x:0;--orb-y:0;--orb-size:1;position:relative;z-index:2;width:clamp(115px,18vw,207px);aspect-ratio:1;border-radius:50%;
  background:radial-gradient(ellipse at 32% 21%,#fffffff5,transparent 30%),radial-gradient(ellipse at 71% 78%,hsl(var(--orb-hue) 80% 72% / .5),transparent 40%),radial-gradient(circle at 35% 28%,hsl(var(--orb-hue) 47% 96%),hsl(var(--orb-hue) 23% 85%) 46%,hsl(var(--orb-hue) 22% 63%) 90%);
  box-shadow:inset -13px -16px 30px #4b566348,inset 8px 11px 20px #fff9,inset 0 0 0 1px #fff8,0 23px 34px -22px var(--drop);
  transform:translate(var(--orb-x),var(--orb-y)) scale(var(--orb-size));transition:transform .9s cubic-bezier(.19,1,.22,1),filter .5s,background 1.2s;animation:float var(--orb-tempo) ease-in-out infinite}
.aura[data-theme=dark] .orb{background:radial-gradient(ellipse at 34% 23%,#f7f8ffe8,transparent 28%),radial-gradient(ellipse at 73% 78%,hsl(var(--orb-hue) 75% 70% / .5),transparent 41%),radial-gradient(circle at 35% 29%,hsl(var(--orb-hue) 29% 83%),hsl(var(--orb-hue) 18% 49%) 54%,hsl(var(--orb-hue) 19% 28%) 88%);box-shadow:inset -13px -15px 30px #070c17a8,inset 9px 10px 15px #fff4,0 28px 38px -21px #000}
.orb::before,.orb::after{content:'';position:absolute;border-radius:50%;pointer-events:none;border:1px solid transparent}
.orb::before{inset:6% 10% 16% 6%;border-top-color:#fff9;border-left-color:#fff4;transform:rotate(-14deg)}
.orb::after{inset:8% 4% 2% 20%;border-bottom-color:#ffead777;border-right-color:#e8e5d850;transform:rotate(15deg)}
.orb:hover{--orb-size:1.05;filter:brightness(1.06)}
.stage[data-mood=alert] .orb{outline:1px solid var(--bad);outline-offset:12px}
.stage[data-mood=night] .orb{filter:brightness(.82) saturate(.7)}
.stage[data-awake=true] .orb{--orb-x:-83%;--orb-y:38%;--orb-size:.24;animation:glow 2s ease-in-out infinite;outline:1px solid var(--signal);outline-offset:12px}
.orb-caption{position:absolute;bottom:55px;left:0;right:0;text-align:center;color:var(--muted);font-size:11px;letter-spacing:.06em;pointer-events:none;transition:opacity .3s}
.stage[data-mood=alert] .orb-caption{color:var(--bad);font-weight:600}
.stage[data-awake=true] .orb-caption{opacity:0}
.scene{position:absolute;inset:7% 8% 12%;display:grid;place-items:center;color:var(--signal);z-index:1;pointer-events:none}
.scene svg{grid-area:1/1;width:min(100%,340px);height:auto;visibility:hidden;opacity:0;transform:scale(.78) translateX(12px);overflow:visible}
.scene :is(path,circle,rect,line,polyline){vector-effect:non-scaling-stroke}
.stage[data-kind=bell] .scene-bell,.stage[data-kind=laundry] .scene-laundry,.stage[data-kind=energy] .scene-energy,.stage[data-kind=alert] .scene-alert,.stage[data-kind=status] .scene-status{visibility:visible;animation:reveal .55s .14s cubic-bezier(.2,.7,.3,1) both}
.scene .beam{stroke-dasharray:1;stroke-dashoffset:1}
.stage[data-awake=true] .scene .beam{animation:ink .9s .32s ease-out both}
.stage[data-kind=bell] .bell-wave{transform-origin:170px 108px;animation:wave 2.4s .35s ease-out infinite}
.stage[data-kind=alert] .bell-wave{transform-origin:170px 108px;animation:wave 1.65s ease-out infinite}
.stage[data-kind=laundry] .drum{transform-origin:170px 110px;animation:orbit 6s .2s linear infinite}
.stage[data-kind=energy] .current{stroke-dasharray:5 7;animation:current 1.25s linear infinite}
.stage[data-kind=status] .status-dot{animation:glow 2.1s ease-in-out infinite}
.close-x{display:none;position:absolute;top:8px;right:8px;z-index:5;width:44px;height:44px;place-items:center;font-size:20px;line-height:1;color:var(--ink)}
.close-x::before{content:'';position:absolute;inset:6px;border-radius:50%;z-index:-1;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs)}
.close-x:active::before{box-shadow:var(--sunken-sm)}
.signal-progress{position:absolute;inset:auto 0 0;height:2px;background:var(--signal);z-index:4;transform-origin:left;opacity:.7;pointer-events:none}
.signal-progress.run{animation:shrink 12s linear both}
.presets{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.preset{display:inline-flex;align-items:center;gap:9px;padding:11px 17px 11px 13px;border-radius:17px;font-weight:500;color:var(--ink);transition:box-shadow .25s,background .25s,color .25s}
.preset svg{width:18px;height:18px;color:var(--muted);transition:color .25s}
.preset[aria-pressed=true] svg{color:var(--accent)}
.section{margin-top:26px}
.section-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px}
.section-head h2{font-weight:500;font-size:29px;letter-spacing:-.055em}
.overview,.rooms{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:17px;padding:3px 0 10px}
.tile{--tilt-x:0deg;--tilt-y:0deg;position:relative;isolation:isolate;overflow:hidden;text-align:left;min-width:0;border-radius:24px;padding:17px 19px 19px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:10px;color:var(--ink);transition:transform .24s ease,box-shadow .24s ease,background .3s}
.overview .tile{min-height:206px}
.card[data-card]{cursor:pointer}
.tile::after{content:'';position:absolute;inset:0;z-index:-2;pointer-events:none;background:radial-gradient(ellipse at var(--light-x,20%) var(--light-y,8%),var(--glint),transparent 56%);opacity:0;transition:opacity .27s}
@media(hover:hover) and (pointer:fine){.tile:hover{transform:perspective(780px) translateY(-2px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y))}.tile:hover::after{opacity:1}}
button.tile:active,.tile:has(> .room-hit:active){transform:scale(.982)}
.label{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:550;letter-spacing:.015em;position:relative;z-index:1;pointer-events:none;max-width:calc(100% - 34px)}
.label svg{width:29px;height:29px;padding:6px;border-radius:50%;color:var(--muted);transition:color .3s,box-shadow .3s}
.tile.active .label svg{color:var(--accent)}
.arrow{position:absolute;top:13px;right:13px;z-index:2;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;color:var(--symbol);transition:transform .25s,color .25s}
.arrow svg{width:13px;height:13px}
.tile:hover .arrow{transform:rotate(-25deg);color:var(--accent)}
.value{display:block;font-weight:450;font-size:clamp(24px,2.9vw,36px);letter-spacing:-.065em;line-height:1.05;font-variant-numeric:tabular-nums}
.tile small{display:block;color:var(--muted);font-size:11px;margin-top:5px}
.tile-art{position:absolute;right:0;bottom:0;width:134px;height:94px;color:var(--symbol);opacity:.48;z-index:-1;mask-image:linear-gradient(120deg,transparent 3%,#000 53%);transition:transform .45s,opacity .25s;pointer-events:none}
.tile:hover .tile-art{transform:translate(-3px,-3px) scale(1.06);opacity:.75}
.tile:hover .drawing{stroke-dasharray:1;animation:ink .7s ease both}
.tile.active .tile-art{color:var(--hot);opacity:.8}
.active-mark{fill:transparent;stroke:currentColor}.tile.active .active-mark{fill:var(--hot);stroke:none}
.card-body{position:relative;z-index:1;width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:9px;flex:1;justify-content:flex-end}
.tags{display:flex;flex-wrap:wrap;gap:5px}
.tag{font-size:11px;padding:3px 9px;border-radius:999px;background:var(--wash);color:var(--accent)}
.mini{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 13px;border-radius:13px;font-size:12px;font-weight:500;color:var(--ink)}
.mini svg{width:14px;height:14px}
.climate-row{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%}
.dial{position:relative;width:118px;height:100px;flex:none}
.dial svg{width:100%;height:100%;overflow:visible}
.dial .trk{stroke:color-mix(in srgb,var(--muted) 24%,transparent)}
.dial .val{transition:stroke-dashoffset .6s cubic-bezier(.3,1.2,.5,1)}
.dial .knob{fill:var(--high);stroke:var(--hot);stroke-width:2;transform-box:view-box;transform-origin:59px 59px;transition:transform .5s cubic-bezier(.3,1.3,.5,1);filter:drop-shadow(0 2px 3px var(--drop))}
.dial .mid{position:absolute;inset:31px 0 auto;text-align:center;line-height:1.15}
.dial .mid b{display:block;font-size:26px;font-weight:420;letter-spacing:-.06em;font-variant-numeric:tabular-nums}
.dial .mid span{font-size:10.5px;color:var(--muted)}
.round{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;font-size:18px;line-height:1;color:var(--ink);flex:none}
.spark{width:100%;height:56px;overflow:visible}
.spark .line{fill:none;stroke:var(--hot);stroke-width:1.6;vector-effect:non-scaling-stroke}
.price{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:500}
.price i{width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 8px currentColor}
.room{min-height:116px;padding:15px 16px}
.room > span:not(.arrow){position:relative;z-index:1;pointer-events:none}
.room .value{font-size:15px;letter-spacing:-.025em;font-weight:500}
.room .tile-art{width:115px;height:85px;mask-image:linear-gradient(115deg,transparent 3%,#000 48%)}
.room .architect{opacity:.45}
.room-glow{fill:currentColor;stroke:none;opacity:0}
.room.active{background:radial-gradient(ellipse at 97% 100%,color-mix(in srgb,var(--tint) 55%,transparent),transparent 65%),var(--concave);border-color:transparent;box-shadow:var(--sunken),inset 0 0 0 1px color-mix(in srgb,var(--hot) 26%,transparent)}
.room.active .label svg{color:var(--accent)}
.room.active .room-glow{opacity:.85;animation:room-glow 5.5s ease-in-out infinite}
.room.active .value{color:var(--accent)}
.room-hit{position:absolute;inset:0;border-radius:inherit;z-index:0}
.room .label{max-width:calc(100% - 54px)}
.bulb{position:absolute;top:9px;right:9px;z-index:2;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;color:var(--muted);background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);transition:color .25s,box-shadow .25s,background .25s}
.bulb svg{width:19px;height:19px}
.bulb:hover{color:var(--accent)}
.bulb:active{box-shadow:var(--sunken-sm)}
.bulb[aria-pressed=true]{color:var(--accent);background:var(--concave);border-color:transparent;box-shadow:var(--sunken-sm),0 0 16px -2px color-mix(in srgb,var(--hot) 55%,transparent)}
.tile small.warn{color:var(--warn);font-weight:500}
.room-hit:focus-visible{outline-offset:-4px}
.ignite::before{content:'';position:absolute;left:var(--cx,50%);top:var(--cy,50%);width:12px;height:12px;margin:-6px;border-radius:50%;background:var(--hot);opacity:.42;animation:ignite .8s ease-out forwards;pointer-events:none;z-index:-1}
.activity{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.activity button{display:flex;align-items:center;gap:9px;padding:9px 13px;border-radius:15px;min-height:46px}
.entry{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.activity time{color:var(--muted);font-size:11px;white-space:nowrap}
.inner{animation:rise .3s ease both}
.page-title{font-size:clamp(31px,5vw,51px);font-weight:400;letter-spacing:-.075em;line-height:1.05;margin:12px 0 10px}
.intro{color:var(--muted);margin-bottom:17px}
.room-banner{position:relative;isolation:isolate;overflow:hidden;border-radius:26px;background:var(--concave);box-shadow:var(--sunken);min-height:136px;padding:20px 200px 20px 24px;margin:12px 0 16px}
.room-banner .page-title{margin:6px 0 8px}
.room-banner p{color:var(--muted);font-size:13px}
.room-banner .tile-art{width:184px;height:136px;right:12px;opacity:.7;color:var(--aqua);mask-image:none}
.room-banner .drawing{stroke-dasharray:1;animation:ink .85s ease both}
.room-banner .room-glow,.room-banner .active-mark{display:none}
.filters{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:16px 0}
.search{flex:1 0 220px;max-width:100%}
.result-count{color:var(--muted);font-size:12px;margin:0 0 12px}
.entity-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.cams{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:15px}.tile.cam{padding:0;aspect-ratio:16/9;min-height:0;justify-content:flex-end;cursor:pointer;font:inherit}.cam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}.cam-off{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:8px;color:var(--muted);font-size:13px}.cam-off svg{width:26px;height:26px;opacity:.6}.cam-label{position:relative;z-index:1;width:100%;display:flex;align-items:center;gap:8px;padding:28px 16px 13px;color:#fff;font-weight:600;font-size:14px;background:linear-gradient(transparent,#000a)}.cam-label svg{width:16px;height:16px;flex:none}.cam-label small{margin-left:auto;font-weight:500;font-size:12px;color:#fff;opacity:.9}.cam[data-alert=true] .cam-label small{color:#ffb39b;opacity:1}.cam:not(:has(img)) .cam-label,.cam:not(:has(img)) .cam-label small{color:var(--ink);background:none}
.entity{min-height:72px;border-radius:18px;display:flex;align-items:center;min-width:0;overflow:hidden;transition:background .3s,box-shadow .3s}
.entity[data-on=true]{background:linear-gradient(90deg,var(--wash),transparent 60%),var(--convex)}
.entity-main{display:flex;align-items:center;gap:11px;text-align:left;padding:9px 11px;flex:1;min-width:0;min-height:70px}
.entity-main:focus-visible,.toggle:focus-visible{outline-offset:-3px}
.entity-icon{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:11px;color:var(--muted)}
.entity-icon svg{width:17px;height:17px}
.entity[data-on=true] .entity-icon{color:var(--accent)}
.entity-text{min-width:0;flex:1}
.entity-name,.entity-state{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.entity-name{font-weight:550;font-size:13px}
.entity-state{color:var(--muted);font-size:12px;margin-top:3px}
.toggle{display:grid;place-items:center;width:41px;height:41px;margin-right:12px;flex:none;border-radius:50%;color:var(--muted)}
.toggle svg{width:17px;height:17px}
.more{margin-top:16px}
.empty{border:1px dashed color-mix(in srgb,var(--muted) 35%,transparent);border-radius:16px;padding:20px;color:var(--muted)}
.toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:20;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised);border-radius:14px;padding:11px 16px;width:max-content;max-width:90vw;animation:rise .3s ease both}
.demo-dialog{max-width:min(440px,calc(100vw - 30px));border:1px solid var(--edge);border-radius:22px;background:var(--convex);box-shadow:var(--raised);color:var(--ink);padding:20px}
.demo-dialog::backdrop{background:#16192470}
.demo-dialog p{color:var(--muted);margin:8px 0 17px}
.room .note{display:block;color:var(--muted);font-size:11px;margin-top:5px;max-width:24ch}
.room-banner .chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.room-banner .back{margin-bottom:6px}
.block{margin-top:22px}
.block-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.block-head h2{display:flex;align-items:center;gap:9px;font-weight:500;font-size:21px;letter-spacing:-.04em}
.block-head h2 svg{width:20px;height:20px;color:var(--accent)}
.block-head .count{color:var(--muted);font-size:12px;font-weight:400;letter-spacing:0}
.entity-extra{display:flex;align-items:center;gap:6px;margin-right:12px;flex:none}
.entity-extra .round{width:34px;height:34px;font-size:13px}
.entity-extra .round svg{width:14px;height:14px}
.entity.has-dim{flex-wrap:wrap}
.dim{flex:1 0 100%;margin:0 14px 12px;accent-color:var(--hot);height:22px}
.cover-tile{min-height:214px;justify-content:flex-start}
.cover-tile .card-body{justify-content:flex-start;gap:8px}
.cover-art{position:absolute;right:12px;top:12px;width:92px;height:92px;color:var(--symbol);opacity:.55;z-index:-1;transition:color .3s,opacity .3s}
.cover-tile.active .cover-art{color:var(--hot);opacity:.85}
.cover-tile[data-warn=true]{background:linear-gradient(90deg,color-mix(in srgb,var(--bad) 16%,transparent),transparent 60%),var(--convex)}
.cover-tile[data-warn=true] .cover-art,.cover-tile .warn{color:var(--bad)}
.cover-state{font-size:clamp(22px,2.6vw,30px);margin-top:46px}
.cover-led{fill:var(--accent);stroke:none;animation:coverBlink 1s ease-in-out infinite}
@keyframes coverBlink{50%{opacity:.2}}
.room-ind{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px;position:relative;z-index:1;pointer-events:none;max-width:calc(100% - 8px)}
.ri{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:500;letter-spacing:.01em;padding:3px 8px 3px 7px;border-radius:10px;background:var(--concave);box-shadow:var(--sunken-sm);color:var(--muted);white-space:nowrap}
.ri i{width:6px;height:6px;border-radius:50%;background:currentColor;flex:none}
.ri-heat{color:var(--hot)}.ri-heat i{animation:riPulse 1.6s ease-in-out infinite}
.ri-ok{color:var(--good)}
.ri-warm{color:var(--warn)}
.ri-cold{color:var(--aqua)}
.ri-cover.open,.ri-roof.open{color:var(--ink)}
.ri-cover:not(.open) i,.ri-roof:not(.open) i{background:transparent;box-shadow:inset 0 0 0 1.3px currentColor}
.ri-roof.rain{color:var(--bad)}
.ri.moving i{animation:riPulse .8s ease-in-out infinite}
@keyframes riPulse{50%{opacity:.25}}
.boiler.pumping .boiler-art .flow{stroke:var(--aqua);opacity:1;animation:current 1.4s linear infinite}
.boiler.pumping.heating .boiler-art .flow{stroke:var(--hot);animation-duration:1s}
.boiler.pumping .boiler-art .pump{animation:orbit 1.4s linear infinite;transform-box:fill-box;transform-origin:center;stroke:var(--aqua)}
.boiler.pumping.heating .boiler-art .pump{stroke:var(--hot)}
.heat-room.flow.cool::before{background:linear-gradient(var(--aqua),transparent 45%,var(--aqua));background-size:100% 200%;box-shadow:0 0 8px color-mix(in srgb,var(--aqua) 55%,transparent)}
.heat-room.flow.cool .heat-note{color:var(--aqua)}
.heat-left{display:grid;gap:17px;align-content:start}
.dhw{justify-content:flex-start}
.dhw .card-body{justify-content:flex-start}
.dhw-art{width:100%;max-width:190px;height:auto;color:var(--symbol);margin:2px auto 0;overflow:visible}
.dhw-hot{stop-color:var(--hot);stop-opacity:.55}
.dhw-cold{stop-color:var(--aqua);stop-opacity:.35}
.dhw-in{stroke:var(--aqua);opacity:.75}
.dhw-out{stroke:var(--hot);opacity:.75}
.dhw-loop{stroke-dasharray:4 7;opacity:.45}
.dhw-mercury{stroke:var(--hot)}
.dhw.charging .dhw-loop{stroke:var(--hot);opacity:1;animation:current 1s linear infinite}
.dhw.charging .dhw-coil{stroke:var(--hot);filter:drop-shadow(0 0 4px var(--hot))}
.dhw-status{font-size:12px;font-weight:550;letter-spacing:.02em;color:var(--muted);margin-top:-4px}
.dhw.charging .dhw-status{color:var(--hot)}
.heat-extra{margin-top:4px}
.cards .car-tile{grid-column:span 2}
.car-tile{min-height:250px}
.car-tile .card-body{justify-content:flex-start;gap:8px;max-width:42%}
.car-art{position:absolute;right:10px;top:22px;width:min(56%,520px);height:auto;z-index:-1}
.car-cable{fill:none;stroke:var(--muted);stroke-width:4;stroke-linecap:round}
.car-cable.on{stroke:var(--hot);stroke-dasharray:8 7;animation:current 1s linear infinite}
.car-plug{fill:var(--muted)}
.car-plug.on{fill:var(--hot)}
.car-bolt{fill:var(--hot);animation:carPulse 1.6s ease-in-out infinite}
.car-status{font-size:12.5px;font-weight:550;color:var(--muted);margin-top:-4px}
.car-tile.charging .car-status{color:var(--hot)}
.tank-fill.charging{background:var(--hot)}
.car-bar .tank-fill:not(.charging):not(.low){background:var(--good)}
@keyframes carPulse{50%{opacity:.45}}
@media (max-width:900px){.cards .car-tile{grid-column:auto}.car-tile .card-body{max-width:none}.car-art{position:relative;right:auto;top:auto;width:100%;margin:-4px 0 4px;order:-1}}
.cv-hero{margin-bottom:15px}
.cards.cv-hero .car-tile{grid-column:1/-1;min-height:0}
.car-split{align-items:stretch}
.car-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 28px;align-items:end}
.car-cols>div{display:flex;flex-direction:column;gap:8px;min-width:0}
.car-cols .big-value{margin:0}
.car-split .car-art{position:static;width:100%;max-width:430px;align-self:center;z-index:0;margin-top:-34px}
.car-split .device-rows{width:100%}
.cv-periods{margin-bottom:15px}
.cv-periods .big-value{margin-top:4px}
.cv-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin-bottom:15px}
.tile.cv-chart{justify-content:flex-start;align-items:stretch;margin-bottom:0}
.tile.cv-wide{margin-bottom:15px}
.cv-chart svg{width:100%;height:auto;overflow:visible}
.cv-chart .label svg{width:29px}
.cv-chart svg text{font-size:10px;fill:var(--muted)}
.cv-grid{stroke:var(--symbol);stroke-opacity:.25;stroke-width:1}
.cv-a{fill:var(--aqua);background:var(--aqua)}
.cv-b{fill:var(--hot);background:var(--hot)}
.cv-c{fill:var(--symbol);background:var(--symbol)}
.cv-d{fill:var(--good);background:var(--good)}
.cv-dot{fill:var(--aqua);fill-opacity:.8}
.cv-trend{stroke:var(--hot);stroke-width:2;stroke-dasharray:6 5}
.cv-legend{display:flex;flex-wrap:wrap;gap:14px;font-size:12px;color:var(--muted)}
.cv-legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
.cv-chart small{color:var(--muted);font-size:12px}
.cv-chart ul{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:13.5px;line-height:1.45}
.cv-scroll{overflow-x:auto}
.cv-scroll table{width:100%;border-collapse:collapse;font-size:12.5px;white-space:nowrap}
.cv-scroll th{text-align:right;font-weight:550;color:var(--muted);padding:5px 8px}
.cv-scroll td{text-align:right;padding:5px 8px;border-top:1px solid color-mix(in srgb,var(--symbol) 25%,transparent)}
.cv-scroll th:first-child,.cv-scroll td:first-child{text-align:left}
@media (max-width:900px){.cv-grid2{grid-template-columns:minmax(0,1fr)}.cards.cv-hero .car-tile{grid-column:auto}.car-cols{grid-template-columns:minmax(0,1fr)}.car-cols>div:last-child{order:-1}.car-split .car-art{margin-top:0}}
.cv-actions{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 15px}
.cv-act{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 16px}
.cv-act svg{width:18px;height:18px}
.cv-act.on{color:var(--hot);box-shadow:inset 0 0 0 1px var(--hot)}
.cards .car-tile.car-split{grid-column:1/-1}
.e-tile{min-height:226px}
.e-tile .card-body{justify-content:flex-start;gap:8px}
.e-tile .big-value{margin-top:58px}
.e-art{position:absolute;right:10px;top:8px;width:150px;height:84px;color:var(--symbol);opacity:.55;z-index:-1;transition:color .35s,opacity .35s}
.e-tile.active .e-art{color:var(--hot);opacity:.88}
.e-glow{fill:color-mix(in srgb,currentColor 18%,transparent)}
.e-rays{animation:eRays 3.2s ease-in-out infinite}
@keyframes eRays{50%{opacity:.35}}
.e-exp{fill:color-mix(in srgb,var(--hot) 45%,transparent);stroke:var(--hot)}
.e-level{fill:color-mix(in srgb,currentColor 16%,transparent)}
.e-flame{transform-origin:126px 41px;animation:eFlame 1.6s ease-in-out infinite}
@keyframes eFlame{50%{transform:scaleY(.86) scaleX(1.06)}}
.e-imp{fill:color-mix(in srgb,var(--ink) 25%,transparent)}
.e-tile .note{color:var(--muted);font-size:11.5px;max-width:34ch}
.net-bar{display:flex;width:100%;height:9px;border-radius:9px;overflow:hidden;background:var(--concave);box-shadow:var(--sunken-sm);margin-top:2px}
.net-imp{background:color-mix(in srgb,var(--ink) 38%,transparent)}
.net-exp{background:var(--hot)}
.net-bar span{transition:width .5s ease}
.tank-bar{position:relative;width:100%;height:9px;border-radius:9px;background:var(--concave);box-shadow:var(--sunken-sm);margin-top:2px}
.tank-fill{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:color-mix(in srgb,var(--aqua) 70%,transparent);transition:width .5s ease}
.tank-fill.mid{background:var(--warn)}
.tank-fill.low{background:var(--bad)}
.tank-bar i{position:absolute;top:-3px;bottom:-3px;width:1.5px;background:var(--muted);opacity:.7}
.net-legend{display:flex;justify-content:space-between;width:100%;font-size:11px;color:var(--muted)}
@media (max-width:620px){.e-art{width:118px;height:66px}.e-tile .big-value{margin-top:44px}.e-tile{min-height:200px}}
.tile.net-topo{margin-bottom:15px}
.net-map{display:flex;align-items:flex-end;justify-content:center;width:100%;padding-top:6px}
.net-node{display:flex;flex-direction:column;align-items:center;gap:5px;flex:0 1 210px;min-width:0;text-align:center}
.net-node .big-value{margin:2px 0 0}
.net-node small{color:var(--muted);font-size:12px}
.net-node .cv-act{margin-top:6px}
.net-pick{display:block;width:100%;background:none;border:0;padding:0;cursor:pointer;border-radius:18px}
.orbi{display:block;width:96px;max-width:100%;height:auto;margin:0 auto;transition:transform .24s ease}
.net-node.router .orbi{width:122px}
.net-pick:hover .orbi,.net-node.sel .orbi{transform:translateY(-5px)}
.orbi-shadow{fill:#000;opacity:.16}
.orbi-logo{font-size:25px;font-weight:300;letter-spacing:.5px;fill:#96989d;font-family:inherit}
.cv-chart svg.orbi{width:96px}
.cv-chart .net-node.router svg.orbi{width:122px}
.cv-chart svg.orbi text{font-size:25px;fill:#96989d}
.orbi-led{fill:none;stroke:#3aa0ff;stroke-width:5;stroke-linecap:round;filter:drop-shadow(0 0 5px #3aa0ff)}
.orbi.off .orbi-led{stroke:#d9468f;filter:drop-shadow(0 0 5px #d9468f);animation:carPulse 1.4s ease-in-out infinite}
.net-title{font-size:14px}
.net-state{font-size:12px;color:var(--good);font-weight:550}
.net-state.down{color:var(--bad)}
.net-link{position:relative;flex:1 1 70px;max-width:150px;height:0;border-top:3px dotted var(--symbol);opacity:.5;margin:0 6px 250px}
.net-link.on{opacity:1}
.net-link.on.wired{border-top:3px solid var(--aqua)}
.net-link.on.wifi{border-top:3px dashed var(--aqua)}
.net-link small{position:absolute;left:0;right:0;bottom:9px;text-align:center;font-size:11px;color:var(--muted);white-space:nowrap}
.net-bh{display:none;font-size:11px;color:var(--muted)}
.net-chip{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 6px;font-size:13px;color:var(--muted)}
.net-chip svg,.cv-chart .net-chip svg{width:18px;height:18px}
.net-lists{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin-bottom:15px;align-items:start}
.net-lists.one{grid-template-columns:minmax(0,1fr)}
.tile.net-list{margin:0}
.net-list ul{list-style:none;margin:0;padding:0;width:100%;display:flex;flex-direction:column}
.net-lists.one ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));column-gap:28px}
.net-dev{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--symbol) 25%,transparent)}
.cv-chart .net-dev svg{width:21px;height:21px;flex:none;color:var(--muted)}
.net-name{display:flex;flex-direction:column;min-width:0;flex:1}
.net-name b{font-size:13px;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.net-name small{font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.net-side{display:flex;flex-direction:column;align-items:flex-end;gap:3px;flex:none}
.net-band{font-style:normal;font-size:10.5px;font-weight:600;padding:1px 7px;border-radius:8px;color:var(--muted);box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 45%,transparent)}
.net-band.wired{color:var(--ink)}
.net-band.g5{color:var(--aqua)}
.net-band.g6{color:var(--good)}
.net-band.g2{color:var(--warn)}
.net-dev.blocked .net-band{color:var(--bad)}
.net-sig{display:inline-flex;align-items:flex-end;gap:2px;height:11px}
.net-sig i{width:3px;border-radius:1px;background:var(--symbol);opacity:.3}
.net-sig i:nth-child(1){height:4px}.net-sig i:nth-child(2){height:6px}.net-sig i:nth-child(3){height:8px}.net-sig i:nth-child(4){height:11px}
.net-sig i.on{background:var(--aqua);opacity:1}
.net-sig.weak i.on{background:var(--bad)}
.cv-act.arm{color:var(--bad);box-shadow:inset 0 0 0 1px var(--bad)}
@media (max-width:1100px){.net-lists{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:700px){.net-lists{grid-template-columns:minmax(0,1fr)}.net-link{display:none}.net-bh{display:block}.net-map{gap:8px;align-items:flex-start}.net-node{flex:1 1 0}.orbi,.cv-chart svg.orbi{width:64px}.net-node.router .orbi,.cv-chart .net-node.router svg.orbi{width:80px}.net-node .cv-act{padding:6px 8px;font-size:11px}}
.net-bh::before{content:"";display:inline-block;width:14px;margin-right:5px;vertical-align:middle;border-top:2px dotted var(--symbol)}
.net-bh.wired::before{border-top:2px solid var(--aqua)}
.net-bh.wifi::before{border-top:2px dashed var(--aqua)}
.net-name .net-mac{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;letter-spacing:.2px;opacity:.85}
.net-macs{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:15px;margin:15px 0}
.tile.net-macbox{margin:0}
.net-macbox .device-rows{width:100%}
.net-macbox .device-rows>div{flex-wrap:wrap;gap:2px 10px}
.net-macbox .net-mac{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;letter-spacing:.2px;white-space:nowrap}
.net-away{margin-bottom:15px}
.net-away ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));column-gap:28px}
.gx-tabs{margin-bottom:15px}
.gx-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;align-items:start;margin-bottom:15px}
.gx-grid>.tile{margin:0}
.tile.gx-wide,.gx-grid>.gx-wide{grid-column:1/-1}
.gx-list{width:100%}
.cv-chart ul.gx-list{list-style:none;padding:0;gap:0}
.gx-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid color-mix(in srgb,var(--symbol) 25%,transparent);min-height:40px}
.gx-name{background:none;border:0;padding:0;color:var(--ink);font:inherit;text-align:left;cursor:pointer;min-width:0;overflow-wrap:anywhere}
.gx-ctl{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:6px}
.gx-v{font-size:13px;font-weight:550;text-align:right;overflow-wrap:anywhere}
.gx-b{min-width:34px;justify-content:center}
.gx-b[aria-pressed=true]{color:var(--hot);box-shadow:inset 0 0 0 1px var(--hot)}
.gx-b.arm{color:var(--bad);box-shadow:inset 0 0 0 1px var(--bad)}
.gx-in{font:inherit;font-size:12.5px;color:var(--ink);background:var(--low);border:1px solid color-mix(in srgb,var(--symbol) 35%,transparent);border-radius:10px;padding:5px 8px;max-width:190px;min-height:34px}
.gx-actions{margin:0}
.gx-gauges{display:flex;flex-direction:column;gap:10px;width:100%}
.gx-gauge{display:flex;flex-direction:column;gap:5px;width:100%;background:none;border:0;padding:0;font:inherit;color:var(--ink);text-align:left}
.gx-gauge span{display:flex;justify-content:space-between;gap:10px;font-size:13px}
.gx-gauge em{font-style:normal;color:var(--muted)}
.gx-gauge i{position:relative;display:block;height:8px;border-radius:5px;background:color-mix(in srgb,var(--symbol) 22%,transparent);overflow:hidden}
.gx-gauge s{position:absolute;top:0;bottom:0;background:var(--aqua);border-radius:5px}
.gx-gauge.warn s{background:var(--warn)}
.gx-gauge.bad s{background:var(--bad)}
.gx-persons{display:flex;flex-wrap:wrap;gap:22px;justify-content:space-around;width:100%}
.gx-person{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;font:inherit;color:var(--ink);cursor:pointer}
.gx-person img,.gx-initial{width:58px;height:58px;border-radius:50%;object-fit:cover;box-shadow:var(--raised-sm);opacity:.55}
.gx-initial{display:grid;place-items:center;font-size:22px}
.gx-person.home img,.gx-person.home .gx-initial{opacity:1;box-shadow:0 0 0 2px var(--good)}
.gx-person small{color:var(--muted)}
.gx-person.home small{color:var(--good)}
.gx-sum{display:flex;gap:26px}
.gx-sum span{display:flex;flex-direction:column;align-items:center;font-size:12px;color:var(--muted)}
.gx-sum b{font-size:30px;font-weight:500}
.gx-sum .cold b{color:var(--aqua)}.gx-sum .ok b{color:var(--good)}.gx-sum .hot b{color:var(--hot)}
.gx-pic{display:block;width:100%;height:auto;border-radius:16px}
.gx-picbtn{background:none;border:0;padding:0;width:100%;cursor:pointer}
.gx-week{display:flex;flex-direction:column;gap:4px;width:100%}
.gx-day{display:flex;gap:8px;font-size:12px;align-items:baseline}
.gx-day em{font-style:normal;color:var(--muted);width:30px;flex:none}
.gx-day span{display:flex;flex-wrap:wrap;gap:4px 10px}
.gx-day i{font-style:normal;white-space:nowrap}
.gx-day.today em{color:var(--hot);font-weight:600}
.cv-chart small.gx-over{color:var(--warn)}
.gx-now{display:flex;gap:12px;align-items:center;width:100%;min-width:0}
.gx-now>div{display:flex;flex-direction:column;min-width:0}
.gx-now b{font-size:13.5px;overflow-wrap:anywhere}
.gx-art{width:54px;height:54px;border-radius:12px;object-fit:cover}
.gx-card .gx-ctl{justify-content:flex-start}
.gx-card .gx-row .gx-ctl{justify-content:flex-end}
.gx-tts{display:flex;flex-wrap:wrap;gap:8px;width:100%}
.gx-say{flex:1;min-width:140px;max-width:none}
.gx-line{fill:none;stroke-width:1.8;stroke-linejoin:round}
.gx-s0{stroke:var(--aqua);background:var(--aqua)}.gx-s1{stroke:var(--hot);background:var(--hot)}.gx-s2{stroke:var(--good);background:var(--good)}.gx-s3{stroke:var(--warn);background:var(--warn)}
.gx-s4{stroke:var(--symbol);background:var(--symbol)}.gx-s5{stroke:var(--bad);background:var(--bad)}.gx-s6{stroke:var(--ink);background:var(--ink)}.gx-s7{stroke:var(--tint);background:var(--tint)}
@media (max-width:1100px){.gx-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:700px){.gx-grid{grid-template-columns:minmax(0,1fr)}}
.ac-tile{justify-content:flex-start;gap:6px}
.ac-art{width:100%;max-width:300px;height:auto;color:var(--symbol);margin:2px auto 0;overflow:visible}
.ac-art .ac-flap{fill:currentColor;fill-opacity:.25}
.ac-art .ac-air{stroke-dasharray:3 6;opacity:0;stroke-width:2}
.ac-art .ac-led{fill:var(--symbol)}
.ac-art.cool,.ac-art.heat,.ac-art.neutral{color:var(--ink)}
.ac-art.cool .ac-air{stroke:var(--aqua);opacity:1;animation:current 1s linear infinite}
.ac-art.heat .ac-air{stroke:var(--hot);opacity:1;animation:current 1s linear infinite}
.ac-art.neutral .ac-air{stroke:var(--muted);opacity:.9;animation:current 1.4s linear infinite}
.ac-art.cool .ac-led{fill:var(--aqua);filter:drop-shadow(0 0 4px var(--aqua))}
.ac-art.heat .ac-led{fill:var(--hot);filter:drop-shadow(0 0 4px var(--hot))}
.ac-art.neutral .ac-led{fill:var(--good)}
.ac-art.sweep .ac-flow{transform-box:fill-box;transform-origin:50% 0;animation:acSweep 3.4s ease-in-out infinite alternate}
.ac-art.off .ac-disp{opacity:.4}
@keyframes acSweep{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.ac-tile.active .car-status{color:var(--accent)}
.ac-ctl{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:6px}
.ac-temp{display:inline-flex;align-items:center;gap:8px}
.ac-modes{display:flex;flex-wrap:wrap;gap:6px}
.ac-mode.sel{background:var(--concave);color:var(--accent);box-shadow:var(--sunken-sm)}
.ac-sels{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}
.ac-sel{display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:var(--muted)}
.ac-sel select{width:100%}
.ac-nap{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;color:var(--muted)}
.ac-grid{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.ap-tile{justify-content:flex-start;gap:4px}
.ap-tile .label{display:flex;align-items:center;gap:8px}
.ap-pill{margin-left:auto;font-style:normal;font-size:10.5px;font-weight:650;letter-spacing:.6px;padding:3px 9px;border-radius:999px;color:var(--muted);background:var(--low);box-shadow:var(--sunken-sm)}
.ap-pill.on{color:var(--good);background:color-mix(in srgb,var(--good) 14%,var(--low))}
.ap-art{--ap:var(--hot);width:100%;max-width:210px;height:auto;color:var(--symbol);margin:4px auto 2px;overflow:visible}
.ap-art.ap-dishwasher,.ap-art.ap-washer{--ap:var(--aqua)}
.ap-art .ap-led{fill:var(--symbol);stroke:none}
.ap-art .ap-glow{fill:transparent}
.ap-art .ap-water,.ap-art .ap-wave,.ap-art .ap-steam,.ap-art .ap-heat,.ap-art .ap-drip{opacity:0}
.ap-art .ap-plate{fill:transparent}
.ap-art .ap-slot{fill:transparent}
.ap-art .ap-drum{transform-box:fill-box;transform-origin:center}
.ap-art.on{color:var(--ink)}
.ap-art.on .ap-led{fill:var(--ap);filter:drop-shadow(0 0 4px var(--ap))}
.ap-art.on .ap-glow{fill:var(--ap);fill-opacity:.1}
.ap-art.run .ap-glow{fill-opacity:.2;filter:drop-shadow(0 0 6px var(--ap))}
.ap-art .ap-plate.lit{fill:var(--hot);fill-opacity:.35;stroke:var(--hot);filter:drop-shadow(0 0 6px var(--hot))}
.ap-art .ap-heat{stroke:var(--hot)}
.ap-art.run .ap-heat,.ap-art .ap-plate.lit + circle + .ap-heat{opacity:1;animation:apRise 1.6s ease-in-out infinite alternate}
.ap-art.run .ap-water{opacity:1;stroke:var(--aqua);stroke-dasharray:3 6;animation:current 1s linear infinite}
.ap-art.run .ap-wave{opacity:1;stroke:var(--hot);stroke-dasharray:6 6;animation:current 1.2s linear infinite}
.ap-art.run .ap-steam{opacity:1;stroke:var(--muted);animation:apRise 2.2s ease-in-out infinite alternate}
.ap-art.ap-iron.run .ap-steam{stroke:var(--hot)}
.ap-art.run .ap-drip{opacity:1;stroke:var(--hot);stroke-width:2;stroke-dasharray:3 4;animation:current .8s linear infinite}
.ap-art.run .ap-drum{animation:orbit 3.2s linear infinite}
.ap-art.ap-toaster.run .ap-slot{fill:var(--hot);fill-opacity:.55;stroke:var(--hot);filter:drop-shadow(0 0 6px var(--hot))}
.ap-tile.on .car-status{color:var(--accent)}
.ap-bar{margin-top:6px}
@keyframes apRise{from{transform:translateY(3px);opacity:.35}to{transform:translateY(-3px);opacity:1}}
.ap-art.ap-kettle.run .ap-glow{fill:var(--hot);fill-opacity:.3}
.ap-art.ap-kettle.run .ap-heat{animation:none;opacity:1}
.ap-art .ap-blowair,.ap-art .ap-fan{transform-box:fill-box;transform-origin:center}
.ap-art .ap-blowair{opacity:0}
.ap-art.run .ap-bars{stroke:var(--hot);filter:drop-shadow(0 0 3px var(--hot))}
.ap-art.blow .ap-fan{animation:orbit .9s linear infinite;stroke:var(--hot)}
.ap-art.blow .ap-blowair{opacity:1;stroke:var(--hot);animation:apRise 1.2s ease-in-out infinite alternate}
.ap-art.ap-heater.run .ap-heat{stroke:var(--hot)}
.ap-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:6px 0 4px}
.ap-warn{color:var(--warn);font-size:11.5px;line-height:1.35}
.pc-tile{justify-content:flex-start}
.pc-art{width:100%;max-width:210px;height:auto;color:var(--symbol);margin:4px auto 2px;overflow:visible}
.pc-art .pc-screen{fill:transparent}
.pc-art .pc-bars{opacity:.3}
.pc-art .pc-led{fill:var(--symbol);stroke:none}
.pc-art .pc-fan{transform-box:fill-box;transform-origin:center}
.pc-tile.on .pc-art .pc-screen{fill:var(--hot);fill-opacity:.2;stroke:var(--hot);filter:drop-shadow(0 0 6px var(--hot))}
.pc-tile.on .pc-art .pc-bars{stroke:var(--hot);opacity:1}
.pc-tile.on .pc-art .pc-led{fill:var(--hot);filter:drop-shadow(0 0 4px var(--hot))}
.pc-tile.on .pc-art .pc-fan{stroke:var(--hot);animation:orbit 1.2s linear infinite}
.pc-tile.on .car-status{color:var(--hot)}
.nav{flex-wrap:nowrap;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;touch-action:pan-x pan-y}
.nav.dragging{cursor:grabbing;scroll-behavior:auto;user-select:none;-webkit-user-select:none}
.nav.dragging button{pointer-events:none}
.nav-arrow{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-size:19px;line-height:1;color:var(--muted);background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs)}
.nav-arrow:hover{color:var(--ink)}
.nav-arrow:active{box-shadow:var(--sunken-sm)}
@media (hover:none),(max-width:480px){.nav-arrow{display:none!important}.nav{-webkit-mask-image:none;mask-image:none;scroll-behavior:auto}}
.av-tile{justify-content:flex-start;gap:4px}
.av-tile .label{display:flex;align-items:center;gap:8px}
.av-art{width:100%;max-width:340px;height:auto;color:var(--symbol);margin:6px auto 4px;overflow:visible;transition:color .3s}
.av-art.on{color:var(--ink)}
.av-art .av-screen{fill:var(--low)}
.av-art.on .av-screen{filter:drop-shadow(0 0 10px color-mix(in srgb,var(--hot) 45%,transparent))}
.av-art .av-led{fill:var(--symbol);stroke:none}
.av-art.on .av-led{fill:var(--hot);filter:drop-shadow(0 0 4px var(--hot))}
.av-art .av-display{fill:var(--low)}
.av-art.on .av-display{fill:color-mix(in srgb,var(--aqua) 14%,var(--low));stroke:var(--aqua)}
.av-art .av-knob{fill:transparent}
.av-art.on .av-knob{fill:color-mix(in srgb,var(--hot) 12%,transparent);stroke:var(--hot)}
.av-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:6px 0 4px}
.av-b{min-width:38px;justify-content:center;font-size:16px}
.pos{width:100%;margin:2px 0 0;accent-color:var(--hot);height:22px}
.cover-btns{gap:9px}
.cover-group-btns{display:inline-flex;flex-wrap:wrap;gap:8px}
.mini.arm{color:var(--accent);box-shadow:var(--sunken-sm)}
@media (max-width:620px){.cover-art{width:70px;height:70px}.cover-state{margin-top:30px}.cover-tile{min-height:190px}}
.entity[data-warn=true]{background:linear-gradient(90deg,color-mix(in srgb,var(--bad) 16%,transparent),transparent 60%),var(--convex)}
.entity[data-warn=true] .entity-state{color:var(--bad);font-weight:500}
.entity[data-warn=true] .entity-icon{color:var(--bad)}
.note-line{color:var(--muted);font-size:11px;margin-top:8px;max-width:40ch}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
.cards .tile{min-height:180px;justify-content:flex-start}
.cards .card-body{justify-content:flex-start}
.device-rows{display:grid;gap:5px;width:100%;position:relative;z-index:1;margin-top:4px}
.device-rows div{display:flex;justify-content:space-between;gap:10px;font-size:12px;border-bottom:1px solid color-mix(in srgb,var(--muted) 14%,transparent);padding-bottom:4px}
.device-rows span{color:var(--muted)}
.device-rows b{font-weight:500;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:60%}
.device-actions{display:flex;flex-wrap:wrap;gap:7px;position:relative;z-index:1}
.mini[aria-pressed=true]{background:var(--concave);color:var(--accent);box-shadow:var(--sunken-sm)}
.room-strip{position:sticky;bottom:12px;z-index:5;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-top:28px;padding:6px;border-radius:999px;background:color-mix(in srgb,var(--base) 86%,transparent);backdrop-filter:blur(10px);box-shadow:var(--raised-sm);border:1px solid var(--edge)}
.room-strip::-webkit-scrollbar{display:none}
.room-strip button{flex:none;display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:999px;color:var(--muted);border:1px solid transparent;font-size:13px}
.room-strip button svg{width:15px;height:15px}
.room-strip [aria-current=page]{color:var(--ink);background:var(--convex);border-color:var(--edge);box-shadow:var(--raised-xs)}
.room-strip button[data-on=true] svg{color:var(--accent)}
.status-banner{display:flex;align-items:center;gap:14px;border-radius:22px;padding:18px 20px;background:var(--concave);box-shadow:var(--sunken-sm);margin:6px 0 4px}
.status-banner svg{width:30px;height:30px;color:var(--good);flex:none}
.status-banner[data-bad=true] svg{color:var(--bad)}
.status-banner b{display:block;font-size:18px;font-weight:500;letter-spacing:-.03em}
.status-banner span{color:var(--muted);font-size:12px}
.modes{display:flex;flex-wrap:wrap;gap:10px}
.modes .preset small{display:block;color:var(--muted);font-size:11px;font-weight:400}
.big-value{font-size:clamp(28px,3.4vw,40px);font-weight:420;letter-spacing:-.06em;line-height:1.05}
.top{min-width:0}
.brand,.top-right{flex:none}
.nav{flex:0 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none;scroll-behavior:smooth;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 10px,#000 calc(100% - 10px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 10px,#000 calc(100% - 10px),transparent 100%)}
.nav::-webkit-scrollbar{display:none}
.nav button{flex:none;white-space:nowrap}
@media(max-width:1180px){.connection{display:none}.nav button{padding:8px 12px}.top{gap:12px}}
.weather-hero{position:relative;isolation:isolate;overflow:hidden;border-radius:33px;min-height:300px;background:var(--concave);box-shadow:inset 8px 10px 23px var(--inset),inset -8px -9px 22px var(--lift);display:grid;grid-template-columns:minmax(230px,.75fr) 1.7fr;align-items:center}
.weather-hero[data-night=true]{background:radial-gradient(ellipse at 70% 0%,color-mix(in srgb,#5d6ea8 34%,transparent),transparent 70%),linear-gradient(180deg,color-mix(in srgb,#3b4a7a 14%,transparent),transparent 75%),var(--concave)}
.wx-copy{position:relative;z-index:2;padding:30px 0 30px 38px;display:flex;flex-direction:column;align-items:flex-start;gap:4px}
.wx-temp{font-size:clamp(64px,8.5vw,104px);font-weight:300;letter-spacing:-.08em;line-height:1;font-variant-numeric:tabular-nums}
.wx-cond{font-size:clamp(20px,2.4vw,27px);letter-spacing:-.04em}
.wx-copy .chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.wx-scene{width:100%;height:auto;display:block;color:var(--symbol);overflow:visible;margin-right:10px}
.wx-scene .ground{stroke:currentColor;opacity:.75}
.wx-scene .far{opacity:.35}
.wx-scene .sun-core{fill:#f6c27a;stroke:#dc9550}
.wx-scene .rays{stroke:#dc9550;transform-box:fill-box;transform-origin:center;animation:orbit 50s linear infinite}
.wx-scene .halo{transform-box:fill-box;transform-origin:center;animation:halo 6s ease-in-out infinite}
.wx-scene .moon{fill:#ece6d3;stroke:var(--symbol)}
.wx-scene .star{fill:var(--ink);stroke:none;animation:twinkle 3.2s ease-in-out infinite;animation-delay:var(--dl,0s)}
.wx-scene .cloud{fill:var(--high);stroke:currentColor;stroke-width:1.2;animation:drift var(--dur,24s) ease-in-out infinite alternate}
.wx-scene .cloud.dark{fill:color-mix(in srgb,var(--low) 72%,var(--symbol))}
.wx-scene .drop{stroke:var(--aqua);stroke-width:1.5;stroke-linecap:round;opacity:0;animation:fall var(--t,.9s) linear infinite;animation-delay:var(--dl,0s)}
.wx-scene .flake{fill:var(--high);stroke:var(--symbol);stroke-width:.7;opacity:0;animation:snowfall var(--t,6s) linear infinite;animation-delay:var(--dl,0s)}
.wx-scene .fogline{stroke:currentColor;opacity:.55;animation:drift var(--dur,10s) ease-in-out infinite alternate}
.wx-scene .gust{stroke:currentColor;stroke-dasharray:1;stroke-dashoffset:1;animation:gust 3.4s ease-in-out infinite;animation-delay:var(--dl,0s)}
.wx-scene .bolt{fill:#f7d36b;stroke:#c99430;opacity:0;animation:bolt 5.5s infinite}
.wx-scene .flash{fill:#fff;stroke:none;opacity:0;animation:flash 5.5s infinite}
.wx-scene .window{fill:transparent;transition:fill .6s}
.weather-hero[data-night=true] .wx-scene .window{fill:var(--hot);filter:drop-shadow(0 0 6px var(--hot))}
.wx-scene .smoke{stroke:currentColor;stroke-dasharray:1;animation:smoke 4.5s ease-in-out infinite}
.wx-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}
.wx-stats .tile{min-height:150px;justify-content:flex-start}
.wx-stats .card-body{justify-content:flex-start}
.compass{width:52px;height:52px;position:absolute;right:16px;top:44px;color:var(--symbol)}
.compass .needle{fill:var(--hot);stroke:none;transform-origin:26px 26px;transition:transform .8s cubic-bezier(.3,1.3,.5,1)}
.hours{overflow-x:auto;padding:2px 3px 14px;scrollbar-width:thin}
.hours-track{position:relative}
.temp-curve{display:block;height:64px;overflow:visible}
.temp-curve .line{fill:none;stroke:var(--hot);stroke-width:1.8;stroke-linecap:round}
.temp-curve circle{fill:var(--base);stroke:var(--hot);stroke-width:1.5}
.hour-row{display:flex;gap:10px}
.hour{flex:none;width:74px;border-radius:20px;padding:11px 6px 12px;display:flex;flex-direction:column;align-items:center;gap:5px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);position:relative}
.hour time{font-size:11px;color:var(--muted)}
.hour svg{width:22px;height:22px;color:var(--accent)}
.hour b{font-weight:500;font-size:16px;letter-spacing:-.03em}
.hour small{font-size:10px;color:var(--aqua);min-height:1.2em}
.hour.now{background:var(--concave);box-shadow:var(--sunken-sm);border-color:transparent}
.days{display:grid;gap:10px}
.day{display:grid;grid-template-columns:minmax(80px,1fr) 30px minmax(110px,1.4fr) 58px 40px minmax(110px,2.2fr) 40px;align-items:center;gap:12px;border-radius:18px;padding:10px 16px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);position:relative}
.day > b{font-weight:550}
.day svg{width:22px;height:22px;color:var(--accent)}
.day .muted{color:var(--muted);font-size:12px}
.day .rain{color:var(--aqua);font-size:12px}
.day .lo{color:var(--muted);text-align:right}
.range{height:6px;border-radius:6px;background:color-mix(in srgb,var(--muted) 18%,transparent);position:relative}
.range i{position:absolute;top:0;bottom:0;border-radius:6px;background:linear-gradient(90deg,#7aa7e0,#e9a56b,#e9643f)}
@keyframes drift{to{transform:translateX(var(--dx,40px))}}
@keyframes fall{0%{transform:translate(0,-26px);opacity:0}12%{opacity:1}100%{transform:translate(-16px,150px);opacity:0}}
@keyframes snowfall{0%{transform:translate(0,-20px);opacity:0}10%{opacity:1}50%{transform:translate(13px,68px)}100%{transform:translate(-7px,150px);opacity:0}}
@keyframes gust{0%{stroke-dashoffset:1}55%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
@keyframes bolt{0%,86%,100%{opacity:0}88%,93%{opacity:1}90%{opacity:.25}}
@keyframes flash{0%,86%,100%{opacity:0}88%{opacity:.3}93%{opacity:.12}}
@keyframes twinkle{50%{opacity:.2}}
@keyframes smoke{0%{stroke-dashoffset:1;opacity:.65;transform:translateY(0)}100%{stroke-dashoffset:0;opacity:0;transform:translateY(-16px)}}
@media(max-width:950px){.weather-hero{grid-template-columns:1fr}.wx-copy{padding:24px 24px 0}.wx-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.day{grid-template-columns:minmax(70px,1fr) 26px 50px 36px minmax(80px,2fr) 36px}.day .label-col{display:none}}
.f1-hero{position:relative;isolation:isolate;overflow:hidden;border-radius:33px;min-height:300px;background:var(--concave);box-shadow:inset 8px 10px 23px var(--inset),inset -8px -9px 22px var(--lift);display:grid;grid-template-columns:minmax(260px,.95fr) 1.3fr;align-items:center}
.f1-copy{position:relative;z-index:2;padding:28px 0 28px 36px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0}
.f1-badge{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:999px;background:var(--wash);color:var(--accent);font-size:12px;font-weight:550}
.f1-badge i{width:7px;height:7px;border-radius:50%;background:currentColor;animation:glow 1.6s ease-in-out infinite}
.f1-eye{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:12px;letter-spacing:.04em}
.f1-eye img{width:24px;height:auto;border-radius:3px;box-shadow:0 0 0 1px var(--edge)}
.f1-name{font-size:clamp(30px,4.2vw,50px);font-weight:420;letter-spacing:-.06em;line-height:1.02}
.f1-sub{color:var(--muted);font-size:13px}
.f1-cd{display:flex;gap:10px;margin-top:10px}
.f1-cd div{min-width:66px;padding:9px 10px;border-radius:16px;text-align:center;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs)}
.f1-cd b{display:block;font-size:26px;font-weight:450;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.f1-cd small{font-size:10.5px;color:var(--muted)}
.f1-art{position:relative;align-self:stretch;display:grid;place-items:center;padding:8px 14px 8px 0;min-width:0}
.f1-art img{display:block;width:100%;max-width:640px;height:auto;user-select:none;mix-blend-mode:multiply;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 16%,#000 84%,transparent);-webkit-mask-composite:source-in;
  mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 16%,#000 84%,transparent);mask-composite:intersect}
.aura[data-theme=dark] .f1-art img{filter:invert(1) hue-rotate(180deg) brightness(.92) contrast(1.05);mix-blend-mode:screen}
.f1-scene{width:100%;height:auto;display:block;color:var(--symbol);overflow:visible}
.f1-scene .car-body{fill:var(--high);stroke:var(--ink);stroke-width:1.4}
.f1-scene .livery{stroke:var(--hot);stroke-width:3}
.f1-scene .helmet{fill:var(--hot);stroke:none}
.f1-scene .wheel{transform-box:fill-box;transform-origin:center;animation:orbit .45s linear infinite}
.f1-scene .tyre{fill:var(--ink);stroke:none}
.aura[data-theme=dark] .f1-scene .tyre{fill:#0b0d11;stroke:var(--symbol)}
.f1-scene .streak{stroke:var(--symbol);opacity:0;animation:streak 1.1s linear infinite;animation-delay:var(--dl,0s)}
.f1-scene .kerb{stroke:var(--bad);stroke-width:5;stroke-dasharray:14 14;animation:kerb .5s linear infinite}
.f1-scene .kerb-w{stroke:var(--high);stroke-width:5;stroke-dasharray:14 14;stroke-dashoffset:14;animation:kerb .5s linear infinite}
.f1-scene .lane{stroke:var(--symbol);stroke-dasharray:22 18;opacity:.6;animation:lane .5s linear infinite}
.f1-scene .car{animation:shake .18s ease-in-out infinite alternate}
.f1-scene .light{fill:#c0392b;fill-opacity:0;stroke:var(--symbol)}
.f1-scene .light:nth-child(1){animation:l1 6s infinite}.f1-scene .light:nth-child(2){animation:l2 6s infinite}.f1-scene .light:nth-child(3){animation:l3 6s infinite}.f1-scene .light:nth-child(4){animation:l4 6s infinite}.f1-scene .light:nth-child(5){animation:l5 6s infinite}
@keyframes l1{0%,8%{fill-opacity:0}9%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l2{0%,17%{fill-opacity:0}18%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l3{0%,26%{fill-opacity:0}27%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l4{0%,35%{fill-opacity:0}36%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l5{0%,44%{fill-opacity:0}45%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes streak{0%{transform:translateX(40px);opacity:0}20%{opacity:.8}100%{transform:translateX(-120px);opacity:0}}
@keyframes kerb{to{stroke-dashoffset:-28}}
@keyframes lane{to{stroke-dashoffset:40}}
@keyframes shake{to{transform:translateY(-1px)}}
.f1-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:17px}
.f1-grid > .wide,.cards > .wide-tile{grid-column:1 / -1}
.gen-yaml{width:100%;max-height:360px;overflow:auto;margin:6px 0 0;padding:14px 16px;border-radius:16px;background:var(--concave);box-shadow:var(--sunken-sm);font:12px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--ink);white-space:pre;user-select:text}
.mini.arm{outline:2px dashed var(--accent);outline-offset:2px}
.tab-toggles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;width:100%}
.tab-toggles .toggle{margin-right:0;width:38px;height:38px}
.tab-toggles .f1-row.done{opacity:.6}
@media(max-width:700px){.tab-toggles{grid-template-columns:1fr}}
.f1-grid .tile{justify-content:flex-start;min-height:0}
.f1-grid .card-body{justify-content:flex-start;gap:7px}
.f1-row{display:flex;align-items:center;gap:12px;width:100%;padding:9px 12px;border-radius:15px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);position:relative}
.f1-row svg{width:18px;height:18px;color:var(--muted);flex:none}
.f1-row > div{flex:1;min-width:0}
.f1-row b{display:block;font-size:13px;font-weight:550}
.f1-row small{display:block;color:var(--muted);font-size:11.5px}
.f1-row .t{text-align:right;font-variant-numeric:tabular-nums;font-weight:550;font-size:13px}
.f1-row.done{opacity:.5}
.f1-row.next{background:linear-gradient(90deg,var(--wash),transparent 70%),var(--convex)}
.f1-row.next svg,.f1-row.now svg{color:var(--accent)}
.f1-row.now{box-shadow:var(--raised-xs),inset 0 0 0 1px var(--hot)}
.podium{display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;gap:10px;width:100%;margin-top:6px}
.podium div{display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center}
.podium b{font-size:20px;font-weight:500;letter-spacing:-.03em}
.podium small{font-size:11px;color:var(--muted)}
.podium em{font-style:normal;font-size:11px;color:var(--accent);font-variant-numeric:tabular-nums}
.podium span.step{display:grid;place-items:center;width:100%;border-radius:12px 12px 4px 4px;background:var(--concave);box-shadow:var(--sunken-sm);font-weight:600;color:var(--muted);margin-top:6px}
.podium .p1 span.step{height:74px;color:var(--accent)}.podium .p2 span.step{height:54px}.podium .p3 span.step{height:40px}
.std{display:grid;gap:7px;width:100%}
.std-row{display:grid;grid-template-columns:22px 44px 1fr 46px;align-items:center;gap:9px;font-size:13px}
.std-row .p{color:var(--muted);text-align:right;font-variant-numeric:tabular-nums}
.std-row .cd{font-weight:650;letter-spacing:.03em;border-left:3px solid var(--tc,var(--hot));padding-left:6px}
.std-row .n small{display:block;color:var(--muted);font-size:11px}
.std-row .bar{display:block;height:4px;border-radius:4px;background:color-mix(in srgb,var(--muted) 16%,transparent);margin-top:4px}
.std-row .bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,var(--hot),var(--accent))}
.std-row .pt{text-align:right;font-weight:550;font-variant-numeric:tabular-nums}
.track-about{display:grid;grid-template-columns:minmax(140px,220px) 1fr;gap:18px;align-items:center;width:100%}
.track-about img{width:100%;height:auto;filter:brightness(0) saturate(0) opacity(.75)}
.aura[data-theme=dark] .track-about img{filter:none;opacity:.85}
.facts{display:grid;gap:9px}
.facts div small{display:block;color:var(--muted);font-size:11px}
.facts div b{font-weight:550}
.wins{display:flex;flex-wrap:wrap;gap:5px;margin-top:3px}
.wins span{font-size:11px;padding:2px 8px;border-radius:999px;background:var(--wash);color:var(--accent)}
.flag-ring{position:relative;display:grid;place-items:center;width:min(240px,100%);aspect-ratio:1;margin:0 auto}
.flag-ring svg{position:absolute;inset:0;width:100%;height:100%}
.flag-ring .r1{fill:none;stroke:var(--fc);stroke-width:10;stroke-dasharray:30 8;transform-origin:center;animation:orbit 12s linear infinite;filter:drop-shadow(0 0 6px var(--fc))}
.flag-ring .r0{fill:none;stroke:color-mix(in srgb,var(--muted) 25%,transparent);stroke-width:1}
.flag-ring div{text-align:center;max-width:62%}
.flag-ring small{display:block;color:var(--muted);font-size:11px}
.flag-ring b{display:block;font-size:20px;font-weight:500;letter-spacing:-.03em;color:var(--fc)}
.rc{display:grid;gap:6px;width:100%}
.rc div{display:flex;gap:9px;font-size:12px}
.rc time{color:var(--muted);font-variant-numeric:tabular-nums}
@media(max-width:950px){.f1-hero{grid-template-columns:1fr}.f1-copy{padding:24px 24px 0}.f1-grid{grid-template-columns:1fr}.track-about{grid-template-columns:1fr}}
.bins-next{display:grid;grid-template-columns:auto 1fr;gap:26px;align-items:center;min-height:220px}
.bins-next .card-body{justify-content:center}
.bin-art{display:flex;align-items:flex-end;gap:10px;padding:6px 6px 0 10px}
.bin-art svg{width:86px;height:auto;overflow:visible;color:var(--ink)}
.bins-next .bin-art svg{animation:bob 3.2s ease-in-out infinite}
.bins-next .bin-art svg:nth-child(2){animation-delay:-1.1s}
.bins-next .bin-art svg:nth-child(3){animation-delay:-2.2s}
.bin-art .lid{transform-box:fill-box;transform-origin:100% 100%;transition:transform .5s cubic-bezier(.3,1.4,.5,1)}
.bins-next:hover .bin-art .lid{transform:rotate(-14deg)}
.bin-body{fill:var(--bin);fill-opacity:.85;stroke:currentColor}
.bin-dot{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;flex:none;background:var(--bin);box-shadow:inset 0 -3px 6px #0004,0 0 0 2px color-mix(in srgb,var(--bin) 35%,transparent)}
.bin-dot svg{width:17px;height:17px;color:#fff}
.bin-dots{display:inline-flex;gap:4px}
.bin-type{color:var(--accent);font-weight:500}
.bin-tip{display:inline-flex;align-items:center;gap:7px;margin-top:10px;padding:7px 12px;border-radius:999px;background:var(--wash);color:var(--accent);font-size:12.5px;font-weight:500}
.bin-tip svg{width:15px;height:15px}
.bin-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
.bin-row{display:flex;align-items:center;gap:13px;min-height:72px;border-radius:18px;padding:10px 16px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);position:relative}
.bin-row.soon{background:linear-gradient(90deg,var(--wash),transparent 60%),var(--convex)}
.bin-row > div{flex:1;min-width:0}
.bin-row b{display:block;font-weight:550;font-size:13.5px}
.bin-row small{display:block;color:var(--muted);font-size:12px;margin-top:2px}
.bin-row .when{font-size:12.5px;font-weight:550;color:var(--accent);white-space:nowrap}
.bin-date{display:grid;place-items:center;width:46px;flex:none;line-height:1.05}
.bin-date b{font-size:21px;font-weight:450;letter-spacing:-.04em}
.bin-date small{font-size:11px;color:var(--muted);text-transform:uppercase;margin:0}
@keyframes bob{50%{transform:translateY(-4px)}}
@media(max-width:950px){.bin-rows{grid-template-columns:1fr}.bins-next{grid-template-columns:1fr}}
.heat-top{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
.heat-grid{display:grid;grid-template-columns:minmax(250px,.85fr) 1.7fr;gap:17px;align-items:start}
.boiler{justify-content:flex-start}
.boiler .card-body{justify-content:flex-start}
.boiler-art{width:100%;max-width:210px;height:auto;color:var(--symbol);margin:4px auto 2px;overflow:visible}
.boiler-art .flame{fill:transparent;stroke:var(--symbol);transform-box:fill-box;transform-origin:50% 100%}
.boiler.heating .boiler-art .flame{fill:var(--hot);stroke:var(--hot);animation:flame 1.1s ease-in-out infinite alternate;filter:drop-shadow(0 0 6px var(--hot))}
.boiler-art .flow{stroke-dasharray:4 7;opacity:.4}
.boiler.heating .boiler-art .flow{stroke:var(--hot);opacity:1;animation:current 1s linear infinite}
.boiler.heating .boiler-art .pump{animation:orbit 1.4s linear infinite;transform-box:fill-box;transform-origin:center}
@keyframes flame{to{transform:scale(1.1,.86)}}
.heat-rooms{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
.heat-room{min-height:196px;justify-content:flex-start;padding-left:24px}
.heat-room .label small{font-weight:400;color:var(--muted);margin-left:4px}
.heat-room .heat-note{font-size:11.5px;color:var(--muted)}
.heat-room.flow .heat-note{color:var(--accent);font-weight:500}
.heat-room.wait .heat-note{color:var(--warn);font-weight:500}
.heat-room .floor{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted)}
.heat-room .floor.on{color:var(--accent)}
.heat-room .floor svg{width:14px;height:14px}
.heat-room::before{content:'';position:absolute;left:10px;top:20px;bottom:20px;width:3px;border-radius:3px;background:color-mix(in srgb,var(--muted) 22%,transparent)}
.heat-room.flow::before{background:linear-gradient(var(--hot),transparent 45%,var(--hot));background-size:100% 200%;animation:pipe 1.5s linear infinite;box-shadow:0 0 8px color-mix(in srgb,var(--hot) 60%,transparent)}
.heat-room.wait::before{background:var(--warn)}
@keyframes pipe{to{background-position:0 -200%}}
.heat-foot{display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:17px;margin-top:17px}
.heat-foot .tile{min-height:130px;justify-content:flex-start}
.preset.arm{outline:2px dashed var(--accent);outline-offset:2px}
@media(max-width:950px){.heat-grid,.heat-foot{grid-template-columns:1fr}}
@media(max-width:600px){.heat-rooms{grid-template-columns:1fr}}
.inner.enter :is(.room-banner,.status-banner,.weather-hero){animation:dimple .85s cubic-bezier(.2,.8,.25,1) both}
.inner.enter :is(.block-head,.heat-top,.page-title,.intro){animation:rise .5s ease both;animation-delay:calc(var(--i,0) * 55ms)}
.entity{position:relative}
.bin-row{position:relative}
.inner.enter :is(.entity,.tile,.hour,.day,.bin-row){--d:calc(var(--i,0) * 60ms + 100ms);animation:emerge .95s cubic-bezier(.45,.05,.2,1) backwards;animation-delay:var(--d)}
.inner.enter :is(.entity,.tile,.hour,.day,.bin-row)::before{content:'';position:absolute;left:50%;top:50%;width:50px;height:50px;margin:-25px;border-radius:50%;z-index:4;pointer-events:none;background:var(--concave);box-shadow:var(--sunken-sm),inset 0 0 0 1px color-mix(in srgb,var(--hot) 18%,transparent);animation:pit .95s cubic-bezier(.3,.7,.3,1) both;animation-delay:var(--d)}
.inner.enter :is(.entity,.tile,.hour,.day,.bin-row) > *{animation:emerge-in .5s ease-out backwards;animation-delay:calc(var(--d) + 520ms)}
.inner.enter .room-strip{animation:rise .5s .35s ease both}
@keyframes emerge{
  0%{clip-path:circle(0 at 50% 50%)}
  28%,46%{clip-path:circle(27px at 50% 50%)}
  100%{clip-path:circle(140% at 50% 50%)}
}
@keyframes pit{0%{transform:scale(0)}28%,46%{transform:scale(1);opacity:1}72%{transform:scale(2.6);opacity:0}100%{opacity:0}}
@keyframes emerge-in{from{opacity:0;transform:translateY(5px) scale(.96)}}
@keyframes dimple{from{clip-path:circle(0% at 50% 50%);box-shadow:var(--sunken)}to{clip-path:circle(150% at 50% 50%)}}
@keyframes float{50%{translate:0 -7px}}
@keyframes contact{50%{scale:.82;opacity:.6}}
@keyframes halo{50%{scale:1.07;opacity:.73}}
@keyframes glow{50%{filter:brightness(1.12)}}
@keyframes orbit{to{transform:rotate(360deg)}}
@keyframes ink{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes reveal{to{opacity:1;transform:scale(1) translateX(0)}}
@keyframes wave{0%,12%{opacity:.25;transform:scale(.8)}50%{opacity:.9}100%{opacity:.13;transform:scale(1.13)}}
@keyframes current{to{stroke-dashoffset:-24}}
@keyframes shrink{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@keyframes room-glow{50%{opacity:.45}}
@keyframes rise{from{transform:translateY(6px);opacity:0}}
@keyframes ignite{to{transform:scale(70);opacity:0}}
@media(max-width:950px){.entity-grid,.overview,.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.connection{display:none}.nav button{padding-inline:11px}}
@media(max-width:480px){.cards{grid-template-columns:1fr}.nav{overflow-x:auto;scrollbar-width:none}.nav button{flex:none!important}}
@media(max-width:730px){.rooms{grid-template-columns:repeat(2,minmax(0,1fr))}.activity{grid-template-columns:1fr}.stage{min-height:300px}.orb-zone{min-height:298px}.stage-copy{padding-left:24px}.stage-foot{left:24px}.clock{font-size:clamp(54px,12vw,78px)}}
@media(max-width:480px){
  .aura{padding-inline:13px}.top{flex-wrap:wrap;gap:0;padding:10px 0 6px;min-height:0;margin-bottom:12px}.top-right{order:1}.nav{order:2;width:100%;margin-top:8px}.nav button{flex:1;padding-inline:8px}
  .stage{border-radius:22px;grid-template-columns:1fr 112px;min-height:0}.orb-zone{min-height:132px;margin-right:4px}.stage-copy{padding:14px 0 14px 15px}.clock{font-size:44px;margin:2px 0 1px}.stage-foot{display:none!important}.orbit{opacity:.45}.date{font-size:9px;gap:5px;letter-spacing:.07em}.date::before{width:10px}
  .stage-copy:not(.is-event) .headline{font-size:20px}.headline{font-size:clamp(22px,6vw,30px)}#summary{gap:5px;margin-top:9px}.state-chip{padding:3px 7px;font-size:10px}.state-chip svg{width:11px;height:11px}
  .stage-foot{left:14px;right:11px;min-height:36px;font-size:10px}.stage-foot button{min-height:27px;font-size:10px;padding:4px 9px}.weather svg{width:12px;height:12px}
  .orb{width:64px}.orbit,.orbit-halo{width:150px}.orb-caption{display:none}.orb-contact{top:76%;width:52px;height:10px}.scene{inset:6% -6%}.stage[data-awake=true] .orb{--orb-x:-60%;--orb-y:55%;--orb-size:.4}.stage-copy.is-event .headline{font-size:22px;margin-top:6px}
  .presets{flex-wrap:nowrap;overflow-x:auto;gap:8px;margin:10px -13px 0;padding:6px 13px 12px;scrollbar-width:none}.presets::-webkit-scrollbar{display:none}.preset{flex:none}.preset{padding:8px 12px 8px 10px;font-size:12.5px;border-radius:14px}.preset svg{width:15px;height:15px}
  .overview,.rooms{gap:12px}.tile{border-radius:19px;padding:12px 12px 14px}.overview .tile{min-height:178px}.label{font-size:12px}.label svg{width:24px;height:24px;padding:4px}.arrow{top:9px;right:9px;width:24px;height:24px}.arrow svg{width:11px;height:11px}
  .dial{width:84px;height:72px}.dial .mid{inset:21px 0 auto}.dial .mid b{font-size:19px}.dial .mid span{font-size:9px}.round{width:30px;height:30px;font-size:15px}.climate-row{gap:0}
  .section-head h2{font-size:24px}.room{min-height:104px}.bulb{top:6px;right:6px;width:42px;height:42px}.bulb::after{content:'';position:absolute;inset:-1px;border-radius:50%}.stage[data-awake=true] .close-x{display:grid}.room .label{max-width:calc(100% - 46px)}.room .tile-art{width:88px;height:65px}.entity-grid{grid-template-columns:1fr}.room-banner{padding:14px 110px 14px 16px}.room-banner .tile-art{width:125px;height:100px;right:0}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.scene svg{opacity:1;transform:none}.scene .beam,.room-banner .drawing{stroke-dashoffset:0}.signal-progress{display:none}}
`;
const glyphs = {
  home:'M3 11 12 3l9 8v9H3z M9 20v-6h6v6', rooms:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  light:'M8 16c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7 M8 17h8 M9 21h6', thermo:'M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z M12 10v7',
  bolt:'m13 2-9 12h7l-1 8 10-12h-8z', shield:'M12 3 20 6v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M9 12l2 2 4-4',
  sofa:'M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3 M5 11a2 2 0 0 0-3 2v5h20v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-1-2 M5 18v2m14-2v2',
  kitchen:'M4 3v7a3 3 0 0 0 6 0V3 M7 3v18 M17 3c-2 2-3 6-3 10h4V3z M18 13v8', bed:'M3 6v14m18-7v7 M3 13h18v5H3 M6 13V9h5v4 M11 9h7a3 3 0 0 1 3 3v1',
  bath:'M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z M5 12V5a2 2 0 0 1 4 0 M7 19l-1 2m11-2 1 2', wash:'M4 3h16v18H4z M4 8h16 M7 5.5h1m3 0h1 M16 14.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  door:'M3 21h18 M6 21V4h12v17 M10 13h1', weather:'M5 17a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z',
  moon:'M20 15A8.5 8.5 0 0 1 9 4a8.5 8.5 0 1 0 11 11z', sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M12 2v2m0 16v2M2 12h2m16 0h2 M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  power:'M12 2v9 M7 5a8 8 0 1 0 10 0', arrow:'M5 12h14m-6-6 6 6-6 6', sensor:'M3 12h4l3-7 4 14 3-7h4', device:'M4 5h16v12H4z M8 21h8m-4-4v4',
  fan:'M12 12c-6 0-8-5-4-7 3-1 5 2 4 7 4-4 9-3 8 1-1 4-5 3-8-1-1 6-5 8-7 4-1-3 2-5 7-4z', water:'M12 3c2 4 6 7 6 12a6 6 0 0 1-12 0c0-5 4-8 6-12z',
  bell:'M4 18h16l-2-4V9a6 6 0 0 0-12 0v5z M10 21h4', spark:'M12 3v4m0 10v4M3 12h4m10 0h4 M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6',
  tree:'M12 3 6 10h3l-5 6h16l-5-6h3z M12 16v5', sunrise:'M3 18h18 M7 18a5 5 0 0 1 10 0 M12 4v4 M5 9l2 2m12-2-2 2',
  settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15l1.6 1.2-2 3.5-1.9-.8a7 7 0 0 1-1.6.9L15.2 22h-4l-.3-2.2a7 7 0 0 1-1.6-.9l-1.9.8-2-3.5L7 15a7 7 0 0 1 0-1.9L5.4 12l2-3.5 1.9.8a7 7 0 0 1 1.6-.9L11.2 6h4l.3 2.2a7 7 0 0 1 1.6.9l1.9-.8 2 3.5-1.6 1.2a7 7 0 0 1 0 2z',
  fire:'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 4 0-3 0-5 0-7z',
  flag:'M5 21V3.5 M5 4h14v9H5 M5 4h3.5v3H5zM12 4h3.5v3H12zM8.5 7H12v3H8.5zM15.5 7H19v3h-3.5zM5 10h3.5v3H5zM12 10h3.5v3H12z', trophy:'M8 4h8v5a4 4 0 0 1-8 0z M8 6H5a3 3 0 0 0 3 4 M16 6h3a3 3 0 0 1-3 4 M12 13v4 M8 21h8 M9 17h6v4H9z',
  bin:'M6.6 8h10.8l-1 11.9a1.8 1.8 0 0 1-1.8 1.6H9.4a1.8 1.8 0 0 1-1.8-1.6z M4.6 8h14.8 M9.6 8V5.6c0-.7.5-1.2 1.2-1.2h2.4c.7 0 1.2.5 1.2 1.2V8 M10.4 11.4v6.4M13.6 11.4v6.4',
  rain:'M5 13a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z M8 16l-1 4m5-4-1 4m5-4-1 4', snow:'M5 13a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z M8 17.5h.01M12 19.5h.01M16 17.5h.01M10 21.5h.01M14 21.5h.01',
  storm:'M5 13a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z M12 14l-2 4h4l-2 4', fog:'M4 8h16M3 12h18M5 16h14M7 20h10', wind:'M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8',
  partly:'M8 3v1.5M3.5 5.5l1 1M2 10h1.5 M12.5 9.5A4 4 0 0 0 5 11.5 M9 20a4 4 0 1 1 1-8 5 5 0 0 1 9 2 3 3 0 0 1 0 6z', clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M12 7v5l3 2',
  film:'M4 5h16v14H4z M8 5v14m8-14v14 M4 9h4m8 0h4M4 15h4m8 0h4', out:'M14 4h5v16h-5 M10 8l-4 4 4 4 M6 12h10',
};
const art = {
  light:'M12 81a61 61 0 0 1 117 0 M26 81a47 47 0 0 1 89 0 M41 81a31 31 0 0 1 60 0 M56 81a16 16 0 0 1 29 0',
  shield:'M16 69 72 38l59 32-57 31z M16 52l56-32 59 33-57 31z M16 35 72 3l59 33-57 31z',
  rooms:'M10 82V38h33V11h49v26h48v45 M43 38h49v44 M92 60h48 M10 62h33',
};
const roomArt = {
  sofa:['M8 79h132 M22 73V60h102v13 M27 58V43q0-9 9-9h74q9 0 9 9v15 M27 52h-8v20m100-20h8v20 M53 34v26m41-26v26 M87 29V9h36v20z M95 15h20 M95 21h17','M34 45h12v10H34z M55 45h15v10H55z'],
  kitchen:['M12 78h126 M19 72V37h107v35 M19 51h107 M42 52v19m32-19v19m27-19v19 M31 59h6m16 0h9m21 0h9 M20 29V12h48v17z M76 29V12h50v17z M70 38h27m-16-2v-8q0-5 6-5','M20 30h48v5H20z M77 30h49v5H77z'],
  bed:['M10 79h130 M20 72V44h15V30h75v14h15v28 M20 62h105 M20 69h105 M34 47h77l14 15H20z M40 45v-9h27v9m10 0v-9h27v9 M33 23V9h82v14 M74 10v12','M37 52h72l7 8H31z'],
  bath:['M15 78h126 M18 60h113m-106 0 4 11h91l5-11 M29 71v5m91-5v5 M30 58V31q0-8 9-8h8v7 M41 32h13 M41 37v5m5-5v8m6-8v5 M82 55V13h40v42 M82 42h40m-20-29v29','M85 16h34v23H85z'],
  wash:['M14 79h124 M27 72V19h42v53z M81 72V19h42v53z M27 31h42m12 0h42 M32 25h9m45 0h9 M63 51a15 15 0 1 1-30 0 15 15 0 0 1 30 0m54 0a15 15 0 1 1-30 0 15 15 0 0 1 30 0 M34 53q6-5 13 0t14 0m28 0q6-5 13 0t14 0','M41 50a7 7 0 1 0 14 0 7 7 0 1 0-14 0z'],
  door:['M10 79h130 M44 76V18h60v58 M55 76V24l40 6v46 M84 50h5 M31 17l42-13 43 13 M27 74h15m64 0h17 M16 64l12-12m92 0 12 12','M58 31l30 5v11l-30-2z'],
  tree:['M15 76h124 M31 74V41m-13 0 13-23 13 23z M60 74V30m-17 1 17-27 17 27z M107 74V46m-18 0 18-22 18 22z M37 61l16-7m68 8 10-4 M19 66l12 5','M69 60a6 6 0 1 0 12 0 6 6 0 1 0-12 0z'],
};
Object.assign(roomArt, {
  wc: ['M10 79h128 M30 8v71 M44 16h22v30H44z M50 12h10 M44 34H30 M66 46h44 M66 46v6q0 15 17 17h11q15-2 17-17v-6 M80 69l-3 10h24l-3-10 M108 46l4-24 M36 40h-6 M36 46a5 5 0 1 0 0-10',
       'M72 51h32q-2 9-16 10-14-1-16-10z'],
  garage: ['M8 79h132 M14 30 74 8l60 22 M22 27v52 M126 27v52 M36 35h76v44 M36 35v44 M36 35h76v20H36z M36 42h76 M36 49h76 M46 79v-7q0-4 4-5l8-6q3-2 7-2h18q4 0 7 2l8 6q4 1 4 5v7 M52 79a4 4 0 1 0 8 0 M88 79a4 4 0 1 0 8 0 M60 64h28',
           'M98 70h3 M47 70h3'],
  bed2: ['M8 79h132 M18 78V40q0-6 6-6h72q6 0 6 6v16 M14 56h94v14H14z M18 70v8 M104 70v8 M26 52v-5q0-5 5-5h20q5 0 5 5v5z M62 52v-5q0-5 5-5h20q5 0 5 5v5z M14 62h94 M60 56q8 3 14 0 M114 60h24v19h-24z M114 68h24 M126 60V44 M117 44h18l-4-12h-10z',
         'M117 44h18l-4-12h-10z'],
  desk: ['M8 79h132 M16 52h90 M22 52v27 M100 52v27 M76 52v14h24 M84 59h8 M40 20h44v26H40z M62 46v6 M54 52h16 M48 49h28 M120 36v20 M112 58h20 M114 58l-4 21 M130 58l4 21 M114 36h12v18h-12z',
         'M43 23h38v20H43z'],
  stairs: ['M8 79h18v-12h18v-12h18v-12h18v-12h18v-12h18v-12h24 M22 62 122 8 M34 69V56 M52 57V45 M70 45V34 M88 33V22 M106 21V11 M20 22h22v18H20z M31 22v18 M20 31h22',
           'M21 23h20v16H21z'],
});
Object.assign(glyphs, {wc: glyphs.bath, garage: glyphs.home, bed2: glyphs.bed, desk: glyphs.device, stairs: glyphs.door});
const signalScenes = `
  <svg class="scene-bell" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><circle class="bell-wave" cx="170" cy="108" r="92" stroke-width=".7" opacity=".33"/><circle class="bell-wave" cx="170" cy="108" r="74" stroke-width=".9" opacity=".56"/><circle cx="170" cy="108" r="58" stroke-width=".6" opacity=".65"/><path class="beam" pathLength="1" d="M138 128h64l-10-14V99a22 22 0 0 0-44 0v15z M160 139q10 13 20 0 M170 70v7" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 108h18m204 0h18M170 11v11m0 172v13" opacity=".5"/></g><circle cx="246" cy="55" r="3.3" fill="currentColor"/></svg>
  <svg class="scene-laundry" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><path class="beam" pathLength="1" d="M101 187V34q0-10 10-10h118q10 0 10 10v153q0 10-10 10H111q-10 0-10-10z M101 53h138 M115 39h27 m58 0h25" stroke-width="1"/><circle cx="170" cy="110" r="47" stroke-width="1.4"/><circle cx="170" cy="110" r="37" stroke-width=".65" opacity=".5"/><g class="drum" opacity=".63"><path d="M141 121q14-19 29-8t29-9" stroke-width="1.1"/><path d="M141 128q16-17 29-7t29-10" stroke-width=".7" opacity=".65"/></g><path class="beam" pathLength="1" d="m157 171 8 8 18-18" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 73h19m186 0h19m-224 74h19m186 0h19" opacity=".5"/></g></svg>
  <svg class="scene-energy" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><circle cx="170" cy="110" r="64" opacity=".55" stroke-width=".75"/><path class="beam" pathLength="1" d="m177 71-29 42h21l-6 35 32-48h-22z" stroke-width="1.5" stroke-linejoin="round"/><path class="current" d="M27 110h79m128 0h79M111 58l-20-21m138 21 20-21M111 162l-20 21m138-21 20 21" stroke-width=".8"/><circle cx="27" cy="110" r="4"/><circle cx="313" cy="110" r="4"/></g></svg>
  <svg class="scene-alert" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><circle class="bell-wave" cx="170" cy="108" r="94" stroke-width=".7"/><circle cx="170" cy="108" r="64" stroke-width=".7" opacity=".6"/><path class="beam" pathLength="1" d="m170 72 34 64h-68z M170 94v20" stroke-width="1.5" stroke-linejoin="round"/></g><circle cx="170" cy="125" r="1.9" fill="currentColor"/></svg>
  <svg class="scene-status" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><path class="beam" pathLength="1" d="m170 27 114 61v53l-114 56-114-56V88z M56 88l114 57 114-57 M170 145v52 M113 57l114 61v50 M227 57l-114 61v50 M56 113l114 57 114-57" stroke-width="1"/><path d="M170 15v11M38 141h17m230 0h17m-132 57v10" stroke-width=".7" opacity=".65"/></g><circle class="status-dot" cx="170" cy="145" r="4" fill="currentColor"/><circle class="status-dot" cx="227" cy="118" r="3" fill="currentColor"/></svg>`;
let LANG = 'fr';
const EN = {"Vues du tableau de bord": "Dashboard views", "Maison": "Home", "Pièces": "Rooms", "Climat": "Climate", "Chauffage": "Heating", "Météo": "Weather", "Énergie": "Energy", "Sécurité": "Security", "Poubelles": "Bins", "Réglages": "Settings", "Formule 1": "Formula 1", "État de la maison": "Home status", "Heure actuelle": "Current time", "Afficher l'événement ou l'état de la maison": "Show event or home status", "Consommation": "Power draw", "Fermer l'aperçu": "Close preview", "Fermer l'aperçu de l'événement": "Close event preview", "Scènes": "Scenes", "Maintenant": "Now", "Toutes les pièces": "All rooms", "Événements récents": "Recent events", "Changer de pièce": "Switch room", "Fermer": "Close", "Bonne nuit": "Good night", "Bonjour": "Good morning", "Bon après-midi": "Good afternoon", "Bonsoir": "Good evening", "Aucune pièce": "No room", "Alarme détectée": "Alarm detected", "allumé": "on", "chauffe": "heating", "Poubelles aujourd'hui": "Bins today", "Poubelles demain": "Bins tomorrow", "Lumières": "Lights", "Le chauffage est en marche": "Heating is on", "Appareils et pièces": "Devices and rooms", "Attention": "Attention", "La maison se repose": "Home is resting", "La maison est active": "Home is busy", "Tout est calme": "All calm", "{n} dans les pièces": "{n} in rooms", "lumière": "light", "lumières": "lights", "Tout éteindre": "Turn all off", "Tout allumer": "Turn all on", "bon marché": "cheap", "moyen": "average", "cher": "expensive", "Pas de capteur de puissance": "No power sensor", "capteur": "sensor", "capteurs": "sensors", "Fenêtres fermées": "Windows closed", "Autres fenêtres fermées": "Other windows closed", "Aucune mesure de fenêtre": "No window readings", "Pas de mesure": "No reading", "et {n} de plus": "and {n} more", "Afficher": "Show", "Pas de thermostat": "No thermostat", "arrêt": "off", "consigne": "target", "Baisser la température": "Lower temperature", "Monter la température": "Raise temperature", "Tout éteint": "All off", "Aucun appareil": "No devices", "entité": "entity", "entités": "entities", "Ouvrir": "Open", "Éteindre les lumières": "Turn off lights", "Allumer les lumières": "Turn on lights", "Aucune pièce. Ajoutez une liste « rooms » à la configuration de la carte.": "No rooms. Add a “rooms” list to the card configuration.", "Données de démonstration": "Demo data", "Connecté à HA": "Connected to HA", "Hors ligne": "Offline", "Passer au thème clair": "Switch to light theme", "Passer au thème sombre": "Switch to dark theme", "pièce": "room", "pièces": "rooms", "{n} lumières allumées": "{n} lights on", "toutes les lumières éteintes": "all lights off", "Pas de connexion à Home Assistant": "No connection to Home Assistant", "Événement": "Event", "Énergie · en direct": "Energy · live", "Consommation actuelle de la maison": "Current power draw of the house", "Aucune entité": "No entity", "Entité introuvable dans HA": "Entity not found in HA", "À": "At", "Dernier": "Last", "Détecté": "Detected", "Présence détectée": "Presence detected", "Rien": "Clear", "Pas d'état": "No state", "Indisponible": "Unavailable", "Inconnu": "Unknown", "Allumé": "On", "Éteint": "Off", "Refroidissement": "Cool", "Chaud/froid": "Heat/cool", "Inactif": "Idle", "Chauffe": "Heating", "Refroidit": "Cooling", "Déshumidification": "Dry", "Ventilation": "Fan only", "Ouvert": "Open", "Fermé": "Closed", "Verrouillé": "Locked", "Déverrouillé": "Unlocked", "Désarmé": "Disarmed", "Armé (présent)": "Armed home", "Armé (absent)": "Armed away", "Armé (nuit)": "Armed night", "Lecture": "Playing", "En pause": "Paused", "À la maison": "Home", "Absent": "Away", "À la base": "Docked", "Nettoyage": "Cleaning", "Retour à la base": "Returning", "Actif": "Active", "Terminé": "Finished", "Veille": "Standby", "Excellent": "Excellent", "Bon": "Good", "Moyen": "Moderate", "Mauvais": "Poor", "Très mauvais": "Very poor", "Erreur": "Error", "En marche": "Running", "Impression": "Printing", "Préparation": "Preparing", "Prêt": "Ready", "Nuit": "Night", "Vacances": "Vacation", "Armé": "Armed", "Armement": "Arming", "En attente": "Pending", "Nuageux": "Cloudy", "Partiellement nuageux": "Partly cloudy", "Pluie": "Rain", "Averses fortes": "Pouring", "Ensoleillé": "Sunny", "Nuit claire": "Clear night", "Neige": "Snow", "Brouillard": "Fog", "Venteux": "Windy", "Exceptionnel": "Exceptional", "Grêle": "Hail", "Orage": "Thunderstorm", "Orage et pluie": "Thunderstorm with rain", "Neige fondue": "Sleet", "Venteux et nuageux": "Windy and cloudy", "Marche/arrêt": "Power", "Luminosité": "Brightness", "{on} sur {n} allumées": "{on} of {n} on", "Médias": "Media", "Capteurs": "Sensors", "Appareils": "Devices", "Appareil": "Device", "Aucun appareil n'est encore associé à cette pièce dans la configuration de la carte.": "This room has no devices assigned in the card configuration yet.", "Ajoutez une liste « rooms » à la configuration de la carte pour choisir les appareils de cette pièce.": "Add a “rooms” list to the card configuration to choose this room’s devices.", "Lecture / pause": "Play / pause", "Volume −": "Volume down", "Volume +": "Volume up", "Plein": "Full", "Oui": "Yes", "Non": "No", "État": "Status", "Phase": "Stage", "Restant": "Remaining", "Progression": "Progress", "Fin": "Ends", "Couche": "Layer", "Couches": "Layers", "Tâche": "Job", "Buse": "Nozzle", "Buse · consigne": "Nozzle · target", "Plateau": "Bed", "Plateau · consigne": "Bed · target", "Filtre": "Filter", "Portions": "Portions", "Visites aujourd'hui": "Visits today", "Poids du chat": "Cat weight", "Durée de visite": "Visit length", "Utilisations": "Uses", "Dernière portion": "Last portion", "Batterie": "Battery", "Bac": "Bin", "Réservoir d'eau": "Water tank", "Température": "Temperature", "Nettoyer": "Clean", "Nourrir": "Feed", "Pause": "Pause", "Reprendre": "Resume", "Arrêt": "Stop", "Lumière": "Light", "humidité": "humidity", "fenêtre ouverte": "window open", "Moyenne {t} sur {n}": "Average {t} across {n}", "Aucune mesure de température": "No temperature readings", "Extérieur": "Outside", "Thermostats et climatisation": "Thermostats and air conditioning", "Puissance actuelle": "Power now", "Électricité aujourd'hui": "Electricity today", "Coût": "Cost", "Hier": "Yesterday", "Abonnement": "Standing charge", "Prix de l'électricité": "Electricity price", "Suivant": "Next", "Chauffage bon marché": "Cheap heating", "Gaz aujourd'hui": "Gas today", "Volume": "Volume", "Tarif": "Rate", "Eau hier": "Water yesterday", "Eau": "Water", "Égouts": "Sewerage", "Relevé": "Reading", "aujourd'hui": "today", "La maison consomme {p}": "The house is drawing {p}", "Consommation et coûts de vos compteurs": "Usage and costs from your meters", "Compteurs": "Meters", "Aucune entité de « energy_page » n'a été trouvée dans Home Assistant.": "None of the entities in “energy_page” were found in Home Assistant.", "Ajoutez une section « energy_page » à la configuration de la carte.": "Add an “energy_page” section to the card configuration.", "Tout va bien": "All good", "{n} sans mesure": "{n} without a reading", "batterie faible": "low battery", "batteries faibles": "low batteries", "Les capteurs fonctionnent, aucune alarme": "Sensors are working, no alarms", "Mode de sécurité": "Security mode", "Fenêtres": "Windows", "Fuites et CO": "Leaks and CO", "Mouvement et présence": "Motion and presence", "Sonnette": "Doorbell", "Personne": "Person", "Mouvement": "Motion", "Caméra éteinte": "Camera off", "Calme": "Quiet", "Caméras": "Cameras", "Pas d'aperçu": "No preview", "Enregistrement": "Recording", "Batteries des capteurs": "Sensor batteries", "Ajoutez une section « security_page » à la configuration de la carte.": "Add a “security_page” section to the card configuration.", "état de la piste": "track status", "dans {x}": "in {x}", "jour": "day", "jours": "days", "dans {n} h": "in {n} h", "dans {n} min": "in {n} min", "Séance": "Session", "En direct": "Live", "{s} en cours": "{s} is on", "Manche": "Round", "sur": "of", "Semaine de course": "Race week", "Les essais libres approchent": "First practice is close", "Essais libres 1 dans {x}": "First practice in {x}", "Leader {n} +{p} pts": "Leader {n} +{p} pts", "Pas de données": "No data", "en attente de l'état de la piste": "waiting for track status", "leader": "leader", "État de la piste": "Track status", "Tour": "Lap", "Sur le circuit": "At the track", "piste": "track", "Automatisation F1": "F1 automation", "automatisation active": "automation on", "automatisation inactive": "automation off", "ouvrir la pièce TV": "open the TV room", "La séance va commencer": "Session about to start", "maintenant": "now", "suivant": "next", "h": "hrs", "Jusqu'à la course": "Until the race", "Course {d} à {h}": "Race {d} at {h}", "{n} tours": "{n} laps", "week-end sprint": "sprint weekend", "Prochaine course": "Next race", "terminé": "finished", "manche": "round", "après {x}": "after {x}", "manches": "rounds", "Vainqueur sortant": "Defending winner", "partants": "started", "Derniers vainqueurs": "Recent winners", "Pole position → victoire": "Pole position → win", "lors des dernières courses ici": "in recent races here", "Abandons": "Did not finish", "des pilotes ces dernières années": "of drivers in recent years", "Tracé du circuit": "Track outline", "pluie": "rain", "vent": "wind", "Qualifications": "Qualifying", "Course": "Race", "Tours": "Laps", "Mode sans spoiler": "No-spoiler mode", "course": "race", "courses": "races", "Essais libres 1": "Practice 1", "Essais libres 2": "Practice 2", "Essais libres 3": "Practice 3", "Qualifications sprint": "Sprint qualifying", "En piste": "On track", "Positions": "Positions", "Direction de course": "Race control", "La maison pendant la course": "Home during the race", "lecture seule": "view only", "Programme du week-end": "Weekend schedule", "votre heure": "your time", "Dernière course": "Last race", "Pilotes": "Drivers", "Écuries": "Teams", "À propos du circuit": "About the circuit", "Météo de la course": "Race weather", "En bref": "At a glance", "Les positions apparaissent au début de la séance.": "Positions appear once the session starts.", "Aucun message.": "No messages.", "Pas de programme de séances.": "No session schedule.", "Aucun résultat.": "No results.", "Résultats masqués : mode sans spoiler actif.": "Results hidden: no-spoiler mode is on.", "Pas de classement.": "No standings.", "Classement masqué : mode sans spoiler actif.": "Standings hidden: no-spoiler mode is on.", "Pas de données sur le circuit.": "No circuit data.", "La prévision apparaît à l'approche de la course.": "The forecast appears closer to the race.", "L'intégration F1 Sensor est introuvable dans Home Assistant.": "The F1 Sensor integration was not found in Home Assistant.", "Drapeau vert": "Green flag", "piste libre, la course continue": "track clear, racing", "Drapeau jaune": "Yellow flag", "prudence, incident sur la piste": "caution, incident on track", "Double drapeau jaune": "Double yellow", "danger sur la piste": "danger on track", "Voiture de sécurité virtuelle": "Virtual SC", "neutralisation sur toute la piste": "neutralised on the whole track", "Fin de la VSC": "VSC ending", "la course reprend bientôt": "racing resumes shortly", "le peloton est derrière la voiture de sécurité": "the field is behind the safety car", "Drapeau rouge": "Red flag", "séance interrompue": "session stopped", "dégagé": "clear", "plutôt dégagé": "mostly clear", "nuageux": "cloudy", "brouillard": "fog", "bruine": "drizzle", "neige": "snow", "averses": "showers", "orage": "thunderstorm", "noir": "black", "brun": "brown", "jaune": "yellow", "PMC": "metals and plastics", "Votre propre calendrier": "Your own schedule", "vert": "green", "bleu": "blue", "gris": "grey", "violet": "purple", "rouge": "red", "poubelle {c}": "{c} bin", "recyclage": "recycling", "déchets verts": "garden waste", "déchets organiques": "food waste", "verre": "glass", "papier": "paper", "déchets résiduels": "general waste", "demain": "tomorrow", "dans {n} jours": "in {n} days", "Prochaine collecte {r}": "Next collection {r}", "Chargement du calendrier des collectes…": "Loading the collection schedule…", "Le calendrier ne contient aucune collecte à venir.": "The calendar has no upcoming collections.", "La collecte a lieu aujourd'hui. Les poubelles devraient déjà être sorties.": "Collection is today. The bins should already be out.", "Sortez-les ce soir.": "Put them out this evening.", "Ce qui sort ensuite": "What goes out next", "D'autres dates apparaîtront quand la commune les publiera.": "More dates will appear once the council publishes them.", "Prochaine date pour chaque poubelle": "Next date for each bin", "Prochaines collectes": "Upcoming collections", "Source": "Source", "depuis {d}": "from {d}", "d'après la prévision de cette heure": "from the forecast for this hour", "Vent": "Wind", "Direction": "Direction", "Humidité": "Humidity", "Point de rosée": "Dew point", "Pression": "Pressure", "Couverture nuageuse": "Cloud cover", "Indice UV": "UV index", "Visibilité": "Visibility", "Soleil": "Sun", "lever": "sunrise", "coucher": "sunset", "Lever du soleil": "Sunrise", "Coucher du soleil": "Sunset", "Aujourd'hui": "Today", "Demain": "Tomorrow", "En attente de la prévision de Home Assistant…": "Waiting for the forecast from Home Assistant…", "Prochaines heures": "Next hours", "Prochains jours": "Next days", "Aucune entité météo dans Home Assistant.": "No weather entity in Home Assistant.", "hors ligne": "offline", "chauffe – chaudière en marche": "heating – boiler on", "température atteinte": "temperature reached", "vanne {v}ouverte – chauffe": "valve {v}open – heating", "vanne {v}ouverte – attend la chaudière": "valve {v}open – waiting for the boiler", "vanne fermée": "valve closed", "Confort": "Comfort", "thermostat principal": "main thermostat", "Auto : {s} reprend son planning. Pièces inchangées.": "Auto: {s} returns to its own schedule. Rooms unchanged.", "Confort : {s} {a}°, autres pièces {b}°.": "Comfort: {s} {a}°, other rooms {b}°.", "Eco : {s} en économie, autres pièces {b}°.": "Eco: {s} economy, other rooms {b}°.", "Boost : toutes les pièces +{b}° au-dessus de leur consigne, sans retour automatique.": "Boost: all rooms +{b}° above their current target, no automatic return.", "{m} appliqué": "{m} set", "Le thermostat a refusé le changement.": "The thermostat rejected the change.", "Thermostat": "Thermostat", "installation en direct": "live system", "Chaudière": "Boiler", "En veille": "Standby", "Demande de chaleur": "Heat demand", "OUI – chauffe": "YES – heating", "Non – en veille": "No – standby", "Circuits actifs": "Active circuits", "Circulateur": "Circulation pump", "en marche": "running", "à l'arrêt": "stopped", "radiateur": "radiator", "Chauffage au sol": "Floor heating", "allumée": "on", "Ajoutez des pièces sous « heating_page → rooms ».": "Add rooms under “heating_page → rooms”.", "Touchez à nouveau pour appliquer.": "Tap again to apply.", "Un mode ne change les thermostats qu'au second appui.": "A mode changes the thermostats only on the second tap.", "coût": "cost", "Mode de chauffage": "Heating mode", "Fonctionnement de la chaudière aujourd'hui": "Boiler runtime today", "d'après la chaudière": "from the boiler", "d'après la demande des thermostats": "from thermostat demand", "Mode du système": "System mode", "veille": "standby", "Clair": "Light", "Sombre": "Dark", "Système": "System", "Cet écran": "This screen", "Le thème et la langue sont mémorisés sur cet appareil. Les autres écrans gardent leur propre choix.": "Theme and language are remembered on this device. Other screens keep their own choice.", "Langue": "Language", "Comme Home Assistant": "Same as Home Assistant", "Tableau de bord": "Dashboard", "Les pièces et les appareils se règlent dans la configuration de la carte (liste « rooms »).": "Rooms and devices are set in the card configuration (the “rooms” list).", "Seul un administrateur peut modifier le tableau de bord.": "Only an administrator can change the dashboard.", "Modifier le tableau de bord": "Edit dashboard", "Afficher le menu HA": "Show HA menu", "Compte": "Account", "administrateur": "administrator", "utilisateur": "user", "Connexion": "Connection", "Connecté": "Connected", "Version de HA": "HA version", "Les appareils, intégrations, utilisateurs et autres tableaux de bord se gèrent dans Home Assistant.": "Devices, integrations, users and other dashboards are managed in Home Assistant.", "Ouvrir les réglages de Home Assistant": "Open Home Assistant settings", "affiché dans le menu": "shown in the menu", "masqué": "hidden", "aucune donnée dans Home Assistant": "no data in Home Assistant", "Masquer l'onglet {n}": "Hide the {n} tab", "Afficher l'onglet {n}": "Show the {n} tab", "Onglets du menu": "Menu tabs", "Choisissez les onglets affichés sur cet appareil. Le navigateur mémorise le choix, comme le thème. Pour le définir sur tous les appareils, utilisez <code>hidden_tabs</code> dans la configuration de la carte. Maison et Réglages sont toujours affichés.": "Choose which tabs are shown on this device. The browser remembers the choice, like the theme. To set it for every device, use <code>hidden_tabs</code> in the card configuration. Home and Settings are always shown.", "sécurité": "security", "Configuration prête à l'emploi": "Ready-made configuration", "La carte a repris ces éléments de vos pièces Home Assistant : {parts} ({rooms}, {ents}). Copiez le YAML et collez-le dans l'éditeur du tableau de bord (⋮ → Modifier le tableau de bord → ⋮ → Éditeur de configuration) à la place de cette carte, puis renommez et ajoutez des appareils.": "The card picked these from your Home Assistant areas: {parts} ({rooms}, {ents}). Copy the YAML and paste it in the dashboard editor (⋮ → Edit dashboard → ⋮ → Raw configuration editor) in place of this card, then rename things and add devices.", "Le tableau de bord utilise votre configuration. Voici ce que la carte en a lu.": "The dashboard uses your configuration. Below is what the card read from it.", "Masquer le YAML": "Hide YAML", "Afficher le YAML": "Show YAML", "Copier": "Copy", "YAML copié dans le presse-papiers": "YAML copied to the clipboard", "Le navigateur bloque le presse-papiers. Sélectionnez le YAML ci-dessous et copiez-le à la main.": "The browser blocks the clipboard. Select the YAML below and copy it manually.", "L'appareil a refusé la commande.": "The device rejected the command.", "Le lecteur a refusé la commande.": "The player rejected the command.", "Impossible de changer le mode.": "Could not change the mode.", "Home Assistant a refusé la commande.": "Home Assistant rejected the command.", "Impossible de changer la luminosité.": "Could not change the brightness.", "Impossible d'allumer les lumières": "Could not turn on the lights", "Impossible d'éteindre les lumières": "Could not turn off the lights", "Impossible d'éteindre les lumières.": "Could not turn off the lights.", "{n} éteintes": "Turned off {n}", "Le thermostat a refusé la température.": "The thermostat rejected the temperature.", "Impossible d'activer la scène.": "Could not activate the scene.", "Séchage terminé": "Drying finished", "Lavage terminé": "Washing finished", "Un capteur a détecté une alarme": "A sensor detected an alarm event", "On a sonné à la porte": "The doorbell was pressed", "Le programme est terminé": "The program has finished"};
const T = (text, vars) => {
  let out = LANG === 'en' && Object.prototype.hasOwnProperty.call(EN,text) ? EN[text] : text;
  if (vars) out = String(out).replace(/\{(\w+)\}/g,(m,k)=>k in vars ? String(vars[k]) : m);
  return out;
};
const loc = () => LANG === 'en' ? 'en-GB' : 'fr-BE';
const setLang = lang => { if (lang === LANG) return; LANG = lang; number = new Intl.NumberFormat(loc(),{maximumFractionDigits:1}); };
const labels = {light:'Lumières',switch:'Interrupteurs',climate:'Thermostats et clim',sensor:'Capteurs',binary_sensor:'Capteurs binaires',weather:'Météo',media_player:'Médias',cover:'Rolety i bramy',fan:'Wentylatory',vacuum:'Aspirateurs',camera:'Caméras',lock:'Zamki',alarm_control_panel:'Alarmy',automation:'Automatyzacje',script:'Skrypty',scene:'Scènes',person:'Osoby',device_tracker:'Lokalizacja',update:'Aktualizacje',button:'Boutons',event:'Événements',input_boolean:'Interrupteurs virtuels',number:'Champs numériques',select:'Listes de choix',humidifier:'Humidificateurs',water_heater:'Chauffe-eau',calendar:'Calendriers',timer:'Minutniki',sun:'Soleil',counter:'Compteurs'};
const glyphFor = {light:'light',switch:'power',climate:'thermo',sensor:'sensor',binary_sensor:'sensor',weather:'weather',fan:'fan',lock:'door',cover:'door',camera:'shield',alarm_control_panel:'shield',automation:'bolt',event:'bell',input_boolean:'power',humidifier:'water',water_heater:'water',update:'arrow',button:'power',sun:'sun',scene:'spark'};
const stateLabels = {unavailable:'Indisponible',unknown:'Inconnu',on:'Allumé',off:'Éteint',heat:'Chauffage',cool:'Refroidissement',heat_cool:'Chaud/froid',auto:'Auto',idle:'Inactif',heating:'Chauffe',cooling:'Refroidit',dry:'Déshumidification',fan_only:'Ventilation',open:'Ouvert',closed:'Fermé',locked:'Verrouillé',unlocked:'Déverrouillé',disarmed:'Désarmé',armed_home:'Armé (présent)',armed_away:'Armé (absent)',armed_night:'Armé (nuit)',triggered:'Alarm',playing:'Lecture',paused:'En pause',home:'À la maison',not_home:'Absent',cloudy:'Nuageux',partlycloudy:'Partiellement nuageux',rainy:'Pluie',pouring:'Averses fortes',sunny:'Ensoleillé','clear-night':'Nuit claire',snowy:'Neige',fog:'Brouillard',windy:'Venteux',docked:'À la base',cleaning:'Nettoyage',returning:'Retour à la base',active:'Actif',finished:'Terminé',standby:'Veille',online:'Online',offline:'Offline',excellent:'Excellent',good:'Bon',moderate:'Moyen',fair:'Moyen',poor:'Mauvais',very_poor:'Très mauvais',finish:'Terminé',failed:'Erreur',running:'En marche',printing:'Impression',prepare:'Préparation',pause:'En pause',ready:'Prêt',recording:'Enregistrement',streaming:'En direct'};
const alarmShort = {disarmed:'Désarmé',armed_home:'À la maison',armed_away:'Absent',armed_night:'Nuit',armed_vacation:'Vacances',armed_custom_bypass:'Armé',arming:'Armement',pending:'En attente',triggered:'Alarm!'};
const groups = {lights:{label:'Lumières',glyph:'light'}, climate:{label:'Climat',glyph:'thermo'}, energy:{label:'Énergie',glyph:'bolt'}, security:{label:'Sécurité',glyph:'shield'}};
const securityClasses = new Set(['door','window','opening','garage_door','lock','moisture','smoke','gas','carbon_monoxide','safety','tamper','motion','occupancy']);
const criticalClasses = new Set(['moisture','smoke','gas','carbon_monoxide','safety','tamper']);
const openingClasses = new Set(['door','window','opening','garage_door']);
const toggleDomains = new Set(['light','switch','fan','input_boolean']);
let number = new Intl.NumberFormat('fr-BE',{maximumFractionDigits:1});
const collator = new Intl.Collator('fr',{numeric:true,sensitivity:'base'});
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[key] || glyphs.device}"/></svg>`;
function drawing(key,room=false) {
  const design = room && roomArt[key];
  const accent = room ? design?.[1] && `<path class="room-glow" d="${design[1]}"/>` : '<circle class="active-mark" cx="116" cy="28" r="2.7"/>';
  return `<svg class="tile-art" viewBox="0 0 148 82" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${room ? '<path class="architect" d="M8 78h132m-6-57h6m-3-3v6M13 27h7m-3.5-3.5v7"/>' : ''}${accent || ''}<path pathLength="1" class="drawing" d="${design?.[0] || art[key] || art.rooms}"/></svg>`;
}
const fold = value => String(value ?? '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const available = row => row && !['unknown','unavailable'].includes(row.state);
const format = (value, unit = '') => { const u = String(unit ?? '').replace(/[<>&"'`]/g,''); return value == null || value === '' || !Number.isFinite(Number(value)) ? '—' : `${number.format(Number(value))}${u ? (u === '°' ? '' : ' ') + u : ''}`; };
function roomIcon(name) {
  const plain = fold(name);
  const styles = [[/(^| )wc( |$)|toilet|toilette/,'wc'],[/salle de bain|salle de douche|bain|douche|bath/,'bath'],[/garage/,'garage'],[/chambre|bed|kid|child/,'bed2'],[/bureau|office/,'desk'],[/escalier|stairs/,'stairs'],[/buanderie|laundry|utility/,'wash'],[/jardin|terrasse|garden|outside/,'tree'],[/cuisine|salle a manger|kitchen|dining/,'kitchen'],[/salon|polyvalent|living|lounge|family/,'sofa'],[/hall|entree/,'door']];
  return styles.find(([match]) => match.test(plain))?.[1] || 'rooms';
}
function presetIcon(name) {
  const plain = fold(name);
  const styles = [[/morning|wake/,'sunrise'],[/evening|relax/,'sofa'],[/film|movie|kino|tv/,'film'],[/night|sleep|spa/,'moon'],[/away|leave/,'out']];
  return styles.find(([match]) => match.test(plain))?.[1] || 'spark';
}
const listOf = value => (Array.isArray(value) ? value : value ? [value] : []).map(item=>typeof item === 'string' ? {entity:item} : item).filter(item=>item && typeof item.entity === 'string');
const pages = {home:'', rooms:'pieces', climate:'climat', heating:'chauffage', openings:'ouvertures', car:'voiture', network:'reseau', more:'plus', weather:'meteo', energy:'energie', security:'securite', bins:'poubelles', f1:'f1', settings:'reglages'};
const tabNames = {rooms:'Pièces',climate:'Climat',heating:'Chauffage',openings:'Ouvertures',suite:'Chambre parentale',ac:'Clim',car:'Voitures',network:'Réseau',more:'Plus',weather:'Météo',energy:'Énergie',security:'Sécurité',bins:'Poubelles',f1:'F1'};
function tvArt(on, label, sub) {
  const id = `tv${++carArtSeq}`;
  const txt = (s, y, size, op) => s ? `<text x="150" y="${y}" text-anchor="middle" font-size="${size}" font-weight="500" fill="currentColor" opacity="${op}" stroke="none">${escapeHTML(String(s).slice(0, 26))}</text>` : '';
  return `<svg class="av-art av-tv${on ? ' on' : ''}" viewBox="0 0 300 190" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
    <defs><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--hot)" stop-opacity=".30"/><stop offset=".55" stop-color="var(--aqua)" stop-opacity=".16"/><stop offset="1" stop-color="var(--hot)" stop-opacity=".22"/></linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <path d="M10 176h280" opacity=".4"/>
    <rect x="14" y="14" width="272" height="153" rx="4"/>
    <rect class="av-screen" x="19" y="19" width="262" height="143" rx="2" ${on ? `fill="url(#${id}s)"` : ''}/>
    ${on ? `<path d="M19 19h120L95 162H19z" fill="url(#${id}g)" stroke="none"/>` : '<path d="M30 30 112 150M60 24 150 150" opacity=".14"/>'}
    <path d="M52 167l-9 9h22l-4-9M248 167l9 9h-22l4-9" opacity=".8"/>
    <circle class="av-led" cx="150" cy="165" r="1.8"/>
    ${on ? txt(label, 86, 17, 1) + txt(sub, 108, 11, .7) : ''}
  </svg>`;
}
function avrArt(on, source, mode, volume, muted) {
  const t = (s, x, y, size, anchor, op = 1) => s ? `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="500" fill="currentColor" opacity="${op}" stroke="none">${escapeHTML(String(s).slice(0, 22))}</text>` : '';
  const ticks = Array.from({length: 17}, (_, i) => { const a = (-135 + i * 16.9) * Math.PI / 180; return `<path d="M${(246 + 33 * Math.sin(a)).toFixed(1)} ${(66 - 33 * Math.cos(a)).toFixed(1)}L${(246 + 38 * Math.sin(a)).toFixed(1)} ${(66 - 38 * Math.cos(a)).toFixed(1)}" opacity=".5"/>`; }).join('');
  const vol = volume == null ? null : Math.max(0, Math.min(1, volume)), ang = (-135 + (vol ?? 0.5) * 270) * Math.PI / 180;
  return `<svg class="av-art av-avr${on ? ' on' : ''}" viewBox="0 0 300 130" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 124h284" opacity=".4"/>
    <rect x="8" y="14" width="284" height="106" rx="7"/><path d="M8 22h284M8 112h284" opacity=".25"/>
    <circle cx="26" cy="40" r="8"/><path d="M26 34v7" stroke-width="1.8"/><circle class="av-led" cx="26" cy="58" r="2.2"/>
    <circle cx="58" cy="76" r="17"/><circle cx="58" cy="76" r="11" opacity=".5"/><path d="M58 63v8" stroke-width="2"/>
    <rect class="av-display" x="86" y="30" width="112" height="46" rx="4"/>
    ${on ? t(source || '—', 142, 52, 15, 'middle') + t(mode || '', 142, 68, 8.5, 'middle', .75) + (vol != null ? t(muted ? 'MUTE' : `VOL ${Math.round(vol * 100)}`, 192, 40, 7.5, 'end', .8) : '') : ''}
    <path d="M92 90h100M92 100h100" opacity=".25"/>
    ${[96, 112, 128, 144, 160, 176].map(x => `<rect x="${x - 6}" y="84" width="12" height="7" rx="2" opacity=".6"/>`).join('')}
    <g opacity=".7"><circle cx="212" cy="98" r="3"/><rect x="26" y="96" width="22" height="9" rx="2"/><rect x="52" y="96" width="14" height="9" rx="2"/></g>
    ${ticks}<circle cx="246" cy="66" r="25"/><circle class="av-knob" cx="246" cy="66" r="19"/>
    <path d="M${(246 + 6 * Math.sin(ang)).toFixed(1)} ${(66 - 6 * Math.cos(ang)).toFixed(1)}L${(246 + 17 * Math.sin(ang)).toFixed(1)} ${(66 - 17 * Math.cos(ang)).toFixed(1)}" stroke-width="2.4"/>
    <path d="M30 118v6M270 118v6" opacity=".6"/>
  </svg>`;
}
const pcArt = `<svg class="pc-art" viewBox="0 0 200 190" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="14" y="14" width="118" height="84" rx="8"/><rect class="pc-screen" x="21" y="21" width="104" height="70" rx="3"/>
  <path class="pc-bars" d="M32 36h46M32 48h70M32 60h34M32 72h58"/>
  <path d="M73 98v20M50 118h46" opacity=".8"/>
  <rect x="22" y="142" width="104" height="20" rx="5"/><path d="M32 152h6M44 152h6M56 152h6M68 152h6M80 152h6M92 152h6M104 152h12" opacity=".6"/>
  <rect x="146" y="30" width="40" height="132" rx="8"/><circle class="pc-led" cx="166" cy="44" r="3"/><path d="M154 56h24" opacity=".5"/>
  <circle cx="166" cy="96" r="15" opacity=".8"/>
  <g class="pc-fan"><path d="M166 96v-11M166 96l9.5 5.5M166 96l-9.5 5.5" stroke-width="2"/></g>
  <path d="M154 140h24M154 148h24" opacity=".5"/>
</svg>`;
const apKinds = {
  hob: 'Plaques', dishwasher: 'Lave-vaisselle', steam_oven: 'Four vapeur', microwave: 'Micro-ondes',
  toaster: 'Grille-pain', kettle: 'Bouilloire', towel: 'Sèche-serviettes', heater: 'Radiateur d\'appoint', coffee: 'Machine à café', washer: 'Lave-linge', dryer: 'Sèche-linge', iron: 'Fer à repasser',
};
const apStatus = {
  off: 'Éteint', inactive: 'Éteint', unavailable: 'Indisponible', unknown: '—',
  on: 'Allumé', heat_cool: 'Chauffe', heat: 'Chauffe', standby: 'Veille', idle: 'Prêt', ready: 'Prêt',
  in_use: 'En cours', run: 'En cours', programmed: 'Programmé', waiting_to_start: 'Départ différé', delayedstart: 'Départ différé',
  pause: 'En pause', program_ended: 'Terminé', finished: 'Terminé', program_interrupted: 'Interrompu', aborting: 'Arrêt en cours',
  actionrequired: 'Action requise', failure: 'Défaut', error: 'Défaut', rinse_hold: 'Maintien rinçage', service: 'Service', supercooling: 'Refroidissement',
};
const apPhase = {
  not_running: '', drying: 'Séchage', main_wash: 'Lavage', pre_wash: 'Prélavage', rinse: 'Rinçage', final_rinse: 'Rinçage final', cleaning: 'Nettoyage',
  intermediatespin: 'Essorage intermédiaire', finalspin: 'Essorage', spin: 'Essorage', washing: 'Lavage', rinsing: 'Rinçage', prewash: 'Prélavage',
  drain: 'Vidange', pump_out: 'Vidange', heating: 'Chauffe', cooling_down: 'Refroidissement', steam: 'Vapeur',
};
const apModeOf = (modes, w) => (modes || []).filter(m => w > Number(m.above)).sort((a, b) => Number(b.above) - Number(a.above))[0] || null;
const apSeg = v => String(v ?? '').split('.').pop();
const apHuman = v => { const t = apSeg(v).replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1) : ''; };
function apArt(kind, on, run, plates, blow) {
  const cls = `ap-art ap-${kind}${on ? ' on' : ''}${run ? ' run' : ''}${blow ? ' blow' : ''}`, head = `<svg class="${cls}" viewBox="0 0 200 150" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
  const bodies = {
    dishwasher: `<rect x="40" y="10" width="120" height="130" rx="10"/><path d="M40 34h120"/><circle class="ap-led" cx="56" cy="22" r="3"/><path d="M70 22h38" opacity=".5"/><circle cx="146" cy="22" r="5" opacity=".6"/>
      <rect class="ap-glow" x="52" y="46" width="96" height="84" rx="6"/><path d="M60 118h80" opacity=".4"/><g class="ap-drum"><path d="M70 96h60" stroke-width="2"/><circle cx="100" cy="96" r="3.5"/></g>
      <g class="ap-water"><path d="M78 66v12M100 62v14M122 66v12M89 74v10M111 74v10"/></g>`,
    hob: (() => {
      const pos = [[62, 60, 18], [138, 60, 18], [62, 100, 14], [138, 100, 20]];
      return `<rect x="16" y="30" width="168" height="94" rx="12"/>` + pos.map(([x, y, r], i) => {
        const lit = (plates?.[i] || 0) > 0;
        return `<circle class="ap-plate${lit ? ' lit' : ''}" cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${Math.round(r / 2)}" opacity=".45"/>${lit ? `<g class="ap-heat"><path d="M${x - 5} ${y - r - 4}v-8M${x + 5} ${y - r - 4}v-8"/></g>` : ''}`;
      }).join('') + `<path d="M92 112h16" opacity=".5"/><circle class="ap-led" cx="100" cy="42" r="3"/>`;
    })(),
    steam_oven: `<rect x="30" y="14" width="140" height="122" rx="10"/><path d="M30 40h140"/><circle cx="52" cy="27" r="5" opacity=".7"/><circle cx="72" cy="27" r="5" opacity=".7"/><rect x="108" y="20" width="48" height="14" rx="4" opacity=".6"/><circle class="ap-led" cx="98" cy="27" r="2.6"/>
      <rect class="ap-glow" x="46" y="52" width="108" height="72" rx="8"/><path d="M60 74h80M60 98h80" opacity=".3"/>
      <g class="ap-steam"><path d="M78 112c-8-10 8-16 0-26M100 112c-8-10 8-16 0-26M122 112c-8-10 8-16 0-26"/></g>`,
    microwave: `<rect x="14" y="30" width="172" height="96" rx="10"/><rect class="ap-glow" x="26" y="42" width="102" height="72" rx="6"/><path d="M136 42v72" opacity=".5"/>
      <g opacity=".7"><circle cx="152" cy="54" r="3"/><circle cx="168" cy="54" r="3"/><circle cx="152" cy="68" r="3"/><circle cx="168" cy="68" r="3"/><circle cx="152" cy="82" r="3"/><circle cx="168" cy="82" r="3"/></g><circle class="ap-led" cx="160" cy="102" r="4"/>
      <g class="ap-wave"><path d="M44 78c9-9 18 9 27 0s18 9 27 0"/><path d="M44 94c9-9 18 9 27 0s18 9 27 0" opacity=".6"/></g><path d="M30 126v6M170 126v6"/>`,
    toaster: `<rect x="26" y="52" width="148" height="68" rx="24"/><rect class="ap-slot" x="46" y="46" width="48" height="10" rx="5"/><rect class="ap-slot" x="106" y="46" width="48" height="10" rx="5"/>
      <path d="M174 70h12M174 96h12" opacity=".7"/><rect x="184" y="64" width="6" height="14" rx="3"/><circle class="ap-led" cx="42" cy="104" r="3.5"/><path d="M50 120v8M150 120v8"/>
      <g class="ap-heat"><path d="M70 40v-14M130 40v-14M84 40v-10M116 40v-10"/></g>`,
    kettle: `<path d="M58 128 64 44c1-12 9-18 20-18h32c11 0 19 6 20 18l6 84z"/><path d="M60 128h80" stroke-width="2"/><path d="M50 134h100" opacity=".7"/>
      <path d="M78 26c2-12 42-12 44 0" opacity=".8"/><path d="M136 56c22 0 26 44 2 50"/><path d="M64 52 38 34" stroke-width="2.4"/>
      <rect class="ap-glow" x="72" y="62" width="12" height="52" rx="6"/><path class="ap-heat" d="M78 108V78" stroke-width="3"/><circle class="ap-led" cx="100" cy="120" r="3"/>
      <g class="ap-steam"><path d="M34 26c-6-8 6-12 0-20M24 30c-6-8 6-12 0-20"/></g>`,
    towel: `<path d="M58 10v118M142 10v118" stroke-width="2.4"/><path d="M58 14h84" opacity=".7"/>
      <g class="ap-bars"><path d="M58 24h84M58 36h84M58 48h84M58 60h84M58 72h84M58 84h84"/></g>
      <path d="M70 30h60v40c0 6-6 8-10 4l-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6c-4 4-8 2-8-4z" opacity=".55"/>
      <rect x="62" y="96" width="76" height="30" rx="6"/><circle class="ap-fanring" cx="100" cy="111" r="11"/><g class="ap-fan"><path d="M100 111l0-9M100 111l8 5M100 111l-8 5"/></g><circle class="ap-led" cx="128" cy="103" r="2.6"/>
      <g class="ap-blowair"><path d="M70 136c6-4 10 4 16 0M92 138c6-4 10 4 16 0M114 136c6-4 10 4 16 0"/></g><path d="M52 132h12M136 132h12" opacity=".6"/>`,
    heater: `<path d="M100 14c-26 0-34 22-34 50s8 50 34 50 34-22 34-50-8-50-34-50z"/><path d="M100 30c-14 0-18 14-18 34s4 34 18 34 18-14 18-34-4-34-18-34z" opacity=".6"/>
      <path d="M84 114l-6 16h44l-6-16" /><path d="M70 130h60" stroke-width="2"/><circle class="ap-led" cx="100" cy="122" r="2.6"/>
      <g class="ap-heat"><path d="M150 44c8 8-8 14 0 22s-8 14 0 22M164 50c8 8-8 14 0 22s-8 14 0 22M36 44c8 8-8 14 0 22s-8 14 0 22"/></g>`,
    coffee: `<rect x="50" y="30" width="100" height="100" rx="12"/><path d="M62 8h76l-8 22H70z"/><g opacity=".6"><circle cx="86" cy="18" r="3"/><circle cx="102" cy="20" r="3"/><circle cx="116" cy="17" r="3"/></g>
      <rect x="62" y="42" width="76" height="22" rx="5"/><circle class="ap-led" cx="74" cy="53" r="3"/><path d="M84 53h40" opacity=".5"/><rect x="86" y="70" width="28" height="12" rx="3"/><path class="ap-drip" d="M100 84v10"/>
      <path d="M88 100h24l-3 22H91z"/><path d="M112 106c10 0 10 10 0 10"/><path d="M60 126h80" opacity=".5"/>
      <g class="ap-steam"><path d="M94 94c-6-8 6-12 0-20M106 94c-6-8 6-12 0-20"/></g>`,
    washer: `<rect x="40" y="10" width="120" height="132" rx="10"/><path d="M40 36h120"/><rect x="50" y="18" width="30" height="10" rx="3" opacity=".6"/><circle cx="138" cy="23" r="6" opacity=".7"/><circle class="ap-led" cx="118" cy="23" r="3"/>
      <circle cx="100" cy="90" r="38"/><circle class="ap-glow" cx="100" cy="90" r="31"/><g class="ap-drum"><path d="M100 64v52M74 90h52M82 72l36 36M118 72l-36 36" opacity=".45"/></g>
      <g class="ap-water"><path d="M74 98c7-6 13 6 26 0s19 6 26 0"/></g>`,
    dryer: `<rect x="40" y="10" width="120" height="132" rx="10"/><path d="M40 36h120"/><path d="M52 20h24M52 26h24" opacity=".5"/><circle cx="138" cy="23" r="6" opacity=".7"/><circle class="ap-led" cx="118" cy="23" r="3"/>
      <circle cx="100" cy="90" r="38"/><circle class="ap-glow" cx="100" cy="90" r="31"/><g class="ap-drum"><path d="M100 64v52M74 90h52" opacity=".45"/><circle cx="86" cy="76" r="3"/><circle cx="116" cy="102" r="3"/><circle cx="112" cy="78" r="2"/></g>
      <g class="ap-heat"><path d="M84 132v-8M100 132v-8M116 132v-8"/></g>`,
    iron: `<path d="M22 118h156l-16-38c-4-10-12-14-24-14H88c-36 0-66 22-66 52z"/><path d="M22 118h156" stroke-width="2.2"/><path d="M82 66c4-30 56-30 64 0" /><circle class="ap-led" cx="148" cy="92" r="4"/><path d="M52 102h60" opacity=".4"/>
      <g class="ap-steam"><path d="M54 138c-5-6 5-9 0-15M82 138c-5-6 5-9 0-15M110 138c-5-6 5-9 0-15M138 138c-5-6 5-9 0-15"/></g>`,
  };
  return head + (bodies[kind] || bodies.toaster) + '</svg>';
}
const acFr = {
  modes: {off: 'Arrêt', cool: 'Froid', heat: 'Chaud', heat_cool: 'Auto', dry: 'Déshum.', fan_only: 'Ventil.', auto: 'Auto'},
  fan: {Auto: 'Auto', Low: 'Faible', LowMid: 'Faible+', Mid: 'Moyen', HighMid: 'Fort−', High: 'Fort'},
  swing: {Auto: 'Auto', Up: 'Haut', UpMid: 'Haut-milieu', Mid: 'Milieu', DownMid: 'Bas-milieu', Down: 'Bas', Swing: 'Balayage'},
  preset: {none: 'Normal', quiet: 'Silencieux', powerful: 'Puissant', eco: 'Éco', boost: 'Boost'},
};
const acFlap = {Up: 4, UpMid: 6, Mid: 9, DownMid: 12, Down: 15, Auto: 9, Swing: 9};
function acArt(mode, target, swing, on) {
  const cls = !on ? 'off' : mode === 'cool' ? 'cool' : mode === 'heat' ? 'heat' : 'neutral';
  const fl = acFlap[swing] || 9, sw = swing === 'Swing' || swing === 'Auto';
  const lines = [38, 62, 86, 110, 134, 158].map((x, i) =>
    `<path class="ac-air" d="M${x} ${96 + fl} v${24 + (i % 2) * 10}" style="animation-delay:${(i * 0.18).toFixed(2)}s"/>`).join('');
  const disp = on && Number.isFinite(Number(target)) ? `${Number(target).toFixed(1).replace('.', ',')}` : '--';
  return `<svg class="ac-art ${cls}${sw && on ? ' sweep' : ''}" viewBox="0 0 200 150" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="10" y="14" width="180" height="70" rx="16"/>
  <path d="M26 30h148" opacity=".35"/><path d="M26 38h148" opacity=".2"/>
  <rect x="24" y="52" width="152" height="22" rx="8" opacity=".55"/>
  <rect class="ac-flap" x="26" y="82" width="148" height="${fl}" rx="3"/>
  <rect x="136" y="20" width="44" height="18" rx="5" opacity=".7"/>
  <text class="ac-disp" x="158" y="33.5" text-anchor="middle" stroke="none" font-size="11" font-weight="600" fill="currentColor">${disp}</text>
  <circle class="ac-led" cx="30" cy="25" r="2.6" stroke="none"/>
  <g class="ac-flow">${lines}</g>
</svg>`;
}
Object.assign(glyphs, {
  wifi: 'M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a8 8 0 0 1 11 0M9.5 16a4 4 0 0 1 5 0M12 19h.01',
  wired: 'M5 4h14v9H5zM9 13v3h6v-3M12 16v4M8.500 7v2m3.500-2v2m3.500-2v2',
  phone: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm3 15h2',
  tv: 'M3 5h18v11H3zM8 20h8M12 16v4',
  speaker: 'M7 3h10v18H7zM12 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 7h.01',
  computer: 'M5 5h14v10H5zM2.500 19h19l-2-4h-15z',
  server: 'M5 4h14v7H5zM5 13h14v7H5zM8 7.500h.01M8 16.500h.01',
  appliance: 'M5 3h14v18H5zM5 8h14M12 18a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 5.500h.01',
  printer: 'M7 8V3h10v5M5 8h14a2 2 0 0 1 2 2v6h-4v-3H7v3H3v-6a2 2 0 0 1 2-2zM7 13h10v8H7z',
  chip: 'M7 7h10v10H7zM10 3v4m4-4v4m-4 10v4m4-4v4M3 10h4m-4 4h4m10-4h4m-4 4h4',
});
function orbiArt(online, router = false) {
  const id = router ? 'r' : 's';
  return `<svg class="orbi${online ? '' : ' off'}" viewBox="0 0 220 326" aria-hidden="true">
    <defs>
      <linearGradient id="ob-${id}" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#2b2c2f"/><stop offset=".16" stop-color="#4b4c50"/><stop offset=".55" stop-color="#46474b"/><stop offset=".86" stop-color="#37383b"/><stop offset="1" stop-color="#242528"/>
      </linearGradient>
      <linearGradient id="ov-${id}" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/>
      </linearGradient>
    </defs>
    <ellipse class="orbi-shadow" cx="110" cy="316" rx="102" ry="8"/>
    <path fill="#2a2b2e" d="M16 268h188l-2 38q-1 9-12 10q-80 8-160 0q-11-1-12-10z"/>
    <path fill="#55575b" d="M16 296q94 14 188 0l-.6 9q-93 13-186.800 0z"/>
    <path fill="url(#ob-${id})" d="M20 24Q21 9 36 8Q110 1 184 8Q199 9 200 24L213 256Q213 268 200 270Q110 285 20 270Q7 268 7 256Z"/>
    <path fill="url(#ov-${id})" d="M20 24Q21 9 36 8Q110 1 184 8Q199 9 200 24L213 256Q213 268 200 270Q110 285 20 270Q7 268 7 256Z"/>
    <path fill="none" stroke="#fff" stroke-opacity=".16" d="M22 22Q24 11 37 10Q110 3.500 183 10Q196 11 198 22"/>
    <text class="orbi-logo" x="110" y="245" text-anchor="middle">orbi</text>
    <path class="orbi-led" d="M74 278.500q36 3.500 72 0"/>
  </svg>`;
}
let carArtSeq = 0;
function carArt(charging, plugged, battery, color) {
  const id = `car${++carArtSeq}`, paint = /^#[0-9a-fA-F]{6}$/.test(color || '') ? color : '#868d97';
  const wheel = (cx, cy, r) => {
    const rim = r - 12, blades = Array.from({length: 14}, (_, i) =>
      `<path transform="rotate(${(i * 360 / 14).toFixed(2)} ${cx} ${cy})" d="M${cx - 3} ${cy - 13} C${cx - 7} ${cy - 28} ${cx - 2} ${cy - 44} ${cx + 11} ${cy - rim + 2} L${cx + 17} ${cy - rim + 4} C${cx + 5} ${cy - 41} ${cx} ${cy - 28} ${cx + 3} ${cy - 13} Z"/>`).join('');
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#121316"/>
      <circle cx="${cx}" cy="${cy}" r="${r - 6}" fill="none" stroke="#24262a" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="${rim}" fill="#1b1d21" stroke="#5a5f67" stroke-width="2.5"/>
      <circle cx="${cx}" cy="${cy}" r="${rim - 16}" fill="#34373d"/>
      <path d="M${cx - 24} ${cy - 27} C${cx - 38} ${cy - 12} ${cx - 38} ${cy + 12} ${cx - 24} ${cy + 27} L${cx - 14} ${cy + 16} C${cx - 21} ${cy + 6} ${cx - 21} ${cy - 6} ${cx - 14} ${cy - 16} Z" fill="#d51f28"/>
      <g fill="url(#${id}w)">${blades}</g>
      <circle cx="${cx}" cy="${cy}" r="15" fill="#25282d" stroke="#656b73" stroke-width="1.5"/>
      <circle cx="${cx}" cy="${cy}" r="5" fill="#0f1012"/>`;
  };
  const body = 'M97 292 L126 291 C155 280 185 270 215 261 C270 240 345 227 425 227 C500 227 560 238 608 256 C650 275 690 301 725 322 C780 331 840 347 884 362 C920 376 946 388 954 397 C961 410 960 428 956 440 L953 478 C950 492 935 495 905 495 L878 504 L872 500 C882 432 846 383 793 383 C740 383 706 428 704 492 L322 489 C322 420 290 379 235 379 C185 379 154 418 154 470 L120 468 C98 462 89 450 89 428 C88 395 90 372 101 352 C101 338 104 322 108 313 C112 304 108 298 97 292 Z';
  return `<svg class="car-art" viewBox="70 208 920 340" aria-hidden="true">
    <defs>
      <linearGradient id="${id}p" gradientUnits="userSpaceOnUse" x1="0" y1="227" x2="0" y2="500">
        <stop offset="0" stop-color="#e4ecf5" stop-opacity=".50"/><stop offset=".16" stop-color="#e4ecf5" stop-opacity=".05"/>
        <stop offset=".34" stop-color="#000" stop-opacity=".06"/><stop offset=".43" stop-color="#e9f0f8" stop-opacity=".46"/>
        <stop offset=".52" stop-color="#0b1018" stop-opacity=".16"/><stop offset=".72" stop-color="#0b1018" stop-opacity=".46"/>
        <stop offset=".84" stop-color="#c9d2de" stop-opacity=".12"/><stop offset="1" stop-color="#05080d" stop-opacity=".58"/>
      </linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2c333d"/><stop offset=".5" stop-color="#151a21"/><stop offset="1" stop-color="#3a4652"/>
      </linearGradient>
      <linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#6b7079"/><stop offset="1" stop-color="#3c4047"/>
      </linearGradient>
    </defs>
    <ellipse cx="520" cy="527" rx="440" ry="10" fill="#000" opacity=".32"/>
    <path fill="#101114" d="M150 470 C150 410 185 375 235 375 C290 375 326 420 326 489 L150 480 Z M700 495 C702 425 740 379 793 379 C850 379 886 430 876 504 Z"/>
    <path fill="${paint}" d="${body}"/>
    <path fill="url(#${id}p)" d="${body}"/>
    <!-- habillages noirs : passages de roue, bas de caisse, boucliers -->
    <path fill="none" stroke="#17181b" stroke-width="13" d="M154 470 C154 418 185 379 235 379 C290 379 322 420 322 489 M704 492 C706 428 740 383 793 383 C846 383 882 432 872 500"/>
    <path fill="#17181b" d="M322 470 L705 476 L704 497 L322 492 Z"/>
    <path fill="#1d1f23" d="M89 428 C92 442 100 450 118 456 L154 456 L154 476 L120 470 C100 464 90 452 89 428 Z"/>
    <path fill="#1d1f23" d="M877 478 L953 466 L953 480 C950 492 935 495 905 495 L877 503 Z"/>
    <path fill="#1d1f23" d="M905 447 C920 444 938 446 952 452 L952 462 C936 462 918 458 905 447 Z"/>
    <!-- vitrage -->
    <path fill="#0c0d10" d="M217 271 C260 249 330 236 425 235 C505 235 560 245 603 263 C640 281 668 303 690 328 L616 328 L455 317 L292 307 L257 301 Z"/>
    <g fill="url(#${id}g)">
      <path d="M226 271 C245 262 266 256 289 252 L291 298 L262 296 Z"/>
      <path d="M295 250 C335 242 380 239 431 239 L436 311 L295 303 Z"/>
      <path d="M453 239 C510 239 545 246 578 257 C598 265 618 280 632 296 L616 323 L457 312 Z"/>
    </g>
    <path d="M462 246 C510 245 545 252 572 262" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>
    <path d="M603 263 C650 284 690 303 722 322 L690 328 C668 303 640 281 603 263 Z" fill="#232b34"/>
    <!-- portes, poignées, répétiteur, rétroviseur -->
    <path d="M262 309 C262 338 270 352 292 390 C312 420 322 445 323 470 M455 317 L465 473 M692 333 C698 380 698 430 690 476" fill="none" stroke="#000" stroke-opacity=".38" stroke-width="2"/>
    <path d="M108 372 C240 352 330 356 460 360 C600 364 660 366 726 356" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
    <path d="M287 329 L323 333 M479 342 L515 346" stroke="#2a2e34" stroke-width="6" stroke-linecap="round"/>
    <path d="M287 327 L323 331 M479 340 L515 344" stroke="#e4e7ea" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M699 370 L718 367 L731 373 L716 379 Z" fill="#14161a"/>
    <path d="M614 325 C612 310 618 301 632 300 C650 300 662 309 676 327 C660 331 636 332 614 325 Z" fill="${paint}"/>
    <path d="M614 325 C612 310 618 301 632 300 C650 300 662 309 676 327 C660 331 636 332 614 325 Z" fill="url(#${id}p)"/>
    <path d="M615 325 C640 333 660 331 676 327 L668 333 C650 337 628 334 615 325 Z" fill="#17181b"/>
    <!-- feux, becquet -->
    <path d="M845 355 C872 359 905 372 929 394 C912 393 888 386 868 376 Z" fill="#e8f1fa" stroke="#22262c" stroke-width="3"/>
    <path d="M866 367 C884 372 902 381 914 389" fill="none" stroke="#22262c" stroke-width="4"/>
    <path d="M108 314 L158 313 C150 322 142 328 130 332 L107 340 Z" fill="#b3121f" stroke="#3b080c" stroke-width="2"/>
    <path d="M112 320 L145 318" stroke="#ff6b6b" stroke-width="2" stroke-linecap="round"/>
    <path d="M97 292 L127 290 L150 283 L128 297 L106 299 Z" fill="#17181b"/>
    ${wheel(235, 454, 69)}${wheel(792, 464, 70)}
    ${plugged ? `<path class="car-cable${charging ? ' on' : ''}" d="M103 336 C76 352 74 390 80 430 S76 500 76 524"/><circle class="car-plug${charging ? ' on' : ''}" cx="104" cy="335" r="7"/>` : ''}
    ${charging ? '<path class="car-bolt" d="m112 214-22 38h20l-13 33 36-45h-20l13-26z"/>' : ''}
  </svg>`;
}
function glaArt(color) {
  const id = `gla${++carArtSeq}`, paint = /^#[0-9a-fA-F]{6}$/.test(color || '') ? color : '#f1f1ee';
  const body = 'M62 420 C54 390 52 345 60 310 C64 285 66 262 72 240 C90 218 118 205 140 185 C160 158 182 134 208 118 C240 100 290 90 360 86 C450 79 560 78 650 86 C710 92 755 100 790 118 C850 145 900 175 955 212 C1040 224 1110 240 1165 262 C1196 276 1208 296 1210 325 L1212 350 C1230 362 1236 385 1234 410 L1231 455 C1220 475 1190 482 1150 486 L1060 494 L800 500 C806 390 766 318 700 316 C630 318 592 380 600 468 L222 440 C222 360 190 304 148 304 C100 304 70 355 80 428 Z';
  const wheel = (cx, cy, rx, ry) => {
    const spokes = Array.from({length: 5}, (_, i) => `<g transform="rotate(${i * 72 + 8})"><path d="M-9 -16 L-30 -72 L-18 -76 L-1 -20 Z M9 -16 L30 -72 L18 -76 L1 -20 Z"/></g>`).join('');
    return `<g transform="translate(${cx} ${cy}) scale(${rx / 100} ${ry / 100})"><circle r="100" fill="#141519"/><circle r="93" fill="none" stroke="#26282d" stroke-width="3"/>
      <circle r="76" fill="#1d1f24" stroke="#d5d9de" stroke-width="5"/><g fill="#e3e6ea" stroke="#9aa0a8" stroke-width="1.5">${spokes}</g>
      <circle r="20" fill="#17181c" stroke="#c4c9cf" stroke-width="4"/><circle r="7" fill="#c4c9cf"/></g>`;
  };
  return `<svg class="car-art" viewBox="40 62 1210 520" aria-hidden="true">
    <defs>
      <linearGradient id="${id}p" gradientUnits="userSpaceOnUse" x1="0" y1="80" x2="0" y2="500">
        <stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity=".1"/>
        <stop offset=".62" stop-color="#6b6f73" stop-opacity=".04"/><stop offset=".8" stop-color="#55606e" stop-opacity=".18"/>
        <stop offset="1" stop-color="#2a313c" stop-opacity=".36"/>
      </linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#27303a"/><stop offset=".5" stop-color="#3d4c52"/><stop offset="1" stop-color="#161b22"/>
      </linearGradient>
    </defs>
    <ellipse cx="640" cy="545" rx="590" ry="24" fill="#000" opacity=".3"/>
    <ellipse cx="510" cy="468" rx="62" ry="52" fill="#101114"/><ellipse cx="1065" cy="495" rx="68" ry="52" fill="#101114"/>
    <path fill="#0f1013" d="M76 428 C66 352 100 300 150 300 C200 300 228 362 224 442 Z M596 468 C588 372 632 312 700 312 C772 312 812 392 804 500 Z"/>
    <path fill="${paint}" d="${body}"/><path fill="url(#${id}p)" d="${body}"/>
    <!-- habillages noirs : passages de roue, bas de caisse, bouclier -->
    <path fill="none" stroke="#1a1b1f" stroke-width="17" stroke-linejoin="round" d="M79 430 C70 355 100 306 148 306 C194 306 222 362 221 440 M601 470 C593 380 632 320 700 320 C766 320 804 394 799 494"/>
    <path fill="#1a1b1f" d="M212 432 L600 462 L612 494 L218 468 Z"/>
    <path fill="#1a1b1f" d="M798 470 L930 476 L1080 468 L1232 452 L1228 468 C1215 480 1150 488 1080 494 L806 504 Z"/>
    <path fill="#cfd3d8" d="M926 472 L978 432 C1010 422 1070 420 1140 420 L1222 416 L1231 428 L1231 452 L1180 466 L1080 480 L940 488 Z"/>
    <path fill="#17181c" d="M950 471 L990 440 C1040 430 1120 430 1180 428 L1226 424 L1228 447 L1170 459 L1075 470 Z"/>
    <path fill="#141519" d="M862 410 C882 405 890 412 884 428 L866 466 C854 470 842 468 840 462 C840 440 848 418 862 410 Z"/>
    <!-- toit : barres noires, becquet, lunette -->
    <path d="M236 103 C290 84 390 78 468 83 C492 88 508 98 520 109" fill="none" stroke="#141519" stroke-width="9" stroke-linecap="round"/>
    <path d="M628 85 C690 86 745 96 781 113" fill="none" stroke="#141519" stroke-width="8" stroke-linecap="round"/>
    <path fill="#2a333d" d="M124 203 C142 172 162 148 186 135 L176 160 C160 178 146 192 124 203 Z"/>
    <!-- vitrage -->
    <path fill="#0d0e11" d="M186 190 C204 160 232 134 264 123 C310 108 420 102 482 112 C502 116 518 124 532 136 L590 214 C602 232 600 244 586 242 L500 224 L370 215 L248 201 L190 195 Z"/>
    <path fill="#0d0e11" d="M530 112 C620 106 720 108 772 122 C830 146 884 180 934 213 L640 215 C620 208 604 198 594 186 Z"/>
    <g fill="url(#${id}g)">
      <path d="M197 188 C212 164 234 141 262 130 L247 194 Z"/>
      <path d="M272 126 C300 115 340 111 378 112 L358 210 L250 196 Z"/>
      <path d="M404 112 C440 110 470 112 488 117 C506 122 517 128 527 138 L576 206 L556 214 L498 219 L390 212 Z"/>
      <path d="M546 116 C630 112 715 114 766 127 C820 148 870 178 918 210 L645 210 C628 204 612 194 602 184 Z"/>
    </g>
    <path d="M570 122 L660 204 M722 118 L820 190" stroke="#fff" stroke-opacity=".12" stroke-width="14"/>
    <!-- capot, portes, poignées -->
    <path d="M646 217 C700 250 760 278 802 291 M955 214 C1040 236 1110 258 1180 282 M646 216 C760 208 880 210 955 214" fill="none" stroke="#6d7480" stroke-opacity=".45" stroke-width="2.5"/>
    <path d="M356 214 L355 345 C355 390 358 420 360 444 M592 244 C588 300 584 380 584 464 M156 196 C152 236 156 272 168 304" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2.5"/>
    <path d="M160 262 C240 300 330 318 590 292 M222 396 C330 420 470 428 588 420" fill="none" stroke="#6d7480" stroke-opacity=".28" stroke-width="3"/>
    <path d="M188 232 C200 225 216 226 227 232 M371 243 C385 236 402 237 413 243" fill="none" stroke="#aeb3ba" stroke-width="10" stroke-linecap="round"/>
    <path d="M188 229 C200 223 216 224 227 229 M371 240 C385 234 402 235 413 240" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <!-- rétroviseur -->
    <path fill="${paint}" stroke="#aeb3ba" stroke-width="2" d="M494 208 C496 196 506 190 520 189 L549 187 C556 196 557 212 555 222 L494 222 Z"/>
    <path fill="#17181c" d="M494 222 L555 222 C558 226 570 224 576 232 L572 238 C548 238 512 236 494 232 Z"/>
    <path d="M502 207 L530 205 M502 214 L528 212" stroke="#9aa0a8" stroke-width="3"/>
    <!-- feu arrière, phare -->
    <path fill="#b3121f" stroke="#54090f" stroke-width="3" d="M68 284 C68 258 76 234 100 220 C98 240 88 266 72 284 Z"/>
    <path fill="#dbe7f1" stroke="#23272e" stroke-width="7" stroke-linejoin="round" d="M800 293 C815 280 850 280 884 287 C920 295 944 312 956 334 L970 370 C930 368 882 358 850 344 C822 332 804 314 800 293 Z"/>
    <path d="M820 296 C860 300 915 322 948 358" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="868" cy="322" rx="22" ry="17" fill="#525c69"/><ellipse cx="913" cy="340" rx="18" ry="14" fill="#6d7784"/>
    <!-- calandre, étoile, plaque -->
    <path fill="#141519" stroke="#c9ced4" stroke-width="4" d="M983 308 C1040 299 1130 298 1201 304 L1204 340 C1200 362 1190 376 1170 380 C1110 392 1050 390 1008 383 C992 368 984 338 983 308 Z"/>
    <path fill="#d5d9de" d="M988 325 L1088 322 L1092 334 L992 338 Z M998 355 L1090 353 L1093 366 L1006 367 Z M1142 321 L1202 323 L1202 335 L1143 333 Z M1144 351 L1198 350 L1190 362 L1142 364 Z"/>
    <g transform="translate(1116 347)"><ellipse rx="23" ry="33" fill="#141519" stroke="#eef0f3" stroke-width="6"/><path fill="#eef0f3" d="M0 -30 L4 -2 L20 17 L18 20 L0 8 L-18 20 L-20 17 L-4 -2 Z"/></g>
    <circle cx="1096" cy="282" r="7" fill="#d5d9de" stroke="#6d7480" stroke-width="2"/>
    <path fill="#20242b" d="M1056 399 L1175 395 L1177 448 L1058 453 Z"/><path fill="#f3f4f6" d="M1076 401 L1163 398 L1164 442 L1077 445 Z"/>
    ${wheel(160, 436, 80, 101)}${wheel(706, 454, 93, 113)}
  </svg>`;
}
const E_ART_SVG = inner => `<svg class="e-art" viewBox="0 0 148 82" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
function solarArt(on) {
  return E_ART_SVG(`<path d="M6 79h136" opacity=".5"/>
    <path d="M30 62 52 24h72l-22 38z"/><path d="M70 24 48 62M88 24 66 62M106 24 84 62M41 43h72" opacity=".7"/>
    <path d="M60 62v17m-8 0h16M96 62v17m-6 0h12"/>
    <circle class="e-glow" cx="22" cy="18" r="7"/>${on ? '<path class="e-rays" d="M22 4v4M22 28v4M8 18h4M32 18h4M12 8l3 3M29 25l3 3M32 8l-3 3M12 28l3-3"/>' : ''}`);
}
function pylonArt(on) {
  return E_ART_SVG(`<path d="M6 79h136" opacity=".5"/>
    <path d="M60 79 72 10l12 69M72 10V5"/><path d="M48 26h48M53 42h38" />
    <path d="M64 60l16-18M80 60 64 42M66 42l11-16M77 42 67 26M62 79l18-19M82 79 64 60" opacity=".6"/>
    <path d="M48 26v4M96 26v4M53 42v4M91 42v4"/>
    <path d="M48 30q-22 9-44 5M96 30q22 9 48 5M53 46q-24 9-49 5M91 46q24 9 53 5" opacity=".55"/>
    ${on ? '<path class="e-glow" d="m118 12-6 10h6l-4 9 9-12h-6l4-7z"/>' : ''}`);
}
function balanceArt(imp, exp) {
  const tot = Math.max(imp + exp, 0.001), t = Math.max(-1, Math.min(1, (imp - exp) / tot)) * 9;
  const L = [40, 24 + t], R = [108, 24 - t];
  const pan = ([x, y]) => `M${x} ${y.toFixed(1)}l-12 20m12-20 12 20M${x - 15} ${(y + 20).toFixed(1)}q15 9 30 0z`;
  return E_ART_SVG(`<path d="M6 79h136" opacity=".5"/><path d="M74 79V20m-14 59h28"/><circle cx="74" cy="18" r="2.5"/>
    <path d="M${L[0]} ${L[1].toFixed(1)}L${R[0]} ${R[1].toFixed(1)}"/><path d="${pan(L)} ${pan(R)}" opacity=".75"/>
    <path class="e-imp" d="m${L[0] - 2} ${(L[1] + 6).toFixed(1)}-3 6h4l-2 5 6-7h-4l2-4z"/><circle class="e-exp" cx="${R[0]}" cy="${(R[1] + 11).toFixed(1)}" r="3.2"/>`);
}
function tankArt(level, on) {
  const lv = level == null ? null : Math.max(0, Math.min(100, level)), h = lv == null ? 0 : 30 * lv / 100;
  return E_ART_SVG(`<defs><clipPath id="e-tank-clip"><path d="M34 41h62a15 15 0 0 1 0 30H34a15 15 0 0 1 0-30z"/></clipPath></defs>
    <path d="M6 79h136" opacity=".5"/>
    ${lv != null ? `<rect class="e-level" x="18" y="${(71 - h).toFixed(1)}" width="94" height="${h.toFixed(1)}" clip-path="url(#e-tank-clip)" stroke="none"/><path d="M20 ${(71 - h).toFixed(1)}h90" opacity=".35" clip-path="url(#e-tank-clip)"/>` : ''}
    <path d="M34 41h62a15 15 0 0 1 0 30H34a15 15 0 0 1 0-30z"/>
    <path d="M40 71l-5 8m14-8 5 8M90 71l-5 8m14-8 5 8" opacity=".7"/>
    <path d="M58 41v-6h14v6"/><circle cx="65" cy="27" r="5"/><path d="M65 27l${lv == null ? 0 : (Math.cos(Math.PI * (1 - lv / 100)) * 3.6).toFixed(1)} ${lv == null ? -3.6 : (-Math.sin(Math.PI * (1 - lv / 100)) * 3.6).toFixed(1)}" stroke-width="1.3"/>
    <path d="M111 56h15v-13" opacity=".75"/>
    ${on ? '<path class="e-glow e-flame" d="M126 41c-6-4-4-10-1-15 1 4 5 5 4 10 2-1 3-3 3-5 3 4 1 9-6 10z"/>' : '<path d="M123 41h6" opacity=".6"/>'}`);
}
const kwh = v => v == null || !Number.isFinite(v) ? '—' : `${number.format(Math.round(v * 10) / 10)} kWh`;
const signedKwh = v => v == null || !Number.isFinite(v) ? '—' : `${v > 0.05 ? '+' : v < -0.05 ? '−' : ''}${number.format(Math.abs(Math.round(v * 10) / 10))} kWh`;
const coverPos = row => {
  if (!row) return null;
  const p = Number(row.attrs.current_position);
  if (Number.isFinite(p)) return Math.max(0, Math.min(100, p));
  return row.state === 'open' ? 100 : row.state === 'closed' ? 0 : null;
};
const coverIsOpen = row => Boolean(row) && (row.state === 'opening' || row.state === 'closing' || (coverPos(row) ?? 0) > 0);
const coverKind = (row, item = {}) => item.kind || (row?.attrs.device_class === 'window' ? 'roof' : row?.attrs.device_class === 'garage' ? 'garage' : 'shutter');
const coverFeat = (row, bit) => Boolean(row) && (Number(row.attrs.supported_features) & bit) === bit;
function coverArt(kind, pos, moving) {
  const p = pos == null ? 100 : pos, closed = (100 - p) / 100;
  if (kind === 'roof') {
    const dx = (p * 0.10).toFixed(1), dy = (p * 0.20).toFixed(1);
    return `<svg class="cover-art" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 70 50 18 94 70" opacity=".35"/><path d="M28 78 38 30h44l-10 48z" opacity=".55"/>
      <path class="cover-sash" d="M38 30h44l${(-10 + Number(dx)).toFixed(1)} ${(48 - Number(dy)).toFixed(1)}H${(28 + Number(dx)).toFixed(1)}z" style="fill:color-mix(in srgb,currentColor ${p > 0 ? 14 : 6}%,transparent)"/>
      ${p > 0 ? `<path d="M${(55 + Number(dx)).toFixed(1)} ${(82 - Number(dy)).toFixed(1)}q6 6 14 0" opacity=".6"/>` : ''}${moving ? '<circle class="cover-led" cx="88" cy="16" r="2.6"/>' : ''}</svg>`;
  }
  if (kind === 'garage') {
    const h = 58 * closed, lines = [];
    for (let y = 34; y < 34 + h - 3; y += 9) lines.push(`M18 ${y.toFixed(1)}h64`);
    return `<svg class="cover-art" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 36 50 10l42 26M14 92V34m72 58V34M8 92h84" opacity=".45"/><rect x="18" y="34" width="64" height="${Math.max(h, 1.5).toFixed(1)}" rx="1.5" style="fill:color-mix(in srgb,currentColor 12%,transparent)"/><path d="${lines.join(' ')}" opacity=".55"/>${moving ? '<circle class="cover-led" cx="86" cy="18" r="2.6"/>' : ''}</svg>`;
  }
  const top = 17, height = 71, h = height * closed, slats = [];
  for (let y = top + 5; y < top + h - 1; y += 5.5) slats.push(`M21 ${y.toFixed(1)}h58`);
  return `<svg class="cover-art" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="21" y="${top}" width="58" height="${height}" rx="2" opacity=".5"/><path d="M50 ${top}v${height}M21 ${top + height / 2}h58" opacity=".28"/>
    <rect x="15" y="8" width="70" height="9" rx="2.5"/>
    ${h > 0.5 ? `<rect x="21" y="${top}" width="58" height="${h.toFixed(1)}" style="fill:color-mix(in srgb,currentColor 13%,transparent)" stroke="none"/><path d="${slats.join(' ')}" opacity=".6"/><path d="M19 ${(top + h).toFixed(1)}h62" stroke-width="2"/>` : ''}
    <path d="M12 92h76" opacity=".4"/>${moving ? '<circle class="cover-led" cx="88" cy="12" r="2.6"/>' : ''}</svg>`;
}
const F1_DEF = {next:'sensor.f1_next_race',drivers:'sensor.f1_driver_standings',teams:'sensor.f1_constructor_standings',last:'sensor.f1_last_race_results',
  weather:'sensor.f1_weather',season:'sensor.f1_current_season',week:'binary_sensor.f1_race_week',nospoil:'switch.f1_no_spoiler_mode',
  track:'sensor.f1_track_status',status:'sensor.f1_session_status',session:'sensor.f1_current_session',laps:'sensor.f1_race_lap_count',
  remain:'sensor.f1_session_session_time_remaining',positions:'sensor.f1_drivers_driver_positions',list:'sensor.f1_drivers_driver_list',
  rc:'sensor.f1_officials_race_control',tw:'sensor.f1_track_weather',led:''};
const F1_SES = [['first_practice_start','Essais libres 1','clock',60],['second_practice_start','Essais libres 2','clock',60],['third_practice_start','Essais libres 3','clock',60],
  ['sprint_qualifying_start','Qualifications sprint','bolt',45],['sprint_start','Sprint','flag',60],['qualifying_start','Qualifications','bolt',60],['race_start','Course','flag',120]];
const F1_SNAME = {race:'Course',qualifying:'Qualifications',sprint:'Sprint','sprint qualifying':'Qualifications sprint','sprint shootout':'Qualifications sprint','practice 1':'Essais libres 1','practice 2':'Essais libres 2','practice 3':'Essais libres 3'};
const F1_TRACK = {CLEAR:['ok','Drapeau vert','piste libre, la course continue'],GREEN:['ok','Drapeau vert','piste libre, la course continue'],YELLOW:['warn','Drapeau jaune','prudence, incident sur la piste'],DOUBLE_YELLOW:['warn','Double drapeau jaune','danger sur la piste'],
  VSC:['warn','Voiture de sécurité virtuelle','neutralisation sur toute la piste'],VSC_ENDING:['warn','Fin de la VSC','la course reprend bientôt'],SC:['warn','Safety car','le peloton est derrière la voiture de sécurité'],RED:['bad','Drapeau rouge','séance interrompue']};
const F1_COUNTRY = {};
const F1_TEAM = {mercedes:'MER',ferrari:'FER',red_bull:'RBR',mclaren:'MCL',rb:'RB',aston_martin:'AMR',alpine:'ALP',williams:'WIL',haas:'HAA',sauber:'SAU',audi:'AUD',cadillac:'CAD'};
const F1_TEAM_COL = {mercedes:'#27f4d2',ferrari:'#e8002d',red_bull:'#3671c6',mclaren:'#ff8000',rb:'#6692ff',aston_martin:'#229971',alpine:'#ff87bc',williams:'#64c4ff',haas:'#b6babd',sauber:'#52e252',audi:'#c0c0c0',cadillac:'#d4af37'};
const plN = (n,a,b,c) => `${n} ${T((LANG === 'fr' ? n <= 1 : n === 1) ? a : c)}`;
const F1_CAR = 'data:image/webp;base64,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';
const f1Scene = () => `<div class="f1-art"><img src="${F1_CAR}" alt="" draggable="false"></div>`;
const BIN_KIND = [[/black|noir/i,'noir','#26272b'],[/brown|brun|marron/i,'brun','#9a5a28'],[/green|vert/i,'vert','#2f8a45'],[/blue|bleu/i,'bleu','#2f6fd0'],[/yellow|jaune/i,'jaune','#e0b21b'],[/gr[ae]y|gris/i,'gris','#8a8a8a'],[/purple|violet/i,'violet','#7a4fb0'],[/red|rouge/i,'rouge','#c0392b']];
const BIN_BY_NAME = [[/recycl/i,'recyclage','#2f8a45'],[/garden|green waste|jardin/i,'déchets verts','#9a5a28'],[/food|bio|kitchen|organique/i,'déchets organiques','#6d7d2a'],[/metal|plasti|pmc/i,'PMC','#e0b21b'],[/glass|verre/i,'verre','#2a8a86'],[/paper|card|papier|carton/i,'papier','#2f6fd0'],[/general|refuse|rubbish|residual|landfill|household|menag/i,'ordures ménagères','#26272b']];
const BIN_PRESETS = [];
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const yamlStr = v => /^[\w.\-\/]+$/.test(v) && !/^(true|false|null|yes|no|on|off|~|-?\d[\d.e+\-]*)$/i.test(v) ? v : JSON.stringify(v);
const flowOk = o => o && typeof o === 'object' && !Array.isArray(o) && Object.values(o).every(v=>typeof v !== 'object' || v === null) && JSON.stringify(o).length < 110;
function toYaml(v,ind = '') {
  if (Array.isArray(v)) return v.map(x=>flowOk(x) ? `${ind}- {${Object.entries(x).map(([k,y])=>`${k}: ${typeof y === 'string' ? yamlStr(y) : y}`).join(', ')}}` : x && typeof x === 'object' ? `${ind}- ${toYaml(x,ind + '  ').trimStart()}` : `${ind}- ${typeof x === 'string' ? yamlStr(x) : x}`).join('\n');
  return Object.entries(v).filter(([,x])=>x !== undefined && x !== null).map(([k,x])=>Array.isArray(x) ? `${ind}${k}:\n${toYaml(x,ind + '  ')}` : x && typeof x === 'object' ? `${ind}${k}:\n${toYaml(x,ind + '  ')}` : `${ind}${k}: ${typeof x === 'string' ? yamlStr(x) : x}`).join('\n');
}
const andList = a => a.length <= 1 ? a.join('') : `${a.slice(0,-1).join(', ')} ${LANG === 'en' ? 'and' : LANG === 'fr' ? 'et' : 'i'} ${a.at(-1)}`;
const binArt = (k,i = 0) => `<svg viewBox="0 0 64 86" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="--bin:${k.col}" aria-hidden="true">
  <path class="lid" d="M7 15h50l-3-7H10z" fill="var(--bin)" fill-opacity=".95"/><path d="M27 8V5h10v3"/>
  <path class="bin-body" d="M10 17h44l-4.5 56a4 4 0 0 1-4 3.7H18.5a4 4 0 0 1-4-3.7z"/><path d="M22 28v38M32 28v38M42 28v38" stroke-opacity=".35"/>
  <circle cx="20" cy="79" r="5" fill="var(--base)"/><circle cx="20" cy="79" r="1.4" fill="currentColor"/></svg>`;
const weatherLabels = {'clear-night':'Nuit claire',cloudy:'Nuageux',exceptional:'Exceptionnel',fog:'Brouillard',hail:'Grêle',lightning:'Orage','lightning-rainy':'Orage et pluie',partlycloudy:'Partiellement nuageux',pouring:'Averses fortes',rainy:'Pluie',snowy:'Neige','snowy-rainy':'Neige fondue',sunny:'Ensoleillé',windy:'Venteux','windy-variant':'Venteux et nuageux'};
const weatherGlyph = {'clear-night':'moon',cloudy:'weather',exceptional:'spark',fog:'fog',hail:'snow',lightning:'storm','lightning-rainy':'storm',partlycloudy:'partly',pouring:'rain',rainy:'rain',snowy:'snow','snowy-rainy':'snow',sunny:'sun',windy:'wind','windy-variant':'wind'};
const windDirs = ['Pn','Pn-Wsch','Wsch','Pd-Wsch','Pd','Pd-Zach','Zach','Pn-Zach'], windDirsEn = ['N','NE','E','SE','S','SW','W','NW'], windDirsFr = ['N','NE','E','SE','S','SO','O','NO'];
const stl = state => stateLabels[state] ? T(stateLabels[state]) : state;
const country = c => c;
const rnd = i => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const cloudPath = 'M-58 24c-14 0-23-10-21-21s13-18 25-16c4-16 20-26 38-24s30 14 32 30c12-4 26 2 30 14s-2 23-17 23z';
function weatherScene(cond,night,temp) {
  const c = cond || 'cloudy', is = (...k) => k.includes(c);
  const rain = is('rainy','pouring','lightning-rainy','snowy-rainy'), snow = is('snowy','snowy-rainy'), hail = is('hail'), storm = is('lightning','lightning-rainy');
  const fog = is('fog'), wind = is('windy','windy-variant'), clear = is('sunny','clear-night'), partly = is('partlycloudy','windy-variant');
  const sky = clear || partly || wind || is('exceptional');
  const dark = rain || snow || storm || hail;
  const clouds = clear ? 0 : partly ? 2 : wind ? 1 : fog ? 1 : 3;
  let s = '';
  if (sky && !night) s += `<circle class="halo" cx="250" cy="96" r="120" fill="url(#wx-glow)" stroke="none"/><g class="rays">${Array.from({length:12},(_,i)=>{ const a = i / 12 * Math.PI * 2; return `<path d="M${(250 + Math.cos(a) * 48).toFixed(1)} ${(96 + Math.sin(a) * 48).toFixed(1)}L${(250 + Math.cos(a) * 62).toFixed(1)} ${(96 + Math.sin(a) * 62).toFixed(1)}"/>`; }).join('')}</g><circle class="sun-core" cx="250" cy="96" r="36"/>`;
  if (sky && night) s += Array.from({length:16},(_,i)=>`<circle class="star" cx="${(70 + rnd(i) * 660).toFixed(0)}" cy="${(18 + rnd(i + 40) * 120).toFixed(0)}" r="${(1 + rnd(i + 80) * 1.4).toFixed(1)}" style="--dl:${(-rnd(i + 9) * 3).toFixed(2)}s"/>`).join('') + '<path class="moon" d="M262 58a40 40 0 1 0 34 60 33 33 0 1 1-34-60z"/>';
  const spots = [[340,96,1.25,26,34],[560,70,1,34,-44],[170,128,.9,30,38]];
  s += spots.slice(0,clouds).map(([x,y,k,d,dx])=>`<g transform="translate(${x} ${y}) scale(${k})"><path class="cloud${dark ? ' dark' : ''}" style="--dur:${d}s;--dx:${dx}px" d="${cloudPath}"/></g>`).join('');
  if (rain) { const n = is('pouring') ? 72 : 44, t = is('pouring') ? .55 : .95; s += Array.from({length:n},(_,i)=>{ const x = 120 + rnd(i) * 560, y = 118 + rnd(i + 99) * 40; return `<path class="drop" style="--t:${t}s;--dl:${(-rnd(i + 7) * t).toFixed(2)}s" d="M${x.toFixed(0)} ${y.toFixed(0)}l-4 13"/>`; }).join(''); }
  if (snow || hail) { const n = hail ? 50 : 46; s += Array.from({length:n},(_,i)=>{ const t = hail ? 1.3 + rnd(i) * .5 : 5 + rnd(i) * 4; return `<circle class="flake" style="--t:${t.toFixed(2)}s;--dl:${(-rnd(i + 3) * t).toFixed(2)}s" cx="${(110 + rnd(i + 21) * 580).toFixed(0)}" cy="${(110 + rnd(i + 61) * 40).toFixed(0)}" r="${(hail ? 1.6 : 2 + rnd(i + 5) * 2).toFixed(1)}"/>`; }).join(''); }
  if (storm) s += '<rect class="flash" x="-40" y="-40" width="880" height="380"/><path class="bolt" d="M372 132l-20 44h17l-11 38 36-52h-18l14-30z"/>';
  if (fog) s += [150,172,194,216,238].map((y,i)=>`<path class="fogline" style="--dur:${8 + i * 2}s;--dx:${i % 2 ? -36 : 36}px" d="M${60 + i * 18} ${y}q40-9 80 0t80 0t80 0t80 0t80 0t80 0t80 0"/>`).join('');
  if (wind) s += [[110,128],[150,162],[96,196]].map(([x,y],i)=>`<path class="gust" pathLength="1" style="--dl:${i * .55}s" d="M${x} ${y}h${260 - i * 40}c26 0 34-30 12-34s-26 18-10 22"/>`).join('');
  const smoke = temp != null && temp < 12 ? '<path class="smoke" pathLength="1" d="M587 150c-7-8 6-13 0-21s6-13 0-21"/>' : '';
  s += `<path class="far" d="M0 232c120-22 240-12 330-18s250-24 470-6"/>
    <path class="ground" d="M0 254c110-10 210-4 300-6s300-12 500 2"/>
    <g class="tree"><path d="M120 252v-34M104 218l16-34 16 34zM160 252v-24M148 228l12-26 12 26z"/><path d="M712 252v-30M698 222l14-30 14 30z"/></g>
    <path d="M488 198l62-46 62 46M500 189v63h100v-63M579 160v-14h14v25"/><rect class="window" x="515" y="205" width="24" height="20" rx="2"/><path d="M527 205v20M515 215h24" opacity=".6"/><rect x="560" y="216" width="20" height="36" rx="2"/>${smoke}`;
  return `<svg class="wx-scene" viewBox="0 0 800 270" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><radialGradient id="wx-glow"><stop offset="0" stop-color="#f6b36b" stop-opacity=".38"/><stop offset="1" stop-color="#f6b36b" stop-opacity="0"/></radialGradient></defs>${s}</svg>`;
}
const boilerArt = `<svg class="boiler-art" viewBox="0 0 200 210" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="45" y="8" width="110" height="138" rx="12"/><rect x="72" y="24" width="56" height="20" rx="4"/><path d="M80 34h22" opacity=".6"/>
  <circle cx="80" cy="60" r="5"/><circle cx="120" cy="60" r="5"/><rect x="74" y="76" width="52" height="52" rx="9" opacity=".8"/>
  <path class="flame" d="M100 122c-12-5-12-18-1-31 1 8 7 9 6 17 3-2 5-5 5-9 7 9 3 21-10 23z"/>
  <path d="M65 146v26M88 146v26M112 146v26M135 146v26" opacity=".7"/>
  <path class="flow" d="M65 172v20h135M88 172v12h112M112 172v6h88"/>
  <circle class="pump" cx="150" cy="192" r="7"/><path class="pump" d="M150 186v12M144 192h12" opacity=".7"/>
</svg>`;
const pageOfHash = Object.fromEntries(Object.entries(pages).map(([k,v])=>[v,k]));
const sensorGlyph = {window:'door',door:'door',leak:'water',motion:'sensor',co:'shield',battery:'bolt',pm:'fan',aq:'fan',temperature:'thermo',humidity:'water'};
const deviceGlyph = {washer:'wash',dryer:'wash',purifier:'fan',printer:'device',pet_feeder:'device',litter_box:'device'};
const deviceLabels = {status:'État',stage:'Phase',remaining:'Restant',progress:'Progression',end_time:'Fin',layer:'Couche',total_layers:'Couches',task:'Tâche',nozzle:'Buse',nozzle_target:'Buse · consigne',bed:'Plateau',bed_target:'Plateau · consigne',pm25:'PM2.5',filter:'Filtre',portions:'Portions',visits:'Visites aujourd\'hui',weight:'Poids du chat',duration:'Durée de visite',uses:'Utilisations',last:'Dernière portion',battery:'Batterie',bin_full:'Bac',water_full:'Réservoir d\'eau',program:'Program',temperature:'Température',entity:'Appareil'};
const deviceActions = {clean:'Nettoyer',feed:'Nourrir',pause:'Pause',resume:'Reprendre',stop:'Arrêt',power:'Marche/arrêt',light:'Lumière'};
const deviceSkip = new Set(['type','name','switches','problems','camera','image','style']);
const money = (row) => {
  const v = Number(row?.state);
  if (!available(row) || !Number.isFinite(v)) return '—';
  const unit = row.attrs.unit_of_measurement || '';
  return /gbp|£/i.test(unit) ? `£${v.toFixed(2)}` : /eur|€/i.test(unit) ? `${v.toFixed(2)} €` : format(v,unit);
};
class AuraDomu extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this.ui = {page:'home', area:'', event:null};
    this.events = [];
    this.pending = new Set();
    this.targets = new Map();
    this.powerLog = [];
    this.signatures = {};
    this.onPop = () => this.fromHash();
    this.darkQuery = matchMedia('(prefers-color-scheme: dark)');
    this.themeMode = 'auto';
    try { this.themeMode = localStorage.getItem('aura-domu:theme') || 'auto'; } catch {}
    this.darkQuery.addEventListener?.('change',() => { if (this.themeMode === 'auto') this.queue(); });
  }
  setConfig(config) {
    this.config = config || {};
    this.applyLang();
    this.invalidate();
    this.queue();
  }
  set hass(hass) {
    if (!hass) return;
    const old = this._hass;
    this._hass = hass;
    this.applyLang();
    if (old?.states && old.states !== hass.states && old.connected !== false && hass.connected !== false && this.isConnected) this.observeEvents(old.states, hass.states || {});
    if (old?.states !== hass.states || old?.areas !== hass.areas || old?.devices !== hass.devices || old?.entities !== hass.entities || old?.user?.id !== hass.user?.id) this.invalidate();
    this.queue();
  }
  getCardSize() { return 8; }
  langPref() { try { const v = localStorage.getItem('aura-domu:lang'); return v === 'en' || v === 'fr' ? v : 'auto'; } catch { return 'auto'; } }
  applyLang() {
    const pref = this.langPref();
    const want = pref !== 'auto' ? pref : String(this.config?.language || 'auto').toLowerCase();
    const src = want !== 'auto' ? want : this._hass?.locale?.language || this._hass?.language || navigator.language || 'en';
    const lang = /^fr/.test(String(src).toLowerCase()) ? 'fr' : 'en';
    if (lang === this.lang) return;
    this.lang = lang;
    setLang(lang);
    if (this.root) { this.mount(); this.signatures = {}; this.visibleEvent = undefined; this.invalidate(); this.queue(); }
  }
  connectedCallback() {
    if (this.config?.load_font !== false && !document.querySelector('link[data-aura-font]')) {
      const link = Object.assign(document.createElement('link'),{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;450;500;600&display=swap'});
      link.dataset.auraFont = '';
      document.head.append(link);
    }
    if (!this.root) this.mount();
    window.addEventListener('popstate',this.onPop);
    window.addEventListener('hashchange',this.onPop);
    this.onResize ||= () => this.revealTab();
    window.addEventListener('resize',this.onResize);
    this.fromHash(true);
    this.tick();
    this.clockTimer = setInterval(() => { this.tick(); if (this.ui.page === 'f1') this.queue(); }, 10000);
    this.queue();
  }
  disconnectedCallback() {
    this.unsubscribeForecast();
    window.removeEventListener('resize',this.onResize);
    clearInterval(this.clockTimer);
    clearTimeout(this.eventTimer);
    clearTimeout(this.toastTimer);
    window.removeEventListener('popstate',this.onPop);
    window.removeEventListener('hashchange',this.onPop);
    this.resetTileLight();
    this.ui.event = null;
  }
  invalidate() { this.model = null; }
  queue() {
    if (!this.isConnected || !this.root || this.frame) return;
    this.frame = requestAnimationFrame(() => { this.frame = null; if (this.isConnected) this.render(); });
  }
  mount() {
    this.shadowRoot.innerHTML = `<style>${AURA_CSS}</style><main class="aura">
      <header class="top"><div class="brand"><span class="brand-mark" aria-hidden="true"></span><span id="brand">Jarvis</span></div>
        <button class="nav-arrow left" data-dir="-1" aria-label="Onglets précédents" hidden>‹</button><nav class="nav" aria-label="${T('Vues du tableau de bord')}"><button data-go="home">${T('Maison')}</button><button data-go="rooms">${T('Pièces')}</button><button data-go="climate">${T('Climat')}</button><button data-go="heating" hidden>${T('Chauffage')}</button><button data-go="openings" hidden>Ouvertures</button><button data-go="suite" hidden>Chambre parentale</button><button data-go="ac" hidden>Clim</button><button data-go="car" hidden>Voitures</button><button data-go="network" hidden>Réseau</button><button data-go="more" hidden>Plus</button><button data-go="weather" hidden>${T('Météo')}</button><button data-go="energy">${T('Énergie')}</button><button data-go="security">${T('Sécurité')}</button><button data-go="bins" hidden>${T('Poubelles')}</button><button data-go="f1" hidden>F1</button><button data-go="settings">${T('Réglages')}</button></nav><button class="nav-arrow right" data-dir="1" aria-label="Onglets suivants" hidden>›</button>
        <div class="top-right"><span class="connection" id="connection"></span><button class="theme" data-act="theme"></button></div>
      </header>
      <section id="home"><div class="stage" aria-label="${T('État de la maison')}"><div class="stage-copy"><span class="date"></span><time class="clock" aria-label="${T('Heure actuelle')}"></time><h1 class="headline">${T('Maison')}</h1><p id="summary" aria-live="polite"></p></div>
        <div class="orb-zone"><div class="orbit-halo" aria-hidden="true"></div><svg class="orbit" viewBox="0 0 360 360" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".65">
          <circle cx="180" cy="180" r="97" opacity=".43"/><circle cx="180" cy="180" r="119" opacity=".86"/><circle cx="180" cy="180" r="139" class="track"/><circle cx="180" cy="180" r="153" opacity=".37"/>
          <ellipse cx="180" cy="180" rx="158" ry="75" transform="rotate(-32 180 180)" opacity=".66"/><ellipse cx="180" cy="180" rx="157" ry="86" transform="rotate(33 180 180)" opacity=".32"/>
          <g class="ring-calibration"><circle cx="180" cy="180" r="165" stroke-dasharray="1 10" opacity=".78"/><path d="M180 13v16m0 302v17M13 180h16m302 0h17M62 62l13 13m210 210 13 13M298 62l-13 13M75 285l-13 13" opacity=".55"/></g>
          <path class="trace" pathLength="1" d="M180 61a119 119 0 1 1-119 119"/><circle cx="180" cy="61" r="3.5" class="point"/><circle cx="180" cy="319" r="2.1" class="point secondary"/><g id="room-signals"></g>
        </svg><div class="orb-contact" aria-hidden="true"></div><div class="scene" aria-hidden="true">${signalScenes}</div><button class="orb" data-act="orb" aria-label="${T('Afficher l\'événement ou l\'état de la maison')}" aria-pressed="false"></button><span class="orb-caption"></span></div>
        <div class="stage-foot"><span id="stage-weather" class="weather"></span><button data-act="power" class="quiet" hidden>${T('Consommation')}</button><button data-act="close-event" class="quiet" hidden>${T('Fermer l\'aperçu')}</button></div><button class="close-x" data-act="close-event" aria-label="${T('Fermer l\'aperçu de l\'événement')}">×</button><span class="signal-progress" aria-hidden="true" hidden></span></div>
        <div class="presets" id="presets" role="group" aria-label="${T('Scènes')}" hidden></div>
        <section class="section" aria-labelledby="now-heading"><div class="section-head"><h2 id="now-heading">${T('Maintenant')}</h2></div><div class="overview"></div></section>
        <section class="section"><div class="section-head"><h2>${T('Pièces')}</h2><button class="quiet" data-go="rooms">${T('Toutes les pièces')}</button></div><div class="rooms" id="home-rooms"></div></section>
        <section class="section" id="activity" hidden><div class="section-head"><h2>${T('Événements récents')}</h2></div><div class="activity"></div></section>
      </section>
      <section id="rooms" class="inner" hidden><h1 class="page-title">${T('Pièces')}</h1><p class="intro" id="rooms-intro"></p><div class="rooms" id="all-rooms"></div></section>
      <section id="room" class="inner" hidden><div class="room-banner"></div><div id="room-body"></div><nav class="room-strip" aria-label="${T('Changer de pièce')}"></nav></section>
      <section id="climate" class="inner" hidden><h1 class="page-title">${T('Climat')}</h1><p class="intro" id="climate-intro"></p><div id="climate-body"></div></section>
      <section id="heating" class="inner" hidden><h1 class="page-title">${T('Chauffage')}</h1><p class="intro" id="heating-intro"></p><div id="heating-body"></div></section>
      <section id="openings" class="inner" hidden><h1 class="page-title">Volets et fenêtres</h1><p class="intro" id="openings-intro"></p><div id="openings-body"></div></section>
      <section id="ac" class="inner" hidden><h1 class="page-title">Climatisation</h1><p class="intro" id="ac-intro"></p><div id="ac-body"></div></section>
      <section id="car" class="inner" hidden><h1 class="page-title">Voitures</h1><p class="intro" id="car-intro"></p><div id="car-body"></div></section>
      <section id="network" class="inner" hidden><h1 class="page-title">Réseau</h1><p class="intro" id="network-intro"></p><div id="network-body"></div></section>
      <section id="more" class="inner" hidden><h1 class="page-title">Plus</h1><p class="intro" id="more-intro"></p><div id="more-body"></div></section>
      <section id="weather" class="inner" hidden><h1 class="page-title">${T('Météo')}</h1><p class="intro" id="weather-intro"></p><div id="weather-body"></div></section>
      <section id="energy" class="inner" hidden><h1 class="page-title">${T('Énergie')}</h1><p class="intro" id="energy-intro"></p><div id="energy-body"></div></section>
      <section id="security" class="inner" hidden><h1 class="page-title">${T('Sécurité')}</h1><div id="security-body"></div></section>
      <section id="bins" class="inner" hidden><h1 class="page-title">${T('Poubelles')}</h1><p class="intro" id="bins-intro"></p><div id="bins-body"></div></section>
      <section id="f1" class="inner" hidden><h1 class="page-title">${T('Formule 1')}</h1><div class="heat-top" id="f1-pills"></div><div id="f1-body"></div></section>
      <section id="settings" class="inner" hidden><h1 class="page-title">${T('Réglages')}</h1><div id="settings-body"></div></section>
      <div class="toast" role="status" hidden></div><dialog class="demo-dialog"><h2></h2><p></p><form method="dialog"><button class="quiet">${T('Fermer')}</button></form></dialog>
    </main>`;
    this.root = this.shadowRoot.querySelector('main');
    this.root.addEventListener('click', ev => this.click(ev));
    this.root.addEventListener('change', ev => { if (ev.target.matches('.gx-in')) void this.gxChange(ev.target); if (ev.target.matches('.dim')) void this.dim(ev.target.dataset.id,Number(ev.target.value)); if (ev.target.matches('.pos')) { this.dragging = false; void this.call(ev.target.dataset.id,'cover','set_cover_position',{entity_id:ev.target.dataset.id,position:Number(ev.target.value)},'L\'appareil a refusé la commande.'); } });
    this.root.addEventListener('pointerdown',ev => { if (ev.target.matches?.('.dim, .pos')) this.dragging = true; });
    if (!this.pointerBound) { this.pointerBound = true; for (const type of ['pointerup','pointercancel']) window.addEventListener(type,() => { this.dragging = false; }); }
    this.root.addEventListener('pointermove',ev => this.lightTile(ev),{passive:true});
    this.root.addEventListener('focusin',ev => { if (ev.target?.tagName === 'SELECT') this.selOpenAt = Date.now(); });
    this.root.addEventListener('focusout',ev => { if (ev.target?.tagName === 'SELECT') { this.selOpenAt = 0; this.queue(); } });
    this.navSwipe();
    this.root.addEventListener('pointerout',ev => {
      if (this.litTile && (!ev.relatedTarget || !this.litTile.contains(ev.relatedTarget))) this.resetTileLight();
    });
  }
  $(selector) { return this.shadowRoot.querySelector(selector); }
  lightTile(event) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tile = event.target.closest('.tile');
    if (!tile) return;
    if (this.litTile !== tile) { this.resetTileLight(); this.litTile = tile; this.litBounds = tile.getBoundingClientRect(); }
    const {left,top,width,height} = this.litBounds;
    if (!width || !height) return;
    const clamp = v => Math.max(0,Math.min(1,v));
    const x = clamp((event.clientX-left)/width), y = clamp((event.clientY-top)/height);
    tile.style.setProperty('--light-x',`${Math.round(x*100)}%`);
    tile.style.setProperty('--light-y',`${Math.round(y*100)}%`);
    tile.style.setProperty('--tilt-x',`${(2-y*4).toFixed(1)}deg`);
    tile.style.setProperty('--tilt-y',`${(x*4-2).toFixed(1)}deg`);
  }
  resetTileLight() {
    if (!this.litTile) return;
    for (const name of ['--light-x','--light-y','--tilt-x','--tilt-y']) this.litTile.style.removeProperty(name);
    this.litTile = null;
    this.litBounds = null;
  }
  setHTML(selector, value) {
    if (this.signatures[selector] === value) return;
    const container = this.$(selector);
    const focus = this.shadowRoot.activeElement;
    if (focus?.matches?.('.dim, .pos') && container.contains(focus) && this.dragging) return;
    if (focus?.tagName === 'SELECT' && container.contains(focus) && Date.now() - (this.selOpenAt || 0) < 60000) return;
    const key = focus && container.contains(focus) && focus.dataset.id;
    if (this.litTile && container.contains(this.litTile)) this.resetTileLight();
    this.signatures[selector] = value;
    container.innerHTML = value;
    if (key) [...container.querySelectorAll('[data-id]')].find(el => el.dataset.id === key && el.dataset.act === focus.dataset.act && el.dataset.step === focus.dataset.step)?.focus({preventScroll:true});
  }
  tick() {
    const now = new Date();
    const timeZone = this._hass?.config?.time_zone;
    this.$('.clock').textContent = new Intl.DateTimeFormat(loc(),{hour:'2-digit',minute:'2-digit',hour12:false,timeZone}).format(now);
    if (!this.ui.event) this.$('.date').textContent = new Intl.DateTimeFormat(loc(),{weekday:'long',day:'numeric',month:'long',timeZone}).format(now);
  }
  hour() { return Number(new Intl.DateTimeFormat('en-GB',{hour:'numeric',hourCycle:'h23',timeZone:this._hass?.config?.time_zone}).format(new Date())); }
  greeting() {
    const h = this.hour();
    const word = T(h < 5 || h >= 23 ? 'Bonne nuit' : h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir');
    const name = String(this.config?.name ?? this._hass?.user?.name ?? '').trim().split(/\s+/)[0];
    return name ? `${word}, ${name}` : word;
  }
  getModel() {
    if (this.model) return this.model;
    const hass = this._hass || {};
    const registry = hass.entities || {};
    const devices = hass.devices || {};
    const areas = new Map(Object.values(hass.areas || {}).filter(a=>a.area_id).map(a=>[a.area_id,{id:a.area_id,name:a.name || a.area_id,rows:[]}]));
    const unassigned = {id:'__unassigned',name:T('Aucune pièce'),rows:[]};
    const byId = new Map();
    const rows = Object.values(hass.states || {}).map(entity => {
      const id = entity.entity_id;
      const domain = id.split('.')[0];
      const entry = registry[id];
      const room = areas.get(entry?.area_id || devices[entry?.device_id]?.area_id) || unassigned;
      const attrs = entity.attributes || {};
      const name = attrs.friendly_name || entry?.name || entry?.original_name || id;
      const row = {id,domain,state:entity.state,attrs,room:room.id,roomName:room.name,name,search:fold(`${name} ${id} ${room.name} ${labels[domain] || domain}`)};
      room.rows.push(row);
      byId.set(id,row);
      return row;
    }).sort((a,b)=>collator.compare(a.name,b.name));
    this.auto = this.buildAuto(areas,registry,byId);
    const own = Array.isArray(this.config?.rooms);
    const roomsCfg = own ? this.config.rooms : this.auto.rooms;
    const configured = roomsCfg.length ? roomsCfg.filter(r=>r && r.id && !r.link && !r.hidden) : null;
    let rooms;
    if (configured) {
      this.lightIds = new Set();
      rooms = configured.map(cfg => {
        const room = {id:String(cfg.id),name:cfg.name || cfg.id,cfg,rows:[]};
        const ids = new Set();
        const add = id => { if (typeof id === 'string' && /^[a-z_]+\.[^#\s]+$/.test(id)) ids.add(id); };
        for (const item of listOf(cfg.lights)) { add(item.entity); if (item.type !== 'fan') this.lightIds.add(item.entity); }
        for (const key of ['climate','media','sensors','cameras']) for (const item of listOf(cfg[key])) add(item.entity);
        for (const device of cfg.devices || []) for (const [key,value] of Object.entries(device)) {
          if (key === 'switches') listOf(value).forEach(item=>add(item.entity));
          else if (key === 'problems') listOf(value).forEach(item=>add(item.entity));
          else if (!deviceSkip.has(key)) add(value);
        }
        for (const id of ids) {
          const row = byId.get(id);
          if (!row) continue;
          room.rows.push(row);
          if (this.lightIds.has(id) || row.room === '__unassigned') { row.room = room.id; row.roomName = room.name; }
        }
        return room;
      });
    } else {
      this.lightIds = null;
      rooms = [...areas.values()].sort((a,b)=>collator.compare(a.name,b.name));
      if (unassigned.rows.length) rooms.push(unassigned);
    }
    this.model = {rows,rooms,byId,configured:Boolean(configured),roomsCfg:configured || [],autoRooms:!own};
    return this.model;
  }
  buildAuto(areas,registry,byId) {
    const usable = row => { const e = registry[row.id]; return e && !e.entity_category && !e.hidden && !e.hidden_by && !e.disabled_by; };
    const short = (row,area) => {
      const name = String(row.name || row.id), a = fold(area || '');
      if (!a) return name;
      const f = fold(name);
      if (f.startsWith(a + ' ') || f.startsWith(a + ':') || f.startsWith(a + '-')) { const s = name.slice(area.length).replace(/^[\s:·\-–]+/,''); return s ? s.charAt(0).toUpperCase() + s.slice(1) : name; }
      return name;
    };
    const oid = row => row.id.split('.').slice(1).join('.');
    const isLightName = row => { const t = fold(`${row.name} ${oid(row)}`); return /light|lamp|(^|[\s_.\-])led([\s_.\-]|$)|bulb|ceiling/.test(t) && !/standby|status|indicator|do not disturb|child lock/.test(t); };
    const isFanName = row => /(^|[\s_.])fan/.test(fold(`${row.name} ${oid(row)}`));
    const SEC = {window:'window',door:'window',garage_door:'window',opening:'window',moisture:'leak',carbon_monoxide:'co',smoke:'co',gas:'co',motion:'motion',occupancy:'motion',presence:'motion'};
    const sec = {windows:[],leaks:[],co:[],motion:[],batteries:[]}, secDevices = new Set();
    const heat = [];
    const rooms = [];
    const isAC = row => (row.attrs.hvac_modes || []).some(m=>['cool','dry','fan_only'].includes(m));
    const list = [...areas.values()].sort((a,b)=>collator.compare(a.name,b.name));
    const temps = [], hums = [], cams = [];
    for (const area of list) {
      const cfg = {id:area.id,name:area.name,lights:[],climate:[],media:[],sensors:[],cameras:[]};
      for (const row of area.rows.filter(usable).sort((a,b)=>collator.compare(a.name,b.name))) {
        const item = {entity:row.id,name:short(row,area.name)};
        const dc = row.attrs.device_class;
        if (row.domain === 'light') cfg.lights.push(item);
        else if (row.domain === 'fan' && isFanName(row)) cfg.lights.push({...item,type:'fan'});
        else if (row.domain === 'fan' || row.domain === 'humidifier') (cfg.devices ||= []).push({type:/purif|air|core/.test(fold(`${row.name} ${row.id}`)) ? 'purifier' : 'fan',name:item.name,entity:row.id});
        else if (row.domain === 'switch' && isLightName(row)) cfg.lights.push(item);
        else if (row.domain === 'switch' && isFanName(row)) cfg.lights.push({...item,type:'fan'});
        else if (row.domain === 'climate') {
          cfg.climate.push(item);
          if ((row.attrs.hvac_modes || []).includes('heat') && !isAC(row)) heat.push({row,area});
        }
        else if (row.domain === 'media_player') cfg.media.push(item);
        else if (row.domain === 'camera') { cfg.cameras.push(item); cams.push({entity:row.id,name:item.name === area.name ? area.name : `${item.name} · ${area.name}`}); }
        else if (row.domain === 'binary_sensor' && SEC[dc]) {
          cfg.sensors.push({...item,type:SEC[dc]});
          const key = {window:'windows',leak:'leaks',co:'co',motion:'motion'}[SEC[dc]];
          sec[key].push({entity:row.id,name:`${item.name} · ${area.name}`});
          const dev = registry[row.id]?.device_id; if (dev) secDevices.add(dev);
        }
        else if (row.domain === 'sensor' && this.isRoomTemp(row)) temps.push(row);
        else if (row.domain === 'sensor' && dc === 'humidity' && available(row) && this.isRoomTemp({...row,attrs:{...row.attrs,device_class:'temperature'},state:'20'})) hums.push(row);
      }
      const devOf = row => registry[row.id]?.device_id;
      const humDevs = new Set(hums.map(devOf).filter(Boolean));
      const t = temps.find(row=>humDevs.has(devOf(row))) || temps[0];
      if (t) cfg.temperature = t.id;
      else { const c = cfg.climate.map(x=>byId.get(x.entity)).find(row=>row?.attrs.current_temperature != null); if (c) cfg.temperature = c.id; }
      const h = hums.find(row=>t && devOf(row) === devOf(t)) || hums[0];
      if (h) cfg.humidity = h.id;
      temps.length = 0; hums.length = 0;
      for (const key of ['lights','climate','media','sensors','cameras']) if (!cfg[key].length) delete cfg[key];
      if (cfg.lights || cfg.climate || cfg.media || cfg.sensors || cfg.cameras || cfg.devices || cfg.temperature) rooms.push(cfg);
    }
    for (const row of byId.values()) {
      const e = registry[row.id];
      if (row.domain === 'sensor' && row.attrs.device_class === 'battery' && e?.device_id && secDevices.has(e.device_id) && !e.hidden && !e.disabled_by) sec.batteries.push({entity:row.id,name:row.name});
    }
    const alarm = [...byId.values()].find(row=>row.domain === 'alarm_control_panel' && usable(row));
    const anySec = sec.windows.length || sec.leaks.length || sec.co.length || sec.motion.length || cams.length || alarm;
    const security = anySec ? Object.fromEntries(Object.entries({...sec,cameras:cams,alarm:alarm?.id}).filter(([,v])=>Array.isArray(v) ? v.length : v)) : null;
    let heating = null;
    if (heat.length) {
      const floor = h => /floor|ufh/.test(fold(`${h.row.name} ${h.row.id}`));
      const thermo = h => /termostat|thermostat/.test(fold(`${h.row.name} ${h.row.id}`));
      const boilerPlatforms = /^(nest|ecobee|honeywell|evohome|opentherm_gw|ebusd|vaillant|viessmann|bosch|nibe|plugwise|netatmo|tado|google|homematicip_cloud|sensibo)$/;
      const roomPlatforms = /^(versatile_thermostat|better_thermostat|generic_thermostat|dual_smart_thermostat)$/;
      const score = h => { const p = registry[h.row.id]?.platform || ''; return (h.row.id === this.config?.climate_entity ? 100 : 0) + (boilerPlatforms.test(p) ? 20 : 0) - (roomPlatforms.test(p) ? 10 : 0) - (floor(h) ? 30 : 0) + ((h.row.attrs.preset_modes || []).includes('eco') ? 2 : 0); };
      const pick = [...heat].sort((a,b)=>score(b) - score(a))[0];
      const byArea = new Map();
      for (const h of heat) { if (!byArea.has(h.area.id)) byArea.set(h.area.id,[]); byArea.get(h.area.id).push(h); }
      const hRooms = [...byArea.values()].map(list=>{
        const area = list[0].area, floors = list.filter(floor), others = list.filter(h=>!floor(h));
        const main = others.find(h=>h.row.id === pick.row.id) || others.find(thermo) || others[0] || floors[0];
        const fl = floors.find(h=>h !== main);
        const room = rooms.find(r=>r.id === area.id);
        return {name:area.name,climate:main.row.id,sub:short(main.row,area.name),...(fl ? {floor_climate:fl.row.id} : {}),...(room?.humidity ? {humidity:room.humidity} : {})};
      });
      heating = {source:pick.row.id,source_name:short(pick.row,pick.area.name),rooms:hRooms};
    }
    return {rooms,security_page:security,heating_page:heating};
  }
  effective() {
    const m = this.getModel(), a = this.auto || {};
    const out = {rooms:m.roomsCfg};
    const sec = this.config?.security_page || this.config?.security || a.security_page;
    const heat = this.config?.heating_page || a.heating_page;
    if (sec) out.security_page = sec;
    if (heat) out.heating_page = heat;
    return out;
  }
  row(id) { return id ? this.getModel().byId.get(id) : undefined; }
  isLight(row) {
    if (this.config?.exclude_lights?.includes(row.id)) return false;
    if (this.lightIds) return this.lightIds.has(row.id);
    if (row.domain === 'light') return true;
    if (row.domain !== 'switch') return false;
    if (Array.isArray(this.config?.light_switches)) return this.config.light_switches.includes(row.id);
    return /light/.test(fold(`${row.name} ${row.id}`));
  }
  isRoomTemp(row) {
    if (row.domain !== 'sensor' || row.attrs.device_class !== 'temperature' || !available(row)) return false;
    if (this._hass?.entities?.[row.id]?.entity_category) return false;
    if (/battery|cpu|mcu|soc|process|nozzle|bed temp|floor temp|ema|slope|forecast|light|switch|plug|socket|fan|radiator|_in_|_out_|floor|ams|printer|chamber|fridge|freezer|oven|water|boiler|outdoor|outside/.test(row.search)) return false;
    const value = Number(row.state);
    return Number.isFinite(value) && value > -30 && value < 45;
  }
  reading(ref, attr = 'current_temperature') {
    if (!ref) return null;
    const [id,key] = String(ref).split('#');
    const row = this.row(id);
    if (!available(row)) return null;
    const value = key ? row.attrs[key] : row.domain === 'climate' ? row.attrs[attr] : row.state;
    return Number.isFinite(Number(value)) ? Number(value) : null;
  }
  roomTemp(room) {
    if (room.cfg) return this.reading(room.cfg.temperature);
    const climate = room.rows.find(row=>row.domain === 'climate' && available(row) && row.attrs.current_temperature != null);
    if (climate) return Number(climate.attrs.current_temperature);
    const temp = room.rows.find(row=>this.isRoomTemp(row));
    return temp ? Number(temp.state) : null;
  }
  roomLights(room) { return room.rows.filter(row=>this.isLight(row) && available(row)); }
  priceInPence(row) {
    const value = Number(row?.state);
    if (!Number.isFinite(value)) return null;
    return /gbp|£|eur|€/i.test(row.attrs.unit_of_measurement || '') ? value * 100 : value;
  }
  securityConfig() { return this.config?.security_page || this.config?.security || (this.getModel() && this.auto?.security_page) || null; }
  securityRows(rows) {
    const cfg = this.securityConfig();
    if (!cfg) return rows.filter(row=>['alarm_control_panel','lock','camera'].includes(row.domain) || securityClasses.has(row.attrs.device_class));
    const ids = new Set([cfg.alarm,...['windows','motion','leaks','co'].flatMap(key=>listOf(cfg[key]).map(item=>item.entity))].filter(Boolean));
    return [...ids].map(id=>this.row(id)).filter(Boolean);
  }
  stateText(row) {
    if (!row) return T('Aucune entité');
    if ((row.domain === 'event' || row.domain === 'scene' || row.attrs.device_class === 'timestamp') && available(row) && !Number.isNaN(Date.parse(row.state))) return `${row.attrs.device_class === 'timestamp' && Date.parse(row.state) > Date.now() ? T('À') : T('Dernier')} ${this.time(Date.parse(row.state))}`;
    if (row.domain === 'binary_sensor' && row.state === 'on') {
      if (openingClasses.has(row.attrs.device_class)) return T('Ouvert');
      if (criticalClasses.has(row.attrs.device_class)) return T('Détecté');
      if (['motion','occupancy','presence'].includes(row.attrs.device_class)) return T('Présence détectée');
      if (row.attrs.device_class === 'problem') return 'Problem';
    }
    if (row.domain === 'binary_sensor' && row.state === 'off') {
      if (securityClasses.has(row.attrs.device_class) || row.attrs.device_class === 'presence') return T(openingClasses.has(row.attrs.device_class) ? 'Fermé' : 'Rien');
      if (row.attrs.device_class === 'problem') return 'OK';
    }
    if (row.domain === 'climate' && row.attrs.current_temperature != null) return `${format(row.attrs.current_temperature,this.tempUnit())} · ${stl(row.attrs.hvac_action || row.state)}`;
    if (row.domain === 'weather' && row.attrs.temperature != null) return `${format(row.attrs.temperature,row.attrs.temperature_unit || '°C')} · ${stl(row.state)}`;
    if (row.domain === 'media_player' && available(row) && row.attrs.media_title) return `${stl(row.state)} · ${row.attrs.media_title}`;
    if (row.domain === 'light' && row.state === 'on' && row.attrs.brightness != null) return `${T('Allumé')} · ${Math.round(row.attrs.brightness / 2.55)}%`;
    if (row.attrs.unit_of_measurement && available(row) && Number.isFinite(Number(row.state))) return /gbp|£|eur|€/i.test(row.attrs.unit_of_measurement) ? money(row) : format(row.state,row.attrs.unit_of_measurement);
    if (!stateLabels[row.state] && LANG === 'fr' && this._hass?.formatEntityState && this._hass.states?.[row.id]) { try { return this._hass.formatEntityState(this._hass.states[row.id]); } catch {} }
    return stateLabels[row.state] ? stl(row.state) : row.state || T('Pas d\'état');
  }
  tempUnit() { return this._hass?.config?.unit_system?.temperature || '°C'; }
  trackPower(row) {
    if (this.powerId !== row.id) { this.powerId = row.id; this.powerLog = []; void this.loadPowerHistory(row.id); }
    const v = Number(row.state);
    if (!Number.isFinite(v)) return;
    const last = this.powerLog.at(-1);
    if (last && last.v === v && Date.now() - last.t < 60000) return;
    this.powerLog.push({t:Date.now(),v});
    if (this.powerLog.length > 120) this.powerLog.shift();
  }
  async loadPowerHistory(id) {
    if (!this._hass?.callWS) return;
    try {
      const res = await this._hass.callWS({type:'history/history_during_period',start_time:new Date(Date.now() - 3 * 3600e3).toISOString(),entity_ids:[id],minimal_response:true,no_attributes:true,significant_changes_only:false});
      const pts = (res?.[id] || []).map(p=>({t:(p.lu ?? p.lc) * 1000,v:Number(p.s)})).filter(p=>Number.isFinite(p.v) && Number.isFinite(p.t));
      if (this.powerId !== id || !pts.length) return;
      const step = Math.ceil(pts.length / 90);
      this.powerLog = [...pts.filter((_,i)=>i % step === 0),...this.powerLog].sort((a,b)=>a.t - b.t).slice(-120);
      this.queue();
    } catch {}
  }
  spark() {
    const log = this.powerLog;
    if (log.length < 3) return '';
    const vs = log.map(p=>p.v), min = Math.min(...vs), span = Math.max(...vs) - min || 1;
    const t0 = log[0].t, tspan = log.at(-1).t - t0 || 1;
    const d = log.map((p,i)=>`${i ? 'L' : 'M'}${((p.t - t0) / tspan * 100).toFixed(2)} ${(38 - (p.v - min) / span * 34).toFixed(2)}`).join('');
    return `<svg class="spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--hot)" stop-opacity=".32"/><stop offset="1" stop-color="var(--hot)" stop-opacity="0"/></linearGradient></defs><path d="${d}L100 40L0 40Z" fill="url(#spark-fill)"/><path class="line" d="${d}"/></svg>`;
  }
  powerRow(rows) {
    const id = this.config?.power_entity || this.config?.energy_page?.power || this.config?.energy?.power;
    return this.row(id) || rows.find(row=>row.attrs.device_class === 'power' && /^(sensor\.)((house|home|mains|grid)_(power|active_power)|power_(house|home|mains|grid))$/.test(row.id) && available(row));
  }
  overview(rows,rooms) {
    const lights = rows.filter(row => this.isLight(row));
    const lightsOn = lights.filter(row=>row.state === 'on');
    const climate = rows.filter(row=>row.domain === 'climate' && available(row));
    const climateRow = climate.find(row=>row.id === this.config?.climate_entity) || climate[0];
    const energy = this.powerRow(rows);
    const priceId = this.config?.price_entity || this.config?.energy_page?.el_rate;
    const price = this.row(priceId) || rows.find(row=>row.domain === 'sensor' && available(row) && row.attrs.unit_of_measurement && /agile|tariff|taryfa|octopus.*(rate|price)/.test(row.search));
    const power = available(energy) ? format(energy.state,energy.attrs.unit_of_measurement || 'W') : '';
    const security = this.securityRows(rows);
    const urgent = security.filter(row=>(criticalClasses.has(row.attrs.device_class) && row.state === 'on') || row.state === 'triggered');
    const alarm = security.find(row=>row.domain === 'alarm_control_panel' && available(row));
    const openings = security.filter(row=>row.domain === 'binary_sensor' && openingClasses.has(row.attrs.device_class));
    const open = openings.filter(row=>row.state === 'on');
    const weather = rows.find(row=>row.id === this.config?.weather_entity && row.domain === 'weather' && available(row)) || rows.find(row=>row.domain === 'weather' && available(row));
    const heating = climate.some(row=>row.attrs.hvac_action === 'heating');
    const unit = this.tempUnit();
    const temperature = climateRow?.attrs.current_temperature;
    const powerUnit = energy?.attrs.unit_of_measurement || 'W';
    const watts = available(energy) && Number.isFinite(Number(energy.state)) ? Number(energy.state) * (/^kW$/i.test(powerUnit) ? 1000 : 1) : null;
    if (available(energy)) this.trackPower(energy);
    const temps = rooms.map(room=>this.roomTemp(room)).filter(Number.isFinite).map(t=>unit === '°F' ? (t - 32) * 5 / 9 : t);
    const avg = temps.length ? temps.reduce((a,b)=>a + b,0) / temps.length : 21;
    const h = this.hour();
    const mood = urgent.length ? 'alert' : (h >= 23 || h < 6) && !lightsOn.length ? 'night' : heating || (watts ?? 0) > 1500 ? 'active' : 'calm';
    const chips = [];
    if (urgent.length) chips.push(['shield',T('Alarme détectée')]);
    if (lights.some(available)) chips.push(['light',`${lightsOn.length} ${T('allumé')}`]);
    if (temperature != null) chips.push(['thermo',`${format(temperature,unit)}${heating ? ` · ${T('chauffe')}` : ''}`]);
    if (power) chips.push(['bolt',power]);
    const f1c = this.f1Chip();
    if (f1c) chips.push(['flag',f1c]);
    const binNext = this.tabVisible('bins') ? this.binCollections()[0] : null;
    if (binNext && binNext.n <= 1) chips.push(['bin',`${T(binNext.n === 0 ? 'Poubelles aujourd\'hui' : 'Poubelles demain')}: ${andList(binNext.bins.map(b=>b.adj))}`]);
    const brief = [lights.some(available) && `${T('Lumières')} · ${lightsOn.length} ${T('allumé')}`,heating && T('Le chauffage est en marche'),urgent.length && T('Alarme détectée')].filter(Boolean).join(' / ');
    this.snapshot = {
      brief:brief || T('Appareils et pièces'), weather:weather ? this.stateText(weather) : '', power, chips, mood,
      hue:mood === 'alert' ? 6 : Math.round(210 + Math.min(1,Math.max(0,(avg - 16) / 6)) * 175) % 360,
      tempo:mood === 'alert' ? 1.6 : watts == null ? 6.5 : Math.round(Math.max(2.2,Math.min(6.5,6.5 - watts / 700)) * 4) / 4,
      caption:T({alert:'Attention',night:'La maison se repose',active:'La maison est active',calm:'Tout est calme'}[mood]),
    };
    const roomsOn = [...new Set(lightsOn.map(row=>row.roomName).filter(name=>name !== T('Aucune pièce')))];
    const lightsBody = `<span class="value">${lights.some(available) ? `${lightsOn.length} ${T('allumé')}` : '—'}</span><small>${T('{n} dans les pièces',{n:plN(lights.length,'lumière','lumières','lumières')})}</small>
      ${roomsOn.length ? `<div class="tags">${roomsOn.slice(0,4).map(name=>`<span class="tag">${escapeHTML(name)}</span>`).join('')}</div>` : ''}
      ${lightsOn.length ? `<button class="mini" data-act="all-off" ${this.pending.has('all-off') ? 'disabled' : ''}>${icon('power')}${T('Tout éteindre')}</button>` : ''}`;
    const pence = this.priceInPence(price);
    const cheap = this.config?.price_cheap ?? 15, dear = this.config?.price_expensive ?? 25;
    const priceLevel = pence != null && pence < cheap ? ['var(--good)',T('bon marché')] : pence != null && pence < dear ? ['var(--warn)',T('moyen')] : ['var(--bad)',T('cher')];
    const energyBody = `<span class="value">${escapeHTML(power || '—')}</span>${this.spark()}${price && pence != null ? `<span class="price" style="color:${priceLevel[0]}"><i></i>${escapeHTML(format(pence,'p/kWh'))} · ${priceLevel[1]}</span>` : `<small>${escapeHTML(energy?.name || T('Pas de capteur de puissance'))}</small>`}`;
    const missing = security.filter(row=>!available(row));
    const openingsMissing = openings.filter(row=>!available(row)).length;
    const nameOf = row => this.labelFor(row);
    const securityNote = urgent.length ? urgent.map(nameOf).join(', ') : open.length ? `${T('Ouvert')}: ${open.map(nameOf).join(', ')}`
      : !openings.length ? plN(security.length,'capteur','capteurs','capteurs') : T(!openingsMissing ? 'Fenêtres fermées' : openingsMissing < openings.length ? 'Autres fenêtres fermées' : 'Aucune mesure de fenêtre');
    const missingNote = missing.length ? `<small class="warn">${T('Pas de mesure')}: ${escapeHTML(missing.slice(0,3).map(nameOf).join(', '))}${missing.length > 3 ? ` ${T('et {n} de plus',{n:missing.length - 3})}` : ''}</small>` : '';
    const guard = this.row(this.securityConfig()?.guard);
    const guardName = guard && available(guard) ? this.securityConfig()?.guard_options?.[guard.state]?.name || guard.state : '';
    const securityValue = urgent.length ? 'Alarm!' : guardName || (alarm ? (alarmShort[alarm.state] ? T(alarmShort[alarm.state]) : this.stateText(alarm)) : security.length ? T('Sécurité') : '—');
    const securityBody = `<span class="value">${escapeHTML(securityValue)}</span><small>${escapeHTML(securityNote)}</small>${missingNote}`;
    return [
      this.card('lights',lightsOn.length > 0,lightsBody,drawing('light'),true),
      this.card('climate',heating,this.climateBody(climateRow),'',false),
      this.card('energy',available(energy),energyBody,'',true),
      this.card('security',urgent.length > 0 || open.length > 0 || missing.length > 0,securityBody,drawing('shield'),true),
    ].join('');
  }
  labelFor(row) {
    if (!row) return '';
    if (!this.nameMap) {
      this.nameMap = new Map();
      const put = list => listOf(list).forEach(item=>{ if (item.name && !this.nameMap.has(item.entity)) this.nameMap.set(item.entity,item.name); });
      for (const room of this.getModel().roomsCfg) for (const key of ['lights','climate','media','sensors','cameras']) put(room[key]);
      const sec = this.securityConfig() || {};
      for (const key of ['windows','motion','leaks','co','batteries']) put(sec[key]);
      put(this.config?.climate);
    }
    return this.nameMap.get(row.id) || row.name;
  }
  card(group,active,body,artwork,clickable) {
    const {glyph} = groups[group], label = T(groups[group].label);
    return `<article class="tile card${active ? ' active' : ''}"${clickable ? ` data-card="${group}"` : ''}><span class="label">${icon(glyph)}${label}</span><button class="arrow" data-group="${group}" aria-label="${T('Afficher')}: ${label}">${icon('arrow')}</button><div class="card-body">${body}</div>${artwork}</article>`;
  }
  climateBody(row) {
    if (!row) return `<span class="value">—</span><small>${T('Pas de thermostat')}</small>`;
    const a = row.attrs, unit = this.tempUnit();
    const pending = this.targets.get(row.id);
    if (pending && (pending.value === a.temperature || Date.now() - pending.at > 8000)) this.targets.delete(row.id);
    const target = this.targets.get(row.id)?.value ?? a.temperature;
    const current = Number(a.current_temperature);
    const min = unit === '°F' ? 59 : 15, max = unit === '°F' ? 82 : 28;
    const f = v => Math.min(1,Math.max(0,(v - min) / (max - min)));
    const len = 2 * Math.PI * 48 * .75;
    const off = row.state === 'off' || target == null;
    const action = stateLabels[a.hvac_action] ? stl(a.hvac_action) : stl(row.state);
    const id = escapeHTML(row.id);
    return `<div class="climate-row">
      <button class="round" data-act="temp" data-step="-1" data-id="${id}" aria-label="${T('Baisser la température')}" ${off ? 'disabled' : ''}>−</button>
      <div class="dial"><svg viewBox="0 0 118 100" fill="none" stroke-linecap="round" aria-hidden="true">
        <defs><linearGradient id="dial-heat" x1="0" x2="1"><stop offset="0" stop-color="#7aa7e0"/><stop offset=".55" stop-color="#e9a56b"/><stop offset="1" stop-color="#e9643f"/></linearGradient></defs>
        <circle cx="59" cy="59" r="48" class="trk" stroke-width="8" stroke-dasharray="${len.toFixed(1)} 999" transform="rotate(135 59 59)"/>
        <circle cx="59" cy="59" r="48" class="val" stroke="url(#dial-heat)" stroke-width="8" stroke-dasharray="${len.toFixed(1)} 999" stroke-dashoffset="${(len * (1 - f(current))).toFixed(1)}" transform="rotate(135 59 59)"/>
        ${off ? '' : `<circle cx="107" cy="59" r="6" class="knob" style="transform:rotate(${(135 + f(target) * 270).toFixed(1)}deg)"/>`}
      </svg><div class="mid"><b>${format(current,'°')}</b><span>${off ? T('arrêt') : `${T('consigne')} ${format(target,'°')}`}</span></div></div>
      <button class="round" data-act="temp" data-step="1" data-id="${id}" aria-label="${T('Monter la température')}" ${off ? 'disabled' : ''}>+</button>
    </div><small>${escapeHTML(this.labelFor(row))} · ${escapeHTML(action)}</small>`;
  }
  presets(rows) {
    const configured = Array.isArray(this.config?.scenes) ? this.config.scenes.map(item=>typeof item === 'string' ? {entity:item} : item) : rows.filter(row=>row.domain === 'scene').slice(0,6).map(row=>({entity:row.id}));
    const list = configured.map(item=>{
      const row = this.row(item.entity);
      if (!row) return null;
      const name = item.name || row.name;
      return {id:row.id,name,glyph:item.icon || presetIcon(name),at:Date.parse(row.state) || 0};
    }).filter(Boolean);
    const recent = list.filter(item=>Date.now() - item.at < 4 * 3600e3).sort((a,b)=>b.at - a.at)[0];
    const active = this.lastPreset && Date.now() - this.lastPreset.at < 5000 ? this.lastPreset.id : recent?.id;
    return list.map(item=>`<button class="preset" data-act="scene" data-id="${escapeHTML(item.id)}" aria-pressed="${item.id === active}">${icon(item.glyph)}${escapeHTML(item.name)}</button>`).join('');
  }
  roomStatus(room) {
    const lights = this.roomLights(room);
    const on = lights.filter(row=>row.state === 'on').length;
    const temp = this.roomTemp(room);
    const status = [];
    if (lights.length) status.push(on ? plN(on,'lumière','lumières','lumières') : T('Tout éteint'));
    if (temp != null) status.push(format(temp,this.tempUnit()));
    if (!status.length && room.cfg?.devices?.length) {
      const device = room.cfg.devices.find(d=>this.row(d.status)) || room.cfg.devices[0];
      const st = this.row(device.status);
      status.push(st ? `${device.name}: ${this.stateText(st)}` : device.name);
    }
    return {lights,on,text:status.join(' · ') || (room.cfg ? T('Aucun appareil') : plN(room.rows.length,'entité','entités','entités'))};
  }
  roomIndicators(room) {
    const cfg = room.cfg || {}, out = [];
    const th = listOf(cfg.climate).map(item => this.row(item.entity)).find(row => available(row) && row.state !== 'off' && row.attrs.temperature != null);
    const t = this.roomTemp(room) ?? (th ? Number(th.attrs.current_temperature) : null);
    if (th && t != null && Number.isFinite(t)) {
      const c = Number(th.attrs.temperature), d = t - c, u = this.tempUnit();
      const heating = th.attrs.hvac_action === 'heating' || (th.attrs.hvac_action == null && d < -0.2);
      const [cls, txt] = heating ? ['heat', `Chauffe → ${format(c, u)}`]
        : d > 1.5 ? ['warm', `Trop chaud · +${format(d)}°`]
        : d < -1 ? ['cold', `Frais · ${format(d)}°`]
        : ['ok', `Confort · ${format(c, u)}`];
      out.push(`<span class="ri ri-${cls}" title="${escapeHTML(`${format(t, u)} pour ${format(c, u)}`)}"><i></i>${escapeHTML(txt)}</span>`);
    }
    const covers = listOf(cfg.covers).map(item => ({item, row: this.row(item.entity)})).filter(x => available(x.row));
    if (covers.length) {
      const roof = covers.filter(x => coverKind(x.row, x.item) === 'roof'), shut = covers.filter(x => coverKind(x.row, x.item) !== 'roof');
      const moving = covers.some(x => x.row.state === 'opening' || x.row.state === 'closing');
      const rain = this.row(this.openCfg()?.rain)?.state === 'on';
      const roofOpen = roof.filter(x => coverIsOpen(x.row)).length, shutOpen = shut.filter(x => coverIsOpen(x.row)).length;
      if (shut.length) out.push(`<span class="ri ri-cover${shutOpen ? ' open' : ''}${moving ? ' moving' : ''}"><i></i>${shut.length === 1 ? (shutOpen ? 'Volet ouvert' : 'Volet fermé') : `Volets ${shutOpen}/${shut.length}`}</span>`);
      if (roof.length) out.push(`<span class="ri ri-roof${roofOpen ? ' open' : ''}${roofOpen && rain ? ' rain' : ''}"><i></i>${roofOpen ? (rain ? 'Velux ouvert · pluie' : `Velux ouvert${roof.length > 1 ? ` ${roofOpen}/${roof.length}` : ''}`) : 'Velux fermé'}</span>`);
    }
    return out.length ? `<span class="room-ind">${out.join('')}</span>` : '';
  }
  roomTiles(rooms) {
    if (!rooms.length) return `<p class="empty">${T('Aucune pièce. Ajoutez une liste « rooms » à la configuration de la carte.')}</p>`;
    return rooms.map(room=>{
      const {lights,on,text} = this.roomStatus(room);
      const note = room.cfg?.subtitle || '';
      const glyph = roomIcon(room.name);
      const ig = this.igniteAt?.id === room.id && on > 0 ? this.igniteAt : null;
      if (ig) this.igniteAt = null;
      const cls = `tile room${on ? ' active' : ''}${ig ? ' ignite' : ''}`;
      const style = ig ? ` style="--cx:${ig.x}px;--cy:${ig.y}px"` : '';
      const id = escapeHTML(room.id), name = escapeHTML(room.name);
      const inner = `<span class="label">${icon(glyph)}${name}</span><span><span class="value">${escapeHTML(text)}</span>${note ? `<span class="note">${escapeHTML(note)}</span>` : ''}${this.roomIndicators(room)}</span>${drawing(glyph,true)}`;
      if (!lights.length) return `<button class="${cls}" data-room="${id}">${inner}<span class="arrow">${icon('arrow')}</span></button>`;
      return `<article class="${cls}"${style}><button class="room-hit" data-room="${id}" aria-label="${T('Ouvrir')}: ${name}"></button>${inner}<button class="bulb" data-act="room" data-id="${id}" aria-pressed="${on > 0}" aria-label="${T(on ? 'Éteindre les lumières' : 'Allumer les lumières')}: ${name}" ${this.pending.has(`room:${room.id}`) ? 'disabled' : ''}>${icon('light')}</button></article>`;
    }).join('');
  }
  roomSignals(rooms) {
    const shown = rooms.slice(0,18);
    return shown.map((room,index)=>{
      const angle = (index / shown.length - .25) * Math.PI * 2;
      const active = room.rows.some(row=>this.isLight(row) && row.state === 'on');
      return `<circle class="room-signal${active ? ' active' : ''}" cx="${(180 + 153 * Math.cos(angle)).toFixed(1)}" cy="${(180 + 153 * Math.sin(angle)).toFixed(1)}" r="${active ? 4 : 2.8}"/>`;
    }).join('');
  }
  tabAvailable(key) {
    switch (key) {
      case 'heating': return Boolean(this.heatCfg());
      case 'openings': return Boolean(this.openCfg());
      case 'ac': return Boolean(this.acCfg());
      case 'suite': return Boolean(this.config?.shortcut?.room);
      case 'car': return Boolean(this.voitureCfg());
      case 'network': return Boolean(this.netCfg());
      case 'more': return Boolean(this.moreCfg());
      case 'weather': return Boolean(this.weatherRow());
      case 'bins': return Boolean(this.binSource());
      case 'f1': return Boolean(this.row(this.f1E().next));
      case 'security': return Boolean(this.securityConfig());
      case 'energy': return Boolean(this.config?.energy_page || this.config?.energy || this.config?.power_entity);
      default: return true;
    }
  }
  tabPrefs() { try { return JSON.parse(localStorage.getItem('aura-domu:tabs') || '{}') || {}; } catch { return {}; } }
  hiddenTabs() {
    const base = Array.isArray(this.config?.hidden_tabs) ? this.config.hidden_tabs : [], prefs = this.tabPrefs();
    return Object.keys(tabNames).filter(key=>typeof prefs[key] === 'boolean' ? prefs[key] : base.includes(key));
  }
  toggleTab(key) {
    const prefs = this.tabPrefs();
    prefs[key] = !this.hiddenTabs().includes(key);
    try { localStorage.setItem('aura-domu:tabs',JSON.stringify(prefs)); } catch {}
    this.queue();
  }
  tabVisible(key) { return this.tabAvailable(key) && !this.hiddenTabs().includes(key); }
  render() {
    setLang(this.lang || 'fr');
    this.nameMap = null;
    const {rows,rooms} = this.getModel();
    const tabKey = this.ui.page === 'room' ? 'rooms' : this.ui.page;
    if (tabNames[tabKey] && !this.tabVisible(tabKey)) Object.assign(this.ui,{page:'home',area:''});
    const {page} = this.ui;
    this.theme = this.themeMode === 'auto' ? (this.darkQuery.matches ? 'dark' : 'light') : this.themeMode;
    this.root.dataset.theme = this.theme;
    this.$('#brand').textContent = this.config?.title || 'Jarvis';
    const online = Boolean(this._hass && this._hass.connected !== false);
    this.$('#connection').toggleAttribute('data-offline',!online);
    this.setHTML('#connection',`<span class="led"></span>${T(this.config?.demo ? 'Données de démonstration' : online ? 'Connecté à HA' : 'Hors ligne')}`);
    this.setHTML('.theme',icon(this.theme === 'dark' ? 'sun' : 'moon'));
    this.$('.theme').setAttribute('aria-label',T(this.theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'));
    const tab = page === 'room' ? (this.config?.shortcut?.room && this.ui.area === this.config.shortcut.room ? 'suite' : 'rooms') : page;
    this.shadowRoot.querySelectorAll('.nav [data-go]').forEach(button=>button.dataset.go === tab ? button.setAttribute('aria-current','page') : button.removeAttribute('aria-current'));
    for (const section of ['home','rooms','room','climate','heating','openings','ac','car','network','more','weather','energy','security','bins','f1','settings']) this.$(`#${section}`).hidden = section !== page;
    for (const key of Object.keys(tabNames)) this.$(`.nav [data-go=${key}]`).hidden = !this.tabVisible(key);
    const named = rooms.filter(room=>room.id !== '__unassigned');
    if (page === 'home') {
      this.setHTML('.overview',this.overview(rows,named));
      const presets = this.presets(rows);
      this.$('#presets').hidden = !presets;
      this.setHTML('#presets',presets);
      this.setHTML('#home-rooms',this.roomTiles(named.length ? named : rooms));
      this.setHTML('#room-signals',this.roomSignals(named));
      this.$('#activity').hidden = this.events.length === 0;
      this.setHTML('.activity',this.events.slice(0,6).map((event,i)=>`<button data-index="${i}"><span class="led"></span><span class="entry">${escapeHTML(event.title)}</span><time>${escapeHTML(this.time(event.at))}</time></button>`).join(''));
      this.renderStage();
    } else {
      this.overview(rows,named); 
    }
    if (page === 'rooms') {
      const lightsOn = rows.filter(row=>this.isLight(row) && row.state === 'on').length;
      this.$('#rooms-intro').textContent = `${plN(named.length,'pièce','pièces','pièces')} · ${lightsOn ? T('{n} lumières allumées',{n:lightsOn}) : T('toutes les lumières éteintes')}`;
      this.setHTML('#all-rooms',this.roomTiles(rooms));
    }
    if (page === 'room') this.renderRoom(rooms);
    if (page === 'settings') this.renderSettings(named,rows);
    if (page === 'heating') { if (this.heatCfg()) this.renderHeating(); else this.navigate('climate'); }
    if (page === 'openings') { if (this.openCfg()) this.renderOpenings(); else this.navigate('home'); }
    if (page === 'ac') { if (this.acCfg()) this.renderAc(); else this.navigate('home'); }
    if (page === 'car') { if (this.voitureCfg()) this.renderCar(); else this.navigate('home'); }
    if (page === 'network') { if (this.netCfg()) this.renderNetwork(); else this.navigate('home'); }
    if (page === 'more') { if (this.moreCfg()) this.renderMore(); else this.navigate('home'); }
    if (page === 'climate') this.renderClimate(named);
    if (page === 'energy') this.renderEnergy(rows);
    if (page === 'security') this.renderSecurity();
    if (page === 'weather') this.renderWeather();
    if (page === 'bins') this.renderBins();
    if (page === 'f1') this.renderF1();
    if (this.playEnter) { this.playEnter = false; this.playSectionEnter(page); }
    this.revealTab();
  }
  navArrows() {
    const nav = this.$('.nav'), l = this.$('.nav-arrow.left'), r = this.$('.nav-arrow.right');
    if (!nav || !l || !r) return;
    const over = nav.scrollWidth > nav.clientWidth + 2;
    l.hidden = !over || nav.scrollLeft <= 2;
    r.hidden = !over || nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 2;
  }
  navSwipe() {
    const nav = this.$('.nav');
    if (!nav || nav.dataset.swipe) return;
    nav.dataset.swipe = '1';
    let drag = null;
    nav.addEventListener('pointerdown', ev => {
      if (ev.pointerType !== 'mouse' || ev.button !== 0 || nav.scrollWidth <= nav.clientWidth) return;
      drag = {x: ev.clientX, left: nav.scrollLeft, moved: false};
    });
    window.addEventListener('pointermove', ev => {
      if (!drag) return;
      const dx = ev.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; nav.classList.add('dragging'); }
      if (drag.moved) nav.scrollLeft = drag.left - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!drag) return;
      this.navDragged = drag.moved;
      drag = null;
      nav.classList.remove('dragging');
      setTimeout(() => { this.navDragged = false; }, 0);
    });
    nav.addEventListener('click', ev => { if (this.navDragged) { ev.stopPropagation(); ev.preventDefault(); this.navDragged = false; } }, true);
    nav.addEventListener('wheel', ev => {
      if (nav.scrollWidth <= nav.clientWidth || Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return;
      nav.scrollLeft += ev.deltaY;
      ev.preventDefault();
    }, {passive: false});
    nav.addEventListener('scroll', () => this.navArrows(), {passive: true});
    window.addEventListener('resize', () => this.navArrows());
    this.shadowRoot.querySelectorAll('.nav-arrow').forEach(b => b.addEventListener('click', ev => {
      ev.stopPropagation();
      nav.scrollBy({left: Number(b.dataset.dir) * Math.max(120, nav.clientWidth * 0.6), behavior: 'smooth'});
    }));
    this.navArrows();
  }
  revealTab() {
    this.navArrows();
    const nav = this.$('.nav'), cur = nav?.querySelector('[aria-current=page]');
    if (!cur || nav.scrollWidth <= nav.clientWidth) return;
    const revealKey = cur.dataset.go + '|' + nav.clientWidth;
    if (this._revealKey === revealKey) return;
    this._revealKey = revealKey;
    const left = cur.offsetLeft - nav.scrollLeft, right = left + cur.offsetWidth;
    if (left < 8 || right > nav.clientWidth - 8) nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
  }
  time(at) { return new Intl.DateTimeFormat(loc(),{hour:'2-digit',minute:'2-digit',timeZone:this._hass?.config?.time_zone}).format(at); }
  renderStage() {
    const evt = this.ui.event;
    const stage = this.$('.stage');
    const awake = Boolean(evt);
    const s = this.snapshot;
    stage.dataset.awake = awake;
    stage.dataset.kind = evt?.kind || (awake ? 'status' : 'idle');
    stage.dataset.mood = s.mood;
    stage.style.setProperty('--orb-hue',s.hue);
    stage.style.setProperty('--orb-tempo',`${s.tempo}s`);
    this.$('.orb').setAttribute('aria-pressed',String(awake));
    this.$('.orb').setAttribute('aria-label',T(awake ? 'Fermer l\'aperçu de l\'événement' : 'Afficher l\'événement ou l\'état de la maison'));
    this.$('.orb-caption').textContent = s.caption;
    this.$('.stage-copy').classList.toggle('is-event',awake);
    this.$('.stage-foot [data-act=close-event]').hidden = !awake;
    this.$('[data-act=power]').hidden = awake || !s.power;
    this.$('.headline').textContent = evt?.livePower ? s.power || T('Pas de mesure') : evt?.title || this.greeting();
    const status = evt?.text || (this._hass?.connected === false ? T('Pas de connexion à Home Assistant') : '');
    const chips = s.chips.map(([glyph,text])=>`<span class="state-chip">${icon(glyph)}${escapeHTML(text)}</span>`).join('');
    this.setHTML('#summary',status ? escapeHTML(status) : chips || escapeHTML(s.brief));
    this.setHTML('#stage-weather',s.weather ? `${icon('weather')}${escapeHTML(s.weather)}` : '');
    if (evt) this.$('.date').textContent = evt.at ? `${T('Événement')} · ${this.time(evt.at)}` : T(evt.kind === 'energy' ? 'Énergie · en direct' : 'État de la maison');
    const progress = this.$('.signal-progress');
    progress.hidden = !awake;
    if (evt !== this.visibleEvent) {
      progress.classList.remove('run');
      if (evt) { void progress.offsetWidth; progress.classList.add('run'); }
      this.visibleEvent = evt;
    }
    this.tick();
  }
  block(title,glyph,body,head = '') {
    if (!body) return '';
    return `<section class="block"><div class="block-head"><h2>${icon(glyph)}${escapeHTML(T(title))}</h2>${head}</div>${body}</section>`;
  }
  entityTile(row,item = {},extra = '') {
    if (!row) return item.entity ? `<article class="entity" data-warn="true"><div class="entity-main"><span class="entity-icon">${icon('device')}</span><span class="entity-text"><span class="entity-name">${escapeHTML(item.name || item.entity)}</span><span class="entity-state">${T('Entité introuvable dans HA')}</span></span></div></article>` : '';
    const id = escapeHTML(row.id);
    const label = escapeHTML(item.name || this.labelFor(row));
    const isOn = row.state === 'on' || row.state === 'playing' || ['heating','cooling'].includes(row.attrs.hvac_action);
    const canToggle = item.toggle !== false && toggleDomains.has(row.domain) && ['on','off'].includes(row.state);
    const dimmable = row.domain === 'light' && row.state === 'on' && row.attrs.brightness != null && !(row.attrs.supported_color_modes || []).every(mode=>mode === 'onoff');
    const warn = item.warn ?? (!available(row) || (row.domain === 'binary_sensor' && row.state === 'on' && (criticalClasses.has(row.attrs.device_class) || row.attrs.device_class === 'problem')));
    const glyph = item.glyph || (item.type && sensorGlyph[item.type]) || glyphFor[row.domain];
    return `<article class="entity${dimmable ? ' has-dim' : ''}" data-on="${isOn}" data-warn="${Boolean(warn)}"><button class="entity-main" data-act="details" data-id="${id}" title="${id}">
      <span class="entity-icon">${icon(glyph)}</span><span class="entity-text"><span class="entity-name">${label}</span><span class="entity-state">${escapeHTML(item.state || this.stateText(row))}</span></span></button>
      ${extra}${canToggle ? `<button class="toggle" data-act="toggle" data-id="${id}" aria-label="${T('Marche/arrêt')} · ${label}" aria-pressed="${row.state === 'on'}" ${this.pending.has(row.id) ? 'disabled' : ''}>${icon('power')}</button>` : ''}
      ${dimmable ? `<input class="dim" type="range" min="1" max="100" value="${Math.round(row.attrs.brightness / 2.55)}" data-id="${id}" aria-label="${T('Luminosité')} · ${label}">` : ''}</article>`;
  }
  cameraTile(item,note = '',alert = false) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null,item);
    const name = escapeHTML(item.name || this.labelFor(row));
    const pic = available(row) && row.attrs.entity_picture ? `${row.attrs.entity_picture}${String(row.attrs.entity_picture).includes('?') ? '&' : '?'}t=${Math.floor(Date.now() / 30000)}` : '';
    const off = !available(row) || row.state === 'off';
    return `<button class="tile cam" data-act="details" data-id="${escapeHTML(row.id)}" data-alert="${alert}">${pic && !off ? `<img src="${escapeHTML(pic)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="cam-off">${icon('shield')}${escapeHTML(T(off ? 'Caméra éteinte' : 'Pas d\'aperçu'))}</span>`}<span class="cam-label">${icon('shield')}${name}<small>${escapeHTML(note || (row.state === 'idle' ? '' : this.stateText(row)))}</small></span></button>`;
  }
  cams(items) { const html = items.map(item=>this.cameraTile(item)).join(''); return html ? `<div class="cams">${html}</div>` : ''; }
  grid(items,map) { const html = items.map(map).join(''); return html ? `<div class="entity-grid">${html}</div>` : ''; }
  renderRoom(rooms) {
    const room = rooms.find(item=>item.id === this.ui.area);
    if (!room) { this.navigate('rooms'); return; }
    const cfg = room.cfg || {};
    const {lights,on} = this.roomStatus(room);
    const temp = this.roomTemp(room);
    const humidity = this.reading(cfg.humidity);
    const chips = [
      temp != null && ['thermo',format(temp,this.tempUnit())],
      humidity != null && ['water',`${format(humidity)}%`],
      lights.length && ['light',on ? T('{on} sur {n} allumées',{on,n:lights.length}) : T('Tout éteint')],
    ].filter(Boolean).map(([g,t])=>`<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`).join('');
    this.setHTML('.room-banner',`<button class="quiet back" data-go="rooms">← ${T('Pièces')}</button><h1 class="page-title">${escapeHTML(room.name)}</h1><p>${escapeHTML(cfg.subtitle || '')}</p><div class="chips">${chips}</div>${drawing(roomIcon(room.name),true)}`);
    let body = '';
    if (room.cfg) {
      const lightItems = listOf(cfg.lights);
      const allBtn = lights.length ? `<button class="mini" data-act="room" data-id="${escapeHTML(room.id)}" aria-pressed="${on > 0}" ${this.pending.has(`room:${room.id}`) ? 'disabled' : ''}>${icon('power')}${T(on ? 'Tout éteindre' : 'Tout allumer')}</button>` : '';
      body += this.block('Lumières','light',this.grid(lightItems,item=>this.entityTile(this.row(item.entity),{...item,glyph:item.type === 'fan' ? 'fan' : 'light'})),allBtn);
      body += this.block('Climat','thermo',this.climateCards(listOf(cfg.climate)));
      body += this.block('Volets et fenêtres','door',this.coverCards(listOf(cfg.covers)));
      body += this.block('Médias','film',this.grid(listOf(cfg.media),item=>this.mediaTile(item)));
      body += this.block('Capteurs','sensor',this.grid(listOf(cfg.sensors),item=>this.entityTile(this.row(item.entity),item)));
      body += this.block('Caméras','shield',this.cams(listOf(cfg.cameras)));
      const devices = (cfg.devices || []).map(device=>this.deviceCard(device)).join('');
      body += this.block('Appareils','device',devices ? `<div class="cards">${devices}</div>` : '');
      body += this.roomActions(room);
      if (!body) body = `<p class="empty">${T('Aucun appareil n\'est encore associé à cette pièce dans la configuration de la carte.')}</p>`;
    } else {
      body += this.block('Lumières','light',this.grid(lights,row=>this.entityTile(row)));
      body += this.block('Climat','thermo',this.climateCards(room.rows.filter(row=>row.domain === 'climate').map(row=>({entity:row.id}))));
      body += this.block('Caméras','shield',this.cams(room.rows.filter(row=>row.domain === 'camera').map(row=>({entity:row.id}))));
      if (!body) body = `<p class="empty">${T('Ajoutez une liste « rooms » à la configuration de la carte pour choisir les appareils de cette pièce.')}</p>`;
    }
    this.setHTML('#room-body',body);
    this.setHTML('.room-strip',rooms.filter(r=>r.id !== '__unassigned').map(r=>{
      const lit = r.rows.some(row=>this.isLight(row) && row.state === 'on');
      return `<button data-room="${escapeHTML(r.id)}" data-on="${lit}"${r.id === room.id ? ' aria-current="page"' : ''}>${icon(roomIcon(r.name))}${escapeHTML(r.name)}</button>`;
    }).join(''));
  }
  playSectionEnter(page) {
    const section = this.$(`#${page}`);
    if (!section || page === 'home') return;
    section.classList.remove('enter');
    void section.offsetWidth;
    [...section.querySelectorAll('.page-title, .intro, .heat-top, .block-head, .entity, .tile, .hour, .day, .bin-row')].forEach((el,i)=>el.style.setProperty('--i',Math.min(i,16)));
    section.classList.add('enter');
    clearTimeout(this.enterTimer);
    this.enterTimer = setTimeout(()=>section.classList.remove('enter'),2200);
  }
  climateCards(items) {
    const html = items.map(item=>{
      const row = this.row(item.entity);
      if (!row) return '';
      const heating = row.attrs.hvac_action === 'heating' || row.attrs.hvac_action === 'cooling';
      return `<article class="tile${heating ? ' active' : ''}"><span class="label">${icon('thermo')}${escapeHTML(item.name || this.labelFor(row))}</span><div class="card-body">${available(row) ? this.climateBody(row) : `<span class="value">—</span><small>${T('Indisponible')}</small>`}${item.note ? `<p class="note-line">${escapeHTML(item.note)}</p>` : ''}</div></article>`;
    }).join('');
    return html ? `<div class="cards">${html}</div>` : '';
  }
  mediaTile(item) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null,item);
    const vol = this.row(item.volume_entity) || row;
    const id = escapeHTML(row.id), vid = escapeHTML(vol.id);
    const live = available(row) && !['off','standby'].includes(row.state);
    const extra = live ? `<span class="entity-extra">
        ${item.speaker || row.attrs.supported_features == null || row.attrs.supported_features & 1 ? `<button class="round" data-act="media" data-cmd="media_play_pause" data-id="${id}" aria-label="${T('Lecture / pause')}">${row.state === 'playing' ? '❚❚' : '▶'}</button>` : ''}
        <button class="round" data-act="media" data-cmd="volume_down" data-id="${vid}" aria-label="${T('Volume −')}">−</button><button class="round" data-act="media" data-cmd="volume_up" data-id="${vid}" aria-label="${T('Volume +')}">+</button></span>` : '';
    return this.entityTile(row,{...item,glyph:'film',toggle:false},extra);
  }
  deviceCard(device) {
    if (device.type === 'car') return this.carTile(device);
    if (device.type === 'gla') return this.glaHero(device);
    if (device.type === 'tv') return this.tvTile(device);
    if (device.type === 'avr') return this.avrTile(device);
    if (device.type === 'pc') return this.pcTile(device);
    if (device.type === 'appliance') return this.apTile(device);
    if (device.type === 'ac') return this.acTile(device);
    const status = this.row(device.status) || this.row(device.entity);
    const main = this.row(device.entity);
    const rowsHTML = Object.entries(device).filter(([key,value])=>!deviceSkip.has(key) && key !== 'status' && key !== 'entity' && !deviceActions[key] && typeof value === 'string').map(([key,id])=>{
      const row = this.row(id);
      if (!row || ['button','switch','light'].includes(row.domain)) return '';
      const text = row.domain === 'binary_sensor' ? T(row.state === 'on' ? (key === 'bin_full' ? 'Plein' : key === 'water_full' ? 'Plein' : 'Oui') : (key === 'bin_full' || key === 'water_full') ? 'OK' : 'Non') : this.stateText(row);
      return `<div><span>${escapeHTML(deviceLabels[key] ? T(deviceLabels[key]) : key)}</span><b>${escapeHTML(text)}</b></div>`;
    }).join('');
    const problems = listOf(device.problems).map(item=>this.row(item.entity)).filter(row=>row?.state === 'on');
    const actions = [
      ...(main && toggleDomains.has(main.domain) ? [{key:'entity',row:main,name:T('Marche/arrêt')}] : []),
      ...Object.entries(device).filter(([key,value])=>deviceActions[key] && typeof value === 'string').map(([key,id])=>({key,row:this.row(id),name:T(deviceActions[key])})),
      ...listOf(device.switches).map(item=>({key:'switch',row:this.row(item.entity),name:item.name})),
    ].filter(a=>a.row).map(({row,name})=>{
      const id = escapeHTML(row.id);
      if (row.domain === 'button') return `<button class="mini" data-act="press" data-id="${id}" ${!available(row) || this.pending.has(row.id) ? 'disabled' : ''}>${icon('arrow')}${escapeHTML(name)}</button>`;
      if (toggleDomains.has(row.domain)) return `<button class="mini" data-act="toggle" data-id="${id}" aria-pressed="${row.state === 'on'}" ${!['on','off'].includes(row.state) || this.pending.has(row.id) ? 'disabled' : ''}>${icon('power')}${escapeHTML(name)}</button>`;
      return '';
    }).join('');
    const busy = status && available(status) && !/^(off|idle|standby|finished|ready|none|unknown)$/i.test(fold(status.state));
    const glyph = deviceGlyph[device.type] || 'device';
    return `<article class="tile${busy ? ' active' : ''}"><span class="label">${icon(glyph)}${escapeHTML(device.name || T('Appareil'))}</span>
      <div class="card-body"><span class="big-value">${escapeHTML(status ? this.stateText(status) : '—')}</span>${problems.length ? `<small class="warn">Problem: ${escapeHTML(problems.map(r=>this.labelFor(r)).join(', '))}</small>` : ''}
      ${rowsHTML ? `<div class="device-rows">${rowsHTML}</div>` : ''}${actions ? `<div class="device-actions">${actions}</div>` : ''}</div></article>`;
  }
  renderClimate(rooms) {
    const unit = this.tempUnit();
    const tiles = rooms.map(room=>{
      const temp = this.roomTemp(room);
      const humidity = this.reading(room.cfg?.humidity);
      if (temp == null && humidity == null) return '';
      const windows = listOf(room.cfg?.sensors).filter(item=>item.type === 'window').map(item=>this.row(item.entity)).filter(Boolean);
      const open = windows.filter(row=>row.state === 'on');
      const climates = listOf(room.cfg?.climate).map(item=>this.row(item.entity)).filter(available);
      const heating = climates.some(row=>row.attrs.hvac_action === 'heating');
      const note = [humidity != null && `${T('humidité')} ${format(humidity)}%`,heating && T('chauffe'),open.length && T('fenêtre ouverte')].filter(Boolean).join(' · ');
      return `<button class="tile room${heating ? ' active' : ''}" data-room="${escapeHTML(room.id)}"><span class="label">${icon(roomIcon(room.name))}${escapeHTML(room.name)}</span><span><span class="value">${temp != null ? escapeHTML(format(temp,unit)) : '—'}</span>${note ? `<span class="note">${escapeHTML(note)}</span>` : ''}</span><span class="arrow">${icon('arrow')}</span></button>`;
    }).join('');
    const seen = new Set();
    const items = [...listOf(this.config?.climate),...rooms.flatMap(room=>listOf(room.cfg?.climate))].filter(item=>!seen.has(item.entity) && seen.add(item.entity));
    if (!items.length && !this.getModel().configured) this.getModel().rows.filter(row=>row.domain === 'climate').forEach(row=>items.push({entity:row.id}));
    const temps = rooms.map(room=>this.roomTemp(room)).filter(Number.isFinite);
    this.$('#climate-intro').textContent = temps.length ? T('Moyenne {t} sur {n}',{t:format(temps.reduce((a,b)=>a + b,0) / temps.length,unit),n:plN(temps.length,'pièce','pièces','pièces')}) : T('Aucune mesure de température');
    const weather = this.getModel().rows.find(row=>row.domain === 'weather' && available(row) && (!this.config?.weather_entity || row.id === this.config.weather_entity));
    const head = weather ? `<span class="state-chip">${icon('weather')}${T('Extérieur')} · ${escapeHTML(this.stateText(weather))}</span>` : '';
    this.setHTML('#climate-body',this.block('Pièces','rooms',tiles ? `<div class="rooms">${tiles}</div>` : '',head) + this.block('Thermostats et climatisation','thermo',this.climateCards(items)));
  }
  renderEnergy(rows) {
    const e = this.config?.energy_page || this.config?.energy || {};
    const r = key => this.row(e[key]);
    const energy = this.powerRow(rows);
    const price = r('el_rate') || this.row(this.config?.price_entity);
    const pence = this.priceInPence(price), next = this.priceInPence(r('el_next'));
    const tile = (glyph,label,value,lines,active = false,extra = '') => `<article class="tile${active ? ' active' : ''}"><span class="label">${icon(glyph)}${escapeHTML(T(label))}</span><div class="card-body"><span class="big-value">${escapeHTML(value)}</span>${extra}${lines.filter(Boolean).length ? `<div class="device-rows">${lines.filter(Boolean).map(([k,v])=>`<div><span>${escapeHTML(T(k))}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</div></article>`;
    const val = key => r(key) ? this.stateText(r(key)) : null;
    const cards = [
      energy && tile('bolt','Puissance actuelle',available(energy) ? this.stateText(energy) : '—',[],available(energy),this.spark()),
      ...((e.solar_today || e.export_today) ? this.jarvisEnergyTiles(e) : []),
      r('el_today') && !(e.solar_today || e.export_today) && tile('power','Électricité aujourd\'hui',val('el_today'),[r('el_cost') && ['Coût',money(r('el_cost'))],r('el_yday_cost') && ['Hier',money(r('el_yday_cost'))],r('el_standing') && ['Abonnement',money(r('el_standing'))]]),
      price && tile('spark','Prix de l\'électricité',pence != null ? format(pence,'p/kWh') : '—',[next != null && ['Suivant',format(next,'p/kWh')],r('cheap_heating') && ['Chauffage bon marché',this.stateText(r('cheap_heating'))]]),
      r('gas_today_kwh') && (e.gas_tank || e.gas_active ? (...a) => this.gasTile(e,...a) : tile)('thermo','Gaz aujourd\'hui',val('gas_today_kwh'),[r('gas_today_m3') && ['Volume',val('gas_today_m3')],r('gas_cost') && ['Coût',money(r('gas_cost'))],r('gas_rate') && ['Tarif',(()=>{ const p = this.priceInPence(r('gas_rate')); return p != null ? format(p,'p/kWh') : '—'; })()]]),
      r('water_yday') && tile('water','Eau hier',val('water_yday'),[r('water_cost') && ['Eau',money(r('water_cost'))],r('sewer_cost') && ['Égouts',money(r('sewer_cost'))],r('water_reading') && ['Relevé',val('water_reading')]]),
    ].filter(Boolean).join('');
    const devices = (e.devices || []).map(d=>{
      const today = this.row(d.today), power = this.row(d.power);
      if (!today && !power) return '';
      const row = today || power;
      return this.entityTile(row,{name:d.name,glyph:'bolt',toggle:false,state:[today && `${T('aujourd\'hui')} ${this.stateText(today)}`,power && this.stateText(power)].filter(Boolean).join(' · ')});
    }).join('');
    this.$('#energy-intro').textContent = energy && available(energy) ? T('La maison consomme {p}',{p:this.stateText(energy)}) : T('Consommation et coûts de vos compteurs');
    const body = this.block('Compteurs','bolt',cards ? `<div class="cards">${cards}</div>` : '') + this.block('Appareils','device',devices ? `<div class="entity-grid">${devices}</div>` : '');
    this.setHTML('#energy-body',body || `<p class="empty">${T(this.config?.energy_page || this.config?.energy ? 'Aucune entité de « energy_page » n\'a été trouvée dans Home Assistant.' : 'Ajoutez une section « energy_page » à la configuration de la carte.')}</p>`);
  }
  renderSecurity() {
    const cfg = this.securityConfig() || {};
    const groupOf = key => listOf(cfg[key]).map(item=>({item,row:this.row(item.entity)}));
    const windows = groupOf('windows'), motion = groupOf('motion'), leaks = groupOf('leaks'), co = groupOf('co'), batteries = groupOf('batteries');
    const alerts = [...leaks,...co].filter(({row})=>row?.state === 'on');
    const open = windows.filter(({row})=>row?.state === 'on');
    const lowBattery = batteries.filter(({row})=>available(row) && Number(row.state) < (cfg.battery_low ?? 20));
    const offline = [...windows,...motion,...leaks,...co].filter(({row})=>!available(row));
    const bad = alerts.length > 0;
    const title = bad ? `${T('Attention')}: ${alerts.map(({item,row})=>item.name || this.labelFor(row)).join(', ')}` : open.length ? `${T('Ouvert')}: ${open.map(({item,row})=>item.name || this.labelFor(row)).join(', ')}` : T('Tout va bien');
    const sub = [offline.length && T('{n} sans mesure',{n:offline.length}),lowBattery.length && plN(lowBattery.length,'batterie faible','batteries faibles','batteries faibles')].filter(Boolean).join(' · ') || T('Les capteurs fonctionnent, aucune alarme');
    let body = `<div class="status-banner" data-bad="${bad}">${icon('shield')}<div><b>${escapeHTML(title)}</b><span>${escapeHTML(sub)}</span></div></div>`;
    const guard = this.row(cfg.guard);
    if (guard) {
      const options = cfg.guard_options ? Object.keys(cfg.guard_options) : guard.attrs.options || [];
      const modes = options.map(option=>{
        const meta = cfg.guard_options?.[option] || {};
        return `<button class="preset" data-act="select" data-id="${escapeHTML(guard.id)}" data-option="${escapeHTML(option)}" aria-pressed="${guard.state === option}" ${this.pending.has(guard.id) ? 'disabled' : ''}>${icon(option === 'Disarmed' ? 'power' : 'shield')}<span>${escapeHTML(meta.name || option)}${meta.desc ? `<small>${escapeHTML(meta.desc)}</small>` : ''}</span></button>`;
      }).join('');
      body += this.block('Mode de sécurité','shield',`<div class="modes">${modes}</div>`);
    }
    const sensorGrid = list => this.grid(list,({item,row,type})=>this.entityTile(row,{...item,type}));
    const typed = (list,type) => list.map(x=>({...x,type}));
    body += this.block('Fenêtres','door',sensorGrid(typed(windows,'window')));
    body += this.block('Fuites et CO','water',sensorGrid([...typed(leaks,'leak'),...typed(co,'co')]));
    body += this.block('Mouvement et présence','sensor',sensorGrid(typed(motion,'motion')));
    const cams = (cfg.cameras || []).map(cam=>{
      const states = [['ring','Sonnette'],['person','Personne'],['motion','Mouvement']].map(([key,label])=>{ const row = this.row(cam[key]); return row?.state === 'on' ? T(label) : null; }).filter(Boolean);
      const enabled = this.row(cam.enabled);
      const note = states.length ? `${T('Détecté')}: ${states.join(', ')}` : enabled?.state === 'off' ? T('Caméra éteinte') : '';
      if (this.row(cam.entity)) return this.cameraTile({entity:cam.entity,name:cam.name},note,states.length > 0);
      const row = this.row(cam.motion) || this.row(cam.person) || enabled;
      if (!row) return '';
      return this.entityTile(row,{name:cam.name,glyph:'shield',toggle:false,state:states.length ? `${T('Détecté')}: ${states.join(', ')}` : T(enabled?.state === 'off' ? 'Caméra éteinte' : 'Calme')});
    }).join('');
    body += this.block('Caméras','shield',cams ? `<div class="${(cfg.cameras || []).some(c=>this.row(c.entity)) ? 'cams' : 'entity-grid'}">${cams}</div>` : '');
    body += this.block('Batteries des capteurs','bolt',this.grid(batteries.sort((a,b)=>Number(a.row?.state ?? 999) - Number(b.row?.state ?? 999)),({item,row})=>this.entityTile(row,{...item,type:'battery',warn:!available(row) || Number(row?.state) < (cfg.battery_low ?? 20)})));
    if (!this.securityConfig()) body += `<p class="empty">${T('Ajoutez une section « security_page » à la configuration de la carte.')}</p>`;
    this.setHTML('#security-body',body);
  }
  f1E() { return {...F1_DEF,...(this.config?.f1 || {})}; }
  f1Sessions(A) {
    const now = Date.now();
    const list = F1_SES.map(([k,n,g,dur])=>A[k] ? {k,n:T(n),g,t:Date.parse(A[k]),end:Date.parse(A[k]) + dur * 60e3} : null).filter(s=>s && !Number.isNaN(s.t)).sort((a,b)=>a.t - b.t);
    list.forEach(s=>{ s.st = now >= s.end ? 'done' : now >= s.t ? 'now' : 'todo'; });
    const nx = list.find(s=>s.st !== 'done');
    if (nx) nx.next = true;
    return list;
  }
  f1Live() { const s = this.row(this.f1E().status), v = available(s) ? String(s.state).toLowerCase() : ''; return {live:['live','suspended','started'].includes(v),pre:v === 'pre'}; }
  f1Track() { const s = this.row(this.f1E().track); if (!available(s)) return null; const tr = F1_TRACK[String(s.state).toUpperCase().replace(/\s+/g,'_')]; return tr ? [tr[0],T(tr[1]),T(tr[2])] : ['warn',s.state,T('état de la piste')]; }
  f1Until(ms) { if (ms <= 0) return ''; const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5), m = Math.round(ms / 6e4); return d >= 1 ? T('dans {x}',{x:plN(d,'jour','jours','jours')}) : h >= 1 ? T('dans {n} h',{n:h}) : T('dans {n} min',{n:Math.max(1,m)}); }
  f1Day(t,long = false) { return new Date(t).toLocaleDateString(loc(),long ? {weekday:'long',day:'numeric',month:'long',timeZone:this._hass?.config?.time_zone} : {weekday:'short',day:'numeric',month:'short',timeZone:this._hass?.config?.time_zone}).replace(/\./g,''); }
  f1SessionName(s) { const k = F1_SNAME[String(s || '').toLowerCase()]; return k ? T(k) : s || T('Séance'); }
  f1Chip() {
    if (!this.tabVisible('f1')) return null;
    const E = this.f1E(), nr = this.row(E.next), lv = this.f1Live(), wk = this.row(E.week);
    if (!nr || (!lv.live && !lv.pre && wk?.state !== 'on')) return null;
    if (lv.live) return `${T('En direct')} · ${this.f1SessionName(this.row(E.session)?.state)}${this.f1Track() ? ` · ${this.f1Track()[1]}` : ''}`;
    const nx = this.f1Sessions(nr.attrs).find(s=>s.next);
    return `${String(nr.attrs.race_name || 'F1').replace(/ Grand Prix$/,' GP')}${nx ? ` · ${nx.st === 'now' ? T('{s} en cours',{s:nx.n}) : `${nx.n} ${this.f1Until(nx.t - Date.now())}`}` : ''}`;
  }
  renderF1() {
    const E = this.f1E(), nr = this.row(E.next), A = nr?.attrs || {}, S = this.f1Sessions(A), lv = this.f1Live(), spoil = this.row(E.nospoil)?.state === 'on';
    const num = x => { const v = parseFloat(x); return Number.isNaN(v) ? null : v; };
    const tile = (g,title,sub,body,cls = '') => `<article class="tile${cls ? ` ${cls}` : ''}"><span class="label">${icon(g)}${escapeHTML(T(title))}${sub ? `<small style="font-weight:400;color:var(--muted);margin-left:4px">${escapeHTML(T(sub))}</small>` : ''}</span><div class="card-body">${body}</div></article>`;
    const muted = x => `<p class="note-line">${escapeHTML(T(x))}</p>`;
    const season = this.row(E.season), wk = this.row(E.week), ds = this.row(E.drivers), L = ds?.attrs.driver_standings || [];
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;
    const pills = [];
    if (A.round) pills.push(chip('flag',`${T('Manche')} ${A.round}${Array.isArray(season?.attrs.races) ? ` ${T('sur')} ${season.attrs.races.length}` : ''}`));
    if (lv.live) pills.push(chip('bolt',`${T('En direct')} · ${this.f1SessionName(this.row(E.session)?.state)}`));
    else if (wk?.state === 'on') pills.push(chip('spark',T('Semaine de course')));
    else if (S[0]) { const d = Math.floor((S[0].t - Date.now()) / 864e5); pills.push(chip('clock',d <= 0 ? T('Les essais libres approchent') : T('Essais libres 1 dans {x}',{x:plN(d,'jour','jours','jours')}))); }
    if (!spoil && L.length > 1) pills.push(chip('trophy',T('Leader {n} +{p} pts',{n:L[0].Driver?.familyName || L[0].Driver?.code || '',p:Math.round((num(L[0].points) || 0) - (num(L[1].points) || 0))})));
    this.setHTML('#f1-pills',pills.join(''));
    if (!nr) { this.setHTML('#f1-body',`<p class="empty">${T('L\'intégration F1 Sensor est introuvable dans Home Assistant.')}</p>`); return; }
    let top;
    if (lv.live) {
      const tk = this.f1Track() || ['ok',T('Pas de données'),T('en attente de l\'état de la piste')], col = {ok:'#3fcf7a',warn:'#ffae42',bad:'#ff5a4a'}[tk[0]];
      const lap = this.row(E.laps), tot = lap?.attrs.total_laps, rem = this.row(E.remain);
      const remTxt = available(rem) ? (/^\d+(\.\d+)?$/.test(rem.state) ? (s=>`${Math.floor(s / 3600) ? `${Math.floor(s / 3600)}:` : ''}${String(Math.floor(s % 3600 / 60)).padStart(Math.floor(s / 3600) ? 2 : 1,'0')}:${String(s % 60).padStart(2,'0')}`)(Math.round(+rem.state)) : rem.state) : null;
      const tw = this.row(E.tw), twA = available(tw) ? tw.attrs : null, air = twA ? num(twA.air_temperature ?? twA.air_temp) : null, trk = twA ? num(twA.track_temperature ?? twA.track_temp) : null;
      const asList = x => Array.isArray(x) ? x : x && typeof x === 'object' ? Object.entries(x).map(([k,v])=>v && typeof v === 'object' ? {_k:k,...v} : null).filter(Boolean) : [];
      const D = new Map(asList(this.row(E.list)?.attrs.drivers).map(d=>[String(d.racing_number ?? d._k ?? '').trim(),d]));
      const rows = asList(this.row(E.positions)?.attrs.drivers).map(p=>{ const rn = String(p.racing_number ?? (String(p._k || '').match(/\d+/) || [''])[0]).trim(), d = D.get(rn) || {}; const pos = parseInt(p.current_position ?? p.position ?? d.position,10); const c = String(d.team_color || p.team_color || '').replace(/^#?/,'#');
        return {pos:Number.isNaN(pos) ? null : pos,tla:p.tla || d.tla || rn,name:d.last_name || d.full_name || '',team:d.team || d.team_name || '',col:/^#[0-9a-f]{6}$/i.test(c) ? c : '',gap:pos === 1 ? T('leader') : String(p.gap_to_leader ?? p.interval ?? '').replace('.',LANG === 'en' ? '.' : ',')}; }).filter(r=>r.pos != null).sort((a,b)=>a.pos - b.pos);
      const rc = this.row(E.rc), msgs = available(rc) ? (Array.isArray(rc.attrs.history) && rc.attrs.history.length ? rc.attrs.history.slice(-4).reverse() : [{message:rc.attrs.message || rc.state,utc:rc.attrs.utc}]) : [];
      const led = this.row(E.led), tvRoom = this.getModel().roomsCfg.find(r=>listOf(r.media).length);
      top = `<div class="f1-grid">
        ${tile('flag','En piste',A.race_name || '',`<div class="flag-ring" style="--fc:${col}"><svg viewBox="0 0 300 300"><circle class="r0" cx="150" cy="150" r="140"/><circle class="r1" cx="150" cy="150" r="118"/><circle class="r0" cx="150" cy="150" r="98"/></svg><div><small>${T('État de la piste')}</small><b>${escapeHTML(tk[1])}</b><small>${escapeHTML(tk[2])}</small></div></div>
          <div class="device-rows">${available(lap) ? `<div><span>${T('Tour')}</span><b>${escapeHTML(lap.state)}${tot ? ` / ${escapeHTML(tot)}` : ''}</b></div>` : ''}${remTxt ? `<div><span>${T('Restant')}</span><b>${escapeHTML(remTxt)}</b></div>` : ''}${air != null ? `<div><span>${T('Sur le circuit')}</span><b>${format(air,'°C')}${trk != null ? ` · ${T('piste')} ${format(trk,'°')}` : ''}</b></div>` : ''}</div>`,'active')}
        ${tile('trophy','Positions','',rows.length ? `<div class="std">${rows.slice(0,10).map(r=>`<div class="std-row"><span class="p">${r.pos}</span><span class="cd" style="--tc:${r.col || 'var(--hot)'}">${escapeHTML(r.tla)}</span><span class="n">${escapeHTML(r.name)}${r.team ? `<small>${escapeHTML(r.team)}</small>` : ''}</span><span class="pt">${escapeHTML(r.gap)}</span></div>`).join('')}</div>` : muted('Les positions apparaissent au début de la séance.'))}
        ${tile('bell','Direction de course','',msgs.filter(m=>m?.message).length ? `<div class="rc">${msgs.filter(m=>m?.message).map(m=>`<div><time>${m.utc ? this.time(Date.parse(m.utc)) : ''}</time><span>${escapeHTML(m.message)}</span></div>`).join('')}</div>` : muted('Aucun message.'))}
        ${led || tvRoom ? tile('home','La maison pendant la course','lecture seule',`${led ? `<div class="f1-row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45"><path d="${glyphs.light}"/></svg><div><b>${escapeHTML(led.attrs.friendly_name || T('Automatisation F1'))}</b><small>${T(led.state === 'on' ? 'automatisation active' : 'automatisation inactive')}</small></div></div>` : ''}${tvRoom ? `<button class="f1-row" data-room="${escapeHTML(tvRoom.id)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45"><path d="${glyphs.film}"/></svg><div><b>${escapeHTML(tvRoom.name)}</b><small>${T('ouvrir la pièce TV')}</small></div></button>` : ''}`) : ''}</div>`;
    } else {
      const rs = Date.parse(A.race_start), left = rs - Date.now(), nx = S.find(s=>s.next);
      const badge = lv.pre ? `${T('La séance va commencer')}${nx ? ` · ${nx.n}` : ''}` : wk?.state === 'on' && nx ? `${T('Semaine de course')} · ${T(nx.st === 'now' ? 'maintenant' : 'suivant')} ${nx.n}` : '';
      const cd = left > 0 ? `<div class="f1-cd" aria-label="${T('Jusqu\'à la course')}"><div><b>${Math.floor(left / 864e5)}</b><small>${T('jours')}</small></div><div><b>${Math.floor(left % 864e5 / 36e5)}</b><small>${T('h')}</small></div><div><b>${Math.floor(left % 36e5 / 6e4)}</b><small>min</small></div></div>` : '';
      const sub = [Number.isNaN(rs) ? '' : T('Course {d} à {h}',{d:this.f1Day(rs,true),h:this.time(rs)}),num(A.scheduled_laps) ? T('{n} tours',{n:A.scheduled_laps}) : '',A.sprint_start ? T('week-end sprint') : ''].filter(Boolean).join(' · ');
      top = `<div class="f1-hero"><div class="f1-copy">${badge ? `<span class="f1-badge"><i></i>${escapeHTML(badge)}</span>` : ''}<span class="f1-eye">${A.country_flag_url ? `<img src="${escapeHTML(A.country_flag_url)}" alt="" onerror="this.remove()">` : ''}${T('Manche')} ${escapeHTML(A.round || '—')} · ${escapeHTML(A.circuit_name || '')}</span>
        <span class="f1-name">${escapeHTML(A.race_name || T('Prochaine course'))}</span><span class="f1-sub">${escapeHTML(sub)}</span>${cd}</div>${f1Scene()}</div>`;
    }
    const plan = tile('clock','Programme du week-end','votre heure',S.length ? S.map(s=>{ const rel = s.st === 'now' ? T('maintenant') : s.st === 'done' ? T('terminé') : s.next ? this.f1Until(s.t - Date.now()) : '';
      return `<div class="f1-row ${s.st}${s.next ? ' next' : ''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[s.g]}"/></svg><div><b>${escapeHTML(s.n)}</b><small>${escapeHTML(this.f1Day(s.t))}</small></div><div class="t">${escapeHTML(this.time(s.t))}${rel ? `<small>${escapeHTML(rel)}</small>` : ''}</div></div>`; }).join('') : muted('Pas de programme de séances.'));
    const last = this.row(E.last), LA = last?.attrs || {}, R = Array.isArray(LA.results) ? LA.results : [];
    const where = `${(LA.circuit_country && country(LA.circuit_country)) || LA.race_name || ''}${LA.round ? ` · ${T('manche')} ${LA.round}` : ''}`;
    const podium = !available(last) ? muted('Aucun résultat.') : spoil ? muted('Résultats masqués : mode sans spoiler actif.')
      : `<div class="podium">${[[R[1],'p2'],[R[0],'p1'],[R[2],'p3']].map(([r,c])=>r ? `<div class="${c}"><b>${escapeHTML(r.driver?.code || '')}</b><small>${escapeHTML(r.constructor?.name || '')}</small><em>${escapeHTML(String(r.time || r.status || '').replace('.',LANG === 'en' ? '.' : ','))}</em><span class="step">${escapeHTML(r.position)}</span></div>` : '<div></div>').join('')}</div>`;
    const standings = kind => {
      const s = this.row(kind === 'd' ? E.drivers : E.teams), title = kind === 'd' ? 'Pilotes' : 'Écuries';
      if (!available(s)) return tile('trophy',title,'',muted('Pas de classement.'));
      const list = (kind === 'd' ? s.attrs.driver_standings : s.attrs.constructor_standings) || [];
      const sub = s.attrs.round ? T('après {x}',{x:plN(+s.attrs.round,'manche','manches','manches')}) : '';
      if (spoil) return tile('trophy',title,sub,muted('Classement masqué : mode sans spoiler actif.'));
      const max = num(list[0]?.points) || 1;
      return tile('trophy',title,sub,`<div class="std">${list.slice(0,5).map(r=>{ const pts = num(r.points) || 0, team = kind === 'd' ? r.Constructors?.[0] : r.Constructor;
        const code = kind === 'd' ? r.Driver?.code : F1_TEAM[team?.constructorId] || (team?.name || '').slice(0,3).toUpperCase();
        return `<div class="std-row"><span class="p">${escapeHTML(r.position)}</span><span class="cd" style="--tc:${F1_TEAM_COL[team?.constructorId] || 'var(--hot)'}">${escapeHTML(code || '')}</span><span class="n">${escapeHTML(kind === 'd' ? r.Driver?.familyName || '' : team?.name || '')}${kind === 'd' && team?.name ? `<small>${escapeHTML(team.name)}</small>` : ''}<span class="bar"><i style="width:${Math.max(2,pts / max * 100).toFixed(1)}%"></i></span></span><span class="pt">${escapeHTML(r.points)}</span></div>`; }).join('')}</div>`);
    };
    const facts = [];
    if (A.defending_winner?.driver_name) facts.push(`<div><small>${T('Vainqueur sortant')}</small><b>${escapeHTML(A.defending_winner.driver_name)}</b> · ${escapeHTML(A.defending_winner.constructor_name || '')}${A.defending_winner.grid ? `, ${T('partants')} P${escapeHTML(A.defending_winner.grid)}` : ''}</div>`);
    if (Array.isArray(A.last_5_winners) && A.last_5_winners.length) facts.push(`<div><small>${T('Derniers vainqueurs')}</small><span class="wins">${A.last_5_winners.map(w=>`<span>${escapeHTML(w.season)} ${escapeHTML(w.driver_code || '')}</span>`).join('')}</span></div>`);
    if (num(A.pole_to_win_conversion_last_5) != null) facts.push(`<div><small>${T('Pole position → victoire')}</small><b>${format(A.pole_to_win_conversion_last_5)}%</b> ${T('lors des dernières courses ici')}</div>`);
    if (num(A.dnf_rate_last_5) != null) facts.push(`<div><small>${T('Abandons')}</small><b>${format(A.dnf_rate_last_5)}%</b> ${T('des pilotes ces dernières années')}</div>`);
    const held = num(A.races_held_here);
    const about = tile('flag','À propos du circuit',[A.circuit_locality,held ? plN(held,'course','courses','courses') : ''].filter(Boolean).join(' · '),`<div class="track-about">${A.circuit_outline_url ? `<img src="${escapeHTML(A.circuit_outline_url)}" alt="${T('Tracé du circuit')} ${escapeHTML(A.circuit_name || '')}" onerror="this.remove()">` : ''}<div class="facts">${facts.join('') || muted('Pas de données sur le circuit.')}</div></div>`,'wide');
    const fw = this.row(E.weather), FW = fw?.attrs || {}, rt = num(FW.race_temperature);
    const wmo = k => { k = +k; return k === 0 ? 'dégagé' : k <= 2 ? 'peu nuageux' : k === 3 ? 'nuageux' : k === 45 || k === 48 ? 'brouillard' : k >= 51 && k <= 57 ? 'bruine' : k >= 61 && k <= 67 ? 'pluie' : k >= 71 && k <= 77 ? 'neige' : k >= 80 && k <= 82 ? 'averses' : k >= 95 ? 'orage' : ''; };
    const fwGlyph = +FW.race_weather_code >= 51 ? 'rain' : +FW.race_weather_code >= 2 ? 'weather' : 'sun';
    const wx = tile(fwGlyph,'Météo de la course',FW.circuit_locality || '',rt == null ? muted('La prévision apparaît à l\'approche de la course.') : `<span class="big-value">${format(rt,'°C')}</span><small>${escapeHTML([T(wmo(FW.race_weather_code)),FW.race_precipitation_probability != null ? `${T('pluie')} ${format(FW.race_precipitation_probability)}%` : '',num(FW.race_wind_speed) != null ? `${T('vent')} ${format(FW.race_wind_speed)} m/s` : ''].filter(Boolean).join(' · '))}</small>`);
    const rest = `<div class="f1-grid">${lv.live ? plan : ''}${tile('trophy','Dernière course',where,podium)}${standings('d')}${standings('t')}${wx}${about}</div>`;
    this.setHTML('#f1-body',`${top}<div class="block">${lv.live ? '' : `<div class="f1-grid">${plan}${tile('flag','En bref',`${A.circuit_country ? country(A.circuit_country) : ''}`,`<div class="device-rows"><div><span>${T('Qualifications')}</span><b>${A.qualifying_start ? `${escapeHTML(this.f1Day(Date.parse(A.qualifying_start)))} ${escapeHTML(this.time(Date.parse(A.qualifying_start)))}` : '—'}</b></div><div><span>${T('Course')}</span><b>${A.race_start ? `${escapeHTML(this.f1Day(Date.parse(A.race_start)))} ${escapeHTML(this.time(Date.parse(A.race_start)))}` : '—'}</b></div><div><span>${T('Tours')}</span><b>${escapeHTML(A.scheduled_laps || '—')}</b></div><div><span>${T('Mode sans spoiler')}</span><b>${T(spoil ? 'allumé' : 'arrêt')}</b></div></div>`)}</div>`}</div><div class="block">${rest}</div>`);
  }
  binSource() {
    const B = this.config?.bins || {}, S = this._hass?.states || {}, R = this._hass?.entities || {};
    const wcs = id => R[id]?.platform === 'waste_collection_schedule' || /waste_collection_schedule/.test(id);
    const calendar = B.calendar || Object.keys(S).find(id=>id.startsWith('calendar.') && wcs(id)) || '';
    const sensor = B.sensor || (S['sensor.waste_collection_schedule_bin'] ? 'sensor.waste_collection_schedule_bin' : '');
    const manual = Array.isArray(B.schedule) ? B.schedule.filter(x=>x && typeof x === 'object') : [];
    return (calendar && S[calendar]) || (sensor && S[sensor]) || manual.length ? {calendar:S[calendar] ? calendar : '',sensor:S[sensor] ? sensor : '',manual} : null;
  }
  binKind(text) {
    const txt = String(text || '').trim(), src = this.binSource();
    const types = this.config?.bins?.types || BIN_PRESETS.find(([re])=>re.test(src?.calendar || ''))?.[1] || {};
    const k = BIN_KIND.find(([re])=>re.test(txt));
    if (k) return {key:k[1],adj:T(k[1]),name:T('poubelle {c}',{c:cap(T(k[1]))}),col:k[2],type:T(types[k[1]] || '')};
    const w = BIN_BY_NAME.find(([re])=>re.test(txt));
    return {key:txt.toLowerCase(),adj:txt,name:txt,col:w ? w[2] : '#8a8a8a',type:w ? T(w[1]) : ''};
  }
  binManual(item,i) {
    const text = String(item.color || item.colour || item.name || '');
    const kind = this.binKind(text), known = BIN_KIND.some(([re])=>re.test(text));
    const hex = /^#[0-9a-f]{3,8}$/i.test(String(item.color || '')) ? item.color : null;
    const named = item.name ? String(item.name) : null;
    return {key:`manual-${i}`,adj:known ? kind.adj : named || kind.adj,name:named || kind.name,col:hex || kind.col,type:item.type != null ? String(item.type) : kind.type};
  }
  dayKey(d) { return new Date(d).toLocaleDateString('en-CA',{timeZone:this._hass?.config?.time_zone}); }
  dayDiff(k) { const n = s => { const [y,m,d] = s.split('-').map(Number); return Date.UTC(y,m - 1,d) / 864e5; }; return n(k) - n(this.dayKey(Date.now())); }
  async loadBinCalendar() {
    const src = this.binSource();
    if (!src?.calendar || !this._hass?.callApi || this.binBusy || (this.binCal && this.binCalFor === src.calendar && Date.now() - this.binCalAt < 30 * 60e3)) return;
    this.binBusy = true;
    try {
      const a = new Date(); a.setHours(0,0,0,0);
      const b = new Date(a.getTime() + 70 * 864e5);
      this.binCal = await this._hass.callApi('GET',`calendars/${src.calendar}?start=${encodeURIComponent(a.toISOString())}&end=${encodeURIComponent(b.toISOString())}`);
      this.binCalFor = src.calendar;
    } catch { this.binCal = this.binCal || []; }
    this.binCalAt = Date.now();
    this.binBusy = false;
    this.queue();
  }
  binCollections() {
    const src = this.binSource();
    if (!src) return [];
    void this.loadBinCalendar();
    const by = {};
    const add = (k,txt) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return; String(txt).split(',').map(x=>x.trim()).filter(Boolean).forEach(t=>{ const b = this.binKind(t); (by[k] ||= {})[b.key] = b; }); };
    const s = this.row(src.sensor);
    if (s) Object.entries(s.attrs).forEach(([k,v])=>add(k,v));
    if (Array.isArray(this.binCal) && this.binCalFor === src.calendar) this.binCal.forEach(ev=>{ const st = ev.start?.date || ev.start?.dateTime; if (st) add(String(st).slice(0,10),ev.summary || ''); });
    src.manual.forEach((item,i)=>{
      const b = this.binManual(item,i), days = [];
      const ymd = v => { const m = String(v ?? '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? Date.UTC(+m[1],+m[2] - 1,+m[3]) : null; };
      const key = t => new Date(t).toISOString().slice(0,10);
      const step = Math.round(Number(item.every) || Number(item.weeks) * 7 || 0);
      const first = ymd(item.start), today = ymd(this.dayKey(Date.now()));
      if (first != null && step > 0) {
        const skip = Math.max(0,Math.ceil((today - first) / 864e5 / step));
        for (let n = skip; days.length < 12; n++) { const t = first + n * step * 864e5; if (t - today > 70 * 864e5) break; days.push(key(t)); }
      }
      (Array.isArray(item.dates) ? item.dates : []).map(ymd).filter(t=>t != null).forEach(t=>days.push(key(t)));
      days.forEach(k=>{ (by[k] ||= {})[b.key] = b; });
    });
    return Object.keys(by).filter(k=>this.dayDiff(k) >= 0).sort().map(k=>({k,n:this.dayDiff(k),bins:Object.values(by[k])}));
  }
  binRel(n) { return n === 0 ? T('aujourd\'hui') : n === 1 ? T('demain') : T('dans {n} jours',{n}); }
  binDate(k,opts) { const [y,m,d] = k.split('-').map(Number); return new Date(Date.UTC(y,m - 1,d,12)).toLocaleDateString(loc(),{...opts,timeZone:'UTC'}); }
  binWhat(bins) { return bins.length > 1 ? cap(andList(bins.map(b=>b.adj))) : bins[0].name; }
  binDots(bins) { return `<span class="bin-dots">${bins.map(b=>`<span class="bin-dot" style="--bin:${b.col}">${icon('bin')}</span>`).join('')}</span>`; }
  renderBins() {
    const src = this.binSource(), list = this.binCollections(), x = list[0];
    const sourceName = !src?.calendar && !src?.sensor ? T('Votre propre calendrier') : String(this.row(src?.calendar)?.attrs.friendly_name || 'Waste Collection Schedule').replace(/^Waste Collection Schedule\s*/i,'') || 'Waste Collection Schedule';
    this.$('#bins-intro').textContent = x ? `${T('Prochaine collecte {r}',{r:this.binRel(x.n)})} · ${sourceName}` : sourceName;
    if (!x) { this.setHTML('#bins-body',`<p class="empty">${T(src?.calendar && (this.binBusy || !this.binCalAt) ? 'Chargement du calendrier des collectes…' : 'Le calendrier ne contient aucune collecte à venir.')}</p>`); return; }
    const types = bins => cap(andList(bins.map(b=>b.type).filter(Boolean)));
    const [y,m,d] = x.k.split('-').map(Number);
    const eve = new Date(Date.UTC(y,m - 1,d - 1,12)).toLocaleDateString(loc(),{weekday:'long',timeZone:'UTC'});
    const tip = x.n === 0 ? T('La collecte a lieu aujourd\'hui. Les poubelles devraient déjà être sorties.') : x.n === 1 ? T('Sortez-les ce soir.') : LANG === 'en' ? `Put them out on ${eve} evening.` : `Sortez-les ${eve} soir.`;
    const next = `<article class="tile bins-next${x.n <= 1 ? ' active' : ''}"><div class="bin-art">${x.bins.map((b,i)=>binArt(b,i)).join('')}</div><div class="card-body">
      <span class="label">${icon('bin')}${T('Ce qui sort ensuite')} · ${escapeHTML(this.binRel(x.n))}</span>
      <span class="big-value">${escapeHTML(this.binWhat(x.bins))}</span>${types(x.bins) ? `<span class="bin-type">${escapeHTML(types(x.bins))}</span>` : ''}
      <small>${escapeHTML(cap(this.binDate(x.k,{weekday:'long',day:'numeric',month:'long'})))}</small><span class="bin-tip">${icon('clock')}${escapeHTML(tip)}</span></div></article>`;
    const kinds = {};
    list.forEach(d=>d.bins.forEach(b=>{ if (!kinds[b.key]) kinds[b.key] = {b,d}; }));
    const per = `<div class="bin-rows">${Object.values(kinds).map(({b,d})=>`<div class="bin-row${d.n <= 1 ? ' soon' : ''}">${this.binDots([b])}<div><b>${escapeHTML(b.name)}</b><small>${escapeHTML([b.type ? cap(b.type) : '',cap(this.binDate(d.k,{weekday:'long',day:'numeric',month:'long'}))].filter(Boolean).join(' · '))}</small></div><span class="when">${escapeHTML(this.binRel(d.n))}</span></div>`).join('')}</div>`;
    const later = list.slice(1,9);
    const upcoming = later.length ? `<div class="bin-rows">${later.map(d=>`<div class="bin-row"><span class="bin-date"><b>${escapeHTML(this.binDate(d.k,{day:'numeric'}))}</b><small>${escapeHTML(this.binDate(d.k,{month:'short'}).replace('.',''))}</small></span>${this.binDots(d.bins)}<div><b>${escapeHTML(this.binWhat(d.bins))}</b><small>${escapeHTML([types(d.bins),cap(this.binDate(d.k,{weekday:'long'})),this.binRel(d.n)].filter(Boolean).join(' · '))}</small></div></div>`).join('')}</div>` : `<p class="empty">${T('D\'autres dates apparaîtront quand la commune les publiera.')}</p>`;
    this.setHTML('#bins-body',`${next}${this.block('Prochaine date pour chaque poubelle','bin',per)}${this.block('Prochaines collectes','clock',upcoming)}<p class="note-line">${T('Source')}: ${escapeHTML(sourceName)}</p>`);
  }
  weatherRow() {
    const r = this.row(this.config?.weather_entity);
    return r?.domain === 'weather' ? r : this.getModel().rows.find(x=>x.domain === 'weather' && available(x));
  }
  isNight() {
    const sun = this.row('sun.sun');
    if (sun && available(sun)) return sun.state === 'below_horizon';
    const h = this.hour();
    return h < 7 || h >= 19;
  }
  subscribeForecast(w) {
    const conn = this._hass?.connection;
    if (!w || !conn?.subscribeMessage || this.fcFor === w.id) return;
    this.unsubscribeForecast();
    this.fcFor = w.id;
    this.forecast = {};
    const sf = Number(w.attrs.supported_features) || 0;
    this.fcUnsubs = [sf & 2 && 'hourly',sf & 1 && 'daily'].filter(Boolean).map(type=>
      Promise.resolve(conn.subscribeMessage(ev=>{ this.forecast[type] = ev?.forecast || []; this.queue(); },{type:'weather/subscribe_forecast',entity_id:w.id,forecast_type:type})).catch(()=>null));
  }
  unsubscribeForecast() {
    (this.fcUnsubs || []).forEach(p=>p.then(u=>{ if (typeof u === 'function') u(); }).catch(()=>{}));
    this.fcUnsubs = [];
    this.fcFor = null;
  }
  renderWeather() {
    const w = this.weatherRow();
    if (!w) { this.setHTML('#weather-body',`<p class="empty">${T('Aucune entité météo dans Home Assistant.')}</p>`); return; }
    this.subscribeForecast(w);
    const a = w.attrs, unit = a.temperature_unit || this.tempUnit(), night = this.isNight();
    const tz = this._hass?.config?.time_zone;
    const now = Date.now();
    const daily = this.forecast?.daily || [], hourly = (this.forecast?.hourly || []).filter(h=>Date.parse(h.datetime) + 3600e3 > now).slice(0,24);
    const wet = new Set(['rainy','pouring','snowy','snowy-rainy','hail','lightning','lightning-rainy']);
    const hourNow = hourly.find(h=>Date.parse(h.datetime) <= now);
    const fromHour = Boolean(hourNow && wet.has(hourNow.condition) && !wet.has(w.state));
    const base = fromHour ? hourNow.condition : w.state;
    const cond = base === 'sunny' && night ? 'clear-night' : base;
    const label = weatherLabels[cond] ? T(weatherLabels[cond]) : stl(cond);
    const today = daily[0];
    const deg = v => v == null || !Number.isFinite(Number(v)) ? '—' : `${format(v)}°`;
    const dir = Number.isFinite(Number(a.wind_bearing)) ? (LANG === 'en' ? windDirsEn : LANG === 'fr' ? windDirsFr : windDirs)[Math.round(Number(a.wind_bearing) / 45) % 8] : '';
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;
    const date = new Intl.DateTimeFormat(loc(),{weekday:'long',day:'numeric',month:'long',timeZone:tz}).format(new Date());
    this.$('#weather-intro').textContent = `${label}, ${format(a.temperature,unit)}${a.wind_speed != null ? ` · ${T('vent')} ${format(a.wind_speed,a.wind_speed_unit || 'km/h')}${dir ? ` ${T('depuis {d}',{d:dir})}` : ''}` : ''}`;
    const hero = `<div class="weather-hero" data-night="${night}"><div class="wx-copy"><span class="date">${escapeHTML(date)}</span><span class="wx-temp">${deg(a.temperature)}</span><span class="wx-cond">${escapeHTML(label)}</span>${fromHour ? `<small class="note-line">${escapeHTML(`${T('d\'après la prévision de cette heure')}${Number(hourNow.precipitation) > 0 ? ` · ${format(hourNow.precipitation,'mm')}` : ''}`)}</small>` : ''}
      <div class="chips">${today ? chip('thermo',`${deg(today.temperature)} / ${deg(today.templow)}`) : ''}${a.humidity != null ? chip('water',`${format(a.humidity)}%`) : ''}${a.wind_speed != null ? chip('wind',`${format(a.wind_speed,a.wind_speed_unit || 'km/h')}`) : ''}</div></div>
      ${weatherScene(cond,night,Number(a.temperature))}</div>`;
    const row = (k,v) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`;
    const tile = (g,title,value,rows,extra = '') => `<article class="tile"><span class="label">${icon(g)}${escapeHTML(T(title))}</span>${extra}<div class="card-body"><span class="big-value">${escapeHTML(value)}</span>${rows ? `<div class="device-rows">${rows}</div>` : ''}</div></article>`;
    const sun = this.row('sun.sun'), at = v => v && !Number.isNaN(Date.parse(v)) ? this.time(Date.parse(v)) : '—';
    const compass = Number.isFinite(Number(a.wind_bearing)) ? `<svg class="compass" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="22" fill="none" stroke="currentColor" stroke-width="1"/><path d="M26 6v4M26 42v4M6 26h4M42 26h4" stroke="currentColor" stroke-width="1"/><path class="needle" style="transform:rotate(${(Number(a.wind_bearing) + 180).toFixed(0)}deg)" d="M26 10l5 16h-10z"/></svg>` : '';
    const stats = `<div class="wx-stats">
      ${tile('wind','Vent',a.wind_speed != null ? format(a.wind_speed,a.wind_speed_unit || 'km/h') : '—',dir ? row(T('Direction'),`${T('depuis {d}',{d:dir})} (${format(a.wind_bearing)}°)`) : '',compass)}
      ${tile('water','Humidité',a.humidity != null ? `${format(a.humidity)}%` : '—',a.dew_point != null ? row(T('Point de rosée'),deg(a.dew_point)) : '')}
      ${tile('sensor','Pression',a.pressure != null ? format(a.pressure,a.pressure_unit || 'hPa') : '—',[a.cloud_coverage != null && row(T('Couverture nuageuse'),`${format(a.cloud_coverage)}%`),a.uv_index != null && row(T('Indice UV'),format(a.uv_index)),a.visibility != null && row(T('Visibilité'),format(a.visibility,a.visibility_unit || 'km'))].filter(Boolean).join(''))}
      ${tile(night ? 'moon' : 'sun','Soleil',sun ? (night ? `${T('lever')} ${at(sun.attrs.next_rising)}` : `${T('coucher')} ${at(sun.attrs.next_setting)}`) : '—',sun ? row(T('Lever du soleil'),at(sun.attrs.next_rising)) + row(T('Coucher du soleil'),at(sun.attrs.next_setting)) : '')}</div>`;
    let hours = '';
    if (hourly.length) {
      const temps = hourly.map(h=>Number(h.temperature)), min = Math.min(...temps), span = (Math.max(...temps) - min) || 1, step = 84;
      const pts = temps.map((t,i)=>[i * step + 37,52 - (t - min) / span * 40]);
      const d = pts.map(([x,y],i)=>`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
      const fmt = new Intl.DateTimeFormat(loc(),{hour:'2-digit',minute:'2-digit',timeZone:tz});
      hours = `<div class="hours"><div class="hours-track" style="width:${hourly.length * step - 10}px"><svg class="temp-curve" width="${hourly.length * step - 10}" viewBox="0 0 ${hourly.length * step - 10} 64"><path class="line" d="${d}"/>${pts.map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6"/>`).join('')}</svg>
        <div class="hour-row">${hourly.map((h,i)=>`<div class="hour${i === 0 ? ' now' : ''}"><time>${i === 0 ? T('Maintenant') : fmt.format(new Date(h.datetime))}</time>${icon(weatherGlyph[h.condition] || 'weather')}<b>${deg(h.temperature)}</b><small>${Number(h.precipitation) > 0 ? format(h.precipitation,'mm') : Number(h.precipitation_probability) > 0 ? `${format(h.precipitation_probability)}%` : ''}</small></div>`).join('')}</div></div></div>`;
    }
    let days = '';
    if (daily.length) {
      const list = daily.slice(0,7), lo = Math.min(...list.map(d=>Number(d.templow ?? d.temperature))), hi = Math.max(...list.map(d=>Number(d.temperature))), span = (hi - lo) || 1;
      const name = (d,i) => i === 0 ? T('Aujourd\'hui') : i === 1 ? T('Demain') : new Intl.DateTimeFormat(loc(),{weekday:'long',timeZone:tz}).format(new Date(d.datetime)).replace(/^./,ch=>ch.toUpperCase());
      days = `<div class="days">${list.map((d,i)=>{ const l = Number(d.templow ?? d.temperature), h = Number(d.temperature);
        return `<div class="day"><b>${escapeHTML(name(d,i))}</b>${icon(weatherGlyph[d.condition] || 'weather')}<span class="muted label-col">${escapeHTML(weatherLabels[d.condition] ? T(weatherLabels[d.condition]) : d.condition || '')}</span><span class="rain">${Number(d.precipitation) > 0 ? format(d.precipitation,'mm') : ''}</span><span class="lo">${deg(d.templow)}</span><span class="range"><i style="left:${((l - lo) / span * 100).toFixed(1)}%;right:${(100 - (h - lo) / span * 100).toFixed(1)}%"></i></span><b>${deg(d.temperature)}</b></div>`; }).join('')}</div>`;
    }
    const wait = `<p class="empty">${T('En attente de la prévision de Home Assistant…')}</p>`;
    this.setHTML('#weather-body',`${hero}<div class="block">${stats}</div>${this.block('Prochaines heures','clock',hours || wait)}${this.block('Prochains jours','weather',days || wait)}<p class="note-line">${escapeHTML(a.attribution || '')}</p>`);
  }
  heatCfg() { const p = this.config?.heating_page || (this.getModel() && this.auto?.heating_page); return p && p.source ? p : null; }
  heatRooms() { return Array.isArray(this.heatCfg()?.rooms) ? this.heatCfg().rooms : []; }
  heatBoilerId() { const p = this.heatCfg(); return p.boiler && this.row(p.boiler) ? p.boiler : p.source; }
  heatOnState(domain,state,attrs = {}) {
    if (['unknown','unavailable','',undefined,null].includes(state)) return false;
    if (domain === 'climate' || domain === 'water_heater') return attrs.hvac_action === 'heating';
    if (domain === 'sensor' || domain === 'number') { const n = Number(state); return Number.isFinite(n) ? n > 0 : /^(on|heating|burning|true)$/i.test(state); }
    return state === 'on';
  }
  heatOn() { const r = this.row(this.heatBoilerId()); return Boolean(r) && this.heatOnState(r.domain,r.state,r.attrs); }
  heatRoomState(r) {
    const p = this.heatCfg(), row = this.row(r.climate), a = row?.attrs || {}, main = r.climate === p.source;
    const valve = a.valve_open_percent != null ? Number(a.valve_open_percent) : null;
    const noAction = a.hvac_action == null && valve == null;
    const wants = Boolean(row) && row.state !== 'off' && (noAction ? Number(a.current_temperature) < Number(a.temperature) - 0.2 : main ? a.hvac_action === 'heating' : a.hvac_action === 'heating' || valve > 0);
    const boiler = this.heatOn(), pump = this.heatPumpOn(), flow = pump && (main || wants), v = valve != null ? `${valve}% ` : '';
    const note = !available(row) ? T('hors ligne') : row.state === 'off' ? T('arrêt') : main ? T(boiler ? 'chauffe – chaudière en marche' : 'température atteinte')
      : wants && boiler ? T('vanne {v}ouverte – chauffe',{v}) : wants && pump ? `vanne ${v}ouverte – eau en circulation (brûleur en pause)` : wants ? T('vanne {v}ouverte – attend la chaudière',{v}) : T('vanne fermée');
    return {row,main,wants,flow,note,hot:boiler};
  }
  heatModesCfg() { const p = this.heatCfg(); return {comfort:{main:22,rooms:21,...p.comfort},eco:{main:18,rooms:18,...p.eco},boost:Number(p.boost) || 1}; }
  heatPresets(id) { return this.row(id)?.attrs.preset_modes || []; }
  heatModes() {
    const pr = this.heatPresets(this.heatCfg().source);
    return [['auto','Auto','clock'],['comfort','Confort','sun'],['eco','Eco','moon'],['boost','Boost','fire']].filter(([k])=>k !== 'auto' || (pr.includes('none') && pr.includes('eco')));
  }
  heatCurrent() {
    const p = this.heatCfg(), M = this.heatModesCfg(), n = this.row(p.source);
    if (!n) return null;
    const near = (a,b) => Math.abs(Number(a) - Number(b)) < .05;
    const others = this.heatRooms().filter(r=>r.climate !== p.source).map(r=>this.row(r.climate)).filter(Boolean);
    const all = t => others.length && others.every(row=>near(row.attrs.temperature,t));
    const pr = this.heatPresets(p.source);
    const ecoMain = pr.includes('eco') ? n.attrs.preset_mode === 'eco' : near(n.attrs.temperature,M.eco.main);
    if (ecoMain && all(M.eco.rooms)) return 'eco';
    if (near(n.attrs.temperature,M.comfort.main) && all(M.comfort.rooms) && n.attrs.preset_mode !== 'eco') return 'comfort';
    if (pr.includes('none') && n.attrs.preset_mode !== 'eco') return 'auto';
    return null;
  }
  heatPlan(k) {
    const p = this.heatCfg(), M = this.heatModesCfg(), src = p.source, srcN = p.source_name || T('thermostat principal');
    const others = this.heatRooms().filter(r=>r.climate !== src), pr = this.heatPresets(src);
    const none = pr.includes('none') ? [['set_preset_mode',{entity_id:src,preset_mode:'none'}]] : [];
    const set = (id,t) => ['set_temperature',{entity_id:id,temperature:t}];
    if (k === 'auto') return [T('Auto : {s} reprend son planning. Pièces inchangées.',{s:srcN}),none];
    if (k === 'comfort') return [T('Confort : {s} {a}°, autres pièces {b}°.',{s:srcN,a:M.comfort.main,b:M.comfort.rooms}),[...none,set(src,M.comfort.main),...others.map(r=>set(r.climate,M.comfort.rooms))]];
    if (k === 'eco') return [T('Eco : {s} en économie, autres pièces {b}°.',{s:srcN,b:M.eco.rooms}),[pr.includes('eco') ? ['set_preset_mode',{entity_id:src,preset_mode:'eco'}] : set(src,M.eco.main),...others.map(r=>set(r.climate,M.eco.rooms))]];
    return [T('Boost : toutes les pièces +{b}° au-dessus de leur consigne, sans retour automatique.',{b:M.boost}),[...none,...this.heatRooms().map(r=>{ const t = this.row(r.climate)?.attrs.temperature; return t != null ? set(r.climate,Math.round((Number(t) + M.boost) * 2) / 2) : null; }).filter(Boolean)]];
  }
  async heatMode(k) {
    if (this.heatCfg().modes === false) return;
    if (this.heatArm !== k) {
      this.heatArm = k;
      clearTimeout(this.heatArmTimer);
      this.heatArmTimer = setTimeout(()=>{ this.heatArm = null; this.queue(); },6000);
      return this.queue();
    }
    this.heatArm = null;
    clearTimeout(this.heatArmTimer);
    const [text,calls] = this.heatPlan(k);
    let ok = true;
    for (const [service,data] of calls) ok = await this.call(`heat:${k}`,'climate',service,data,'Le thermostat a refusé le changement.') && ok;
    if (ok) this.toast(T('{m} appliqué',{m:text.split(':')[0]}));
  }
  async heatHistory() {
    if (!this._hass?.callWS || Date.now() - (this.heatHistAt || 0) < 300000) return;
    this.heatHistAt = Date.now();
    const id = this.heatBoilerId(), domain = id.split('.')[0];
    const start = new Date(); start.setHours(0,0,0,0);
    try {
      const res = await this._hass.callWS({type:'history/history_during_period',start_time:start.toISOString(),entity_ids:[id],minimal_response:false,no_attributes:false,significant_changes_only:false});
      const list = res?.[id] || [];
      let ms = 0;
      list.forEach((p,i)=>{
        const t0 = Math.max(start.getTime(),(p.lu ?? p.lc) * 1000), t1 = i + 1 < list.length ? (list[i + 1].lu ?? list[i + 1].lc) * 1000 : Date.now();
        if (this.heatOnState(domain,p.s,p.a || {})) ms += Math.max(0,t1 - t0);
      });
      this.heatRunMs = list.length ? ms : null;
      this.queue();
    } catch { this.heatRunMs = null; }
  }
  openCfg() { return this.config?.openings_page || null; }
  openGroups() {
    return (this.openCfg()?.groups || []).map((g, i) => ({...g, index: i, items: listOf(g.covers)}));
  }
  coverText(row, item = {}) {
    if (!available(row)) return T('Indisponible');
    const fem = coverKind(row, item) === 'roof', pos = coverPos(row);
    if (row.state === 'opening') return 'Ouverture…';
    if (row.state === 'closing') return 'Fermeture…';
    if (!coverIsOpen(row)) return fem ? 'Fermée' : 'Fermé';
    if (pos != null && pos < 100) return `${fem ? 'Ouverte' : 'Ouvert'} à ${pos} %`;
    return fem ? 'Ouverte' : 'Ouvert';
  }
  coverTile(item) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null, item);
    const id = escapeHTML(row.id), name = escapeHTML(item.name || this.labelFor(row));
    const kind = coverKind(row, item), pos = coverPos(row), moving = row.state === 'opening' || row.state === 'closing';
    const ok = available(row), busy = this.pending.has(row.id);
    const btn = (cmd, glyph, label, need) => need ? `<button class="round" data-act="cover" data-cmd="${cmd}" data-id="${id}" aria-label="${label} · ${name}" ${!ok || busy ? 'disabled' : ''}>${glyph}</button>` : '';
    const rain = kind === 'roof' && coverIsOpen(row) && this.row(this.openCfg()?.rain)?.state === 'on';
    return `<article class="tile cover-tile${coverIsOpen(row) ? ' active' : ''}${moving ? ' moving' : ''}" data-warn="${rain || !ok}">
      <span class="label">${icon(kind === 'garage' ? 'home' : 'door')}${name}</span>${coverArt(kind, pos, moving)}
      <div class="card-body"><span class="big-value cover-state">${escapeHTML(this.coverText(row, item))}</span>${rain ? '<small class="warn">Pluie annoncée : à fermer</small>' : item.note ? `<small>${escapeHTML(item.note)}</small>` : ''}
        ${coverFeat(row, 4) && ok ? `<input class="pos" type="range" min="0" max="100" step="5" value="${pos ?? 0}" data-id="${id}" aria-label="Position · ${name}">` : ''}
        <div class="device-actions cover-btns">${btn('open_cover', '▲', 'Ouvrir', coverFeat(row, 1))}${btn('stop_cover', '■', 'Arrêter', coverFeat(row, 8))}${btn('close_cover', '▼', 'Fermer', coverFeat(row, 2))}</div></div></article>`;
  }
  coverCards(items) { const html = items.map(item => this.coverTile(item)).join(''); return html ? `<div class="cards covers">${html}</div>` : ''; }
  coverGroupIds(group) {
    const groups = this.openGroups();
    const list = group === 'all' ? groups.filter(g => g.in_all !== false).flatMap(g => g.items) : (groups[Number(group)]?.items || []);
    return list.map(item => item.entity).filter(id => available(this.row(id)));
  }
  async coverGroup(group, cmd) {
    const key = `${group}:${cmd}`;
    if (this.coverArm !== key) {
      this.coverArm = key;
      clearTimeout(this.coverArmTimer);
      this.coverArmTimer = setTimeout(() => { this.coverArm = null; this.queue(); }, 6000);
      return this.queue();
    }
    this.coverArm = null;
    clearTimeout(this.coverArmTimer);
    const ids = this.coverGroupIds(group);
    if (!ids.length) return;
    const ok = await this.call(`covers:${key}`, 'cover', cmd === 'open' ? 'open_cover' : 'close_cover', {entity_id: ids}, 'Home Assistant a refusé la commande.');
    if (ok) this.toast(`${cmd === 'open' ? 'Ouverture' : 'Fermeture'} de ${ids.length} ${ids.length > 1 ? 'éléments' : 'élément'}`);
  }
  coverGroupButtons(group, label = '') {
    const b = (cmd, glyph, text) => {
      const key = `${group}:${cmd}`, armed = this.coverArm === key;
      return `<button class="mini${armed ? ' arm' : ''}" data-act="cover-group" data-cgroup="${group}" data-cmd="${cmd}" aria-pressed="${armed}" ${this.pending.has(`covers:${key}`) ? 'disabled' : ''}>${icon(glyph)}${armed ? 'Confirmer' : text}${label ? ` ${escapeHTML(label)}` : ''}</button>`;
    };
    return `<span class="cover-group-btns">${b('open', 'sunrise', 'Ouvrir')}${b('close', 'moon', 'Fermer')}</span>`;
  }
  renderOpenings() {
    const cfg = this.openCfg() || {}, groups = this.openGroups();
    const all = groups.flatMap(g => g.items.map(item => ({item, row: this.row(item.entity), group: g})));
    const roof = all.filter(x => x.row && coverKind(x.row, x.item) === 'roof');
    const shutters = all.filter(x => x.row && coverKind(x.row, x.item) === 'shutter');
    const openRoof = roof.filter(x => coverIsOpen(x.row)), openShut = shutters.filter(x => coverIsOpen(x.row));
    const moving = all.filter(x => x.row && (x.row.state === 'opening' || x.row.state === 'closing'));
    const offline = all.filter(x => !available(x.row));
    const rainRow = this.row(cfg.rain), rain = rainRow?.state === 'on';
    const sensors = listOf(cfg.windows).map(item => ({item, row: this.row(item.entity)}));
    const openSensors = sensors.filter(x => x.row?.state === 'on');
    const names = list => list.map(x => x.item.name || this.labelFor(x.row)).join(', ');
    const bad = rain && (openRoof.length > 0 || openSensors.length > 0);
    const title = bad ? `Pluie annoncée : fermez ${names([...openRoof, ...openSensors])}`
      : openRoof.length || openSensors.length ? `Ouvertes : ${names([...openRoof, ...openSensors])}`
      : !openShut.length && shutters.length ? 'Tous les volets sont fermés'
      : openShut.length === shutters.length ? 'Tous les volets sont ouverts' : `${openShut.length} volets sur ${shutters.length} ouverts`;
    const sun = this.row('sun.sun');
    const sunTxt = sun ? (sun.state === 'above_horizon' && sun.attrs.next_setting ? `coucher du soleil à ${this.time(new Date(sun.attrs.next_setting))}` : sun.attrs.next_rising ? `lever du soleil à ${this.time(new Date(sun.attrs.next_rising))}` : '') : '';
    const sub = [
      shutters.length && `volets ${openShut.length}/${shutters.length} ouverts`,
      roof.length && `fenêtres de toit ${openRoof.length}/${roof.length} ouvertes`,
      rainRow && (rain ? 'pluie annoncée dans les 2 h' : 'pas de pluie annoncée'),
      offline.length && `${offline.length} sans réponse`,
      sunTxt,
    ].filter(Boolean).join(' · ');
    this.$('#openings-intro').textContent = moving.length ? `En mouvement : ${names(moving)}` : `${all.length} ouvertures pilotées${sensors.length ? ` · ${sensors.length} capteurs` : ''}`;
    let body = `<div class="status-banner" data-bad="${bad}">${icon(bad ? 'rain' : 'door')}<div><b>${escapeHTML(title)}</b><span>${escapeHTML(sub.charAt(0).toUpperCase() + sub.slice(1))}</span></div></div>`;
    const armed = this.coverArm ? `Touchez « Confirmer » dans les 6 s pour ${this.coverArm.endsWith(':open') ? 'ouvrir' : 'fermer'} ${this.coverArm.startsWith('all:') ? 'tous les volets (fenêtres de toit exclues)' : `« ${groups[Number(this.coverArm.split(':')[0])]?.name || ''} »`}.` : 'Les commandes groupées demandent une confirmation (second appui).';
    body += this.block('Toute la maison', 'home', `<div class="modes">${this.coverGroupButtons('all', 'tous les volets')}</div><p class="note-line">${escapeHTML(armed)}</p>`);
    for (const g of groups) {
      if (!g.items.length) continue;
      body += this.block(g.name, g.glyph || 'door', this.coverCards(g.items), g.commands === false ? '' : this.coverGroupButtons(String(g.index)));
    }
    if (sensors.length) body += this.block('Capteurs d\'ouverture', 'sensor', this.grid(sensors, ({item, row}) => this.entityTile(row, {...item, type: 'window'})));
    this.setHTML('#openings-body', body);
  }
  eNum(id) { const row = this.row(id); return available(row) && Number.isFinite(Number(row.state)) ? Number(row.state) : null; }
  eTile(cls, glyph, label, art, value, lines, active, extra = '') {
    const rows = lines.filter(Boolean);
    return `<article class="tile e-tile ${cls}${active ? ' active' : ''}"><span class="label">${icon(glyph)}${escapeHTML(label)}</span>${art}
      <div class="card-body"><span class="big-value">${escapeHTML(value)}</span>${extra}${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</div></article>`;
  }
  gasTile(e, glyph, label, value, lines) {
    const on = this.row(e.gas_active)?.state === 'on', g = e.gas, pct = this.eNum(e.gas_tank);
    if (!g) return this.eTile('e-gas', glyph, T(label), tankArt(pct, on), value, lines.filter(Boolean).map(([k, v]) => [T(k), v]), on);
    const info = this.row(g.tank_info)?.attrs || {};
    const cap = Number(info.volume_citerne) || Number(g.capacity_l) || null, lpm = Number(g.l_per_m3) || 1.6, eur = Number(g.eur_per_l) || null;
    const heat = this.eNum(e.gas_today_kwh), dhw = this.eNum(g.dhw_today), today = heat != null || dhw != null ? (heat || 0) + (dhw || 0) : null;
    const week = this.eNum(g.heating_7d) != null || this.eNum(g.dhw_7d) != null ? (this.eNum(g.heating_7d) || 0) + (this.eNum(g.dhw_7d) || 0) : null;
    const lday = week != null ? week * lpm / 7 : null, liters = pct != null && cap ? pct / 100 * cap : null;
    const m3 = v => `${number.format(Math.round(v * 10) / 10)} m³`, L = v => `${number.format(Math.round(v))} L`, money = v => `${number.format(Math.round(v * 100) / 100)} €`;
    const until = p => {
      if (pct == null || !cap || !lday || pct <= p) return null;
      const days = (pct - p) / 100 * cap / lday, when = new Date(Date.now() + days * 864e5);
      return `≈ ${Math.round(days)} j · vers le ${new Intl.DateTimeFormat(loc(), {day: 'numeric', month: 'short'}).format(when)}`;
    };
    const re = Number(g.reorder_pct ?? 12), auto = Number(g.auto_delivery_pct ?? 20);
    const dates = [info.date_lecture && `relevé ${info.date_lecture}`, info.date_derniere_livraison && `livré ${info.date_derniere_livraison}`].filter(Boolean).join(' · ');
    const rows = [
      heat != null && dhw != null && ['Chauffage · eau chaude', `${m3(heat)} · ${m3(dhw)}`],
      today != null && ['En propane aujourd\'hui', `≈ ${number.format(Math.round(today * lpm * 10) / 10)} L${eur ? ` · ≈ ${money(today * lpm * eur)}` : ''}`],
      pct != null && ['Citerne', `${pct} %${liters != null ? ` · ≈ ${L(liters)}${cap ? ` sur ${L(cap)}` : ''}` : ''}`],
      lday != null && ['Moyenne sur 7 jours', `≈ ${number.format(Math.round(lday * 10) / 10)} L/jour${eur ? ` · ${money(lday * eur)}/jour` : ''}`],
      until(auto) && [`Jusqu'à ${auto} % (livraison auto)`, until(auto)],
      until(re) && [`Jusqu'à ${re} % (remise > 2 000 L)`, until(re)],
      dates && ['Citerne Antargaz', dates],
    ];
    const gauge = pct == null ? '' : `<div class="tank-bar" role="img" aria-label="Citerne ${pct} %"><span class="tank-fill${pct <= re ? ' low' : pct <= auto ? ' mid' : ''}" style="width:${Math.max(0, Math.min(100, pct))}%"></span><i style="left:${re}%"></i><i style="left:${auto}%"></i></div>
      <div class="net-legend"><span>repères : ${re} % remise · ${auto} % livraison auto</span><span>${pct} %</span></div>`;
    return this.eTile('e-gas', glyph, T(label), tankArt(pct, on), today != null ? m3(today) : value, rows, on, gauge);
  }
  jarvisEnergyTiles(e) {
    const solar = this.eNum(e.solar_today), solarW = this.eNum(e.solar_power), imp = this.eNum(e.el_today), exp = this.eNum(e.export_today);
    const gridW = this.eNum(e.grid_power), net = this.eNum(e.net_period), since = this.row(e.net_period_date);
    const house = imp != null && solar != null && exp != null ? imp + solar - exp : null;
    const self = solar != null && exp != null ? Math.max(0, solar - exp) : null;
    const tiles = [];
    if (e.solar_today) {
      const on = solarW != null && solarW > 50;
      tiles.push(this.eTile('e-solar', 'sun', 'Production aujourd\'hui', solarArt(on), kwh(solar), [
        solarW != null && ['En ce moment', on ? format(solarW, 'W') : 'à l\'arrêt'],
        self != null && ['Autoconsommée', `${kwh(self)}${solar ? ` · ${Math.round(self / solar * 100)} %` : ''}`],
        exp != null && ['Injectée', kwh(exp)],
      ], on));
    }
    if (e.el_today) {
      const drawing = gridW != null && gridW > 30;
      tiles.push(this.eTile('e-grid', 'power', 'Consommation réseau', pylonArt(drawing), kwh(imp), [
        gridW != null && ['En ce moment', drawing ? `soutire ${format(gridW, 'W')}` : gridW < -30 ? `injecte ${format(-gridW, 'W')}` : '≈ 0 W'],
        house != null && ['Consommation de la maison', kwh(house)],
        house != null && imp != null && house > 0 && ['Part venant du réseau', `${Math.round(Math.min(imp, house) / house * 100)} %`],
      ], drawing));
    }
    if (e.el_today && e.export_today) {
      const n = imp != null && exp != null ? imp - exp : null, tot = (imp || 0) + (exp || 0);
      const pi = tot ? Math.round((imp || 0) / tot * 100) : 50;
      const bar = `<div class="net-bar" role="img" aria-label="Soutiré ${kwh(imp)}, injecté ${kwh(exp)}"><span class="net-imp" style="width:${pi}%"></span><span class="net-exp" style="width:${100 - pi}%"></span></div>
        <div class="net-legend"><span>réseau ${kwh(imp)}</span><span>injecté ${kwh(exp)}</span></div>`;
      const sinceTxt = since && available(since) ? `Depuis le relevé du ${new Intl.DateTimeFormat(loc(), {day: 'numeric', month: 'short', year: 'numeric'}).format(new Date(since.state))}` : 'Depuis le relevé';
      tiles.push(this.eTile('e-net', 'spark', 'Bilan net du jour', balanceArt(imp || 0, exp || 0), signedKwh(n), [
        net != null && [sinceTxt, signedKwh(net)],
      ], n != null && n < 0,
      `<small class="note">${n == null ? '' : n < -0.05 ? 'Vous rendez plus au réseau que vous ne lui prenez.' : n > 0.05 ? 'Vous prenez plus au réseau que vous ne lui rendez.' : 'Équilibre entre soutirage et injection.'}</small>${bar}`));
    }
    return tiles;
  }
  evoMode(a = {}) {
    const m = a.status?.system_mode_status?.mode;
    if (!m) return '';
    const label = {Auto: 'Auto · plannings', AutoWithEco: 'Eco', Away: 'Absent', DayOff: 'Jour de congé', HeatingOff: 'Chauffage arrêté', Custom: 'Personnalisé', AutoWithReset: 'Auto (réinitialisé)'}[m] || m;
    return a.status.system_mode_status.is_permanent === false ? `${label} (temporaire)` : label;
  }
  heatPumpOn() { const r = this.row(this.heatCfg()?.pump); return r ? r.state === 'on' : this.heatOn(); }
  dhwTile() {
    const d = this.heatCfg()?.dhw;
    if (!d) return '';
    const n = id => { const r = this.row(id); return available(r) && Number.isFinite(Number(r.state)) ? Number(r.state) : null; };
    const t = n(d.temperature), target = n(d.target), supply = n(d.supply), unit = this.tempUnit();
    const burner = this.heatOn(), charging = burner && supply != null && supply >= (d.charge_threshold ?? 60);
    const full = t == null ? null : Math.max(0, Math.min(1, (t - 30) / (((target ?? 50) + 5) - 30)));
    const status = t == null ? '—' : charging ? 'En charge' : target != null && t >= target - 2 ? 'Chaud' : t >= 40 ? 'Tiède' : 'Froid';
    const h = full == null ? 0 : 118 * full;
    const art = `<svg class="dhw-art" viewBox="0 0 200 190" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <defs><clipPath id="dhw-clip"><path d="M64 34q0-16 36-16t36 16v118q0 16-36 16t-36-16z"/></clipPath>
        <linearGradient id="dhw-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="dhw-hot"/><stop offset="1" class="dhw-cold"/></linearGradient></defs>
      ${h > 0 ? `<rect class="dhw-water" x="60" y="${(168 - h).toFixed(1)}" width="80" height="${h.toFixed(1)}" fill="url(#dhw-grad)" clip-path="url(#dhw-clip)" stroke="none"/>` : ''}
      <path d="M64 34q0-16 36-16t36 16v118q0 16-36 16t-36-16z"/><path d="M64 34q0 10 36 10t36-10" opacity=".45"/>
      <path class="dhw-coil" d="M76 150q24-7 48 0M76 140q24-7 48 0M76 130q24-7 48 0M76 120q24-7 48 0"/>
      <path class="dhw-in" d="M64 150H28v-30"/><path class="dhw-loop" d="M76 120H40v-40h-12"/>
      <path class="dhw-out" d="M136 30h36v-14"/><path d="M136 150h22" opacity=".6"/><circle cx="162" cy="150" r="4" opacity=".6"/>
      <path d="M82 168v14M118 168v14M66 182h68" opacity=".7"/>
      <path d="M150 60v70" opacity=".35"/><circle cx="150" cy="138" r="5" opacity=".5"/><path class="dhw-mercury" d="M150 132V${(130 - 66 * (full ?? 0)).toFixed(1)}" stroke-width="3"/>
    </svg>`;
    const row = (k, v) => v ? `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>` : '';
    const mode = this.row(d.mode), gas = this.row(d.gas_today);
    return `<article class="tile dhw${charging ? ' charging active' : ''}"><span class="label">${icon('water')}${escapeHTML(d.name || 'Ballon d\'eau chaude')}</span><div class="card-body">
      ${art}<span class="big-value">${t == null ? '—' : escapeHTML(format(t, unit))}</span><span class="dhw-status">${escapeHTML(status)}</span>
      <div class="device-rows">${row('Consigne', target != null ? format(target, unit) : '')}${row('Réserve chaude', full != null ? `${Math.round(full * 100)} %` : '')}${row('Mode', mode && available(mode) ? this.stateText(mode) : '')}${row('Gaz eau chaude aujourd\'hui', gas && available(gas) ? this.stateText(gas) : '')}${row('Volume', d.volume || '')}</div></div></article>`;
  }
  carTile(d) {
    const r = id => this.row(id), num = id => { const x = r(id); return available(x) && Number.isFinite(Number(x.state)) ? Number(x.state) : null; };
    const txt = id => { const x = r(id); return x && available(x) ? this.stateText(x) : null; };
    const batt = num(d.battery), limit = num(d.charge_limit), power = num(d.charge_power), amps = num(d.charge_current);
    const cs = r(d.charge_state), state = cs && available(cs) ? String(cs.state).toLowerCase() : '';
    const plugRow = r(d.plugged);
    const charging = /charging|en charge|starting/.test(state) || (power != null && power > 0.1);
    const plugged = plugRow ? plugRow.state === 'on' : charging || /complete|stopped|no_power|nopower|starting|charging/.test(state);
    const status = charging ? `En charge${power != null ? ` · ${format(power, r(d.charge_power)?.attrs.unit_of_measurement || 'kW')}` : ''}${amps != null ? ` · ${format(amps, 'A')}` : ''}`
      : /complete/.test(state) ? 'Charge terminée' : plugged ? 'Branchée, en attente' : state === 'disconnected' || !plugged ? 'Débranchée' : txt(d.charge_state);
    const lock = r(d.lock);
    const rows = [
      ['Autonomie', num(d.range) != null ? `${number.format(Math.round(num(d.range)))} km` : txt(d.range)],
      ['Limite de charge', limit != null ? `${Math.round(limit)} %` : null],
      charging && ['Fin de charge dans', txt(d.time_to_full)],
      ['Dernière recharge', txt(d.energy_added)],
      ['Intérieur', txt(d.inside_temp)],
      ['Verrouillage', lock && available(lock) ? (lock.state === 'locked' ? 'Verrouillée' : lock.state === 'unlocked' ? 'Déverrouillée' : this.stateText(lock)) : null],
      ['Kilométrage', num(d.odometer) != null ? `${number.format(Math.round(num(d.odometer)))} km` : txt(d.odometer)],
      ...listOf(d.rows).map(item => [item.name || this.labelFor(r(item.entity)), txt(item.entity)]),
    ].filter(x => x && x[1]);
    const gauge = batt == null ? '' : `<div class="tank-bar car-bar" role="img" aria-label="Batterie ${batt} %"><span class="tank-fill${charging ? ' charging' : ''}${batt <= 20 ? ' low' : ''}" style="width:${batt}%"></span>${limit != null ? `<i style="left:${limit}%"></i>` : ''}</div>
      <div class="net-legend"><span>batterie ${batt} %</span><span>${limit != null ? `limite ${Math.round(limit)} %` : ''}</span></div>`;
    const list = part => `<div class="device-rows">${part.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>`;
    if (d.split) {
      const cut = Math.ceil((rows.length + 1) / 2);
      return `<article class="tile car-tile car-split${charging ? ' active charging' : ''}"><span class="label">${icon('bolt')}${escapeHTML(d.name || 'Voiture')}</span>
        <div class="car-cols"><div><span class="big-value">${batt != null ? `${batt} %` : '—'}</span><span class="car-status">${escapeHTML(status || '—')}</span>${gauge}${list(rows.slice(0, cut))}</div>
        <div>${carArt(charging, plugged, batt, d.color)}${list(rows.slice(cut))}</div></div></article>`;
    }
    return `<article class="tile car-tile${charging ? ' active charging' : ''}"><span class="label">${icon('bolt')}${escapeHTML(d.name || 'Voiture')}</span>${carArt(charging, plugged, batt, d.color)}
      <div class="card-body"><span class="big-value">${batt != null ? `${batt} %` : '—'}</span><span class="car-status">${escapeHTML(status || '—')}</span>${gauge}
      <div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div></div></article>`;
  }
  voitureCfg() { return this.config?.car_page || null; }
  cvNum(v, digits = 0) { return v == null || !Number.isFinite(Number(v)) ? '—' : number.format(Math.round(Number(v) * 10 ** digits) / 10 ** digits); }
  cvSum(rows, key) { return rows.reduce((t, r) => t + (Number(r[key]) || 0), 0); }
  cvWhKm(rows) {
    const good = rows.filter(r => r.km >= 5 && r.drive > 0), km = this.cvSum(good, 'km');
    return km ? this.cvSum(good, 'drive') / km * 1000 : null;
  }
  cvDay(d) { return new Intl.DateTimeFormat(loc(), {weekday: 'short', day: 'numeric', month: 'short'}).format(new Date(`${d}T12:00:00`)); }
  cvPeriod(title, rows) {
    const used = this.cvSum(rows, 'drive') + this.cvSum(rows, 'pre') + this.cvSum(rows, 'park'), wh = this.cvWhKm(rows);
    const lines = [
      ['Consommé', `${this.cvNum(used, 1)} kWh`],
      ['dont préchauffage', `${this.cvNum(this.cvSum(rows, 'pre'), 1)} kWh`],
      ['Conduite', wh == null ? '—' : `${this.cvNum(wh)} Wh/km`],
      ['Rechargé', `${this.cvNum(this.cvSum(rows, 'chg'), 1)} kWh`],
      ['Temps de recharge', this.cvDuration(this.cvSum(rows, 'chg_min'))],
    ];
    return `<article class="tile cv-kpi"><span class="label">${icon('bolt')}${escapeHTML(title)}</span><div class="card-body"><span class="big-value">${this.cvNum(this.cvSum(rows, 'km'))} km</span>
      <div class="device-rows">${lines.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div></div></article>`;
  }
  cvDuration(min) { const m = Math.round(min || 0); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; }
  cvBars(title, rows, series, unit, digits = 1, note = '', lab = null) {
    const W = 600, H = 170, L = 34, B = 20, T0 = 8;
    const totals = rows.map(r => series.reduce((t, [k]) => t + (Number(r[k]) || 0), 0));
    const max = Math.max(...totals, 0) || 1, mag = 10 ** Math.floor(Math.log10(max)), top = Math.ceil(max / mag * 2) / 2 * mag;
    const step = (W - L) / Math.max(rows.length, 1), y = v => T0 + (H - T0 - B) * (1 - v / top);
    const bars = rows.map((r, i) => {
      let base = 0;
      const parts = series.map(([k, cls]) => {
        const v = Number(r[k]) || 0, x = L + i * step + 1, rect = v > 0 ? `<rect class="${cls}" x="${x.toFixed(1)}" y="${y(base + v).toFixed(1)}" width="${Math.max(step - 2, 1).toFixed(1)}" height="${(y(base) - y(base + v)).toFixed(1)}" rx="1.5"/>` : '';
        base += v;
        return rect;
      }).join('');
      const tip = `${lab ? lab(r, true) : this.cvDay(r.d)} : ${series.map(([k, , label]) => `${label} ${this.cvNum(r[k], digits)} ${unit}`).join(' · ')}`;
      return `<g><title>${escapeHTML(tip)}</title><rect x="${(L + i * step).toFixed(1)}" y="${T0}" width="${step.toFixed(1)}" height="${H - T0 - B}" fill="transparent"/>${parts}</g>`;
    }).join('');
    const grid = [0, .5, 1].map(f => `<line class="cv-grid" x1="${L}" x2="${W}" y1="${y(top * f)}" y2="${y(top * f)}"/><text x="${L - 4}" y="${y(top * f) + 3}" text-anchor="end">${this.cvNum(top * f, top < 5 ? 1 : 0)}</text>`).join('');
    const every = Math.ceil(rows.length / 8);
    const axis = rows.map((r, i) => i % every ? '' : `<text x="${(L + i * step + step / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle">${lab ? escapeHTML(lab(r)) : `${Number(r.d.slice(8))}/${Number(r.d.slice(5, 7))}`}</text>`).join('');
    const legend = series.length > 1 ? `<div class="cv-legend">${series.map(([, cls, label]) => `<span><i class="${cls}"></i>${escapeHTML(label)}</span>`).join('')}</div>` : '';
    return `<article class="tile cv-chart"><span class="label">${escapeHTML(title)}</span><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHTML(title)}">${grid}${bars}${axis}</svg>${legend}${note ? `<small>${escapeHTML(note)}</small>` : ''}</article>`;
  }
  cvScatter(rows) {
    const pts = rows.filter(r => r.km >= 20 && r.drive > 0 && r.t != null).map(r => ({x: r.t, y: r.drive / r.km * 1000, d: r.d, km: r.km}));
    if (pts.length < 3) return '';
    const W = 600, H = 200, L = 34, B = 22, T0 = 8;
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const x0 = Math.floor(Math.min(...xs) - 1), x1 = Math.ceil(Math.max(...xs) + 1), y0 = Math.floor(Math.min(...ys) / 20) * 20, y1 = Math.ceil(Math.max(...ys) / 20) * 20 || y0 + 20;
    const X = v => L + (W - L - 8) * (v - x0) / (x1 - x0), Y = v => T0 + (H - T0 - B) * (1 - (v - y0) / (y1 - y0 || 1));
    const n = pts.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
    const sxx = pts.reduce((t, p) => t + (p.x - mx) ** 2, 0), slope = sxx ? pts.reduce((t, p) => t + (p.x - mx) * (p.y - my), 0) / sxx : 0;
    const grid = [0, .5, 1].map(f => { const v = y0 + (y1 - y0) * f; return `<line class="cv-grid" x1="${L}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 4}" y="${Y(v) + 3}" text-anchor="end">${this.cvNum(v)}</text>`; }).join('');
    const axis = Array.from({length: 6}, (_, i) => x0 + (x1 - x0) * i / 5).map(v => `<text x="${X(v)}" y="${H - 6}" text-anchor="middle">${this.cvNum(v)}°</text>`).join('');
    const dots = pts.map(p => `<circle class="cv-dot" cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="4"><title>${escapeHTML(`${this.cvDay(p.d)} : ${this.cvNum(p.x, 1)} °C · ${this.cvNum(p.y)} Wh/km · ${this.cvNum(p.km)} km`)}</title></circle>`).join('');
    const line = `<line class="cv-trend" x1="${X(x0)}" y1="${Y(my + slope * (x0 - mx))}" x2="${X(x1)}" y2="${Y(my + slope * (x1 - mx))}"/>`;
    const text = Math.abs(slope) < .5 ? 'Pas encore d\'effet net de la température.' : `Tendance : ${slope < 0 ? '+' : '−'}${this.cvNum(Math.abs(slope), 1)} Wh/km par degré en moins.`;
    return `<article class="tile cv-chart"><span class="label">Consommation de conduite selon la température</span><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Wh/km selon la température">${grid}${axis}${line}${dots}</svg><small>${text} Un point par jour d'au moins 20 km (${n} jours).</small></article>`;
  }
  cvYears(years, months, history) {
    const known = new Set(years.map(y => String(y.y)));
    const manual = (history || []).filter(h => h && !known.has(String(h.year))).map(h => ({y: String(h.year), km: h.km, chg: h.kwh, note: h.note || 'saisi à la main'}));
    const all = [...manual, ...years].sort((a, b) => String(b.y).localeCompare(String(a.y))).slice(0, 5);
    const since = d => `depuis le ${new Intl.DateTimeFormat(loc(), {day: 'numeric', month: 'short'}).format(new Date(`${d}T12:00:00`))}`;
    const table = this.cvTable('Par année', ['Année', 'km', 'km par jour', 'Consommé kWh', 'Wh/km', 'Recharge kWh', 'Période'],
      all.map(y => [y.y, this.cvNum(y.km), y.n ? this.cvNum(y.km / y.n) : '—', this.cvNum(y.used), this.cvNum(y.whkm), this.cvNum(y.chg), y.note || (String(y.from).endsWith('-01-01') ? `${y.n} jours` : since(y.from))]));
    const rows = months.slice(-36).map(m => ({d: `${m.m}-15`, km: m.km, chg: m.chg}));
    const month = (r, long) => new Intl.DateTimeFormat(loc(), long ? {month: 'long', year: 'numeric'} : {month: 'short', year: '2-digit'}).format(new Date(`${r.d}T12:00:00`));
    return table + `<div class="cv-grid2">${this.cvBars('Kilomètres par mois', rows, [['km', 'cv-a', 'distance']], 'km', 0, '', month)}${this.cvBars('Recharge par mois (kWh)', rows, [['chg', 'cv-d', 'recharge']], 'kWh', 0, '', month)}</div>`;
  }
  cvTable(title, head, rows) {
    return `<article class="tile cv-chart cv-wide"><span class="label">${escapeHTML(title)}</span><div class="cv-scroll"><table><thead><tr>${head.map(h => `<th>${escapeHTML(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${escapeHTML(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></article>`;
  }
  cvActions(list) {
    const html = (list || []).map((a, i) => {
      const row = a.entity ? this.row(a.entity) : null;
      if (a.entity && !row) return '';
      const active = Boolean(a.stop) && row && !['off', 'locked', 'closed', 'unknown', 'unavailable'].includes(row.state);
      const armed = this.carArm === i, busy = this.pending.has(`car:${i}`);
      const label = armed ? 'Confirmer' : active ? a.stop_name || a.name : a.name;
      return `<button class="mini cv-act${armed ? ' arm' : ''}${active ? ' on' : ''}" data-act="car-act" data-i="${i}" aria-pressed="${Boolean(active)}" ${busy || (row && row.state === 'unavailable') ? 'disabled' : ''}>${icon(a.icon || 'bolt')}${escapeHTML(label)}</button>`;
    }).join('');
    return html ? `<div class="cv-actions">${html}</div>` : '';
  }
  async carAction(i) {
    const a = (this.voitureCfg()?.actions || [])[i];
    if (!a) return;
    const row = a.entity ? this.row(a.entity) : null;
    const active = Boolean(a.stop) && row && !['off', 'locked', 'closed', 'unknown', 'unavailable'].includes(row.state);
    const ask = active ? a.confirm_stop : a.confirm;
    if (ask && this.carArm !== i) {
      this.carArm = i;
      clearTimeout(this.carArmTimer);
      this.carArmTimer = setTimeout(() => { this.carArm = null; this.queue(); }, 6000);
      return this.queue();
    }
    this.carArm = null;
    clearTimeout(this.carArmTimer);
    const [domain, service] = String(active ? a.stop : a.start).split('.');
    const ok = await this.call(`car:${i}`, domain, service, a.entity ? {entity_id: a.entity} : {}, 'Home Assistant a refusé la commande.');
    if (ok) this.toast(`Commande envoyée : ${active ? a.stop_name || a.name : a.name}`);
  }
  cvTabs(cfg, current) {
    if (!cfg.gla) return '';
    const tab = (key, label) => `<button class="mini cv-act${current === key ? ' on' : ''}" data-act="car-tab" data-tab="${key}" aria-pressed="${current === key}">${escapeHTML(label)}</button>`;
    return `<div class="cv-actions cv-tabs">${tab('tesla', 'Tesla Model Y')}${tab('gla', cfg.gla.tab || 'Mercedes GLA')}</div>`;
  }
  cvRows(rows) { return `<div class="device-rows">${rows.filter(r => r && r[1] != null && r[1] !== '—').map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>`; }
  cvFuel(title, rows) {
    const km = this.cvSum(rows, 'km'), litres = this.cvSum(rows, 'l');
    return `<article class="tile cv-kpi"><span class="label">${icon('fire')}${escapeHTML(title)}</span><div class="card-body"><span class="big-value">${this.cvNum(km)} km</span>${this.cvRows([
      ['Carburant consommé', `≈ ${this.cvNum(Math.max(0, litres), 1)} L`],
      ['Moyenne', km >= 300 && litres > 0 ? `${this.cvNum(litres / km * 100, 1)} L/100 km` : 'trop peu de km'],
      ['Pleins', `${this.cvSum(rows, 'fills')} · ${this.cvNum(this.cvSum(rows, 'fill'))} L`],
    ])}</div></article>`;
  }
  glaHero(g) {
    const stats = this.row(g.stats)?.attrs || {};
    const val = (id, digits = 0, unit = '') => { const x = this.row(id); return x && available(x) && Number.isFinite(Number(x.state)) ? `${this.cvNum(x.state, digits)}${unit ? ` ${unit}` : ''}` : null; };
    const fuel = this.row(g.fuel), pct = fuel && available(fuel) ? Number(fuel.state) : null, tank = Number(g.tank_l) || 50;
    const bar = v => val(v) == null ? null : `${this.cvNum(Number(this.row(v).state) / 100, 2)} bar`;
    const tyres = g.tyres || [];
    const closed = this.row(g.windows), brake = this.row(g.park_brake);
    const left = [
      ['Carburant', pct == null ? null : `≈ ${this.cvNum(pct * tank / 100)} L sur ${tank} L`],
      ['Autonomie estimée', pct != null && stats.months?.length && stats.months[stats.months.length - 1].l100 ? `≈ ${this.cvNum(pct * tank / stats.months[stats.months.length - 1].l100)} km` : null],
      ['Kilométrage', val(g.odometer, 0, 'km')],
      ['Ordinateur de bord (depuis remise à zéro)', val(g.conso_reset, 1, 'L/100')],
      ['Dernier trajet', val(g.distance_start, 1, 'km')],
      ['Consommation du dernier trajet', val(g.conso_start, 1, 'L/100')],
    ];
    const right = [
      ['Pneus avant (G · D)', tyres.length === 4 && bar(tyres[0]) ? `${bar(tyres[0])} · ${bar(tyres[1])}` : null],
      ['Pneus arrière (G · D)', tyres.length === 4 && bar(tyres[2]) ? `${bar(tyres[2])} · ${bar(tyres[3])}` : null],
      ['Éco-score accélération', val(g.eco_acceleration, 0, '%')],
      ['Éco-score constance', val(g.eco_constant, 0, '%')],
      ['Éco-score roue libre', val(g.eco_free_wheel, 0, '%')],
      ['Vitres', closed && available(closed) ? (closed.state === 'on' ? 'Fermées' : 'Ouvertes') : null],
      ['Frein de parking', brake && available(brake) ? (brake.state === 'on' ? 'Serré' : 'Desserré') : null],
    ];
    const gauge = pct == null ? '' : `<div class="tank-bar car-bar" role="img" aria-label="Réservoir ${pct} %"><span class="tank-fill${pct <= 15 ? ' low' : ''}" style="width:${pct}%"></span></div><div class="net-legend"><span>réservoir</span><span>${pct} %</span></div>`;
    return `<article class="tile car-tile car-split"><span class="label">${icon('fire')}${escapeHTML(g.name || 'Mercedes GLA')}</span>
      <div class="car-cols"><div><span class="big-value">${pct == null ? '—' : `${pct} %`}</span>${gauge}${this.cvRows(left)}</div><div>${glaArt(g.color)}${this.cvRows(right)}</div></div></article>`;
  }
  renderGla(cfg, body, intro) {
    const g = cfg.gla, stats = this.row(g.stats)?.attrs || {}, days = stats.days || [], months = stats.months || [];
    const hero = `<div class="cards cv-hero">${this.glaHero(g)}</div>`;
    const actions = `<div class="cv-actions"><button class="mini cv-act" data-act="car-gla-refresh">${icon('bolt')}Actualiser les stats</button></div>`;
    if (!days.length) { intro.textContent = 'Statistiques pas encore calculées.'; body.innerHTML = this.cvTabs(cfg, 'gla') + hero + actions; return; }
    intro.textContent = `Diesel · mis à jour à ${String(stats.maj || '').slice(11, 16) || '—'}`;
    const chart = days.slice(-30);
    const month = (r, long) => new Intl.DateTimeFormat(loc(), long ? {month: 'long', year: 'numeric'} : {month: 'short', year: '2-digit'}).format(new Date(`${r.d}T12:00:00`));
    const mrows = months.map(m => ({d: `${m.m}-15`, km: m.km, l: m.l, l100: m.l100 || 0}));
    const tips = (stats.tips || []).length ? `<article class="tile cv-chart cv-wide"><span class="label">${icon('bolt')}Conseils</span><ul>${stats.tips.map(t => `<li>${escapeHTML(t)}</li>`).join('')}</ul></article>` : '';
    const monthName = m => month({d: `${m}-15`}, true);
    body.innerHTML = this.cvTabs(cfg, 'gla') + hero + actions
      + `<div class="cards cv-periods">${this.cvFuel(`Aujourd'hui`, days.slice(-1))}${this.cvFuel('7 derniers jours', days.slice(-7))}${this.cvFuel('30 derniers jours', days.slice(-30))}</div>`
      + `<div class="cv-grid2">${this.cvBars('Kilomètres par jour', chart, [['km', 'cv-a', 'distance']], 'km', 0)}${this.cvBars('Kilomètres par mois', mrows, [['km', 'cv-a', 'distance']], 'km', 0, '', month)}`
      + `${this.cvBars('Carburant par mois (L)', mrows, [['l', 'cv-b', 'diesel']], 'L', 0, 'Estimé d\'après le niveau du réservoir.', month)}${this.cvBars('Consommation par mois (L/100 km)', mrows, [['l100', 'cv-d', 'moyenne']], 'L/100', 1, '', month)}</div>`
      + tips
      + this.cvTable('Par année', ['Année', 'km', 'Carburant L', 'L/100 km', 'Pleins', 'Depuis'], (stats.years || []).slice().reverse().map(y => [y.y, this.cvNum(y.km), this.cvNum(y.l), this.cvNum(y.l100, 1), this.cvNum(y.fills), this.cvDay(y.from)]))
      + this.cvTable('Par mois', ['Mois', 'km', 'Carburant L', 'L/100 km', 'Pleins', 'Litres ajoutés'], months.slice().reverse().map(m => [monthName(m.m), this.cvNum(m.km), this.cvNum(m.l), this.cvNum(m.l100, 1), this.cvNum(m.fills), this.cvNum(m.fill)]))
      + ((stats.fills || []).length ? this.cvTable('Derniers pleins détectés', ['Jour', 'Litres ≈'], stats.fills.slice().reverse().map(f => [this.cvDay(f.d), this.cvNum(f.l)])) : '');
  }
  renderCar() {
    const cfg = this.voitureCfg() || {}, body = this.root.querySelector('#car-body'), intro = this.root.querySelector('#car-intro');
    if (!body) return;
    if (cfg.gla && this.carTab === 'gla') return this.renderGla(cfg, body, intro);
    const stats = this.row(cfg.stats)?.attrs || {}, days = stats.days || [], months = stats.months || [];
    const hero = this.cvTabs(cfg, 'tesla') + (cfg.car ? `<div class="cards cv-hero">${this.carTile({...cfg.car, split: true})}</div>` : '') + this.cvActions(cfg.actions) + (cfg.more_view && this.moreCfg() ? `<div class="cv-actions"><button class="mini cv-act" data-act="car-more" data-view="${escapeHTML(cfg.more_view)}">${icon('bolt')}Tous les réglages Tesla</button></div>` : '');
    if (!days.length) {
      intro.textContent = 'Statistiques pas encore calculées.';
      body.innerHTML = hero;
      return;
    }
    const last = days[days.length - 1], maj = String(stats.maj || '').slice(11, 16);
    intro.textContent = `${days.length} jours affichés · mis à jour à ${maj || '—'}`;
    const chartDays = days.slice(-30);
    const tips = (stats.tips || []).length ? `<article class="tile cv-chart cv-wide"><span class="label">${icon('bolt')}Conseils</span><ul>${stats.tips.map(t => `<li>${escapeHTML(t)}</li>`).join('')}</ul></article>` : '';
    body.innerHTML = hero
      + `<div class="cards cv-periods">${this.cvPeriod(`Aujourd'hui`, [last])}${this.cvPeriod('7 derniers jours', days.slice(-7))}${this.cvPeriod('30 derniers jours', days.slice(-30))}</div>`
      + `<div class="cv-grid2">`
      + this.cvBars('Kilomètres par jour', chartDays, [['km', 'cv-a', 'distance']], 'km', 0)
      + this.cvBars('Consommation par jour (kWh)', chartDays, [['drive', 'cv-a', 'conduite'], ['pre', 'cv-b', 'préchauffage'], ['park', 'cv-c', 'à l\'arrêt']], 'kWh')
      + this.cvBars('Préchauffage du matin (kWh)', chartDays, [['pre', 'cv-b', 'préchauffage']], 'kWh', 2, 'Du démarrage de la climatisation (4 h – 11 h) au départ. Mesuré depuis le 22/11/2026.')
      + this.cvBars('Recharge par jour (kWh)', chartDays.map(r => ({...r, net: Math.max(0, r.chg - r.solar)})), [['solar', 'cv-d', 'solaire'], ['net', 'cv-a', 'réseau']], 'kWh')
      + this.cvBars('Temps de recharge par jour (h)', chartDays.map(r => ({...r, h: (r.chg_min || 0) / 60})), [['h', 'cv-d', 'durée']], 'h')
      + this.cvScatter(days)
      + `</div>`
      + tips
      + this.cvTable('Détail des 14 derniers jours', ['Jour', 'km', 'Conduite kWh', 'Préchauffage kWh', 'Arrêt kWh', 'Recharge kWh', 'Durée', '°C'],
        days.slice(-14).reverse().map(r => [this.cvDay(r.d), this.cvNum(r.km), this.cvNum(r.drive, 1), this.cvNum(r.pre, 1), this.cvNum(r.park, 1), this.cvNum(r.chg, 1), r.chg_min ? this.cvDuration(r.chg_min) : '—', this.cvNum(r.t, 1)]))
      + this.cvYears(stats.years || [], months, cfg.history)
      + this.cvTable('Par mois', ['Mois', 'Jours', 'km', 'Wh/km', 'Préchauffage kWh', 'Arrêt kWh', 'Recharge kWh', 'dont solaire', '°C'],
        months.slice().reverse().map(m => [new Intl.DateTimeFormat(loc(), {month: 'long', year: 'numeric'}).format(new Date(`${m.m}-15T12:00:00`)), this.cvNum(m.n), this.cvNum(m.km), this.cvNum(m.whkm), this.cvNum(m.pre, 1), this.cvNum(m.park, 1), this.cvNum(m.chg), this.cvNum(m.solar), this.cvNum(m.t, 1)]));
  }
  netCfg() { return this.config?.network_page || null; }
  netName(d) {
    const names = this.netCfg()?.names || {};
    if (names[d.m] || names[d.n]) return names[d.m] || names[d.n];
    const hit = Object.keys(names).find(k => k.endsWith('*') && String(d.n).startsWith(k.slice(0, -1)));
    return hit ? names[hit] : d.n;
  }
  netGlyph(name) {
    const n = fold(name);
    const rules = [
      [/iphone|ipad|pixel|galaxy|android|watch|telephone|^s2\d/, 'phone'],
      [/tv|bravia|shield|ampli|amazon|fire/, 'tv'],
      [/google|nest|echo|speaker/, 'speaker'],
      [/miele|bosch|lave|frigo|four|humidif/, 'appliance'],
      [/laptop|desktop|^pc| pc|dell|portable/, 'computer'],
      [/diskstation|nas|home assistant|fibaro|ups|serveur/, 'server'],
      [/imprimante|printer/, 'printer'],
      [/camera|sonnette/, 'bell'],
      [/chaudiere|thermostat|clim|radiateur/, 'fire'],
      [/onduleur|compteur|sma/, 'bolt'],
      [/alarme/, 'shield'],
      [/repeteur|extender|box/, 'wifi'],
    ];
    return (rules.find(([re]) => re.test(n)) || [null, 'chip'])[1];
  }
  netLink(d) {
    const l = String(d.l || '').toLowerCase();
    if (l.startsWith('wired')) return {key: 'wired', label: 'Câble'};
    if (l.startsWith('2.4')) return {key: 'g2', label: l.includes('iot') ? '2,4 GHz IoT' : '2,4 GHz'};
    if (l.startsWith('5')) return {key: 'g5', label: '5 GHz'};
    if (l.startsWith('6')) return {key: 'g6', label: '6 GHz'};
    return {key: 'other', label: d.l || '—'};
  }
  netSignal(d) {
    if (this.netLink(d).key === 'wired' || d.s == null) return '';
    const bars = d.s >= 70 ? 4 : d.s >= 50 ? 3 : d.s >= 35 ? 2 : 1;
    return `<span class="net-sig${bars <= 1 ? ' weak' : ''}" role="img" aria-label="Signal ${d.s} %" title="Signal ${d.s} %">${[1, 2, 3, 4].map(i => `<i${i <= bars ? ' class="on"' : ''}></i>`).join('')}</span>`;
  }
  netDevice(d) {
    const link = this.netLink(d), name = this.netName(d);
    const sub = [d.p, d.ip, link.key !== 'wired' && d.r ? `${d.r} Mb/s` : null].filter(Boolean).join(' · ');
    return `<li class="net-dev${d.x ? ' blocked' : ''}">${icon(this.netGlyph(name))}<span class="net-name"><b>${escapeHTML(name)}</b><small>${escapeHTML(sub)}</small>${d.m ? `<small class="net-mac">${escapeHTML(String(d.m).toUpperCase())}</small>` : ''}</span>
      <span class="net-side"><em class="net-band ${link.key}">${escapeHTML(d.x ? 'Bloqué' : link.label)}</em>${this.netSignal(d)}</span></li>`;
  }
  netBackhaul(row, key) {
    const s = (row?.attrs?.satellites || []).find(x => x.k === key), t = String(s?.bh || '').toLowerCase();
    if (!t) return {kind: 'unknown', label: 'Liaison inconnue'};
    if (t.startsWith('wired') || t.startsWith('ethernet')) return {kind: 'wired', label: 'Câble'};
    return {kind: 'wifi', label: /^[256]/.test(t) ? `Wi-Fi ${s.bh}` : 'Wi-Fi'};
  }
  netButton(key, label, glyph, extra = '') {
    const armed = this.netArm === key, busy = this.pending.has(`net:${key}`);
    return `<button class="mini cv-act${armed ? ' arm' : ''}" data-act="net-act" data-key="${escapeHTML(key)}" ${busy ? 'disabled' : ''} ${extra}>${icon(glyph)}${escapeHTML(armed ? 'Confirmer' : label)}</button>`;
  }
  async netRestart(key) {
    const cfg = this.netCfg() || {};
    const target = key === 'all' ? cfg.restart_all : (cfg.nodes || []).find(n => n.key === key)?.restart;
    if (!target) return;
    if (this.netArm !== key) {
      this.netArm = key;
      clearTimeout(this.netArmTimer);
      this.netArmTimer = setTimeout(() => { this.netArm = null; this.queue(); }, 6000);
      return this.queue();
    }
    this.netArm = null;
    clearTimeout(this.netArmTimer);
    const [domain, service] = String(cfg.restart_service || 'script.restart_wifi').split('.');
    this.call(`net:${key}`, domain, service, {satellite: target}, 'Home Assistant a refusé la commande.');
    this.toast('Redémarrage lancé : la coupure dure 1 à 3 minutes.');
    this.queue();
  }
  renderNetwork() {
    const cfg = this.netCfg() || {}, body = this.root.querySelector('#network-body'), intro = this.root.querySelector('#network-intro');
    if (!body) return;
    const row = this.row(cfg.stats), all = row?.attrs?.devices || [];
    if (!all.length) { intro.textContent = 'Liste des appareils pas encore disponible.'; body.innerHTML = ''; return; }
    const nodes = cfg.nodes || [], on = all.filter(d => d.a), off = all.filter(d => !d.a);
    const filter = this.netFilter || 'all', node = this.netNode || null;
    const match = d => filter === 'all' || this.netLink(d).key === filter;
    const count = k => on.filter(d => this.netLink(d).key === k).length;
    const online = n => { const x = n.entity ? this.row(n.entity) : row; return Boolean(x) && available(x) && x.state !== 'off'; };
    intro.textContent = `${on.length} appareils connectés · ${count('wired')} par câble · ${on.length - count('wired')} en Wi-Fi`;
    const nodeCard = n => {
      const mine = on.filter(d => d.b === n.key), up = online(n), wired = mine.filter(d => this.netLink(d).key === 'wired').length;
      const weak = mine.filter(d => d.s != null && d.s < 35 && this.netLink(d).key !== 'wired').length;
      return `<div class="net-node${n.router ? ' router' : ''}${node === n.key ? ' sel' : ''}">
        <button class="net-pick" data-act="net-node" data-key="${escapeHTML(n.key)}" aria-pressed="${node === n.key}" title="Afficher seulement ${escapeHTML(n.name)}">${orbiArt(up, n.router)}</button>
        <b class="net-title">${escapeHTML(n.name)}</b>
        <span class="net-state${up ? '' : ' down'}">${up ? 'En ligne' : 'Hors ligne'}${n.room ? ` · ${escapeHTML(n.room)}` : ''}</span>
        ${n.router || !up ? '' : `<span class="net-bh ${this.netBackhaul(row, n.key).kind}">${escapeHTML(this.netBackhaul(row, n.key).label)}</span>`}
        <span class="big-value">${mine.length}</span>
        <small>${wired ? `${wired} câble · ` : ''}${mine.length - wired} Wi-Fi${weak ? ` · ${weak} signal faible` : ''}</small>
        ${n.restart ? this.netButton(n.key, 'Redémarrer', 'power') : ''}
      </div>`;
    };
    const router = nodes.find(n => n.router), sats = nodes.filter(n => !n.router);
    const order = router ? [sats[0], router, ...sats.slice(1)].filter(Boolean) : nodes;
    const link = (a, b) => {
      const sat = a.router ? b : a, up = online(a) && online(b), bh = this.netBackhaul(row, sat.key);
      const text = up ? bh.label : 'Coupée';
      return `<span class="net-link ${up ? `on ${bh.kind}` : 'off'}" role="img" aria-label="Liaison ${escapeHTML(sat.name)} : ${escapeHTML(text)}"><small aria-hidden="true">${escapeHTML(text)}</small></span>`;
    };
    const topo = `<article class="tile cv-chart net-topo"><span class="label">${icon('wifi')}Réseau Orbi</span>
      <div class="net-map">${order.map((n, i) => `${i ? link(order[i - 1], n) : ''}${nodeCard(n)}`).join('')}</div></article>`;
    const phone = cfg.phone ? this.row(cfg.phone) : null, fw = cfg.firmware ? this.row(cfg.firmware) : null;
    const info = [
      phone && available(phone) ? `<span class="net-chip">${icon('phone')}${escapeHTML(cfg.phone_name || 'iPhone')} : ${escapeHTML(phone.state)}</span>` : '',
      fw ? `<span class="net-chip">${icon('chip')}Micrologiciel ${escapeHTML(fw.attrs.installed_version || '—')}${fw.state === 'on' ? ' · mise à jour disponible' : ''}</span>` : '',
      ...(cfg.chips || []).map(c => { const x = this.row(c.entity); return x && available(x) ? `<span class="net-chip">${icon(c.icon || 'phone')}${escapeHTML(c.name)} : ${escapeHTML(this.gxText(c.entity))}</span>` : ''; }),
    ].join('');
    const actions = `<div class="cv-actions">${cfg.restart_all ? this.netButton('all', 'Redémarrer tout le réseau', 'power') : ''}${info}</div>`;
    const chip = (key, label, n) => `<button class="mini cv-act${filter === key ? ' on' : ''}" data-act="net-filter" data-key="${key}" aria-pressed="${filter === key}">${escapeHTML(label)} <b>${n}</b></button>`;
    const filters = `<div class="cv-actions">${chip('all', 'Tous', on.length)}${chip('wired', 'Câble', count('wired'))}${chip('g2', '2,4 GHz', count('g2'))}${chip('g5', '5 GHz', count('g5'))}${chip('g6', '6 GHz', count('g6'))}</div>`;
    const shown = nodes.filter(n => !node || n.key === node);
    const lists = shown.map(n => {
      const mine = on.filter(d => d.b === n.key && match(d)).sort((a, b) => this.netName(a).localeCompare(this.netName(b), 'fr'));
      return `<article class="tile cv-chart net-list"><span class="label">${escapeHTML(n.name)} · ${mine.length}</span>
        ${mine.length ? `<ul>${mine.map(d => this.netDevice(d)).join('')}</ul>` : '<small>Aucun appareil pour ce filtre.</small>'}</article>`;
    }).join('');
    const lost = on.filter(d => !nodes.some(n => n.key === d.b) && match(d));
    const others = lost.length && !node ? `<article class="tile cv-chart net-list"><span class="label">Borne non identifiée · ${lost.length}</span><ul>${lost.map(d => this.netDevice(d)).join('')}</ul></article>` : '';
    const gone = off.slice().sort((a, b) => this.netName(a).localeCompare(this.netName(b), 'fr'));
    const old = Number(row.attrs.absents_anciens) || 0;
    const away = gone.length ? `<article class="tile cv-chart net-list net-away"><span class="label">Absents depuis moins de 7 jours · ${gone.length}</span><ul>${gone.map(d => `<li class="net-dev">${icon(this.netGlyph(this.netName(d)))}<span class="net-name"><b>${escapeHTML(this.netName(d))}</b><small>${escapeHTML([d.p, d.v ? `vu ${d.v}` : null].filter(Boolean).join(' · ') || '—')}</small>${d.m ? `<small class="net-mac">${escapeHTML(String(d.m).toUpperCase())}</small>` : ''}</span></li>`).join('')}</ul></article>` : '';
    const macRows = [['ip', 'Adresse IP'], ['base', 'Base / câble'], ['g2', 'Wi-Fi 2,4 GHz'], ['g5', 'Wi-Fi 5 GHz'], ['g6', 'Wi-Fi 6 GHz'], ['other', 'Autre (capteur iPhone)']]
      .filter(([k]) => order.some(n => n.macs?.[k]));
    const macOrder = router ? [router, ...sats] : order;   
    const macs = macRows.length ? `<div class="net-macs">${macOrder.map(n => `<article class="tile cv-chart net-macbox"><span class="label">${icon('wifi')}${escapeHTML(n.name)}</span>
      <div class="device-rows">${macRows.filter(([k]) => n.macs?.[k]).map(([k, label]) => `<div><span>${escapeHTML(label)}</span><b class="net-mac">${escapeHTML(n.macs[k])}</b></div>`).join('')}</div></article>`).join('')}</div>` : '';
    body.innerHTML = topo + actions + filters + `<div class="net-lists${node ? ' one' : ''}">${lists}${others}</div>` + away
      + (old ? `<p class="note-line">${old} anciens appareils, absents depuis plus de 7 jours, ne sont pas listés.</p>` : '') + macs;
  }
  moreCfg() { return this.config?.more_page || null; }
  gxState(id) { return this._hass?.states?.[id]; }
  gxItem(x) { return typeof x === 'string' ? {e: x} : x; }
  gxName(it) {
    const s = this.gxState(it.e);
    return it.n || s?.attributes?.friendly_name || it.e;
  }
  gxText(id, digits) {
    const s = this.gxState(id);
    if (!s) return 'absent';
    if (s.state === 'unavailable') return 'indisponible';
    if (s.state === 'unknown') return '—';
    if (digits != null && Number.isFinite(Number(s.state))) return `${this.cvNum(s.state, digits)}${s.attributes.unit_of_measurement ? ` ${s.attributes.unit_of_measurement}` : ''}`;
    try { if (this._hass.formatEntityState) return this._hass.formatEntityState(s); } catch {}
    return `${s.state}${s.attributes.unit_of_measurement ? ` ${s.attributes.unit_of_measurement}` : ''}`;
  }
  gxBtn(cmd, id, label, extra = '') {
    const key = `gx:${cmd}:${id}`, armed = this.gxArm === key;
    return `<button class="mini gx-b${armed ? ' arm' : ''}" data-act="gx" data-cmd="${cmd}" data-e="${escapeHTML(id)}" ${this.pending.has(key) ? 'disabled' : ''} ${extra}>${armed ? 'Confirmer' : label}</button>`;
  }
  gxControl(it) {
    const id = it.e, s = this.gxState(id);
    if (!s) return `<b class="gx-v">absent</b>`;
    const dom = id.split('.')[0], a = s.attributes, off = s.state === 'unavailable', value = `<b class="gx-v">${escapeHTML(this.gxText(id, it.d))}</b>`;
    if (off) return value;
    const confirm = it.confirm ? 'data-confirm="1"' : '';
    if (['switch', 'input_boolean', 'light', 'fan', 'automation', 'humidifier'].includes(dom)) {
      const on = s.state === 'on';
      let html = this.gxBtn('toggle', id, on ? 'Allumé' : 'Éteint', `aria-pressed="${on}" ${confirm}`);
      if (dom === 'humidifier') html = `${a.available_modes ? this.gxSelect(id, 'hmode', a.available_modes, a.mode) : ''}${this.gxBtn('hum-', id, '−')}<b class="gx-v">${this.cvNum(a.humidity)} %</b>${this.gxBtn('hum+', id, '+')}${html}`;
      return html;
    }
    if (dom === 'button' || dom === 'input_button') return this.gxBtn('press', id, 'Activer', confirm);
    if (dom === 'script' || dom === 'scene') return this.gxBtn('run', id, 'Lancer', confirm);
    if (dom === 'select' || dom === 'input_select') return this.gxSelect(id, 'select', a.options || [], s.state);
    if (dom === 'number' || dom === 'input_number') return `${this.gxBtn('num-', id, '−')}<b class="gx-v">${escapeHTML(this.gxText(id))}</b>${this.gxBtn('num+', id, '+')}`;
    if (dom === 'input_datetime' && !(a.has_date && a.has_time)) {
      const type = a.has_time ? 'time' : 'date', v = a.has_time ? String(s.state).slice(0, 5) : s.state;
      return `<input class="gx-in" type="${type}" data-cmd="datetime" data-e="${escapeHTML(id)}" value="${escapeHTML(v)}">`;
    }
    if (dom === 'cover') return `${value}${this.gxBtn('open', id, '▲', 'aria-label="Ouvrir"')}${this.gxBtn('stop', id, '■', 'aria-label="Arrêter"')}${this.gxBtn('close', id, '▼', 'aria-label="Fermer"')}`;
    if (dom === 'lock') return `${value}${this.gxBtn('lock', id, s.state === 'locked' ? 'Déverrouiller' : 'Verrouiller', s.state === 'locked' ? 'data-confirm="1"' : '')}`;
    if (dom === 'lawn_mower') return `${value}${this.gxBtn('mow', id, 'Tondre', 'data-confirm="1"')}${this.gxBtn('mowpause', id, 'Pause')}${this.gxBtn('dock', id, 'Base')}`;
    if (dom === 'media_player') return `${value}${this.gxBtn('playpause', id, '⏯')}`;
    if (dom === 'climate') {
      return `<b class="gx-v">${a.current_temperature != null ? `${this.cvNum(a.current_temperature, 1)}° → ` : ''}</b>${this.gxBtn('t-', id, '−')}<b class="gx-v">${a.temperature != null ? `${this.cvNum(a.temperature, 1)}°` : '—'}</b>${this.gxBtn('t+', id, '+')}${this.gxSelect(id, 'hvac', a.hvac_modes || [], s.state)}`;
    }
    return value;
  }
  gxSelect(id, cmd, options, current) {
    return `<select class="gx-in" data-cmd="${cmd}" data-e="${escapeHTML(id)}">${(options || []).map(o => `<option value="${escapeHTML(o)}"${o === current ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select>`;
  }
  gxRow(x) {
    const it = this.gxItem(x);
    return `<li class="gx-row"><button class="gx-name" data-act="gx" data-cmd="info" data-e="${escapeHTML(it.e)}">${escapeHTML(this.gxName(it))}</button><span class="gx-ctl">${this.gxControl(it)}</span></li>`;
  }
  gxCard(b, inner, wide = b.wide) {
    return `<article class="tile cv-chart gx-card${wide ? ' gx-wide' : ''}">${b.title ? `<span class="label">${escapeHTML(b.title)}</span>` : ''}${inner}</article>`;
  }
  gxBlock(b, bi) {
    const items = (b.items || []).map(x => this.gxItem(x));
    switch (b.type || 'rows') {
      case 'rows': return this.gxCard(b, `<ul class="gx-list">${items.map(x => this.gxRow(x)).join('')}</ul>`);
      case 'actions': return this.gxCard(b, `<div class="cv-actions gx-actions">${items.map((a, i) => {
        const key = `gx:act:${bi}:${i}`, armed = this.gxArm === key;
        return `<button class="mini cv-act${armed ? ' arm' : ''}" data-act="gx" data-cmd="act" data-b="${bi}" data-i="${i}" ${this.pending.has(key) ? 'disabled' : ''}>${icon(a.icon || 'bolt')}${escapeHTML(armed ? 'Confirmer' : a.name)}</button>`;
      }).join('')}</div>${b.note ? `<small>${escapeHTML(b.note)}</small>` : ''}`);
      case 'gauges': return this.gxCard(b, `<div class="gx-gauges">${items.map(g => {
        const s = this.gxState(g.e), v = s ? Number(s.state) : NaN, min = Number(g.min) || 0, max = Number(g.max) || 100;
        const pct = Number.isFinite(v) ? Math.min(100, Math.max(0, (v - min) / (max - min) * 100)) : 0;
        const cls = !Number.isFinite(v) ? '' : (g.bad_below != null && v < g.bad_below) || (g.bad_above != null && v > g.bad_above) ? ' bad' : (g.warn_below != null && v < g.warn_below) || (g.warn_above != null && v > g.warn_above) ? ' warn' : '';
        const from = min < 0 ? Math.min(100, Math.max(0, -min / (max - min) * 100)) : 0;
        const left = min < 0 ? Math.min(from, pct) : 0, width = min < 0 ? Math.abs(pct - from) : pct;
        return `<button class="gx-gauge${cls}" data-act="gx" data-cmd="info" data-e="${escapeHTML(g.e)}"><span><em>${escapeHTML(this.gxName(g))}</em><b>${escapeHTML(this.gxText(g.e, g.d ?? 0))}</b></span><i><s style="left:${left}%;width:${width}%"></s></i></button>`;
      }).join('')}</div>`);
      case 'persons': return this.gxCard(b, `<div class="gx-persons">${items.map(p => {
        const s = this.gxState(p.e), pic = s?.attributes?.entity_picture;
        return `<button class="gx-person${s?.state === 'home' ? ' home' : ''}" data-act="gx" data-cmd="info" data-e="${escapeHTML(p.e)}">${pic ? `<img src="${escapeHTML(pic)}" alt="">` : `<span class="gx-initial">${escapeHTML(this.gxName(p).slice(0, 1))}</span>`}<b>${escapeHTML(this.gxName(p))}</b><small>${escapeHTML(!s ? 'absent' : s.state === 'home' ? 'À la maison' : s.state === 'not_home' ? 'En dehors' : s.state)}</small></button>`;
      }).join('')}</div>`, true);
      case 'climsum': {
        let cold = 0, good = 0, hot = 0;
        for (const it of items) {
          const a = this.gxState(it.e)?.attributes || {}, t = Number(a.current_temperature), c = Number(a.temperature);
          if (!Number.isFinite(t) || !Number.isFinite(c)) continue;
          if (Math.round(t) < c) cold++; else if (Math.round(t) > c) hot++; else good++;
        }
        return this.gxCard(b, `<div class="gx-sum"><span class="cold"><b>${cold}</b>froid</span><span class="ok"><b>${good}</b>ok</span><span class="hot"><b>${hot}</b>chaud</span></div>`);
      }
      case 'picture': {
        const s = b.entity ? this.gxState(b.entity) : null;
        const src = s ? s.attributes.entity_picture && `${s.attributes.entity_picture}&t=${Math.floor(Date.now() / 10000)}` : b.url;
        if (!src) return this.gxCard(b, '<small>Image indisponible.</small>');
        const img = `<img class="gx-pic" src="${escapeHTML(src)}" alt="${escapeHTML(b.title || '')}" loading="lazy">`;
        return this.gxCard(b, b.entity ? `<button class="gx-picbtn" data-act="gx" data-cmd="info" data-e="${escapeHTML(b.entity)}">${img}</button>` : img);
      }
      case 'bins': {
        const a = this.gxState(b.entity)?.attributes || {};
        const day = v => { const d = new Date(v); return Number.isNaN(d.getTime()) ? String(v) : new Intl.DateTimeFormat(loc(), {weekday: 'long', day: 'numeric', month: 'long'}).format(d); };
        const keys = [['ordures', 'Ordures ménagères'], ['organiques', 'Déchets organiques'], ['pmc', 'PMC'], ['papier', 'Papier']];
        const list = keys.map(([k, n]) => `<li class="gx-row"><span class="gx-name">${n}</span><span class="gx-ctl"><b class="gx-v">${a[k] ? escapeHTML(day(a[k])) : 'non planifiée'}</b></span></li>`).join('');
        return this.gxCard(b, `<ul class="gx-list">${list}</ul><small>${a.timestamp ? `Relevé du site : ${escapeHTML(String(a.timestamp).slice(0, 16))}` : 'Aucun relevé.'}</small>`);
      }
      case 'schedules': return items.map(z => this.gxSchedule(z)).join('');
      case 'media': return this.gxMedia(b, bi);
      case 'tts': {
        const players = b.players || [];
        return this.gxCard(b, `<div class="gx-tts">${`<select class="gx-in" data-cmd="ttsplayer" data-e="tts">${players.map(p => `<option value="${escapeHTML(p)}"${p === this.gxTtsPlayer ? ' selected' : ''}>${escapeHTML(this.gxName({e: p}))}</option>`).join('')}</select>`}<input class="gx-in gx-say" type="text" placeholder="Texte à annoncer" data-cmd="ttstext" data-e="tts" value="${escapeHTML(this.gxTtsText || '')}">${this.gxBtn('say', b.engine || 'tts.google_translate_fr_com', 'Dire')}</div>`);
      }
      case 'chart': return this.gxChart(b);
      case 'attrs': {
        const a = this.gxState(b.entity)?.attributes || {};
        return this.gxCard(b, `<ul class="gx-list">${(b.keys || []).map(([k, n, u]) => `<li class="gx-row"><span class="gx-name">${escapeHTML(n)}</span><span class="gx-ctl"><b class="gx-v">${a[k] == null || a[k] === '' ? '—' : escapeHTML(`${a[k]}${u ? ` ${u}` : ''}`)}</b></span></li>`).join('')}</ul>`);
      }
      default: return '';
    }
  }
  gxSchedule(z) {
    const c = this.gxState(z.climate), st = c?.attributes?.status, sp = st?.setpoints, mode = st?.setpoint_status?.setpoint_mode;
    const hm = v => String(v || '').slice(11, 16);
    const modes = {FollowSchedule: 'Planning', TemporaryOverride: 'Dérogation temporaire', PermanentOverride: 'Dérogation permanente'};
    const sched = this.gxState(z.sched)?.attributes?.schedule || {};
    const days = [['monday', 'Lun'], ['tuesday', 'Mar'], ['wednesday', 'Mer'], ['thursday', 'Jeu'], ['friday', 'Ven'], ['saturday', 'Sam'], ['sunday', 'Dim']];
    const today = days[(new Date().getDay() + 6) % 7][0], open = this.gxOpen?.[z.climate];
    const line = ([k, n]) => `<div class="gx-day${k === today ? ' today' : ''}"><em>${n}</em><span>${(sched[k] || []).map(p => `<i>${escapeHTML(p.time)} <b>${this.cvNum(p.temp, 1)}°</b></i>`).join('') || '—'}</span></div>`;
    const head = `<ul class="gx-list">${this.gxRow({e: z.climate, n: z.name})}</ul>`;
    const note = st ? `<small class="${mode === 'FollowSchedule' ? '' : 'gx-over'}">${escapeHTML(modes[mode] || mode || '—')}${sp?.next_sp_from ? ` · puis ${this.cvNum(sp.next_sp_temp, 1)}° à ${escapeHTML(hm(sp.next_sp_from))}` : ''}</small>` : '';
    return this.gxCard({title: z.name}, `${head}${note}<div class="gx-week">${(open ? days : days.filter(d => d[0] === today)).map(line).join('')}</div>
      <div class="cv-actions gx-actions">${this.gxBtn('boost', z.climate, 'Boost')}${this.gxBtn('reset', z.climate, 'Planning')}<button class="mini gx-b" data-act="gx" data-cmd="week" data-e="${escapeHTML(z.climate)}">${open ? 'Jour' : 'Semaine'}</button></div>`);
  }
  gxMedia(b, bi) {
    const players = b.players || [];
    return players.map(id => {
      const s = this.gxState(id);
      if (!s) return '';
      const a = s.attributes, off = ['off', 'unavailable', 'standby'].includes(s.state);
      const art = a.entity_picture ? `<img class="gx-art" src="${escapeHTML(a.entity_picture)}" alt="">` : '';
      const playing = [a.media_title, a.media_artist, a.app_name].filter(Boolean).slice(0, 2).join(' · ');
      const vol = a.volume_level != null ? `<div class="gx-ctl">${this.gxBtn('mute', id, a.is_volume_muted ? '🔇' : '🔈')}${this.gxBtn('vol-', id, '−')}<b class="gx-v">${Math.round(a.volume_level * 100)} %</b>${this.gxBtn('vol+', id, '+')}</div>` : '';
      const source = a.source_list?.length ? this.gxSelect(id, 'source', a.source_list, a.source) : '';
      const mode = a.sound_mode_list?.length ? this.gxSelect(id, 'soundmode', a.sound_mode_list, a.sound_mode) : '';
      const radios = (b.radios || []).map((r, i) => `<button class="mini gx-b" data-act="gx" data-cmd="radio" data-e="${escapeHTML(id)}" data-b="${bi}" data-i="${i}">${escapeHTML(r.name)}</button>`).join('');
      return this.gxCard({title: this.gxName({e: id, n: b.names?.[id]})}, `<div class="gx-now">${art}<div><b>${escapeHTML(playing || this.gxText(id))}</b><small>${escapeHTML(this.gxText(id))}</small></div></div>
        <div class="gx-ctl">${this.gxBtn('prev', id, '⏮')}${this.gxBtn('playpause', id, '⏯')}${this.gxBtn('next', id, '⏭')}${this.gxBtn('mstop', id, '■')}${this.gxBtn('power', id, off ? 'Allumer' : 'Éteindre')}</div>
        ${vol}${source || mode ? `<div class="gx-ctl">${source}${mode}</div>` : ''}${radios ? `<div class="gx-ctl">${radios}</div>` : ''}`);
    }).join('');
  }
  gxStats(b) {
    this.gxCache ||= new Map();
    const key = JSON.stringify(b), hit = this.gxCache.get(key);
    if (hit && (hit.busy || Date.now() - hit.at < 300000)) return hit.data;
    if (!this._hass?.callWS) return null;
    const entry = {busy: true, at: Date.now(), data: hit?.data || null};
    this.gxCache.set(key, entry);
    const start = new Date(); start.setHours(0, 0, 0, 0);
    if (b.days > 1) start.setDate(start.getDate() - (b.days - 1));
    if (b.hours) start.setTime(Date.now() - b.hours * 3600e3);
    const ids = [...new Set((b.series || []).flatMap(s => s.e))];
    this._hass.callWS({type: 'recorder/statistics_during_period', start_time: start.toISOString(), statistic_ids: ids, period: b.period || 'hour', types: ['change', 'mean']})
      .then(res => { entry.data = res || {}; }, () => { entry.data = entry.data || {}; })
      .finally(() => { entry.busy = false; entry.at = Date.now(); this.queue(); });
    return entry.data;
  }
  gxChart(b) {
    const data = this.gxStats(b);
    if (!data) return this.gxCard(b, '<small>Chargement…</small>', true);
    const field = b.mean ? 'mean' : 'change', buckets = new Map();
    (b.series || []).forEach((s, i) => {
      for (const id of s.e) for (const p of data[id] || []) {
        const t = typeof p.start === 'number' ? p.start : Date.parse(p.start);
        const row = buckets.get(t) || buckets.set(t, {t}).get(t);
        if (p[field] != null) row[`s${i}`] = (row[`s${i}`] || 0) + Number(p[field]);
      }
    });
    const rows = [...buckets.values()].sort((x, y) => x.t - y.t);
    if (!rows.length) return this.gxCard(b, '<small>Pas encore de données.</small>', true);
    const label = (r, long) => new Intl.DateTimeFormat(loc(), b.period === 'day' ? (long ? {weekday: 'long', day: 'numeric', month: 'long'} : {day: 'numeric', month: 'numeric'}) : {hour: '2-digit', minute: '2-digit'}).format(new Date(r.t));
    const unit = b.unit || '', digits = b.digits ?? 1;
    const totals = (b.series || []).map((s, i) => rows.reduce((t, r) => t + (r[`s${i}`] || 0), 0));
    if (b.mean) {
      const W = 600, H = 180, L = 34, B = 20, T0 = 8;
      const all = rows.flatMap(r => (b.series || []).map((s, i) => r[`s${i}`]).filter(v => v != null));
      const lo = Math.floor(Math.min(...all)), hi = Math.ceil(Math.max(...all)) || lo + 1;
      const X = i => L + (W - L - 6) * (rows.length < 2 ? 0 : i / (rows.length - 1)), Y = v => T0 + (H - T0 - B) * (1 - (v - lo) / (hi - lo || 1));
      const grid = [0, .5, 1].map(f => { const v = lo + (hi - lo) * f; return `<line class="cv-grid" x1="${L}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 4}" y="${Y(v) + 3}" text-anchor="end">${this.cvNum(v, 1)}</text>`; }).join('');
      const lines = (b.series || []).map((s, i) => `<polyline class="gx-line gx-s${i % 8}" points="${rows.map((r, n) => r[`s${i}`] == null ? '' : `${X(n).toFixed(1)},${Y(r[`s${i}`]).toFixed(1)}`).join(' ')}"/>`).join('');
      const every = Math.ceil(rows.length / 8);
      const axis = rows.map((r, i) => i % every ? '' : `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${escapeHTML(label(r))}</text>`).join('');
      const last = i => { for (let n = rows.length - 1; n >= 0; n--) if (rows[n][`s${i}`] != null) return rows[n][`s${i}`]; return null; };
      const legend = `<div class="cv-legend">${(b.series || []).map((s, i) => `<span><i class="gx-s${i % 8}"></i>${escapeHTML(s.name)} ${this.cvNum(last(i), 1)}</span>`).join('')}</div>`;
      return this.gxCard(b, `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHTML(b.title || '')}">${grid}${lines}${axis}</svg>${legend}`, b.wide ?? false);
    }
    let extra = '';
    if (b.selfuse) {
      const [imp, exp, prod] = totals;
      extra = ` · Maison ${this.cvNum(Math.max(0, prod + imp - exp), digits)} ${unit}${prod > 0.05 ? ` · autoconsommation ${this.cvNum(Math.max(0, Math.min(100, (prod - exp) / prod * 100)))} %` : ''}`;
    }
    const sum = `<small>${(b.series || []).map((s, i) => `${s.name} ${this.cvNum(totals[i], digits)} ${unit}`).join(' · ')}${extra}</small>`;
    if (b.totals) {
      const list = (b.series || []).map((s, i) => ({n: s.name, v: totals[i]})).filter(x => x.v > 0.005).sort((x, y) => y.v - x.v);
      const max = list[0]?.v || 1;
      return this.gxCard(b, `<div class="gx-gauges">${list.map(x => `<div class="gx-gauge"><span><em>${escapeHTML(x.n)}</em><b>${this.cvNum(x.v, 2)} ${unit}</b></span><i><s style="width:${x.v / max * 100}%"></s></i></div>`).join('') || '<small>Aucune consommation.</small>'}</div>`);
    }
    const series = (b.series || []).map((s, i) => [`s${i}`, `cv-${'abdc'[i % 4]}`, s.name]);
    const card = this.cvBars(b.title || '', rows, series, unit, digits, '', label).replace('tile cv-chart', `tile cv-chart${b.wide ? ' gx-wide' : ''}`);
    return card.replace('</article>', `${sum}</article>`);
  }
  async gxClick(button) {
    const {cmd, e: id, b, i} = button.dataset;
    if (cmd === 'info') { this.dispatchEvent(new CustomEvent('hass-more-info', {detail: {entityId: id}, bubbles: true, composed: true})); return; }
    if (cmd === 'view') { this.moreView = id; return this.queue(); }
    if (cmd === 'week') { this.gxOpen ||= {}; this.gxOpen[id] = !this.gxOpen[id]; return this.queue(); }
    const view = this.gxView(), block = b != null ? view?.blocks?.[Number(b)] : null;
    const act = cmd === 'act' ? this.gxItem(block.items[Number(i)]) : null;
    const key = cmd === 'act' ? `gx:act:${b}:${i}` : `gx:${cmd}:${id}`;
    if ((act?.confirm || button.dataset.confirm) && this.gxArm !== key) {
      this.gxArm = key;
      clearTimeout(this.gxArmTimer);
      this.gxArmTimer = setTimeout(() => { this.gxArm = null; this.queue(); }, 6000);
      return this.queue();
    }
    this.gxArm = null;
    const run = (domain, service, data) => this.call(key, domain, service, data, 'Home Assistant a refusé la commande.');
    if (act) {
      const [domain, service] = act.service.split('.');
      if (await run(domain, service, act.data || {})) this.toast(`Commande envoyée : ${act.name}`);
      return;
    }
    const s = this.gxState(id), a = s?.attributes || {}, dom = id.split('.')[0], target = {entity_id: id};
    const step = (cur, delta, min, max) => Math.round(Math.min(max, Math.max(min, Number(cur) + delta)) * 100) / 100;
    if (cmd === 'toggle') return run(dom, (dom === 'climate' ? !['off', 'unavailable', 'unknown'].includes(s.state) : s.state === 'on') ? 'turn_off' : 'turn_on', target);
    if (cmd === 'mmute') return run('media_player', 'volume_mute', {...target, is_volume_muted: !a.is_volume_muted});
    if (cmd === 'rpower') return run('remote', ['off', 'unavailable', 'unknown'].includes(s.state) ? 'turn_on' : 'turn_off', target);
    if (cmd === 'pwron') return run(dom, 'turn_on', target);
    if (cmd === 'pwroff') return run(dom, 'turn_off', target);
    if (cmd === 'swingtoggle') { const l = a.swing_modes || ['off', 'on'], n = l[(l.indexOf(a.swing_mode) + 1) % l.length]; return run('climate', 'set_swing_mode', {...target, swing_mode: n}); }
    if (cmd === 'press') return run(dom, 'press', target);
    if (cmd === 'run') return run(dom, 'turn_on', target);
    if (cmd === 'open') return run('cover', 'open_cover', target);
    if (cmd === 'close') return run('cover', 'close_cover', target);
    if (cmd === 'stop') return run('cover', 'stop_cover', target);
    if (cmd === 'lock') return run('lock', s.state === 'locked' ? 'unlock' : 'lock', target);
    if (cmd === 'mow') return run('lawn_mower', 'start_mowing', target);
    if (cmd === 'mowpause') return run('lawn_mower', 'pause', target);
    if (cmd === 'dock') return run('lawn_mower', 'dock', target);
    if (cmd === 'num-' || cmd === 'num+') return run(dom, 'set_value', {...target, value: step(s.state, (cmd === 'num+' ? 1 : -1) * (Number(a.step) || 1), a.min ?? -1e9, a.max ?? 1e9)});
    if (cmd === 't-' || cmd === 't+') return run('climate', 'set_temperature', {...target, temperature: step(a.temperature, (cmd === 't+' ? 1 : -1) * (Number(a.target_temp_step) || 0.5), a.min_temp ?? 5, a.max_temp ?? 30)});
    if (cmd === 'hvacset') return run('climate', 'set_hvac_mode', {...target, hvac_mode: button.dataset.v});
    if (cmd === 'hum-' || cmd === 'hum+') return run('humidifier', 'set_humidity', {...target, humidity: step(a.humidity, cmd === 'hum+' ? 5 : -5, a.min_humidity ?? 0, a.max_humidity ?? 100)});
    if (cmd === 'playpause') return run('media_player', 'media_play_pause', target);
    if (cmd === 'prev') return run('media_player', 'media_previous_track', target);
    if (cmd === 'next') return run('media_player', 'media_next_track', target);
    if (cmd === 'mstop') return run('media_player', 'media_stop', target);
    if (cmd === 'power') return run('media_player', ['off', 'standby'].includes(s.state) ? 'turn_on' : 'turn_off', target);
    if (cmd === 'mute') return run('media_player', 'volume_mute', {...target, is_volume_muted: !a.is_volume_muted});
    if (cmd === 'vol-' || cmd === 'vol+') return run('media_player', 'volume_set', {...target, volume_level: step(a.volume_level, cmd === 'vol+' ? 0.05 : -0.05, 0, 1)});
    if (cmd === 'radio') { const r = block.radios[Number(i)]; return run('media_player', 'play_media', {...target, media_content_id: r.id, media_content_type: 'music'}); }
    if (cmd === 'boost') return run('script', 'evohome_apply_boost', target);
    if (cmd === 'reset') return run('script', 'evohome_reset_zone', target);
    if (cmd === 'say') {
      const tts = (view.blocks || []).find(x => x.type === 'tts');
      const player = this.gxTtsPlayer || tts?.players?.[0], message = (this.gxTtsText || '').trim();
      if (!message || !player) return this.toast('Écris d\'abord le texte à annoncer.');
      return run('tts', 'speak', {entity_id: id, media_player_entity_id: player, message});
    }
  }
  gxChange(el) {
    const {cmd, e: id} = el.dataset, v = el.value, key = `gx:${cmd}:${id}`;
    if (cmd === 'ttsplayer') { this.gxTtsPlayer = v; return; }
    if (cmd === 'ttstext') { this.gxTtsText = v; return; }
    const run = (domain, service, data) => this.call(key, domain, service, {entity_id: id, ...data}, 'Home Assistant a refusé la commande.');
    el.blur();
    if (cmd === 'select') return run(id.split('.')[0], 'select_option', {option: v});
    if (cmd === 'hvac') return run('climate', 'set_hvac_mode', {hvac_mode: v});
    if (cmd === 'fan') return run('climate', 'set_fan_mode', {fan_mode: v});
    if (cmd === 'swing') return run('climate', 'set_swing_mode', {swing_mode: v});
    if (cmd === 'preset') return run('climate', 'set_preset_mode', {preset_mode: v});
    if (cmd === 'hmode') return run('humidifier', 'set_mode', {mode: v});
    if (cmd === 'source') return run('media_player', 'select_source', {source: v});
    if (cmd === 'soundmode') return run('media_player', 'select_sound_mode', {sound_mode: v});
    if (cmd === 'datetime') return run('input_datetime', 'set_datetime', el.type === 'time' ? {time: v} : {date: v});
  }
  gxView() {
    const views = this.moreCfg()?.views || [];
    return views.find(v => v.id === this.moreView) || views[0];
  }
  renderMore() {
    const body = this.root.querySelector('#more-body'), intro = this.root.querySelector('#more-intro');
    if (!body) return;
    const views = this.moreCfg()?.views || [], view = this.gxView();
    if (!view) { body.innerHTML = ''; return; }
    const focus = this.shadowRoot.activeElement;
    if (focus?.matches?.('select, input') && body.contains(focus) && body.dataset.view === view.id) return;
    const tabs = `<div class="cv-actions gx-tabs">${views.map(v => `<button class="mini cv-act${v.id === view.id ? ' on' : ''}" data-act="gx" data-cmd="view" data-e="${escapeHTML(v.id)}" aria-pressed="${v.id === view.id}">${escapeHTML(v.name)}</button>`).join('')}</div>`;
    const html = tabs + `<div class="gx-grid">${(view.blocks || []).map((b, i) => this.gxBlock(b, i)).join('')}</div>`;
    intro.textContent = view.intro || view.name;
    if (html !== this.gxHtml || body.dataset.view !== view.id) { this.gxHtml = html; body.innerHTML = html; body.dataset.view = view.id; }
  }
  acTile(d) {
    const id = d.entity, s = this.gxState(id), a = s?.attributes || {};
    const name = escapeHTML(d.name || 'Climatisation');
    if (!s || s.state === 'unavailable') return `<article class="tile ac-tile"><span class="label">${icon('thermo')}${name}</span>${acArt('off', null, 'Auto', false)}<span class="big-value">${s ? 'Indisponible' : 'Absente'}</span></article>`;
    const on = s.state !== 'off', mode = s.state, pend = this.targets.get(id)?.value;
    const target = pend ?? a.temperature, cur = a.current_temperature;
    const act = a.hvac_action, working = on && !['off', 'idle'].includes(act);
    const status = !on ? 'Éteinte' : `${acFr.modes[mode] || mode}${act && act !== 'off' ? ` · ${{cooling: 'refroidit', heating: 'chauffe', drying: 'déshumidifie', fan: 'ventile', idle: 'en attente'}[act] || act}` : ''}`;
    const e = escapeHTML(id), pending = k => this.pending.has(`gx:${k}:${id}`) ? 'disabled' : '';
    const sel = (cmd, label, list, cur2, map) => !list?.length ? '' : `<label class="ac-sel"><span>${label}</span><select class="gx-in" data-cmd="${cmd}" data-e="${e}">${list.map(o => `<option value="${escapeHTML(o)}"${o === cur2 ? ' selected' : ''}>${escapeHTML(map[o] || o)}</option>`).join('')}</select></label>`;
    const modeBtns = (a.hvac_modes || []).filter(m => m !== 'off').map(m =>
      `<button class="mini ac-mode${mode === m ? ' sel' : ''}" data-act="gx" data-cmd="hvacset" data-e="${e}" data-v="${escapeHTML(m)}" aria-pressed="${mode === m}" ${pending('hvacset')}>${escapeHTML(acFr.modes[m] || m)}</button>`).join('');
    const rows = listOf(d.rows).map(it => {
      const r = this.gxState(it.entity);
      return r && r.state !== 'unavailable' && r.state !== 'unknown' ? [it.name || r.attributes.friendly_name || it.entity, this.gxText(it.entity, it.digits)] : null;
    }).filter(Boolean);
    const nap = d.nap ? `<div class="ac-nap"><span>Sieste</span>${d.timer ? `<input class="gx-in" type="time" data-cmd="datetime" data-e="${escapeHTML(d.timer)}" value="${escapeHTML(String(this.gxState(d.timer)?.state || '02:00:00').slice(0, 5))}" aria-label="Durée de la sieste">` : ''}${this.gxBtn('run', d.nap, 'Démarrer')}${d.nap_end ? this.gxBtn('run', d.nap_end, 'Fin') : ''}</div>` : '';
    return `<article class="tile ac-tile${working ? ' active' : ''}"><span class="label">${icon('thermo')}${name}</span>
      ${acArt(mode, target, a.swing_mode, on)}
      <span class="big-value">${cur != null ? format(cur, '°') : '—'}</span><span class="car-status">${escapeHTML(status)}${on && target != null ? ` · cible ${format(target, '°')}` : ''}</span>
      <div class="ac-ctl">
        <button class="mini" data-act="gx" data-cmd="toggle" data-e="${e}" aria-pressed="${on}" ${pending('toggle')}>${icon('power')}${on ? 'Allumée' : 'Éteinte'}</button>
        <span class="ac-temp">${this.gxBtn('t-', id, '−')}<b class="gx-v">${target != null ? format(target, '°') : '—'}</b>${this.gxBtn('t+', id, '+')}</span>
      </div>
      <div class="ac-modes">${modeBtns}</div>
      <div class="ac-sels">${sel('fan', 'Ventilation', a.fan_modes, a.fan_mode, acFr.fan)}${sel('swing', 'Direction', a.swing_modes, a.swing_mode, acFr.swing)}${sel('preset', 'Mode', a.preset_modes, a.preset_mode, acFr.preset)}</div>
      ${nap}
      ${d.note ? `<small>${escapeHTML(d.note)}</small>` : ''}
      ${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
  }
  acCfg() { return this.config?.ac_page || null; }
  renderAc() {
    const body = this.root.querySelector('#ac-body'), intro = this.root.querySelector('#ac-intro'), cfg = this.acCfg();
    if (!body || !cfg) return;
    const units = listOf(cfg.units);
    const on = units.filter(u => { const s = this.gxState(u.entity); return s && s.state !== 'off' && s.state !== 'unavailable'; }).length;
    intro.textContent = `${units.length} climatisation${units.length > 1 ? 's' : ''} Panasonic · ${on ? `${on} en marche` : 'toutes éteintes'}`;
    this.setHTML('#ac-body', `<div class="cards ac-grid">${units.map(u => this.acTile({...u, name: u.tab_name || u.name})).join('')}</div>`);
  }
  roomActions(room) {
    const list = listOf(room.cfg?.actions);
    if (!list.length) return '';
    const btns = list.map((a, i) => {
      const key = `ract:${room.id}:${i}`, armed = this.gxArm === key;
      return `<button class="mini cv-act${armed ? ' arm' : ''}" data-act="room-act" data-rid="${escapeHTML(room.id)}" data-i="${i}" ${this.pending.has(key) ? 'disabled' : ''}>${icon(a.icon || 'bolt')}${escapeHTML(armed ? 'Confirmer' : a.name)}</button>`;
    }).join('');
    return this.block('Automatisations', 'bolt', `<div class="cv-actions">${btns}</div>`);
  }
  async roomAct(button) {
    const {rid, i} = button.dataset, room = this.getModel().rooms.find(r => r.id === rid), a = listOf(room?.cfg?.actions)[Number(i)];
    if (!a?.service) return;
    const key = `ract:${rid}:${i}`;
    if (a.confirm && this.gxArm !== key) {
      this.gxArm = key;
      clearTimeout(this.gxArmTimer);
      this.gxArmTimer = setTimeout(() => { this.gxArm = null; this.queue(); }, 6000);
      return this.queue();
    }
    this.gxArm = null;
    const [domain, service] = a.service.split('.');
    if (await this.call(key, domain, service, a.data || {}, 'Home Assistant a refusé la commande.')) this.toast(`Commande envoyée : ${a.name}`);
  }
  apTile(d) {
    const kind = d.kind || 'toaster', st = id => this.gxState(id), ok = s => s && s.state !== 'unavailable' && s.state !== 'unknown';
    const num = id => { const s = st(id); return ok(s) && Number.isFinite(Number(s.state)) ? Number(s.state) : null; };
    let on = false, run = false, blow = false, label = '—';
    this.apHold ||= {};
    if (d.status) {
      const s = st(d.status), key = ok(s) ? apSeg(s.state).toLowerCase() : 'unavailable';
      label = apStatus[key] || apHuman(s?.state) || '—';
      on = !['off', 'inactive', 'unavailable', 'unknown'].includes(key);
      const ps = d.power_state ? st(d.power_state) : null;
      if (ps && /off$/i.test(String(ps.state))) { on = false; label = 'Éteint'; }
      run = on && ['in_use', 'run', 'heat_cool', 'heat'].includes(key);
    } else {
      const w = num(d.power), thr = Number(d.threshold) || 5, hold = (Number(d.hold) || 0) * 1000, k = `${kind}:${d.power}`;
      this.apMode ||= {};
      if (w == null) label = 'Indisponible';
      else {
        if (w > thr) { this.apHold[k] = Date.now(); this.apMode[k] = apModeOf(d.modes, w); }
        on = w > thr || Date.now() - (this.apHold[k] || 0) < hold;
        const m = w > thr ? this.apMode[k] : on ? this.apMode[k] : apModeOf(d.modes, w);
        run = on && (m ? m.run !== false : true); blow = on && Boolean(m?.blow);
        label = m?.label || (on ? 'En marche' : 'Éteint');
      }
    }
    const plates = (d.plates || []).map(p => { const m = /(\d+)$/.exec(String(st(p)?.state || '')); return m ? Number(m[1]) : 0; });
    if (kind === 'hob') { const n = plates.filter(x => x > 0).length; if (d.status && on === false && n) on = true; if (n) { label = `${n} plaque${n > 1 ? 's' : ''} allumée${n > 1 ? 's' : ''}`; run = true; } }
    const hm = m => m < 60 ? `${Math.max(1, Math.round(m))} min` : `${Math.floor(m / 60)} h ${String(Math.round(m % 60)).padStart(2, '0')}`;
    const rs = d.remaining ? st(d.remaining) : null;
    let remain = null;
    if (ok(rs)) { const t = Date.parse(rs.state); remain = Number.isFinite(t) && !/^\d+(\.\d+)?$/.test(rs.state) ? Math.max(0, (t - Date.now()) / 6e4) : Number(rs.state); if (!Number.isFinite(remain)) remain = null; }
    const elapsed = d.elapsed ? num(d.elapsed) : null;
    let progress = d.progress ? num(d.progress) : null;
    if (progress == null && elapsed != null && remain != null && elapsed + remain > 0) progress = Math.round(elapsed / (elapsed + remain) * 100);
    const txt = id => { const s = id && st(id); return ok(s) ? s.state : ''; };
    const prog = d.program ? apHuman(txt(d.program)) : '', ph = d.phase ? (apPhase[apSeg(txt(d.phase)).toLowerCase()] ?? apHuman(txt(d.phase))) : '';
    const watts = num(d.watts || d.power);
    const wm = d.status && d.modes && watts != null && watts > (Number(d.threshold) || 5) ? apModeOf(d.modes, watts)?.label : '';
    const sub = [wm || '', on && run ? prog : '', on && run ? ph : '', on && run && remain != null ? `reste ${hm(remain)}` : '', watts != null && watts > 1 ? `${number.format(Math.round(watts))} W` : ''].filter(Boolean).join(' · ');
    const fmt = (it, s) => {
      const v = String(s.state);
      if (it.fmt === 'rpm') { const m = /RPM(\d+)/i.exec(v); return m ? `${m[1]} tr/min` : apHuman(v); }
      if (it.fmt === 'gc') { const m = /GC(\d+)/i.exec(v); return m ? `${m[1]} °C` : apHuman(v); }
      if (it.fmt === 'last') return apHuman(v);
      if (it.fmt === 'onoff') return v === 'on' ? 'Allumée' : v === 'off' ? 'Coupée' : apHuman(v);
      return this.gxText(it.entity, it.digits);
    };
    const rows = listOf(d.rows).map(it => { const s = st(it.entity); if (!ok(s)) return null; if (it.attr) { const v = s.attributes?.[it.attr]; return v == null ? null : [it.name || it.attr, `${typeof v === 'number' ? number.format(v) : apHuman(v)}${it.unit || ''}`]; } return [it.name || s.attributes.friendly_name || it.entity, fmt(it, s)]; }).filter(Boolean);
    if (kind === 'hob') plates.forEach((p, i) => { if (p > 0) rows.unshift([`Plaque ${i + 1}`, `niveau ${p}`]); });
    let ctl = '';
    if (d.control) {
      const cid = d.control, cs = st(d.control), ca = cs?.attributes || {}, e = escapeHTML(cid);
      const known = ok(cs), con = known && cs.state !== 'off', reachable = cs && cs.state !== 'unavailable';
      const busy = k => this.pending.has(`gx:${k}:${cid}`) ? 'disabled' : '';
      const power = known
        ? `<button class="mini" data-act="gx" data-cmd="toggle" data-e="${e}" aria-pressed="${con}" ${busy('toggle')}>${icon('power')}${con ? 'Allumé' : 'Éteint'}</button>`
        : `<button class="mini" data-act="gx" data-cmd="pwron" data-e="${e}" ${busy('pwron')}>${icon('power')}Allumer</button><button class="mini" data-act="gx" data-cmd="pwroff" data-e="${e}" ${busy('pwroff')}>${icon('power')}Éteindre</button>`;
      ctl = reachable ? `<div class="ac-ctl ap-ctl">${power}
        <span class="ac-temp">${this.gxBtn('t-', cid, '−')}<b class="gx-v">${ca.temperature != null ? format(ca.temperature, '°') : '—'}</b>${this.gxBtn('t+', cid, '+')}</span>
        ${(ca.swing_modes || []).length > 1 ? `<button class="mini" data-act="gx" data-cmd="swingtoggle" data-e="${e}" aria-pressed="${ca.swing_mode !== 'off'}" ${busy('swingtoggle')}>${icon('fan')}Oscillation ${ca.swing_mode === 'off' ? 'off' : 'on'}</button>` : ''}</div>${known ? '' : '<small class="ap-warn">État renvoyé par l\'appareil non reconnu par Home Assistant : utilisez Allumer / Éteindre.</small>'}` : '';
      if (d.status === d.control && cs && cs.state === 'unknown') { label = 'État inconnu'; on = false; run = false; }
    }
    const bar = progress != null && run ? `<div class="tank-bar ap-bar" role="img" aria-label="Avancement ${Math.round(progress)} %"><span class="tank-fill" style="width:${Math.min(100, Math.max(0, progress))}%"></span></div><div class="net-legend"><span>avancement ${Math.round(progress)} %</span><span>${remain != null ? `reste ${hm(remain)}` : ''}</span></div>` : '';
    return `<article class="tile ap-tile${on ? ' on' : ''}${run ? ' active' : ''}"><span class="label">${icon('device')}${escapeHTML(d.name || apKinds[kind] || 'Appareil')}<em class="ap-pill${on ? ' on' : ''}">${on ? 'ON' : 'OFF'}</em></span>
      ${apArt(kind, on, run, plates, blow)}<span class="big-value">${escapeHTML(label)}</span>${sub ? `<span class="car-status">${escapeHTML(sub)}</span>` : ''}${bar}${ctl}
      ${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
  }
  pcTile(d) {
    const row = this.row(d.power), ok = row && available(row), w = ok ? Number(row.state) : NaN;
    const on = ok && Number.isFinite(w) && w > (Number(d.threshold) || 30);
    const status = !ok || !Number.isFinite(w) ? 'Indisponible' : on ? 'Allumé' : 'Éteint';
    const sub = ok && Number.isFinite(w) ? `${number.format(Math.round(w))} W` : '';
    const hm = h => { const m = Math.round(h * 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; };
    const rows = [];
    const sinceRow = this.row(d.since), t = sinceRow && available(sinceRow) ? Date.parse(sinceRow.state) : NaN;
    if (Number.isFinite(t) && ok) {
      const at = new Date(t), now = new Date(), day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
      const gap = Math.round((day(now) - day(at)) / 864e5), hhmm = at.toLocaleTimeString('fr-BE', {hour: '2-digit', minute: '2-digit'});
      const when = gap <= 0 ? hhmm : gap === 1 ? `hier ${hhmm}` : `${at.toLocaleDateString('fr-BE', {day: '2-digit', month: '2-digit'})} ${hhmm}`;
      rows.push([on ? 'Allumé depuis' : 'Éteint depuis', on ? `${when} (${hm(Math.max(0, (now - at) / 36e5))})` : when]);
    }
    const weekRow = this.row(d.week);
    if (weekRow && available(weekRow) && Number.isFinite(Number(weekRow.state))) rows.push(['Cette semaine', hm(Number(weekRow.state))]);
    return `<article class="tile pc-tile${on ? ' on active' : ''}"><span class="label">${icon('device')}${escapeHTML(d.name || 'PC')}</span>
      ${pcArt}<span class="big-value">${status}</span>${sub ? `<span class="car-status">${escapeHTML(sub)}</span>` : ''}
      ${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
  }
  avBtn(act, cmd, id, label, aria, extra = '') {
    return `<button class="mini av-b" data-act="${act}" data-cmd="${cmd}" data-id="${escapeHTML(id)}" data-e="${escapeHTML(id)}" aria-label="${escapeHTML(aria || label)}" ${extra}>${label}</button>`;
  }
  avSel(cmd, label, id, list, cur) {
    return !list?.length ? '' : `<label class="ac-sel"><span>${label}</span><select class="gx-in" data-cmd="${cmd}" data-e="${escapeHTML(id)}">${cur && !list.includes(cur) ? `<option selected>${escapeHTML(cur)}</option>` : ''}${list.map(o => `<option value="${escapeHTML(o)}"${o === cur ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select></label>`;
  }
  tvTile(d) {
    const st = id => this.gxState(id), ok = s => s && !['unavailable', 'unknown'].includes(s.state);
    const m = st(d.media), p = d.power ? st(d.power) : m, app = st(d.app), w = st(d.watts), a = m?.attributes || {};
    const dom = (d.power || d.media || '').split('.')[0];
    const on = ok(p) && p.state !== 'off' && p.state !== 'standby';
    const known = {'com.sony.dtv.airplayapp': 'AirPlay', 'com.google.android.youtube.tv': 'YouTube', 'com.netflix.ninja': 'Netflix', 'com.disney.disneyplus': 'Disney+', 'com.amazon.amazonvideo.livingroom': 'Prime Video', 'com.plexapp.android': 'Plex', 'com.google.android.tvlauncher': 'Accueil', 'com.sony.dtv.com.sony.dtv.vendor.tvlauncher': 'Accueil', ...(d.apps || {})};
    const appId = app?.attributes?.app_id || app?.attributes?.app_name || a.app_id || '';
    const appName = known[appId] || (appId ? String(appId).split('.').pop().replace(/_/g, ' ') : '');
    const source = a.source || (a.media_title && a.media_title !== 'Smart TV' ? a.media_title : '') || appName || (on ? 'Smart TV' : '');
    const watts = ok(w) && Number.isFinite(Number(w.state)) ? Number(w.state) : null;
    const vol = Number.isFinite(Number(a.volume_level)) ? Math.round(a.volume_level * 100) : null;
    const rows = [
      appName && ['Application', appName],
      vol != null && ['Volume du téléviseur', `${vol} %${a.is_volume_muted ? ' · coupé' : ''}`],
      watts != null && ['Consommation', `${number.format(Math.round(watts))} W`],
      ...listOf(d.rows).map(it => { const s = st(it.entity); return ok(s) ? [it.name || s.attributes.friendly_name, this.gxText(it.entity, it.digits)] : null; }),
    ].filter(Boolean);
    const e = escapeHTML(d.media || ''), pw = escapeHTML(d.power || d.media || '');
    const power = d.power && dom === 'remote'
      ? `<button class="mini" data-act="gx" data-cmd="rpower" data-e="${pw}" aria-pressed="${on}">${icon('power')}${on ? 'Allumé' : 'Éteint'}</button>`
      : `<button class="mini" data-act="gx" data-cmd="toggle" data-e="${pw}" aria-pressed="${on}">${icon('power')}${on ? 'Allumé' : 'Éteint'}</button>`;
    const ctl = ok(m) ? `<div class="ac-ctl av-ctl">${power}${this.avBtn('media', 'volume_down', d.media, '−', 'Volume −')}${this.avBtn('media', 'volume_up', d.media, '+', 'Volume +')}<button class="mini" data-act="gx" data-cmd="mmute" data-e="${e}" aria-pressed="${Boolean(a.is_volume_muted)}">${icon('bell')}${a.is_volume_muted ? 'Son coupé' : 'Sourdine'}</button></div>
      <div class="ac-sels">${this.avSel('source', 'Entrée', d.media, a.source_list, a.source)}</div>` : '';
    return `<article class="tile av-tile${on ? ' on active' : ''}"><span class="label">${icon('film')}${escapeHTML(d.name || 'Téléviseur')}<em class="ap-pill${on ? ' on' : ''}">${on ? 'ON' : 'OFF'}</em></span>
      ${tvArt(on, source, on && vol != null ? `volume ${vol} %` : '')}<span class="big-value">${on ? 'Allumé' : ok(p) ? 'Éteint' : 'Indisponible'}</span>${on && source ? `<span class="car-status">${escapeHTML(source)}</span>` : ''}${ctl}
      ${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
  }
  avrTile(d) {
    const st = id => this.gxState(id), ok = s => s && !['unavailable', 'unknown'].includes(s.state);
    const m = st(d.entity), a = m?.attributes || {}, on = ok(m) && m.state !== 'off', z2 = d.zone2 ? st(d.zone2) : null;
    const vol = Number.isFinite(Number(a.volume_level)) ? Number(a.volume_level) : null, saturated = vol != null && vol >= 0.999;
    const info = a.audio_information || {}, vid = a.video_information || {};
    const signal = [info.input_signal_format, info.input_channels && info.input_channels !== 'Unknown' ? info.input_channels : ''].filter(Boolean).join(' · ');
    const rows = [
      on && a.source && ['Entrée', a.source],
      on && a.sound_mode && ['Mode d\'écoute', a.sound_mode],
      on && signal && ['Signal reçu', signal],
      on && info.output_channels && ['Sortie', info.output_channels],
      on && vid.video_input_port && vid.video_input_port !== 'UNKNOWN' && ['Entrée vidéo', vid.video_input_port],
      on && vol != null && ['Volume', saturated ? 'échelle à régler (affiché 100 %)' : `${Math.round(vol * 100)} %${a.is_volume_muted ? ' · coupé' : ''}`],
      z2 && ok(z2) && ['Zone 2', z2.state === 'off' ? 'Éteinte' : (z2.attributes.source || 'Allumée')],
      ...listOf(d.rows).map(it => { const s = st(it.entity); return ok(s) ? [it.name || s.attributes.friendly_name, this.gxText(it.entity, it.digits)] : null; }),
    ].filter(Boolean);
    const e = escapeHTML(d.entity);
    const ctl = ok(m) ? `<div class="ac-ctl av-ctl"><button class="mini" data-act="media" data-cmd="${on ? 'turn_off' : 'turn_on'}" data-id="${e}" aria-pressed="${on}">${icon('power')}${on ? 'Allumé' : 'Éteint'}</button>
      ${on ? `${this.avBtn('media', 'volume_down', d.entity, '−', 'Volume −')}${this.avBtn('media', 'volume_up', d.entity, '+', 'Volume +')}<button class="mini" data-act="gx" data-cmd="mmute" data-e="${e}" aria-pressed="${Boolean(a.is_volume_muted)}">${icon('bell')}${a.is_volume_muted ? 'Son coupé' : 'Sourdine'}</button>` : ''}</div>
      ${on ? `<div class="ac-sels">${this.avSel('source', 'Entrée', d.entity, a.source_list, a.source)}${this.avSel('soundmode', 'Mode d\'écoute', d.entity, a.sound_mode_list, a.sound_mode)}</div>` : ''}` : '';
    return `<article class="tile av-tile${on ? ' on active' : ''}"><span class="label">${icon('film')}${escapeHTML(d.name || 'Ampli AV')}<em class="ap-pill${on ? ' on' : ''}">${on ? 'ON' : 'OFF'}</em></span>
      ${avrArt(on, a.source, a.sound_mode, saturated ? null : vol, a.is_volume_muted)}<span class="big-value">${!m ? 'Absent' : !ok(m) ? 'Indisponible' : on ? (a.source || 'Allumé') : 'Éteint'}</span>${on && a.sound_mode ? `<span class="car-status">${escapeHTML(a.sound_mode)}</span>` : ''}${ctl}
      ${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
  }
  renderHeating() {
    const p = this.heatCfg(), on = this.heatOn(), src = this.row(p.source), sa = src?.attrs || {}, srcN = p.source_name || src?.name || T('Thermostat');
    void this.heatHistory();
    const unit = this.tempUnit();
    const weather = this.getModel().rows.find(row=>row.domain === 'weather' && available(row) && (!this.config?.weather_entity || row.id === this.config.weather_entity));
    const out = p.outdoor ? this.reading(p.outdoor) : weather ? Number(weather.attrs.temperature) : null;
    const mode = !src ? '—' : this.evoMode(sa) || T(src.state === 'off' ? 'Éteint' : sa.preset_mode === 'eco' ? 'Eco' : 'Chauffage');
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;
    this.$('#heating-intro').textContent = [p.boiler_name,srcN].filter(Boolean).join(' · ') + ` · ${T('installation en direct')}`;
    const rooms = this.heatRooms(), states = rooms.map(r=>this.heatRoomState(r)), open = states.filter(x=>x.flow).length;
    const row = (k,v) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`;
    const boiler = `<article class="tile boiler${on ? ' heating active' : ''}${this.heatPumpOn() ? ' pumping' : ''}"><span class="label">${icon('fire')}${escapeHTML(p.boiler_name || T('Chaudière'))}</span><div class="card-body">
      ${boilerArt}<span class="big-value">${T(on ? 'Chauffe' : 'En veille')}</span>
      <div class="device-rows">${row(srcN,src && sa.temperature == null ? [this.evoMode(sa) || this.stateText(src),sa.current_temperature != null ? `moy. ${format(sa.current_temperature,'°')}` : ''].filter(Boolean).join(' · ') : `${src ? format(sa.current_temperature,'°') : '—'} → ${src && sa.temperature != null ? format(sa.temperature,'°') : '—'}`)}${row(T('Demande de chaleur'),(()=>{ const n = states.filter(x=>x.wants).length; return n ? `Oui – ${n} ${n > 1 ? 'pièces' : 'pièce'}${on ? ', brûleur en marche' : ', brûleur en pause'}` : on ? 'Non – brûleur en marche (eau chaude ?)' : 'Non – en veille'; })())}${row(T('Circuits actifs'),`${open} / ${rooms.length}`)}${row(T('Circulateur'),T((p.pump && this.row(p.pump) ? this.row(p.pump).state === 'on' : on) ? 'en marche' : 'à l\'arrêt'))}</div></div></article>`;
    const roomTiles = rooms.map((r,i)=>{
      const x = states[i], fl = this.row(r.floor_climate), flOn = Boolean(fl) && available(fl) && fl.state !== 'off';
      const ft = r.floor ? this.reading(r.floor) : fl?.attrs.current_temperature != null ? Number(fl.attrs.current_temperature) : null;
      const hum = this.reading(r.humidity) ?? (x.row?.attrs.current_humidity != null ? Number(x.row.attrs.current_humidity) : null);
      const sub = r.sub ?? (x.main ? p.source_name || T('thermostat principal') : T('radiateur'));
      return `<article class="tile heat-room${x.flow ? ' flow active' : ''}${x.flow && !x.hot ? ' cool' : ''}${x.wants && !x.flow ? ' wait' : ''}"><span class="label">${icon(roomIcon(r.name))}${escapeHTML(r.name)}<small>${escapeHTML(sub)}</small></span><div class="card-body">
        ${available(x.row) ? this.climateBody(x.row) : '<span class="value">—</span>'}
        <span class="heat-note">${escapeHTML(x.note)}${hum != null ? ` · ${T('humidité')} ${format(hum)}%` : ''}</span>
        ${ft != null || fl ? `<span class="floor${flOn ? ' on' : ''}">${icon('thermo')}${T('Chauffage au sol')}${ft != null ? ` ${escapeHTML(format(ft,unit))}` : ''} · ${T(flOn ? 'allumée' : 'arrêt')}</span>` : ''}</div></article>`;
    }).join('') || `<p class="empty">${T('Ajoutez des pièces sous « heating_page → rooms ».')}</p>`;
    const gasKwh = this.row(p.gas_kwh || this.config?.energy_page?.gas_today_kwh), gasCost = this.row(p.gas_cost || this.config?.energy_page?.gas_cost);
    const cur = this.heatCurrent();
    const modes = this.heatModes().map(([k,n,g])=>`<button class="preset${this.heatArm === k ? ' arm' : ''}" data-act="heat-mode" data-mode="${k}" aria-pressed="${cur === k}" ${this.pending.has(`heat:${k}`) ? 'disabled' : ''}>${icon(g)}${T(n)}</button>`).join('');
    const note = this.heatArm ? `${this.heatPlan(this.heatArm)[0]} ${T('Touchez à nouveau pour appliquer.')}` : T('Un mode ne change les thermostats qu\'au second appui.');
    const m = this.heatRunMs != null ? Math.round(this.heatRunMs / 60000) : null;
    const foot = `<div class="heat-foot">
      <article class="tile"><span class="label">${icon('fire')}${T('Gaz aujourd\'hui')}</span><div class="card-body"><span class="big-value">${gasKwh ? escapeHTML(this.stateText(gasKwh)) : '—'}</span>${gasCost ? `<small>${T('coût')} ${escapeHTML(money(gasCost))}</small>` : ''}</div></article>
      <article class="tile"><span class="label">${icon('thermo')}${T('Mode de chauffage')}</span><div class="card-body">${p.modes === false ? `<span class="big-value">${escapeHTML(p.modes_text || T('Planning'))}</span><p class="note-line">${escapeHTML(p.modes_note || '')}</p>` : `<div class="modes">${modes}</div><p class="note-line">${escapeHTML(note)}</p>`}</div></article>
      <article class="tile"><span class="label">${icon('clock')}${T('Fonctionnement de la chaudière aujourd\'hui')}</span><div class="card-body"><span class="big-value">${m == null ? '—' : `${Math.floor(m / 60)} h ${m % 60} min`}</span><small>${T(p.boiler && this.row(p.boiler) ? 'd\'après la chaudière' : 'd\'après la demande des thermostats')}</small></div></article></div>`;
    const top = `<div class="heat-top">${chip('weather',`${T('Extérieur')} ${out != null && Number.isFinite(out) ? format(out,unit) : '—'}`)}${chip('thermo',`${T('Mode du système')}: ${mode}`)}${chip('fire',`${T('Chaudière')}: ${T(on ? 'chauffe' : 'veille')}`)}</div>`;
    this.setHTML('#heating-body',`${top}<div class="heat-grid"><div class="heat-left">${boiler}${this.dhwTile()}</div><div class="heat-rooms">${roomTiles}</div></div>${foot}${(()=>{ const ex = this.heatCfg()?.extra || []; if (!ex.length) return ''; return this.block(this.heatCfg().extra_title || 'Appoints électriques et climatisations','bolt',`<div class="cards heat-extra">${ex.map(d => this.deviceCard(d)).join('')}</div>`); })()}`);
  }
  renderSettings(rooms,rows) {
    const user = this._hass?.user;
    const admin = Boolean(user?.is_admin);
    const online = Boolean(this._hass && this._hass.connected !== false);
    const lights = rows.filter(row=>this.isLight(row)).length;
    const devices = rooms.reduce((n,room)=>n + (room.cfg?.devices?.length || 0),0);
    const here = location.pathname;
    const mode = (key,label,glyph) => `<button class="preset" data-act="theme-mode" data-mode="${key}" aria-pressed="${this.themeMode === key}">${icon(glyph)}${T(label)}</button>`;
    const row = (k,v) => `<div><span>${escapeHTML(T(k))}</span><b>${escapeHTML(v)}</b></div>`;
    const tile = (glyph,title,body) => `<article class="tile"><span class="label">${icon(glyph)}${escapeHTML(T(title))}</span><div class="card-body">${body}</div></article>`;
    const pref = this.langPref();
    const lang = (key,label) => `<button class="preset" data-act="lang-mode" data-mode="${key}" aria-pressed="${pref === key}">${icon(key === 'auto' ? 'settings' : 'spark')}${label}</button>`;
    const screen = tile('sun','Cet écran',`<p class="note-line">${T('Le thème et la langue sont mémorisés sur cet appareil. Les autres écrans gardent leur propre choix.')}</p><div class="modes">${mode('light','Clair','sun')}${mode('dark','Sombre','moon')}${mode('auto','Système','spark')}</div>
      <p class="note-line">${T('Langue')}</p><div class="modes">${lang('auto',T('Comme Home Assistant'))}${lang('fr','Français')}${lang('en','English')}</div>`);
    const dash = tile('rooms','Tableau de bord',`<div class="device-rows">${row('Pièces',String(rooms.length))}${row('Lumières',String(lights))}${row('Appareils',String(devices))}</div>
      <p class="note-line">${T(admin ? 'Les pièces et les appareils se règlent dans la configuration de la carte (liste « rooms »).' : 'Seul un administrateur peut modifier le tableau de bord.')}</p>
      <div class="device-actions">${admin ? `<button class="mini" data-act="ha-nav" data-to="${escapeHTML(here)}?disable_km&edit=1">${icon('arrow')}${T('Modifier le tableau de bord')}</button>` : ''}<button class="mini" data-act="ha-nav" data-to="${escapeHTML(here)}?disable_km">${icon('arrow')}${T('Afficher le menu HA')}</button></div>`);
    const ha = tile('settings','Home Assistant',`<div class="device-rows">${row('Compte',`${user?.name || '—'} · ${T(admin ? 'administrateur' : 'utilisateur')}`)}${row('Connexion',T(online ? 'Connecté' : 'Hors ligne'))}${row('Version de HA',this._hass?.config?.version || '—')}</div>
      <p class="note-line">${T('Les appareils, intégrations, utilisateurs et autres tableaux de bord se gèrent dans Home Assistant.')}</p>
      <div class="device-actions"><button class="mini" data-act="ha-nav" data-to="/config/dashboard">${icon('settings')}${T('Ouvrir les réglages de Home Assistant')}</button></div>`);
    const hidden = this.hiddenTabs();
    const toggles = Object.entries(tabNames).map(([key,name])=>{
      const avail = this.tabAvailable(key), on = avail && !hidden.includes(key);
      return `<div class="f1-row${on ? '' : ' done'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[{rooms:'rooms',climate:'thermo',heating:'fire',openings:'door',ac:'thermo',car:'bolt',network:'wifi',more:'rooms',weather:'weather',energy:'bolt',security:'shield',bins:'bin',f1:'flag'}[key]]}"/></svg><div><b>${escapeHTML(T(name))}</b><small>${T(avail ? (on ? 'affiché dans le menu' : 'masqué') : 'aucune donnée dans Home Assistant')}</small></div>
        <button class="toggle" data-act="tab-toggle" data-tab="${key}" aria-pressed="${on}" aria-label="${T(on ? 'Masquer l\'onglet {n}' : 'Afficher l\'onglet {n}',{n:escapeHTML(T(name))})}" ${!avail ? 'disabled' : ''}>${icon('power')}</button></div>`;
    }).join('');
    const tabs = `<article class="tile wide-tile"><span class="label">${icon('rooms')}${T('Onglets du menu')}</span><div class="card-body"><p class="note-line">${T('Choisissez les onglets affichés sur cet appareil. Le navigateur mémorise le choix, comme le thème. Pour le définir sur tous les appareils, utilisez <code>hidden_tabs</code> dans la configuration de la carte. Maison et Réglages sont toujours affichés.')}</p><div class="tab-toggles">${toggles}</div></div></article>`;
    const eff = this.effective(), m = this.getModel();
    const yaml = `type: custom:jarvis-dashboard\n${toYaml(eff)}`;
    const autoParts = [m.autoRooms && T('pièces'), !this.config?.security_page && !this.config?.security && eff.security_page && T('sécurité'), !this.config?.heating_page && eff.heating_page && T('chauffe')].filter(Boolean);
    const count = eff.rooms.reduce((n,r)=>n + ['lights','climate','media','sensors','cameras'].reduce((k,key)=>k + listOf(r[key]).length,0),0);
    const gen = `<article class="tile wide-tile"><span class="label">${icon('spark')}${T('Configuration prête à l\'emploi')}</span><div class="card-body">
      <p class="note-line">${autoParts.length ? T('La carte a repris ces éléments de vos pièces Home Assistant : {parts} ({rooms}, {ents}). Copiez le YAML et collez-le dans l\'éditeur du tableau de bord (⋮ → Modifier le tableau de bord → ⋮ → Éditeur de configuration) à la place de cette carte, puis renommez et ajoutez des appareils.',{parts:escapeHTML(andList(autoParts)),rooms:plN(eff.rooms.length,'pièce','pièces','pièces'),ents:plN(count,'entité','entités','entités')}) : T('Le tableau de bord utilise votre configuration. Voici ce que la carte en a lu.')}</p>
      <div class="device-actions"><button class="mini" data-act="gen-toggle" aria-pressed="${Boolean(this.showGen)}">${icon('arrow')}${T(this.showGen ? 'Masquer le YAML' : 'Afficher le YAML')}</button><button class="mini" data-act="gen-copy">${icon('spark')}${T('Copier')}</button></div>
      ${this.showGen ? `<pre class="gen-yaml">${escapeHTML(yaml)}</pre>` : ''}</div></article>`;
    this.genYaml = yaml;
    this.setHTML('#settings-body',`<div class="cards">${screen}${dash}${ha}${tabs}${gen}</div>`);
  }
  async copyText(text) {
    try { await navigator.clipboard.writeText(text); this.toast(T('YAML copié dans le presse-papiers')); }
    catch {
      this.showGen = true; this.queue();
      this.toast(T('Le navigateur bloque le presse-papiers. Sélectionnez le YAML ci-dessous et copiez-le à la main.'));
    }
  }
  haNav(path) {
    if (path) location.assign(path);
  }
  fromHash(initial = false) {
    const hash = decodeURIComponent(location.hash.replace(/^#/,''));
    const [head,sub] = hash.split('/');
    let page = pageOfHash[head] ?? (initial ? 'home' : null);
    if (page == null) return;
    let area = '';
    if (page === 'rooms' && sub) { page = 'room'; area = sub; }
    if (page === this.ui.page && area === this.ui.area) return;
    this.playEnter = true;
    Object.assign(this.ui,{page,area,event:null});
    if (!initial) this.render();
  }
  navigate(page,area = '') {
    this.resetTileLight();
    this.playEnter = true;
    Object.assign(this.ui,{page,area,event:null});
    clearTimeout(this.eventTimer);
    const hash = page === 'room' ? `#pieces/${encodeURIComponent(area)}` : pages[page] ? `#${pages[page]}` : '';
    if (location.hash !== hash) history.pushState(null,'',hash || location.pathname + location.search);
    this.render();
    this.scrollToCard();
  }
  scrollToCard() {
    const head = parseFloat(getComputedStyle(this).getPropertyValue('--header-height')) || 0;
    if (this.getBoundingClientRect().top >= head) return;
    this.root.style.scrollMarginTop = `${head}px`;
    this.root.scrollIntoView({block:'start',behavior:'instant'});
  }
  click(ev) {
    const button = ev.target.closest('button');
    if (!button) {
      const card = ev.target.closest('[data-card]');
      if (card) this.openGroup(card.dataset.card);
      return;
    }
    const {go,room,group,index,act,id,step} = button.dataset;
    if (go) go === 'suite' ? this.navigate('room', this.config?.shortcut?.room) : this.navigate(go);
    if (room) this.navigate('room',room);
    if (group) this.openGroup(group);
    if (index != null && this.events[index]) this.showEvent(this.events[index]);
    if (act === 'theme' || act === 'theme-mode') {
      this.themeMode = act === 'theme' ? (this.theme === 'dark' ? 'light' : 'dark') : button.dataset.mode;
      try { localStorage.setItem('aura-domu:theme',this.themeMode); } catch {}
      this.queue();
    }
    if (act === 'lang-mode') {
      try { if (button.dataset.mode === 'auto') localStorage.removeItem('aura-domu:lang'); else localStorage.setItem('aura-domu:lang',button.dataset.mode); } catch {}
      this.applyLang();
      this.queue();
    }
    if (act === 'ha-nav') this.haNav(button.dataset.to);
    if (act === 'heat-mode') void this.heatMode(button.dataset.mode);
    if (act === 'car-act') void this.carAction(Number(button.dataset.i));
    if (act === 'net-act') void this.netRestart(button.dataset.key);
    if (act === 'gx') void this.gxClick(button);
    if (act === 'room-act') void this.roomAct(button);
    if (act === 'car-more') { this.moreView = button.dataset.view; this.navigate('more'); }
    if (act === 'net-filter') { this.netFilter = button.dataset.key; this.queue(); }
    if (act === 'net-node') { this.netNode = this.netNode === button.dataset.key ? null : button.dataset.key; this.queue(); }
    if (act === 'car-tab') { this.carTab = button.dataset.tab; this.queue(); }
    if (act === 'car-gla-refresh') void this.call('gla:refresh','pyscript','gla_stats_update',{},'Home Assistant a refusé la commande.');
    if (act === 'cover') void this.call(id,'cover',button.dataset.cmd,{entity_id:id},'L\'appareil a refusé la commande.');
    if (act === 'cover-group') void this.coverGroup(button.dataset.cgroup,button.dataset.cmd);
    if (act === 'gen-toggle') { this.showGen = !this.showGen; this.queue(); }
    if (act === 'gen-copy') void this.copyText(this.genYaml);
    if (act === 'tab-toggle') this.toggleTab(button.dataset.tab);
    if (act === 'orb') this.ui.event ? this.showEvent(null) : this.showEvent(this.events[0] || {title:T('État de la maison'),text:this.snapshot.brief,kind:'status'});
    if (act === 'power' && this.snapshot.power) this.showEvent({text:T('Consommation actuelle de la maison'),kind:'energy',livePower:true});
    if (act === 'close-event') this.showEvent(null);
    if (act === 'details') this.details(id);
    if (act === 'toggle') void this.toggle(id);
    if (act === 'room') void this.toggleRoom(id,ev);
    if (act === 'all-off') void this.allOff();
    if (act === 'temp') this.stepTemp(id,Number(step));
    if (act === 'scene') void this.activateScene(id);
    if (act === 'press') void this.call(id,'button','press',{entity_id:id},'L\'appareil a refusé la commande.');
    if (act === 'media') void this.call(`${id}:${button.dataset.cmd}`,'media_player',button.dataset.cmd,{entity_id:id},'Le lecteur a refusé la commande.');
    if (act === 'select') void this.call(id,'select','select_option',{entity_id:id,option:button.dataset.option},'Impossible de changer le mode.');
  }
  openGroup(group) { this.navigate({lights:'rooms',climate:'climate',energy:'energy',security:'security'}[group] || 'home'); }
  details(id) {
    if (this.config?.demo) {
      const row = this.row(id);
      if (!row) return;
      this.$('.demo-dialog h2').textContent = row.name;
      this.$('.demo-dialog p').textContent = `${this.stateText(row)} · ${row.id}`;
      this.$('.demo-dialog').showModal();
      return;
    }
    this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));
  }
  async call(key,domain,service,data,error) {
    this.pending.add(key);
    this.queue();
    try { await this._hass.callService(domain,service,data); return true; }
    catch { this.toast(T(error)); return false; }
    finally { this.pending.delete(key); this.queue(); }
  }
  async toggle(id) {
    const entity = this._hass?.states?.[id];
    const domain = id.split('.')[0];
    if (!toggleDomains.has(domain) || !['on','off'].includes(entity?.state) || this.pending.has(id)) return;
    await this.call(id,domain,entity.state === 'on' ? 'turn_off' : 'turn_on',{entity_id:id},'Home Assistant a refusé la commande.');
  }
  async dim(id,pct) {
    if (!id || !Number.isFinite(pct)) return;
    await this.call(id,'light','turn_on',{entity_id:id,brightness_pct:Math.max(1,Math.min(100,Math.round(pct)))},'Impossible de changer la luminosité.');
  }
  async toggleRoom(id,ev) {
    const room = this.getModel().rooms.find(item=>item.id === id);
    const key = `room:${id}`;
    if (!room || this.pending.has(key)) return;
    const lights = this.roomLights(room);
    if (!lights.length) return this.navigate('room',id);
    const turnOn = !lights.some(row=>row.state === 'on');
    const ids = (turnOn ? lights : lights.filter(row=>row.state === 'on')).map(row=>row.id);
    const tile = ev?.target.closest('.room');
    if (turnOn && tile) {
      const box = tile.getBoundingClientRect();
      this.igniteAt = {id,x:Math.round(ev.clientX - box.left),y:Math.round(ev.clientY - box.top)};
      setTimeout(()=>{ if (this.igniteAt?.id === id) this.igniteAt = null; },4000);
    }
    await this.call(key,'homeassistant',turnOn ? 'turn_on' : 'turn_off',{entity_id:ids},`${T(turnOn ? 'Impossible d\'allumer les lumières' : 'Impossible d\'éteindre les lumières')}: ${room.name}.`);
  }
  async allOff() {
    const ids = this.getModel().rows.filter(row=>this.isLight(row) && row.state === 'on').map(row=>row.id);
    if (!ids.length || this.pending.has('all-off')) return;
    if (await this.call('all-off','homeassistant','turn_off',{entity_id:ids},'Impossible d\'éteindre les lumières.')) this.toast(T('{n} éteintes',{n:plN(ids.length,'lumière','lumières','lumières')}));
  }
  stepTemp(id,dir) {
    const entity = this._hass?.states?.[id];
    if (!entity || !dir) return;
    const a = entity.attributes || {};
    const step = a.target_temp_step || (this.tempUnit() === '°F' ? 1 : .5);
    const current = this.targets.get(id)?.value ?? a.temperature;
    if (current == null) return;
    const value = Math.min(a.max_temp ?? 35,Math.max(a.min_temp ?? 7,Math.round((Number(current) + dir * step) / step) * step));
    this.targets.set(id,{value,at:Date.now()});
    this.queue();
    clearTimeout(this.tempTimer);
    this.tempTimer = setTimeout(async ()=>{
      if (!await this.call(`temp:${id}`,'climate','set_temperature',{entity_id:id,temperature:value},'Le thermostat a refusé la température.')) { this.targets.delete(id); this.queue(); }
    },650);
  }
  async activateScene(id) {
    if (this.pending.has(id)) return;
    this.lastPreset = {id,at:Date.now()};
    this.queue();
    await this.call(id,'scene','turn_on',{entity_id:id},'Impossible d\'activer la scène.');
  }
  toast(message) {
    const toast = this.$('.toast');
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(()=>{toast.hidden = true;},3200);
  }
  showEvent(event) {
    this.ui.event = event;
    clearTimeout(this.eventTimer);
    this.queue();
    if (event) this.eventTimer = setTimeout(()=>this.showEvent(null),12000);
  }
  observeEvents(previous,current) {
    const next = [];
    for (const [id,state] of Object.entries(current)) {
      const before = previous[id];
      if (!before || before === state || before.state === state.state || !available(state)) continue;
      const domain = id.split('.')[0];
      const {device_class:deviceClass,friendly_name:name = id} = state.attributes || {};
      const custom = this.config?.event_entities?.[id];
      const detected = domain === 'binary_sensor' && state.state === 'on';
      const priority = (detected && criticalClasses.has(deviceClass)) || domain === 'alarm_control_panel' && state.state === 'triggered';
      const doorbell = (deviceClass === 'doorbell' || /doorbell/.test(fold(id))) && (domain === 'event' || detected);
      const matched = typeof custom?.to === 'string' && fold(state.state) === fold(custom.to);
      const laundry = domain === 'sensor' && /washer|dryer/.test(fold(`${id} ${name}`)) && /(?:^|[_. ])(?:status|state|phase|job_state)(?:[_. ]|$)/.test(fold(`${id} ${name}`)) && /^(finished|complete|completed|program_finished|end|ended)$/.test(fold(state.state));
      if ((!available(before) && !priority && !(domain === 'event' && doorbell)) || (!priority && !doorbell && !matched && !laundry)) continue;
      const at = Date.parse(state.last_changed) || Date.now();
      const laundryTitle = T(/dryer/.test(fold(`${id} ${name}`)) ? 'Séchage terminé' : 'Lavage terminé');
      const title = custom?.title || (doorbell ? T('Sonnette') : laundry ? laundryTitle : name);
      const details = priority ? T('Un capteur a détecté une alarme') : doorbell ? T('On a sonné à la porte') : laundry ? T('Le programme est terminé') : `${name} · ${stl(state.state)}`;
      const kind = priority ? 'alert' : doorbell ? 'bell' : laundry || custom?.kind === 'laundry' ? 'laundry' : custom?.kind === 'energy' ? 'energy' : 'status';
      next.push({title,text:custom?.text || details,at,priority,kind});
    }
    if (!next.length) return;
    next.sort((a,b)=>b.at-a.at);
    this.events = [...next,...this.events].slice(0,24);
    if (this.ui.page === 'home') this.showEvent(next.find(event=>event.priority) || next[0]);
  }
}
console.info('%c JARVIS %c v0.12.1-fr.41 ','background:#e68768;color:#fff;border-radius:3px 0 0 3px','background:#20252a;color:#fff;border-radius:0 3px 3px 0');
if (!customElements.get('jarvis-dashboard')) {
  customElements.define('jarvis-dashboard',AuraDomu);
  window.customCards = window.customCards || [];
  window.customCards.push({type:'jarvis-dashboard',name:'Jarvis',description:'Full-screen dashboard: rooms, climate, heating, weather, energy, security, bins and F1 (English / Polski).'});
}
const NOEL_CSS = `
.nl-page{padding-top:26px}
.nl-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:18px}
.nl-actions{display:flex;gap:10px;flex-wrap:wrap}
.nl-cards{grid-template-columns:repeat(2,minmax(0,1fr))}
.nl-tile{justify-content:flex-start;gap:6px;min-height:300px}
.nl-tile .label{display:flex;align-items:center;gap:8px;width:100%;max-width:none;pointer-events:auto}
.nl-tile .label .toggle{margin-left:auto;width:40px;height:40px;border-radius:50%;display:grid;place-items:center}
.nl-art{width:100%;max-width:300px;height:auto;margin:6px auto 2px;color:var(--symbol);overflow:visible}
.nl-tile.lit .nl-art{color:var(--ink)}
.nl-wire{stroke:var(--symbol);stroke-width:.9;opacity:.55}
.nl-bulb{fill:var(--low);stroke:var(--symbol);stroke-width:.8}
.nl-tile.lit .nl-bulb{stroke:none;animation:nlTwinkle 2.2s ease-in-out infinite}
.nl-tile.lit .nl-c0{fill:var(--hot);filter:drop-shadow(0 0 4px var(--hot))}
.nl-tile.lit .nl-c1{fill:var(--warn);filter:drop-shadow(0 0 4px var(--warn))}
.nl-tile.lit .nl-c2{fill:var(--good);filter:drop-shadow(0 0 4px var(--good))}
.nl-tile.lit .nl-c3{fill:var(--aqua);filter:drop-shadow(0 0 4px var(--aqua))}
.nl-star{fill:transparent}
.nl-tile.lit .nl-star{fill:var(--warn);stroke:var(--warn);filter:drop-shadow(0 0 6px var(--warn))}
.nl-prog ul{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:13.5px}
.nl-prog small{color:var(--muted);font-size:12px;margin-top:8px}
.nl-prog{min-height:0;justify-content:flex-start;align-items:stretch}
.mini.on{color:var(--good)}
@keyframes nlTwinkle{0%,100%{opacity:1}50%{opacity:.45}}
@media (max-width:760px){.nl-cards{grid-template-columns:minmax(0,1fr)}.nl-tile{min-height:0}}
`;
const nlBulbs = (pts, cls = '') => pts.map(([x, y], i) => `<circle class="nl-bulb nl-c${i % 4}${cls}" cx="${x}" cy="${y}" r="3.2" style="animation-delay:${((i * 0.37) % 2.2).toFixed(2)}s"/>`).join('');
const nlLine = (pts) => `<path class="nl-wire" d="M${pts.map(([x, y]) => `${x} ${y}`).join(' L')}"/>`;
function noelArt(kind) {
  const head = `<svg class="nl-art nl-${kind}" viewBox="0 0 200 150" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
  const ground = '<path d="M10 142h180" opacity=".45"/>';
  if (kind === 'tree') {
    const g1 = [[82, 46], [92, 50], [102, 52], [112, 50], [120, 46]], g2 = [[68, 78], [80, 84], [94, 88], [108, 88], [122, 84], [134, 78]], g3 = [[54, 112], [68, 118], [84, 122], [100, 124], [116, 122], [132, 118], [146, 112]];
    return head + ground + `<path d="M100 14 70 52h14L58 86h16l-28 38h108l-28-38h16l-26-34h14z"/><path d="M92 124v18h16v-18"/>
      <path class="nl-star" d="m100 4 3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>
      ${nlLine(g1)}${nlLine(g2)}${nlLine(g3)}${nlBulbs([...g1, ...g2, ...g3])}
      <rect x="118" y="128" width="20" height="14" rx="2" opacity=".6"/><path d="M128 128v14M118 135h20" opacity=".6"/><rect x="60" y="131" width="16" height="11" rx="2" opacity=".6"/></svg>`;
  }
  if (kind === 'buis') {
    const pts = [[70, 74], [84, 62], [100, 58], [116, 62], [130, 74], [124, 90], [108, 98], [92, 98], [76, 90], [86, 78], [100, 74], [114, 80]];
    return head + ground + `<path d="M64 84c-8-18 6-34 18-36 4-12 30-16 38-4 14-2 28 12 22 26 10 10 4 30-12 32-6 10-30 12-38 4-18 2-32-8-28-22z"/>
      <path d="M78 116h44l-6 26H84z"/><path d="M76 116h48" stroke-width="2"/>
      ${nlLine(pts.slice(0, 9))}${nlBulbs(pts)}</svg>`;
  }
  const steps = 'M14 142h28v-14h22v-14h22v-14h22v-14h22v-14h22v-14h34';
  const tread = x => x < 42 ? 142 : Math.max(44, 142 - 14 * (Math.floor((x - 42) / 22) + 1));
  const railY = x => 118 - (x - 20) * 68 / 118;
  const rail = kind === 'rail_top'
    ? { line: [[148, 20], [194, 20]], posts: [152, 162, 172, 182, 192].map(x => `M${x} 20V${tread(x)}`).join(' '), base: '' }
    : { line: [[20, 118], [138, 50]], posts: [30, 52, 74, 96, 118].map(x => `M${x} ${railY(x).toFixed(1)}V${tread(x)}`).join(' '), base: '' };
  const [a, b] = rail.line, n = 9, wrap = Array.from({length: n}, (_, i) => { const t = (i + .5) / n; return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t + (i % 2 ? 5 : -5))]; });
  const other = kind === 'rail_top' ? '<path d="M20 118 138 50" opacity=".35"/>' : '<path d="M148 20h46" opacity=".35"/>';
  return head + ground + `<path d="${steps}" opacity=".75"/>${other}<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke-width="2.4"/><path d="${rail.posts}" opacity=".6"/>${rail.base ? `<path d="${rail.base}" opacity=".5"/>` : ''}
    ${nlLine(wrap)}${nlBulbs(wrap)}</svg>`;
}
class JarvisNoel extends HTMLElement {
  setConfig(config) { this.config = config || {}; this.items = listOf(this.config.items); this.sig = ''; if (this._hass) this.render(); }
  getCardSize() { return 8; }
  set hass(h) { this._hass = h; this.render(); }
  theme() {
    let m = 'auto'; try { m = localStorage.getItem('aura-domu:theme') || 'auto'; } catch {}
    return m === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : m;
  }
  st(id) { return id ? this._hass?.states?.[id] : null; }
  num(id) { const s = this.st(id); return s && Number.isFinite(Number(s.state)) ? Number(s.state) : null; }
  mount() {
    if (this.shadowRoot) return;
    this.attachShadow({mode: 'open'}).innerHTML = `<style>${AURA_CSS}${NOEL_CSS}</style><main class="aura nl-page"><header class="nl-head"><div><h1 class="page-title" id="nl-title"></h1><p class="intro" id="nl-intro"></p></div><div class="nl-actions" id="nl-actions"></div></header><div id="nl-body"></div></main>`;
    this.shadowRoot.addEventListener('click', ev => {
      const b = ev.target.closest('button[data-act]'); if (!b || !this._hass) return;
      const ids = b.dataset.act === 'all' ? this.items.map(i => i.entity) : [b.dataset.id];
      const svc = b.dataset.act === 'auto' ? ['automation', b.dataset.on === '1' ? 'turn_off' : 'turn_on'] : ['light', b.dataset.act === 'all' ? b.dataset.svc : 'toggle'];
      this._hass.callService(svc[0], svc[1], {entity_id: b.dataset.act === 'auto' ? this.config.automation : ids}).catch(() => {});
    });
  }
  render() {
    if (!this._hass || !this.config) return;
    this.mount();
    const rows = this.items.map(it => ({it, s: this.st(it.entity)}));
    const sig = this.theme() + JSON.stringify(rows.map(({it, s}) => [s?.state, s?.attributes?.effect, this.st(it.power)?.state, this.st(it.energy)?.state])) + this.st(this.config.automation)?.state;
    if (sig === this.sig) return;
    this.sig = sig;
    const R = this.shadowRoot, on = rows.filter(r => r.s?.state === 'on').length, total = rows.length;
    R.querySelector('main').dataset.theme = this.theme();
    R.querySelector('#nl-title').textContent = this.config.title || 'Noël';
    const watts = rows.reduce((a, {it}) => a + (this.num(it.power) || 0), 0);
    R.querySelector('#nl-intro').textContent = `${on} sur ${total} allumée${on > 1 ? 's' : ''}${watts > 0 ? ` · ${number.format(Math.round(watts * 10) / 10)} W` : ''}`;
    R.querySelector('#nl-actions').innerHTML = `<button class="mini" data-act="all" data-svc="turn_on">${icon('light')}Tout allumer</button><button class="mini" data-act="all" data-svc="turn_off">${icon('power')}Tout éteindre</button>`;
    const tiles = rows.map(({it, s}) => {
      const lit = s?.state === 'on', ok = s && !['unavailable', 'unknown'].includes(s.state);
      const p = this.num(it.power), e = this.num(it.energy), fx = s?.attributes?.effect, sel = this.st(it.effect_select);
      const lines = [
        p != null && ['Puissance', `${number.format(Math.round(p * 10) / 10)} W`],
        e != null && ['Énergie (compteur)', e < 1 ? `${number.format(Math.round(e * 1000))} Wh` : `${e.toFixed(2).replace('.', ',')} kWh`],
        fx && fx !== 'off' && ['Effet', String(fx).replace(/^\d+\s*/, '')],
        sel && !['unavailable', 'unknown'].includes(sel.state) && ['Mode Twinkly', {movie: 'Film', color: 'Couleur', effect: 'Effet', playlist: 'Playlist', demo: 'Démo', rt: 'Temps réel', off: 'Éteint'}[sel.state] || sel.state],
      ].filter(Boolean);
      return `<article class="tile nl-tile${lit ? ' active lit' : ''}"><span class="label">${icon('light')}${escapeHTML(it.name || s?.attributes?.friendly_name || it.entity)}
        <button class="toggle" data-act="toggle" data-id="${escapeHTML(it.entity)}" aria-pressed="${lit}" aria-label="${lit ? 'Éteindre' : 'Allumer'}" ${ok ? '' : 'disabled'}>${icon('power')}</button></span>
        ${noelArt(it.kind || 'tree')}<span class="big-value">${!ok ? 'Indisponible' : lit ? 'Allumée' : 'Éteinte'}</span>
        ${lines.length ? `<div class="device-rows">${lines.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
    }).join('');
    const a = this.st(this.config.automation), aOn = a?.state === 'on';
    const sched = listOf((this.config.schedule || []).map(t => ({entity: String(t)}))).map(x => `<li>${escapeHTML(x.entity)}</li>`).join('');
    const prog = a ? `<section class="block"><div class="block-head"><h2>${icon('clock')}Programme automatique</h2><button class="mini${aOn ? ' on' : ''}" data-act="auto" data-on="${aOn ? 1 : 0}">${icon('power')}${aOn ? 'Actif' : 'Désactivé'}</button></div>
      <article class="tile nl-prog">${sched ? `<ul>${sched}</ul>` : ''}<small>${escapeHTML(a.attributes?.friendly_name || this.config.automation)}${a.attributes?.last_triggered ? ` · dernier déclenchement ${new Intl.DateTimeFormat('fr-BE', {weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'}).format(new Date(a.attributes.last_triggered))}` : ''}</small></article></section>` : '';
    R.querySelector('#nl-body').innerHTML = `<div class="cards nl-cards">${tiles}</div>${prog}`;
  }
}
if (!customElements.get('jarvis-noel')) {
  customElements.define('jarvis-noel', JarvisNoel);
  window.customCards = window.customCards || [];
  window.customCards.push({type: 'jarvis-noel', name: 'Jarvis · Noël', description: 'Lumières de Noël (sapin, buis, rambardes) dans le style Jarvis.'});
}
