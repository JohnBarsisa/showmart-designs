'use strict';
// The optional suffix on a design link is a complete style snapshot.
// Old two-digit links continue to render their original logo and theme.
const StudioStyle = (() => {
  const defaults = () => ({mode:0,font:0,size:0,corners:0,grid:0,motion:0,palette:'0'});
  const pattern = /^[0-5]{2}(?:~[0-2][0-5][0-2][0-3][0-2][01](?:[0-7]|x[\da-f]{6}))?$/;
  const valid = id => typeof id === 'string' && pattern.test(id);
  function decode(id) {
    if (!valid(id) || id.length === 2) return defaults();
    return {mode:+id[3],font:+id[4],size:+id[5],corners:+id[6],grid:+id[7],motion:+id[8],palette:id.slice(9)};
  }
  function suffix(p) {
    const code = [p.mode,p.font,p.size,p.corners,p.grid,p.motion,p.palette].join('');
    return code==='0000000'?'':'~'+code;
  }
  const choices = {
    mode:['Original','Light','Dark'],
    font:['Original','DM Sans','Fraunces','Space Grotesk','Nunito','Barlow'],
    size:['Standard','Small','Large'],
    corners:['Original','Sharp','Soft','Round'],
    grid:['Standard','Roomy','Compact'],
    motion:['Full','Reduced']
  };
  const palettes = [
    ['Original','#164de0','#ff8739','#d8e5ff'],
    ['Cobalt','#2455ed','#31b8f4','#c4d8ff'],
    ['Jade','#00745c','#69c781','#cfecd5'],
    ['Orchid','#783fc4','#ed8fcf','#e3d0ff'],
    ['Terracotta','#a6442e','#ef955e','#ffdab8'],
    ['Lagoon','#056588','#16c5bd','#b7e9ea'],
    ['Berry','#ba184f','#ff7792','#ffd8de'],
    ['Honey','#955800','#edaa23','#ffebac']
  ];
  const names=['Original','DM','SerifEdit','Space','Round','Cond'];
  const fontPairs=['DM','DM','DM','Space','Round','DM'];
  const fillers=['#1545dc','#70331e','#fb6a25','#1b542e','#6a4629','#b9184a'];
  const fields=['mode','font','size','corners','grid','motion','palette'];
  const hexRgb=hex=>hex.slice(1).match(/../g).map(h=>parseInt(h,16));
  function mix(a,b,t){
    const bRGB=hexRgb(b);
    return '#'+hexRgb(a).map((v,i)=>Math.round(v+(bRGB[i]-v)*t).toString(16).padStart(2,'0')).join('');
  }
  function hue(col){
    const [r,g,b]=hexRgb(col), max=Math.max(r,g,b),delta=max-Math.min(r,g,b);
    if(!delta)return 0;
    const sector=max===r?(g-b)/delta:max===g?2+(b-r)/delta:4+(r-g)/delta;
    return (360+60*sector)%360;
  }
  function lum(col){
    return hexRgb(col).map(v=>v/255).reduce((sum,x,i)=>sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4),0);
  }
  function contrast(base,against,limit=4.6){
    const back=lum(against),dest=back>.18?'#000000':'#ffffff';
    for(let i=0;i<=25;i++){
      const adjusted=mix(base,dest,i/25), y=lum(adjusted);
      if((Math.max(back,y)+.05)/(Math.min(back,y)+.05)>=limit) return adjusted;
    }
    return dest;
  }
  function swatches(i,p){
    if(p.palette==='0')return designs[i].swatches;
    if(p.palette.startsWith('x')){
      const h='#'+p.palette.slice(1);
      return [h,mix(h,'#ffffff',.38),mix(h,'#ffffff',.76)];
    }
    return palettes[+p.palette].slice(1);
  }
  function paletteName(p){
    return p.palette.startsWith('x')?'#'+p.palette.slice(1).toUpperCase():palettes[+p.palette][0];
  }
  function describe(p){
    return [p.palette!=='0'&&paletteName(p),p.mode&&choices.mode[p.mode],p.font&&choices.font[p.font],
      p.size&&choices.size[p.size]+' text',p.corners&&choices.corners[p.corners]+' corners',
      p.grid&&choices.grid[p.grid]+' grid',p.motion&&'Reduced motion'].filter(Boolean).join(' · ');
  }
  // Persist separately from image and wishlist data. Saved versions are immutable.
  let styles=Array.from({length:7},defaults),current=defaults(),open=false,historyStack=[],section=0;
  try{
    const saved=JSON.parse(localStorage.getItem('smLooksV1'));
    if(Array.isArray(saved))styles=styles.map((_,i)=>decode('00'+(saved[i]||'')));
  }catch{}
  const persist=()=>{try{localStorage.setItem('smLooksV1',JSON.stringify(styles.map(suffix)))}catch{}};
  const index=()=>isShop()?selected:6;
  const active=()=>isShop()?current:styles[6];
  const lookFor=i=>isShop()&&i===selected?current:styles[i];
  const identify=(i,l,p=lookFor(i))=>''+i+l+suffix(p);
  function selectedStyle(id){current=decode(id)}
  const toggler=(context='')=>`<button class="paintTrigger ${context}" data-edit="toggle" aria-controls="styler" aria-expanded="${open}" aria-label="Personalise" title="Personalise">${icon('palette',19)}<span>Personalise</span></button>`;
  const switchTheme=()=>ib('switchmode',styles[6].mode===2?'sun':'moon',styles[6].mode===2?'Switch to light mode':'Switch to dark mode',20,'themeSwitch');
  function setVars(el,values){for(const [name,val] of Object.entries(values))el.style.setProperty('--'+name,val)}
  function tune(el,i,p){
    const studio=el===document.documentElement;
    const dark=p.mode===2||(!studio&&p.mode===0&&i===2);
    const custom=p.palette!=='0';
    const [first,second,third]=swatches(i,p);
    const base=custom?first:fillers[i];
    const paper=dark?mix('#101319',base,.048):mix('#ffffff',base,.019);
    const ink=dark?'#fafaff':mix('#141722',base,.12);
    const surface=dark?mix('#171a23',base,.065):'#ffffff';
    const wash=dark?mix('#151923',base,.18):mix('#ffffff',base,.085);
    const pop=contrast(base,dark?(lum(wash)>lum(surface)?wash:surface):wash,4.8);
    const bright=contrast(base,'#10121a',8);
    const tint=custom?mix(third,'#ffffff',.2):mix(base,'#ffffff',.84);
    const deep=contrast(base,tint,5);
    const bg=dark?mix('#151822',base,.095):mix('#ffffff',base,.045);
    const muted=contrast(dark?'#b7bdcc':'#606777',paper);
    const border=dark?mix('#373b46',base,.07):mix('#dde0e8',base,.04);
    const fg=contrast('#ffffff',pop);
    const styled=custom||p.mode!==0;
    el.dataset.mode=dark?'dark':'light';
    el.dataset.tones=custom?'custom':styled?'native':'off';
    for(const field of ['font','size','corners','grid','motion']) el.dataset[field]=p[field];
    setVars(el,{
      angle:hue(base)+'deg',paper,ink2:ink,pop,deep,bright,tint,bg,muted2:muted,stroke:border,opposite:fg,
      pop2:custom?second:designs[i].swatches[1],
      panelbg:surface,
      well:dark?mix('#282d3b',base,.04):mix('#f0f2f7',base,.025),
      wash,
      block:dark?mix('#11131c',base,.28):tint,
      heroInk:dark?'#ffffff':contrast(deep,tint),
      heading:names[p.font],bodyFont:fontPairs[p.font],
      scale:[1,.92,1.09][p.size],round:['14px','0px','12px','26px'][p.corners],
      btnRound:['12px','0px','12px','99px'][p.corners]
    });
    if(studio){
      document.querySelector('meta[name="theme-color"]').content=dark?paper:'#ffffff';
      return;
    }
    const frame=el.closest('.concept');
    if(frame){
      const shades=swatches(i,p);
      frame.querySelector('.thumb').style.setProperty('--tint',shades[0]);
      frame.querySelectorAll('.swatches i').forEach((swatch,n)=>swatch.style.background=shades[n]);
    }
  }
  function refreshStudio(){
    const i=isShop()?selected:0;
    tune(document.documentElement,i,active());
    if(isShop()){
      const t=$('.live');
      if(t)tune(t,i,current);
    }else{
      $$('.concept[data-look]').forEach(article=>{
        const code=article.dataset.look;
        tune(article.querySelector('.store'),+code[0],decode(code));
      });
    }
  }
  function describeKey(k){return describe(decode(k))}
  function renderState(){
    if(isShop()){
      history.replaceState(null,'','#design/'+key());
      const saveIcon=$('.reviewBar .saveBtn');
      if(saveIcon) saveIcon.outerHTML=favBtn(selected,logo,true);
    }else{
      // Applying a palette in the main gallery never rewrites a shared or saved snapshot.
      if(page==='sites'){
        $$('.concept[data-look]').forEach(article=>{
          const i=+article.dataset.look[0],l=+article.dataset.look[1],id=identify(i,l);
          article.dataset.look=id;
          article.querySelectorAll('a').forEach(a=>a.href='#design/'+id);
          article.querySelector('.saveBtn').outerHTML=favBtn(i,l,false,id);
        })
      }
      const theme=$('.themeSwitch');if(theme)theme.outerHTML=switchTheme()
    }
    refreshStudio();
  }
  function checkpoint(){
    if(historyStack.length===30)historyStack.shift();
    historyStack.push({styles:styles.slice(),current});
  }
  function change(updates,copy=false){
    checkpoint();
    if(isShop()){
      current={...current,...updates};
      styles[selected]=current;
      if(copy)styles=styles.map(()=>({...current}));
    }else{
      styles=styles.map(p=>({...p,...updates}));
    }
    persist();renderState();
  }
  function quick(){
    change({mode:active().mode===2?1:2});if(open)renderEditor();
  }
  function undo(){
    const state=historyStack.pop();if(!state)return;
    current=state.current;styles=state.styles;persist();renderState();renderEditor();
  }
  function randomLook(){
    const pick=n=>1+Math.floor(Math.random()*n);
    let palette;
    do{palette=String(pick(7))}while(palette===active().palette);
    change({mode:pick(2),font:pick(5),palette,corners:pick(3),grid:Math.floor(Math.random()*3),size:0});
  }
  const editor=()=>document.getElementById('styler');
  function option(field,val,text,cl='',label=''){
    const sel=String(active()[field])===String(val);
    return `<button type="button" data-edit="${field}:${val}" class="choice ${cl}" aria-label="${label||choices[field]?.[val]||text}" aria-pressed="${sel}">${text}</button>`
  }
  function segment(field,title,icons,order){
    const values=order||choices[field].map((_,i)=>i);
    return `<div class="setting"><h3>${title}</h3><div role="group" aria-label="${title}" class="segments">${values.map(n=>option(field,n,(icons?icon(icons[n],16):'')+choices[field][n])).join('')}</div></div>`
  }
  function colourSettings(){
    const p=active(), i=isShop()?selected:0, shade=p.palette.startsWith('x')?'#'+p.palette.slice(1):p.palette==='0'?fillers[i]:palettes[p.palette][1];
    return segment('mode','Appearance',['original','sun','moon'])+`<div class="setting"><h3>Colour palette</h3>
      <div class="paletteTiles" role="group" aria-label="Colour palette">${palettes.map(([name],n)=>{
        const sw=n===0&&!isShop()?['#1b50e9','#f88031','#c5ef49','#fc9bbc']:swatches(i,{palette:String(n)});
        return option('palette',n,`<span class="paletteStrip">${sw.map(col=>`<i style="background:${col}"></i>`).join('')}</span><span>${name}${icon('check',15)}</span>`,'paTile',name+' palette')
      }).join('')}</div>
      <div class="ownColour ${p.palette.startsWith('x')?'customActive':''}"><label class="colourPick"><i style="background:${shade}"></i><input type="color" value="${shade}" aria-label="Custom accent colour" id="userAccent">Custom accent</label>
      <input id="accentValue" aria-label="Hex colour" maxlength="7" autocapitalize="characters" spellcheck="false" type="text" value="${shade.toUpperCase()}" /></div></div>`;
  }
  function typeSettings(){
    return `<div class="setting"><h3>Typeface</h3><div class="fontTiles" role="group" aria-label="Typeface">${choices.font.map((name,n)=>{
      const face=n?names[n]:['DM','SerifEdit','Space','Cond','SerifEdit','Round'][isShop()?selected:0];
      return option('font',n,`<b style="font-family:${face};font-weight:${face==='SerifEdit'?400:700}">Aa</b><span>${name}</span>${icon('check',15)}`,'fontTile',name+' typeface')
    }).join('')}</div></div>`+segment('size','Text size',null,[1,0,2])
  }
  function layoutSettings(){
    return segment('corners','Corners')+segment('grid','Product grid',null,[1,0,2])+segment('motion','Motion')+`<p class="settingNote">${isShop()?'Scroll down the storefront to see the product grid.':'Open a storefront to see the product grid.'} Your device’s reduced motion setting takes priority.</p>`;
  }
  function renderEditor(move=false){
    if(!open)return;
    const node=editor(), scroll=node.querySelector('.editScroll')?.scrollTop||0;
    const prev=document.activeElement?.dataset?.edit;
    const actions=`<button data-edit="undo" class="ib" aria-label="Undo last change" title="Undo last change" ${historyStack.length?'':'disabled'}>${icon('undo',19)}</button><button data-edit="close" class="ib" aria-label="Close personalisation">${icon('close',21)}</button>`;
    node.innerHTML=`<header class="editHead"><div><h2 id="editHeading">Personalise</h2><p>${isShop()?designs[selected].name:'All six storefronts'}</p></div>${actions}</header>
    <div class="editTabs" role="group" aria-label="Personalisation controls">${['Colours','Type','Layout'].map((t,j)=>`<button data-edit="section:${j}" aria-pressed="${j===section}">${t}</button>`).join('')}</div>
    <div class="editScroll">
      <div class="styleGroup ${section===0?'visible':''}">${colourSettings()}</div>
      <div class="styleGroup ${section===1?'visible':''}">${typeSettings()}</div>
      <div class="styleGroup ${section===2?'visible':''}">${layoutSettings()}</div>
      ${isShop()?`<button data-edit="all" class="reapply">${icon('grid',16)} Apply this style to all six</button>`:''}
    </div>
    <footer class="editFoot"><button data-edit="reset">${icon('back',16)}Reset</button><button data-edit="random">${icon('shuffle',17)}Shuffle</button><button data-edit="close" class="done">Done</button></footer>`;
    if(!move)node.querySelector('.editScroll').scrollTop=scroll;
    if(prev)node.querySelector('[data-edit="'+prev+'"]')?.focus({preventScroll:true});
  }
  function toggle(force){
    open=force??!open;
    const node=editor();node.hidden=!open;
    document.body.classList.toggle('customising',open);
    $$('.paintTrigger').forEach(b=>b.setAttribute('aria-expanded',String(open)));
    if(open){
      historyStack=[];section=0;renderEditor(true);
      node.querySelector('[data-edit="close"]').focus({preventScroll:true});
      if(!isShop()&&innerWidth<900){
        const first=$('.deck');if(first)window.scrollTo({top:Math.max(0,first.getBoundingClientRect().top+scrollY-14),behavior:'instant'});
      }
    }else{
      node.innerHTML='';historyStack=[];
      $('.paintTrigger')?.focus({preventScroll:true});
    }
  }
  function routeUpdate(){
    refreshStudio();
    if(open){
      historyStack=[];
      if(!isShop()&&page!=='sites')toggle(false);
      else renderEditor(true);
    }
  }
  function setCustom(c,refresh){
    let h=c.trim().toLowerCase().replace(/^#/,'');
    if(/^[a-f0-9]{3}$/.test(h)) h=h.split('').map(c=>c+c).join('');
    if(!/^[a-f0-9]{6}$/.test(h)){renderEditor();return}
    const val='x'+h;
    if(active().palette!==val)change({palette:val});
    if(refresh)renderEditor();
  }
  document.addEventListener('click',e=>{
    const target=e.target.closest('[data-edit]');
    if(!target)return;
    const [action,v]=target.dataset.edit.split(':');
    switch(action){
      case 'toggle':toggle();return;
      case 'close':toggle(false);return;
      case 'section':section=+v;renderEditor(true);return;
      case 'reset':change(defaults());break;
      case 'random':randomLook();break;
      case 'undo':undo();return;
      case 'all':change({},true);toast('Style applied to all six storefronts');break;
      default:if(fields.includes(action))change({[action]:action==='palette'?v:+v});else return;
    }
    renderEditor()
  });
  document.addEventListener('input',e=>{
    if(e.target.id==='userAccent'){
      setCustom(e.target.value,false);
      $('#accentValue').value=e.target.value.toUpperCase();
      $('.colourPick i').style.background=e.target.value;
      $$('.paTile').forEach(b=>b.setAttribute('aria-pressed','false'));
      $('.ownColour').classList.add('customActive');
      $('[data-edit="undo"]').disabled=false;
    }
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='userAccent')setCustom(e.target.value,true);
    if(e.target.id==='accentValue'){
      setCustom(e.target.value,false);
      const p=active(), shade=p.palette.startsWith('x')?'#'+p.palette.slice(1):$('#userAccent').value;
      e.target.value=shade.toUpperCase();
      $('#userAccent').value=shade;
      $('.colourPick i').style.background=shade;
      if(p.palette.startsWith('x')){
        $$('.paTile').forEach(b=>b.setAttribute('aria-pressed','false'));
        $('.ownColour').classList.add('customActive');
        $('[data-edit="undo"]').disabled=false;
      }
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.target.id==='accentValue'&&e.key==='Enter'){e.preventDefault();e.target.blur()}
    if(e.key==='Escape'&&open&&!document.getElementById('panel').open){e.stopImmediatePropagation();toggle(false)}
  });
  return {identify,valid,selectedStyle,describeKey,toggler,refreshStudio,routeUpdate,switchTheme,quick,open:()=>open,close:()=>toggle(false)};
})();
