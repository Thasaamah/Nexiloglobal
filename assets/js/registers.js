/* Individual ERP page models. Existing dashboard data is reused when applicable.
   All record edits here are local demo state, never live accounting postings. */
const REG = {query:'',status:'ALL',page:1,size:25,sort:-1,asc:true};
let currentRegister=null;
const masterCol=(label,key,kind='text')=>col(label,key,kind);
function makeDemoCompanyRow(i,fields={}){
  const c=COMPANIES[i%COMPANIES.length];return {company:c.id,companyName:c.name,branch:c.branches[Math.floor(i/6)%2],currency:c.currency,status:'Active',...fields};
}
function withScope(rows){
  return rows.filter(r=>!r.company||inScope(r));
}
const MASTERS={
 'department':{prefix:'DEP',name:'Department',values:['Accounts & Finance','Sales','Purchase','Inventory','Projects','Administration','Operations','Technical Support'],fields:[['Department','name'],['Department Head','owner']]},
 'document-setup':{prefix:'DOC',name:'Document type',values:['Sales Enquiry','Quotation','Sales Order','Sales Invoice','Purchase Order','GRN','Purchase Invoice','Journal','Material Request'],fields:[['Document Type','name'],['Prefix','prefix'],['Next Number','number','count']]},
 'bank':{prefix:'BNK',name:'Bank',values:['Qatar National Bank','Commercial Bank','Doha Bank','Emirates NBD','Bank of Baroda','Federal Bank'],fields:[['Bank Name','name'],['SWIFT / BIC','swift']]},
 'bank-details':{prefix:'BA',name:'Account',values:['Operating Account','Collection Account','Payment Account','Petty Cash Account','Payroll Account','Project Account'],fields:[['Account Name','name'],['Bank','bank'],['Account Reference','reference']]},
 'quarter':{prefix:'QTR',name:'Quarter',values:['Q1 2026','Q2 2026','Q3 2026','Q4 2026'],fields:[['Quarter','name'],['From','start','date'],['To','end','date']]},
 'security-attachment':{prefix:'ATT',name:'Attachment type',values:['Commercial Registration','Tax Card','Purchase Approval','Delivery Note','Invoice Copy','Bank Confirmation'],fields:[['Attachment Type','name'],['Required','required']]},
 'approval-workflow':{prefix:'WF',name:'Workflow',values:['Sales quotation approval','Sales order approval','Purchase order approval','Payment approval','Inventory adjustment approval','Project budget approval'],fields:[['Workflow','name'],['Approver Role','role'],['Levels','number','count']]},
 'unit':{prefix:'UOM',name:'Unit',values:['Nos','Pieces','Meters','Square meters','Kilograms','Boxes','Rolls','Hours','Days'],fields:[['Unit','name'],['Symbol','symbol']]},
 'main-category':{prefix:'CAT',name:'Category',values:CATEGORIES,fields:[['Main Category','name'],['Description','description']]},
 'sub-category':{prefix:'SUB',name:'Subcategory',values:['Signage materials','Printing media','Cloud hosting','Network equipment','Software services','Office consumables','Installation','Maintenance'],fields:[['Sub Category','name'],['Main Category','category']]},
 'chart-of-accounts':{prefix:'GL',name:'Ledger',values:['Cash in Hand','Bank Accounts','Accounts Receivable','Inventory','Accounts Payable','Sales Revenue','Cost of Sales','Operating Expenses','Share Capital'],fields:[['Account Name','name'],['Account Group','group'],['Account Type','type']]},
 'ledger-config':{prefix:'LTC',name:'Transaction mapping',values:['Sales Invoice','Purchase Invoice','Cash Receipt','Cash Payment','Contra','Inventory Adjustment','Sales Return'],fields:[['Transaction','name'],['Debit Ledger','debitLedger'],['Credit Ledger','creditLedger']]},
 'account-control':{prefix:'AC',name:'Control account',values:['Accounts Receivable','Accounts Payable','Inventory Control','Sales Control','Purchase Control','Tax Control'],fields:[['Control Name','name'],['GL Account','ledger']]},
 'pay-mode':{prefix:'PAY',name:'Payment mode',values:['Bank Transfer','Cash','Cheque','Credit Card','PDC','Online Payment'],fields:[['Payment Mode','name'],['Description','description']]},
 'configuration':{prefix:'CFG',name:'Configuration option',values:['Multi-company reporting','Sales approval workflow','Inventory reorder alerts','Purchase approval','Audit trail','Project cost control','Currency translation','Calendar reminders'],fields:[['Configuration Option','name'],['Value','setting'],['Description','description']]},
 'users':{prefix:'USR',name:'User',values:['Irfan Ismail','Soorya','Shibu Ibrahim','Mahroof Ali','Aisha Rahman','Ahmed Saleh','Finance Controller','Warehouse Supervisor'],fields:[['User Name','name'],['Email','email'],['Role','role']]},
 'access-control':{prefix:'ACL',name:'Access profile',values:['Global Administrator','Finance Manager','Sales Manager','Purchase Manager','Inventory Supervisor','Project Manager','Viewer'],fields:[['Role','name'],['Access Scope','setting'],['Permission','role']]},
 'approval-settings':{prefix:'APR',name:'Approval rule',values:['Quotation','Sales Order','Purchase Order','Payment Voucher','Stock Adjustment','Project Budget'],fields:[['Transaction Type','name'],['Approver Role','role'],['Approval Levels','number','count']]},
 'quotation-templates':{prefix:'QTM',name:'Template',values:['Standard quotation','Service proposal','Annual maintenance','Project quotation'],fields:[['Template Name','name'],['Payment Terms','terms'],['Cover Letter','description']]},
 'project-config':{prefix:'PRC',name:'Project setting',values:['Project numbering','Milestone approval','Cost control','Task assignment','Project status'],fields:[['Setting','name'],['Value','setting'],['Description','description']]},
 'signature':{prefix:'SIG',name:'Signatory',values:['Managing Director','Finance Manager','Sales Manager','Project Manager'],fields:[['Signatory','name'],['Designation','role'],['Signature Reference','reference']]},
 'user-feedback':{prefix:'FB',name:'Feedback',values:['Dashboard export request','Inventory report improvement','Purchase filter suggestion','Navigation enhancement'],fields:[['Subject','name'],['Submitted By','owner'],['Feedback','description']]},
 'activity-dashboard':{prefix:'ACT',name:'Metric',values:['Page views','Active users','Successful sessions','Errors','Average response time'],fields:[['Metric','name'],['Value','number','count'],['Period','description']]},
 'top-users':{prefix:'USG',name:'User',values:['Irfan Ismail','Soorya','Shibu Ibrahim','Mahroof Ali','Aisha Rahman','Ahmed Saleh'],fields:[['User','name'],['Page Views','number','count'],['Last Access','date','date']]},
 'error-log':{prefix:'ERR',name:'Error',values:['Demo validation warning','Demo query timeout','Demo reference check'],fields:[['Message','name'],['Page','description'],['Logged At','date','date']]},
 'page-performance':{prefix:'PER',name:'Page',values:['Global Overview','Sales Invoice','Purchase Order','Stock Value Report','Project Dashboard'],fields:[['Page','name'],['Average milliseconds','number','count'],['Requests','requests','count']]},
 'page-views':{prefix:'VIE',name:'Page',values:['Global Overview','Finance Dashboard','Sales Dashboard','Purchase Order','Inventory Dashboard','Projects'],fields:[['Page','name'],['Views','number','count'],['Date','date','date']]}
};
function masterRegister(src){
 let rows=[],fields=[],desc='';
 if(src==='branch'){
   rows=COMPANIES.flatMap((c,i)=>c.branches.map((b,j)=>({id:c.id+'-BR'+(j+1),company:c.id,companyName:c.name,branch:b,currency:c.currency,name:b,country:COUNTRIES.find(x=>x.id===c.country).name,manager:['Operations Manager','Branch Manager'][j],status:'Active'})));
   fields=[['Branch Name','name'],['Country','country'],['Manager','manager']];
 } else if(src==='salesman'){
   rows=COMPANIES.flatMap(c=>SALESMEN.map((x,i)=>({id:c.id+'-S'+(i+1),company:c.id,companyName:c.name,branch:c.branches[i%2],currency:c.currency,name:x,email:x.toLowerCase().replaceAll(' ','.')+'@example.com',territory:COUNTRIES.find(y=>y.id===c.country).name,status:'Active'})));
   fields=[['Salesperson','name'],['Email','email'],['Territory','territory']];
 }else if(src==='customers'||src==='suppliers'){
   let names=src==='customers'?CUSTOMERS:SUPPLIERS;rows=names.map((name,i)=>makeDemoCompanyRow(i,{id:(src==='customers'?'CUS-':'SUP-')+String(i+1).padStart(4,'0'),name,contact:'Demo Contact '+(i+1),email:'office'+(i+1)+'@example.com',creditDays:[30,45,60][i%3],status:'Active'}));
   fields=[[src==='customers'?'Customer Name':'Supplier Name','name'],['Contact Person','contact'],['Email','email'],['Credit Days','creditDays','count']];
 }else if(src==='company-info'){
   rows=COMPANIES.map(c=>({id:c.id,company:c.id,companyName:c.name,name:c.name,branch:c.branches[0],country:COUNTRIES.find(x=>x.id===c.country).name,currency:c.currency,description:'Demo company profile',status:'Active'}));
   fields=[['Company Name','name'],['Country','country'],['Base Currency','currency'],['Address / details','description']];
 }else if(MASTERS[src]){
   let d=MASTERS[src];fields=d.fields;
   rows=d.values.map((name,i)=>makeDemoCompanyRow(i,{id:d.prefix+'-'+String(i+1).padStart(3,'0'),name,owner:'Manager '+(i+1),prefix:name.slice(0,3).toUpperCase(),number:src==='page-performance'?120+i*36:100+i*17,requests:105+i*12,swift:'DEMO'+(100+i),bank:['Qatar National Bank','Emirates NBD','Federal Bank'][i%3],reference:'DEMO-'+(10000+i),start:'2026-'+String((i%4)*3+1).padStart(2,'0')+'-01',end:monthEnd('2026-'+String((i%4)*3+3).padStart(2,'0')+'-01'),date:state.end,required:i%3?'Yes':'Optional',role:['Administrator','Manager','Approver','Reviewer'][i%4],symbol:name.slice(0,3).toUpperCase(),description:'Demo '+name,category:CATEGORIES[i%CATEGORIES.length],group:['Assets','Liabilities','Revenue','Expense','Equity'][i%5],type:i%2?'Credit':'Debit',debitLedger:'GL-001',creditLedger:'GL-006',ledger:'GL-00'+(i+1),setting:i%4===3?'Disabled':'Enabled',email:'user'+(i+1)+'@example.com',terms:'30 days from invoice',status:src==='user-feedback'?['Open','Acknowledged','Closed','No Action'][i%4]:i%8===7?'Inactive':'Active'}));
 }else return null;
 let cols=[col('Code','id'),...fields.map(([l,k,t])=>col(l,k,t||'text')),col('Company','companyName'),col('Branch','branch'),col('Status','status','status')];
 return {rows:withScope(rows),cols,amountKey:null,description:desc};
}
function copyRows(rows,stage,prefix,div=1,extra={}){
 return rows.map((r,i)=>({...r,id:prefix+'-'+r.id,stage,status:stage,amount:r.amount/div,gp:(r.gp||0)/div,...extra}));
}
function transactionRegister(src){
 let rows,cols,sales=PAGE.module==='sales'||PAGE.module==='finance';
 let st=src.split(':');if(['orders','invoices','purchase'].includes(st[0])){
  rows=dateRows(st[0],{sales:st[0]!=='purchase'&&['sales','finance'].includes(PAGE.module)}).filter(r=>!st[1]||r.stage===st[1]);cols=transactionCols(st[0]!=='purchase');
  return {rows,cols,amountKey:'amount'};
 }
 const getCash=()=>forecast.flatMap(f=>f.rows);
 const cash=getCash(),receipts=cash.filter(r=>r.direction==='Inflow'),payments=cash.filter(r=>r.direction==='Outflow');
 if(['receipt','payment','pdc-issued','pdc-received','petty-cash','contra','ipc','payable-voucher','receivable-voucher'].includes(src)){
  rows=src==='receipt'?receipts:src==='payment'?payments:src==='pdc-issued'?cash.filter(r=>r.stage==='PDC issued'):src==='pdc-received'?cash.filter(r=>r.stage==='PDC received'):src==='petty-cash'?copyRows(payments.filter(r=>r.stage==='Operating expense').slice(0,24),'Petty Cash','PC',20):src==='contra'?copyRows(payments.filter((r,i)=>i%15===0),'Contra transfer','CT'):src==='ipc'?copyRows(payments.filter(r=>r.stage==='Supplier payment'),'Payment certificate','IPC'):src==='payable-voucher'?copyRows(ctx.ap.filter((r,i)=>i%5===0),'Payable voucher','PV'):copyRows(ctx.ar.filter((r,i)=>i%5===0),'Receivable voucher','RV');
  return {rows,cols:[col('Reference','id'),col('Date','date','date'),col('Company','companyName'),col('Branch','branch'),col('Party','party'),col('Type','stage'),col('Currency','currency'),col('Local Amount','amount','local'),col('Value ('+currency()+')',r=>value(r),'money'),col('Status','status','status')],amountKey:'amount'};
 }
 if(['daybook','journal','statement','bank-reconciliation','opening-balance'].includes(src)){
  let rs=[...ctx.sale,...ctx.pi,...ctx.expenses,...receipts.filter(r=>r.date<=state.end),...payments.filter(r=>r.date<=state.end)];
  rows=src==='opening-balance'?DATA.opening.filter(r=>r.snapshot===monthStart(state.end)&&inScope(r)):src==='journal'?rs.filter((r,i)=>i%4===0):src==='bank-reconciliation'?cash.filter((r,i)=>i%4===0):rs;
  rows=rows.map((r,i)=>({...r,id:(src==='journal'?'JV-':'')+r.id,ledger:['Sales Revenue','Accounts Receivable','Cash / Bank','Accounts Payable','Operating Expenses'][i%5],debit:i%2?r.amount:0,credit:i%2?0:r.amount,status:src==='bank-reconciliation'?(i%3?'Matched':'Pending'):'Posted'}));
  return {rows,cols:[col('Reference','id'),col('Date','date','date'),col('Company','companyName'),col('Branch','branch'),col('Ledger','ledger'),col('Narration','stage'),col('Currency','currency'),col('Debit ('+currency()+')',r=>value(r,'debit'),'money'),col('Credit ('+currency()+')',r=>value(r,'credit'),'money'),col('Status','status','status')],amountKey:null};
 }
 if(src==='outstanding'||src==='ar'||src==='ap'){
  rows=src==='ar'?ctx.ar:src==='ap'?ctx.ap:[...ctx.ar,...ctx.ap];return {rows,cols:ageingCols(src!=='ap'),amountKey:'amount'};
 }
 if(src==='gstn'||src==='gstr1'){
  rows=ctx.sale.filter(r=>r.country==='IN').map(r=>({...r,taxRef:'DEMO-GST-'+r.company,tax:r.amount*.18,status:'Draft'}));
  return {rows,cols:[col('Invoice','id'),col('Date','date','date'),col('Company','companyName'),col('GST reference','taxRef'),col('Customer','party'),col('Taxable value (INR)',r=>baseTo(r.amount,r.currency,'INR'),'money'),col('Illustrative tax (INR)',r=>baseTo(r.tax,r.currency,'INR'),'money'),col('Status','status','status')],amountKey:'amount',description:'India entities only · illustration of a GST register. Tax reference and rate are sample values.'};
 }
 const salesSources={'sales-return':['Return','SR',9], 'delivery-note':['Delivered','DN',2], 'delivery-return':['Return','DNR',13], 'pending-delivery-note':['Pending delivery','PDN',3], 'sales-return-summary':['Sales return','SR',8], 'customer-evaluation':['Evaluated','CE',3]};
 if(salesSources[src]){
  let [label,prefix,n]=salesSources[src],subset=ctx.sale.filter((r,i)=>i%n===0);
  rows=copyRows(subset,label,prefix,src.includes('return')?4:1);
  if(src==='sales-return-summary')rows=[...ctx.sale,...rows];
  return {rows,cols:transactionCols(true),amountKey:'amount'};
 }
 if(['gate-inward','purchase-costing','pending-grn-pi','grn-return-summary','purchase-return-summary'].includes(src)){
  let base=src==='purchase-costing'?ctx.pi:ctx.purchases.filter(r=>r.stage==='Received'),stage={'gate-inward':'Gate inward','purchase-costing':'Costed','pending-grn-pi':'Pending invoice','grn-return-summary':'GRN return','purchase-return-summary':'Purchase return'}[src];
  rows=copyRows(base.filter((r,i)=>src==='purchase-costing'||src==='gate-inward'||i%4===0),stage,'P-'+src.slice(0,3).toUpperCase(),src.includes('return')?5:1);
  if(src==='grn-return-summary'||src==='purchase-return-summary')rows=[...base,...rows];
  return {rows,cols:transactionCols(false),amountKey:'amount'};
 }
 if(['stock','stock-supplier','stock-age','products','opening-stock','reorder','material-request','material-issue','stock-adjustment','item-movement'].includes(src)){
  rows=src==='reorder'?ctx.stock.filter(r=>r.status==='Low'):ctx.stock;
  if(['material-request','material-issue','stock-adjustment','item-movement'].includes(src)){
    let stage={'material-request':'Requested','material-issue':'Issued','stock-adjustment':'Adjusted','item-movement':'Movement'}[src];rows=rows.map((r,i)=>({...r,id:'INV-'+src.slice(0,3).toUpperCase()+'-'+r.id,date:add(state.start,i%Math.max(1,days(state.start,state.end)+1)),status:stage,qty:Math.max(1,Math.round(r.qty*.12))}));
  }
  cols=inventoryCols();if(src==='stock-supplier')cols=[col('Supplier','party'),...cols];return {rows,cols,amountKey:'amount'};
 }
 if(src==='projects'||src==='tasks'){
  rows=ctx.projects;if(src==='tasks'){rows=ctx.projects.flatMap((r,i)=>['Planning','Implementation','Review'].map((task,j)=>({...r,id:'TASK-'+r.id+'-'+(j+1),task,progress:Math.min(100,r.progress+j*6),owner:SALESMEN[(i+j)%SALESMEN.length],status:r.status})));cols=[col('Task No.','id'),col('Task','task'),col('Project','project'),col('Assigned To','owner'),col('Company','companyName'),col('Due Date','due','date'),col('Progress','progress','percent'),col('Status','status','status')];}else cols=projectCols();
  return {rows,cols,amountKey:src==='tasks'?null:'amount'};
 }
 return null;
}
function localRecords(page=PAGE.id){return readStore('nx.records.'+page,{updates:{},created:[]});}
function registerDefinition(){
 let d=transactionRegister(PAGE.source||'')||masterRegister(PAGE.source||'');
 if(!d){d={rows:[],cols:[col('Reference','id'),col('Name','name'),col('Status','status','status')],amountKey:null};}
 let store=localRecords(),updates=store.updates||{},created=store.created||[];
 const rows=d.rows.map(r=>({...r,...updates[r.id]})).concat(created.filter(r=>!r.company||inScope(r)));
 return {...d,title:PAGE.title,key:'leaf-register',rows,icon:PAGE.icon||'report',edit:PAGE.kind==='register',description:d.description||PAGE.description||'Review '+PAGE.title.toLowerCase()+' for the selected organization and reporting scope.'};
}
function filteredRegister(){
 const d=currentRegister;let rr=d.rows.filter(r=>(REG.status==='ALL'||String(r.status)===REG.status)&&(!REG.query||rowSearch(r,d.cols).includes(REG.query.toLowerCase())));
 if(REG.sort>=0){let c=d.cols[REG.sort];rr=[...rr].sort((a,b)=>{let x=rawValue(c,a),y=rawValue(c,b);return (typeof x==='number'&&typeof y==='number'?x-y:String(x??'').localeCompare(String(y??''),undefined,{numeric:true}))*(REG.asc?1:-1);});}return rr;
}
function regStats(rows,d){
 let active=rows.filter(r=>/active|normal|open|invoiced|received|on track|posted|delivered|matched|completed/i.test(r.status)).length;
 let pending=rows.filter(r=>/pending|await|high risk|overdue|delayed|at risk|draft|low/i.test(r.status)).length;
 const figures=[['Total records',fmt(rows.length),'report'],[d.amountKey?'Reporting value':'Active / completed',d.amountKey?money(total(rows,d.amountKey)):fmt(active),'coins'],['Pending / attention',fmt(pending),'warn'],['Companies',fmt(new Set(rows.map(r=>r.company).filter(Boolean)).size),'company']];
 return figures.map(([l,v,ico])=>'<div class="register-stat"><span class="icon">'+ic(ico,22)+'</span><div class="grow"><small>'+l+'</small><strong>'+esc(v)+'</strong></div></div>').join('');
}
function renderRegister(){
 currentRegister=registerDefinition();const d=currentRegister,rows=d.rows,status=statusOptions(rows,'status');
 define('leaf-register',d.title,rows,d.cols,{icon:d.icon,sub:'Dedicated '+PAGE.title+' register',amountKey:d.amountKey});
 const head='<div class="register-intro"><div><h2>'+esc(PAGE.breadcrumbs?.slice(0,-1).join(' / ')||'Workspace')+'</h2><p>'+esc(d.description)+'</p></div><div class="flex">'+(d.edit?'<button class="btn primary" data-shell="new-record">'+ic('invoice',17)+' Create new</button>':'')+'<button class="btn" data-report="leaf-register">'+ic('expand',16)+' Detailed report</button></div></div>';
 el('content').className='module register-content';el('content').innerHTML=head+'<div id="regStats" class="register-summary">'+regStats(rows,d)+'</div><article class="panel register-panel"><div class="reg-head"><span class="icon">'+ic(d.icon,20)+'</span><div class="grow"><h3>'+esc(d.title)+'</h3><p>Records · select a row to view details</p></div><button class="btn" data-shell="export-register">'+ic('download',16)+' Export CSV</button></div><div class="reg-toolbar"><div class="flex">'+ic('search')+'<input id="regSearch" class="search" placeholder="Search by reference, name or status…" value="'+esc(REG.query)+'"></div>'+(status.length>1?select('regStatus','filter',[['ALL','All statuses'],...status.map(x=>[x,x])],REG.status,'Register status'):'')+'<button class="btn" data-shell="clear-register">'+ic('filter',15)+' Clear</button><span class="reg-scope">'+esc(scopeCompanies().length+' '+(scopeCompanies().length===1?'company':'companies')+' · '+currency()+' · Demo')+'</span></div><div id="regTable"></div></article><p class="reg-note">'+(d.edit?'Prototype register — new and edited records are stored locally for demonstration.':'Read-only demonstration report.')+' This screen is a separate HTML page and can be developed independently.</p>';
 renderRegisterTable();
}
function renderRegisterTable(){
 let rr=filteredRegister(),d=currentRegister,n=Math.max(1,Math.ceil(rr.length/REG.size));REG.page=Math.max(1,Math.min(REG.page,n));let start=(REG.page-1)*REG.size,p=rr.slice(start,start+REG.size);
 el('regStats').innerHTML=regStats(rr,d);
 let th=d.cols.map((c,i)=>'<th class="'+(isNumber(c)?'right':'')+'"><button data-reg-sort="'+i+'">'+esc(c.label)+(REG.sort===i?(REG.asc?' ▲':' ▼'):'')+'</button></th>').join('');
 let body=p.map((r,i)=>'<tr class="click-row" data-reg-view="'+(start+i)+'" tabindex="0" role="button">'+d.cols.map(c=>'<td class="'+(isNumber(c)?'right':'')+'">'+renderValue(c,r)+'</td>').join('')+'<td><div class="reg-actions"><button data-reg-open="'+(start+i)+'" title="View record">'+ic('report',15)+'</button>'+(d.edit?'<button data-reg-edit="'+(start+i)+'" title="Edit demo record">'+ic('settings',15)+'</button>':'')+'</div></td></tr>').join('');
 if(!body)body='<tr><td colspan="'+(d.cols.length+1)+'" class="empty">No records match this selection.</td></tr>';
 el('regTable').innerHTML='<div class="reg-body"><table class="wide-table"><thead><tr>'+th+'<th>Actions</th></tr></thead><tbody>'+body+'</tbody></table></div><div class="pager reg-pager"><span class="muted">'+(rr.length?'Showing '+(start+1)+'–'+(start+p.length)+' of '+fmt(rr.length):'0 records')+'</span><div class="flex">'+select('regSize','report',[[10,'10 rows'],[25,'25 rows'],[50,'50 rows'],[100,'100 rows']],String(REG.size),'Rows per page')+'<button class="iconbtn" data-reg-page="'+(REG.page-1)+'" '+(REG.page<=1?'disabled':'')+' aria-label="Previous page">'+ic('left',16)+'</button><b>'+REG.page+' / '+n+'</b><button class="iconbtn" data-reg-page="'+(REG.page+1)+'" '+(REG.page>=n?'disabled':'')+' aria-label="Next page">'+ic('right',16)+'</button></div></div>';
}
function viewRecord(row){
 const d=currentRegister;openModal(modalHeader(row.id||'Record details',d.title+' · Demo record',{icon:d.icon})+'<div class="dialog-main"><div class="field-grid">'+d.cols.map(c=>'<div class="field"><label>'+esc(c.label)+'</label><strong>'+renderValue(c,row)+'</strong></div>').join('')+'</div><div class="form-actions">'+(d.edit?'<button class="btn primary" data-shell="edit-viewed">'+ic('settings',16)+' Edit demo record</button>':'')+'<button class="btn" data-action="close-modal">Close</button></div></div>',{big:false});viewRecord.current=row;
}
function formFields(d,row){
 let fields=[],seen=new Set(['companyName','company','branch','currency','id']);
 for(const c of d.cols){if(typeof c.key!=='string'||seen.has(c.key))continue;seen.add(c.key);fields.push({key:c.key,label:c.label,kind:c.kind});}
 if(!fields.some(x=>x.key==='status'))fields.push({key:'status',label:'Status',kind:'status'});
 return fields;
}
function openRecordForm(row=null){
 const d=currentRegister,c=companyBy(row?.company)||scopeCompanies()[0]||COMPANIES[0],fields=formFields(d,row),base=row||{id:'NEW-'+Date.now().toString().slice(-7),date:state.end,status:'Draft',company:c.id,branch:c.branches[0],currency:c.currency,amount:0,gp:0};
 openRecordForm.row=row;openRecordForm.fields=fields;openRecordForm.base=base;
 let selects='<div class="formfield"><label for="editCompany">Company</label><select id="editCompany">'+scopeCompanies().map(x=>'<option '+(x.id===c.id?'selected':'')+' value="'+x.id+'">'+esc(x.name)+'</option>').join('')+'</select></div><div class="formfield"><label for="editBranch">Branch</label><select id="editBranch">'+c.branches.map(b=>'<option '+(b===base.branch?'selected':'')+' value="'+esc(b)+'">'+esc(b)+'</option>').join('')+'</select></div>';
 let inputs=fields.map(f=>{
  let v=base[f.key]??(f.kind==='date'?state.end:f.kind==='count'||f.kind==='money'||f.kind==='local'||f.kind==='percent'?0:'');
  let t=['count','money','local','percent'].includes(f.kind)?'number':f.kind==='date'?'date':'text';
  if(f.key==='status'){
   let opts=[...new Set(['Draft','Active','Pending','Approved','Completed','Inactive',String(v)])];return '<div class="formfield"><label for="edit-'+esc(f.key)+'">'+esc(f.label)+'</label><select id="edit-'+esc(f.key)+'">'+opts.map(x=>'<option '+(x===v?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></div>';
  }
  return '<div class="formfield"><label for="edit-'+esc(f.key)+'">'+esc(f.label)+'</label><input type="'+t+'" '+(t==='number'?'step="any"':'')+' id="edit-'+esc(f.key)+'" value="'+esc(v)+'"></div>';
 }).join('');
 openModal(modalHeader((row?'Edit ':'Create ')+d.title,'Changes are saved in this browser for the demo.',{icon:d.icon})+'<form id="recordEditor" class="dialog-main"><div class="form-caption">This is a demonstration form. It does not create, approve or post transactions in Oracle ERP.</div><div class="record-form"><div class="formfield"><label>Reference</label><input value="'+esc(base.id)+'" readonly></div>'+selects+inputs+'</div><div class="form-actions"><button class="btn" type="button" data-action="close-modal">Cancel</button><button type="submit" class="btn primary">'+ic('check',16)+' Save demo record</button></div></form>',{big:false});
}
function saveRecordForm(){
 let base={...openRecordForm.base},company=companyBy(el('editCompany').value);Object.assign(base,{company:company.id,companyName:company.name,country:company.country,branch:el('editBranch').value,currency:company.currency});
 for(const f of openRecordForm.fields){let v=el('edit-'+f.key).value;base[f.key]=['count','money','local','percent'].includes(f.kind)?Number(v):v;}
 let store=localRecords();store.updates??={};store.created??=[];
 if(openRecordForm.row){const ix=store.created.findIndex(r=>r.id===base.id);if(ix>=0)store.created[ix]=base;else store.updates[base.id]=base;}else store.created.unshift(base);
 writeStore('nx.records.'+PAGE.id,store);closeModal();renderRegister();toast('Demo record saved');
}
function exportRegister(){let d=currentRegister,blob=new Blob([csvText(d,filteredRegister())],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Nexilo_'+PAGE.id+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Report exported to CSV');}
