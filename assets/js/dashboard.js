
/* ----------------------- DEMO DATA AND CURRENCY MODEL -----------------------
   All data is synthetic. Replace the data store with authorized ERP/ORDS API responses.
   Rates are deliberately fixed sample rates used only to demonstrate currency translation.
   Each stored financial amount is expressed in the company's base currency.
--------------------------------------------------------------------------- */
const COMPANIES=[
 {id:'E',name:'Everprint',country:'QA',currency:'QAR',color:'#0878ed',branches:['D-Ring','Industrial Area'],weight:20},
 {id:'N',name:'Nexilo',country:'QA',currency:'QAR',color:'#147dcc',branches:['Doha','West Bay'],weight:21},
 {id:'TQ',name:'Thasaamah Qatar',country:'QA',currency:'QAR',color:'#9365d6',branches:['Doha','Al Wakra'],weight:26},
 {id:'TU',name:'Thasaamah UAE',country:'AE',currency:'AED',color:'#0da9a8',branches:['Dubai','Abu Dhabi'],weight:16},
 {id:'C',name:'Cloudnate',country:'IN',currency:'INR',color:'#38bd77',branches:['Kochi','Bengaluru'],weight:9},
 {id:'TP',name:'Thasaamah Pvt Ltd',country:'IN',currency:'INR',color:'#f5a624',branches:['Kochi','Calicut'],weight:8}
];
const COUNTRIES=[{id:'QA',name:'Qatar',currency:'QAR',flag:'qa'},{id:'AE',name:'UAE',currency:'AED',flag:'ae'},{id:'IN',name:'India',currency:'INR',flag:'in'}];
const CURRENCY={QAR:1,AED:0.9912,INR:0.042}; // illustrative QAR per currency unit, never live FX
const SALESMEN=['Soorya','Shibu Ibrahim','Mahroof Ali','Aisha Rahman','Ahmed Saleh'];
const CUSTOMERS=['Vodafone Qatar','Realprint Design Studio','Classic Interiors','Taqat Trading & Business Solutions','SAJ Sign and Graphics','Brand Aid','Thasaamah Technology','Al Jazeera Trident','Green Print W.L.L.','Unistar International','Expo Qatar','Link Style','Al Jazeera Fashion','One Big One Trading','MFOUQ','Al Jaber Trading Co.','Doha Tech Solutions','Gulf Construction LLC','Marina Facilities WLL','Qatar Print Services'];
const SUPPLIERS=['Spice Networks','Accolade Trading','Trans Global Trading','Logicom Trading','Gulf Supplies','Al Mana Trading','Tech Distribution','Print Materials Gulf','Gulf Cable','Office Resources','Cloud Services Partners','Al Faisal Supplies','Qatar Industrial Supplies','Emirates Hardware','India Tech Supplies'];
const CATEGORIES=['Printing & Signage','IT & Cloud Services','Office Supplies','Project Services','Maintenance & Support','Raw Materials','Branding','Fabrication','Security Systems','Networking','Software Licenses','ELV Equipment','Hardware','Consumables','Professional Services'];
const AGE=['0 – 30 days','31 – 45 days','46 – 60 days','61 – 90 days','91 – 120 days','121 – 180 days','> 180 days'];
const AGE_COLORS=['#1679f3','#20c8bb','#99d55a','#fdc150','#ff9e67','#ed8bae','#9569db'];
const COLORS=['#1178ed','#0fbba4','#8a58db','#f4a924','#ec5e70','#40a4e9'];
const STAGE_COLORS=[['#e0edff','#1b58d3'],['#d8f5f7','#137391'],['#d9edf9','#1b65c4'],['#e2e7ff','#3d62c5'],['#fff0d9','#b36516'],['#f0e4ff','#7952c3'],['#dff6e6','#268248']];
const MODULES=[['overview','Global Overview','grid'],['finance','Accounts & Finance','coins'],['sales','Sales','trend'],['purchase','Purchase','cart'],['inventory','Inventory','box'],['projects','Project Management','layers'],['cash','Cash Flow','wallet'],['calendar','Calendar','calendar'],['reports','Reports','report']];
const $=s=>document.querySelector(s),el=id=>document.getElementById(id),SUM=(a,key='amount')=>a.reduce((s,r)=>s+(Number(typeof key==='function'?key(r):r[key])||0),0);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n||0).toLocaleString('en-US',{maximumFractionDigits:0}),dec=n=>Number(n||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const short=n=>{const a=Math.abs(n);return (n<0?'−':'')+(a>=1e7?(a/1e6).toFixed(2)+'M':a>=1e6?(a/1e6).toFixed(2)+'M':a>=1000?(a/1000).toFixed(1)+'K':fmt(a));};
const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const iso=d=>d.toISOString().slice(0,10), D=s=>new Date(s+'T00:00:00Z'), add=(s,n)=>iso(new Date(D(s).getTime()+n*86400000));
const monthStart=s=>s.slice(0,7)+'-01',monthEnd=s=>iso(new Date(Date.UTC(D(s).getUTCFullYear(),D(s).getUTCMonth()+1,0)));
const nextMonth=(s,n)=>iso(new Date(Date.UTC(D(s).getUTCFullYear(),D(s).getUTCMonth()+n,1)));
const days=(a,b)=>Math.round((D(b)-D(a))/86400000);
const dlabel=s=>D(s).getUTCDate()+' '+monthNames[D(s).getUTCMonth()]+' '+D(s).getUTCFullYear(),mlabel=s=>monthNames[D(s).getUTCMonth()]+' '+String(D(s).getUTCFullYear()).slice(-2);
const companyBy=id=>COMPANIES.find(c=>c.id===id);
const state={module:'overview',country:'ALL',company:'ALL',branch:'ALL',sales:'ALL',currency:'QAR',start:'2026-12-01',end:'2026-12-31',calendarDate:'2026-12-28',calendarMonth:'2026-12-01'};
const currency=()=>state.currency==='LOCAL'?(scopeCompanies()[0]?.currency||'QAR'):state.currency;
const money=(n,compact=true)=>currency()+' '+(compact?short(n):fmt(n));
const baseTo=(v,from,to=currency())=>v*CURRENCY[from]/CURRENCY[to];
const value=(r,key='amount')=>baseTo(r[key]||0,r.currency||'QAR');
const total=(rows,key='amount')=>SUM(rows,r=>value(r,key));
const ageIndex=n=>n<=30?0:n<=45?1:n<=60?2:n<=90?3:n<=120?4:n<=180?5:6;
let seed=171226;
function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
function pick(a){return a[Math.floor(rand()*a.length)]}
function weightedPick(entries){let total=SUM(entries,x=>x[1]),x=rand()*total;for(let [v,w] of entries){x-=w;if(x<=0)return v;}return entries.at(-1)[0];}
const topCustomers=[['Al Jaber Trading Co.',20],['Doha Tech Solutions',14],['Gulf Construction LLC',10.5],['Marina Facilities WLL',8],['Qatar Print Services',6],...CUSTOMERS.slice(0,15).map(x=>[x,2.75])];
const topCategories=CATEGORIES.map((x,i)=>[x,[35,23,15,13,8,1,1,1,.8,.7,.6,.6,.4,.4,.5][i]]);
function weightedCompany(i){if(i<COMPANIES.length)return COMPANIES[i];let x=rand()*100;return COMPANIES.find(c=>(x-=c.weight)<=0)||COMPANIES[5];}
function allocation(total,count){if(!count)return [];let w=Array.from({length:count},()=>.3+rand()*2);let s=SUM(w,x=>x);let vals=w.map(x=>Math.round(total*x/s));vals[count-1]+=total-SUM(vals,x=>x);return vals;}
function makeRow(i,base,other={}){
 let c=other.co||weightedCompany(i),branch=other.branch||pick(c.branches),salesperson=other.salesperson||pick(SALESMEN);
 const r={company:c.id,companyName:c.name,country:c.country,currency:c.currency,branch,salesperson,party:pick(CUSTOMERS),category:pick(CATEGORIES),amount:base/CURRENCY[c.currency],gp:0,...other};
 delete r.co;return r;
}
const DATA={orders:[],invoices:[],purchase:[],ar:[],ap:[],stock:[],projects:[],cash:[],opening:[],expenses:[],targets:[]};
const ORDER_STAGES=[
 ['Enquiries',428,18760000,5940000,'ENQ'],['Quotations',312,14320000,4220000,'QT'],['Orders',286,12480000,4320000,'SO'],['Pipeline',162,9860000,3210000,'PL'],['Non-executed',57,2360000,610000,'NE'],
 ['Clients',233,0,0,'CL'],['New clients',37,1420000,520000,'NC']
];
const INVOICE_STAGES=[['Invoiced',278,12480000,4320000,'INV'],['Forecasted',96,4620000,1420000,'FC'],['Pending forecast',41,1980000,610000,'PF'],['Overdue forecast',18,860000,240000,'OF'],['Expected receivables',319,15240000,5170000,'ER']];
const PURCHASE_STAGES=[['Purchase requisitions',182,4200000,0,'PR'],['Purchase orders',148,3480000,0,'PO'],['Received',116,2800000,0,'GRN'],['Pending delivery',32,680000,0,'PD'],['Purchase invoices',105,2760000,0,'PI'],['Awaiting approval',17,390000,0,'PA']];
const FACTORS=[.48,.53,.61,.59,.68,.71,.73,.79,.83,.88,.91,1];
function makeTransactions(dest,stages,start,factor,type){
 let end=monthEnd(start),month=start.slice(0,7).replace('-',''),span=days(start,end)+1;
 stages.forEach(([stage,count,amt,gp,prefix])=>{
  let n=Math.max(1,Math.round(count*factor)),v=allocation(Math.round(amt*factor),n);
  v.forEach((base,i)=>{
   let date=add(start,Math.floor(rand()*span)),party=type==='purchase'?pick(SUPPLIERS):stage==='Clients'||stage==='New clients'?CUSTOMERS[i%CUSTOMERS.length]+' – Account '+(i+1):pick(CUSTOMERS);
   let r=makeRow(i,base,{id:prefix+'-'+month+'-'+String(i+1).padStart(4,'0'),date,stage,party,status:stage});
   if(stage==='Invoiced'){r.party=weightedPick(topCustomers);r.category=weightedPick(topCategories);}r.gp=amt?base/CURRENCY[r.currency]*gp/amt:0;r.netCost=r.amount-r.gp;DATA[dest].push(r);
  });
 });
}
function makeAgeing(dest,start,amounts,parties,prefix){
 let snapshot=monthEnd(start),month=start.slice(0,7).replace('-',''),ranges=[[0,30],[31,45],[46,60],[61,90],[91,120],[121,180],[181,350]];
 amounts.forEach((amount,i)=>{
  let n=12+i*3,split=allocation(amount,n);
  split.forEach((base,k)=>{
   let age=ranges[i][0]+Math.floor(rand()*(ranges[i][1]-ranges[i][0]+1)),date=add(snapshot,-age);
   let r=makeRow(k,base,{id:prefix+'-'+month+'-'+i+'-'+String(k+1).padStart(3,'0'),snapshot,date,due:add(date,30),party:pick(parties),stage:dest==='ar'?'Open customer invoice':'Open supplier invoice',status:age>30?'Overdue':'Open',age});
   DATA[dest].push(r);
  });
 });
}
function makeInventory(start,factor){
 let snapshot=monthEnd(start),n=80,amounts=allocation(Math.round(2850000*factor),n),items=['Vinyl Roll','Acrylic Sheet','Network Switch','Ethernet Cable','LED Module','Toner Cartridge','Mounting Bracket','Workstation','Signage Frame','Cloud Gateway','Power Supply','Patch Panel','Security Camera','Battery Pack','Fiber Optic Reel','Media Player'];
 for(let i=0;i<n;i++){
  let status=i<13?'Low':i===13?'Normal':'High',min=10+i%8,max=35+i%13,qty=status==='Low'?1+Math.floor(rand()*(min-1)):status==='Normal'?20:max+5+Math.floor(rand()*80),age=Math.floor(rand()*300);
  let r=makeRow(i,amounts[i],{id:'ITM-'+String(i+1).padStart(5,'0'),snapshot,date:add(snapshot,-age),item:items[i%items.length]+' '+String(Math.floor(i/items.length)+1),partNo:'PN-'+(88200+i*13),status,qty,min,max,age,warehouse:'Main warehouse',party:pick(SUPPLIERS)});
  r.unitCost=qty?r.amount/qty:0;DATA.stock.push(r);
 }
}
function makeProjects(start,factor){
 let snapshot=monthEnd(start),names=['ERP implementation','Structured cabling','Office expansion','Printing rollout','Cloud migration','DMS deployment','CCTV upgrade','Network renewal','Support service'],n=Math.round(36*factor);
 let budget=allocation(Math.round(8600000*factor),n),cost=allocation(Math.round(5920000*factor),n);
 for(let i=0;i<n;i++){
  let status=i%10===0?'Delayed':i%7===0?'At risk':i%9===0?'Completed':'On track';
  let r=makeRow(i,budget[i],{id:'PRJ-'+start.slice(0,7).replace('-','')+'-'+String(i+1).padStart(3,'0'),snapshot,date:add(start,-Math.floor(rand()*70)),due:add(snapshot,((i*7)%64)-14),project:names[i%names.length]+' '+(i+1),party:pick(CUSTOMERS),status,progress:status==='Completed'?100:20+Math.floor(rand()*70)});
  r.actual=cost[i]/CURRENCY[r.currency];DATA.projects.push(r);
 }
}
function makeCash(start,factor){
 // monthly opening cash per company and branch; cumulative forecast is calculated in the UI
 const open=allocation(Math.round(3960000*factor),COMPANIES.length*2);
 COMPANIES.forEach((c,i)=>c.branches.forEach((branch,j)=>DATA.opening.push(makeRow(i,open[i*2+j],{co:c,branch,snapshot:start,id:'OPEN-'+c.id+'-'+j,date:start,stage:'Opening cash',status:'Opening'}))));
 const flows=[['Inflow','Expected payment',Math.round(5880000*factor),67],['Inflow','PDC received',Math.round(240000*factor),12],['Outflow','PDC issued',Math.round(4500000*factor),71],['Outflow','Operating expense',Math.round(910000*factor),28],['Outflow','Supplier payment',Math.round(460000*factor),21]];
 flows.forEach(([direction,stage,amt,count])=>allocation(amt,count).forEach((base,i)=>{
  let date=add(start,Math.floor(rand()*(days(start,monthEnd(start))+1))),r=makeRow(i,base,{id:'CF-'+start.slice(0,7).replace('-','')+'-'+stage.slice(0,2).toUpperCase()+'-'+direction[0]+'-'+String(i+1).padStart(4,'0'),date,stage,direction,party:direction==='Inflow'?pick(CUSTOMERS):pick(SUPPLIERS),status:direction==='Outflow'&&i%9===0?'High risk':i%4===0?'Watch':'Normal'});
  r.collected=direction==='Inflow'&&stage==='Expected payment'?r.amount*.348:0;r.age=r.status==='High risk'?45+(i%100):i%22;DATA.cash.push(r);
 }));
}
function buildData(){
 for(let m=0;m<12;m++){
  let start='2026-'+String(m+1).padStart(2,'0')+'-01',f=FACTORS[m];
  makeTransactions('orders',ORDER_STAGES,start,f,'sales');makeTransactions('invoices',INVOICE_STAGES,start,f,'sales');makeTransactions('purchase',PURCHASE_STAGES,start,f,'purchase');
  makeAgeing('ar',start,[2940000,720000,580000,520000,350000,260000,450000].map(x=>Math.round(x*f)),CUSTOMERS,'AR');
  makeAgeing('ap',start,[1420000,390000,320000,270000,210000,180000,350000].map(x=>Math.round(x*f)),SUPPLIERS,'AP');
  makeInventory(start,f);makeProjects(start,f);makeCash(start,f);
  let op=allocation(Math.round(1760000*f),COMPANIES.length*8);
  COMPANIES.forEach((c,i)=>c.branches.forEach((branch,j)=>{for(let k=0;k<4;k++)DATA.expenses.push(makeRow(i,op[i*8+j*4+k],{co:c,branch,id:'OPEX-'+start.slice(0,7)+'-'+c.id+'-'+j+'-'+k,date:add(start,4+k*7),stage:['Salaries','Rent & utilities','Administration','Other operating expenses'][k],status:'Posted'}));}));
  COMPANIES.forEach(c=>c.branches.forEach(branch=>SALESMEN.forEach((salesperson,i)=>{let base=14000000*f*(c.weight/100)/2/SALESMEN.length;let r=makeRow(i,base,{co:c,branch,salesperson,date:start,stage:'Revenue target',id:'TGT-'+start+'-'+c.id+'-'+branch+'-'+i});r.gp=base*(5/14)/CURRENCY[c.currency];r.profit=base*(3/14)/CURRENCY[c.currency];DATA.targets.push(r);})));
 }
 makeCash('2027-01-01',.82);makeCash('2027-02-01',.77);
 // Rescale future cash inflows/outflows to display meaningful forecast movement.
 [['2027-01',4860000,5350000],['2027-02',4280000,5020000]].forEach(([m,a,b])=>['Inflow','Outflow'].forEach((dir,k)=>{let rr=DATA.cash.filter(r=>r.date.startsWith(m)&&r.direction===dir),old=SUM(rr,r=>r.amount*CURRENCY[r.currency]),ratio=(k?b:a)/old;rr.forEach(r=>{r.amount*=ratio;r.collected*=ratio;});}));
}
buildData();
function scopeCompanies(){return COMPANIES.filter(c=>(state.country==='ALL'||state.country===c.country)&&(state.company==='ALL'||state.company===c.id));}
function inScope(r,sales=false){return scopeCompanies().some(c=>c.id===r.company)&&(state.branch==='ALL'||state.branch===r.company+'|'+r.branch)&&(!sales||state.sales==='ALL'||state.sales===r.salesperson);}
function dateRows(name,{start=state.start,end=state.end,sales=false}={}){return DATA[name].filter(r=>r.date>=start&&r.date<=end&&inScope(r,sales));}
function snapshotRows(name,end=state.end,sales=false){
 let snapshot=monthEnd(end);return DATA[name].filter(r=>r.snapshot===snapshot&&r.date<=end&&inScope(r,sales)).map(r=>({...r,age:Math.max(0,days(r.date,end)),status:name==='ar'||name==='ap'?(days(r.date,end)>30?'Overdue':'Open'):r.status}));
}
function getForecast(){
 let first=monthStart(state.end),opening=total(DATA.opening.filter(r=>r.snapshot===first&&inScope(r))),result=[];
 for(let i=0;i<3;i++){
  let from=nextMonth(first,i),to=monthEnd(from),rows=dateRows('cash',{start:from,end:to}),inRows=rows.filter(r=>r.direction==='Inflow'),outRows=rows.filter(r=>r.direction==='Outflow'),inflow=total(inRows),outflow=total(outRows),closing=opening+inflow-outflow;
  result.push({month:from,opening,inflow,outflow,closing,rows,inRows,outRows,net:inflow-outflow});opening=closing;
 }return result;
}
function context(start=state.start,end=state.end){
 let orders=dateRows('orders',{start,end,sales:true}),invoices=dateRows('invoices',{start,end,sales:true}),sale=invoices.filter(r=>r.stage==='Invoiced'),purchases=dateRows('purchase',{start,end}),pi=purchases.filter(r=>r.stage==='Purchase invoices'),ar=snapshotRows('ar',end,true),ap=snapshotRows('ap',end),stock=snapshotRows('stock',end),projects=snapshotRows('projects',end),expenses=dateRows('expenses',{start,end,sales:true}),targets=DATA.targets.filter(r=>r.date>=monthStart(start)&&r.date<=end&&inScope(r,true)).map(r=>{let from=r.date,to=monthEnd(from),overlap=Math.max(0,days(from<start?start:from,to>end?end:to)+1),f=overlap/(days(from,to)+1);return{...r,amount:r.amount*f,gp:r.gp*f,profit:r.profit*f};});
 let rev=total(sale),gp=total(sale,'gp'),expense=total(expenses),net=gp-expense;
 return {orders,invoices,sale,purchases,pi,ar,ap,stock,projects,expenses,targets,rev,gp,expense,net};
}
let ctx,forecast,reportStore={},chartStore={},chartId=0,reportState=null,modalStack=[],calendarMode='all',modalOpener=null;
/* ----------------------- COMPONENTS AND REPORT REGISTRY ----------------------- */
const ICONS={
 logo:'M3 19h4V9H3zm7 0h4V4h-4zm7 0h4V1h-4z',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 trend:'M3 19v-8m5 8v-5m5 5V8m5 11V4M3 9l6-5 4 2 7-5',coins:'M5 7c0-2 3-4 7-4s7 2 7 4-3 4-7 4-7-2-7-4zm0 0v5c0 2 3 4 7 4s7-2 7-4V7M5 12v5c0 2 3 4 7 4s7-2 7-4v-5',
 cart:'M2 3h3l3 13h11l3-10H6m4 14a1.5 1.5 0 1 1 0 .1m8-.1a1.5 1.5 0 1 1 0 .1',
 box:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
 layers:'M12 2l10 6-10 6L2 8zM2 12l10 6 10-6M2 16l10 6 10-6',
 wallet:'M3 7h18v13H3zM3 7V5l14-3v5m4 5h-6v4h6',calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h3m4 0h3M7 17h3',
 report:'M4 3h12l4 4v14H4zM15 3v5h5M8 17v-4m4 4v-2m4 2v-6',globe:'M12 2a10 10 0 1 0 .01 0M2 12h20M12 2c-6 5-6 15 0 20m0-20c6 5 6 15 0 20',
 company:'M3 8l9-5 9 5H3M5 11v7m5-7v7m4-7v7m5-7v7M2 21h20',branch:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
 exchange:'M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4',chev:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',user:'M12 3a4 4 0 1 0 .01 0M4 21v-3c0-3 4-5 8-5s8 2 8 5v3z',
 invoice:'M5 3h11l4 4v14H5zM15 3v5h5M8 12h8m-8 4h8',truck:'M2 5h13v12H2zM15 9h5l2 4v4h-7M5 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01',
 tag:'M3 10l8-8h10v10l-9 9zM17 7h.1',target:'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l8-8M19 2v4h4',
 info:'M12 2a10 10 0 1 0 .01 0M12 10v7m0-10v.1',warn:'M12 3L2 21h20zM12 10v4m0 3v.1',
 check:'M5 12l4 4L19 6',expand:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M3 3l6 6m12-6-6 6M3 21l6-6m12 6-6-6',
 close:'M5 5l14 14M19 5L5 19',download:'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5',search:'M10 3a7 7 0 1 0 .01 0M15 15l6 6',
 bell:'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 20q2 3 4 0',clock:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',menu:'M3 6h18M3 12h18M3 18h18',
 settings:'M12 7a5 5 0 1 0 .01 0M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2',money:'M3 5h18v14H3zM12 8a4 4 0 1 0 .01 0M5 12h1m12 0h1',
 filter:'M3 4h18l-7 8v8l-4-2v-6z',print:'M5 8V3h14v5M5 17H2V8h20v9h-3M5 14h14v7H5z'
};
const ic=(name,size=18)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+(ICONS[name]||ICONS.report)+'"/></svg>';
const attr=(a,v)=>'data-'+a+'="'+esc(v)+'"';
function select(id,icon,options,val,label){return '<label class="select" title="'+esc(label)+'">'+ic(icon)+'<select id="'+id+'" aria-label="'+esc(label)+'">'+options.map(([v,t])=>'<option value="'+esc(v)+'"'+(String(v)===String(val)?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>'+ic('chev',13)+'</label>';}
const reportButton=(key,label,extra='')=>'<button data-report="'+esc(key)+'" '+extra+'>'+label+'</button>';
const badge=(label,i=0)=>'<span class="badge" style="--bb:'+STAGE_COLORS[i%7][0]+';--bc:'+STAGE_COLORS[i%7][1]+'">'+esc(label)+'</span>';
const bar=(p,color=COLORS[0])=>'<span class="track"><i style="width:'+Math.min(100,Math.max(0,p||0))+'%;--fill:'+color+'"></i></span>';
const pct=(n,d)=>d?100*n/d:0;
const percent=(n,d)=>pct(n,d).toFixed(1)+'%';
const col=(label,key,kind='text')=>({label,key,kind,get:typeof key==='function'?key:r=>r[key]});
const standard=[col('Document no.','id'),col('Date','date','date'),col('Company','companyName'),col('Branch','branch'),col('Customer / supplier','party'),col('Salesperson','salesperson'),col('Category','category'),col('Status','status','status'),col('Local currency','currency'),col('Local amount','amount','local'),col('Value ('+currency()+')',r=>value(r),'money')];
function transactionCols(sales=true){let c=[col('Document no.','id'),col('Date','date','date'),col('Company','companyName'),col('Branch','branch'),col(sales?'Customer':'Supplier','party'),...(sales?[col('Salesperson','salesperson')]:[]),col('Category','category'),col('Stage','stage','status'),col('Currency','currency'),col('Local value','amount','local'),col('Value ('+currency()+')',r=>value(r),'money')];if(sales)c.push(col('GP ('+currency()+')',r=>value(r,'gp'),'money'),col('GP %',r=>pct(r.gp,r.amount),'percent'));return c;}
function ageingCols(customer=true){return [col('Invoice no.','id'),col('Invoice date','date','date'),col('Due date','due','date'),col('Company','companyName'),col('Branch','branch'),col(customer?'Customer':'Supplier','party'),col('Age (days)','age','count'),col('Age band',r=>AGE[ageIndex(r.age)]),col('Status','status','status'),col('Currency','currency'),col('Local balance','amount','local'),col('Outstanding ('+currency()+')',r=>value(r),'money')];}
function inventoryCols(){return [col('Item code','id'),col('Part no.','partNo'),col('Item','item'),col('Category','category'),col('Company','companyName'),col('Branch','branch'),col('Warehouse','warehouse'),col('Stock qty','qty','count'),col('Min qty','min','count'),col('Max qty','max','count'),col('Stock status','status','status'),col('Age (days)','age','count'),col('Currency','currency'),col('Local value','amount','local'),col('Stock value ('+currency()+')',r=>value(r),'money')];}
function projectCols(){return [col('Project no.','id'),col('Project','project'),col('Company','companyName'),col('Branch','branch'),col('Customer','party'),col('Start','date','date'),col('Due date','due','date'),col('Progress','progress','percent'),col('Status','status','status'),col('Currency','currency'),col('Budget ('+currency()+')',r=>value(r),'money'),col('Actual cost ('+currency()+')',r=>value(r,'actual'),'money'),col('Remaining budget ('+currency()+')',r=>value(r)-value(r,'actual'),'money')];}
function cashCols(){return [col('Reference','id'),col('Company','companyName'),col('Branch','branch'),col('Party','party'),col('Category','stage'),col('Type','direction','status'),col('Expected date','date','date'),col('Bucket',r=>mlabel(r.date)),col('Invoice age','age','count'),col('Risk','status','status'),col('Currency','currency'),col('Local amount','amount','local'),col('Amount ('+currency()+')',r=>value(r),'money')];}
function define(key,title,rows,cols,opts={}){
 reportStore[key]={key,title,rows,cols,sub:opts.sub||'Detailed report',icon:opts.icon||'report',amountKey:opts.amountKey===undefined?'amount':opts.amountKey,totalLabel:opts.totalLabel||'Total value',extra:opts.extra||null,statusFilter:opts.statusFilter!==false,mini:opts.mini||null};return key;
}
function panel(key,title,icon,body,opts={}){
 return '<article class="panel '+(opts.class||'')+'" id="region-'+esc(key)+'"><div class="ph"><button class="heading" data-report="'+esc(key)+'" title="Open detailed '+esc(title)+' report">'+ic(icon)+'<span>'+esc(title)+(opts.suffix?' <span class="suffix">('+esc(opts.suffix)+')</span>':'')+'</span></button>'+(opts.tools||'')+'<button class="expand" data-report="'+esc(key)+'" aria-label="Expand '+esc(title)+'" title="Expand report">'+ic('expand',15)+'</button></div><div class="panel-body '+(opts.bodyClass||'')+'">'+body+'</div></article>';
}
function layout(cls,...items){return '<div class="grid '+cls+'">'+items.join('')+'</div>';}
function chart(config,cls='',extras=''){let key='ch'+(++chartId);chartStore[key]=config;return '<canvas class="chart '+cls+'" data-chart="'+key+'" '+extras+' aria-label="'+esc(config.label||'Chart')+'" role="img"></canvas>';}
function legend(labels,colors=COLORS){return '<div class="legend">'+labels.map((l,i)=>'<span><i class="key" style="background:'+colors[i]+'"></i>'+esc(l)+'</span>').join('')+'</div>';}
function summary(key,title,rows,stages,sales=true){
 let cols=transactionCols(sales);define(key,title,rows,cols,{icon:sales?'invoice':'cart',sub:'Stage summary and transaction register · stages are non-additive',amountKey:null});
 let body='<table class="compact"><thead><tr><th>#</th><th>Description</th><th>Count</th><th>Value ('+currency()+')</th>'+(sales?'<th>GP ('+currency()+')</th><th>GP %</th>':'<th>Share</th>')+'</tr></thead><tbody>';
 stages.forEach(([stage],i)=>{
  let group=rows.filter(r=>r.stage===stage),amt=total(group),gp=total(group,'gp'),p=pct(gp,amt),subkey=key+'-'+i;
  define(subkey,stage,group,cols,{icon:'invoice',sub:title+' / '+stage});
  body+='<tr class="click-row" tabindex="0" role="button" data-report="'+subkey+'"><td>'+(i+1)+'</td><td class="name">'+esc(stage)+'</td><td class="numcell">'+badge(group.length,stage.includes('Overdue')?4:i)+'</td><td>'+(amt?money(amt,false):'–')+'</td>'+(sales?'<td>'+(amt?money(gp,false):'–')+'</td><td><div class="margin-cell">'+(amt?p.toFixed(1)+'%':'–')+bar(p)+'</div></td>':'<td><div class="margin-cell">'+percent(amt,total(rows))+bar(pct(amt,total(rows)))+'</div></td>')+'</tr>';
 });
 return panel(key,title,key==='orders'?'cart':'invoice',body+'</tbody></table>',{class:'summary'});
}
function agePanel(key,title,rows,customer){
 let cols=ageingCols(customer),groups=AGE.map((_,i)=>rows.filter(r=>ageIndex(r.age)===i)),amounts=groups.map(r=>total(r)),amt=SUM(amounts,x=>x);
 define(key,title,rows,cols,{icon:customer?'user':'truck',sub:'Outstanding balances as of '+dlabel(state.end)});
 let acc=0,segments=amounts.map((v,i)=>{let from=acc;acc+=pct(v,amt)*3.6;return AGE_COLORS[i]+' '+from+'deg '+acc+'deg';});
 let body='<div class="age-body"><button class="donut" data-report="'+key+'" style="background:'+(amt?'conic-gradient('+segments.join(',')+')':'#e5ebf0')+'" aria-label="Open '+esc(title)+'"><span class="hole">'+currency()+'<strong>'+short(amt)+'</strong></span></button><table class="age-table"><thead><tr><th>Ageing range</th><th>Amount ('+currency()+')</th><th>% of total</th></tr></thead><tbody>';
 groups.forEach((rr,i)=>{let k=key+'-'+i;define(k,title+' · '+AGE[i],rr,cols,{icon:customer?'user':'truck',sub:'Ageing bucket as of '+dlabel(state.end)});body+='<tr class="click-row" tabindex="0" role="button" data-report="'+k+'"><td><i class="dot" style="background:'+AGE_COLORS[i]+'"></i>'+esc(AGE[i])+'</td><td>'+fmt(amounts[i])+'</td><td>'+percent(amounts[i],amt)+'</td></tr>';});
 return panel(key,title,customer?'user':'truck',body+'</tbody></table></div>',{suffix:money(amt)});
}
function groupBy(rows,key){const map=new Map();rows.forEach(r=>{let label=typeof key==='function'?key(r):r[key];if(!map.has(label))map.set(label,[]);map.get(label).push(r);});return [...map].map(([name,rs])=>({name,rows:rs,amount:total(rs),count:rs.length})).sort((a,b)=>b.amount-a.amount);}
function rank(key,title,rows,field,icon,cols,maxItems=15){
 let groups=groupBy(rows,field).slice(0,maxItems),max=groups[0]?.amount||1;
 let rankRows=groups.map((g,i)=>({id:String(i+1),name:g.name,count:g.count,amount:g.amount,currency:currency(),children:g.rows}));
 let rcols=[col('Rank','id','count'),col(field==='party'?'Name':field==='category'?'Category':'Group','name'),col('Transactions','count','count'),col('Value ('+currency()+')','amount','money'),col('Share',r=>pct(r.amount,total(rows)),'percent')];
 define(key,title,rankRows,rcols,{icon,sub:'Ranked summary · click any row to see its transactions',extra:{childrenCols:cols,childrenTitle:'Transactions'},totalLabel:'Top groups'});
 let body=groups.slice(0,5).map((g,i)=>{let subkey=key+'-'+i;define(subkey,g.name,g.rows,cols,{icon,sub:title+' · Transaction details'});return '<button class="rank-row" data-report="'+subkey+'"><span class="name" title="'+esc(g.name)+'">'+esc(g.name)+'</span>'+bar(pct(g.amount,max))+'<span class="amt">'+money(g.amount)+'</span></button>';}).join('')||'<div class="empty">No matching records</div>';
 return panel(key,title,icon,body,{suffix:currency()});
}
function daily(key,title,sales,purchase){
 let rangeDays=days(state.start,state.end)+1,step=rangeDays>93?Math.ceil(rangeDays/31):1,n=Math.ceil(rangeDays/step),dates=Array.from({length:n},(_,i)=>add(state.start,i*step));
 let series=[],records=[],cols=transactionCols(true);
 if(sales)series.push({name:'Sales',color:COLORS[0],rows:sales});
 if(purchase)series.push({name:'Purchases',color:COLORS[1],rows:purchase});
 let rows=series.flatMap(x=>x.rows.map(r=>({...r,activity:x.name})));
 cols=[col('Activity','activity'),col('Document no.','id'),col('Date','date','date'),col('Company','companyName'),col('Branch','branch'),col('Customer / supplier','party'),col('Status','stage'),col('Currency','currency'),col('Local amount','amount','local'),col('Value ('+currency()+')',r=>value(r),'money')];
 define(key,title,rows,cols,{icon:'trend',sub:'Daily transaction register'});
 let keys=dates.map((d,i)=>{let until=add(d,step-1),r=rows.filter(x=>x.date>=d&&x.date<=until),k=key+'-'+i;define(k,title+' · '+dlabel(d),r,cols,{icon:'trend',sub:step===1?'Transactions for selected day':'Transactions for selected interval'});return k;});
 let labels=dates.map(d=>String(D(d).getUTCDate()).padStart(2,'0')+' '+monthNames[D(d).getUTCMonth()]);
 let config={type:'bar',labels,series:series.map(s=>({name:s.name,color:s.color,values:dates.map(d=>total(s.rows.filter(r=>r.date>=d&&r.date<=add(d,step-1))))})),reportKeys:keys,label:title,xEvery:Math.max(1,Math.ceil(n/10))};
 return panel(key,title,'trend',legend(series.map(x=>x.name+' ('+currency()+')'),series.map(x=>x.color))+chart(config,'daily'),{});
}
function targetPanel(){
 let actual=[ctx.rev,ctx.gp,ctx.net],target=[total(ctx.targets),total(ctx.targets,'gp'),total(ctx.targets,'profit')],labels=['Revenue','Gross profit','Net profit'];
 let by=SALESMEN.filter(x=>state.sales==='ALL'||state.sales===x).map((person,i)=>{let r=ctx.sale.filter(x=>x.salesperson===person),t=ctx.targets.filter(x=>x.salesperson===person),rev=total(r),gp=total(r,'gp'),expense=total(ctx.expenses.filter(x=>x.salesperson===person));return {id:'SALES-'+i,person,amount:rev,currency:currency(),gp,net:gp-expense,target:total(t),targetGp:total(t,'gp'),targetNet:total(t,'profit'),children:r};});
 const cols=[col('Salesperson','person'),col('Actual revenue ('+currency()+')','amount','money'),col('Revenue target ('+currency()+')','target','money'),col('Revenue achievement',r=>pct(r.amount,r.target),'percent'),col('Actual GP ('+currency()+')','gp','money'),col('GP target ('+currency()+')','targetGp','money'),col('GP achievement',r=>pct(r.gp,r.targetGp),'percent'),col('Actual net profit','net','money'),col('Net profit target','targetNet','money'),col('Net profit achievement',r=>pct(r.net,r.targetNet),'percent')];
 define('target','Target vs actual',by,cols,{icon:'target',sub:'Revenue and gross profit achievement by salesperson',extra:{childrenCols:transactionCols(true),childrenTitle:'Invoiced sales'}});
 let body='<div class="target-header"><b>Metric</b>'+legend(['Actual','Target'],[COLORS[0],'#d6e1ed'])+'</div>';
 labels.forEach((label,i)=>{const k='target-'+i;define(k,label+' target vs actual',by,cols,{icon:'target',sub:'Salesperson performance',extra:{childrenCols:transactionCols(true),childrenTitle:'Invoiced sales'}});body+='<button class="target-row" data-report="'+k+'"><span>'+label+'</span>'+bar(pct(actual[i],target[i]))+'<span class="right">'+short(actual[i])+' / '+short(target[i])+' ('+percent(actual[i],target[i])+')</span></button>';});
 return panel('target','Target vs actual','target',body,{suffix:currency()});
}
function statusPanel(key,title,rows,statuses,colors,cols,label='Records'){
 define(key,title,rows,cols,{icon:key==='inventory-status'?'box':'layers',sub:'Status distribution'});
 let groups=statuses.map(x=>rows.filter(r=>r.status===x)),body='<div class="stock-cards" style="grid-template-columns:repeat('+statuses.length+',1fr)">';
 groups.forEach((rr,i)=>{let k=key+'-'+i;define(k,title+' · '+statuses[i],rr,cols,{icon:'box',sub:'Status detail'});body+='<button class="stock-seg" data-report="'+k+'" style="--sc:'+colors[i]+';--sb:'+colors[i]+'45;--st:'+colors[i]+'11">'+ic(statuses[i]==='Low'||statuses[i]==='Delayed'?'warn':statuses[i]==='Normal'||statuses[i]==='On track'?'check':'layers',16)+' '+statuses[i]+'<strong>'+rr.length+'</strong></button>';});
 body+='</div><div class="stack">'+groups.map((rr,i)=>'<button data-report="'+key+'-'+i+'" title="'+statuses[i]+' · '+rr.length+'" style="width:'+pct(rr.length,rows.length)+'%;background:'+colors[i]+'"></button>').join('')+'</div>';
 body+=groups.map((rr,i)=>'<button class="stock-line" data-report="'+key+'-'+i+'"><span><i class="dot" style="background:'+colors[i]+'"></i>'+statuses[i]+' ('+rr.length+' '+label+')</span><b>'+percent(rr.length,rows.length)+'</b></button>').join('');
 return panel(key,title,key==='inventory-status'?'box':'layers',body);
}
function profitPanel(){
 let endMonth=monthStart(state.end),months=Array.from({length:6},(_,i)=>nextMonth(endMonth,i-5)),monthly=months.map(m=>context(m,monthEnd(m)));
 let rows=monthly.map((v,i)=>({id:months[i],month:mlabel(months[i]),amount:v.rev,currency:currency(),gp:v.gp,expense:v.expense,net:v.net,children:[...v.sale.map(r=>({...r,entryType:'Revenue'})),...v.expenses.map(r=>({...r,entryType:'Operating expense'}))]}));
 let cols=[col('Month','month'),col('Revenue ('+currency()+')','amount','money'),col('Cost of sales',r=>r.amount-r.gp,'money'),col('Gross profit','gp','money'),col('Operating expenses','expense','money'),col('Net profit','net','money'),col('GP %',r=>pct(r.gp,r.amount),'percent'),col('NP %',r=>pct(r.net,r.amount),'percent')];
 define('profit','Profit & loss',rows,cols,{icon:'trend',sub:'Monthly income statement · period ending '+dlabel(state.end),extra:{childrenCols:[col('Entry type','entryType'),...transactionCols(true)],childrenTitle:'Income statement transactions'}});
 let keys=rows.map((r,i)=>{let k='profit-'+i;define(k,'Profit & loss · '+r.month,[r],cols,{icon:'trend',extra:{childrenCols:[col('Entry type','entryType'),...transactionCols(true)],childrenTitle:'Income statement transactions'}});return k;});
 let config={type:'bar',labels:rows.map(x=>x.month),series:[{name:'Revenue',color:COLORS[0],values:monthly.map(x=>x.rev)},{name:'Gross profit',color:COLORS[1],values:monthly.map(x=>x.gp)},{name:'Net profit',color:COLORS[2],values:monthly.map(x=>x.net),line:true}],reportKeys:keys,label:'Profit and loss trend'};
 let stats=[['Revenue',short(ctx.rev)],['Gross profit',short(ctx.gp)],['GP margin',percent(ctx.gp,ctx.rev)],['Net profit',short(ctx.net)],['NP margin',percent(ctx.net,ctx.rev)]];
 return panel('profit','Profit & loss','trend',legend(['Revenue','Gross profit','Net profit'])+'<div class="plwrap">'+chart(config,'pl')+'<div class="plstats"><div>Selected period ('+currency()+')</div>'+stats.map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('')+'</div></div>',{suffix:currency()});
}
function cashPanel(){
 let all=forecast.flatMap(f=>f.rows),inflow=all.filter(r=>r.direction==='Inflow'&&r.stage==='Expected payment'),expected=total(inflow),collected=total(inflow,'collected'),high=all.filter(r=>r.status==='High risk'),eff=percent(collected,expected),tools='<div class="cash-sub push"><button class="stat" data-report="collections">Collection efficiency <b>'+eff+'</b></button><button class="stat red" data-report="high-risk">High-risk payments: <b>'+high.length+'</b></button></div>';
 define('cash','Three-month cash flow forecast',all,cashCols(),{icon:'wallet',sub:'Expected inflows and outflows for the next three months',extra:{forecast}});
 define('collections','Collection intelligence',inflow,[...cashCols(),col('Collected ('+currency()+')',r=>value(r,'collected'),'money'),col('Collection %',r=>pct(r.collected,r.amount),'percent')],{icon:'money',sub:'Expected receipts and collected amounts'});
 define('high-risk','High-risk payments',high,cashCols(),{icon:'warn',sub:'Forecast cash items flagged as high risk'});
 let body=tools+'<div class="cash-cards">'+forecast.map((f,i)=>{
  let k='cash-'+i,shortage=f.net<0?-f.net:0;
  define(k,'Cash forecast · '+mlabel(f.month),f.rows,cashCols(),{icon:'wallet',sub:'Cash movements in month '+(i+1),extra:{forecast:[f]}});
  return '<button class="cashbox '+(shortage?(i===2?'risk':'warn'):'')+'" data-report="'+k+'"><div class="cashhead">'+mlabel(f.month)+(shortage?'<span>'+ic('warn',12)+' Net gap '+money(shortage)+'</span>':'<span class="up">'+ic('check',16)+'</span>')+'</div>'+[['Opening cash',f.opening],['Inflow (collections)',f.inflow],['Outflow (payments)',f.outflow],['Closing cash',f.closing]].map(([x,n])=>'<div class="cashline"><span>'+x+'</span><b>'+money(n)+'</b></div>').join('')+'</button>';
 }).join('')+'</div>';
 return panel('cash','Three-month cash flow forecast','coins',body,{suffix:currency()});
}
function calendarEvents(mode='all'){
 const from=monthStart(state.end),to=monthEnd(nextMonth(from,2)),events=[];
 if(mode==='all'||mode==='sales'){
  let r=dateRows('invoices',{start:state.start,end:state.end,sales:true}).filter(x=>['Forecasted','Pending forecast','Overdue forecast'].includes(x.stage));
  r.forEach(x=>events.push({...x,event:x.stage+' – '+x.party,eventType:'Invoice forecast',eventColor:x.stage==='Overdue forecast'?'red':x.stage==='Pending forecast'?'amber':'green'}));
 }
 if(mode==='all'||mode==='cash'){
  dateRows('cash',{start:from,end:to}).forEach(x=>events.push({...x,event:x.stage+' – '+x.party,eventType:x.direction==='Inflow'?'Expected collection':'Payment',eventColor:x.direction==='Inflow'?'green':'red'}));
 }
 if(mode==='all'||mode==='projects'){
  ctx.projects.forEach(x=>events.push({...x,date:x.due,event:'Project due – '+x.project,eventType:'Project milestone',eventColor:x.status==='Delayed'?'red':'amber'}));
 }
 return events.sort((a,b)=>a.date.localeCompare(b.date));
}
function eventCols(){return [col('Date','date','date'),col('Event','event'),col('Type','eventType'),col('Company','companyName'),col('Branch','branch'),col('Reference','id'),col('Status','status','status'),col('Value ('+currency()+')',r=>value(r),'money')];}
const dotColor={green:'#22b77c',red:'#ea5870',amber:'#eda52f',blue:'#1677fa'};
function calendarPanel(mode='all'){
 calendarMode=mode;let events=calendarEvents(mode);let start=state.calendarDate,day=D(start).getUTCDay(),mon=add(start,-((day+6)%7)),sun=add(mon,6),dates=Array.from({length:7},(_,i)=>add(mon,i)),weekEvents=events.filter(r=>r.date>=mon&&r.date<=sun),cols=eventCols();
 define('calendar','Forecast calendar',events,cols,{icon:'calendar',sub:'Invoice forecasts, payments and project milestones',extra:{calendar:true,mode}});
 let daysHtml=dates.map((d,i)=>{let rr=weekEvents.filter(r=>r.date===d),k='date-'+d;define(k,dlabel(d),rr,cols,{icon:'calendar',sub:'Scheduled events'});return '<button class="day '+(d===start?'sel':'')+'" data-report="'+k+'">'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]+'<span>'+D(d).getUTCDate()+' '+monthNames[D(d).getUTCMonth()]+'</span>'+[...new Set(rr.map(r=>r.eventColor))].slice(0,3).map(c=>'<i style="background:'+dotColor[c]+'"></i>').join('')+'</button>';}).join('');
 let list=weekEvents_for_preview(weekEvents).map((r,i)=>{let k='event-'+i;define(k,r.event,[r],cols,{icon:'calendar',sub:'Event details'});return '<tr class="click-row" tabindex="0" role="button" data-report="'+k+'"><td><i class="dot" style="background:'+dotColor[r.eventColor]+'"></i>'+dlabel(r.date)+'</td><td title="'+esc(r.event)+'">'+esc(r.event)+' · '+money(value(r))+'</td></tr>';}).join('')||'<tr><td colspan="2" class="muted">No events this week</td></tr>';
 let tools='<span class="push mini-note nowrap">'+dlabel(mon)+' – '+dlabel(sun)+'</span>';
 return panel('calendar','Forecast calendar','calendar','<div class="week">'+daysHtml+'</div><table class="event-table"><thead><tr><th>Date</th><th>Event</th></tr></thead><tbody>'+list+'</tbody></table>',{tools,bodyClass:'calendar-body'});
}
function weekEvents_for_preview(rows){return rows.slice(0,2);}
function kpi(key,title,metric,previous,rows,cols,icon,color,trend,opts={}){
 define(key,title,rows,cols,{icon,sub:opts.sub||'Detailed records supporting the KPI',totalLabel:opts.totalLabel,amountKey:opts.amountKey,extra:opts.extra});
 let change=previous===0?null:100*(metric-previous)/Math.abs(previous),up=change===null||change>=0,good=opts.reverse?!up:up;
 let k=chartId+1,chartHtml=chart({type:'spark',values:trend,color,label:title+' trend'},'spark','style="width:31%;height:36px"');
 return '<button class="kpi" data-report="'+key+'" style="--color:'+color+';--tint:'+color+'1a"><span class="icon">'+ic(icon,21)+'</span><div class="content"><span class="label">'+esc(title)+' '+ic('info',13)+'</span><div class="num">'+(opts.isCount?fmt(metric):money(metric))+'</div><div class="delta"><span class="'+(good?'up':'down')+'">'+(change===null?'—':(up?'▲ ':'▼ ')+(change>0?'+':'')+change.toFixed(1)+'%')+'</span> <span class="muted">vs prior period</span></div></div>'+chartHtml+'</button>';
}
function kpiGroup(type){
 const priorEnd=add(state.start,-1),priorStart=add(priorEnd,-days(state.start,state.end)),prev=context(priorStart,priorEnd),periods=Array.from({length:10},(_,i)=>nextMonth(monthStart(state.end),i-9));
 const trendContexts=periods.map(m=>context(m,monthEnd(m)));const series=key=>periods.map((m,i)=>{let c=trendContexts[i];return key==='ar'?total(c.ar):key==='ap'?total(c.ap):key==='stock'?total(c.stock):key==='stockCount'?c.stock.length:key==='projects'?c.projects.length:key==='purchase'?total(c.pi):key==='po'?c.purchases.filter(r=>r.stage==='Purchase orders').length:key==='delay'?c.projects.filter(r=>r.status==='Delayed').length:key==='budget'?total(c.projects):key==='actual'?total(c.projects,'actual'):key==='quotation'?total(c.orders.filter(r=>r.stage==='Quotations')):key==='pipeline'?total(c.orders.filter(r=>r.stage==='Pipeline')):key==='order'?total(c.orders.filter(r=>r.stage==='Orders')):key==='cash'?total(DATA.opening.filter(r=>r.snapshot===m&&inScope(r))):key==='low'?c.stock.filter(r=>r.status==='Low').length:key==='high'?c.stock.filter(r=>r.status==='High').length:c[key]||0;});
 const tx=transactionCols(true),pcols=transactionCols(false),aCols=ageingCols(true),sCols=ageingCols(false);
 const k=(...a)=>kpi(...a),revenue=k('k-revenue','Revenue',ctx.rev,prev.rev,ctx.sale,tx,'trend','#1079eb',series('rev')),gross=k('k-gp','Gross profit',ctx.gp,prev.gp,ctx.sale,tx,'coins','#08a783',series('gp'),{amountKey:'gp',totalLabel:'Gross profit'}),ar=k('k-ar','Receivables',total(ctx.ar),total(prev.ar),ctx.ar,aCols,'user','#8e5fd3',series('ar'),{reverse:true}),ap=k('k-ap','Payables',total(ctx.ap),total(prev.ap),ctx.ap,sCols,'invoice','#e69a1e',series('ap'),{reverse:true});
 const crows=forecast.flatMap(f=>f.rows),cash=k('k-cash','Cash balance',forecast[0]?.closing||0,total(DATA.opening.filter(r=>r.snapshot===monthStart(priorEnd)&&inScope(r))),crows,cashCols(),'money','#00999c',series('cash'),{sub:'Closing cash from the first forecast month',extra:{forecast},totalLabel:'Gross cash movements'}),net=k('k-net','Net profit',ctx.net,prev.net,[...ctx.sale.map(r=>({...r,entryType:'Revenue'})),...ctx.expenses.map(r=>({...r,entryType:'Operating expense'}))],[col('Entry type','entryType'),...tx],'trend','#845ad5',series('net'),{amountKey:null,extra:{net:ctx.net}});
 let html=[revenue,gross,ar,ap,cash];
 if(type==='finance')html=[revenue,net,ar,ap,cash];
 if(type==='sales'){
  let stage=(rows,name)=>rows.filter(r=>r.stage===name);
  html=[revenue,gross,...[['Quotation value','Quotations','quotation','invoice','#8a5ed8'],['Sales order value','Orders','order','cart','#0ca9a0'],['Sales pipeline','Pipeline','pipeline','target','#ea9f1b']].map(([title,s,key,icon,c])=>k('k-'+key,title,total(stage(ctx.orders,s)),total(stage(prev.orders,s)),stage(ctx.orders,s),tx,icon,c,series(key)))];
 }
 if(type==='purchase'){
  let filter=(rows,s)=>rows.filter(r=>r.stage===s);html=[k('k-purchase','Purchase invoices',total(ctx.pi),total(prev.pi),ctx.pi,pcols,'cart','#1478ed',series('purchase')),k('k-po','Purchase orders',filter(ctx.purchases,'Purchase orders').length,filter(prev.purchases,'Purchase orders').length,filter(ctx.purchases,'Purchase orders'),pcols,'invoice','#009f95',series('po'),{isCount:true}),ap,k('k-pending','Pending deliveries',filter(ctx.purchases,'Pending delivery').length,filter(prev.purchases,'Pending delivery').length,filter(ctx.purchases,'Pending delivery'),pcols,'truck','#eea230',series('po'),{isCount:true,reverse:true})];
 }
 if(type==='inventory'){
  let f=(rs,s)=>rs.filter(r=>r.status===s);html=[k('k-stock','Stock value',total(ctx.stock),total(prev.stock),ctx.stock,inventoryCols(),'coins','#1379ef',series('stock')),k('k-sku','Stock items',ctx.stock.length,prev.stock.length,ctx.stock,inventoryCols(),'box','#0faa9f',series('stockCount'),{isCount:true}),k('k-low','Low stock',f(ctx.stock,'Low').length,f(prev.stock,'Low').length,f(ctx.stock,'Low'),inventoryCols(),'warn','#ed9f24',series('low'),{isCount:true,reverse:true}),k('k-high','High stock',f(ctx.stock,'High').length,f(prev.stock,'High').length,f(ctx.stock,'High'),inventoryCols(),'layers','#8463d7',series('high'),{isCount:true,reverse:true})];
 }
 if(type==='projects'){
  let f=(rs,s)=>rs.filter(r=>r.status===s);html=[k('k-projects','Projects',ctx.projects.length,prev.projects.length,ctx.projects,projectCols(),'layers','#1478ee',series('projects'),{isCount:true}),k('k-delay','Delayed projects',f(ctx.projects,'Delayed').length,f(prev.projects,'Delayed').length,f(ctx.projects,'Delayed'),projectCols(),'warn','#ea7b43',series('delay'),{isCount:true,reverse:true}),k('k-budget','Total budget',total(ctx.projects),total(prev.projects),ctx.projects,projectCols(),'coins','#8960d8',series('budget')),k('k-cost','Actual cost',total(ctx.projects,'actual'),total(prev.projects,'actual'),ctx.projects,projectCols(),'wallet','#02ab9d',series('actual'),{amountKey:'actual',totalLabel:'Actual cost'})];
 }
 if(type==='cash'){
  let rr=forecast.flatMap(f=>f.rows),inr=rr.filter(r=>r.direction==='Inflow'),out=rr.filter(r=>r.direction==='Outflow'),high=rr.filter(r=>r.status==='High risk'),first=forecast[0];html=[cash,k('k-inflows','Total inflows',total(inr),0,inr,cashCols(),'trend','#0aa988',forecast.map(f=>f.inflow)),k('k-outflows','Total outflows',total(out),0,out,cashCols(),'wallet','#ed9c35',forecast.map(f=>f.outflow),{reverse:true}),k('k-risk','High-risk payments',high.length,0,high,cashCols(),'warn','#da5267',forecast.map(f=>f.rows.filter(r=>r.status==='High risk').length),{isCount:true,reverse:true})];
 }
 return '<div class="kpis '+(html.length===4?'module-kpis':'')+'">'+html.join('')+'</div>';
}
function inlineTable(key,title,rows,cols,icon='report'){
 define(key,title,rows,cols,{icon,sub:'Full detail register'});
 let body='<div class="full-list"><table class="wide-table"><thead><tr>'+cols.map(c=>'<th class="'+(isNumber(c)?'right':'')+'">'+esc(c.label)+'</th>').join('')+'</tr></thead><tbody>';
 rows.slice(0,9).forEach((r,i)=>{let k=key+'-item-'+i;define(k,title+' · '+r.id,[r],cols,{icon,sub:'Record details'});body+='<tr class="click-row" data-report="'+k+'" tabindex="0" role="button">'+cols.map(c=>'<td class="'+(isNumber(c)?'right':'')+'">'+renderValue(c,r)+'</td>').join('')+'</tr>';});
 if(!rows.length)body+='<tr><td colspan="'+cols.length+'" class="empty">No matching records</td></tr>';
 return panel(key,title,icon,body+'</tbody></table></div><div class="between" style="padding-top:8px"><span class="muted">Showing '+Math.min(9,rows.length)+' of '+rows.length+' records</span>'+reportButton(key,'View complete report '+ic('right',14),'class="btn"')+'</div>');
}
function stockAge(){
 let groups=AGE.map((name,i)=>({name,rr:ctx.stock.filter(r=>ageIndex(r.age)===i)})),amts=groups.map(g=>total(g.rr)),max=Math.max(1,...amts);
 define('stock-age','Stock ageing',ctx.stock,inventoryCols(),{icon:'clock',sub:'Stock age based on demo purchase / receipt date'});
 let body=groups.map((g,i)=>{let key='stock-age-'+i;define(key,'Stock ageing · '+g.name,g.rr,inventoryCols(),{icon:'clock'});return '<button class="rank-row" data-report="'+key+'"><span>'+g.name+'</span>'+bar(pct(amts[i],max),AGE_COLORS[i])+'<span class="amt">'+money(amts[i])+'</span></button>';}).join('');
 return panel('stock-age','Stock ageing by value','clock',body,{suffix:currency()});
}
function projectBudget(){
 let groups=groupBy(ctx.projects,'companyName'),rows=groups.map(g=>({id:g.name,companyName:g.name,amount:g.amount,currency:currency(),cost:total(g.rows,'actual'),children:g.rows})),cols=[col('Company','companyName'),col('Budget','amount','money'),col('Actual cost','cost','money'),col('Remaining',r=>r.amount-r.cost,'money'),col('Utilisation',r=>pct(r.cost,r.amount),'percent')];
 define('project-budget','Project budget vs actual',rows,cols,{icon:'coins',extra:{childrenCols:projectCols(),childrenTitle:'Project detail'}});
 const ks=rows.map((r,i)=>{let k='project-budget-'+i;define(k,r.companyName,r.children,projectCols(),{icon:'coins'});return k;});
 return panel('project-budget','Project budget vs actual','coins',legend(['Budget','Actual cost'],[COLORS[0],COLORS[1]])+chart({type:'bar',labels:rows.map(r=>r.companyName.replace('Thasaamah ','T. ')),series:[{name:'Budget',color:COLORS[0],values:rows.map(r=>r.amount)},{name:'Actual cost',color:COLORS[1],values:rows.map(r=>r.cost)}],reportKeys:ks,label:'Project budget vs actual'}),{suffix:currency()});
}
function companyPerformance(){
 let rows=scopeCompanies().map(c=>{let a=ctx.sale.filter(r=>r.company===c.id),ar=ctx.ar.filter(r=>r.company===c.id),ap=ctx.ap.filter(r=>r.company===c.id),op=ctx.expenses.filter(r=>r.company===c.id);return{id:c.id,companyName:c.name,amount:total(a),currency:currency(),gp:total(a,'gp'),net:total(a,'gp')-total(op),ar:total(ar),ap:total(ap),children:a};});
 let cols=[col('Company','companyName'),col('Revenue','amount','money'),col('Gross profit','gp','money'),col('Net profit','net','money'),col('GP %',r=>pct(r.gp,r.amount),'percent'),col('Receivables','ar','money'),col('Payables','ap','money')];
 define('company-performance','Company performance',rows,cols,{icon:'company',extra:{childrenCols:transactionCols(true),childrenTitle:'Company invoiced sales'}});
 return panel('company-performance','Company performance','company','<div class="full-list"><table class="wide-table"><thead><tr>'+cols.map(c=>'<th class="'+(isNumber(c)?'right':'')+'">'+esc(c.label)+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>'<tr class="click-row" tabindex="0" role="button" data-report-child="company-performance" data-index="'+i+'">'+cols.map(c=>'<td class="'+(isNumber(c)?'right':'')+'">'+renderValue(c,r)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>',{suffix:currency()});
}
function renderNavigation(){ renderEnterpriseNav(); }
function daterangeLabel(){return state.start.slice(0,7)===state.end.slice(0,7)?String(D(state.start).getUTCDate()).padStart(2,'0')+'–'+String(D(state.end).getUTCDate()).padStart(2,'0')+' '+monthNames[D(state.end).getUTCMonth()]+' '+D(state.end).getUTCFullYear():dlabel(state.start)+' – '+dlabel(state.end);}
function renderScope(){
 const companies=COMPANIES.filter(c=>state.country==='ALL'||c.country===state.country);
 const branches=scopeCompanies().flatMap(c=>c.branches.map(b=>[c.id+'|'+b,(scopeCompanies().length>1?c.name+' · ':'')+b]));
 let title=PAGE.kind==='dashboard'?(state.module==='overview'?'Global management dashboard':MODULES.find(m=>m[0]===state.module)[1]+' dashboard'):PAGE.title;if(state.module==='reports'&&PAGE.kind==='dashboard')title='Report centre';
 let currencies=[['QAR','QAR'],['AED','AED'],['INR','INR']];if(new Set(scopeCompanies().map(c=>c.currency)).size===1)currencies.push(['LOCAL','Local ('+scopeCompanies()[0].currency+')']);
 el('topbar').innerHTML='<div class="top"><div class="title"><button class="iconbtn mobile-toggle" data-action="toggle-menu" aria-label="Toggle navigation">'+ic('menu')+'</button>'+ic('logo',24)+'<h1>'+esc(title)+'</h1></div><div class="filters">'+
 select('countryFilter','globe',[['ALL','All countries'],...COUNTRIES.map(c=>[c.id,c.name])],state.country,'Country')+
 select('companyFilter','company',[['ALL','All companies ('+companies.length+')'],...companies.map(c=>[c.id,c.name])],state.company,'Company')+
 select('branchFilter','branch',[['ALL','All branches'],...branches],state.branch,'Branch')+
 '<button class="dateBtn" data-action="dates" aria-label="Select date range">'+ic('calendar')+' '+esc(daterangeLabel())+' '+ic('chev',13)+'</button>'+
 select('currencyFilter','exchange',currencies.map(([v,t])=>[v,'Reporting currency: '+t]),state.currency,'Reporting currency')+
 '</div></div>';
 el('scope').innerHTML='<div class="country-grid">'+COUNTRIES.map(c=>{let cs=COMPANIES.filter(x=>x.country===c.id);return '<button class="country '+(state.country===c.id?'active':'')+'" data-country="'+c.id+'" aria-pressed="'+(state.country===c.id)+'"><span class="flag '+c.flag+'">'+(c.id==='IN'?'✺':'')+'</span><div class="grow"><b>'+c.name+' · '+c.currency+' · '+cs.length+' '+(cs.length===1?'company':'companies')+'</b><p>'+esc(cs.map(x=>x.name).join(', '))+'</p></div><span class="radio">'+(state.country===c.id?ic('check',12):'')+'</span></button>';}).join('')+'<button class="country '+(state.country==='ALL'?'active':'')+'" data-country="ALL" aria-pressed="'+(state.country==='ALL')+'"><span class="flag con">'+ic('layers',31)+'</span><div class="grow"><b>Consolidated · '+currency()+'</b><p>Converted to reporting currency</p></div><span class="radio">'+(state.country==='ALL'?ic('check',12):'')+'</span></button></div>'+
 '<div class="companybar"><span class="bar-label">Companies ('+companies.length+')</span>'+companies.map(c=>'<button class="chip '+(state.company===c.id?'active':'')+'" data-company="'+c.id+'" title="'+esc(c.name+' · '+c.currency)+'"><span class="mono" style="--mon:'+c.color+'">'+c.id+'</span>'+esc(c.name)+'</button>').join('')+
 (['overview','sales','finance'].includes(state.module)?'<span class="salesfilter">'+ic('user',16)+' Salesperson '+select('salesFilter','filter',[['ALL','All salespeople'],...SALESMEN.map(x=>[x,x])],state.sales,'Salesperson')+'</span>':'')+'</div>'+
 (state.module==='overview'?'':'<div class="view-caption"><span><b>'+esc(state.module==='overview'?'Group overview':MODULES.find(m=>m[0]===state.module)[1])+'</b> · '+scopeCompanies().length+' '+(scopeCompanies().length===1?'company':'companies')+' · Demo data · '+currency()+'</span><span><button data-action="rates">FX rates</button> · <button data-action="reset">Reset filters</button></span></div>');
}
function allReportPanels(){
 // Every region is registered once and is also available via the Report centre.
 let o=summary('orders','Sales order summary',ctx.orders,ORDER_STAGES),i=summary('invoices','Sales invoice summary',ctx.invoices,INVOICE_STAGES),day=daily('daily','Daily sales & purchases',ctx.sale,ctx.pi),ar=agePanel('ar','Customer ageing',ctx.ar,true),ap=agePanel('ap','Supplier ageing',ctx.ap,false),
 tc=rank('customers','Top 15 customers',ctx.sale,'party','user',transactionCols(true)),tcat=rank('categories','Top 15 categories',ctx.sale,'category','tag',transactionCols(true)),t=targetPanel(),st=statusPanel('inventory-status','Inventory status',ctx.stock,['Low','Normal','High'],['#f4a426','#10b68c','#1881f5'],inventoryCols(),'SKUs'),pl=profitPanel(),cf=cashPanel();
 return {o,i,day,ar,ap,tc,tcat,t,st,pl,cf};
}
function renderDashboard(){
 reportStore={};chartStore={};chartId=0;ctx=context();forecast=getForecast();renderNavigation();renderScope();
 let p=allReportPanels(),html='',mod=state.module,tx=transactionCols(true),pcols=transactionCols(false);
 if(mod==='overview'){
  html=kpiGroup('overview')+layout('g2',p.o,p.i)+layout('g3',p.day,p.ar,p.ap)+layout('g4',p.tc,p.tcat,p.t,p.st)+layout('gfoot',p.pl,p.cf,calendarPanel('all'));
 }else if(mod==='finance'){
  html=kpiGroup('finance')+layout('g2',p.ar,p.ap)+layout('g2',p.pl,p.cf)+layout('g2',companyPerformance(),calendarPanel('cash'))+
   inlineTable('finance-register','Income statement transactions',[...ctx.sale.map(r=>({...r,stage:'Sales revenue'})),...ctx.expenses],tx,'coins');
 }else if(mod==='sales'){
  html=kpiGroup('sales')+layout('g2',p.o,p.i)+layout('g2',daily('daily-sales','Daily sales',ctx.sale,null),p.t)+layout('g2',p.tc,p.tcat)+layout('g2',p.ar,calendarPanel('sales'))+inlineTable('sales-invoice-register','Sales invoice register',ctx.sale,tx,'invoice');
 }else if(mod==='purchase'){
  html=kpiGroup('purchase')+layout('g2',summary('purchase-summary','Purchase order summary',ctx.purchases,PURCHASE_STAGES,false),daily('daily-purchase','Daily purchases',null,ctx.pi))+layout('g2',p.ap,rank('suppliers','Top 15 suppliers',ctx.pi,'party','truck',pcols))+layout('g2',rank('purchase-categories','Top purchase categories',ctx.pi,'category','tag',pcols),inlineTable('pending-orders','Pending delivery register',ctx.purchases.filter(r=>r.stage==='Pending delivery'),pcols,'truck'))+inlineTable('purchase-register','Purchase invoice register',ctx.pi,pcols,'invoice');
 }else if(mod==='inventory'){
  html=kpiGroup('inventory')+layout('g2',p.st,stockAge())+layout('g2',rank('stock-categories','Stock value by category',ctx.stock,'category','tag',inventoryCols()),rank('stock-company','Stock value by company',ctx.stock,'companyName','company',inventoryCols(),6))+inlineTable('stock-register','Stock valuation & item register',ctx.stock,inventoryCols(),'box');
 }else if(mod==='projects'){
  html=kpiGroup('projects')+layout('g2',statusPanel('project-status','Project status',ctx.projects,['On track','At risk','Delayed','Completed'],['#0fbba4','#e9a826','#ec6576','#3985f0'],projectCols(),'projects'),projectBudget())+layout('g2',calendarPanel('projects'),rank('project-customers','Projects by customer',ctx.projects,'party','user',projectCols()))+inlineTable('project-register','Project portfolio',ctx.projects,projectCols(),'layers');
 }else if(mod==='cash'){
  html=kpiGroup('cash')+p.cf+'<div style="height:10px"></div>'+layout('g2',p.ar,p.ap)+inlineTable('cash-register','Cash flow line items',forecast.flatMap(x=>x.rows),cashCols(),'wallet')+layout('g2',calendarPanel('cash'),rank('cash-suppliers','Top forecast payment parties',forecast.flatMap(f=>f.outRows),'party','wallet',cashCols()));
 }else if(mod==='calendar'){
  let events=calendarEvents('all');calendarPanel('all');html='<div class="panel"><div class="ph"><span class="heading">'+ic('calendar')+' Forecast calendar</span><button class="expand" data-report="calendar" title="Expand calendar">'+ic('expand',15)+'</button></div><div class="panel-body calendar-body">'+calendarGrid(events,state.calendarMonth,'page')+'</div></div><div style="height:10px"></div>'+inlineTable('calendar-agenda','Scheduled events',events,eventCols(),'calendar');
 }else if(mod==='reports'){
  // register module-only reports so the centre is a complete catalogue
  summary('purchase-summary','Purchase order summary',ctx.purchases,PURCHASE_STAGES,false);daily('daily-sales','Daily sales',ctx.sale,null);daily('daily-purchase','Daily purchases',null,ctx.pi);
  rank('suppliers','Top 15 suppliers',ctx.pi,'party','truck',pcols);rank('purchase-categories','Top purchase categories',ctx.pi,'category','tag',pcols);
  stockAge();rank('stock-categories','Stock value by category',ctx.stock,'category','tag',inventoryCols());statusPanel('project-status','Project status',ctx.projects,['On track','At risk','Delayed','Completed'],['#0fbba4','#e9a826','#ec6576','#3985f0'],projectCols());
  projectBudget();companyPerformance();calendarPanel('all');define('stock-register','Stock valuation & item register',ctx.stock,inventoryCols(),{icon:'box'});define('project-register','Project portfolio',ctx.projects,projectCols(),{icon:'layers'});
  define('cash-register','Cash flow line items',forecast.flatMap(f=>f.rows),cashCols(),{icon:'wallet'});
  const groups=[['Sales',['orders','invoices','daily-sales','customers','categories','target']],['Finance',['profit','ar','ap','company-performance']],['Purchase',['purchase-summary','daily-purchase','suppliers','purchase-categories']],['Inventory',['inventory-status','stock-age','stock-categories','stock-register']],['Projects',['project-status','project-budget','project-register']],['Management',['cash','collections','high-risk','cash-register','calendar']]];
  html=groups.map(([title,keys])=>'<h2 class="section-heading">'+esc(title)+'</h2><div class="reportlist">'+keys.map(k=>{let r=reportStore[k];return '<button class="reporttile" data-report="'+k+'"><span class="icon">'+ic(r.icon,21)+'</span><div class="grow"><b>'+esc(r.title)+'</b><p>'+fmt(r.rows.length)+' records · Expanded detail</p></div>'+ic('right',16)+'</button>';}).join('')+'</div>').join('');
 }
 el('content').className=mod==='overview'?'overview':'module';el('content').innerHTML=html;requestAnimationFrame(drawAll);
}
/* ---------------------- DETAILED REPORTS, CALENDAR AND CONTROLS ---------------------- */
const isNumber=c=>['money','local','count','percent'].includes(c.kind);
function rawValue(c,r){return c.get(r);}
function renderValue(c,r){
 let v=rawValue(c,r);if(v==null||v==='')return '<span class="muted">–</span>';
 if(c.kind==='money'||c.kind==='local')return esc(dec(v));
 if(c.kind==='count')return esc(fmt(v));
 if(c.kind==='percent')return esc(Number(v||0).toFixed(1)+'%');
 if(c.kind==='date')return esc(dlabel(v));
 if(c.kind==='status'){let val=String(v),red=/overdue|delayed|high risk/i.test(val),amber=/low|pending|watch|awaiting|at risk|non-executed/i.test(val),green=/normal|completed|invoiced|received|on track|open/i.test(val);return '<span class="badge" style="--bb:'+(red?'#ffe4e8':amber?'#fff1d5':green?'#def6e9':'#e2efff')+';--bc:'+(red?'#bd344e':amber?'#ad6209':green?'#158657':'#155fc2')+'">'+esc(val)+'</span>';}
 return esc(v);
}
function rowSearch(r,cols){return cols.map(c=>String(rawValue(c,r)??'')).join(' ').toLowerCase();}
function makeReportState(key){return {key,query:'',status:'ALL',direction:'ALL',bucket:'ALL',company:'ALL',sort:-1,asc:true,page:1,pageSize:25,big:true,calendarMonth:state.calendarMonth};}
function scopeLabel(){let scope=scopeCompanies().map(c=>c.name).join(', '),branch=state.branch==='ALL'?'All branches':state.branch.split('|')[1];return scope+' · '+branch+' · '+daterangeLabel()+' · '+currency()+' · Demo data';}
function openModal(content,options={}){
 const ov=el('overlay'),d=el('dialog');if(ov.classList.contains('hide'))modalOpener=document.activeElement;
 ov.classList.remove('hide');document.body.style.overflow='hidden';d.className='dialog'+(options.big?' big':'')+(options.small?' small':'');d.innerHTML=content;el('dialog').focus({preventScroll:true});requestAnimationFrame(drawAll);
}
function modalHeader(title,sub='',opts={}){return '<div class="dialog-head"><span class="icon" style="width:34px;height:34px">'+ic(opts.icon||'report',22)+'</span><div class="grow"><h2 id="dialogTitle">'+esc(title)+'</h2>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>'+(opts.back?'<button class="btn" data-action="back-report">'+ic('left',15)+' Back</button>':'')+(opts.resize?'<button class="iconbtn" data-action="resize-modal" title="Toggle full screen" aria-label="Toggle full screen">'+ic('expand',18)+'</button>':'')+'<button class="iconbtn" data-action="close-modal" title="Close" aria-label="Close report">'+ic('close',18)+'</button></div>'}
function closeModal(){el('overlay').classList.add('hide');document.body.style.overflow='';reportState=null;modalStack=[];if(modalOpener?.isConnected)modalOpener.focus({preventScroll:true});}
function openReport(key,push=false){
 if(!reportStore[key])return toast('Report unavailable for selected filters');
 if(push&&reportState)modalStack.push({...reportState});
 else if(!push)modalStack=[];
 reportState=makeReportState(key);renderReport();
}
function reportRows(){
 let def=reportStore[reportState.key],s=reportState,rows=def.rows.filter(r=>(s.status==='ALL'||r.status===s.status)&&(s.direction==='ALL'||r.direction===s.direction)&&(s.bucket==='ALL'||r.date?.startsWith(s.bucket))&&(s.company==='ALL'||r.company===s.company)&&(!s.query||rowSearch(r,def.cols).includes(s.query.toLowerCase())));
 if(s.sort>=0){let c=def.cols[s.sort];rows=[...rows].sort((a,b)=>{let x=rawValue(c,a),y=rawValue(c,b);return (typeof x==='number'&&typeof y==='number'?x-y:String(x??'').localeCompare(String(y??''),undefined,{numeric:true}))*(s.asc?1:-1);});}
 return rows;
}
function reportKpis(def,rr){
 let out=[['Records',fmt(rr.length)]],extra=def.extra;
 if(def.amountKey!==null&&rr.some(r=>r.amount!=null))out.push([def.totalLabel,money(total(rr,def.amountKey))]);
 if(extra?.forecast)out.push(['Opening cash',money(extra.forecast[0].opening)],['Inflow',money(total(rr.filter(r=>r.direction==='Inflow')))],['Outflow',money(total(rr.filter(r=>r.direction==='Outflow')))],['Forecast closing cash (full scope)',money(extra.forecast.at(-1).closing)]);
 if(extra?.net!=null)out.push(['Net profit',money(extra.net)]);
 return '<div class="report-top">'+out.map(([l,v])=>'<div class="report-kpi"><p>'+esc(l)+'</p><b>'+esc(v)+'</b></div>').join('')+'</div>';
}
function forecastDetail(def){if(!def.extra?.forecast)return '';let cols=def.extra.forecast;return '<div style="overflow:auto;margin-bottom:15px"><table class="wide-table"><thead><tr><th>Cash movement</th>'+cols.map(f=>'<th class="right">'+mlabel(f.month)+'</th>').join('')+'</tr></thead><tbody>'+[['Opening cash','opening'],['Expected payments','exp'],['PDC received','pdcin'],['Total inflow','inflow'],['PDC issued','pdcout'],['Operating expense','opex'],['Supplier payment','sup'],['Total outflow','outflow'],['Net movement','net'],['Closing cash','closing']].map(([l,k])=>'<tr class="'+(k==='closing'?'total':'')+'"><td>'+l+'</td>'+cols.map(f=>{let v=({exp:()=>total(f.inRows.filter(r=>r.stage==='Expected payment')),pdcin:()=>total(f.inRows.filter(r=>r.stage==='PDC received')),pdcout:()=>total(f.outRows.filter(r=>r.stage==='PDC issued')),opex:()=>total(f.outRows.filter(r=>r.stage==='Operating expense')),sup:()=>total(f.outRows.filter(r=>r.stage==='Supplier payment'))}[k]||(()=>f[k]))();return '<td class="right">'+money(v,false)+'</td>';}).join('')+'</tr>').join('')+'</tbody></table></div>';}
function statusOptions(rows,field){return [...new Set(rows.map(r=>r[field]).filter(x=>x!=null&&x!==''))].sort();}
function renderReport(){
 let def=reportStore[reportState.key],s=reportState,rr=reportRows();
 let status=statusOptions(def.rows,'status'),companies=statusOptions(def.rows,'company'),direction=statusOptions(def.rows,'direction'),buckets=[...new Set(def.rows.map(r=>r.date?.slice(0,7)).filter(Boolean))].sort();
 let tools='<div class="report-toolbar"><div class="flex">'+ic('search',17)+'<input class="search" id="reportSearch" placeholder="Search report records…" aria-label="Search report" value="'+esc(s.query)+'"></div>'+
  (status.length>1?select('detailStatus','filter',[['ALL','All statuses'],...status.map(x=>[x,x])],s.status,'Status'):'')+
  (direction.length>1?select('detailDirection','exchange',[['ALL','All types'],...direction.map(x=>[x,x])],s.direction,'Cash type'):'')+
  (def.extra?.forecast&&buckets.length>1?select('detailBucket','calendar',[['ALL','All buckets'],...buckets.map(x=>[x,mlabel(x+'-01')])],s.bucket,'Forecast month'):'')+
  (companies.length>1?select('detailCompany','company',[['ALL','All companies'],...companies.map(x=>[x,companyBy(x).name])],s.company,'Report company'):'')+
  '<div class="push flex"><button class="btn" data-action="clear-report">'+ic('filter',15)+' Clear</button><button class="btn primary" data-action="export-report">'+ic('download',17)+' Export CSV</button></div></div>';
 const region=el('region-'+def.key),previewBody=region?.querySelector('.panel-body'),preview=previewBody&&!previewBody.querySelector('.full-list')&&!def.extra?.forecast&&!def.extra?.calendar?'<div class="region-preview"><h3>Region overview</h3><div class="panel-body">'+previewBody.innerHTML+'</div></div>':'';
 const cal=def.extra?.calendar?'<div style="margin-bottom:15px">'+calendarGrid(def.rows,s.calendarMonth,'modal')+'</div>':'';
 openModal(modalHeader(def.title,scopeLabel()+' · '+def.sub,{icon:def.icon,back:modalStack.length>0,resize:true})+'<div class="dialog-main">'+(def.extra?.forecast?forecastDetail(def):'')+cal+'<div class="'+(preview?'region-overview':'')+'"><div id="reportMetrics">'+reportKpis(def,rr)+'</div>'+preview+'</div>'+tools+'<div id="reportResults"></div><p class="footer-note">Demo dataset · Click a row to drill into its details. Currency conversion uses the illustrative FX table.</p></div>',{big:s.big});
 renderReportResults();
}
function renderReportResults(){
 if(!reportState||!el('reportResults'))return;
 let def=reportStore[reportState.key],s=reportState,rr=reportRows(),pages=Math.max(1,Math.ceil(rr.length/s.pageSize));s.page=Math.min(pages,Math.max(1,s.page));
 let start=(s.page-1)*s.pageSize,paged=rr.slice(start,start+s.pageSize);
 el('reportMetrics').innerHTML=reportKpis(def,rr);
 let html='<div class="report-scroll"><table class="wide-table"><thead><tr>'+def.cols.map((c,i)=>'<th class="'+(isNumber(c)?'right':'')+'"><button data-sort="'+i+'" title="Sort '+esc(c.label)+'">'+esc(c.label)+(s.sort===i?(s.asc?' ▲':' ▼'):'')+'</button></th>').join('')+'</tr></thead><tbody>';
 html+=paged.map((r,i)=>'<tr class="click-row" data-detail-index="'+(start+i)+'" role="button" tabindex="0">'+def.cols.map(c=>'<td class="'+(isNumber(c)?'right':'')+'">'+renderValue(c,r)+'</td>').join('')+'</tr>').join('');
 if(!paged.length)html+='<tr><td class="empty" colspan="'+def.cols.length+'">No records match your filters.</td></tr>';
 html+='</tbody></table></div><div class="pager"><span class="muted">'+(rr.length?'Showing '+(start+1)+'–'+(start+paged.length)+' of '+fmt(rr.length):'No records')+'</span><div class="flex">'+select('detailSize','report',[[25,'25 rows'],[50,'50 rows'],[100,'100 rows']],String(s.pageSize),'Page size')+'<button class="iconbtn" data-page="'+(s.page-1)+'" aria-label="Previous page" '+(s.page<=1?'disabled':'')+'>'+ic('left',16)+'</button><b>'+s.page+' / '+pages+'</b><button class="iconbtn" data-page="'+(s.page+1)+'" aria-label="Next page" '+(s.page>=pages?'disabled':'')+'>'+ic('right',16)+'</button></div></div>';
 el('reportResults').innerHTML=html;
}
function drill(r,def){
 if(r.children){
  let key='drill-'+Date.now(),cols=def.extra?.childrenCols||transactionCols(true);define(key,def.title+' · '+(r.name||r.companyName||r.person||r.month),r.children,cols,{icon:def.icon,sub:'Underlying transaction detail'});openReport(key,true);return;
 }
 modalStack.push({...reportState});let body='<div class="field-grid">'+def.cols.map(c=>'<div class="field"><label>'+esc(c.label)+'</label><strong>'+renderValue(c,r)+'</strong></div>').join('')+'</div>';
 openModal(modalHeader(r.id||'Record detail',def.title+' · '+scopeLabel(),{icon:def.icon,back:true})+'<div class="dialog-main">'+body+'<p class="footer-note">Read-only demo record. No live ERP transaction is posted or changed.</p></div>',{big:false});
}
function backReport(){if(modalStack.length){reportState=modalStack.pop();renderReport();}else closeModal();}
function csvText(def,rows){const cells=v=>'"'+String(v??'').replaceAll('"','""')+'"';return '\ufeff'+[def.cols.map(c=>cells(c.label)),...rows.map(r=>def.cols.map(c=>{let v=rawValue(c,r);return cells(typeof v==='number'?Number(v.toFixed(2)):v);}))].map(a=>a.join(',')).join('\r\n');}
function downloadCSV(){if(!reportState)return;let def=reportStore[reportState.key],blob=new Blob([csvText(def,reportRows())],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Nexilo_'+def.title.replace(/[^a-zA-Z0-9]+/g,'_')+'_'+state.end+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Report exported to CSV');}
function calendarGrid(events,month,source){
 let m=monthStart(month),end=monthEnd(m),offset=(D(m).getUTCDay()+6)%7,period=days(m,end)+1,cols=eventCols(),id=source==='modal'?'mc':'pc';
 let cells=Array.from({length:Math.ceil((offset+period)/7)*7},(_,i)=>{let n=i-offset+1;if(n<1||n>period)return '<div class="cell emptyday"></div>';let d=add(m,n-1),rr=events.filter(r=>r.date===d),k=id+'-day-'+d;define(k,dlabel(d),rr,cols,{icon:'calendar',sub:'Scheduled events'});return '<div class="cell"><button class="date-head" data-calendar-report="'+k+'">'+n+' '+(rr.length?badge(rr.length,1):'')+'</button>'+rr.slice(0,3).map((r,j)=>{let k2=k+'-entry-'+j;define(k2,r.event,[r],cols,{icon:'calendar',sub:'Event details'});return '<button class="calEvent '+r.eventColor+'" data-calendar-report="'+k2+'" title="'+esc(r.event)+'">'+esc(r.event)+'</button>';}).join('')+(rr.length>3?'<button class="btn" style="font-size:.78rem;padding:2px 5px" data-calendar-report="'+k+'">+'+(rr.length-3)+' more</button>':'')+'</div>';}).join('');
 return '<div class="calnav"><button class="btn" data-cal-move="-1" data-cal-source="'+source+'">'+ic('left',16)+' Previous</button><h2>'+monthNames[D(m).getUTCMonth()]+' '+D(m).getUTCFullYear()+'</h2><button class="btn" data-cal-move="1" data-cal-source="'+source+'">Next '+ic('right',16)+'</button></div><div class="calendar-scroll"><div class="monthcal">'+['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(d=>'<div class="weekday">'+d+'</div>').join('')+cells+'</div></div>';
}
function toast(msg){let elmt=el('toast');elmt.textContent=msg;elmt.classList.remove('hide');clearTimeout(toast.timer);toast.timer=setTimeout(()=>elmt.classList.add('hide'),2400);}
function dateModal(){
 const max='2026-12-31',min='2026-01-01';
 openModal(modalHeader('Select reporting period','Demo transaction data covers January–December 2026.',{icon:'calendar'})+'<div class="dialog-main"><div class="presets">'+[['dec','December 2026'],['nov','November 2026'],['q4','Q4 2026'],['year','Full year 2026']].map(([id,l])=>'<button class="btn" data-preset="'+id+'">'+l+'</button>').join('')+'</div><div class="dateform"><label>From date<input id="dateStart" type="date" min="'+min+'" max="'+max+'" value="'+state.start+'"></label><label>To date<input id="dateEnd" type="date" min="'+min+'" max="'+max+'" value="'+state.end+'"></label></div><div class="between"><span id="dateWarning" class="down" role="alert"></span><button class="btn primary" data-action="apply-dates">Apply filters</button></div></div>',{small:true});
}
function ratesModal(){
 openModal(modalHeader('Reporting currency & FX rates','Fixed demo exchange rates for illustrating consolidation.',{icon:'exchange'})+'<div class="dialog-main"><table class="wide-table"><thead><tr><th>Base currency</th><th class="right">QAR per unit</th><th class="right">'+currency()+' per unit</th></tr></thead><tbody>'+Object.entries(CURRENCY).map(([k,v])=>'<tr><td>'+k+'</td><td class="right">'+v.toFixed(4)+'</td><td class="right">'+(v/CURRENCY[currency()]).toFixed(4)+'</td></tr>').join('')+'</tbody></table><p class="footer-note">Translation formula: local amount × QAR per local unit ÷ QAR per reporting unit. The consolidated view always translates values before summation. These are sample management-reporting values; production integration requires the ERP exchange-rate table and approved intercompany elimination rules.</p></div>',{small:true});
}
function aboutModal(){
 openModal(modalHeader('Nexilo ERP dashboard','Interactive prototype · synthetic data',{icon:'info'})+'<div class="dialog-main"><p style="line-height:1.65">The Nexilo ERP Enterprise workspace includes separate HTML module and transaction pages, complete menu hierarchy, profile settings, light themes, and the approved dashboard. Company and branch filters, reporting dates, local currency translation, salesperson filtering, dedicated module views, expandable reports and CSV exports work against a deterministic demo dataset. No Oracle APEX database connection, roles, permissions or live transaction processing are configured.</p></div>',{small:true});
}
/* ----------------------- CANVAS CHARTS ----------------------- */
function niceCeil(n){if(n<=0)return 1;let pow=10**Math.floor(Math.log10(n)),v=n/pow;return ([1,1.25,1.5,2,2.5,3,4,5,6,8,10].find(x=>x>=v)||10)*pow;}
function drawAll(){document.querySelectorAll('canvas[data-chart]').forEach(drawChart);}
function drawChart(canvas){
 const cfg=chartStore[canvas.dataset.chart];if(!cfg)return;
 let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 let dpr=Math.max(1,window.devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 const c=canvas.getContext('2d');c.scale(dpr,dpr);c.clearRect(0,0,w,h);
 if(cfg.type==='spark'){
  let a=cfg.values||[],lo=Math.min(...a),hi=Math.max(...a),span=hi-lo||1;
  const pts=a.map((v,i)=>[2+i*(w-4)/Math.max(1,a.length-1),h-3-(v-lo)*(h-9)/span]);if(!pts.length)return;
  const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,cfg.color+'55');gr.addColorStop(1,cfg.color+'08');c.fillStyle=gr;c.beginPath();c.moveTo(pts[0][0],h);pts.forEach(p=>c.lineTo(...p));c.lineTo(pts.at(-1)[0],h);c.closePath();c.fill();c.strokeStyle=cfg.color;c.lineWidth=1.7;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();return;
 }
 let a=cfg.series.flatMap(s=>s.values),top=niceCeil(Math.max(0,...a)*1.06),bottom=Math.min(0,...a);if(bottom<0)bottom=-niceCeil(-bottom);
 let pad={left:w<330?36:44,right:9,top:11,bottom:21},cw=Math.max(1,w-pad.left-pad.right),ch=Math.max(1,h-pad.top-pad.bottom),n=cfg.labels.length,step=cw/Math.max(n,1),ticks=4,yy=v=>pad.top+ch*(top-v)/(top-bottom||1);
 c.font=Math.round(w<340?9:10)+'px '+(typeof prefs!=='undefined'&&prefs.font==='inter'?'Inter':'Poppins')+', Arial';c.fillStyle='#617084';c.textAlign='right';c.textBaseline='middle';c.lineWidth=1;
 for(let i=0;i<=ticks;i++){let v=top-(top-bottom)*i/ticks,y=yy(v);c.strokeStyle='#e0e7ef';c.beginPath();c.moveTo(pad.left,y);c.lineTo(w-pad.right,y);c.stroke();c.fillText(short(v),pad.left-5,y);}
 c.strokeStyle='#b6c3d3';c.beginPath();c.moveTo(pad.left,pad.top);c.lineTo(pad.left,yy(0));c.lineTo(w-pad.right,yy(0));c.stroke();
 let bars=cfg.series.filter(s=>!s.line),bw=Math.min(31,step*.78/Math.max(1,bars.length)),hits=[];
 bars.forEach((s,si)=>{s.values.forEach((v,i)=>{let x=pad.left+(i+.5)*step+(si-bars.length/2)*bw+1,y=yy(v),y0=yy(0);
  let height=Math.abs(y0-y),pos=Math.min(y,y0);c.fillStyle=s.color;
  let gr=c.createLinearGradient(0,pos,0,pos+Math.max(1,height));gr.addColorStop(0,s.color);gr.addColorStop(1,s.color+'bb');c.fillStyle=gr;c.fillRect(x,pos,Math.max(1,bw-1.5),height);
 });});
 cfg.series.filter(s=>s.line).forEach(s=>{c.strokeStyle=s.color;c.lineWidth=2;c.beginPath();s.values.forEach((v,i)=>{let x=pad.left+(i+.5)*step,y=yy(v);i?c.lineTo(x,y):c.moveTo(x,y);});c.stroke();s.values.forEach((v,i)=>{let x=pad.left+(i+.5)*step,y=yy(v);c.beginPath();c.arc(x,y,3.4,0,Math.PI*2);c.fillStyle='white';c.fill();c.stroke();});});
 c.fillStyle='#44566b';c.textAlign='center';c.textBaseline='top';let interval=Math.max(cfg.xEvery||1,Math.ceil(n*(n>12?40:36)/cw));
 cfg.labels.forEach((l,i)=>{if(i%interval===0||i===n-1){if(i===n-1&&i%interval!==0&&i%interval<interval*.8)return;c.fillText(l,pad.left+(i+.5)*step,h-pad.bottom+6);}});
 canvas.style.cursor=cfg.reportKeys?'pointer':'default';canvas._chartHit={pad,step,n,cfg};
}
function chartIndex(event,c){let h=c._chartHit;if(!h)return -1;let x=event.clientX-c.getBoundingClientRect().left,i=Math.floor((x-h.pad.left)/h.step);return i>=0&&i<h.n?i:-1;}
/* ----------------------- EVENT HANDLERS ----------------------- */
function updateScope(key,v){
 if(key==='country'){
  state.country=v;state.company='ALL';state.branch='ALL';state.currency=v==='ALL'?'QAR':COUNTRIES.find(c=>c.id===v).currency;
 }else if(key==='company'){
  state.company=v;state.branch='ALL';if(v!=='ALL'){state.country=companyBy(v).country;state.currency=companyBy(v).currency;}
 }else if(key==='branch'){
  state.branch=v;
 }else if(key==='currency'){state.currency=v;}
 else if(key==='sales'){state.sales=v;}
 if(state.currency==='LOCAL'&&new Set(scopeCompanies().map(c=>c.currency)).size!==1)state.currency='QAR';
 render();
}
function navigate(mod){
 if(PAGE){goPage(dashboardPage(mod));return;}
 if(!MODULES.some(m=>m[0]===mod))return;
 // Non-sales views ignore the salesperson filter and show their complete company scope.
 if(!['overview','sales','finance'].includes(mod))state.sales='ALL';
 state.module=mod;location.hash=mod;if(innerWidth<=950)document.body.classList.remove('collapsed');render();window.scrollTo(0,0);
}
function resetFilters(){Object.assign(state,{country:'ALL',company:'ALL',branch:'ALL',sales:'ALL',currency:'QAR',start:'2026-12-01',end:'2026-12-31',calendarDate:'2026-12-28',calendarMonth:'2026-12-01'});render();}
function handleClick(event){
 let trg=event.target.closest('button,[data-report],[data-detail-index],[data-report-child],canvas[data-chart]');
 if(!trg){if(event.target.id==='overlay')closeModal();return;}
 const ds=trg.dataset;
 if(ds.nav){navigate(ds.nav);return;}
 if(ds.country){updateScope('country',ds.country);return;}
 if(ds.company){updateScope('company',state.company===ds.company?'ALL':ds.company);return;}
 if(ds.report){if(reportState&&ds.report===reportState.key)return;openReport(ds.report,!!reportState&&!el('overlay').classList.contains('hide'));return;}
 if(ds.reportChild){openReport(ds.reportChild);const r=reportStore[ds.reportChild].rows[Number(ds.index)];drill(r,reportStore[ds.reportChild]);return;}
 if(ds.detailIndex!==undefined){let def=reportStore[reportState.key];drill(reportRows()[Number(ds.detailIndex)],def);return;}
 if(ds.calendarReport){openReport(ds.calendarReport,!!reportState&&!el('overlay').classList.contains('hide'));return;}
 if(ds.calMove){let n=Number(ds.calMove);if(ds.calSource==='modal'){reportState.calendarMonth=nextMonth(reportState.calendarMonth,n);renderReport();}else{state.calendarMonth=nextMonth(state.calendarMonth,n);render();}return;}
 if(ds.sort!==undefined){let n=Number(ds.sort);reportState.asc=reportState.sort===n?!reportState.asc:true;reportState.sort=n;reportState.page=1;renderReportResults();return;}
 if(ds.page!==undefined&&!trg.disabled){reportState.page=Number(ds.page);renderReportResults();return;}
 if(ds.chart){let i=chartIndex(event,trg),key=trg._chartHit?.cfg.reportKeys?.[i];if(key)openReport(key,!!reportState&&!el('overlay').classList.contains('hide'));return;}
 if(ds.preset){let dates={dec:['2026-12-01','2026-12-31'],nov:['2026-11-01','2026-11-30'],q4:['2026-10-01','2026-12-31'],year:['2026-01-01','2026-12-31']}[ds.preset];el('dateStart').value=dates[0];el('dateEnd').value=dates[1];return;}
 switch(ds.action){
 case 'toggle-menu':document.body.classList.toggle('collapsed');break;
 case 'dates':dateModal();break;
 case 'rates':ratesModal();break;
 case 'about':aboutModal();break;
 case 'reset':resetFilters();break;
 case 'close-modal':closeModal();break;
 case 'back-report':backReport();break;
 case 'resize-modal':reportState.big=!reportState.big;el('dialog').classList.toggle('big',reportState.big);requestAnimationFrame(drawAll);break;
 case 'clear-report':{Object.assign(reportState,{query:'',status:'ALL',direction:'ALL',bucket:'ALL',company:'ALL',page:1,sort:-1,asc:true});renderReport();break;}
 case 'export-report':downloadCSV();break;
 case 'apply-dates':{let a=el('dateStart').value,b=el('dateEnd').value;if(!a||!b||a>b||a<'2026-01-01'||b>'2026-12-31'){el('dateWarning').textContent='Select a valid date range in 2026.';return;}state.start=a;state.end=b;state.calendarDate=b;state.calendarMonth=monthStart(b);closeModal();render();break;}
 }
}
document.addEventListener('click',handleClick);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!el('overlay').classList.contains('hide')){closeModal();return;}
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('tr[data-report],tr[data-detail-index],tr[data-report-child]')){e.preventDefault();e.target.click();return;}
 if(e.key==='Tab'&&!el('overlay').classList.contains('hide')){let f=[...el('dialog').querySelectorAll('button:not(:disabled),input,select,[tabindex="0"]')].filter(x=>x.offsetParent!==null);if(!f.length)return;let first=f[0],last=f.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
});
document.addEventListener('change',e=>{
 let id=e.target.id,v=e.target.value,map={countryFilter:'country',companyFilter:'company',branchFilter:'branch',currencyFilter:'currency',salesFilter:'sales'};
 if(map[id])updateScope(map[id],v);
 let details={detailStatus:'status',detailDirection:'direction',detailBucket:'bucket',detailCompany:'company',detailSize:'pageSize'};
 if(details[id]&&reportState){reportState[details[id]]=id==='detailSize'?Number(v):v;reportState.page=1;renderReportResults();}
});
document.addEventListener('input',e=>{if(e.target.id==='reportSearch'&&reportState){reportState.query=e.target.value;reportState.page=1;renderReportResults();}});
document.addEventListener('mousemove',e=>{let c=e.target.closest('canvas[data-chart]');if(c&&c._chartHit){let i=chartIndex(e,c);if(i>=0){let cfg=c._chartHit.cfg;c.title=cfg.labels[i]+' · '+cfg.series.map(s=>s.name+' '+money(s.values[i])).join(' · ')+' · Click to open details';}else c.removeAttribute('title');}});
el('dialog').tabIndex=-1;
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(drawAll,100)});
// Enterprise bootstrap is in shell.js. Each HTML page has its own page descriptor.
