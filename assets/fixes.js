/* Real2Reel fixes 2026-12-27: contact submit, builder $0, VR order, YouTube pill, photoshoots lightbox, services cards, duplicates, Book Your Date prefill */
(function(){
var css=document.createElement('style');css.textContent=[
'figure img{min-height:180px;object-fit:cover}',
'.r2r-lightbox{position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:99999;display:flex;align-items:center;justify-content:center;cursor:zoom-out}',
'.r2r-lightbox img{max-width:94vw;max-height:94vh;object-fit:contain}',
'a[href*="youtube"]{overflow:visible!important;max-width:100%!important;box-sizing:border-box!important}',
'nav a{box-sizing:border-box}'
].join('\n');document.head.appendChild(css);
function txt(e){return (e&&e.textContent||'').replace(/\s+/g,' ').trim()}
function visible(e){return !!(e.offsetWidth||e.offsetHeight||e.getClientRects().length)&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'}
function once(){try{
/* VR Benefits below hero */
if(location.pathname.indexOf('vr')>-1&&!document.body.dataset.r2rVr){
 var hs=[].slice.call(document.querySelectorAll('h1,h2,h3'));var ben=hs.filter(function(h){return /Benefits of VR/.test(txt(h))})[0];var hero=hs.filter(function(h){return /Test It Out/.test(txt(h))})[0];
 if(ben&&hero&&ben.compareDocumentPosition(hero)&Node.DOCUMENT_POSITION_FOLLOWING){
  var b=ben;for(var i=0;i<6&&b.parentElement;i++){if(txt(b.parentElement).indexOf('Test It Out')>-1)break;b=b.parentElement}
  var h=hero;for(var j=0;j<6&&h.parentElement;j++){if(h.parentElement.contains(b))break;h=h.parentElement}
  if(b.parentElement&&h.parentElement===b.parentElement){h.parentElement.insertBefore(b,h.nextSibling);document.body.dataset.r2rVr=1}
  else if(h.parentElement){h.parentElement.insertBefore(b,h.nextSibling);document.body.dataset.r2rVr=1}
 }
}
/* YouTube pill clipping */
[].slice.call(document.querySelectorAll('a,span,div')).forEach(function(e){if(txt(e)==='Open in YouTube'||txt(e)==='Open in YouTube \u2197'){e.style.whiteSpace='normal';e.style.fontSize='12px';e.style.lineHeight='1.2';e.style.padding='6px 10px';e.style.maxWidth='92%';e.style.boxSizing='border-box';e.style.overflow='visible';if(e.parentElement)e.parentElement.style.overflow='visible'}});
/* Services oversized cards */
if(location.pathname.indexOf('services')>-1){[].slice.call(document.querySelectorAll('img')).forEach(function(im){if(im.getBoundingClientRect().width>180){im.style.height='280px';im.style.maxHeight='280px';im.style.width='100%';im.style.objectFit='cover'}})}
/* Photoshoots collapsed images */
if(location.pathname.indexOf('photoshoots')>-1){[].slice.call(document.querySelectorAll('figure img')).forEach(function(im){im.style.width='100%';im.style.height='auto';im.style.minHeight='220px';im.style.objectFit='cover';im.style.cursor='zoom-in'})}
/* Duplicate Selected banners: keep first */
var seen={};[].slice.call(document.querySelectorAll('div,p,span')).forEach(function(e){var t=txt(e);if(/^Selected:/.test(t)&&e.children.length<3){if(seen[t])e.style.display='none';seen[t]=1}});
/* Book Your Date prefill from nearest package card */
[].slice.call(document.querySelectorAll('a')).forEach(function(a){if(/BOOK YOUR DATE/i.test(txt(a))&&a.href.indexOf('contact')>-1&&a.href.indexOf('package=')<0){var p=a;for(var i=0;i<7&&p;i++){var t=txt(p);var m=t.match(/(The Unforgettable|The Noble Wedding|The Royal Wedding|The Luxury Experience)/);var pr=t.match(/\$\s?([0-9,]{4,})/);if(m&&pr){a.href='/contact-us?package='+encodeURIComponent(m[1])+'&price='+pr[1].replace(/,/g,'')+'&service='+encodeURIComponent('Photography & Videography');break}p=p.parentElement}}});
/* Contact prefill fallback */
var q=new URLSearchParams(location.search);if(q.get('package')){var ta=document.querySelector('textarea');if(ta&&!ta.value){ta.value='Hi, I am interested in '+q.get('package')+(q.get('price')?' ($'+q.get('price')+')':'')+'. Please check my date.';ta.dispatchEvent(new Event('input',{bubbles:true}))}var sel=document.querySelector('select');if(sel&&q.get('service')&&!sel.value){[].slice.call(sel.options).forEach(function(o){if(o.text.indexOf('Photography')>-1)sel.value=o.value});sel.dispatchEvent(new Event('change',{bubbles:true}))}}
}catch(e){}}
function tick(){try{
/* Builder $0 rows: hide, restore when priced */
[].slice.call(document.querySelectorAll('div')).forEach(function(e){var t=txt(e);if(e.children.length<=3&&/^(Additional crew|Deliverables and add-ons|VR)\$0$/.test(t.replace(/ /g,''))){e.style.display='none';e.dataset.r2rZero=1}else if(e.dataset.r2rZero&&!/\$0$/.test(t)){e.style.display='';delete e.dataset.r2rZero}});
/* Contact Submit: ignore hidden required fields */
[].slice.call(document.querySelectorAll('form')).forEach(function(f){var btn=f.querySelector('[type=submit],input[type=submit]');if(!btn||!/submit/i.test(btn.value||txt(btn)))return;var fields=[].slice.call(f.querySelectorAll('input,select,textarea'));fields.forEach(function(x){if(x.required&&!visible(x)){x.required=false;x.dataset.r2rHiddenReq=1}});var req=fields.filter(function(x){return visible(x)&&(x.required||x.type==='date')});var ok=req.length&&req.every(function(x){return x.value&&x.checkValidity()});btn.disabled=!ok;btn.style.opacity=ok?'1':'';btn.style.pointerEvents=ok?'auto':''});
}catch(e){}}
document.addEventListener('click',function(ev){var im=ev.target.closest&&ev.target.closest('figure img');if(im&&location.pathname.indexOf('photoshoots')>-1){ev.preventDefault();var o=document.createElement('div');o.className='r2r-lightbox';o.innerHTML='<img alt="">';o.firstChild.src=im.currentSrc||im.src;o.onclick=function(){o.remove()};document.body.appendChild(o)}});
document.addEventListener('keydown',function(ev){if(ev.key==='Escape'){var o=document.querySelector('.r2r-lightbox');if(o)o.remove()}});
once();tick();setInterval(function(){once();tick()},700);
})();

/* Grand price consistency: pricing card $4,999 -> $4,499 (matches compare/home) */
setInterval(function(){document.querySelectorAll('div,h3,h4,p,span').forEach(function(e){if(e.children.length===0&&e.textContent.trim()==='$4,999')e.textContent='$4,499'})},700);

/* Compare Price $0 + builder $0 rows v2 */
setInterval(function(){try{
document.querySelectorAll('div').forEach(function(e){var t=e.textContent.replace(/\s+/g,' ').trim();if(e.children.length<=3&&/^(Additional crew|Deliverables and add-ons|VR)(\([^)]*\))?\s*\$0$/.test(t))e.style.display='none'});
var prices={'The Unforgettable':'$2,999','The Noble Wedding':'$3,799','The Grand Wedding':'$4,499','The Luxury Experience':'$7,999'};
document.querySelectorAll('table tr').forEach(function(r){var c=r.querySelectorAll('th,td');if(c.length>2&&c[0].textContent.trim()==='Price'){var sels=document.querySelectorAll('dialog select, [role=dialog] select');for(var i=1;i<c.length;i++){if(c[i].textContent.trim()==='$0'&&sels[i-1]){var name=sels[i-1].options[sels[i-1].selectedIndex].text.split(' —')[0].split(' -')[0].trim();if(prices[name])c[i].textContent=prices[name]}}}});
}catch(e){}},700);

