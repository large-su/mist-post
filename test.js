'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {first,step,evidence,ports}=require('./src/rules');
const {art}=require('./build');
const take=(s,key)=>step(s,{type:'take',key});
const send=(s,port)=>step(s,{type:'send',port});
const keys=evidence.map(i=>i.key);
const ordered=keys=>keys.length===1?[keys]:keys.flatMap(k=>ordered(keys.filter(i=>i!==k)).map(a=>[k,...a]));
for (const order of ordered(keys)) {
  test('收集顺序 '+order.join(' > '),()=>{
    let s=first();
    for (const key of order){
      assert.equal(send(s,2),s);
      const prev=s;
      s=take(s,key);
      assert.notEqual(prev,s);
      assert.equal(s.found.length,prev.found.length+1);
      assert.equal(take(s,key),s);
    }
    assert.deepEqual(s.found,order);
    ports.forEach((p,i)=>{
      const out=send(s,i);
      assert.equal(out.done,p.name==='灯塔岛');
      assert.equal(out.miss,[0,1,null,2][i]);
      const success=send(out,2);
      assert.equal(success.done,true);
      assert.equal(success.miss,null);
      assert.equal(send(success,0),success);
      assert.deepEqual(step(out,{type:'reset'}),first());
    });
  });
}
test('三条线索缺一不可，集齐后只有一个答案',()=>{
  const matches=skip=>ports.filter(p=>evidence.every((e,i)=>i===skip||p.traits[i]===e.tag));
  assert.equal(matches(-1).length,1);
  evidence.forEach((_,i)=>assert.equal(matches(i).length,2));
});
test('未知物件和无效目的地不会改变进度',()=>{
  const s=first();
  assert.equal(take(s,'banana'),s);
  const ready=keys.reduce(take,s);
  for(const id of [100,-1,null,'0','length','__proto__',2.5])assert.equal(send(ready,id),ready);
});
test('旋转后的操作区在窄屏内完整可见，且互不相交',()=>{
  const boxes=evidence.map(e=>{
    const a=e.degrees*Math.PI/180;
    const halfWidth=(Math.abs(Math.cos(a))*e.w+Math.abs(Math.sin(a))*e.h)/2;
    const halfHeight=(Math.abs(Math.sin(a))*e.w+Math.abs(Math.cos(a))*e.h)/2;
    assert.ok(e.x-halfWidth>208 && e.x+halfWidth<1072);
    assert.ok(e.y-halfHeight>20 && e.y+halfHeight<680);
    assert.ok(Math.min(e.w,e.h)*294*1.48/1280>=44);
    return [e.x-halfWidth,e.x+halfWidth];
  }).sort((a,b)=>a[0]-b[0]);
  for(let i=1;i<boxes.length;i++)assert.ok(boxes[i][0]>boxes[i-1][1]);
});
test('单文件包含完整场景，所有图形引用在页内且标识唯一',()=>{
  const html=fs.readFileSync(__dirname+'/index.html','utf8').replace(/\r\n/g,'\n');
  assert.ok(html.includes(art));
  assert.doesNotMatch(html,/<!--(?:STAGE|[A-Z]+)-->|\/\*(?:RULES|UI)\*\/|(?:src|href)=["'](?!#)|fetch\(|localStorage|XMLHttpRequest|https:|\b[A-Za-z]:[\\\/]|@(?:qq|gmail|163)\./);
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for(const m of html.matchAll(/(?:href="#|url\(#)([-\w]+)/g))assert.ok(ids.includes(m[1]),m[1]);
  for(const e of evidence)assert.ok(ids.includes('item-'+e.key)&&ids.includes(e.svg));
  const code=html.match(/<script>([\s\S]+?)<\/script>/)[1];
  assert.doesNotThrow(()=>new Function(code));
});

