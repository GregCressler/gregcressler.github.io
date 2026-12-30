(function(){
var $=function(i){return document.getElementById(i)},a=$('heal'),bar=$('bar'),seek=$('seek'),list=[],i=0,name='',from=null,drag=false;
function src(k,x){return SONGS[k].d+(x==='mp3'?'/audio/':'/art/')+k+'.'+x}
function others(){document.querySelectorAll('audio').forEach(function(x){if(x!==a)x.pause()})}
function paint(){var on=!a.paused;$('bgo').textContent=on?'Pause':'Play';
document.querySelectorAll('[data-song]').forEach(function(b){var me=from&&from.contains(b)&&b.dataset.song===list[i];b.classList.toggle('cur',!!me);if(me)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
document.querySelectorAll('[data-play]').forEach(function(b){var me=from===b.closest('[data-list]');b.classList.toggle('on',me&&on);b.querySelector('span').textContent=me&&on?'Pause':me?'Keep playing':b.dataset.play})}
function load(n){i=n;var k=list[i],s=SONGS[k];a.src=src(k,'mp3');$('bart').src=src(k,'jpg');$('btitle').textContent=s.t;
$('bwhere').textContent=name+', '+(i+1)+' of '+list.length;seek.value=0;$('bprev').disabled=i===0;$('bnext').disabled=i===list.length-1;
bar.hidden=false;document.body.classList.add('hasbar');fit();if(!sheet.hidden)lyrics(k);
if('mediaSession' in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:s.t,artist:'Greg Cressler',album:name,artwork:[{src:$('bart').src}]})}
function play(){others();var p=a.play();if(p)p.catch(function(e){if(e.name!=='AbortError')paint()})}
function go(n){if(n<0||n>=list.length)return;load(n);play()}
function start(box,k){from=box;name=box.dataset.list;list=[].map.call(box.querySelectorAll('[data-song]'),function(b){return b.dataset.song});go(k?list.indexOf(k):0)}
function toggle(){a.paused?play():a.pause()}
document.addEventListener('click',function(e){
var b=e.target.closest('[data-play],[data-song]');if(!b)return;var box=b.closest('[data-list]');
if(b.dataset.song){if(from===box&&list[i]===b.dataset.song)toggle();else start(box,b.dataset.song)}
else if(from===box&&a.src)toggle();else start(box)});
$('bgo').onclick=toggle;$('bnext').onclick=function(){go(i+1)};$('bprev').onclick=function(){go(i-1)};
$('bx').onclick=function(){a.pause();bar.hidden=true;document.body.classList.remove('hasbar');from=null;a.removeAttribute('src');hide();fit();paint()};
a.addEventListener('play',function(){$('bwhere').textContent=name+', '+(i+1)+' of '+list.length;paint()});a.addEventListener('pause',paint);
a.addEventListener('ended',function(){if(i<list.length-1)go(i+1);else{load(0);paint();$('bwhere').textContent='That was the last one. Thanks for sitting with me.'}});
a.addEventListener('error',function(){if(a.getAttribute('src'))$('bwhere').textContent="This one didn't load. Try Next, or press Play again."});
a.addEventListener('timeupdate',function(){if(!drag&&a.duration)seek.value=a.currentTime/a.duration*1000});
seek.addEventListener('input',function(){drag=true});seek.addEventListener('change',function(){if(a.duration)a.currentTime=seek.value/1000*a.duration;drag=false});
document.querySelectorAll('audio').forEach(function(x){if(x!==a)x.addEventListener('play',function(){a.pause()})});
if('mediaSession' in navigator)try{navigator.mediaSession.setActionHandler('nexttrack',function(){go(i+1)});navigator.mediaSession.setActionHandler('previoustrack',function(){go(i-1)})}catch(e){}
// Lyrics. The words live in one place each: the album pages, or the boom box for singles.
var pages={},sheet=$('sheet'),shown='';
function page(d){return pages[d]||(pages[d]=fetch(d+'/index.html').then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){return new DOMParser().parseFromString(t,'text/html')}).catch(function(e){delete pages[d];throw e}))}
function words(k){return SONGS[k].d==='singles'?Promise.resolve(document.querySelector('[data-ly="'+k+'"]')):page(SONGS[k].d).then(function(p){return p.getElementById('ly-'+k)})}
function fit(){document.documentElement.style.setProperty('--barh',(bar.hidden?0:bar.offsetHeight)+'px')}
function marks(){var o=!sheet.hidden;$('blyr').setAttribute('aria-expanded',o&&shown===list[i]);$('walklyr').setAttribute('aria-expanded',o&&shown==='beautiful-prison')}
function lyrics(k){shown=k;$('stitle').textContent=SONGS[k].t;var box=$('swords');box.textContent='';sheet.hidden=false;sheet.scrollTop=0;fit();marks();
words(k).then(function(w){if(shown!==k)return;box.textContent='';w.querySelectorAll('p').forEach(function(p){box.append(document.importNode(p,true))})})
.catch(function(){if(shown===k)box.textContent="The words didn't load. Close this and try again."})}
function hide(){sheet.hidden=true;shown='';marks()}
$('blyr').onclick=function(){!sheet.hidden&&shown===list[i]?hide():lyrics(list[i])};
$('walklyr').onclick=function(){!sheet.hidden&&shown==='beautiful-prison'?hide():lyrics('beautiful-prison')};
$('sx').onclick=hide;addEventListener('keydown',function(e){if(e.key==='Escape'&&!sheet.hidden)hide()});addEventListener('resize',fit);
function door(){var tag=DOORS[location.hash.slice(1)],box=$('foryou');if(!tag)return;
var ol=box.querySelector('ol');ol.textContent='';
Object.keys(SONGS).filter(function(k){return SONGS[k].tags.indexOf(tag)>-1}).forEach(function(k){
var li=document.createElement('li'),b=document.createElement('button'),im=document.createElement('img'),s=document.createElement('span');
b.type='button';b.className='tile';b.dataset.song=k;im.src=src(k,'jpg');im.alt='';s.textContent=SONGS[k].t;b.append(im,s);li.append(b);ol.append(li)});
box.hidden=false;$('healing').scrollIntoView()}
addEventListener('hashchange',door);door();
})();