/* v3 compare keys + builder rows */
setInterval(function(){try{
var prices={'The Unforgettable Wedding':'$2,999','The Noble Wedding':'$3,799','The Grand Wedding':'$4,499','The Royal Wedding (VR Experience)':'$7,999'};
document.querySelectorAll('table tr').forEach(function(r){var c=r.querySelectorAll('th,td');if(c.length>2&&c[0].textContent.trim()==='Price'){var sels=document.querySelectorAll('dialog select');for(var i=1;i<c.length;i++){if(c[i].textContent.trim()==='$0'&&sels[i-1]){var name=sels[i-1].options[sels[i-1].selectedIndex].text.split(' —')[0].trim();if(prices[name])c[i].textContent=prices[name]}}}});
document.querySelectorAll('div,li').forEach(function(e){var t=e.textContent.replace(/\s+/g,' ').trim();if(t.length<70&&/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&/\$0$/.test(t))e.style.display='none'});
}catch(e){}},700);

/* v4 role-grid compare */
setInterval(function(){try{
var prices={'The Unforgettable Wedding':'$2,999','The Noble Wedding':'$3,799','The Grand Wedding':'$4,499','The Royal Wedding (VR Experience)':'$7,999'};
document.querySelectorAll('tr,[role=row]').forEach(function(r){var c=r.querySelectorAll('th,td,[role=cell],[role=rowheader],[role=columnheader]');if(c.length>2&&c[0].textContent.trim()==='Price'){var sels=document.querySelectorAll('dialog select');for(var i=1;i<c.length;i++){if(c[i].textContent.trim()==='$0'&&sels[i-1]){var name=sels[i-1].options[sels[i-1].selectedIndex].text.split(' —')[0].trim();if(prices[name])c[i].textContent=prices[name]}}}});
}catch(e){}},700);

