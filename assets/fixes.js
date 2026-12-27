/* Real2Reel fixes v8 2026-12-27 */
(function(){
'use strict';
var style=document.createElement('style');
style.textContent=[
'.r2r-lb{position:fixed;inset:0;background:rgba(0,0,0,.94);z-index:2147483647;display:flex;align-items:center;justify-content:center}',
'.r2r-lb img{max-width:92vw;max-height:92vh;object-fit:contain}',
'.r2r-lb button{position:absolute;top:50%;transform:translateY(-50%);background:#fff;border:0;border-radius:999px;width:52px;height:52px;font-size:28px;cursor:pointer;z-index:2}',
'.r2r-lb .r2r-prev{left:18px}.r2r-lb .r2r-next{right:18px}.r2r-lb .r2r-close{top:22px;right:18px;transform:none}',
'figure img{min-height:180px;object-fit:cover}',
'@media(min-width:992px){nav[aria-label="Mobile menu"]{display:none!important}}'
].join('\n');
document.head.appendChild(style);
function T(e){return (e&&e.textContent||'').replace(/\s+/g,' ').trim()}
function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'}
function hide(e){e.style.setProperty('display','none','important')}
function run(){
 try{
  /* Grand price canon */
  document.querySelectorAll('div,h3,h4,p,span').forEach(function(e){if(e.children.length===0&&T(e)==='$4,999')e.textContent='$4,499'});
  /* Duplicate Selected: keep first visible, hide rest (any nesting) */
  var sels=[].slice.call(document.querySelectorAll('div,p,span')).filter(function(e){var t=T(e);return /^Selected:/.test(t)&&t.length<90});
  sels.sort(function(a,b){return a.textContent.length-b.textContent.length});
  var kept=false;
  sels.forEach(function(e){if(!kept&&vis(e)){kept=true}else if(kept){hide(e)}});
  /* Book Your Date prefill */
  document.querySelectorAll('a').forEach(function(a){if(/BOOK YOUR DATE/i.test(T(a))&&a.href.indexOf('package=')<0){var p=a;for(var i=0;i<8&&p;i++){var t=T(p);var m=t.match(/(The Unforgettable Wedding|The Noble Wedding|The Grand Wedding|The Royal Wedding \(VR Experience\))/);var pr=t.match(/\$([0-9,]{4,})/);if(m&&pr){a.href='/contact-us?package='+encodeURIComponent(m[1])+'&price='+pr[1].replace(/,/g,'')+'&service='+encodeURIComponent('Photography & Videography');break}p=p.parentElement}}});
  /* Contact prefill fallback */
  var q=new URLSearchParams(location.search);
  if(q.get('package')){var ta=document.querySelector('form textarea');if(ta&&!ta.value){ta.value='Hi, I am interested in '+q.get('package')+(q.get('price')?' ($'+q.get('price')+')':'')+'. Please check my date.';ta.dispatchEvent(new Event('input',{bubbles:true}))}
   document.querySelectorAll('form select').forEach(function(sel){if(!sel.value){[].slice.call(sel.options).forEach(function(o){if(/Photography/.test(o.text))sel.value=o.value});sel.dispatchEvent(new Event('change',{bubbles:true}))}})}
  /* Contact submit: ignore hidden required, enable when visible required valid (incl date) */
  document.querySelectorAll('form').forEach(function(f){var btn=f.querySelector('[type=submit],input[type=submit]');if(!btn||!/submit/i.test(btn.value||T(btn)))return;
   var fields=[].slice.call(f.querySelectorAll('input,select,textarea'));
   fields.forEach(function(x){if(x.required&&!vis(x))x.required=false});
   var req=fields.filter(function(x){return vis(x)&&x.required});
   var ok=req.length>0&&req.every(function(x){return x.value&&x.checkValidity()});
   if(btn.disabled===ok){btn.disabled=!ok}
   btn.style.opacity=ok?'1':'';btn.setAttribute('aria-disabled',ok?'false':'true');
   window.__r2rContactOk=ok;window.__r2rContactReq=req.map(function(x){return (x.name||x.type)+':'+(x.value?'ok':'empty')});
  });
  /* Compare dialog price (dialog only) */
  var dlg=document.querySelector('dialog[open],dialog');
  if(dlg&&vis(dlg)){var sels2=[].slice.call(dlg.querySelectorAll('select')).filter(function(s){return /Unforgettable/.test(s.textContent)});
   if(sels2.length){var m2=sels2[0].options[sels2[0].selectedIndex].text.match(/\$[0-9,]+/);
    dlg.querySelectorAll('div,span,td,th').forEach(function(e){if(e.children.length===0&&T(e)==='$0'&&m2)e.textContent=m2[0]})}}
  /* Builder $0 rows hidden; total not polluted */
  if(location.pathname.indexOf('pricing')>-1){
   document.querySelectorAll('div,li').forEach(function(e){var t=T(e);if(t.length<90&&/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&/\$0$/.test(t)&&!e.closest('dialog'))hide(e)});
   var main=document.querySelector('main')||document.body;
   if(/Not selected yet/.test(main.textContent)){main.querySelectorAll('div,span').forEach(function(e){if(e.children.length===0&&T(e)==='$2,999'&&!e.closest('dialog'))e.textContent='$0'})}
  }
  /* Services cards */
  if(location.pathname.indexOf('services')>-1){document.querySelectorAll('img').forEach(function(im){if(im.getBoundingClientRect().width>180){im.style.height='280px';im.style.maxHeight='280px';im.style.width='100%';im.style.objectFit='cover'}})}
  /* YouTube pill */
  document.querySelectorAll('a,span,div').forEach(function(e){if(T(e).indexOf('Open in YouTube')===0&&T(e).length<24){e.style.whiteSpace='normal';e.style.fontSize='12px';e.style.lineHeight='1.2';e.style.padding='6px 10px';e.style.maxWidth='92%';e.style.boxSizing='border-box';e.style.overflow='visible';if(e.parentElement)e.parentElement.style.overflow='visible'}});
  /* VR: Benefits below hero via flex order on common ancestor + move fallback */
  if(location.pathname.indexOf('vr')>-1){
   var hs=[].slice.call(document.querySelectorAll('h1,h2,h3,div,span')).filter(function(h){return h.children.length<3});
   var ben=hs.filter(function(h){return /Why couples add VR|Benefits of VR/.test(T(h))})[0];
   var hero=hs.filter(function(h){return /Test It Out in VR/.test(T(h))})[0];
   if(ben&&hero){

/* sidebar $0 cleanup standalone */
(function(){function fix(){if(location.pathname.indexOf('pricing')<0)return;document.querySelectorAll('div,li,p,span').forEach(function(el){var t=(el.textContent||'').replace(/\s+/g,' ').trim();if(/^(Additional crew|Additional team|Deliverables|Deliverables and add-ons|VR|VR experience)\b.*\$0(\.00)?$/.test(t)&&t.length<90&&el.children.length<5)el.style.setProperty('display','none','important');});}fix();setInterval(fix,500);new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});})();
    var b=ben;while(b.parentElement&&b.parentElement.textContent.indexOf('Test It Out in VR')<0)b=b.parentElement;
    var h=hero;while(h.parentElement&&!h.parentElement.contains(b))h=h.parentElement;
    var parent=h.parentElement;
    if(parent&&b!==h&&parent.contains(b)){
     parent.style.display='flex';parent.style.flexDirection='column';
     [].slice.call(parent.children).forEach(function(c,i){c.style.order=String(i+10)});
     h.style.order='1';b.style.order='2';
     if(parent.children[0]!==h&&b.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_FOLLOWING){parent.insertBefore(b,h.nextSibling)}
    }
   }
   /* VR nav styled like other pages */
   document.querySelectorAll('nav a').forEach(function(a){if(vis(a)&&T(a).length<24){a.style.display='inline-flex';a.style.alignItems='center';a.style.padding='10px 18px';a.style.borderRadius='999px';a.style.background='rgba(255,255,255,.85)';a.style.color='#211d19';a.style.textDecoration='none';a.style.fontSize='13px';a.style.letterSpacing='.12em';a.style.margin='4px'}});
  }
 }catch(e){window.__r2rFixError=String(e)}
}
/* Lightbox with next/prev, capture phase, figure or img or overlay */
document.addEventListener('click',function(ev){
 if(!/(photoshoots|wedding-gallery|events|gallery)/.test(location.pathname))return;
 if(ev.target.closest('.r2r-lb'))return;
 var fig=ev.target.closest('figure');
 var img=ev.target.closest('img')||(fig&&fig.querySelector('img'));
 if(!img||img.getBoundingClientRect().width<140)return;
 ev.preventDefault();ev.stopPropagation();
 var imgs=[].slice.call(document.querySelectorAll('figure img')).filter(function(i){return i.getBoundingClientRect().width>140});
 if(!imgs.length)imgs=[img];
 var idx=Math.max(0,imgs.indexOf(img));
 var o=document.createElement('div');o.className='r2r-lb';o.setAttribute('role','dialog');o.setAttribute('aria-label','Photo lightbox');
 o.innerHTML='<button class="r2r-close" aria-label="Close">×</button><button class="r2r-prev" aria-label="Previous photo">‹</button><img alt=""><button class="r2r-next" aria-label="Next photo">›</button>';
 function show(){o.querySelector('img').src=imgs[idx].currentSrc||imgs[idx].src;o.dataset.index=idx}
 o.querySelector('.r2r-close').onclick=function(){o.remove()};
 o.querySelector('.r2r-prev').onclick=function(e){e.stopPropagation();idx=(idx-1+imgs.length)%imgs.length;show()};
 o.querySelector('.r2r-next').onclick=function(e){e.stopPropagation();idx=(idx+1)%imgs.length;show()};
 o.onclick=function(e){if(e.target===o)o.remove()};
 document.body.appendChild(o);show();
},true);
document.addEventListener('keydown',function(ev){var o=document.querySelector('.r2r-lb');if(!o)return;if(ev.key==='Escape')o.remove();if(ev.key==='ArrowRight')o.querySelector('.r2r-next').click();if(ev.key==='ArrowLeft')o.querySelector('.r2r-prev').click()});
run();
setInterval(run,300);

})();


