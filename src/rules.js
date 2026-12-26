'use strict';
const evidence = [
  {key:'letter',svg:'letterArt',name:'火漆信',tag:'红印',meaning:'火漆上留着收件站的印记，是枚红印。',hint:'台灯照亮的旧信堆里，有一枚新鲜的红印。',x:380,y:457,degrees:-9,w:155,h:134},
  {key:'compass',svg:'compassArt',name:'罗盘',tag:'东航',meaning:'指针偏向日出一侧，邮船要往东开。',hint:'桌子正中落着一个黄铜小圆盒。',x:648,y:554,degrees:23,w:137,h:147},
  {key:'map',svg:'mapArt',name:'潮汐图',tag:'双峰',meaning:'航线终点旁画着两座山峰。',hint:'右边的绿色航海日志上压着一张折页。',x:858,y:528,degrees:8,w:204,h:148}
];
const ports = [
  {name:'石鲸岛',traits:['蓝印','东航','双峰']},
  {name:'白礁岛',traits:['红印','西航','双峰']},
  {name:'灯塔岛',traits:['红印','东航','双峰']},
  {name:'孤帆岛',traits:['红印','东航','单峰']}
];
function first() {return {found:[],done:false,miss:null};}
function step(state,action) {
  if(action.type==='reset')return first();
  if(state.done)return state;
  if(action.type==='take' && evidence.some(e=>e.key===action.key) && !state.found.includes(action.key))
    return {...state,found:state.found.concat(action.key)};
  if(action.type==='send' && state.found.length===evidence.length && Number.isInteger(action.port) && ports[action.port]){
    const miss=evidence.findIndex((item,i)=>item.tag!==ports[action.port].traits[i]);
    return {...state,done:miss<0,miss:miss<0?null:miss};
  }
  return state;
}
if(typeof module!=='undefined')module.exports={first,step,evidence,ports};

