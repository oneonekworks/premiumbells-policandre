// The site's entrance motion (docs/design: "quiet entrance everywhere"). An
// inline script, first in <body>, so it sees every element before it is
// painted and runs before (and without) React hydration:
// - section kickers and titles, the lead under a title, break-out cards and
//   anything marked [data-reveal] rise 14px (10px on phones) and fade in once
//   as they enter the window; elements that enter together follow each other
//   by 60ms (at most six steps). data-reveal="fade" only fades.
// - photos in cards and work tiles, and [data-settle] frames, settle from
//   1.04 to 1 (scale only, so the photo is never hidden).
// - members of a [data-reveal-group] wait for the group to enter and play at
//   their own data-reveal-delay (the home map: country by country), once a
//   third of the group is in the window.
// The hidden start is a paused Web Animation, not a class or style: React sees
// no changed attribute, nothing is hidden without this script, the animation
// ends on the element's own styles (hover lifts keep working), and printing
// finishes everything. Reduced motion: fades only, no settle. Dialogs (the
// project panel, lightboxes, menus) keep their own motion and are skipped.
// It also marks <html data-intro-seen> when the home intro already played in
// this tab session (home-intro in globals.css).
//
// Why not CSS scroll-driven animations (animation-timeline: view())? They
// follow the scroll position, so content scrolled back past the bottom edge
// would hide again; each element here plays once, in time.

const script = `(function(){
var d=document,h=d.documentElement;
try{if(sessionStorage.getItem('pb-intro'))h.setAttribute('data-intro-seen','')}catch(e){}
if(!window.IntersectionObserver||!window.MutationObserver||!Element.prototype.animate)return;
try{
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,phone=matchMedia('(max-width: 47.99rem)').matches;
var ease='cubic-bezier(0.22, 0.61, 0.36, 1)',rise=phone?10:14,dur=reduce?400:phone?600:700,step=phone?40:60,maxStep=phone?3:5;
var RISE='main [data-reveal],main .kicker,main h2,main h2+p,main .bo';
var SETTLE='main .bo .ph img,main [data-settle] img,main .ww-tile img';
var SKIP='[data-intro],[data-reveal-skip],dialog';
var seen=new WeakSet(),pending=new Set(),groups=new Map();
var gio=new IntersectionObserver(function(entries){
entries.forEach(function(e){if(!e.isIntersecting)return;gio.unobserve(e.target);
var members=groups.get(e.target)||[];groups.delete(e.target);
members.forEach(function(a){play(a,+(a.effect.target.getAttribute('data-reveal-delay')||0))})});
},{threshold:0.3});
var io=new IntersectionObserver(function(entries){
var batch=[];
entries.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);batch.push(e)});
batch.sort(function(a,b){return a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left});
var i=0;batch.forEach(function(e){var a=e.target.__pbReveal;if(!a)return;
if(a.__settle)play(a,0);else play(a,Math.min(i++,maxStep)*step)});
},{rootMargin:'0px 0px -6% 0px'});
function play(a,delay){pending.delete(a);a.effect.updateTiming({delay:delay});a.play()}
function prepare(el,settle){
if(seen.has(el)||el.closest(SKIP))return;
if(settle&&reduce)return;
if(!settle){var up=el.parentElement&&el.parentElement.closest(RISE);if(up&&up.closest('main'))return}
seen.add(el);
var fade=reduce||el.getAttribute('data-reveal')==='fade'||el instanceof SVGElement;
var frames=settle?[{transform:'scale(1.04)'},{transform:'none'}]:fade?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'translateY('+rise+'px)'},{opacity:1,transform:'none'}];
var a=el.animate(frames,{duration:settle?1100:dur,easing:ease,fill:'backwards'});
a.pause();a.__settle=settle;el.__pbReveal=a;pending.add(a);
var group=el.closest('[data-reveal-group]');
if(group&&el.hasAttribute('data-reveal-delay')){var m=groups.get(group);if(!m){m=[];groups.set(group,m);gio.observe(group)}m.push(a)}
else io.observe(el)}
function scan(node){if(node.nodeType!==1)return;
if(node.matches(RISE))prepare(node,false);if(node.matches(SETTLE))prepare(node,true);
var r=node.querySelectorAll(RISE),s=node.querySelectorAll(SETTLE),i;
for(i=0;i<r.length;i++)prepare(r[i],false);for(i=0;i<s.length;i++)prepare(s[i],true)}
new MutationObserver(function(list){list.forEach(function(m){m.addedNodes.forEach(scan)})}).observe(h,{childList:true,subtree:true});
scan(h);
addEventListener('beforeprint',function(){pending.forEach(function(a){a.finish()});pending.clear()});
}catch(e){if(pending)pending.forEach(function(a){a.finish()})}
})();`;

/** Render first in <body>. */
export function MotionScript() {
  return <script dangerouslySetInnerHTML={{__html: script}} />;
}