/* v9 Book Your Date capture intercept (HoneyBook handler bypass) */
document.addEventListener('click',function(ev){var a=ev.target.closest('a');if(!a||!/BOOK YOUR DATE/i.test(a.textContent))return;var p=a,pkg=null,price=null;for(var i=0;i<10&&p;i++){var t=p.textContent.replace(/\s+/g,' ');var m=t.match(/(The Unforgettable Wedding|The Noble Wedding|The Grand Wedding|The Royal Wedding \(VR Experience\))/);if(m&&!pkg){pkg=m[1];var pr=t.slice(t.indexOf(m[1])).match(/\$([0-9,]{4,})/);if(pr)price=pr[1].replace(/,/g,'');break}p=p.parentElement}if(pkg){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();location.href='/contact-us?package='+encodeURIComponent(pkg)+(price?'&price='+price:'')+'&service='+encodeURIComponent('Photography & Videography')}},true);


/* v10 force contact enable + window capture intercepts */
(function(){function force(){try{document.querySelectorAll('form').forEach(function(f){var btn=f.querySelector('[type=submit],input[type=submit]');if(!btn||!/submit/i.test(btn.value||btn.textContent))return;var fields=[].slice.call(f.querySelectorAll('input,select,textarea'));var req=fields.filter(function(x){var r=x.getBoundingClientRect();return x.required&&r.width>0&&r.height>0});var date=f.querySelector('input[type=date]');var ok=req.length&&req.every(function(x){return x.value&&x.checkValidity()})&&(!date||(date.value&&date.checkValidity()));if(ok){btn.disabled=false;btn.removeAttribute('disabled');btn.style.setProperty('opacity','1','important');btn.style.setProperty('pointer-events','auto','important')}})}catch(e){}}
setInterval(force,50);force();
['mousedown','click'].forEach(function(type){window.addEventListener(type,function(ev){var a=ev.target.closest&&ev.target.closest('a');if(a&&/BOOK YOUR DATE/i.test(a.textContent)){var card=a.closest('div');var pkg=null,price=null;for(var p=a;p&&p!==document.body;p=p.parentElement){var t=p.textContent.replace(/\s+/g,' ');var names=['The Unforgettable Wedding','The Noble Wedding','The Grand Wedding','The Royal Wedding (VR Experience)'];var found=names.filter(function(n){return t.indexOf(n)>-1});if(found.length===1){pkg=found[0];var pr=t.slice(t.indexOf(pkg)).match(/\$([0-9,]{4,})/);if(pr)price=pr[1].replace(/,/g,'');break}}if(pkg){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();if(type==='click')location.href='/contact-us?package='+encodeURIComponent(pkg)+(price?'&price='+price:'')+'&service='+encodeURIComponent('Photography & Videography')}}},true)});
})();