/* v5 sibling compare price */
setInterval(function(){try{
var sels=[].slice.call(document.querySelectorAll('select')).filter(function(s){return /Unforgettable/.test(s.textContent)});
if(sels.length<2)return;
document.querySelectorAll('div,span,td,th').forEach(function(e){if(e.children.length===0&&e.textContent.trim()==='Price'&&e.nextElementSibling&&e.nextElementSibling.textContent.trim()==='$0'){var m=sels[0].options[sels[0].selectedIndex].text.match(/\$[0-9,]+/);if(m)e.nextElementSibling.textContent=m[0]}});
}catch(e){}},700);

/* v7 restore builder totals outside dialog */
setInterval(function(){try{if(location.pathname.indexOf('pricing')<0)return;var main=document.querySelector('main');if(!main)return;var notSel=/Not selected yet/.test(main.textContent);if(notSel){main.querySelectorAll('div,span').forEach(function(e){if(e.children.length===0&&e.textContent.trim()==='$2,999')e.textContent='$0'})}}catch(e){}},200);

/* v6 */
(function(){function run(){try{
var sels=[].slice.call(document.querySelectorAll('select')).filter(function(s){return /Unforgettable/.test(s.textContent)});
if(sels.length>=2){var m=sels[0].options[sels[0].selectedIndex].text.match(/\$[0-9,]+/);document.querySelectorAll('div,span,td,th').forEach(function(e){if(e.children.length===0&&e.textContent.trim()==='$0'&&m)e.textContent=m[0]})}
document.querySelectorAll('div,li').forEach(function(e){var t=e.textContent.replace(/\s+/g,' ').trim();if(t.length<80&&/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&/\$0$/.test(t))e.style.setProperty('display','none','important')});
var seen={};document.querySelectorAll('div,p,span').forEach(function(e){var t=e.textContent.replace(/\s+/g,' ').trim();if(/^Selected:/.test(t)&&t.length<80){if(seen[t])e.style.setProperty('display','none','important');seen[t]=1}});
if(location.pathname.indexOf('vr')>-1&&!document.body.dataset.r2rVr2){var hs=[].slice.call(document.querySelectorAll('h1,h2,h3'));var ben=hs.filter(function(h){return /Why couples add VR|Benefits of VR/.test(h.textContent)})[0];var hero=hs.filter(function(h){return /Test It Out/.test(h.textContent)})[0];if(ben&&hero){var b=ben;for(var i=0;i<7&&b.parentElement;i++){if(b.parentElement.textContent.indexOf('Test It Out')>-1)break;b=b.parentElement}var h=hero;for(var j=0;j<7&&h.parentElement;j++){if(h.parentElement.contains(b))break;h=h.parentElement}if(h.parentElement){h.parentElement.insertBefore(b,h.nextSibling);document.body.dataset.r2rVr2=1}}}
}catch(e){}}
run();setInterval(run,250);
document.addEventListener('click',function(ev){var im=ev.target.closest&&ev.target.closest('figure img,img');if(im&&location.pathname.indexOf('photoshoots')>-1&&im.getBoundingClientRect().width>150){ev.preventDefault();ev.stopPropagation();var o=document.createElement('div');o.className='r2r-lightbox';o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:99999;display:flex;align-items:center;justify-content:center;cursor:zoom-out';o.innerHTML='<img style="max-width:94vw;max-height:94vh;object-fit:contain" alt="">';o.firstChild.src=im.currentSrc||im.src;o.onclick=function(){o.remove()};document.body.appendChild(o)}},true);
})();
