'use strict';
const fs=require('node:fs');
const {evidence}=require('./src/rules.js');
const src=n=>fs.readFileSync(__dirname+'/src/'+n,'utf8').replace(/\r\n/g,'\n');
const range=n=>Array.from({length:n},(_,i)=>i);
let seed=129;
const rand=()=>((seed=(seed*16807)%2147483647)/2147483647);
const stars=range(75).map((_,i)=>{
  const x=Math.floor(223+798*rand()),y=Math.floor(8+178*rand());
  if(Math.hypot(x-711,y-113)<64||Math.hypot(x-625,y-46)<54)return '';
  return i%6?'<circle fill="#FFE9B2" opacity=".7" cx="'+x+'" cy="'+y+'" r="'+(rand()*1.6+.5).toFixed(2)+'"/>':'<use href="#star" transform="translate('+x+' '+y+') scale('+(rand()*.58+.48).toFixed(2)+')"/>';
}).join('');
const waves=range(68).map(()=>{let x=230+Math.floor(rand()*747),y=250+Math.floor(rand()*89);return '<path d="M'+x+' '+y+'h'+Math.floor(rand()*59+5)+'" stroke="'+(Math.abs(711-x)<46?'#FFDE92':'#AEDAD4')+'" stroke-width="'+(1+rand()*2).toFixed(2)+'" stroke-linecap="round" opacity=".43"/>'}).join('');
const woods=range(28).map((i)=>{
  let x=i<14?229+i*11:881+(i-14)*13;
  return '<use href="#spruce" transform="translate('+x+' '+(i<14?274:298)+') scale('+(rand()*.62+.38).toFixed(2)+')" color="'+(i%2?'#112E45':'#15384B')+'"/>';
}).join('');
const slots=[[4,7],[94,7],[4,97],[94,97],[4,212],[94,212],[4,303],[94,303],[1063,5],[1169,5],[1063,91],[1169,91]];
const cubbies=slots.map(([x,y],i)=>{
    const w=x>800?103:88;
    return '<g transform="translate('+x+' '+y+')"><rect x="3" y="4" width="'+(w-6)+'" height="77" fill="#784235" stroke="#2F2632" stroke-width="5"/><path d="M9 13H'+(w-10)+'" stroke="#AF6544" stroke-width="3"/><rect x="'+(w/2-22)+'" y="26" width="44" height="21" fill="#B27140" stroke="#472B2C" rx="4" stroke-width="3"/><rect x="'+(w/2-17)+'" y="31" width="34" height="11" fill="#FCD58D"/><path d="M'+(w/2-12)+' 36h24" stroke="#A07047" stroke-width="2"/><circle cx="'+(w/2)+'" cy="59" r="7" fill="url(#gold)" stroke="#41282D" stroke-width="2"/></g>';
}).join('');
const clues=evidence.map(e=>'<g id="item-'+e.key+'" transform="translate('+e.x+' '+e.y+') rotate('+e.degrees+')" class="clue" tabindex="0" role="button" aria-label="检查'+e.name+'" data-id="'+e.key+'"><rect class="hit" x="'+(-e.w/2)+'" y="'+(-e.h/2)+'" width="'+e.w+'" height="'+e.h+'" rx="23" fill="transparent"/><ellipse cx="3" cy="'+(e.h*.29)+'" rx="'+(e.w*.49)+'" ry="'+(e.h*.23)+'" fill="#092332" opacity=".58"/><g class="shape"><use href="#'+e.svg+'"/></g></g>').join('');
const art=src('harbour.svg').replace('<!--STARS-->',stars).replace('<!--WAVES-->',waves).replace('<!--CUBBIES-->',cubbies).replace('<!--WOODS-->',woods).replace('<!--CLUES-->',clues);
if(require.main===module){
  const html=src('page.html').replace('<!--STAGE-->',()=>art).replace('/*RULES*/',()=>src('rules.js')).replace('/*UI*/',()=>src('ui.js'));
  fs.writeFileSync(__dirname+'/index.html',html);
}
module.exports={art};