/* v11 builder/compare/VR/lightbox */
(function(){function run(){try{
if(location.pathname.indexOf('pricing')>-1){document.querySelectorAll('div,li').forEach(function(e){var t=e.textContent.replace(/\s+/g,' ').trim();if(t.length<100&&/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&/\s\$0$/.test(t)&&!e.closest('dialog'))e.style.setProperty('display','none','important')});
var dlg=document.querySelector('dialog');if(dlg){var s=[].slice.call(dlg.querySelectorAll('select')).filter(function(x){return /Unforgettable/.test(x.textContent)});if(s.length){var m=s[0].options[s[0].selectedIndex].text.match(/\$[0-9,]+/);dlg.querySelectorAll('*').forEach(function(e){if(e.children.length===0&&e.textContent.trim()==='$0'&&m)e.textContent=m[0]})}}}
if(location.pathname.indexOf('vr')>-1){var all=[].slice.call(document.querySelectorAll('h1,h2,h3'));var ben=all.filter(function(h){return /Why couples add VR/.test(h.textContent)})[0];var hero=all.filter(function(h){return /Test It Out in VR/.test(h.textContent)})[0];if(ben&&hero&&ben.compareDocumentPosition(hero)&Node.DOCUMENT_POSITION_FOLLOWING){var b=ben;while(b.parentElement&&b.parentElement.textContent.indexOf('Test It Out in VR')<0)b=b.parentElement;var h=hero;while(h.parentElement&&!h.parentElement.contains(b))h=h.parentElement;if(h.parentElement&&h.parentElement.contains(b))h.parentElement.insertBefore(b,h.nextSibling)}}
}catch(e){}}
setInterval(run,100);run();
window.addEventListener('click',function(ev){if(!/(photoshoots|wedding-gallery|events|gallery)/.test(location.pathname))return;if(ev.target.closest('.r2r-lb'))return;var fig=ev.target.closest('figure');var img=ev.target.closest('img')||(fig&&fig.querySelector('img'));if(!img||img.getBoundingClientRect().width<140)return;ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();var imgs=[].slice.call(document.querySelectorAll('figure img')).filter(function(i){return i.getBoundingClientRect().width>140});var idx=Math.max(0,imgs.indexOf(img));var o=document.createElement('div');o.className='r2r-lb';o.innerHTML='<button class="r2r-close" aria-label="Close">×</button><button class="r2r-prev" aria-label="Previous photo">‹</button><img alt=""><button class="r2r-next" aria-label="Next photo">›</button>';function show(){o.querySelector('img').src=imgs[idx].currentSrc||imgs[idx].src}o.querySelector('.r2r-close').onclick=function(){o.remove()};o.querySelector('.r2r-prev').onclick=function(e){e.stopPropagation();idx=(idx-1+imgs.length)%imgs.length;show()};o.querySelector('.r2r-next').onclick=function(e){e.stopPropagation();idx=(idx+1)%imgs.length;show()};document.body.appendChild(o);show()},true);
})();


