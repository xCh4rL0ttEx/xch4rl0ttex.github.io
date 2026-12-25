(function(){
  function $(id){return document.getElementById(id)}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
  function store(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var S=SITE,L=S.labels,SEC=S.sections;

  /* Toast */
  var toastEl=$('toast'),toastT=null;
  function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('show')},2600)}

  /* a one colour icon, n picks blue, purple or pink */
  function mark(file,n){
    var m=el('span','mark mark-'+(n||0)%3),u='url("images/icons/marks/'+file+'.svg?v='+(S.iconsVersion||1)+'")';
    m.setAttribute('aria-hidden','true');m.style.webkitMaskImage=u;m.style.maskImage=u;
    return m;
  }
  /* small box with a label, a value and an icon */
  function statBox(x,n){
    var s=el('div','stat');s.appendChild(el('small',null,x.label));s.appendChild(el('b',null,x.value));
    if(x.icon)s.appendChild(mark(x.icon,n));
    return s;
  }
  /* card title with an icon in front */
  function cardTitle(text,file,n){
    var h=el('h2');
    if(!file){h.textContent=text;return h}
    h.className='with-mark';h.appendChild(mark(file,n));h.appendChild(el('span',null,text));
    return h;
  }
  /* number or date on the left, icon on the right */
  function cardTop(left,file,n){
    if(!file)return left;
    var t=el('div','card-top');t.appendChild(left);t.appendChild(mark(file,n));return t;
  }

  /* Section heading */
  function head(sec,key,link){
    var cfg=SEC[key]||{},h=el('div','section-head'),left=el('div');
    var t1=el('h1',null,cfg.title||key);
    if(cfg.icon){t1.className='with-mark';t1.insertBefore(mark(cfg.icon,1),t1.firstChild)}
    left.appendChild(t1);
    if(cfg.sub)left.appendChild(el('p','section-sub',cfg.sub));
    h.appendChild(left);
    if(link)h.appendChild(link);
    sec.appendChild(h);
    return h;
  }

  /* Header and home */
  document.title=S.tabTitle;
  $('brandName').textContent=S.name;
  $('navDiscord').href=S.discordUrl;
  $('heroDiscord').href=S.discordUrl;

  $('name').textContent=S.name;
  var tag=$('tag');
  S.tagline.forEach(function(t,i){tag.appendChild(el('span',i===S.taglineHighlight?'hl':null,t))});
  $('lead').textContent=S.about[0]||'';
  var av=$('avatar');av.src=S.avatarUrl;av.alt=S.name+' profile picture';
  $('handle').textContent='@'+S.discordCopy;
  $('lWeather').textContent=S.weather.city+' weather';
  $('dname').textContent=S.discordCopy;
  ['clock','cloud-sun','discord-logo'].forEach(function(f,i){
    var l=document.querySelectorAll('.hero-metrics .m-label')[i];
    if(l)l.insertBefore(mark(f,i),l.firstChild);
  });

  /* About */
  /* put an icon in front of its name */
  function icon(file,cls){
    var i=el('img',cls);i.src='images/icons/'+file+'.svg?v='+(S.iconsVersion||1);i.alt='';
    return i;
  }
  function addIcon(chip,name){
    var file=(S.icons||{})[name];if(!file)return chip;
    var i=icon(file,'chip-icon');
    chip.classList.add('has-icon');chip.insertBefore(i,chip.firstChild);
    return chip;
  }
  /* a skill, hobby or link with a line about it */
  function infoCard(t){
    var c=el(t.url?'a':'div','info-card'),b=el('div','info-text');
    if(t.url){c.href=t.url;c.target='_blank';c.rel='noopener'}
    b.appendChild(el('span','info-name mono',t.name||t.label));
    if(t.info)b.appendChild(el('p',null,t.info));
    /* still being learned, with a progress bar */
    if(t.percent!=null){
      var row=el('div','learn-row'),bar=el('span','learn-bar'),fill=el('span');
      bar.setAttribute('aria-hidden','true');fill.style.width=t.percent+'%';
      bar.appendChild(fill);row.appendChild(bar);row.appendChild(el('span','mono',t.percent+'%'));
      b.appendChild(row);c.classList.add('info-learn');
    }
    c.appendChild(b);
    return addIcon(c,t.name||t.label);
  }
  function infoGroup(title,note,items,cols){
    var box=el('div','info-group'),g=el('div','info-grid cols-'+(cols||3));
    box.appendChild(el('h2','about-h',title));
    if(note)box.appendChild(el('p','info-note',note));
    items.forEach(function(t){g.appendChild(infoCard(typeof t==='string'?{name:t}:t))});
    box.appendChild(g);return box;
  }
  var about=$('about'),AP=S.aboutPage||{};head(about,'about');
  if((S.facts||[]).length){
    var fg=el('div','facts');
    S.facts.forEach(function(f,i){fg.appendChild(statBox(f,i))});
    about.appendChild(fg);
  }
  if(AP.lead)about.appendChild(el('p','story-lead about-lead',AP.lead));
  var ag=el('div','about-cards');
  (AP.cards||[]).forEach(function(c,i){
    var card=el('article','card story-card');
    card.appendChild(cardTop(el('span','story-num mono',String(i+1).padStart(2,'0')),c.icon,i));
    card.appendChild(el('h2',null,c.h));card.appendChild(el('p',null,c.p));
    if(c.url){var a=el('a','about-link',c.link);a.href=c.url;card.appendChild(a)}
    ag.appendChild(card);
  });
  about.appendChild(ag);
  (S.skills||[]).forEach(function(g){about.appendChild(infoGroup(g.title,g.note,g.items||[],g.cols))});
  if((S.links||[]).length)about.appendChild(infoGroup('Find me on','Come and say hi',S.links,3));

  /* Games */
  var games=$('games');head(games,'games');
  var gl=el('div','games');
  S.games.forEach(function(g){
    var d=el('article','game'),top=el('div','game-top');
    if(g.icon)top.appendChild(icon(g.icon,'game-icon'));
    if(g.year)top.appendChild(el('span','game-year mono',g.year));
    d.appendChild(top);
    d.appendChild(el('h2',null,g.name));
    if(g.by)d.appendChild(el('span','game-by',g.by));
    if(g.about)d.appendChild(el('p','game-about',g.about));
    d.appendChild(el('p','game-take',g.desc));
    gl.appendChild(d);
  });
  games.appendChild(gl);

  /* Projects */
  var proj=$('projects');head(proj,'projects');
  var pg=el('div','grid-2');
  S.projects.forEach(function(p,i){
    var c=el('article','card'+(p.wide?' wide top-a':''));
    c.appendChild(cardTitle(p.name,p.icon,i));c.appendChild(el('p',null,p.desc));
    if((p.features||[]).length){
      var pf=el('div','proj-feats');
      p.features.forEach(function(g,n){
        var fb=el('div'),ft=el('p','label-caps',g.title);
        if(g.icon){ft.className+=' with-mark';ft.insertBefore(mark(g.icon,n),ft.firstChild)}
        fb.appendChild(ft);
        var fc=el('div','chips');(g.items||[]).forEach(function(t){fc.appendChild(el('span','chip',t))});
        fb.appendChild(fc);pf.appendChild(fb);
      });
      c.appendChild(pf);
    }
    if(p.url){
      var ls=el('div','card-links'),b=el('a','btn btn-sm btn-primary',p.button||('Open '+p.name));
      b.href=p.url;b.target='_blank';b.rel='noopener';ls.appendChild(b);c.appendChild(ls);
    }
    pg.appendChild(c);
  });
  proj.appendChild(pg);

  /* who made the 3D car */
  function carCredit(c){
    var p=el('p','turn-credit','3D model by ');
    [[c.name,c.url],[c.licence,c.licenceUrl]].forEach(function(x,i){
      if(i)p.appendChild(document.createTextNode(', '));
      var a=el('a',null,x[0]);a.href=x[1];a.target='_blank';a.rel='noopener noreferrer';p.appendChild(a);
    });
    if(c.note)p.appendChild(document.createTextNode(', '+c.note));
    return p;
  }

  /* 3D car, only loads once the Vehicle page is opened */
  function turntable(m){
    var w=el('div','turntable'),stage=el('div','turn-stage loading'),pic=el('img'),hint=el('p','turn-hint mono',m.hint),started=false;
    pic.src=m.picture;pic.alt=m.alt||'';pic.loading='lazy';
    stage.appendChild(pic);stage.appendChild(hint);w.appendChild(stage);
    if(m.credit)w.appendChild(carCredit(m.credit));
    stage.setAttribute('role','img');stage.setAttribute('aria-label',m.alt||'');
    function start(){
      if(started)return;started=true;
      import('./car.js?v=fab7dbf7').then(function(c){return c.showCar(stage,m)}).then(function(){
        stage.classList.remove('loading');stage.classList.add('ready');
      }).catch(function(){stage.classList.remove('loading');hint.remove()});
    }
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();start()}});
      io.observe(stage);
    }else hint.remove();
    return w;
  }

  /* Vehicle and setup */
  [['vehicle',S.vehicle],['setup',S.setup]].forEach(function(page){
  var key=page[0],V=page[1],veh=$(key);
  if(!V){veh.remove();return}
  if(V){
    SEC[key].sub=SEC[key].sub||V.blurb;
    var vh=head(veh,key);
    var vt=el('p','veh-sub mono',V.heading+(V.subtitle?' \u2022 '+V.subtitle:''));vh.firstChild.insertBefore(vt,vh.firstChild.children[1]||null);
    var vs=(V.stats||[]).slice();
    if(V.torque)vs.unshift({label:'Torque',value:V.torque});
    if(V.power)vs.unshift({label:'Power',value:V.power});
    if(V.model&&V.model.src)veh.appendChild(turntable(V.model));
    if((V.photos||[]).length){
      var gal=el('div','gallery');
      V.photos.forEach(function(ph){
        var gb=el('button');gb.type='button';gb.setAttribute('aria-label','Open photo: '+(ph.alt||V.heading));
        var gi=el('img');gi.src=ph.src;gi.alt=ph.alt||'';gi.loading='lazy';gb.appendChild(gi);
        gb.addEventListener('click',function(){openBox(ph.src,ph.alt)});gal.appendChild(gb);
      });
      veh.appendChild(gal);
    }
    if(vs.length){
      var strip=el('div','stat-strip'+(vs.length===5?' five':''));
      vs.forEach(function(x,i){strip.appendChild(statBox(x,i))});
      veh.appendChild(strip);
    }
    var sgr=el('div','grid-3 spec-grid');
    (V.groups||[]).forEach(function(grp,i){
      var c=el('div','card');c.appendChild(cardTitle(grp.title,grp.icon,i));
      var ul=el('ul','specs');(grp.items||[]).forEach(function(it){ul.appendChild(el('li',null,it))});
      c.appendChild(ul);sgr.appendChild(c);
    });
    veh.appendChild(sgr);
  }
  });

  /* Neuro and past */
  function statStrip(list){
    var strip=el('div','stat-strip story-stats');
    list.forEach(function(x,i){strip.appendChild(statBox(x,i))});
    return strip;
  }
  function pullQuote(t){var q=el('blockquote','pull');q.appendChild(el('p',null,t));q.appendChild(el('span','pull-by mono','xCh4rL0ttEx'));return q}
  function paras(box,list){(list||[]).forEach(function(t){box.appendChild(el('p',null,t))})}

  function buildNeuro(sec,N){
    if(N.sub)SEC.neuro.sub=SEC.neuro.sub||N.sub;
    head(sec,'neuro');
    if((N.stats||[]).length)sec.appendChild(statStrip(N.stats));
    if(N.lead)sec.appendChild(el('p','story-lead',N.lead));
    var grid=el('div','grid-2 story-grid');
    (N.chapters||[]).forEach(function(c,i){
      var card=el('article','card story-card'+(c.wide?' wide':''));
      card.appendChild(cardTop(el('span','story-num mono',String(i+1).padStart(2,'0')),c.icon,i));
      card.appendChild(el('h2',null,c.h));paras(card,c.p);
      if((c.chips||[]).length){var ch=el('div','chips');c.chips.forEach(function(t){ch.appendChild(el('span','chip',t))});card.appendChild(ch)}
      grid.appendChild(card);
      if(i===1&&N.quote)grid.appendChild(pullQuote(N.quote));
    });
    sec.appendChild(grid);
    var end=el('div','story-end');
    if(N.closing){var cl=el('article','card story-close');cl.appendChild(cardTitle(N.closing.h,N.closing.icon,2));paras(cl,N.closing.p);end.appendChild(cl)}
    if(N.tips){
      var tp=el('aside','card story-tips');var tt=el('p','label-caps',N.tips.h);if(N.tips.icon){tt.className+=' with-mark';tt.insertBefore(mark(N.tips.icon,1),tt.firstChild)}tp.appendChild(tt);
      var ul=el('ul','specs');N.tips.items.forEach(function(t){ul.appendChild(el('li',null,t))});
      tp.appendChild(ul);end.appendChild(tp);
    }
    sec.appendChild(end);
  }

  function buildPast(sec,P){
    if(P.sub)SEC.past.sub=SEC.past.sub||P.sub;
    head(sec,'past');
    if((P.stats||[]).length)sec.appendChild(statStrip(P.stats));
    var tl=el('ol','timeline');
    (P.timeline||[]).forEach(function(t,i){
      var li=el('li','tl-item'+(t.now?' tl-now':'')),card=el('div','card tl-card');
      card.appendChild(cardTop(el('span','tl-when mono',t.when),t.icon,i));
      card.appendChild(el('h2',null,t.h));paras(card,t.p);
      if((t.record||[]).length){
        var rb=el('div','record');rb.appendChild(el('p','label-caps','On the record'));
        var ch=el('div','chips');t.record.forEach(function(r){ch.appendChild(el('span','chip chip-record',r))});
        rb.appendChild(ch);card.appendChild(rb);
      }
      li.appendChild(card);tl.appendChild(li);
      if(i===2&&P.quote){var q=el('li','tl-quote');q.appendChild(pullQuote(P.quote));tl.appendChild(q)}
    });
    sec.appendChild(tl);
  }

  /* old plain paragraph lists still work */
  function buildPlain(sec,key,list){
    head(sec,key);
    var body=el('div','story-body');
    list.forEach(function(t,i){body.appendChild(el('p',i?null:'first',t))});
    sec.appendChild(body);
  }

  [['neuro',S.neuro,buildNeuro],['past',S.past,buildPast]].forEach(function(x){
    var sec=$(x[0]),d=x[1];
    if(!d||(Array.isArray(d)&&!d.length)){sec.remove();return}
    if(Array.isArray(d))buildPlain(sec,x[0],d);else x[2](sec,d);
  });

  $('footTag').textContent='© '+new Date().getFullYear()+' '+S.name;

  /* Privacy and terms */
  ['privacy','terms'].forEach(function(key){
    var sec=$(key),list=S[key]||[];
    head(sec,key);
    var body=el('div','legal');
    if(S.legalUpdated)body.appendChild(el('p','legal-date','Last updated: '+S.legalUpdated));
    list.forEach(function(part){
      body.appendChild(el('h2',null,part.h));
      var ul=null;
      (part.p||[]).forEach(function(t){
        if(t.indexOf('- ')===0){if(!ul){ul=el('ul');body.appendChild(ul)}ul.appendChild(el('li',null,t.slice(2)))}
        else{ul=null;body.appendChild(el('p',null,t))}
      });
    });
    sec.appendChild(body);
  });

  /* Nav highlight */
  var navLinks={};Array.prototype.forEach.call($('nav').querySelectorAll('a[href^="#"]'),function(a){if(a.getAttribute('href').length>1)navLinks[a.getAttribute('href').slice(1)]=a});
  var navEl=$('nav'),ind=$('navInd');
  function moveInd(){
    var a=navEl.querySelector('a[aria-current]');
    if(!a){ind.classList.remove('on');return}
    ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)';ind.classList.add('on');
  }
  function setActive(id){
    Object.keys(navLinks).forEach(function(k){navLinks[k].removeAttribute('aria-current')});
    var a=navLinks[id];
    if(a){
      a.setAttribute('aria-current','true');
      if(navEl.scrollWidth>navEl.clientWidth)navEl.scrollTo({left:a.offsetLeft-navEl.clientWidth/2+a.offsetWidth/2,behavior:'smooth'});
    }
    moveInd();
  }
  addEventListener('resize',moveInd);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(moveInd);

  /* Mobile menu */
  var navTog=$('navToggle');
  Object.keys(navLinks).forEach(function(k){
    var ic=k==='home'?'house':(SEC[k]||{}).icon;
    if(ic)navLinks[k].insertBefore(mark(ic,Object.keys(navLinks).indexOf(k)),navLinks[k].firstChild);
  });
  function setMenu(open){
    navEl.classList.toggle('open',open);
    navTog.setAttribute('aria-expanded',open?'true':'false');
    navTog.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  function menuOpen(){return navEl.classList.contains('open')}
  navTog.addEventListener('click',function(){setMenu(!menuOpen())});
  /* close after picking something, tapping outside or pressing Escape */
  navEl.addEventListener('click',function(e){if(e.target.closest('a,button'))setMenu(false)},true);
  document.addEventListener('click',function(e){if(menuOpen()&&!navEl.contains(e.target)&&!navTog.contains(e.target))setMenu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menuOpen()){setMenu(false);navTog.focus()}});

  /* Pages */
  var pages=Array.prototype.slice.call(document.querySelectorAll('main > .page')),current=null;
  function showPage(id){
    if(id===current)return;
    current=id;
    pages.forEach(function(pg){pg.classList.toggle('on',pg.id===id)});
    setActive(id);
    var cfg=SEC[id];
    document.title=(id==='home'||!cfg)?S.tabTitle:cfg.title+' · '+S.tabTitle;
    window.scrollTo(0,0);
  }
  function route(){
    var h=location.hash.slice(1);
    showPage($(h)&&$(h).classList.contains('page')?h:'home');
  }
  window.addEventListener('hashchange',route);
  route();

  /* Lightbox */
  var lb=$('lightbox'),lbImg=lb.querySelector('img');
  function openBox(src,alt){lbImg.src=src;lbImg.alt=alt||'';lb.hidden=false;lb.querySelector('button').focus()}
  function closeBox(){lb.hidden=true;lbImg.removeAttribute('src')}
  lb.addEventListener('click',function(e){if(e.target!==lbImg)closeBox()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeBox()});

  /* Copy Discord */
  function copyDiscord(){
    function ok(){toast(L.copied)}function fail(){toast(L.failed)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(S.discordCopy).then(ok,fail);return}
    try{var t=document.createElement('textarea');t.value=S.discordCopy;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();document.execCommand('copy')?ok():fail();document.body.removeChild(t)}catch(x){fail()}
  }
  Array.prototype.forEach.call(document.querySelectorAll('.copy-discord'),function(b){b.addEventListener('click',copyDiscord);if(b.tagName!=='BUTTON')b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();copyDiscord()}})});

  /* Clock */
  var ck=$('clock'),last='',zoneEl=$('zone');
  function tick(){
    try{
      var t=new Date().toLocaleTimeString('en-GB',{timeZone:S.timeZone,hour:'2-digit',minute:'2-digit',second:'2-digit'});
      if(t!==last){ck.textContent=t;last=t}
      /* GMT in winter, BST in summer */
      var z=new Intl.DateTimeFormat('en-GB',{timeZone:S.timeZone,timeZoneName:'long'}).formatToParts(new Date()).filter(function(p){return p.type==='timeZoneName'})[0];
      if(z&&zoneEl.textContent!==z.value)zoneEl.textContent=z.value;
    }catch(e){}
  }
  tick();setInterval(tick,1000);

  /* Status */
  var pill=$('pill'),statEl=$('stat'),labelEl=$('statLabel'),hintEl=$('statHint'),presence=null,onDiscord=false,swapT=null;
  var calmMotion=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SCH=S.schedule||{},NS=S.nowStates||{};
  var SONG_COLOUR='#d7fce4',lastHi=null;
  function setStat(txt,hi){
    if(hi&&txt.indexOf(hi)>=0){
      var i=txt.lastIndexOf(hi);
      statEl.textContent=txt.slice(0,i);
      var sp=document.createElement('span');sp.textContent=txt.slice(i);sp.style.color=SONG_COLOUR;
      statEl.appendChild(sp);
    }else statEl.textContent=txt;
  }
  function swapText(txt,hi){
    hi=hi||null;
    if(statEl.textContent===txt&&lastHi===hi)return;
    lastHi=hi;
    clearTimeout(swapT);
    if(calmMotion||!statEl.textContent){setStat(txt,hi);return}
    statEl.classList.add('out');
    swapT=setTimeout(function(){
      setStat(txt,hi);
      statEl.classList.remove('out');statEl.classList.add('pre');
      void statEl.offsetWidth;statEl.classList.remove('pre');
    },260);
  }
  function mins(t){var p=String(t).split(':');return (+p[0])*60+(+p[1]||0)}
  function clock12(m){m=((m%1440)+1440)%1440;var h=Math.floor(m/60),mm=m%60,ap=h<12?'am':'pm';h=h%12||12;return h+(mm?':'+('0'+mm).slice(-2):'')+ap}
  /* t is midnight of the day as a UTC time, so days can be added */
  var DAY=86400000;
  function zoneNow(){
    var p={};
    try{new Intl.DateTimeFormat('en-GB',{timeZone:S.timeZone,year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=+x.value})}catch(e){var d=new Date();return {t:Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()),m:d.getHours()*60+d.getMinutes()}}
    return {t:Date.UTC(p.year,p.month-1,p.day),m:(p.hour%24)*60+p.minute};
  }
  function dowOf(t){return new Date(t).getUTCDay()}
  /* Holidays */
  function easter(y){
    var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,g=Math.floor((8*b+13)/25),h=(19*a+b-d-g+15)%30;
    var i=Math.floor(c/4),j=c%4,l=(32+2*e+2*i-h-j)%7,n=Math.floor((a+11*h+22*l)/451),q=h+l-7*n+114;
    return Date.UTC(y,Math.floor(q/31)-1,q%31+1);
  }
  function holidayDate(h,y){
    if(h.date){var p=h.date.split('-');return Date.UTC(+p[0],+p[1]-1,+p[2])}
    if(h.easter!=null)return easter(y)+h.easter*DAY;
    if(h.monday){
      if(h.monday<0){var end=Date.UTC(y,h.month,0);return end-((dowOf(end)+6)%7)*DAY}
      var first=Date.UTC(y,h.month-1,1);return first+((8-dowOf(first))%7+(h.monday-1)*7)*DAY;
    }
    return Date.UTC(y,h.month-1,h.day);
  }
  var holCache={};
  function holidaysIn(y){
    if(holCache[y])return holCache[y];
    var out={},moved=[];
    (S.holidays||[]).forEach(function(h){
      var t=holidayDate(h,y),dow=dowOf(t);
      out[t]={name:h.name,lines:h.lines};
      if(h.bank&&(dow===0||dow===6))moved.push({h:h,t:t});
    });
    /* weekend bank holidays move to the next free weekday */
    moved.forEach(function(x){
      var t=x.t;
      while(dowOf(t)===0||dowOf(t)===6||out[t])t+=DAY;
      out[t]={name:x.h.name+' bank holiday'};
    });
    return holCache[y]=out;
  }
  function holidayOn(t){return holidaysIn(new Date(t).getUTCFullYear())[t]||null}
  function workOn(t){var w=holidayOn(t)?null:(SCH.work||{})[dowOf(t)];return w?{start:mins(w[0]),end:mins(w[1])}:null}
  function wakeOn(t){var w=workOn(t);return w?w.start-(SCH.wakeBeforeWork==null?60:SCH.wakeBeforeWork):mins(SCH.wakeDayOff||'10:00')}
  function workTodayText(t){var w=workOn(t),h=holidayOn(t);return w?'Work at '+clock12(w.start):h?'Off for '+h.name:'Day off today'}
  function scheduleState(){
    var n=zoneNow(),t=n.t,m=n.m,w=workOn(t),wake=wakeOn(t),hol=holidayOn(t);
    var wind=mins(SCH.windDown||'02:00'),sleep=mins(SCH.sleep||'03:00');
    if(m<wind)return {key:'late',hint:workTodayText(t)};
    if(m<sleep)return {key:'winding',hint:'Up at '+clock12(wake)};
    if(m<wake)return {key:'sleeping',hint:'Up around '+clock12(wake)};
    if(w&&m<w.start)return {key:'waking',hint:'Work at '+clock12(w.start)};
    if(w&&m<w.end)return {key:'work',hint:'Finishes at '+clock12(w.end)};
    var tw=workOn(t+DAY),hint=tw?'Work tomorrow at '+clock12(tw.start):'Day off tomorrow';
    if(hol)return {key:'holiday',hint:hint,label:hol.name,lines:hol.lines};
    return {key:w?'free':'dayoff',hint:hint};
  }
  var lastKey=null,k=0,timer=null;
  function renderStatus(){
    var s=scheduleState();
    /* on Discord during sleep hours means not asleep */
    if(s.key==='sleeping'&&onDiscord)s={key:'awakeAtNight',hint:s.hint.replace('Up around','Up at')};
    var st=NS[s.key]||{},lines=s.lines||st.lines||S.statuses||[''];
    var id=s.key+(s.label||'');
    if(id!==lastKey){lastKey=id;k=0}
    var label=s.label||st.label||'',text=lines[k%lines.length]||'',hi=null;
    var P=presence;
    var aLab={stream:'Streaming',game:'Playing',listen:'Spotify',watch:'Watching',compete:'Competing'};
    var aCol={stream:'stream',game:'gaming',listen:'listen',watch:'watch',compete:'gaming'};
    if(P&&P.kind&&P.kind!=='custom'){
      /* a real Discord activity, show it whatever the schedule says */
      text=P.txt;label=aLab[P.kind]||label;
      pill.className='now now-'+(aCol[P.kind]||s.key);
      if(P.kind==='listen')hi=P.hi;
    }else{
      var custom=(P&&P.kind==='custom')?P.txt:'';
      if(custom&&(s.key==='free'||s.key==='dayoff'||s.key==='holiday'||s.key==='late'||s.key==='winding'||s.key==='awakeAtNight'))text=custom;
      pill.className='now now-'+(s.key==='awakeAtNight'?'late':s.key==='holiday'?'dayoff':s.key);
    }
    labelEl.textContent=label;hintEl.textContent=s.hint?'('+s.hint+')':'';
    swapText(text,hi);
  }
  var lanyardWarned=false,dcLine=$('dcLine');
  var DC={online:'Online',idle:'Idle',dnd:'Do not disturb',offline:'Offline',streaming:'Streaming'};
  function showDiscord(d){
    var st=d&&DC[d.discord_status]?d.discord_status:'offline';
    if(d&&st!=='offline'&&(d.activities||[]).some(function(a){return a.type===1}))st='streaming';
    dcLine.className='dc-line'+(d?' dc-'+st:'');
    if(!d){dcLine.textContent='Status unavailable';return}
    var on=[];if(d.active_on_discord_desktop)on.push('desktop');if(d.active_on_discord_mobile)on.push('mobile');if(d.active_on_discord_web)on.push('web');
    dcLine.textContent=DC[st]+(st!=='offline'&&on.length?' on '+on.join(' and '):'');
  }
  function applyPresence(d){
    showDiscord(d);
    onDiscord=!!(d&&DC[d.discord_status]&&d.discord_status!=='offline');
    if(!d){presence=null;renderStatus();return}
    var acts=d.activities||[],kind=null,txt='',hi=null;
    if(d.listening_to_spotify&&d.spotify){
      kind='listen';hi=d.spotify.song+(d.spotify.artist?' by '+d.spotify.artist:'');txt='Listening to '+hi;
    }else{
      /* pick one activity, preferring streaming, then a game, then the rest */
      var pick=null,order={1:0,0:1,2:2,3:3,5:4};
      acts.forEach(function(a){if(a.type===4)return;if(!pick||order[a.type]<order[pick.type])pick=a});
      if(pick){
        if(pick.type===1){kind='stream';txt='Streaming'+(pick.name?' '+pick.name:'')}
        else if(pick.type===0){kind='game';txt='Playing '+pick.name}
        else if(pick.type===2){kind='listen';hi=(pick.details||pick.name)+(pick.state?' by '+pick.state:'');txt='Listening to '+hi}
        else if(pick.type===3){kind='watch';txt='Watching '+(pick.details||pick.name)}
        else if(pick.type===5){kind='compete';txt='Competing in '+pick.name}
      }else{
        var custom=acts.filter(function(a){return a.type===4&&a.state})[0];
        if(custom){kind='custom';txt=custom.state}
      }
    }
    presence=txt?{txt:txt,kind:kind,hi:hi}:null;renderStatus();
  }
  function pollPresence(){
    if(!S.discordId||document.hidden||(ws&&ws.readyState===1&&liveOk))return;
    fetch('https://api.lanyard.rest/v1/users/'+S.discordId).then(function(r){return r.json()}).then(function(j){
      if(!j||!j.success||!j.data){
        applyPresence(null);
        if(!lanyardWarned){lanyardWarned=true;console.warn('Discord status: '+((j&&j.error&&j.error.message)||'no data from Lanyard')+'. Join discord.gg/lanyard with this account to switch it on.')}
        return;
      }
      applyPresence(j.data);
    }).catch(function(){applyPresence(null)});
  }

  /* Live updates from Lanyard's socket */
  var ws=null,beat=null,retry=1000,liveOk=false;
  function connectLive(){
    if(!S.discordId||!window.WebSocket)return;
    try{ws=new WebSocket('wss://api.lanyard.rest/socket')}catch(e){return}
    ws.onmessage=function(m){
      var msg;try{msg=JSON.parse(m.data)}catch(e){return}
      if(msg.op===1){
        clearInterval(beat);
        beat=setInterval(function(){if(ws&&ws.readyState===1)ws.send(JSON.stringify({op:3}))},(msg.d&&msg.d.heartbeat_interval)||30000);
        ws.send(JSON.stringify({op:2,d:{subscribe_to_id:S.discordId}}));
      }else if(msg.op===0&&(msg.t==='INIT_STATE'||msg.t==='PRESENCE_UPDATE')){
        retry=1000;liveOk=true;applyPresence(msg.d);
      }
    };
    ws.onclose=function(){clearInterval(beat);ws=null;liveOk=false;setTimeout(connectLive,retry);retry=Math.min(retry*2,30000)};
    ws.onerror=function(){try{ws.close()}catch(e){}};
  }
  renderStatus();
  var startRot=function(){if(!timer)timer=setInterval(function(){k++;renderStatus()},(S.statusSeconds||5)*1000)};
  var stopRot=function(){clearInterval(timer);timer=null};
  startRot();document.addEventListener('visibilitychange',function(){if(document.hidden)stopRot();else{renderStatus();startRot()}});

  /* Weather, tries Open-Meteo first, then MET Norway */
  var W=S.weather,CACHE_MS=(W.cacheMinutes||30)*60000,STALE_MS=3*3600000;
  var STORE_KEY='weather2:'+W.city+':'+W.units;
  var tempEl=$('temp'),lineEl=$('wline'),wBox=$('weatherBox');
  function wmo(c){
    if(c===0)return 'Clear';if(c===1)return 'Mainly clear';if(c===2)return 'Partly cloudy';if(c===3)return 'Overcast';
    if(c===45||c===48)return 'Fog';if(c>=51&&c<=57)return 'Drizzle';if(c>=61&&c<=67)return 'Rain';if(c>=71&&c<=77)return 'Snow';
    if(c>=80&&c<=82)return 'Rain showers';if(c>=85&&c<=86)return 'Snow showers';if(c>=95)return 'Thunderstorm';return 'Unknown';
  }
  function metText(s){
    s=String(s||'');
    if(s.indexOf('thunder')>=0)return 'Thunderstorm';
    if(s.indexOf('sleet')>=0)return 'Sleet';
    if(s.indexOf('snow')>=0)return s.indexOf('showers')>=0?'Snow showers':'Snow';
    if(s.indexOf('rain')>=0)return s.indexOf('showers')>=0?'Rain showers':s.indexOf('light')===0?'Light rain':s.indexOf('heavy')===0?'Heavy rain':'Rain';
    if(s.indexOf('fog')===0)return 'Fog';
    if(s.indexOf('partlycloudy')===0)return 'Partly cloudy';
    if(s.indexOf('cloudy')===0)return 'Overcast';
    if(s.indexOf('fair')===0)return 'Mainly clear';
    if(s.indexOf('clearsky')===0)return 'Clear';
    return '';
  }
  function ft(v){return Math.round(v)+'°'+(W.units==='fahrenheit'?'F':'C')}
  function readJ(key){try{var r=localStorage.getItem(key);return r?JSON.parse(r):null}catch(e){return null}}
  function fetchJSON(url,ms){
    var ctrl=new AbortController(),to=setTimeout(function(){ctrl.abort()},ms||8000);
    return fetch(url,{signal:ctrl.signal}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).finally(function(){clearTimeout(to)});
  }
  function openMeteo(){
    return fetchJSON('https://api.open-meteo.com/v1/forecast?latitude='+W.lat+'&longitude='+W.lon+'&current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max&timezone=auto&temperature_unit='+encodeURIComponent(W.units||'celsius')).then(function(j){
      var c=j&&j.current||{},d=j&&j.daily||{},lo=(d.temperature_2m_min||[])[0],hi=(d.temperature_2m_max||[])[0];
      if(typeof c.temperature_2m!=='number')throw new Error('Bad weather data');
      var line=wmo(c.weather_code);
      if(typeof lo==='number'&&typeof hi==='number')line+=', '+Math.round(lo)+'° to '+Math.round(hi)+'°';
      return {temp:c.temperature_2m,line:line};
    });
  }
  function metNorway(){
    return fetchJSON('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat='+W.lat+'&lon='+W.lon).then(function(j){
      var list=j.properties.timeseries,now=Date.now(),cur=list[0];
      list.forEach(function(x){if(Date.parse(x.time)<=now)cur=x});
      var t=cur.data.instant.details.air_temperature,nx=cur.data.next_1_hours||cur.data.next_6_hours;
      if(typeof t!=='number')throw new Error('Bad weather data');
      return {temp:W.units==='fahrenheit'?t*9/5+32:t,line:metText(nx&&nx.summary.symbol_code)};
    });
  }
  function render(d){tempEl.textContent=ft(d.temp);lineEl.textContent=d.line}
  var busy=false;
  function refresh(force){
    if(busy)return;
    var c=readJ(STORE_KEY),age=c&&c.data&&c.ts?Date.now()-c.ts:Infinity;
    if(age<STALE_MS)render(c.data);
    if(force&&age<60000){toast('Weather is up to date');return}
    if(!force&&age<CACHE_MS)return;
    busy=true;tempEl.classList.add('loading');
    if(!tempEl.textContent){tempEl.textContent='--';lineEl.textContent='Checking weather'}
    openMeteo().catch(metNorway).then(function(d){
      put(STORE_KEY,JSON.stringify({ts:Date.now(),data:d}));render(d);if(force)toast('Weather refreshed');
    }).catch(function(){
      if(age>=STALE_MS){tempEl.textContent='--';lineEl.textContent='Weather unavailable'}
      if(force)toast('Couldn’t refresh the weather');
    }).finally(function(){busy=false;tempEl.classList.remove('loading')});
  }
  wBox.addEventListener('click',function(){refresh(true)});
  wBox.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();refresh(true)}});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)refresh(false)});
  setInterval(function(){if(!document.hidden)refresh(false)},300000);
  refresh(false);

  pollPresence();connectLive();setInterval(pollPresence,20000);

  /* Background music */
  var M=S.music;
  var TR=(M&&M.tracks||[]).filter(function(t){return t&&t.url});
  if(TR.length){
    var cur=0,audio=new Audio(TR[0].url);
    audio.loop=TR.length===1&&M.loop!==false;audio.preload='metadata';
    var sv=parseFloat(store('music:vol'));
    audio.volume=Math.max(0,Math.min(1,isNaN(sv)?(typeof M.volume==='number'?M.volume:0.4):sv));
    var mutedByUser=store('music:on')==='0';

    var icoPlay='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    var icoPause='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
    var icoPrev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2.5v14H6zM19 5v14L9.5 12z"/></svg>';
    var icoNext='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 5H18v14h-2.5zM5 5v14l9.5-7z"/></svg>';
    var icoNote='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v10.6A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>';
    var icoVol='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 8.5a4 4 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    var icoMute='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M15 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

    /* button in the nav */
    var mWrap=el('div','music');
    var mBtn=el('button','music-btn');mBtn.type='button';mBtn.setAttribute('aria-haspopup','true');mBtn.setAttribute('aria-expanded','false');
    mBtn.appendChild(mark('disc',2));mBtn.appendChild(el('span','m-text','Music'));

    /* the player card */
    var mPop=el('div','music-pop');mPop.hidden=true;mPop.setAttribute('role','dialog');mPop.setAttribute('aria-label','Music player');
    var mIn=el('div','mp-in');
    var head=el('div','mp-head');
    var art=el('div','mp-art');
    var meta=el('div','mp-meta');meta.appendChild(el('p','mp-label','Now playing'));var titleEl=el('p','mp-title');meta.appendChild(titleEl);
    head.appendChild(art);head.appendChild(meta);mIn.appendChild(head);
    var seekWrap=el('div','mp-seek');
    var seek=el('input');seek.type='range';seek.min=0;seek.max=100;seek.step=0.1;seek.value=0;seek.disabled=true;seek.setAttribute('aria-label','Seek');
    var times=el('div','mp-time');var tCur=el('span',null,'0:00'),tDur=el('span',null,'0:00');times.appendChild(tCur);times.appendChild(tDur);
    seekWrap.appendChild(seek);seekWrap.appendChild(times);mIn.appendChild(seekWrap);
    var ctl=el('div','mp-controls');
    var mPlay=el('button','mp-play');mPlay.type='button';
    var volBox=el('div','mp-vol');
    var mMute=el('button','mp-mute');mMute.type='button';
    var mSlider=el('input');mSlider.type='range';mSlider.min=0;mSlider.max=1;mSlider.step=0.01;mSlider.value=audio.volume;mSlider.setAttribute('aria-label','Volume');
    var volVal=el('span','mp-vol-val');
    volBox.appendChild(mMute);volBox.appendChild(mSlider);volBox.appendChild(volVal);
    var mPrev=el('button','mp-skip');mPrev.type='button';mPrev.innerHTML=icoPrev;mPrev.setAttribute('aria-label','Previous song');
    var mNext=el('button','mp-skip');mNext.type='button';mNext.innerHTML=icoNext;mNext.setAttribute('aria-label','Next song');
    if(TR.length>1){ctl.classList.add('multi');ctl.appendChild(mPrev);ctl.appendChild(mPlay);ctl.appendChild(mNext)}else ctl.appendChild(mPlay);
    ctl.appendChild(volBox);mIn.appendChild(ctl);
    mPop.appendChild(mIn);
    mWrap.appendChild(mBtn);
    document.body.appendChild(mPop);
    var navHost=$('nav');if(navHost)navHost.appendChild(mWrap);else $('footTag').parentNode.appendChild(mWrap);

    function fmt(s){if(!isFinite(s)||s<0)s=0;var m=Math.floor(s/60),ss=Math.floor(s%60);return m+':'+('0'+ss).slice(-2)}
    function mUI(on){mPlay.innerHTML=on?icoPause:icoPlay;mPlay.setAttribute('aria-label',on?'Pause':'Play');mBtn.classList.toggle('playing',on)}
    function volUI(){var m=audio.muted||audio.volume===0;mMute.innerHTML=m?icoMute:icoVol;mMute.setAttribute('aria-label',audio.muted?'Unmute':'Mute');volVal.textContent=audio.muted?'Muted':Math.round(audio.volume*100)+'%'}
    /* how full a slider looks, 0 to 1 */
    function fill(x){x.style.setProperty('--p',(x.value-x.min)/(x.max-x.min))}
    function mStart(){var p=audio.play();if(p&&p.catch)p.catch(function(){})}
    function showTrack(){
      var t=TR[cur];titleEl.textContent=t.title||'Background music';art.textContent='';
      if(t.cover){var c=el('img','mp-cover');c.src=t.cover;c.alt=(t.title||'Song')+' cover';art.appendChild(c)}else art.innerHTML=icoNote;
    }
    function goTrack(i){
      cur=(i+TR.length)%TR.length;seeking=false;
      seek.value=0;fill(seek);seek.disabled=true;tCur.textContent=tDur.textContent='0:00';
      showTrack();audio.src=TR[cur].url;mStart();
    }
    mUI(false);volUI();showTrack();fill(seek);fill(mSlider);

    audio.addEventListener('play',function(){mUI(true);put('music:on','1')});
    audio.addEventListener('pause',function(){mUI(false)});
    audio.addEventListener('error',function(){if(!audio.paused)toast('Couldn’t play that song');mUI(false)});
    audio.addEventListener('loadedmetadata',function(){if(isFinite(audio.duration)){seek.disabled=false;tDur.textContent=fmt(audio.duration)}});
    var seeking=false;
    audio.addEventListener('timeupdate',function(){
      if(seeking||!isFinite(audio.duration))return;
      seek.value=(audio.currentTime/audio.duration)*100;fill(seek);tCur.textContent=fmt(audio.currentTime);
    });
    seek.addEventListener('input',function(){seeking=true;fill(seek);if(isFinite(audio.duration))tCur.textContent=fmt(audio.duration*seek.value/100)});
    seek.addEventListener('change',function(){if(isFinite(audio.duration))audio.currentTime=audio.duration*seek.value/100;seeking=false});

    mPrev.addEventListener('click',function(){if(audio.currentTime>3)audio.currentTime=0;else goTrack(cur-1)});
    mNext.addEventListener('click',function(){goTrack(cur+1)});
    audio.addEventListener('ended',function(){if(TR.length>1&&(cur<TR.length-1||M.loop!==false))goTrack(cur+1)});
    mPlay.addEventListener('click',function(){if(audio.paused)mStart();else{audio.pause();put('music:on','0')}});
    mSlider.addEventListener('input',function(){fill(mSlider);audio.volume=parseFloat(mSlider.value);if(audio.volume>0)audio.muted=false;put('music:vol',mSlider.value);volUI()});
    mMute.addEventListener('click',function(){audio.muted=!audio.muted;volUI()});

    var moved=false;
    function placePop(){var r=(navTog.offsetWidth?navTog:mBtn).getBoundingClientRect(),w=mPop.offsetWidth||320;var left=Math.min(Math.max(10,r.right-w),window.innerWidth-w-10);mPop.style.top=(r.bottom+10)+'px';mPop.style.left=left+'px'}
    function openPop(){moved=false;mPop.hidden=false;placePop();mBtn.setAttribute('aria-expanded','true')}
    function closePop(){mPop.hidden=true;mBtn.setAttribute('aria-expanded','false')}
    mBtn.addEventListener('click',function(e){e.stopPropagation();mPop.hidden?openPop():closePop()});
    document.addEventListener('click',function(e){if(!mPop.hidden&&!mPop.contains(e.target)&&!mBtn.contains(e.target))closePop()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mPop.hidden)closePop()});
    window.addEventListener('resize',function(){if(!mPop.hidden&&!moved)placePop()});
    window.addEventListener('scroll',function(){if(!mPop.hidden&&!moved)placePop()},true);

    /* drag the card around by its header */
    var drag=null;
    head.addEventListener('pointerdown',function(e){
      var r=mPop.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,l:r.left,t:r.top};moved=true;
      try{head.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();
    });
    head.addEventListener('pointermove',function(e){
      if(!drag)return;
      var w=mPop.offsetWidth,h=mPop.offsetHeight;
      var nl=Math.min(Math.max(6,drag.l+(e.clientX-drag.x)),window.innerWidth-w-6);
      var nt=Math.min(Math.max(6,drag.t+(e.clientY-drag.y)),window.innerHeight-h-6);
      mPop.style.left=nl+'px';mPop.style.top=nt+'px';
    });
    function endDrag(e){drag=null;try{head.releasePointerCapture(e.pointerId)}catch(_){}}
    head.addEventListener('pointerup',endDrag);head.addEventListener('pointercancel',endDrag);

    /* try to autoplay, and if the browser blocks it, start on the first click or key */
    if(M.autoplay!==false&&!mutedByUser){
      mStart();
      /* click works on phones too, pointerdown doesn't */
      var arm=function(e){if(mPop.contains(e.target))return;if(audio.paused)mStart()};
      var disarm=function(){document.removeEventListener('click',arm,true);document.removeEventListener('keydown',arm,true)};
      document.addEventListener('click',arm,true);
      document.addEventListener('keydown',arm,true);
      audio.addEventListener('playing',disarm);
      mPop.addEventListener('click',disarm);
    }
  }

  /* Protection */
  var PR=S.protect||{};
  function inField(t){return t&&(t.closest&&t.closest('input,textarea,select,[contenteditable]'))}
  /* stop other sites framing this one */
  if(window.top!==window.self){try{window.top.location=window.location.href}catch(e){}}
  var hosts=(PR.allowedHosts||[]).map(function(x){return String(x).toLowerCase().replace(/^www\./,'')});
  var host=location.hostname.toLowerCase().replace(/^www\./,'');
  if(hosts.length&&location.protocol.indexOf('http')===0&&host!=='localhost'&&hosts.indexOf(host)<0){
    var lock=el('div','copy-lock'),lw=el('div');
    lw.appendChild(el('h2',null,'Not the original'));
    lw.appendChild(el('p',null,'This is a copy of '+S.name+'’s website. Please visit the real one.'));
    var la=el('a','btn btn-primary','Go to the real site');la.href='https://'+hosts[0];lw.appendChild(la);
    lock.appendChild(lw);document.body.appendChild(lock);
  }
  if(PR.blockShortcuts!==false){
    document.addEventListener('contextmenu',function(e){if(!inField(e.target))e.preventDefault()});
    document.addEventListener('dragstart',function(e){if(e.target.tagName==='IMG')e.preventDefault()});
    document.addEventListener('keydown',function(e){
      var k=(e.key||'').toLowerCase(),mod=e.ctrlKey||e.metaKey;
      var bad=k==='f12'||(mod&&(k==='u'||k==='s'||k==='p'))||(mod&&!inField(e.target)&&(k==='c'||k==='x'||k==='a'))||(mod&&(e.shiftKey||e.altKey)&&(k==='i'||k==='j'||k==='c'));
      if(bad){e.preventDefault();toast(L.blocked)}
    });
  }
  /* no selecting, copying, cutting, pasting or dragging */
  if(PR.blockCopy!==false){
    document.documentElement.classList.add('no-copy');
    ['copy','cut','paste','selectstart','dragstart','drop'].forEach(function(ev){
      document.addEventListener(ev,function(e){
        var t=e.target.nodeType===3?e.target.parentNode:e.target;
        if(inField(t))return;
        e.preventDefault();
        if(ev==='copy'||ev==='cut')toast(L.blocked);
      });
    });
  }
  try{console.log('%cHey, this is '+S.name+'’s site.','font-size:16px;font-weight:700;color:#c084fc');console.log('Please don’t copy or reupload it. If you like something, just ask on Discord.')}catch(e){}
})();
