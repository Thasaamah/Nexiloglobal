/* Offline tests for every physical page, menu item and core dashboard calculations.
   Run: node validate.js */
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=__dirname,load=p=>fs.readFileSync(path.join(root,p),'utf8');
const map=new Map(),storage=new Map(),element=()=>({innerHTML:'',className:'',dataset:{},style:{},classList:{contains:()=>true,add(){},remove(){},toggle(){}},focus(){},querySelector:()=>null,querySelectorAll:()=>[]});
let doc={getElementById(id){if(!map.has(id))map.set(id,element());return map.get(id)},documentElement:element(),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},body:{...element(),classList:{contains:()=>true,add(){},remove(){},toggle(){}}}};
let sandbox={document:doc,window:{addEventListener(){},scrollTo(){},devicePixelRatio:1},location:{hash:'',search:''},history:{replaceState(){}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},URLSearchParams,requestAnimationFrame(){},innerWidth:1586,assert,fs,root,console,closeTo:(a,b,eps=.04)=>assert.ok(Math.abs(a-b)<eps,`${a} != ${b}`),setTimeout(){},clearTimeout(){}};
vm.createContext(sandbox);
vm.runInContext(load('assets/js/navigation.js')+'\nlet PAGE=PAGE_CATALOG.index;',sandbox);
for(const p of ['dashboard','registers','shell'])vm.runInContext(load('assets/js/'+p+'.js'),sandbox,{filename:p+'.js'});
vm.runInContext(`
const baseline=ctx.rev;
closeTo(baseline,12480000);closeTo(ctx.gp,4320000);closeTo(total(ctx.ar),5820000);closeTo(total(ctx.ap),3140000);closeTo(forecast[0].closing,4210000);
let leafCount=0;function checkTree(nodes){for(const n of nodes){if(n.children)checkTree(n.children);else{assert.ok(PAGE_CATALOG[n.id]);assert.ok(fs.existsSync(root+'/'+n.id+'.html'));leafCount++;}}}checkTree(MENU_TREE);checkTree(UTILITY_PAGES);
assert.equal(leafCount,Object.keys(PAGE_CATALOG).length);
let pages=0,registers=0,linkCount=0;
for(const p of Object.values(PAGE_CATALOG)){
 PAGE=p;state.module=MODULES.some(m=>m[0]===p.module)?p.module:'overview';render();pages++;
 assert.ok(el('content').innerHTML.length>100,'empty '+p.id);
 assert.ok(!/NaN|undefined/.test(el('content').innerHTML),'invalid value '+p.id);
 assert.ok(fs.readFileSync(root+'/'+p.id+'.html','utf8').includes('data-page="'+p.id+'"'));
 if(['register','report'].includes(p.kind)){
  registers++;
  assert.ok(currentRegister.rows.length>0,'empty default register '+p.id);
  for(const [i,c] of currentRegister.cols.entries())for(const row of currentRegister.rows.slice(0,3)){const v=rawValue(c,row);assert.ok(typeof v!=='number'||Number.isFinite(v),'invalid record '+p.id+' '+c.label);}
  assert.ok(!!csvText(currentRegister,currentRegister.rows),'csv error '+p.id);
 }
 for(const m of el('content').innerHTML.matchAll(/data-report="([^"]+)"/g)){assert.ok(reportStore[m[1]],p.id+' missing report '+m[1]);linkCount++;}
 for(const m of el('nav').innerHTML.matchAll(/data-page-go="([^"]+)"/g))assert.ok(PAGE_CATALOG[m[1]]);
}
PAGE=PAGE_CATALOG['sales-dashboard'];state.module='sales';render();assert.ok(!el('content').innerHTML.includes('id="region-ap"'));
state.country='IN';state.company='ALL';state.branch='ALL';state.currency='INR';render();assert.ok(ctx.sale.every(r=>r.country==='IN'));let inr=ctx.rev;state.currency='QAR';render();closeTo(ctx.rev,inr*CURRENCY.INR);
state.country='ALL';state.currency='QAR';PAGE=PAGE_CATALOG.index;state.module='overview';render();closeTo(ctx.rev,baseline);
console.log('PASS:',pages,'separate pages,',registers,'transaction/master/report screens,',linkCount,'dashboard/report links; core totals, currency scope, and navigation.');
`,sandbox,{filename:'validation assertions'});