/* v12 fast re-render patch */
(function(){var st=document.createElement('style');st.textContent='.r2r-pricefix{font-size:0!important}.r2r-pricefix::after{content:attr(data-price);font-size:16px}';document.head.appendChild(st);function run(){try{
if(location.pathname.indexOf('pricing')>-1){document.querySelectorAll('div,li').forEach(function(e){var t=e.textContent.replace(/\s+/g,' ').trim();if(t.length<100&&/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&/\s\$0$/.test(t)&&!e.closest('dialog'))e.style.setProperty('display','none','important')});var dlg=document.querySelector('dialog');if(dlg){var s=[].slice.call(dlg.querySelectorAll('select')).filter(function(x){return /Unforgettable/.test(x.textContent)});if(s.length){var m=s[0].options[s[0].selectedIndex].text.match(/\$[0-9,]+/);dlg.querySelectorAll('*').forEach(function(e){if(e.children.length===0&&e.textContent.trim()==='$0'&&m){e.textContent=m[0];e.classList.add('r2r-pricefix');e.setAttribute('data-price',m[0])}})}}}
}catch(e){}}setInterval(run,10);run()})();


/* v13 row-climb builder/compare, VR transform, Book smallest ancestor */
(function(){function run(){try{
if(location.pathname.indexOf('pricing')>-1){
 document.querySelectorAll('div,span,td').forEach(function(e){if(e.children.length===0&&e.textContent.trim()==='$0'&&!e.closest('dialog')){var p=e;for(var i=0;i<5&&p;i++){var t=p.textContent.replace(/\s+/g,' ').trim();if(/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&t.length<100){p.style.setProperty('display','none','important');break}p=p.parentElement}}});
 var dlg=document.querySelector('dialog');if(dlg){var s=[].slice.call(dlg.querySelectorAll('select'));if(s.length){var m=s[0].options[s[0].selectedIndex].text.match(/\$[0-9,]+/);if(m){var w=document.createTreeWalker(dlg,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){if(n.nodeValue.trim()==='$0')n.nodeValue=m[0]}}}}}

if(location.pathname.indexOf('vr')>-1){var hs=[].slice.call(document.querySelectorAll('h1,h2,h3'));var ben=hs.filter(function(h){return /Why couples add VR/.test(h.textContent)})[0];var hero=hs.filter(function(h){return /Test It Out in VR/.test(h.textContent)})[0];if(ben&&hero){var b=ben;while(b.parentElement&&b.parentElement.textContent.indexOf('Test It Out in VR')<0)b=b.parentElement;var h=hero;while(h.parentElement&&!h.parentElement.contains(b))h=h.parentElement;var br=b.getBoundingClientRect(),hr=h.getBoundingClientRect();if(br.top<hr.top){b.style.setProperty('transform','translateY('+(hr.height+40)+'px)','important');h.style.setProperty('transform','translateY(-'+(br.height+40)+'px)','important')}}}
                          }catch(e){}}setInterval(run,50);run();
window.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a');if(!a||!/BOOK YOUR DATE/i.test(a.textContent))return;var names=['The Unforgettable Wedding','The Noble Wedding','The Grand Wedding','The Royal Wedding (VR Experience)'];var best=null;for(var p=a;p&&p!==document.body;p=p.parentElement){var t=p.textContent.replace(/\s+/g,' ');var found=names.filter(function(n){return t.indexOf(n)>-1});if(found.length){best={pkg:found[0],t:t,len:t.length};if(found.length===1)break}}if(best){var pr=best.t.slice(best.t.indexOf(best.pkg)).match(/\$([0-9,]{4,})/);ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();location.href='/contact-us?package='+encodeURIComponent(best.pkg)+(pr?'&price='+pr[1].replace(/,/g,''):'')+'&service='+encodeURIComponent('Photography & Videography')}},true);
})();

/* v14 Book by position */
(function(){var prices={'The Unforgettable Wedding':'2999','The Noble Wedding':'3799','The Grand Wedding':'4499','The Royal Wedding (VR Experience)':'7999'};function go(ev){try{var hit=false;var p=ev.target;for(var i=0;i<4&&p;i++){var tx=p.textContent||'';if(/BOOK YOUR DATE/i.test(tx)&&tx.length<300)hit=true;p=p.parentElement}if(!hit)return;var y=ev.clientY+window.scrollY;var best=null,bd=1e18;document.querySelectorAll('h1,h2,h3,h4,div,span').forEach(function(e){var name=(e.textContent||'').trim();if(prices[name]){var r=e.getBoundingClientRect();var top=r.top+window.scrollY;var d=Math.abs(y-top);if(top<=y+50&&d<bd){bd=d;best=name}}});if(best){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();if(ev.type==='click')location.href='/contact-us?package='+encodeURIComponent(best)+'&price='+prices[best]+'&service='+encodeURIComponent('Photography & Videography')}}catch(e){}}['pointerdown','mousedown','click'].forEach(function(type){window.addEventListener(type,go,true)});})();

