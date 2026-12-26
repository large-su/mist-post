'use strict';
const one=selector=>document.querySelector(selector);
const routes=one('#routes');
const story=one('#story');
const go=one('#route');
let state=first();

function nudge(item) {
  document.querySelectorAll('.nudge').forEach(el=>el.classList.remove('nudge'));
  if(!item) return;
  one('#item-'+item.key).classList.add('nudge');
  story.textContent=item.hint;
}

const pockets=evidence.map(item=>{
  const hit=one('#item-'+item.key);
  const pocket=document.createElement('button');
  pocket.type='button';
  pocket.className='pocket';
  pocket.innerHTML='<svg aria-hidden="true" viewBox="'+(item.key==='compass'?'-68 -82 136 148':'-105 -85 210 170')+'"><use href="#'+item.svg+'"/></svg><span></span>';
  one('.inventory').append(pocket);
  pocket.onclick=()=>{
    if(!state.found.includes(item.key))return nudge(item);
    nudge();
    story.textContent=item.meaning;
  };
  function take() {
    const next=step(state,{type:'take',key:item.key});
    if(next===state)return;
    const focused=document.activeElement===hit;
    if(focused)hit.blur();
    state=next;
    paint(item.meaning);
    if(focused)(evidence.map(i=>one('#item-'+i.key)).find(el=>el.tabIndex===0)||go).focus();
  }
  hit.onclick=take;
  hit.onkeydown=event=>{
    if((event.key==='Enter'||event.key===' ') && !event.repeat){
      event.preventDefault();
      take();
    }
  };
  return {hit,pocket,item};
});

function paint(caption) {
  const complete=state.found.length===evidence.length;
  nudge();
  for (const {hit,pocket,item} of pockets) {
    const got=state.found.includes(item.key);
    hit.classList.toggle('found',got);
    hit.setAttribute('tabindex',got?'-1':'0');
    hit.setAttribute('aria-hidden',String(got));
    pocket.classList.toggle('got',got);
    pocket.querySelector('span').textContent=got?item.tag:item.name;
    pocket.setAttribute('aria-label',got?'回看'+item.name+'，'+item.tag:'提示'+item.name+'的位置');
  }
  one('#harbour').classList.toggle('sent',state.done);
  one('#task').textContent=state.done?'已寄往灯塔岛':complete?'核对三条线索，选出收件岛':'找到柜台上的三件信物';
  one('#count').textContent=state.found.length+' / '+evidence.length;
  story.textContent=caption||'末班船就要离港，偏偏这封信上的地址被雨淋花了。';
  go.disabled=!complete;
  go.textContent=state.done?'再玩一次':'选择航线 →';
  one('#hint').hidden=state.done;
  one('#selection').hidden=state.done;
  one('#success').hidden=!state.done;
}

ports.forEach((port,index)=>{
  const option=document.createElement('button');
  option.type='button';
  option.className='route';
  option.innerHTML='<b>'+port.name+'</b><div class="marks"><i aria-hidden="true" class="seal '+(port.traits[0]==='红印'?'red':'blue')+'"></i>'+port.traits.map(t=>'<span>'+t+'</span>').join('')+'</div>';
  one('.routes').append(option);
  option.onclick=()=>{
    state=step(state,{type:'send',port:index});
    if(!state.done) {
      const item=evidence[state.miss];
      one('#wrong').textContent=port.name+'的记录是“'+port.traits[state.miss]+'”，'+item.name+'给出的却是“'+item.tag+'”。再比一比。';
      return;
    }
    paint('邮船驶出雾海。远处的灯塔回了一束光。');
    one('#view').focus();
  };
});

function reset() {
  if(routes.open)routes.close();
  state=step(state,{type:'reset'});
  paint();
  one('#wrong').textContent='';
  pockets[0].hit.focus({preventScroll:true});
}
one('#reset').onclick=reset;
one('#hint').onclick=()=>{
  const missing=evidence.find(i=>!state.found.includes(i.key));
  if(missing)nudge(missing);
  else story.textContent='把邮袋里的三条线索和各岛的记录逐一对照。只有一座岛全部吻合。';
};
go.onclick=()=>{
  if(state.done)return reset();
  one('#wrong').textContent='';
  one('#routeHint').textContent='邮袋里的线索　'+evidence.map(i=>i.tag).join(' · ');
  routes.showModal();
};
one('.close').onclick=one('#view').onclick=()=>routes.close();
paint();

