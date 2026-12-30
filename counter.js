// Visitor counter (GoatCounter, no cookies). Counts page visits, first play of each song, and quiet links.
(function(){
if(!/(^|\.)gregcressler\.com$/.test(location.hostname))return;
var wait=[],seen={};
function send(){if(window.goatcounter&&window.goatcounter.count)while(wait.length)window.goatcounter.count(wait.shift())}
function event(path,title){wait.push({path:path,title:title,event:true});send()}
document.addEventListener('play',function(e){
var f=(e.target.currentSrc||e.target.src||'').split('/').pop().replace(/\.mp3.*$/,'').replace(/^\d+-/,'');
if(!f||seen[f])return;seen[f]=1;event('song-'+f,'Played: '+f.replace(/-/g,' '))},true);
function link(){var h=location.hash.slice(1);if(window.DOORS&&window.DOORS[h])event('link-'+h,'Quiet link: '+h)}
addEventListener('DOMContentLoaded',link);addEventListener('hashchange',link);
var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://gregcressler.goatcounter.com/count';s.onload=send;document.head.append(s);
})();