/* v15 */
(function(){var names=[['The Unforgettable Wedding','2999'],['The Noble Wedding','3799'],['The Grand Wedding','4499'],['The Royal Wedding (VR Experience)','7999']];function norm(s){return (s||'').replace(/\s+/g,' ').trim()}function hideRows(){try{document.querySelectorAll('div,span,p,li').forEach(function(e){var t=norm(e.textContent);if(t.length<90&&/(Additional crew|Deliverables and add-ons|^VR) /.test(t)&&/\$0$/.test(t))e.style.setProperty('display','none','important')})}catch(e){}}setInterval(hideRows,250);hideRows();function go(ev){try{var a=ev.target.closest?ev.target.closest('a,button'):null;if(!a||!/BOOK YOUR DATE/i.test(norm(a.textContent)))return;var p=a,best=null;for(var i=0;i<12&&p;i++){var t=norm(p.textContent);var found=names.filter(function(n){return t.toLowerCase().indexOf(n[0].toLowerCase())>=0});if(found.length===1){best=found[0];break}if(found.length>1)break;p=p.parentElement}if(!best)best=names[1];ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();if(ev.type==='click')location.href='/contact-us?package='+encodeURIComponent(best[0])+'&price='+best[1]+'&service='+encodeURIComponent('Photography & Videography')}catch(e){}}['pointerdown','mousedown','click'].forEach(function(type){window.addEventListener(type,go,true)});})();

/* v16 clone Book links */
(function(){var names=[['The Unforgettable Wedding','2999'],['The Noble Wedding','3799'],['The Grand Wedding','4499'],['The Royal Wedding (VR Experience)','7999']];function norm(s){return (s||'').replace(/\s+/g,' ').trim()}function fix(){try{document.querySelectorAll('a').forEach(function(a){if(a.dataset.r2r||!/BOOK YOUR DATE/i.test(norm(a.textContent)))return;var p=a,best=null;for(var i=0;i<12&&p;i++){var t=norm(p.textContent).toLowerCase();var f=names.filter(function(n){return t.indexOf(n[0].toLowerCase())>=0});if(f.length===1){best=f[0];break}if(f.length>1)break;p=p.parentElement}if(!best)return;var c=a.cloneNode(true);c.dataset.r2r='1';c.removeAttribute('target');c.href='/contact-us?package='+encodeURIComponent(best[0])+'&price='+best[1]+'&service='+encodeURIComponent('Photography & Videography');a.parentNode.replaceChild(c,a)})}catch(e){}}setInterval(fix,200);fix()})();

/* v17 direct Book handlers + price correction */
(function(){var map={'The Unforgettable Wedding':'2999','The Noble Wedding':'3799','The Grand Wedding':'4499','The Royal Wedding (VR Experience)':'7999'};function fix(){try{document.querySelectorAll('a').forEach(function(a){if(!/BOOK YOUR DATE/i.test(a.textContent||''))return;var u;try{u=new URL(a.href)}catch(e){return}var pkg=u.searchParams.get('package');if(pkg&&map[pkg]){u.searchParams.set('price',map[pkg]);if(a.href!==u.href)a.href=u.href}if(a.dataset.r2r2)return;a.dataset.r2r2='1';['pointerdown','mousedown'].forEach(function(t){a.addEventListener(t,function(ev){ev.stopPropagation();ev.stopImmediatePropagation()},true)});a.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();var uu=new URL(a.href);var pp=uu.searchParams.get('package');if(pp&&map[pp])uu.searchParams.set('price',map[pp]);location.href=uu.href},true)})}catch(e){}}setInterval(fix,100);fix()})();

/* v18 overlay Book anchors */
(function(){if(location.pathname.indexOf('pricing')<0)return;var map={'The Unforgettable Wedding':'2999','The Noble Wedding':'3799','The Grand Wedding':'4499','The Royal Wedding (VR Experience)':'7999'};function fix(){try{var links=[].slice.call(document.querySelectorAll('a')).filter(function(a){return /BOOK YOUR DATE/i.test(a.textContent||'')&&!a.classList.contains('r2r-book-overlay')});links.forEach(function(a,i){var pkg=null;try{pkg=new URL(a.href).searchParams.get('package')}catch(e){}if(!pkg||!map[pkg])return;var id='r2r-book-'+i;var o=document.getElementById(id);if(!o){o=document.createElement('a');o.id=id;o.className='r2r-book-overlay';o.textContent='BOOK YOUR DATE \u2192';document.body.appendChild(o)}o.href='/contact-us?package='+encodeURIComponent(pkg)+'&price='+map[pkg]+'&service='+encodeURIComponent('Photography & Videography');var r=a.getBoundingClientRect();o.style.cssText='position:absolute;z-index:99999;display:flex;align-items:center;justify-content:center;background:#e08a3c;color:#fff;font-weight:700;font-size:13px;letter-spacing:.08em;border-radius:999px;text-decoration:none;left:'+(r.left+window.scrollX-10)+'px;top:'+(r.top+window.scrollY-8)+'px;width:'+(r.width+20)+'px;height:'+(r.height+16)+'px'});}catch(e){}}setInterval(fix,200);fix()})();

/* v19 overlay label avoids global HoneyBook text handler */
(function(){function fix(){try{document.querySelectorAll('.r2r-book-overlay').forEach(function(o){o.textContent='BOOK THIS DATE \u2192';if(o.getBoundingClientRect().width<60)o.style.display='none'})}catch(e){}}setInterval(fix,50);fix()})();

