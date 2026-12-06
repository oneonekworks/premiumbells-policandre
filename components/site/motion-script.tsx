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
// - the hero figures ([data-roll], roll-number.tsx) count up from 0 once half
//   of the row is in the window (fast, then slowing; each digit that changes
//   rises 0.22em as it fades in; 1.7s, figures 150ms apart); each figure also
//   rises in. During the home intro they wait for it (1.25s). Reduced motion: none.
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
var rio=new IntersectionObserver(function(entries){
entries.forEach(function(e){if(!e.isIntersecting)return;rio.unobserve(e.target);
var wait=e.target.closest('[data-intro]')&&!h.hasAttribute('data-intro-seen')&&performance.now()<1500?1250-performance.now():0;
(e.target.__pbRoll||[]).forEach(function(x){play(x[0],Math.max(0,wait)+x[1])})})
},{threshold:0.5});
function ticks(value,place){
// The figure counts 0 → value at eased times (fast, then slowing; the last count at 82%). This digit
// changes where its place changes; each new digit rises 0.22em and fades in. Keyframes on ::before content.
var at=function(n){return 0.82*(1-Math.pow(1-n/value,0.7))},dig=function(n){return Math.floor(n/place)%10};
var f=[{offset:0,content:'"0"',transform:'none',opacity:1}],changes=[];
for(var n=1;n<=value;n++)if(dig(n)!==dig(n-1))changes.push(n);
changes.forEach(function(n,k){var t=at(n),next=k<changes.length-1?at(changes[k+1]):1,last=k===changes.length-1;
var land=Math.min(t+(last?0.18:Math.min(0.75*(next-t),0.1)),1);
f.push({offset:Math.max(t-0.0005,f[f.length-1].offset),content:'"'+dig(n-1)+'"',transform:'none',opacity:1});
f.push({offset:t,content:'"'+dig(n)+'"',transform:'translateY(0.22em)',opacity:0.2,easing:ease});
f.push({offset:land,content:'"'+dig(n)+'"',transform:'none',opacity:1})});
if(f[f.length-1].offset<1)f.push({offset:1,content:f[f.length-1].content,transform:'none',opacity:1});
return f}
function roll(dl){if(seen.has(dl)||reduce)return;seen.add(dl);var list=[];
Array.prototype.forEach.call(dl.children,function(row,i){
var a=row.animate([{opacity:0,transform:'translateY('+rise+'px)'},{opacity:1,transform:'none'}],{duration:dur,easing:ease,fill:'backwards'});a.pause();pending.add(a);list.push([a,i*150]);
var ds=row.querySelectorAll('.roll-digit'),value=0;
Array.prototype.forEach.call(ds,function(dg){value=value*10+(+dg.getAttribute('data-d')||0)});
Array.prototype.forEach.call(ds,function(dg,j){
var place=Math.pow(10,ds.length-1-j);if(!value||value<place)return;
var b=dg.animate(ticks(value,place),{duration:1700,fill:'backwards',pseudoElement:'::before'});
b.pause();pending.add(b);list.push([b,i*150])})});
dl.__pbRoll=list;rio.observe(dl)}
new MutationObserver(function(list){list.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;
if(n.matches('[data-roll]'))roll(n);var r=n.querySelectorAll('[data-roll]');for(var i=0;i<r.length;i++)roll(r[i])})})}).observe(h,{childList:true,subtree:true});
addEventListener('beforeprint',function(){pending.forEach(function(a){a.finish()});pending.clear()});
}catch(e){if(pending)pending.forEach(function(a){a.finish()})}
})();`;

/** Render first in <body>. */
export function MotionScript() {
  return <script dangerouslySetInnerHTML={{__html: script}} />;
}
