"""Generate the initial separate HTML pages and navigation manifest."""
from pathlib import Path
import json, html
PAGES={}
def leaf(id,title,module,source=None,kind='register',icon='report',description='',fields=None):
    d=dict(id=id,title=title,module=module,kind=kind,icon=icon)
    if source:d['source']=source
    if description:d['description']=description
    if fields:d['fields']=fields
    PAGES[id]=d
    return dict(id=id,title=title,icon=icon)
def group(id,title,icon,children):
    return dict(id=id,title=title,icon=icon,children=children)
def dash(id,title,module,icon):
    return leaf(id,title,module,kind='dashboard',icon=icon)
def reg(id,title,mod,source,icon='report',description='',kind='register'):
    return leaf(id,title,mod,source,kind,icon,description)
def rpt(id,title,mod,source,icon='report',description=''):
    return reg(id,title,mod,source,icon,description,'report')
def master(id,title,source,icon='report',description=''):
    return reg(id,title,'masters',source,icon,description)
menu=[]
menu.append(dash('index','Global Overview','overview','grid'))
menu.append(group('masters','Masters','layers',[
 group('general','General','settings',[
  master('master-branch','Branch','branch','branch'),
  master('master-department','Department','department','company'),
  master('master-salesman','Salesman','salesman','user'),
  master('master-customers','Customers','customers','user'),
  master('master-suppliers','Suppliers','suppliers','truck'),
  master('master-document-setup','Document Setup','document-setup','invoice'),
  master('master-bank','Bank','bank','company'),
  master('master-bank-details','Bank Details','bank-details','wallet'),
  master('master-quarter','Quarter','quarter','calendar'),
  master('master-security-attachment','Security Attachment Master','security-attachment','report'),
  master('master-approval-workflow','Approval Workflow Setup','approval-workflow','check')
 ]),
 group('product-masters','Products','box',[
  master('master-unit','Unit Master','unit','box'),master('master-main-category','Main Category','main-category','tag'),master('master-sub-category','Sub Category','sub-category','tag'),master('master-products','Products','products','box'),master('master-opening-stock','Opening Stock','opening-stock','box')
 ]),
 group('finance-masters','Accounting & Finance Masters','coins',[
  master('master-chart-of-accounts','Chart of Accounts','chart-of-accounts','coins'),master('master-opening-balance','Opening Balance','opening-balance','wallet'),master('master-ledger-config','Ledger Transaction Config','ledger-config','settings'),master('master-account-control','Account Control','account-control','settings'),master('master-pay-mode','Pay Mode Master','pay-mode','wallet')
 ])
]))
menu.append(group('finance','Accounts & Finance','coins',[
 dash('finance-dashboard','Finance Dashboard','finance','grid'),
 reg('finance-day-book','Day Book','finance','daybook','report'),
 reg('finance-journal','Journal','finance','journal','invoice'),
 rpt('finance-bank-reconciliation','Bank Reconciliation','finance','bank-reconciliation','check'),
 reg('finance-contra-log','Contra Log','finance','contra','exchange'),
 reg('finance-cash-bank-receipt','Cash Bank Receipt','finance','receipt','wallet'),
 reg('finance-cash-bank-payments','Cash Bank Payments','finance','payment','wallet'),
 rpt('finance-statement-accounts','Statement of Accounts','finance','statement','report'),
 rpt('finance-outstanding-statement','Outstanding Statement','finance','outstanding','report'),
 reg('finance-petty-cash','Petty Cash','finance','petty-cash','money'),
 group('pdc','PDC List','calendar',[
  reg('finance-pdc-issued','PDC Issued','finance','pdc-issued','wallet'),reg('finance-pdc-received','PDC Received','finance','pdc-received','wallet')]),
 reg('finance-payable-voucher','Payable Voucher / Credit Note','finance','payable-voucher','invoice'),
 reg('finance-receivable-voucher','Receivable Voucher / Debit Note','finance','receivable-voucher','invoice'),
 group('gst','GST Workbench','report',[rpt('finance-gstn','GSTN','finance','gstn','report'),rpt('finance-gstr1','GSTR1','finance','gstr1','report')]),
 group('finance-reports','Reports','report',[rpt('finance-customer-ageing','Customer Ageing by - Days','finance','ar','user'),rpt('finance-supplier-ageing','Supplier Ageing - By Days','finance','ap','truck')])
]))
menu.append(group('sales','Sales','trend',[
 dash('sales-dashboard','Sales Dashboard','sales','grid'),
 reg('sales-enquiry','Sales Enquiry','sales','orders:Enquiries','invoice'),
 reg('sales-quotation','Quotation','sales','orders:Quotations','invoice'),
 reg('sales-orders','Orders','sales','orders:Orders','cart'),
 reg('sales-invoice','Sales Invoice','sales','invoices:Invoiced','invoice'),
 reg('sales-return','Sales Return','sales','sales-return','exchange'),
 reg('sales-delivery-note','Delivery Note','sales','delivery-note','truck'),
 reg('sales-delivery-return','Delivery Note Return','sales','delivery-return','truck'),
 rpt('sales-invoice-register','Invoice Register','sales','invoices:Invoiced','report'),
 group('sales-list','List','report',[rpt('sales-pending-delivery','Pending Delivery Notes','sales','pending-delivery-note','truck'),rpt('sales-customer-evaluation','Customer Evaluation','sales','customer-evaluation','user')]),
 group('sales-reports','Reports','report',[rpt('sales-return-summary','Sales / Return Summary Report - Date wise','sales','sales-return-summary','trend'),rpt('sales-pending-order','Pending Sales Order List','sales','orders:Non-executed','cart')])
]))
menu.append(group('purchase','Purchase','cart',[
 dash('purchase-dashboard','Purchase Dashboard','purchase','grid'),
 reg('purchase-ipc','IPC (Payment Certificate)','purchase','ipc','invoice'),
 reg('purchase-material-release','Material Release Purchase Approval','purchase','purchase:Awaiting approval','check'),
 reg('purchase-order','Purchase Order','purchase','purchase:Purchase orders','cart'),
 reg('purchase-security-gate-inward','Security Gate Inward','purchase','gate-inward','truck'),
 reg('purchase-grn','Goods Received Note','purchase','purchase:Received','truck'),
 reg('purchase-invoice','Purchase Invoice','purchase','purchase:Purchase invoices','invoice'),
 reg('purchase-costing','Purchase Costing','purchase','purchase-costing','coins'),
 group('purchase-pending','Pending List','report',[rpt('purchase-pending-pr-po','Pending PR → PO','purchase','purchase:Purchase requisitions','cart'),rpt('purchase-pending-po-grn','Pending PO → GRN','purchase','purchase:Pending delivery','truck'),rpt('purchase-pending-grn-pi','Pending GRN → PI','purchase','pending-grn-pi','invoice')]),
 group('purchase-reports','Reports','report',[rpt('purchase-reorder-comparison','Reorder Comparison Report','purchase','reorder','box'),rpt('purchase-grn-return-summary','GRN/Return Summary Report','purchase','grn-return-summary','truck'),rpt('purchase-pending-po-grn-report','Pending PO → GRN Report','purchase','purchase:Pending delivery','report'),rpt('purchase-pending-invoice-report','Pending Purchase Invoice Report','purchase','pending-grn-pi','invoice'),rpt('purchase-return-summary','Purchase / Return Summary Report','purchase','purchase-return-summary','report')])
]))
menu.append(group('inventory','Inventory','box',[
 dash('inventory-dashboard','Inventory Dashboard','inventory','grid'),
 reg('inventory-material-request','Material Request','inventory','material-request','cart'),
 reg('inventory-material-issue','Material Issue','inventory','material-issue','box'),
 group('inventory-reports','Reports','report',[rpt('inventory-stock-report','Stock Report','inventory','stock','box'),rpt('inventory-stock-value','Stock Value Report','inventory','stock','coins'),rpt('inventory-stock-value-supplier','Stock Value Report - Supplier','inventory','stock-supplier','truck'),rpt('inventory-item-movement','Item Movement Report','inventory','item-movement','exchange'),rpt('inventory-stock-ageing','Stock Ageing Report','inventory','stock-age','clock')]),
 reg('inventory-stock-adjustment','Stock Adjustment','inventory','stock-adjustment','settings')
]))
menu.append(group('projects','Project Management','layers',[
 dash('projects-dashboard','Project Dashboard','projects','grid'),
 reg('projects-projects','Projects','projects','projects','layers'),reg('projects-task-monitor','Task Monitor','projects','tasks','check')
]))
menu.append(group('management','Management','wallet',[
 dash('cash-flow','Cash Flow','cash','wallet'),dash('forecast-calendar','Calendar','calendar','calendar'),dash('reports','Report Centre','reports','report')
]))
menu.append(group('administration','Administration','settings',[
 leaf('administration','Administration Home','admin','admin-home',kind='admin',icon='grid'),
 group('admin-config','Configuration','settings',[reg('admin-configuration','Configuration Options','admin','configuration','settings')]),
 group('admin-ui','User Interface','settings',[leaf('theme-selection','Theme Style Selection','admin','themes',kind='themes',icon='settings')]),
 group('activity-reports','Activity Reports','trend',[rpt('admin-activity-dashboard','Dashboard','admin','activity-dashboard','trend'),rpt('admin-top-users','Top Users','admin','top-users','user'),rpt('admin-error-log','Application Error Log','admin','error-log','warn'),rpt('admin-page-performance','Page Performance','admin','page-performance','trend'),rpt('admin-page-views','Page Views','admin','page-views','report')]),
 group('access-control','Access Control','user',[reg('admin-users','Users','admin','users','user'),reg('admin-access-control','Access Control','admin','access-control','check'),reg('admin-approval-settings','Approval Settings','admin','approval-settings','check'),reg('admin-quotation-templates','Quotation Templates','admin','quotation-templates','invoice'),reg('admin-project','Project','admin','project-config','layers'),reg('admin-company-info','Company Info','admin','company-info','company'),reg('admin-signature','Signature','admin','signature','user')]),
 group('feedback','Feedback','report',[reg('admin-user-feedback','User Feedback','admin','user-feedback','report')])
]))
utilities=[
 leaf('my-actions','My Actions','workspace','actions',kind='actions',icon='check'),
 leaf('shortcuts','Short key List','workspace','shortcuts',kind='shortcuts',icon='search'),
 leaf('notifications','Notifications','workspace','notifications',kind='notifications',icon='bell'),
 leaf('profile','My Profile','workspace','profile',kind='profile',icon='user'),
 leaf('preferences','My Preferences','workspace','preferences',kind='preferences',icon='settings'),
 leaf('help','Help & Feedback','workspace','help',kind='help',icon='info')
]
def set_path(nodes,trail=[]):
 for n in nodes:
  if 'children' in n:set_path(n['children'],trail+[n['title']])
  else:PAGES[n['id']]['breadcrumbs']=trail+[n['title']]
