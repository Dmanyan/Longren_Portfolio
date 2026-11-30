'use strict';
(() => {
  const data = window.PORTFOLIO;
  if (!data) return;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const $ = selector => document.querySelector(selector);
  const href = id => `projects/${encodeURIComponent(id)}/index.html`;
  const order = data.work.map(item=>item.id);
  const disciplines = {'all':'All work', 'level-design':'Level Design', 'game-design':'Game Design', 'p5js':'p5.js'};
  const workProjects = data.work.map(entry=>({...data.projects.concat(data.workExtras).find(p=>p.id===entry.id), section:entry.section}));
  const projects = [...data.projects].sort((a,b) => order.indexOf(a.id) - order.indexOf(b.id));
  const media = {
    'fight-back': {image:'assets/fight-back/cover-night-estate.png', alt:'Fight Back illustrated cover with a country house and branching paths lit by warm lamps at night', caption:'Fight Back — cover illustration inspired by the level.'},
    'imland': {image:'assets/imland.jpg', alt:'IMLAND cover with floating islands, palm trees, a whale and a skull', caption:'Official IMLAND cover from itch.io.'},
    'this-is-not-a-game': {image:'assets/this-is-not-a-game.jpg', alt:'This is not a Game cover with a corridor, landscape and a crowd of silhouettes', caption:'Official This is not a Game cover from itch.io.'},
    'battle-sim': {image:'assets/old-assets-vs.png', alt:'old assets VS pixel-art character', caption:'old assets VS — project artwork.'},
    'different-violin': {image:'assets/different-violin.png', alt:'Different Violin project cover'},
    'simply-train-stuff': {image:'assets/simply-train-stuff.png', alt:'Simply Train Stuff black-and-white pixel-art cover', caption:'Official Simply Train Stuff cover from itch.io.'},
    'pigeon-wall': {image:'assets/pigeon-wall.jpg', alt:'Pigeon Wall cover: a top-hat-wearing pigeon above a city', caption:'Official Pigeon Wall cover from itch.io.'},
    'last-step': {image:'assets/last-step.png', heroImage:'assets/last-step.png', heroAlt:'Last Step title artwork with the main character, a medicine bottle, and the game title', gameplayGif:'assets/last-step-gameplay.gif?v=large-24fps', alt:'Last Step title artwork with the main character, a medicine bottle, and the game title', caption:'Last Step title artwork. Team artwork; my role: level design and shared concept / narrative.'},
    'dmans-intern': {image:'assets/dmans-intern.png',alt:"Dman’s Intern pixel-art title screen", caption:'Dman’s Intern — original game title screen.'},
    'dman-sim': {image:'assets/dman-sim.png',alt:'Dman Sim pixel-art project icon',caption:'Original Dman Sim project icon.'},
    'greeting-driving': {image:'assets/greeting-driving.jpg',alt:'Greeting Driving project artwork',caption:'Original Greeting Driving project cover.'}
  };
  const art = [
    {image:'assets/night-landscape.png',title:'Night landscape'},
    {image:'assets/body-city.jpg',title:'Body City'},
    {image:'assets/leafy-sea-dragon.jpg',title:'Leafy Sea Dragon Mermaid'}
  ];
  const gallery = [art[1], art[2], {image:'assets/friends-combo.jpg',title:'The Friends Combo'}, {image:'assets/climb-to-the-top.jpg',title:'Climb to the Top'}];

  function diagram(type) {
    let shapes = '', bgClass = 'thumb-map';
    if (type === 'battle-sim') {
      bgClass='thumb-battle';
      shapes+='<rect x="65" y="90" width="390" height="225" rx="5" fill="#d0d2bc" stroke="#a9b297"/><path d="M260 90V315M65 165H455M65 240H455M143 90V315M221 90V315M299 90V315M377 90V315" stroke="#b3bda3"/>';
      [[105,128],[182,203],[105,278]].forEach(([x,y])=>{shapes+=`<rect x="${x-17}" y="${y-19}" width="34" height="35" fill="#657d4b"/><rect x="${x-8}" y="${y-10}" width="6" height="6" fill="#e3f6bd"/><rect x="${x+4}" y="${y-10}" width="6" height="6" fill="#e3f6bd"/><path d="M${x-10} ${y+9}h20" stroke="#263c1b" stroke-width="3"/>`;});
      [[416,128],[340,203],[416,278]].forEach(([x,y])=>{shapes+=`<path d="M${x} ${y-23}L${x+22} ${y+17}H${x-22}Z" fill="#ba6d4c"/><circle cx="${x}" cy="${y+2}" r="5" fill="#efc1a7"/>`;});
      shapes+='<text x="65" y="60" fill="#4d6140" font-size="14" font-family="monospace">DEPLOY</text><text x="350" y="60" fill="#986145" font-size="14" font-family="monospace">RESOLVE</text><text x="65" y="350" fill="#647454" font-size="12" font-family="monospace">UNITS + RESOURCES + RULES</text>';
    } else {
      shapes+='<rect x="100" y="75" width="320" height="220" rx="10" fill="#506747" stroke="#8aa978" stroke-width="2"/><path d="M120 115V95H140m240 0h20v20m0 140v20h-20m-240 0h-20v-20" fill="none" stroke="#d4fa71" stroke-width="3"/><rect x="200" y="125" width="18" height="25" fill="#d4fa71"/><rect x="300" y="125" width="18" height="25" fill="#d4fa71"/><path d="M198 190V210H318V190" fill="none" stroke="#d4fa71" stroke-width="12"/><circle cx="260" cy="310" r="8" fill="#d4fa71"/><text x="145" y="355" fill="#c5d7b7" font-size="13" font-family="monospace">INPUT. PIXELS. FEEDBACK.</text>';
    }
    return `<div class="diagram-thumb ${bgClass}"><svg viewBox="0 0 520 390" aria-hidden="true">${shapes}</svg><span class="diagram-caption">CONCEPT ILLUSTRATION</span></div>`;
  }
  function projectVisual(project, full=false) {
    if(project.id==='type-in-play')return '<div class="type-art-cover" aria-hidden="true"><span>Aa</span><span>Bb.</span><small>TYPE IN PLAY</small></div>';
    const item=media[project.id];
    if(item) return `<img src="${full && item.heroImage ? item.heroImage : item.image}" alt="${esc(full && item.heroAlt ? item.heroAlt : item.alt)}" ${full?'fetchpriority="high"':'loading="lazy"'} ${project.id==='dman-sim'?'class="pixel-cover"':project.id==='battle-sim'?'class="asset-cover"':''}>`;
    return diagram(project.id);
  }
  function projectCoverDestination(project) {
    const links=(project.links || []).flatMap(link=>{
      try {
        const url=new URL(link.url);
        return ['https:','http:'].includes(url.protocol) ? [{url:link.url,host:url.hostname,path:url.pathname}] : [];
      } catch {return [];}
    });
    const isItch=link=>(link.host==='itch.io' || link.host.endsWith('.itch.io')) && link.path!=='/';
    const isP5=link=>link.host==='editor.p5js.org' && /\/full\/[^/]+/.test(link.path);
    const destination=links.find(link=>isItch(link) || isP5(link)) || links[0];
    if(!destination)return null;
    return {url:destination.url,label:project.coverLabel || (isItch(destination)?'Open on itch.io':isP5(destination)?'Open p5.js sketch':'Open project')};
  }
  function clickableProjectCover(project) {
    if(project.overviewVideo && /^[A-Za-z0-9_-]{11}$/.test(project.overviewVideo.id))return renderOverviewVideo(project);
    const destination=projectCoverDestination(project);
    const visual=`<div class="case-cover">${projectVisual(project,true)}</div>`;
    const caption=media[project.id]?.caption || 'Concept diagram created for this portfolio to explain the project; not an original game screenshot.';
    const cover=destination
      ? `<a class="project-cover-link" href="${esc(destination.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(project.title)} — ${esc(destination.label)} (opens in a new tab)">${visual}<span class="project-cover-action">${esc(destination.label)}<span class="project-cover-note">Opens in a new tab</span></span></a>`
      : visual;
    return `<figure class="project-cover">${cover}<figcaption class="cover-caption">${esc(caption)}</figcaption></figure>`;
  }
  function renderHome() {
    const grid=$('#project-grid');
    if(!grid)return;
    grid.innerHTML=workProjects.map(p=>`<article class="project-card" data-group="${p.section}" data-project="${p.id}"><a href="${esc(p.externalUrl || href(p.id))}"${p.externalUrl?' target="_blank" rel="noopener noreferrer"':''} aria-label="View ${esc(p.title)}"><div class="project-image">${projectVisual(p)}<span class="project-category">${esc(disciplines[p.section])}</span></div><div class="project-info"><div class="project-title-row"><h3>${esc(p.title)}</h3><span class="project-tools">${esc(p.tools.slice(0,2).join(' / '))}</span></div><p>${esc(p.summary)}</p></div></a></article>`).join('');
    const filterButtons=[...document.querySelectorAll('.filter')];
    filterButtons.forEach(button=>{
      const section=button.dataset.filter;
      button.querySelector('[data-count]').textContent=section==='all'?workProjects.length:workProjects.filter(p=>p.section===section).length;
      button.addEventListener('click',()=>{
        filterButtons.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
        let count=0;
        grid.querySelectorAll('.project-card').forEach(card=>{card.hidden=section!=='all'&&card.dataset.group!==section;if(!card.hidden)count++;});
        $('#work-view-title').textContent=disciplines[section];
        $('#filter-status').textContent=`${disciplines[section]}: ${count} ${count===1?'project':'projects'}.`;
      });
    });
    let current=0;
    function showArt(){const a=art[current];$('#hero-image').src=a.image;$('#hero-image').alt=`${a.title}, an original illustration by Longren Yan`;$('#hero-art-title').textContent=a.title;$('#art-count').textContent=`${String(current+1).padStart(2,'0')} / 03`;}
    showArt();
    $('#shuffle-art').addEventListener('click',()=>{current=(current+1)%art.length;showArt();});
    $('#art-gallery').innerHTML=gallery.map((a,i)=>`<button class="art-tile" data-art="${i}" aria-label="Enlarge ${esc(a.title)}"><img src="${a.image}" alt="${esc(a.title)}, original artwork by Longren Yan" loading="lazy"><span>${esc(a.title)}</span></button>`).join('');
    const dialog=$('#art-dialog');
    document.querySelectorAll('.art-tile').forEach(b=>b.addEventListener('click',()=>{const a=gallery[Number(b.dataset.art)];dialog.querySelector('img').src=a.image;dialog.querySelector('img').alt=a.title;dialog.querySelector('p').textContent=`${a.title} · Artwork by Longren Yan`;dialog.showModal();}));
    dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
    $('#copy-email').addEventListener('click',async()=>{
      try {await navigator.clipboard.writeText(data.profile.email);$('#copy-status').textContent='Email copied.';}
      catch {$('#copy-status').textContent='Select the email address to copy it, or click to email.';}
    });
  }

  function setupNav(){
    const toggle=$('.menu-toggle'),nav=$('#main-nav');
    if(!toggle||!nav)return;
    toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);toggle.querySelector('span').textContent=open?'−':'+';});
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');toggle.querySelector('span').textContent='+';}));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle.click();toggle.focus();}});
  }
  function paragraphs(value){return (Array.isArray(value)?value:[value]).map(text=>`<p>${esc(text)}</p>`).join('');}
  function flow(items){return `<div class="flow-diagram">${items.map(([label,title,text])=>`<div class="flow-step"><span>${esc(label)}</span><strong>${esc(title)}</strong><p>${esc(text)}</p></div>`).join('')}</div>`;}
  // Both project layouts use the same gallery; add images in content.js.
  function renderIterationCarousel(p){
    const images=(p.iterationImages || []).filter(item=>item.src);
    if(!images.length)return '';
    return '<div class="iteration-carousel" data-iteration-carousel role="region" aria-roledescription="carousel" aria-label="'+esc(p.title)+' design iterations" tabindex="0">'+
      '<div class="iteration-carousel-heading"><h3>Iterations overview</h3><span class="iteration-carousel-count" aria-live="polite" aria-atomic="true">1–'+Math.min(3,images.length)+' / '+images.length+'</span></div>'+
      '<div class="iteration-carousel-window"><button class="iteration-carousel-arrow iteration-carousel-prev" type="button" aria-label="Previous iteration image" disabled><span aria-hidden="true">‹</span></button><div class="iteration-carousel-viewport"><div class="iteration-carousel-track">'+
      images.map((item,index)=>'<figure class="iteration-carousel-card" role="group" aria-roledescription="slide" aria-label="'+(index+1)+' of '+images.length+'"'+(index>=3?' aria-hidden="true" inert':'')+'><a href="'+esc(item.src)+'" target="_blank" rel="noopener noreferrer" aria-label="View full-size '+esc(item.title || 'iteration image')+' (opens in a new tab)"'+(index>=3?' tabindex="-1"':'')+'><img src="'+esc(item.src)+'" alt="'+esc(item.alt || item.title || p.title+' design iteration')+'" loading="lazy" decoding="async"></a><figcaption><strong>'+esc(item.title || 'Design iteration')+'</strong>'+(item.caption?'<span>'+esc(item.caption)+'</span>':'')+'</figcaption></figure>').join('')+
      '</div></div><button class="iteration-carousel-arrow iteration-carousel-next" type="button" aria-label="Next iteration image"'+(images.length<=3?' disabled':'')+'><span aria-hidden="true">›</span></button></div><p class="iteration-carousel-hint">Click an image to view it full size.</p></div>';
  }
  function setupIterationCarousels(){
    document.querySelectorAll('[data-iteration-carousel]').forEach(carousel=>{
      const cards=[...carousel.querySelectorAll('.iteration-carousel-card')];
      const viewport=carousel.querySelector('.iteration-carousel-viewport');
      const track=carousel.querySelector('.iteration-carousel-track');
      const previous=carousel.querySelector('.iteration-carousel-prev'),next=carousel.querySelector('.iteration-carousel-next');
      const visibleCount=Math.min(3,cards.length),lastStart=Math.max(0,cards.length-visibleCount);
      let start=0;
      const position=()=>{
        track.style.transform='translateX(-'+(cards[start]?.offsetLeft || 0)+'px)';
        carousel.style.setProperty('--iteration-arrow-top',(cards[0].querySelector('a').offsetHeight/2)+'px');
      };
      const show=index=>{
        start=Math.max(0,Math.min(lastStart,index));
        cards.forEach((card,index)=>{
          const visible=index>=start&&index<start+visibleCount;
          if(!visible&&card.contains(document.activeElement))carousel.focus({preventScroll:true});
          card.inert=!visible;
          if(visible)card.removeAttribute('aria-hidden');else card.setAttribute('aria-hidden','true');
          card.querySelector('a').tabIndex=visible?0:-1;
        });
        previous.disabled=start===0;next.disabled=start===lastStart;
        carousel.querySelector('.iteration-carousel-count').textContent=(start+1)+'–'+(start+visibleCount)+' / '+cards.length;
        position();
      };
      previous.addEventListener('click',()=>show(start-1));
      next.addEventListener('click',()=>show(start+1));
      carousel.addEventListener('keydown',event=>{
        if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
        event.preventDefault();
        show(event.key==='Home'?0:event.key==='End'?lastStart:start+(event.key==='ArrowLeft'?-1:1));
      });
      show(0);
      if(typeof ResizeObserver!=='undefined')new ResizeObserver(position).observe(viewport);
      else window.addEventListener('resize',position);
    });
  }
  function projectGallery(p){
    const iteration=renderIterationCarousel(p);
    const items=(p.images || p.caseStudy?.images || []).filter(item=>item.src);
    if(!items.length && iteration)return iteration;
    if(!items.length)return '<div class="photo-gallery photo-gallery-empty"><div class="project-gallery-slot"><span aria-hidden="true">+</span><strong>Project images</strong><p>Screenshots, sketches &amp; process images coming soon.</p></div></div>';
    return `${iteration}<figure class="photo-gallery" data-photo-gallery role="region" aria-roledescription="carousel" aria-label="${esc(p.title)} images">
      <div class="photo-gallery-stage">
        ${items.map((item,index)=>`<div class="photo-gallery-slide" data-caption="${esc(item.caption || '')}" role="group" aria-roledescription="slide" aria-label="${index+1} of ${items.length}"${index?' hidden':''}><img src="${esc(item.src)}" alt="${esc(item.alt || p.title+' project image')}" loading="lazy" decoding="async"></div>`).join('')}
        ${items.length>1?'<button class="photo-gallery-arrow photo-gallery-prev" type="button" aria-label="Previous image"><span aria-hidden="true">‹</span></button><button class="photo-gallery-arrow photo-gallery-next" type="button" aria-label="Next image"><span aria-hidden="true">›</span></button>':''}
      </div>
      <figcaption class="photo-gallery-caption" aria-live="polite" aria-atomic="true"><span class="photo-gallery-count">1 / ${items.length}</span><span class="photo-gallery-description">${esc(items[0].caption || '')}</span></figcaption>
      <a class="photo-gallery-original" href="${esc(items[0].src)}" target="_blank" rel="noopener noreferrer">View full-size image<span class="sr-only"> (opens in a new tab)</span></a>
    </figure>`;
  }
  function setupProjectGalleries(){
    document.querySelectorAll('[data-photo-gallery]').forEach(gallery=>{
      const slides=Array.from(gallery.querySelectorAll('.photo-gallery-slide'));
      let current=0;
      const show=index=>{
        current=(index+slides.length)%slides.length;
        slides.forEach((slide,i)=>{slide.hidden=i!==current;});
        gallery.querySelector('.photo-gallery-count').textContent=(current+1)+' / '+slides.length;
        gallery.querySelector('.photo-gallery-description').textContent=slides[current].dataset.caption;
        gallery.querySelector('.photo-gallery-original').href=slides[current].querySelector('img').getAttribute('src');
      };
      gallery.querySelector('.photo-gallery-prev')?.addEventListener('click',()=>show(current-1));
      gallery.querySelector('.photo-gallery-next')?.addEventListener('click',()=>show(current+1));
      if(slides.length>1)gallery.addEventListener('keydown',event=>{
        if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
        event.preventDefault();
        show(event.key==='Home'?0:event.key==='End'?slides.length-1:current+(event.key==='ArrowLeft'?-1:1));
      });
    });
  }
  function renderLevelAtlas(p){
    const levels=p.levelAtlas.levels;
    const imageCard=(level,kind,label)=>{
      const src=level.images[kind];
      const alt=kind==='sketch'?'Hand-drawn layout for Last Step level '+level.number:kind==='plan'?'Tile plan for Last Step level '+level.number+', '+level.bounds+' bounds':'Recorded gameplay of Last Step level '+level.number;
      return '<figure class="level-image-card level-image-'+kind+'"><figcaption>'+label+'</figcaption>'+(src?'<button type="button" class="level-image-open" data-level-image data-image-title="Level '+String(level.number).padStart(2,'0')+' · '+label+'" aria-label="Enlarge level '+level.number+' '+label.toLowerCase()+'"><img src="'+esc(src)+'" alt="'+esc(alt)+'" loading="lazy" decoding="async"></button>':'<div class="level-sketch-empty"><p>No matching sketch available.</p></div>')+'</figure>';
    };
    return '<div class="level-atlas" data-level-atlas role="region" aria-roledescription="carousel" aria-label="Last Step level design">'+
      '<div class="level-atlas-toolbar"><p>Sketch · Whiteboard · In-game</p><label>Jump to level<select aria-label="Choose a level">'+levels.map((level,i)=>'<option value="'+i+'">'+String(level.number).padStart(2,'0')+' · '+esc(level.title)+'</option>').join('')+'</select></label></div>'+
      levels.map((level,i)=>'<article class="level-atlas-slide" data-level-number="'+level.number+'" role="group" aria-roledescription="slide" aria-label="Level '+level.number+' of '+levels.length+'"'+(i?' hidden':'')+'>'+
        '<header class="level-atlas-heading"><div><p class="level-atlas-number">LEVEL '+String(level.number).padStart(2,'0')+' / '+levels.length+'</p><h3>'+esc(level.title)+'</h3></div><dl class="level-atlas-stats"><div><dt>Starting steps</dt><dd>'+level.steps+'</dd></div><div><dt>Clones</dt><dd>'+level.clones+'</dd></div></dl></header>'+
        '<div class="level-atlas-visuals"><div class="level-media-grid">'+imageCard(level,'plan','Whiteboard')+imageCard(level,'sketch','Sketch')+imageCard(level,'gameplay','In-game')+'</div><button type="button" class="level-atlas-arrow level-atlas-prev" aria-label="Previous level"><span aria-hidden="true">‹</span></button><button type="button" class="level-atlas-arrow level-atlas-next" aria-label="Next level"><span aria-hidden="true">›</span></button></div>'+
        '<div class="level-atlas-description"><p>'+esc(level.description)+'</p>'+(level.revisionNote?'<p class="level-revision"><strong>From sketch to game</strong>'+esc(level.revisionNote)+'</p>':'')+
        (level.route?'<details class="level-route"><summary>How the clone route works</summary><ol>'+level.route.map(step=>'<li><h4>'+esc(step.title)+'</h4><span>'+esc(step.steps)+' steps</span><p>'+esc(step.description)+'</p></li>').join('')+'</ol></details>':'')+'</div></article>').join('')+
      '<p class="level-atlas-status sr-only" role="status" aria-live="polite" aria-atomic="true">Level 1 of '+levels.length+': '+esc(levels[0].title)+'</p>'+
      '<details class="level-map-key"><summary>Read the whiteboard symbols</summary><p>The diagrams follow the recorded game. One square is one tile; matching letters identify matching mechanism colors.</p><div class="level-key-items"><span><i class="level-symbol-start">▲</i>Start</span><span><i class="level-symbol-cure"><svg viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(-40 12 12)" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="8" width="16" height="8" rx="4"/><path d="M12 8v8"/></g></svg></i>Cure</span><span><i class="level-symbol-switch">R</i>Switch</span><span><i class="level-symbol-gate">R</i>Gate</span><span><i class="level-symbol-portal">◇</i>Portal</span><span><i class="level-symbol-counter">6</i>Countdown wall</span></div></details>'+
      '<p class="level-atlas-note">Hand-drawn layouts by Longren Yan. Gameplay artwork by the Last Step team. Select any image to view it larger.</p></div>'+
      '<dialog class="level-image-dialog" aria-labelledby="level-image-title"><header><h2 id="level-image-title">Level image</h2><form method="dialog"><button type="submit" aria-label="Close enlarged image">Close</button></form></header><img alt=""></dialog>';
  }
  function setupLevelAtlas(){
    const atlas=document.querySelector('[data-level-atlas]');if(!atlas)return;
    const slides=Array.from(atlas.querySelectorAll('.level-atlas-slide'));
    const select=atlas.querySelector('select');
    const dialog=document.querySelector('.level-image-dialog');
    let current=0;
    const show=(index,focusSide)=>{
      const previous=slides[current];
      current=(index+slides.length)%slides.length;
      slides.forEach((slide,i)=>{slide.hidden=i!==current;});
      if(previous!==slides[current])previous.querySelectorAll('details[open]').forEach(detail=>{detail.open=false;});
      select.value=String(current);
      atlas.querySelector('.level-atlas-status').textContent='Level '+(current+1)+' of '+slides.length+': '+slides[current].querySelector('h3').textContent;
      if(focusSide)slides[current].querySelector('.level-atlas-'+focusSide).focus({preventScroll:true});
    };
    atlas.querySelectorAll('.level-atlas-prev').forEach(button=>button.addEventListener('click',()=>show(current-1,'prev')));
    atlas.querySelectorAll('.level-atlas-next').forEach(button=>button.addEventListener('click',()=>show(current+1,'next')));
    select.addEventListener('change',()=>show(Number(select.value)));
    atlas.addEventListener('keydown',event=>{
      if(event.target===select||!event.target.closest('.level-atlas-arrow'))return;
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();
      const index=event.key==='Home'?0:event.key==='End'?slides.length-1:current+(event.key==='ArrowLeft'?-1:1);
      show(index,event.target.classList.contains('level-atlas-prev')?'prev':'next');
    });
    atlas.querySelectorAll('[data-level-image]').forEach(button=>button.addEventListener('click',()=>{
      const image=button.querySelector('img');
      dialog.querySelector('img').src=image.getAttribute('src');dialog.querySelector('img').alt=image.alt;
      dialog.querySelector('h2').textContent=button.dataset.imageTitle;
      dialog.showModal();
    }));
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
    dialog.addEventListener('close',()=>dialog.querySelector('img').removeAttribute('src'));
  }
  function youtubeGroups(p) {
    return (p.videoCollection?.groups || []).map(group=>({...group,items:(group.items || []).filter(item=>/^[A-Za-z0-9_-]{11}$/.test(item.id))})).filter(group=>group.items.length);
  }
  function renderOverviewVideo(p) {
    const clip=p.overviewVideo;
    const video=`<div class="youtube-collection youtube-overview" data-youtube-overview><h3>${esc(clip.title)}</h3><div class="youtube-stage"></div>${clip.description?`<p class="youtube-current-description">${esc(clip.description)}</p>`:''}</div>`;
    if(!p.overviewFacts?.length)return video;
    const destination=projectCoverDestination(p);
    const links=p.links.filter(link=>link.url!==destination?.url).map(link=>'<a class="button ink" href="'+esc(link.url)+'" target="_blank" rel="noopener noreferrer">'+esc(link.label)+' <span aria-hidden="true">+</span></a>').join('');
    const facts='<div class="project-overview-facts"><dl>'+p.overviewFacts.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>'+(links?'<div class="case-links">'+links+'</div>':'')+'</div>';
    return '<div class="project-overview-layout">'+video+facts+'</div>';

  }
  function renderBeatChart(chart){
    return `<figure class="beat-chart"><h3>${esc(chart.title)}</h3><a class="project-reference-image" href="${esc(chart.src)}" target="_blank" rel="noopener noreferrer" aria-label="View full-size beat chart (opens in a new tab)"><img src="${esc(chart.src)}" alt="${esc(chart.alt)}" loading="lazy" width="1275" height="754"></a><figcaption>${esc(chart.caption)}</figcaption><a class="photo-gallery-original" href="${esc(chart.src)}" target="_blank" rel="noopener noreferrer">View full-size chart<span class="sr-only"> (opens in a new tab)</span></a></figure>`;
  }
  function renderYouTubeCollection(p) {
    const groups=youtubeGroups(p);
    if(!groups.length)return '';
    const first=groups[0].items[0];
    let index=0;
    return `<section id="explore" class="case-section"><div class="eyebrow dark">See the level in motion</div><h2>${esc(p.videoCollection.title || 'Video walkthrough.')}</h2><div${p.videoCollection.chart?' class="beat-walkthrough-layout"':''}><div class="youtube-collection" data-youtube-collection>
      <label class="youtube-select-label" for="project-video-select">Choose a video</label><select id="project-video-select" class="youtube-select">${groups.map(group=>`<optgroup label="${esc(group.title)}">${group.items.map(item=>`<option value="${index++}">${esc(item.title)}</option>`).join('')}</optgroup>`).join('')}</select>
      <div class="youtube-stage"></div>
      <div class="youtube-current" aria-live="polite" aria-atomic="true"><p class="youtube-group-name">${esc(groups[0].title)}</p><h3 class="youtube-current-title">${esc(first.title)}</h3><p class="youtube-current-description"${first.description?'':' hidden'}>${esc(first.description || '')}</p></div>
      ${p.videoCollection.pendingNote?`<p class="youtube-pending">${esc(p.videoCollection.pendingNote)}</p>`:''}
    </div>${p.videoCollection.chart?renderBeatChart(p.videoCollection.chart):''}</div></section>`;
  }
  function renderTechniqueVideos(p) {
    const clips=(p.techniqueVideos || []).filter(clip=>/^[A-Za-z0-9_-]{11}$/.test(clip.id));
    if(!clips.length)return '';
    return `<section id="techniques" class="case-section"><div class="eyebrow dark">A closer look at the details</div><h2>Technique highlights.</h2><div class="youtube-techniques-grid">${clips.map(clip=>`<article class="youtube-collection youtube-technique" data-technique-video="${esc(clip.id)}"><h3>${esc(clip.title)}</h3><div class="youtube-technique-media"><div class="youtube-stage"></div>${(clip.images || []).some(image=>image.src)?`<div class="youtube-technique-images">${clip.images.filter(image=>image.src).map(image=>`<figure><a href="${esc(image.src)}" target="_blank" rel="noopener noreferrer" aria-label="View full-size image: ${esc(image.alt || clip.title)}"><img src="${esc(image.src)}" alt="${esc(image.alt || clip.title)}" loading="lazy"></a>${image.caption?`<figcaption>${esc(image.caption)}</figcaption>`:''}</figure>`).join('')}</div>`:''}</div><div class="youtube-technique-copy"><p class="youtube-current-description${clip.description?'':' youtube-description-pending'}">${esc(clip.description || 'Description coming soon.')}</p>${(clip.details || []).length?`<dl class="youtube-technique-details">${clip.details.map(detail=>`<div><dt>${esc(detail.label)}</dt><dd>${esc(detail.text)}</dd></div>`).join('')}</dl>`:''}</div></article>`).join('')}</div></section>`;
  }
  let activeProjectVideo=null;
  function createProjectVideoPlayer(stage,p) {
    let currentClip;
    const local=location.protocol==='file:';
    const player={show(clip){
      if(activeProjectVideo===player)activeProjectVideo=null;
      currentClip=clip;
      const url='https://www.youtube.com/watch?v='+clip.id;
      const action=local?`<a class="youtube-play" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${esc(clip.title)} on YouTube (opens in a new tab)"><span aria-hidden="true">▷</span>Watch on YouTube</a>`:`<button class="youtube-play" type="button" aria-label="Play ${esc(clip.title)}"><span aria-hidden="true">▷</span>Play video</button>`;
      stage.innerHTML=`<img src="https://i.ytimg.com/vi/${clip.id}/hqdefault.jpg" alt="${esc(clip.title)} video preview" loading="lazy" decoding="async">${action}`;
      stage.querySelector('button')?.addEventListener('click',()=>{
        // The overview and walkthrough share one active playback session.
        if(activeProjectVideo)activeProjectVideo.show(activeProjectVideo.clip);
        const frame=document.createElement('iframe');
        frame.src='https://www.youtube-nocookie.com/embed/'+clip.id+'?autoplay=1&rel=0';
        frame.title=p.title+' — '+clip.title;
        frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen=true;
        frame.referrerPolicy='strict-origin-when-cross-origin';
        stage.replaceChildren(frame);frame.focus();
        activeProjectVideo=player;
      });
    },get clip(){return currentClip;}};
    return player;
  }
  function setupOverviewVideo(p) {
    const stage=document.querySelector('[data-youtube-overview] .youtube-stage');
    if(stage && p.overviewVideo)createProjectVideoPlayer(stage,p).show(p.overviewVideo);
  }
  function setupTechniqueVideos(p) {
    document.querySelectorAll('[data-technique-video]').forEach(card=>{
      const clip=p.techniqueVideos.find(item=>item.id===card.dataset.techniqueVideo);
      if(clip)createProjectVideoPlayer(card.querySelector('.youtube-stage'),p).show(clip);
    });
    if(p.techniqueVideos?.length){
      const link=document.createElement('a');link.href='#techniques';link.textContent='Technique highlights';
      document.querySelector('.case-nav a[href="#explore"]')?.before(link);
    }
  }
  function setupYouTubeCollection(p) {
    const collection=document.querySelector('[data-youtube-collection]');if(!collection)return;
    const clips=youtubeGroups(p).flatMap(group=>group.items.map(item=>({...item,group:group.title})));
    const select=collection.querySelector('select'),stage=collection.querySelector('.youtube-stage');
    const player=createProjectVideoPlayer(stage,p);
    function show(index) {
      const clip=clips[index];if(!clip)return;
      player.show(clip);
      collection.querySelector('.youtube-group-name').textContent=clip.group;
      collection.querySelector('.youtube-current-title').textContent=clip.title;
      const description=collection.querySelector('.youtube-current-description');
      description.textContent=clip.description || '';description.hidden=!clip.description;
    }
    select.addEventListener('change',()=>show(Number(select.value)));
    show(0);
    const navLink=document.querySelector('.case-nav a[href="#explore"]');
    if(p.overviewVideo && navLink)navLink.textContent='Beat walkthrough';
  }
  function customSection(p) {
    if(p.videoCollection)return renderTechniqueVideos(p)+renderYouTubeCollection(p);
    if(p.id==='last-step')return `<section id="explore" class="case-section"><div class="eyebrow dark">Level design</div><h2>Teaching the mechanics</h2><p>${esc(p.levelDesign.goal)}</p><p>${esc(p.levelDesign.progression)}</p>${flow(p.levelDesign.stages)}</section><section id="gallery" class="case-section last-step-levels"><div class="eyebrow dark">Design process</div><h2>Level by level.</h2><p>Follow each room from the hand-drawn layout to its tile plan and playable version.</p>${renderLevelAtlas(p)}</section>`;
    if(p.id==='battle-sim')return `<section id="explore" class="case-section"><div class="eyebrow dark">The gameplay loop</div><h2>Rules that work together.</h2>${flow([['PREPARE','Place units','Deployment connects to available resources.'],['RUN','Resolve the battle','Gameplay logic manages battle states.'],['RESULT','Win or lose','The system evaluates the outcome.']])}<p>Unit attributes live in ScriptableObjects. This separates the data that describes a unit from the gameplay code that runs the battle.</p></section>`;
    if(p.id==='cheer-up-cam')return `<section id="explore" class="case-section"><div class="eyebrow dark">A different kind of input</div><h2>The camera answers back.</h2>${flow([['INPUT','Camera image','A Teachable Machine model classifies camera input.'],['INTERPRET','Classification','p5.js and ml5.js connect the result to the interaction.'],['RESPONSE','Pixels & sound','Visual and audio effects provide feedback.']])}<p>The prototype connects what the camera sees to a playful combination of pixel effects and sound.</p><div class="case-links"><a class="button outline" href="https://editor.p5js.org/yanl657/full/YCUf6nTkJ" target="_blank" rel="noopener noreferrer">Open camera experiment <span aria-hidden="true">+</span></a></div><p class="media-note">Opens the original p5.js sketch in a new tab. Camera access is needed to try the interaction.</p></section>`;
    if(p.video)return `<section id="explore" class="case-section"><div class="eyebrow dark">See it in motion</div><h2>A day in microgames.</h2><div class="video-poster" id="video-container"><img src="assets/dmans-intern.png" alt="Dman's Intern video preview" loading="lazy"><button id="load-video" data-video="${esc(p.video)}">Play gameplay video <span aria-hidden="true">▷</span></button></div></section>`;
    return '';
  }
  function renderProjectTemplate(p, next, container) {
    const study=p.caseStudy;
    const placeholder=(title, note)=>`<div class="project-placeholder"><strong>${esc(title)}</strong><p>${esc(note)}</p></div>`;
    const facts=[['Genre',p.details.genre],['My role',p.role],['Team size',p.details.teamSize],['Duration',p.details.duration],['Platform',p.details.platform],['Tools',p.tools.join(' · ')]];
    const hasGalleryImages=(p.images || study.images || []).some(item=>item.src) || (p.iterationImages || []).some(item=>item.src);
    const showGallery=!study.hideEmptyGallery || hasGalleryImages;
    const sections=(study.sections || []).filter(section=>section.id && section.title);
    const extraSections=sections.map(section=>`<section class="case-section" id="${esc(section.id)}">${section.eyebrow?'<div class="eyebrow dark">'+esc(section.eyebrow)+'</div>':''}<h2>${esc(section.title)}</h2>${section.paragraphs?.length?paragraphs(section.paragraphs):''}${section.items?.length?'<ul>'+section.items.map(text=>'<li>'+esc(text)+'</li>').join('')+'</ul>':''}</section>`).join('');
    const video=study.video || {};
    const videoLabel=video.label || 'Video';
    const videoAccessibilityLabel=video.label ? p.title+' '+video.label : p.title+' gameplay video';
    const videoAfterOverview=study.videoPlacement==='after-overview';
    const videoMedia=video.src
      ? `<video class="project-video-player" controls playsinline preload="metadata"${video.poster?' poster="'+esc(video.poster)+'"':''} aria-label="${esc(videoAccessibilityLabel)}"><source src="${esc(video.src)}" type="video/mp4">Your browser does not support this video.</video>`
      : video.embed
        ? `<iframe class="project-video-player" src="${esc(video.embed)}" title="${esc(videoAccessibilityLabel)}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`
        : '<div class="project-video-slot"><span aria-hidden="true">▷</span><strong>Gameplay & walkthrough</strong><p>Video coming soon.</p></div>';
    const videoSection=`<section class="case-section" id="video"><div class="eyebrow dark">See it in motion</div><h2>${esc(video.title || 'Gameplay video.')}</h2>${videoMedia}${video.caption?'<p class="media-note">'+esc(video.caption)+'</p>':''}</section>`;
    const videoNav='<a href="#video">'+esc(videoLabel)+'</a>';
    const extraNav=sections.map(section=>'<a href="#'+esc(section.id)+'">'+esc(section.navLabel || section.title)+'</a>').join('');
    container.innerHTML=`<section class="case-hero"><a class="back-link" href="index.html#work">BACK TO MY WORK</a><div class="case-heading"><div><div class="eyebrow">${esc(p.category)}</div><h1>${esc(p.title)}</h1></div><p>${esc(p.summary)}</p></div></section>
      <dl class="project-details-grid">${facts.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd${value?'':' class="detail-pending"'}>${esc(value || 'To be added')}</dd></div>`).join('')}</dl>
      <div class="case-body"><nav class="case-nav" aria-label="Case study sections"><span class="mono">A CLOSER LOOK</span><a href="#overview">Overview</a>${videoAfterOverview?videoNav:''}<a href="#contribution">My contribution</a>${extraNav}${showGallery?'<a href="#gallery">Images & process</a>':''}${videoAfterOverview?'':videoNav}<a href="#play">Play the game</a></nav><div>
        <section class="case-section" id="overview"><div class="eyebrow dark">The project</div><h2>Overview.</h2>${study.description?.length?paragraphs(study.description):placeholder('Project description','More about the idea, gameplay, and design goals coming soon.')}${clickableProjectCover(p)}</section>
        ${videoAfterOverview?videoSection:''}
        <section class="case-section" id="contribution"><div class="eyebrow dark">My part in the project</div><h2>What I contributed.</h2>${study.contributions.length?'<ul>'+study.contributions.map(text=>'<li>'+esc(text)+'</li>').join('')+'</ul>':placeholder('Role & contributions','Details about my responsibilities and design process coming soon.')}</section>
        ${extraSections}
        ${showGallery?'<section class="case-section" id="gallery"><div class="eyebrow dark">A closer look</div><h2>Images &amp; process.</h2>'+projectGallery(p)+'</section>':''}
        ${videoAfterOverview?'':videoSection}
        <section class="case-section" id="play"><div class="eyebrow dark">Your turn</div><h2>Play the game.</h2><p>The browser build is available on itch.io.</p><div class="case-links"><a class="button ink" href="${esc(p.links[0].url)}" target="_blank" rel="noopener noreferrer">Play on itch.io <span aria-hidden="true">▷</span></a></div></section>
      </div></div><section class="next-project"><div><div class="eyebrow">Another world to explore</div><h2><a href="${href(next.id)}">${esc(next.title)}</a></h2></div><a href="${href(next.id)}" aria-label="Next project: ${esc(next.title)}">+</a></section>`;
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.href=location.href.split('#')[0]+a.getAttribute('href'));
  }
  function renderProject(){
    const container=$('#project-content');if(!container)return;
    const requestedId=document.body.dataset.project || new URLSearchParams(location.search).get('id');
    const id=({'just-add-world':'simply-train-stuff','interactive-city':'pigeon-wall'})[requestedId] || requestedId;
    const p=projects.find(item=>item.id===id);
    if(!p){document.title='Project not found — Longren Yan';container.innerHTML='<section class="case-not-found"><div class="eyebrow dark">A little off the path</div><h1>Let’s find a playable world.</h1><p>This project link does not match a project in the collection.</p><a href="index.html#work" class="button ink">Browse my work <span aria-hidden="true">+</span></a></section>';return;}
    document.title=`${p.title} — Longren Yan`;
    document.querySelector('meta[name="description"]').content=p.summary;
    const next=projects[(projects.indexOf(p)+1)%projects.length];
    if(p.layout==='project-template'){renderProjectTemplate(p, next, container);return;}
    const extra=customSection(p);
    const overviewFacts=Boolean(p.overviewFacts?.length && p.overviewVideo && /^[A-Za-z0-9_-]{11}$/.test(p.overviewVideo.id));
    const introGallery=p.iterationPlacement==='after-overview-video' && overviewFacts && (p.iterationImages || []).some(image=>image.src);
    const coverDestination=projectCoverDestination(p);
    const links=p.links.filter(link=>link.url!==coverDestination?.url).map((l,i)=>`<a class="button ${i?'outline':'ink'}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} <span aria-hidden="true">+</span></a>`).join('');
    container.innerHTML=`<section class="case-hero"><a class="back-link" href="index.html#work">BACK TO MY WORK</a><div class="case-heading"><div><div class="eyebrow">${esc(p.category)}${p.year?' · '+esc(p.year):''}</div><h1>${esc(p.title)}</h1></div><p>${esc(p.summary)}</p></div></section>${overviewFacts?'':`<div class="case-meta"><div><span class="mono">MY ROLE</span><strong>${esc(p.role)}</strong></div><div><span class="mono">TOOLS & TECHNOLOGY</span><strong>${esc(p.tools.join(' · '))}</strong></div><div><span class="mono">FOCUS</span><strong>${esc(p.tags.slice(0,2).join(' · '))}</strong></div></div>`}<div class="case-body"><nav class="case-nav" aria-label="Case study sections"><span class="mono">A CLOSER LOOK</span><a href="#overview">The idea</a>${introGallery?'<a href="#gallery">Iterations overview</a>':''}<a href="#contribution">My contribution</a>${extra?'<a href="#explore">Inside the project</a>':''}${introGallery?'':'<a href="#gallery">Images & process</a>'}<a href="#decisions">${esc(p.decisionsTitle || "Design decisions")}</a><a href="#reflection">Looking back</a></nav><div><section class="case-section" id="overview"><div class="eyebrow dark">The starting point</div><h2>${p.id==='dmans-intern'?'Everyday life, made playable.':'The idea.'}</h2>${paragraphs(p.overview)}${clickableProjectCover(p)}${introGallery?'<div id="gallery" class="case-gallery-anchor">'+renderIterationCarousel(p)+'</div>':''}${links&&!overviewFacts?`<div class="case-links">${links}</div>`:''}</section><section class="case-section" id="contribution"><h2>What I brought to it.</h2><ul>${p.contributions.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></section>${extra}${p.id==='last-step'||introGallery?'':`<section class="case-section" id="gallery"><div class="eyebrow dark">A closer look</div><h2>Images & process.</h2>${projectGallery(p)}</section>`}<section class="case-section" id="decisions"><div class="eyebrow dark">${p.decisionsTitle?"Testing the levels":"How the pieces connect"}</div><h2>${esc(p.decisionsTitle || "Design decisions.")}</h2>${p.decisions.map(d=>`<div class="decision"><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></div>`).join('')}</section><section class="case-section" id="reflection"><h2>Looking back.</h2><p>${esc(p.reflection)}</p>${p.credits?`<div class="decision"><h3>${esc(p.creditsTitle || "Made together.")}</h3><p>${esc(p.credits)}</p></div>`:''}<div class="case-links"><a class="button outline" href="mailto:${esc(data.profile.email)}">Let’s talk about this project <span aria-hidden="true">+</span></a></div></section></div></div><section class="next-project"><div><div class="eyebrow">Another world to explore</div><h2><a href="${href(next.id)}">${esc(next.title)}</a></h2></div><a href="${href(next.id)}" aria-label="Next project: ${esc(next.title)}">+</a></section>`;
    setupGame(p);
    setupProjectVideos(p);
    setupOverviewVideo(p);
    setupTechniqueVideos(p);
    setupYouTubeCollection(p);
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.href=location.href.split('#')[0]+a.getAttribute('href'));
    $('#load-video')?.addEventListener('click',function(){const frame=document.createElement('iframe');frame.src=this.dataset.video.replace('www.youtube.com','www.youtube-nocookie.com')+'?autoplay=1&rel=0';frame.title="Dman’s Intern gameplay video";frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;$('#video-container').replaceChildren(frame);});
  }
  function setupProjectVideos(p){
    if(!p.videos?.length)return;
    const section=document.createElement('section');section.className='case-section';section.id='videos';
    section.innerHTML=`<h2>Videos</h2><div class="project-gallery">${p.videos.map(video=>`<figure class="project-gallery-item case-video"><h3>${esc(video.title)}</h3><video class="project-video-player" controls playsinline preload="none" width="${esc(video.width)}" height="${esc(video.height)}" poster="${esc(media[p.id].image)}" aria-label="${esc(p.title)} ${esc(video.title)}"><source src="${esc(video.src)}" type="video/mp4"><a href="${esc(video.src)}">Download ${esc(video.title)}</a></video><figcaption>${esc(video.caption)}</figcaption></figure>`).join('')}</div>`;
    $('#decisions').before(section);
    const navLink=document.createElement('a');navLink.href='#videos';navLink.textContent='Videos';$('.case-nav a[href="#decisions"]').before(navLink);
  }
  function setupGame(p){
    if(!['last-step','dmans-intern'].includes(p.id))return;
    const section=document.createElement('section');section.className='case-section';section.id='play';
    section.innerHTML=p.id==='last-step' ? `<h2>Gameplay.</h2><figure class="case-media gameplay-demo"><img src="${media[p.id].gameplayGif}" alt="Last Step gameplay animation showing movement through a puzzle level" width="1200" height="740" loading="lazy" decoding="async"><figcaption>WASD: move · E: send out clones / return to the main body · R: reset.</figcaption></figure><div class="case-links"><a class="button lime" href="${esc(p.links[0].url)}" target="_blank" rel="noopener noreferrer">Play ${esc(p.title)} on itch.io <span aria-hidden="true">▷</span></a></div><p class="media-note">Opens the original game in a new tab.</p>` :
      `<div class="eyebrow dark">Your turn</div><h2>Step into the game.</h2><p>Try the original browser build on itch.io. Best on desktop with a keyboard; use the game’s on-screen controls.</p><div class="game-stage"><img src="${media[p.id].image}" alt="${esc(p.title)} preview" loading="lazy"><a class="button lime" href="${esc(p.links[0].url)}" target="_blank" rel="noopener noreferrer">Play ${esc(p.title)} on itch.io <span aria-hidden="true">▷</span></a></div><p class="media-note">Opens the original game in a new tab.</p>`;
    $('#decisions').before(section);
    const navLink=document.createElement('a');navLink.href='#play';navLink.textContent=p.id==='last-step'?'Gameplay':'Play the game';if(p.id==='last-step')$('.case-nav a[href="#decisions"]').before(navLink);else $('.case-nav').append(navLink);
  }
  setupNav();renderHome();renderProject();setupProjectGalleries();setupIterationCarousels();setupLevelAtlas();
})();