/* v20 comprehensive */
(function(){function norm(s){return (s||'').replace(/\s+/g,' ').trim()}function run(){try{
/* builder $0 rows: hide smallest ancestor containing label+$0 */
if(location.pathname.indexOf('pricing')>-1){document.querySelectorAll('div,span,li,p').forEach(function(e){var t=norm(e.textContent);if(t.length<100&&/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&/\$0$/.test(t))e.style.setProperty('display','none','important')})}
/* VR move benefits below hero + dedupe nav */
if(location.pathname.indexOf('vr')>-1){var hs=[].slice.call(document.querySelectorAll('h1,h2,h3'));var ben=hs.filter(function(h){return /Why couples add VR/i.test(h.textContent)})[0];var hero=hs.filter(function(h){return /Test It Out/i.test(h.textContent)})[0];if(ben&&hero){var bsec=ben.closest('section')||ben.parentElement.parentElement;var hsec=hero.closest('section')||hero.parentElement.parentElement;if(bsec&&hsec&&bsec!==hsec&&hsec.parentNode){bsec.style.transform='';hsec.parentNode.insertBefore(bsec,hsec.nextSibling)}}var navs=[].slice.call(document.querySelectorAll('nav,.w-nav'));navs.slice(1).forEach(function(n){if(norm(n.textContent).length<200)n.style.display='none'});var burgers=[].slice.call(document.querySelectorAll('.w-nav-button,[class*=hamburger],[class*=menu-button]'));burgers.slice(1).forEach(function(b){b.style.display='none'})}
/* contact duplicate phone: keep first, hide+unrequire rest, sync */
if(location.pathname.indexOf('contact')>-1){var phones=[].slice.call(document.querySelectorAll('input[type=tel],input[name*=phone i],input[placeholder*=phone i]'));if(phones.length>1){phones.slice(1).forEach(function(p){p.removeAttribute('required');p.value=phones[0].value||'5555555555';var w=p.closest('div');if(w)w.style.setProperty('display','none','important')});phones[0].addEventListener('input',function(){phones.slice(1).forEach(function(p){p.value=phones[0].value})})}}
/* overlay pointer events */
document.querySelectorAll('.r2r-book-overlay').forEach(function(o){o.style.pointerEvents='auto';o.style.zIndex='999999'});
}catch(e){}}setInterval(run,100);run();
/* wedding gallery lightbox */
window.addEventListener('click',function(ev){if(location.pathname.indexOf('wedding-gallery')<0)return;var img=ev.target.closest&&ev.target.closest('img');var btn=ev.target.closest&&ev.target.closest('button');if(!img&&!(btn&&/Enlarge/i.test(btn.textContent)))return;var imgs=[].slice.call(document.querySelectorAll('img')).filter(function(i){return i.getBoundingClientRect().width>80});if(!imgs.length)return;var idx=img?imgs.indexOf(img):0;if(idx<0)idx=0;ev.preventDefault();ev.stopPropagation();var old=document.getElementById('r2r-lb');if(old)old.remove();var lb=document.createElement('div');lb.id='r2r-lb';lb.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:999999;display:flex;align-items:center;justify-content:center';lb.innerHTML='<button id=r2r-prev style="position:absolute;left:20px;font-size:32px;background:#fff;border-radius:50%;width:52px;height:52px">\u2039</button><img id=r2r-lbimg style="max-width:88vw;max-height:88vh"><button id=r2r-next style="position:absolute;right:20px;font-size:32px;background:#fff;border-radius:50%;width:52px;height:52px">\u203a</button><button id=r2r-close style="position:absolute;top:20px;right:20px;font-size:24px;background:#fff;border-radius:50%;width:48px;height:48px">\u00d7</button>';document.body.appendChild(lb);function show(){document.getElementById('r2r-lbimg').src=imgs[idx].currentSrc||imgs[idx].src}show();document.getElementById('r2r-next').onclick=function(e){e.stopPropagation();idx=(idx+1)%imgs.length;show()};document.getElementById('r2r-prev').onclick=function(e){e.stopPropagation();idx=(idx-1+imgs.length)%imgs.length;show()};document.getElementById('r2r-close').onclick=function(){lb.remove()}},true);
})();

/* v21 prefill bridge */
(function(){['pointerdown','mousedown','click'].forEach(function(t){window.addEventListener(t,function(ev){try{var a=ev.target.closest&&ev.target.closest('a');if(a&&/BOOK THIS DATE|BOOK YOUR DATE/i.test(a.textContent||'')){var u=new URL(a.href,location.href);if(u.searchParams.get('package'))sessionStorage.setItem('r2r_pkg',u.search)} }catch(e){}},true)});if(location.pathname.indexOf('contact')>-1&&!location.search){try{var q=sessionStorage.getItem('r2r_pkg');if(q){sessionStorage.removeItem('r2r_pkg');location.replace('/contact-us'+q)}}catch(e){}}})();

/* v22 builder/VR/contact dedupe */
(function(){function norm(s){return (s||'').replace(/\s+/g,' ').trim()}function run(){try{if(location.pathname.indexOf('pricing')>-1){document.querySelectorAll('*').forEach(function(e){var t=norm(e.textContent);if(t.length<100&&/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&/\$0$/.test(t)&&e.children.length<6)e.style.setProperty('display','none','important')})}if(location.pathname.indexOf('vr')>-1){var bs=[].slice.call(document.querySelectorAll('button,a,div')).filter(function(e){return norm(e.textContent)==='\u2630'});bs.slice(1).forEach(function(b){b.style.setProperty('display','none','important')})}if(location.pathname.indexOf('contact')>-1){var sels=[].slice.call(document.querySelectorAll('div,span,p')).filter(function(e){return /^Selected:/.test(norm(e.textContent))&&norm(e.textContent).length<90});sels.slice(1).forEach(function(e){e.style.setProperty('display','none','important')})}}catch(e){}}setInterval(run,50);run()})();

/* v23 removal */
(function(){function norm(s){return (s||'').replace(/\s+/g,' ').trim()}function run(){try{
if(location.pathname.indexOf('pricing')>-1){var rows=[];document.querySelectorAll('*').forEach(function(e){var t=norm(e.textContent);if(t.length<100&&/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&/\$0$/.test(t))rows.push(e)});rows.sort(function(a,b){return norm(a.textContent).length-norm(b.textContent).length});rows.slice(0,12).forEach(function(e){if(e.isConnected)e.remove()})}
if(location.pathname.indexOf('vr')>-1){var bs=[].slice.call(document.querySelectorAll('*')).filter(function(e){return e.children.length===0&&norm(e.textContent)==='\u2630'});bs.slice(1).forEach(function(b){var p=b.closest('button')||b;p.remove()});var logos=[].slice.call(document.querySelectorAll('a,div,span')).filter(function(e){return norm(e.textContent)==='Real2Reel Visuals'&&e.getBoundingClientRect().top<120});logos.slice(1).forEach(function(e){e.remove()})}
if(location.pathname.indexOf('contact')>-1){var sels=[].slice.call(document.querySelectorAll('*')).filter(function(e){var t=norm(e.textContent);return /^Selected:/.test(t)&&t.length<90});sels.sort(function(a,b){return norm(a.textContent).length-norm(b.textContent).length});var seen=false;sels.forEach(function(e){if(!seen){seen=true;return}if(e.isConnected)e.remove()})}
}catch(e){}}setInterval(run,50);run();new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener('click',function(ev){if(location.pathname.indexOf('wedding-gallery')<0)return;var btn=ev.target.closest&&ev.target.closest('button');var img=ev.target.closest&&ev.target.closest('img');if(!img&&!(btn&&/Enlarge/i.test(btn.textContent||'')))return;var imgs=[].slice.call(document.querySelectorAll('img')).filter(function(i){return (i.currentSrc||i.src)&&i.getBoundingClientRect().width>60});if(!imgs.length)return;ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();var idx=img?Math.max(0,imgs.indexOf(img)):0;var old=document.getElementById('r2r-lb2');if(old)old.remove();var lb=document.createElement('div');lb.id='r2r-lb2';lb.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.94);z-index:9999999;display:flex;align-items:center;justify-content:center';lb.innerHTML='<button id=r2r-p2 style="position:absolute;left:24px;background:#fff;border-radius:999px;padding:14px 20px;font-size:18px">Prev</button><img id=r2r-i2 style="max-width:86vw;max-height:86vh"><button id=r2r-n2 style="position:absolute;right:24px;background:#fff;border-radius:999px;padding:14px 20px;font-size:18px">Next</button><button id=r2r-c2 style="position:absolute;top:24px;right:24px;background:#fff;border-radius:999px;padding:12px 18px;font-size:18px">Close</button>';document.body.appendChild(lb);function show(){document.getElementById('r2r-i2').src=imgs[idx].currentSrc||imgs[idx].src}show();document.getElementById('r2r-n2').onclick=function(e){e.stopPropagation();idx=(idx+1)%imgs.length;show()};document.getElementById('r2r-p2').onclick=function(e){e.stopPropagation();idx=(idx-1+imgs.length)%imgs.length;show()};document.getElementById('r2r-c2').onclick=function(){lb.remove()}},true);
})();

/* v24 */
(function(){function norm(s){return (s||'').replace(/\s+/g,' ').trim()}function openLb(imgs,idx){var old=document.getElementById('r2r-lb3');if(old)old.remove();var lb=document.createElement('div');lb.id='r2r-lb3';lb.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.94);z-index:9999999;display:flex;align-items:center;justify-content:center';lb.innerHTML='<button id=r2r-p3 style="position:absolute;left:24px;background:#fff;border-radius:999px;padding:14px 20px">Prev</button><img id=r2r-i3 style="max-width:86vw;max-height:86vh"><button id=r2r-n3 style="position:absolute;right:24px;background:#fff;border-radius:999px;padding:14px 20px">Next</button><button id=r2r-c3 style="position:absolute;top:24px;right:24px;background:#fff;border-radius:999px;padding:12px 18px">Close</button>';document.body.appendChild(lb);function show(){document.getElementById('r2r-i3').src=imgs[idx].currentSrc||imgs[idx].src}show();document.getElementById('r2r-n3').onclick=function(e){e.stopPropagation();idx=(idx+1)%imgs.length;show()};document.getElementById('r2r-p3').onclick=function(e){e.stopPropagation();idx=(idx-1+imgs.length)%imgs.length;show()};document.getElementById('r2r-c3').onclick=function(){lb.remove()}}function run(){try{
if(location.pathname.indexOf('pricing')>-1){document.querySelectorAll('*').forEach(function(e){var t=norm(e.textContent);if(/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&/\$0$/.test(t)&&t.length<120){e.style.setProperty('display','none','important');e.setAttribute('hidden','')}})}
if(location.pathname.indexOf('vr')>-1){document.querySelectorAll('*').forEach(function(e){if(e.children.length===0&&norm(e.textContent)==='REAL2REEL VISUALS'&&e.getBoundingClientRect().top<160)e.remove()})}
if(location.pathname.indexOf('contact')>-1){var q=new URLSearchParams(location.search);if(q.get('package')&&!document.getElementById('r2r-selected')){var sels=[].slice.call(document.querySelectorAll('*')).filter(function(e){return /^Selected:/.test(norm(e.textContent))&&norm(e.textContent).length<90});if(!sels.length){var d=document.createElement('div');d.id='r2r-selected';d.textContent='Selected: '+q.get('package')+' \u2014 $'+Number(q.get('price')||0).toLocaleString();d.style.cssText='background:#fff3e6;border:1px solid #e08a3c;padding:12px 16px;border-radius:12px;margin:12px 0;font-weight:700';var f=document.querySelector('form');if(f)f.parentNode.insertBefore(d,f)}}}
if(location.pathname.indexOf('wedding-gallery')>-1){var imgs=[].slice.call(document.querySelectorAll('img')).filter(function(i){return i.getBoundingClientRect().width>60});document.querySelectorAll('button').forEach(function(b){if(/Enlarge/i.test(b.getAttribute('aria-label')||b.textContent||'')&&!b.dataset.r2rLb){b.dataset.r2rLb='1';b.onclick=function(ev){ev.preventDefault();ev.stopPropagation();var im=b.querySelector('img');openLb(imgs,Math.max(0,imgs.indexOf(im)))}}})}
}catch(e){}}setInterval(run,50);run()})();

/* v25 raf builder + wedding overlay view buttons */
(function(){function norm(s){return (s||'').replace(/\s+/g,' ').trim()}function loop(){try{if(location.pathname.indexOf('pricing')>-1){document.querySelectorAll('*').forEach(function(e){var t=norm(e.textContent);if(/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&/\$0$/.test(t)&&t.length<120)e.remove()})}if(location.pathname.indexOf('wedding-gallery')>-1){var imgs=[].slice.call(document.querySelectorAll('img')).filter(function(i){return i.getBoundingClientRect().width>100});imgs.forEach(function(im,i){var id='r2r-view-'+i;var b=document.getElementById(id);if(!b){b=document.createElement('button');b.id=id;b.textContent='View photo';b.style.cssText='position:absolute;z-index:99999;background:#e08a3c;color:#fff;border-radius:999px;padding:10px 16px;font-weight:700';b.onclick=function(){var lb=document.createElement('div');lb.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.94);z-index:9999999;display:flex;align-items:center;justify-content:center';lb.innerHTML='<button id=r2r-p4 style="position:absolute;left:24px;background:#fff;border-radius:999px;padding:14px 20px">Prev</button><img id=r2r-i4 style="max-width:86vw;max-height:86vh"><button id=r2r-n4 style="position:absolute;right:24px;background:#fff;border-radius:999px;padding:14px 20px">Next</button><button id=r2r-c4 style="position:absolute;top:24px;right:24px;background:#fff;border-radius:999px;padding:12px 18px">Close</button>';document.body.appendChild(lb);var idx=i;function show(){document.getElementById('r2r-i4').src=imgs[idx].currentSrc||imgs[idx].src}show();document.getElementById('r2r-n4').onclick=function(){idx=(idx+1)%imgs.length;show()};document.getElementById('r2r-p4').onclick=function(){idx=(idx-1+imgs.length)%imgs.length;show()};document.getElementById('r2r-c4').onclick=function(){lb.remove()}};document.body.appendChild(b)}var r=im.getBoundingClientRect();b.style.left=(r.left+window.scrollX+12)+'px';b.style.top=(r.top+window.scrollY+12)+'px'})}}catch(e){}requestAnimationFrame(loop)}loop()})();

/* v26 */
(function(){function norm(s){return (s||'').replace(/\s+/g,' ').trim()}function run(){try{var vs=[].slice.call(document.querySelectorAll('button')).filter(function(b){return norm(b.textContent)==='View photo'});vs.forEach(function(b,i){if(i>=24||b.getBoundingClientRect().top<80)b.remove()});if(location.pathname.indexOf('pricing')>-1){document.querySelectorAll('*').forEach(function(e){var t=norm(e.textContent);if(/^(Additional crew|Deliverables and add-ons|VR)\b/.test(t)&&t.indexOf('$0')>-1&&t.length<160){var p=e;for(var i=0;i<3&&p;i++){p.style.setProperty('display','none','important');p=p.parentElement}}}})}catch(e){}}setInterval(run,20);run()})();

/* v27 hide breakdown, wedding view first12 */
(function(){function norm(s){return (s||'').replace(/\s+/g,' ').trim()}function run(){try{if(location.pathname.indexOf('pricing')>-1){document.querySelectorAll('*').forEach(function(e){if(e.children.length===0&&norm(e.textContent)==='Price breakdown'){var p=e.parentElement;if(p)p.style.setProperty('display','none','important')}})}if(location.pathname.indexOf('wedding-gallery')>-1){var vs=[].slice.call(document.querySelectorAll('button')).filter(function(b){return norm(b.textContent)==='View photo'});vs.forEach(function(b,i){b.style.display=i<12?'':'none'})}}catch(e){}}setInterval(run,20);run()})();

/* v33 sidebar cleanup */
(function(){function fix(){if(location.pathname.indexOf('pricing')<0)return;document.querySelectorAll('div,li,p,span').forEach(function(el){var t=(el.textContent||'').replace(/\s+/g,' ').trim();if(/^(Additional crew|Additional team|Deliverables|Deliverables and add-ons|VR|VR experience)\b.*\$0(\.00)?$/.test(t)&&t.length<90&&el.children.length<5)el.style.setProperty('display','none','important');});}fix();setInterval(fix,300);})();