set_path(menu);set_path(utilities,['Workspace'])
manifest='// Shared menu tree; every leaf maps to a physical HTML page.\nconst MENU_TREE = '+json.dumps(menu,ensure_ascii=False,indent=2)+';\nconst PAGE_CATALOG = '+json.dumps(PAGES,ensure_ascii=False,indent=2)+';\nconst UTILITY_PAGES = '+json.dumps(utilities,ensure_ascii=False,indent=2)+';\n'
Path('assets/js/navigation.js').write_text(manifest)
for id,p in PAGES.items():
    doc='''<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>'''+html.escape(p['title'])+''' | Nexilo ERP</title>
<link rel="icon" href="assets/images/nexilo-brand.webp">
<link rel="stylesheet" href="assets/css/dashboard.css">
<link rel="stylesheet" href="assets/css/enterprise.css">
</head>
<body data-page="'''+id+'''">
<aside id="sidebar" aria-label="ERP navigation"><div id="brand"></div><div id="navSearch"></div><nav id="nav"></nav><div id="sideFooter"></div></aside>
<div id="mobileShade" class="hide"></div>
<main id="appMain">
<header id="enterpriseHeader"></header>
<div id="workspace"><div id="topbar"></div><div id="scope"></div>
<!-- Page-specific content. Shared renderer mounts the appropriate dashboard or register below.
     To customize this page independently, add markup inside the page-custom template.
     An empty template keeps the standard renderer. -->
<template id="page-custom"></template>
<div id="content"></div></div>
</main>
<div id="overlay" class="overlay hide" role="presentation"><div id="dialog" class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialogTitle"></div></div>
<div id="toast" class="toast hide" role="status"></div>
<script src="assets/js/navigation.js"></script>
<script>const PAGE = '''+json.dumps(p,ensure_ascii=False,indent=2)+''';</script>
<script src="assets/js/dashboard.js"></script>
<script src="assets/js/registers.js"></script>
<script src="assets/js/shell.js"></script>
</body></html>
'''
    Path(id+'.html').write_text(doc)
print(len(PAGES),'separate HTML pages')
