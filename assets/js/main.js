(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
function kg(g){return g>=1000?(Math.round(g/100)/10)+' kg':Math.round(g/10)*10+' g';}var AP=1,SV=1,MN='bone';
function qt(){var g=+$('qt-g').value,k=Math.min(+$('qt-k').value,g-1);$('qt-k').max=Math.max(0,g-1);$('qt-gv').textContent=g;$('qt-kv').textContent=k;var ad=g-k,eq=(ad+k*.5)*AP*SV;
 var main=MN==='bone'?['Meat on the bone','about 350 g each',350]:MN==='fillet'?['Boneless meat or fish','about 200 g each',200]:['Vegetarian centrepiece','about 250 g each',250];
 var rows=[[main[0],main[1],kg(eq*main[2])],['Potatoes or grains','about 180 g each',kg(eq*180)],['Roasted or cooked vegetables','about 120 g each',kg(eq*120)],['Salad leaves','about 30 g each',kg(eq*30)],['Bread','1 roll or 2 slices each',Math.ceil(eq*1.1)+' rolls'],['Dessert','1 portion each, plus a few',Math.ceil(g*1.1)+' portions'],['Water','about 500 ml each',Math.ceil(g*.5)+' litres']];
 $('qt-o').innerHTML=rows.map(function(r){return '<tr><th>'+r[0]+'<small>'+r[1]+'</small></th><td>'+r[2]+'</td></tr>';}).join('');
 var p='';for(var i=0;i<g;i++)p+='<i class="'+(i>=ad?'k':'')+'" style="animation-delay:'+(i*.015)+'s"></i>';$('qt-p').innerHTML=p;
 $('qt-x').textContent=(SV>1?'Buffets need a little extra of everything because guests choose freely. ':'')+(MN==='veg'?'Offer a second protein-rich side, like beans or lentils, so the meal satisfies everyone. ':'')+'Children are counted as half portions.';}
function seg(id,fn,cb){all('#'+id+' button').forEach(function(b){b.addEventListener('click',function(){fn(b);all('#'+id+' button').forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
if($('qt-g')){$('qt-g').addEventListener('input',qt);$('qt-k').addEventListener('input',qt);seg('qt-a',function(b){AP=+b.dataset.a;},qt);seg('qt-s',function(b){SV=+b.dataset.s;},qt);seg('qt-m',function(b){MN=b.dataset.m;},qt);qt();}
var TB='wall';function bf(){var d=+$('bf-d').value,g=+$('bf-g').value,h=$('bf-h').checked;$('bf-dv').textContent=d;$('bf-gv').textContent=g;var lines=TB==='wall'?1:Math.max(1,Math.min(2,Math.ceil(g/25)));if(TB==='island')lines=Math.max(2,Math.ceil(g/30));
 var cold=Math.max(1,Math.round(d*.35)),warm=Math.max(1,Math.round(d*.3)),mains=Math.max(1,d-cold-warm-1),C=['#8FA68A','#E8A33D','#B5482A','#C9A27E'];
 var dishes=[];for(var i=0;i<cold;i++)dishes.push(C[0]);for(i=0;i<warm;i++)dishes.push(C[1]);for(i=0;i<mains;i++)dishes.push(C[2]);dishes.push(C[3]);
 var svg='<rect x="40" y="80" width="440" height="70" rx="10" fill="#F0E3CF" stroke="#3B2422" stroke-width="3"/>';var step=380/(dishes.length+1);
 dishes.forEach(function(c,k){var x=80+step*(k+.5);svg+='<circle cx="'+x+'" cy="115" r="'+Math.min(18,step/2.3)+'" fill="'+c+'" stroke="#fff" stroke-width="3"/>';});
 svg+='<rect x="50" y="95" width="22" height="40" rx="4" fill="#fff" stroke="#3B2422"/><rect x="448" y="95" width="22" height="40" rx="4" fill="#fff" stroke="#3B2422"/>';
 if(TB==='wall')svg+='<rect x="30" y="60" width="460" height="10" fill="#3B2422"/><path d="M60 190H460" stroke="#B5482A" stroke-width="3" stroke-dasharray="8 8" marker-end="url(#fa)"/>';
 else svg+='<path d="M60 40H460" stroke="#B5482A" stroke-width="3" stroke-dasharray="8 8" marker-end="url(#fa)"/><path d="M60 190H460" stroke="#B5482A" stroke-width="3" stroke-dasharray="8 8" marker-end="url(#fa)"/>';
 $('bf-svg').innerHTML='<defs><marker id="fa" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#B5482A"/></marker></defs>'+svg;
 var fl=['Plates','Salads and cold dishes ('+cold+')','Warm sides ('+warm+')','Mains with their sauces ('+mains+')','Bread and butter','Cutlery and napkins'];$('bf-o').innerHTML=fl.map(function(f){return '<li>'+f+'</li>';}).join('');
 var x=(lines>1?'Set up '+lines+' serving lines with the same dishes on each, so about '+Math.ceil(g/lines)+' guests use each one. ':'One line is enough for '+g+' guests. ')+(h?'Keep hot dishes in the kitchen oven and bring out smaller dishes to refill. ':'')+(TB==='wall'&&g>30?'With this many guests, pull the table away from the wall if you can.':'Put drinks on a separate table to avoid a queue.');$('bf-x').textContent=x;}
if($('bf-d')){$('bf-d').addEventListener('input',bf);$('bf-g').addEventListener('input',bf);$('bf-h').addEventListener('change',bf);seg('bf-t',function(b){TB=b.dataset.t;},bf);bf();}
})();
