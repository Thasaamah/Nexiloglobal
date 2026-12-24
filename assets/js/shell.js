/* Enterprise shell, page routing and user preferences. */
const STORE_PREFIX='nx.erp.v2.';
function readStore(k,fallback){try{let v=localStorage.getItem(STORE_PREFIX+k);return v==null?fallback:JSON.parse(v)}catch(e){return fallback}}
function writeStore(k,v){try{localStorage.setItem(STORE_PREFIX+k,JSON.stringify(v));return true}catch(e){return false}}
const params=new URLSearchParams(location.search);
const DEFAULT_PREFS={theme:'blue',font:'poppins',density:'compact',compact:false,defaultCompany:'ALL',defaultCurrency:'QAR'};
const THEMES=[
 {id:'blue',name:'Classic Blue',color:'#126ce8',canvas:'#f3f7fb',desc:'Approved dashboard accents and clear light surfaces.'},
 {id:'teal',name:'Nexilo Teal',color:'#0699a8',canvas:'#eff8f8',desc:'Nexilo brand teal with cool white surfaces.'},
 {id:'indigo',name:'Indigo',color:'#5857cf',canvas:'#f5f5fc',desc:'Refined indigo accents for daily operations.'},
 {id:'slate',name:'Executive Slate',color:'#374f78',canvas:'#f2f4f7',desc:'Calm neutral accents for finance and leadership.'}
];
const DEFAULT_PROFILE={name:'Irfan Ismail',email:'irfan@thasaamahtechnology.com',role:'Managing Director',mobile:'',department:'Management',timezone:'Asia/Qatar',language:'English'};
let prefs={...DEFAULT_PREFS,...readStore('preferences',{})};
['theme','font','density'].forEach(k=>{if(params.has(k))prefs[k]=params.get(k)});if(params.has('compact'))prefs.compact=params.get('compact')==='1';
if(!THEMES.some(t=>t.id===prefs.theme))prefs.theme='blue';if(!['poppins','inter'].includes(prefs.font))prefs.font='poppins';if(!['compact','comfortable'].includes(prefs.density))prefs.density='compact';
let profile={...DEFAULT_PROFILE,...readStore('profile',{})},favorites=readStore('favorites',['index','sales-dashboard','finance-dashboard','inventory-stock-value']),expanded=new Set(readStore('expanded',[])),menuQuery='',headerPop=null;
const navParents=new Map();
function indexTree(nodes,parents=[]){nodes.forEach(n=>{if(n.children){indexTree(n.children,[...parents,n.id]);}else navParents.set(n.id,parents);});}
indexTree(MENU_TREE);(navParents.get(PAGE.id)||[]).forEach(k=>expanded.add(k));
const savedScope=readStore('scope',{});for(let key of ['country','company','branch','sales','currency','start','end','calendarDate','calendarMonth']){if(params.has(key))state[key]=params.get(key);else if(savedScope[key]!=null)state[key]=savedScope[key];}
if(!params.has('company')&&!savedScope.company){state.company=prefs.defaultCompany;state.country=companyBy(state.company)?.country||'ALL';state.currency=prefs.defaultCurrency;}
if(state.country!=='ALL'&&!COUNTRIES.some(c=>c.id===state.country))state.country='ALL';if(state.company!=='ALL'&&!COMPANIES.some(c=>c.id===state.company&&(state.country==='ALL'||c.country===state.country)))state.company='ALL';
if(state.branch!=='ALL'&&!scopeCompanies().some(c=>c.branches.some(b=>state.branch===c.id+'|'+b)))state.branch='ALL';
if(!Object.hasOwn(CURRENCY,state.currency)&&state.currency!=='LOCAL')state.currency='QAR';
if(state.currency==='LOCAL'&&new Set(scopeCompanies().map(c=>c.currency)).size!==1)state.currency='QAR';
if(!SALESMEN.includes(state.sales)&&state.sales!=='ALL')state.sales='ALL';
if(!/^2026-\d\d-\d\d$/.test(state.start)||!/^2026-\d\d-\d\d$/.test(state.end)||state.start>state.end||state.start<'2026-01-01'||state.end>'2026-12-31'||isNaN(D(state.start))||isNaN(D(state.end))){state.start='2026-12-01';state.end='2026-12-31';}
if(!/^\d{4}-\d\d-\d\d$/.test(state.calendarDate)||isNaN(D(state.calendarDate)))state.calendarDate=state.end;
if(!/^\d{4}-\d\d-\d\d$/.test(state.calendarMonth)||isNaN(D(state.calendarMonth)))state.calendarMonth=monthStart(state.end);
state.module=MODULES.some(m=>m[0]===PAGE.module)?PAGE.module:'overview';
const initialDashboard=PAGE.kind==='dashboard';
function storeScope(){let {module,...data}=state;writeStore('scope',data)}
function queryState(){const q=new URLSearchParams();for(const k of ['country','company','branch','sales','currency','start','end','calendarDate','calendarMonth'])q.set(k,state[k]);for(const k of ['theme','font','density'])q.set(k,prefs[k]);q.set('compact',prefs.compact?'1':'0');return q.toString();}
function pageHref(id){return id+'.html?'+queryState();}
function syncURL(){try{history.replaceState(null,'','?'+queryState());}catch(e){/* file URL restrictions vary by browser */}}
function dashboardPage(mod){return ({overview:'index',finance:'finance-dashboard',sales:'sales-dashboard',purchase:'purchase-dashboard',inventory:'inventory-dashboard',projects:'projects-dashboard',cash:'cash-flow',calendar:'forecast-calendar',reports:'reports'})[mod]||'index';}
function goPage(id){if(PAGE_CATALOG[id]){storeScope();writeStore('preferences',prefs);location.href=pageHref(id);}}
function linkPage(id,label,cls='',icon=null){return '<a title="'+esc(PAGE_CATALOG[id]?.title||id)+'" href="'+esc(pageHref(id))+'" data-page-go="'+esc(id)+'" class="'+esc(cls)+'">'+(icon?ic(icon,18):'')+label+'</a>';}
function initials(){return (profile.name||'Nexilo User').trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]?.toUpperCase()||'').join('')||'NU';}
function setTheme(theme){if(THEMES.some(x=>x.id===theme)){prefs.theme=theme;writeStore('preferences',prefs);applyPrefs();render();toast('Theme applied');}}
function applyPrefs(){
 const root=document.documentElement;root.dataset.theme=prefs.theme;root.dataset.font=prefs.font;root.dataset.density=prefs.density;document.body.classList.toggle('nav-compact',!!prefs.compact&&innerWidth>950);
 const t=THEMES.find(x=>x.id===prefs.theme)||THEMES[0];COLORS[0]=t.color;AGE_COLORS[0]=t.color;writeStore('preferences',prefs);
}
function activeTree(n){return n.id===PAGE.id||!!n.children?.some(activeTree)}
function matchesTree(n,q){return n.title.toLowerCase().includes(q)||!!n.children?.some(x=>matchesTree(x,q))}
/* Navigation-only refresh: module hierarchy, active trail and shared scope selector. */
function navChevron(direction='left'){
 const d=direction==='right'?'M8 6l6 6-6 6m6-12 6 6-6 6':'M16 6l-6 6 6 6m-6-12-6 6 6 6';
 return '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
}
function renderNode(n,child=false,force=false){
 const q=menuQuery.trim().toLowerCase();
 if(q&&!force&&!matchesTree(n,q))return '';
 const selected=activeTree(n),trail=selected?' has-current':'',depth=child?' sub-node':' root-node';
 const glyph=child?'<span class="tree-dot" aria-hidden="true"></span>':ic(n.icon||'report',20);
 if(n.children){
  const open=(q&&matchesTree(n,q))||expanded.has(n.id),own=q&&n.title.toLowerCase().includes(q);
  const home=({'finance':'finance-dashboard','sales':'sales-dashboard','purchase':'purchase-dashboard','inventory':'inventory-dashboard','projects':'projects-dashboard','administration':'administration'})[n.id];
  const groupHead=home?'<div class="menu-group-row '+(open?'open':'')+trail+'"><a href="'+esc(pageHref(home))+'" data-page-go="'+home+'" class="menu-default" title="'+esc(n.title)+' dashboard">'+glyph+'<span class="menu-label">'+esc(n.title)+'</span></a><button type="button" class="group-control" data-group="'+esc(n.id)+'" aria-expanded="'+!!open+'" aria-label="'+(open?'Collapse ':'Expand ')+esc(n.title)+'" title="'+(open?'Collapse ':'Expand ')+esc(n.title)+'">'+ic('chev',14)+'</button></div>':'<button type="button" class="menu-group '+(open?'open':'')+trail+'" data-group="'+esc(n.id)+'" aria-expanded="'+!!open+'" title="'+esc(n.title)+'">'+glyph+'<span class="menu-label">'+esc(n.title)+'</span><span class="indicator">'+ic('chev',14)+'</span></button>';
  return '<div class="menu-node'+depth+'">'+groupHead+(open?'<div class="menu-children">'+n.children.map(x=>renderNode(x,true,force||own)).join('')+'</div>':'')+'</div>';
 }
 return '<a href="'+esc(pageHref(n.id))+'" data-page-go="'+esc(n.id)+'" class="menu-link'+depth+(n.id===PAGE.id?' active':'')+'" '+(n.id===PAGE.id?'aria-current="page"':'')+' title="'+esc(n.title)+'">'+glyph+'<span class="menu-label">'+esc(n.title)+'</span></a>';
}
function renderNavItems(){
 const primary=MENU_TREE.slice(0,7),management=MENU_TREE.slice(7),q=menuQuery.trim().toLowerCase();
 const mainItems=primary.map(n=>renderNode(n)).join(''),setupItems=management.map(n=>renderNode(n)).join('');
 el('nav').innerHTML=(mainItems?'<div class="menu-section"><div class="menu-caption">Workspace</div>'+mainItems+'</div>':'')+(setupItems?'<div class="menu-section setup-section"><div class="menu-caption">Management &amp; setup</div>'+setupItems+'</div>':'')+(q&&!mainItems&&!setupItems?'<div class="menu-empty">'+ic('search',18)+'<span>No matching menu items.</span></div>':'');
}
function renderWorkspacePicker(){
 const value=state.company!=='ALL'?'company:'+state.company:state.country!=='ALL'?'country:'+state.country:'all';
 const options=[['all','All companies']].concat(COUNTRIES.map(c=>['country:'+c.id,c.name+' · '+c.currency]));
 const option=(v,name)=>'<option value="'+esc(v)+'"'+(v===value?' selected':'')+'>'+esc(name)+'</option>';
 return '<div class="nav-workspace"><span class="workspace-icon">'+ic('company',21)+'</span><div class="workspace-text"><label for="navWorkspace">Group workspace</label><select id="navWorkspace" aria-label="Select reporting country or company">'+options.map(([v,name])=>option(v,name)).join('')+COUNTRIES.map(c=>'<optgroup label="'+esc(c.name)+' companies">'+COMPANIES.filter(x=>x.country===c.id).map(x=>option('company:'+x.id,x.name)).join('')+'</optgroup>').join('')+'</select></div><span class="workspace-caret">'+ic('chev',15)+'</span></div><button class="rail-workspace" data-shell="expand-workspace" title="Select workspace" aria-label="Select workspace">'+ic('company',23)+'</button>';
}
function renderEnterpriseNav(){
 const compact=!!prefs.compact&&innerWidth>950;
 el('brand').innerHTML='<a class="brand-link" data-page-go="index" href="'+esc(pageHref('index'))+'" aria-label="Nexilo ERP home"><span class="actual-logo" aria-hidden="true"></span><span class="brand-mark" aria-hidden="true"></span><span class="brand-erp" aria-hidden="true">ERP</span></a><button type="button" class="nav-collapse" data-shell="toggle-nav" aria-label="'+(compact?'Expand':'Collapse')+' navigation" title="'+(compact?'Expand':'Collapse')+' navigation (Ctrl M)" aria-expanded="'+!compact+'">'+navChevron(compact?'right':'left')+'</button>';
 el('navSearch').innerHTML=renderWorkspacePicker()+'<label class="nav-find">'+ic('search',17)+'<input id="menuQuery" type="search" autocomplete="off" placeholder="Find a page…" aria-label="Find a page" value="'+esc(menuQuery)+'"><kbd>Ctrl K</kbd></label><button class="rail-search" data-shell="command" aria-label="Find a page" title="Find a page (Ctrl K)">'+ic('search',21)+'</button>';
 renderNavItems();
 const unread=notificationList().some(x=>!readStore('read-notifications',[]).includes(x.id));
 el('sideFooter').innerHTML='<div class="side-quick-tools">'+linkPage('theme-selection',ic('settings',18)+'<span>Theme</span>','side-theme')+linkPage('notifications',ic('bell',19)+(unread?'<span class="side-notification-dot"></span>':''),'side-quick-icon')+'<button class="side-quick-icon" data-shell="about" title="About Nexilo ERP" aria-label="About Nexilo ERP">'+ic('info',18)+'</button></div><a class="side-user" data-page-go="profile" href="'+esc(pageHref('profile'))+'" title="My profile"><span class="avatar">'+esc(initials())+'</span><div class="grow"><strong>'+esc(profile.name)+'</strong><small>'+esc(profile.role)+'</small></div><span class="indicator">'+ic('right',16)+'</span></a>';
}
function renderHeader(){
 const crumb=(PAGE.breadcrumbs||[PAGE.title]).slice(-2);let title=PAGE.id==='index'?'Home':crumb.at(-1);let isFav=favorites.includes(PAGE.id);
 let unread=notificationList().filter(x=>!readStore('read-notifications',[]).includes(x.id)).length;
 el('enterpriseHeader').innerHTML='<button class="shell-toggle" data-shell="toggle-nav" aria-label="Collapse or expand navigation" title="Toggle navigation">'+ic('menu',20)+'</button><div class="breadcrumbs">'+linkPage('index','Workspace')+ic('right',12)+(crumb.length>1?'<span>'+esc(crumb[0])+'</span>'+ic('right',12):'')+'<span class="crumb-current">'+esc(title)+'</span><button class="favorite-star '+(isFav?'selected':'')+'" data-shell="favorite" aria-label="'+(isFav?'Remove from':'Add to')+' shortcuts" title="'+(isFav?'Remove from':'Add to')+' shortcuts">'+(isFav?'★':'☆')+'</button></div><div class="header-grow"></div>'+
 '<button class="global-search" data-shell="command" aria-label="Global page search">'+ic('search',17)+'<span>Search pages…</span><kbd>Ctrl K</kbd></button>'+
 '<div class="top-tools">'+linkPage('my-actions',ic('check',19),'top-icon hide-mobile')+linkPage('shortcuts',ic('layers',19),'top-icon hide-mobile')+'<button class="top-icon" data-shell="theme-menu" title="Theme selection" aria-label="Theme selection">'+ic('settings',20)+'</button>'+linkPage('notifications',ic('bell',20)+(unread?'<span class="alert-dot"></span>':''),'top-icon')+linkPage('help',ic('info',20),'top-icon hide-mobile')+'<div class="header-sep"></div><button class="profile-button" data-shell="profile-menu" aria-label="Profile menu"><span class="avatar">'+esc(initials())+'</span><div class="profile-text"><strong>'+esc(profile.name)+'</strong><small>'+esc(profile.role)+'</small></div>'+ic('chev',15)+'</button></div><div id="headerPop"></div>';
}
function showHeaderPop(type){
 if(headerPop===type){headerPop=null;el('headerPop').innerHTML='';return;}headerPop=type;
 if(type==='themes'){
  el('headerPop').innerHTML='<div class="header-pop theme-pop"><div class="profile-pop-top"><b>Workspace theme</b><small>Choose a light color style</small></div>'+THEMES.map(t=>'<button class="theme-option" data-theme-choice="'+t.id+'"><span class="swatch" style="background:'+t.color+'"></span><span class="grow">'+esc(t.name)+'</span>'+(prefs.theme===t.id?ic('check',16):'')+'</button>').join('')+linkPage('theme-selection',ic('settings')+' Theme gallery','pop-link')+'</div>';
 }else{
  el('headerPop').innerHTML='<div class="header-pop"><div class="profile-pop-top"><b>'+esc(profile.name)+'</b><small>'+esc(profile.email)+'</small></div>'+
   [['profile','My Profile','user'],['preferences','My Preferences','settings'],['theme-selection','Theme Style Selection','settings'],['my-actions','My Actions','check'],['shortcuts','Short key List','layers'],['help','Help & Feedback','info']].map(([id,t,i])=>linkPage(id,ic(i)+' '+esc(t),'pop-link')).join('')+'<button class="pop-link" data-action="rates">'+ic('exchange')+' FX rates</button><button class="pop-link" data-action="reset">'+ic('filter')+' Reset reporting filters</button></div>';
 }
}
function notificationList(){return [
 {id:'risk',title:'Cash flow review required',desc:'Review upcoming high-risk payments in the three-month cash forecast.',page:'cash-flow',icon:'warn',date:'24 Dec 2026'},
 {id:'stock',title:'Low stock items',desc:'Review inventory reorder requirements for your selected companies.',page:'inventory-dashboard',icon:'box',date:'24 Dec 2026'},
 {id:'sales',title:'Invoice forecast pending',desc:'Sales forecast entries require review before period closing.',page:'sales-dashboard',icon:'invoice',date:'24 Dec 2026'},
 {id:'purchase',title:'Purchase approvals pending',desc:'Review material release and purchase approval records.',page:'purchase-material-release',icon:'cart',date:'23 Dec 2026'}
];}
function utilityIntro(title,desc){return '<div class="register-intro"><div><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p></div></div>';}
function renderThemes(){
 let cards=THEMES.map(t=>'<button class="theme-card '+(prefs.theme===t.id?'active':'')+'" data-theme-choice="'+t.id+'" style="--ta:'+t.color+';--tc:'+t.canvas+'"><div class="theme-preview"><div class="preview-nav"><i></i><i></i><i></i><i></i><i></i></div><div class="preview-main"><b></b><div class="mini-cards"><i></i><i></i><i></i></div><div class="mini-chart">'+[35,50,45,72,60,90].map(h=>'<i style="--h:'+h+'%"></i>').join('')+'</div></div></div><div class="theme-meta"><div class="between"><b>'+esc(t.name)+'</b>'+(prefs.theme===t.id?badge('Active',6):'')+'</div><p>'+esc(t.desc)+'</p></div></button>').join('');
 el('content').innerHTML=utilityIntro('Theme Style Selection','Choose a light theme. Your selection is applied across the entire ERP workspace.')+'<div class="theme-grid">'+cards+'</div><h2 class="section-title">Typography & density</h2><div class="page-form"><form id="themePreferences"><div class="field-row"><div class="formfield"><label>Interface font</label><select name="font"><option value="poppins" '+(prefs.font==='poppins'?'selected':'')+'>Poppins (ERP style)</option><option value="inter" '+(prefs.font==='inter'?'selected':'')+'>Inter</option></select></div><div class="formfield"><label>Table density</label><select name="density"><option value="compact" '+(prefs.density==='compact'?'selected':'')+'>Compact</option><option value="comfortable" '+(prefs.density==='comfortable'?'selected':'')+'>Comfortable</option></select></div></div><div class="form-actions"><button class="btn primary" type="submit">Save preferences</button></div></form></div>';
}
function profileField(label,key,type='text'){return '<div class="formfield"><label for="pf-'+key+'">'+esc(label)+'</label><input id="pf-'+key+'" name="'+key+'" type="'+type+'" value="'+esc(profile[key])+'" '+(key==='name'||key==='email'?'required':'')+'></div>';}
function renderProfile(){
 el('content').innerHTML=utilityIntro('Profile management','Maintain your personal details for the demo workspace.')+'<div class="pref-grid"><div class="page-form"><div class="flex" style="margin-bottom:17px"><span class="avatar" style="width:58px;height:58px;font-size:1.4rem">'+esc(initials())+'</span><div><h2 style="margin:0">'+esc(profile.name)+'</h2><p class="muted">'+esc(profile.role)+'</p></div></div><form id="profileForm"><div class="field-row">'+profileField('Full name','name')+profileField('Email address','email','email')+profileField('Designation','role')+profileField('Department','department')+profileField('Phone','mobile','tel')+profileField('Time zone','timezone')+profileField('Preferred language','language')+'</div><div class="form-actions"><button type="submit" class="btn primary">'+ic('check',16)+' Save profile</button></div></form></div><div class="page-form"><h2>Account overview</h2><div class="field-grid" style="grid-template-columns:1fr"><div class="field"><label>Access scope</label><strong>Global management (demo)</strong></div><div class="field"><label>Selected company</label><strong>'+esc(scopeCompanies().map(x=>x.name).join(', '))+'</strong></div><div class="field"><label>Reporting currency</label><strong>'+currency()+'</strong></div></div><p class="footer-note">Production authentication, password changes, MFA and permissions must be handled by the Oracle APEX identity and access configuration. Profile edits here are browser-local.</p>'+linkPage('preferences','Open preferences','btn','settings')+'</div></div>';
}
function renderPreferences(){
 el('content').innerHTML=utilityIntro('Workspace preferences','Set your preferred appearance, default reporting company and currency.')+'<div class="page-form"><form id="preferencesForm"><div class="field-row"><div class="formfield"><label>Theme</label><select name="theme">'+THEMES.map(t=>'<option value="'+t.id+'" '+(t.id===prefs.theme?'selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></div><div class="formfield"><label>Font</label><select name="font"><option value="poppins" '+(prefs.font==='poppins'?'selected':'')+'>Poppins</option><option value="inter" '+(prefs.font==='inter'?'selected':'')+'>Inter</option></select></div><div class="formfield"><label>Density</label><select name="density"><option value="compact" '+(prefs.density==='compact'?'selected':'')+'>Compact</option><option value="comfortable" '+(prefs.density==='comfortable'?'selected':'')+'>Comfortable</option></select></div><div class="formfield"><label>Navigation</label><select name="compact"><option value="0" '+(!prefs.compact?'selected':'')+'>Expanded</option><option value="1" '+(prefs.compact?'selected':'')+'>Collapsed icon rail</option></select></div><div class="formfield"><label>Default reporting company</label><select name="defaultCompany"><option value="ALL">All companies</option>'+COMPANIES.map(c=>'<option value="'+c.id+'" '+(prefs.defaultCompany===c.id?'selected':'')+'>'+esc(c.name)+'</option>').join('')+'</select></div><div class="formfield"><label>Default reporting currency</label><select name="defaultCurrency">'+Object.keys(CURRENCY).map(c=>'<option '+(prefs.defaultCurrency===c?'selected':'')+'>'+c+'</option>').join('')+'</select></div></div><div class="form-actions"><button class="btn" type="button" data-shell="reset-preferences">Restore defaults</button><button type="submit" class="btn primary">Save preferences</button></div></form></div><p class="footer-note">Default company and currency are applied when you use Reset reporting filters or start a new workspace.</p>';
}
function renderAdmin(){
 let admin=MENU_TREE.find(x=>x.id==='administration'),groups=admin.children.filter(x=>x.children);
 let text=groups.map(g=>'<article class="admin-group"><h2>'+ic(g.icon,20)+esc(g.title)+'</h2>'+g.children.map(n=>'<a class="admin-link" data-page-go="'+n.id+'" href="'+esc(pageHref(n.id))+'"><span class="icon">'+ic(n.icon,18)+'</span><div class="grow"><b>'+esc(n.title)+'</b><small>Manage or review '+esc(n.title.toLowerCase())+'</small></div><span class="indicator">'+ic('right',15)+'</span></a>').join('')+'</article>').join('');
 el('content').innerHTML=utilityIntro('Administration workspace','Configuration, interface preferences, application activity and access-control prototype screens.')+'<div class="admin-grid">'+text+'</div>';
}
function renderInbox(kind){
 let items=notificationList(),read=readStore('read-notifications',[]),done=readStore('done-actions',[]),arr=kind==='actions'?done:read;
 let html=items.map(x=>'<div class="inbox-item '+(arr.includes(x.id)?'done':'')+'"><span class="icon">'+ic(x.icon,20)+'</span><div class="grow"><h3>'+esc(x.title)+'</h3><p>'+esc(x.desc)+'</p><div class="flex" style="margin-top:9px">'+linkPage(x.page,'Open workspace','btn','right')+'<button class="btn" data-inbox="'+x.id+'" data-inbox-kind="'+kind+'">'+(arr.includes(x.id)?'Mark as '+(kind==='actions'?'pending':'unread'):'Mark as '+(kind==='actions'?'reviewed':'read'))+'</button></div></div><span class="meta">'+x.date+'</span></div>').join('');
 el('content').innerHTML=utilityIntro(kind==='actions'?'My Actions':'Notifications',kind==='actions'?'Review demonstration follow-up items and jump to the relevant module.':'Review workspace alerts and manage read status.')+'<div class="register-summary"><div class="register-stat"><span class="icon">'+ic('bell',20)+'</span><div><small>Total</small><strong>'+items.length+'</strong></div></div><div class="register-stat"><span class="icon">'+ic('clock',20)+'</span><div><small>Pending</small><strong>'+(items.length-arr.length)+'</strong></div></div></div><div class="panel register-panel"><div class="reg-head"><h3 class="grow">'+(kind==='actions'?'Assigned actions':'Recent notifications')+'</h3><button class="btn" data-shell="inbox-all" data-kind="'+kind+'">Mark all '+(kind==='actions'?'reviewed':'read')+'</button></div>'+html+'</div>';
}
function renderShortcuts(){
 let pages=favorites.map(id=>PAGE_CATALOG[id]).filter(Boolean);
 el('content').innerHTML=utilityIntro('Short key List & favorites','Open frequently used pages. Star any page in the top toolbar to add it to this list.')+'<h2 class="section-title">Favorites</h2><div class="shortcut-grid">'+(pages.length?pages.map(p=>'<div class="shortcut-card"><span class="icon">'+ic(p.icon,18)+'</span><a class="grow" data-page-go="'+p.id+'" href="'+esc(pageHref(p.id))+'" style="text-decoration:none;color:inherit"><b>'+esc(p.title)+'</b><br><small class="muted">'+esc(p.breadcrumbs?.slice(0,-1).join(' / ')||'Workspace')+'</small></a><button data-remove-favorite="'+p.id+'" title="Remove favorite">'+ic('close',15)+'</button></div>').join(''):'<p class="muted">No favorites selected.</p>')+'</div><h2 class="section-title">Keyboard shortcuts</h2><article class="panel"><table class="wide-table"><thead><tr><th>Shortcut</th><th>Action</th></tr></thead><tbody><tr><td>Ctrl / Cmd + K</td><td>Open global page search</td></tr><tr><td>Ctrl / Cmd + M</td><td>Collapse or expand navigation</td></tr><tr><td>Esc</td><td>Close active dialog</td></tr><tr><td>Enter</td><td>Open focused record</td></tr></tbody></table></article>';
}
function renderHelp(){
 let fb=readStore('feedback',[]);
 el('content').innerHTML=utilityIntro('Help & Feedback','Find assistance and leave feedback for the prototype.')+'<div class="pref-grid"><div class="page-form"><h2>Submit feedback</h2><form id="feedbackForm"><div class="formfield"><label>Subject</label><input name="subject" required placeholder="What would you like to improve?"></div><div class="formfield" style="margin-top:13px"><label>Message</label><textarea name="message" required placeholder="Describe the feedback or question"></textarea></div><div class="form-actions"><button type="submit" class="btn primary">Save feedback locally</button></div></form></div><div class="page-form"><h2>Useful resources</h2><p class="muted">Use the page search to locate any ERP screen. Open a report region to review transactions and export data.</p><div style="margin-top:15px;display:grid;gap:8px">'+linkPage('shortcuts','Short key List','btn','search')+linkPage('reports','Report Centre','btn','report')+linkPage('preferences','Workspace preferences','btn','settings')+'</div><p class="footer-note">Feedback is stored only on this browser. No email or external notification is sent.</p></div></div><h2 class="section-title">Saved feedback</h2><article class="panel">'+(fb.length?fb.map(x=>'<div class="inbox-item"><span class="icon">'+ic('report')+'</span><div><h3>'+esc(x.subject)+'</h3><p>'+esc(x.message)+'</p><small>'+esc(x.date)+'</small></div></div>').join(''):'<div class="empty-state">No feedback saved yet.</div>')+'</article>';
}
function renderUtility(){
 el('content').className='utility-content';
 const funcs={themes:renderThemes,profile:renderProfile,preferences:renderPreferences,admin:renderAdmin,actions:()=>renderInbox('actions'),notifications:()=>renderInbox('notifications'),shortcuts:renderShortcuts,help:renderHelp};
 funcs[PAGE.kind]?.();
}
function render(){
 applyPrefs();storeScope();syncURL();headerPop=null;document.body.classList.toggle('register',PAGE.kind!=='dashboard');document.body.classList.toggle('utility-page',!['dashboard','register','report'].includes(PAGE.kind));
 if(PAGE.kind==='dashboard'){
  state.module=PAGE.module;renderDashboard();
 }else{
  reportStore={};chartStore={};chartId=0;ctx=context();forecast=getForecast();renderEnterpriseNav();renderScope();
  if(PAGE.kind==='register'||PAGE.kind==='report')renderRegister();else renderUtility();
 }
 const custom=el('page-custom');if(custom?.content?.childNodes?.length&&custom.innerHTML.trim()){el('content').innerHTML=custom.innerHTML;}
 renderHeader();requestAnimationFrame(drawAll);
}
function toggleNav(){
 if(innerWidth<=950){document.body.classList.toggle('mobile-open');return;}
 prefs.compact=!prefs.compact;applyPrefs();syncURL();renderEnterpriseNav();renderHeader();setTimeout(drawAll,190);
}
function commandDialog(){
 openModal(modalHeader('Find a page','Search across all modules, masters, transactions and settings.',{icon:'search'})+'<div class="dialog-main"><div class="command-search">'+ic('search',21)+'<input id="commandQuery" placeholder="Type a page name…" autocomplete="off"></div><div id="commandResults" class="command-results"></div></div>',{small:true});
 updateCommand('');el('commandQuery')?.focus();
}
function updateCommand(q){let query=q.trim().toLowerCase();let pages=Object.values(PAGE_CATALOG);if(query)pages=pages.filter(p=>(p.title+' '+p.breadcrumbs?.join(' ')).toLowerCase().includes(query));else pages=favorites.map(id=>PAGE_CATALOG[id]).filter(Boolean);el('commandResults').innerHTML=pages.slice(0,40).map(p=>'<a data-page-go="'+p.id+'" href="'+esc(pageHref(p.id))+'" class="command-link"><span class="icon">'+ic(p.icon,17)+'</span><div class="grow"><b>'+esc(p.title)+'</b><small>'+esc(p.breadcrumbs?.slice(0,-1).join(' / ')||'Workspace')+'</small></div><span class="indicator">'+ic('right',15)+'</span></a>').join('')||'<div class="empty-state">No pages match your search.</div>';}
function resetReporting(){let c=prefs.defaultCompany==='ALL'?null:companyBy(prefs.defaultCompany);Object.assign(state,{country:c?.country||'ALL',company:c?.id||'ALL',branch:'ALL',sales:'ALL',currency:prefs.defaultCurrency,start:'2026-12-01',end:'2026-12-31',calendarDate:'2026-12-28',calendarMonth:'2026-12-01'});render();}
resetFilters=resetReporting;
function handleShellClick(e){
 const t=e.target.closest('[data-page-go],[data-shell],[data-group],[data-theme-choice],[data-reg-sort],[data-reg-page],[data-reg-open],[data-reg-edit],[data-reg-view],[data-inbox],[data-remove-favorite]');
 if(!t){if(headerPop&&!e.target.closest('#headerPop')){headerPop=null;el('headerPop').innerHTML='';}if(e.target.id==='mobileShade')document.body.classList.remove('mobile-open');return;}
 const d=t.dataset;
 if(d.pageGo){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();goPage(d.pageGo);return;}
 if(d.group){if(prefs.compact&&innerWidth>950){expanded.add(d.group);toggleNav();}else{if(expanded.has(d.group))expanded.delete(d.group);else expanded.add(d.group);let nav=el('nav'),scroll=nav.scrollTop;renderNavItems();nav.scrollTop=scroll;}writeStore('expanded',[...expanded]);return;}
 if(d.themeChoice){setTheme(d.themeChoice);return;}
 if(d.regSort!==undefined){let i=+d.regSort;REG.asc=REG.sort===i?!REG.asc:true;REG.sort=i;REG.page=1;renderRegisterTable();return;}
 if(d.regPage!==undefined){REG.page=+d.regPage;renderRegisterTable();return;}
 if(d.regEdit!==undefined){openRecordForm(filteredRegister()[+d.regEdit]);return;}
 if(d.regView!==undefined||d.regOpen!==undefined){viewRecord(filteredRegister()[Number(d.regView??d.regOpen)]);return;}
 if(d.inbox){let key=d.inboxKind==='actions'?'done-actions':'read-notifications',arr=readStore(key,[]);writeStore(key,arr.includes(d.inbox)?arr.filter(x=>x!==d.inbox):[...arr,d.inbox]);render();return;}
 if(d.removeFavorite){favorites=favorites.filter(x=>x!==d.removeFavorite);writeStore('favorites',favorites);render();return;}
 switch(d.shell){
  case 'toggle-nav':toggleNav();break;
  case 'expand-workspace':if(prefs.compact&&innerWidth>950)toggleNav();el('navWorkspace')?.focus();break;
  case 'profile-menu':showHeaderPop('profile');break;
  case 'theme-menu':showHeaderPop('themes');break;
  case 'command':commandDialog();break;
  case 'favorite':favorites=favorites.includes(PAGE.id)?favorites.filter(x=>x!==PAGE.id):[...favorites,PAGE.id];writeStore('favorites',favorites);renderHeader();toast(favorites.includes(PAGE.id)?'Added to shortcuts':'Removed from shortcuts');break;
  case 'about':aboutModal();break;
  case 'new-record':openRecordForm();break;
  case 'edit-viewed':openRecordForm(viewRecord.current);break;
  case 'export-register':exportRegister();break;
  case 'clear-register':Object.assign(REG,{query:'',status:'ALL',page:1,sort:-1,asc:true});renderRegister();break;
  case 'reset-preferences':prefs={...DEFAULT_PREFS};writeStore('preferences',prefs);render();toast('Preferences restored');break;
  case 'inbox-all':writeStore(d.kind==='actions'?'done-actions':'read-notifications',notificationList().map(x=>x.id));render();toast('Marked all items');break;
 }
}
document.addEventListener('click',handleShellClick);
document.addEventListener('input',e=>{
 if(e.target.id==='menuQuery'){menuQuery=e.target.value;renderNavItems();}
 if(e.target.id==='commandQuery')updateCommand(e.target.value);
 if(e.target.id==='regSearch'&&currentRegister){REG.query=e.target.value;REG.page=1;renderRegisterTable();}
});
document.addEventListener('change',e=>{
 if(e.target.id==='navWorkspace'){
  const value=e.target.value;
  if(value==='all')updateScope('country','ALL');
  else{const [kind,id]=value.split(':');if(kind==='country'&&COUNTRIES.some(x=>x.id===id))updateScope('country',id);else if(kind==='company'&&COMPANIES.some(x=>x.id===id))updateScope('company',id);}
  return;
 }
 if(e.target.id==='regStatus'){REG.status=e.target.value;REG.page=1;renderRegisterTable();}
 if(e.target.id==='regSize'){REG.size=Number(e.target.value);REG.page=1;renderRegisterTable();}
 if(e.target.id==='editCompany'){let c=companyBy(e.target.value);el('editBranch').innerHTML=c.branches.map(b=>'<option>'+esc(b)+'</option>').join('');}
});
document.addEventListener('submit',e=>{
 const f=e.target;if(!['recordEditor','themePreferences','preferencesForm','profileForm','feedbackForm'].includes(f.id))return;e.preventDefault();const data=Object.fromEntries(new FormData(f).entries());
 if(f.id==='recordEditor'){saveRecordForm();return;}
 if(f.id==='profileForm'){profile={...profile,...data};writeStore('profile',profile);render();toast('Profile saved');return;}
 if(f.id==='feedbackForm'){let arr=readStore('feedback',[]);arr.unshift({...data,date:new Date().toLocaleDateString()});writeStore('feedback',arr);render();toast('Feedback saved locally');return;}
 prefs={...prefs,...data};if('compact' in data)prefs.compact=data.compact==='1';writeStore('preferences',prefs);render();toast('Preferences saved');
});
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();commandDialog();}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='m'){e.preventDefault();toggleNav();}
 if(e.key==='Enter'&&e.target.id==='commandQuery'){const first=el('commandResults').querySelector('a[data-page-go]');if(first){e.preventDefault();goPage(first.dataset.pageGo);}}
 if(e.key==='Escape'&&headerPop){headerPop=null;el('headerPop').innerHTML='';}
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-reg-view]')){e.preventDefault();e.target.click();}
});
let navDesktop=innerWidth>950;window.addEventListener('resize',()=>{document.body.classList.toggle('nav-compact',!!prefs.compact&&innerWidth>950);if(innerWidth>950)document.body.classList.remove('mobile-open');if(navDesktop!==(innerWidth>950)){navDesktop=innerWidth>950;renderEnterpriseNav();}});
render();
