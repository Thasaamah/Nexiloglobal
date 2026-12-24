// Shared menu tree; every leaf maps to a physical HTML page.
const MENU_TREE = [
  {
    "id": "index",
    "title": "Global Overview",
    "icon": "grid"
  },
  {
    "id": "masters",
    "title": "Masters",
    "icon": "layers",
    "children": [
      {
        "id": "general",
        "title": "General",
        "icon": "settings",
        "children": [
          {
            "id": "master-branch",
            "title": "Branch",
            "icon": "branch"
          },
          {
            "id": "master-department",
            "title": "Department",
            "icon": "company"
          },
          {
            "id": "master-salesman",
            "title": "Salesman",
            "icon": "user"
          },
          {
            "id": "master-customers",
            "title": "Customers",
            "icon": "user"
          },
          {
            "id": "master-suppliers",
            "title": "Suppliers",
            "icon": "truck"
          },
          {
            "id": "master-document-setup",
            "title": "Document Setup",
            "icon": "invoice"
          },
          {
            "id": "master-bank",
            "title": "Bank",
            "icon": "company"
          },
          {
            "id": "master-bank-details",
            "title": "Bank Details",
            "icon": "wallet"
          },
          {
            "id": "master-quarter",
            "title": "Quarter",
            "icon": "calendar"
          },
          {
            "id": "master-security-attachment",
            "title": "Security Attachment Master",
            "icon": "report"
          },
          {
            "id": "master-approval-workflow",
            "title": "Approval Workflow Setup",
            "icon": "check"
          }
        ]
      },
      {
        "id": "product-masters",
        "title": "Products",
        "icon": "box",
        "children": [
          {
            "id": "master-unit",
            "title": "Unit Master",
            "icon": "box"
          },
          {
            "id": "master-main-category",
            "title": "Main Category",
            "icon": "tag"
          },
          {
            "id": "master-sub-category",
            "title": "Sub Category",
            "icon": "tag"
          },
          {
            "id": "master-products",
            "title": "Products",
            "icon": "box"
          },
          {
            "id": "master-opening-stock",
            "title": "Opening Stock",
            "icon": "box"
          }
        ]
      },
      {
        "id": "finance-masters",
        "title": "Accounting & Finance Masters",
        "icon": "coins",
        "children": [
          {
            "id": "master-chart-of-accounts",
            "title": "Chart of Accounts",
            "icon": "coins"
          },
          {
            "id": "master-opening-balance",
            "title": "Opening Balance",
            "icon": "wallet"
          },
          {
            "id": "master-ledger-config",
            "title": "Ledger Transaction Config",
            "icon": "settings"
          },
          {
            "id": "master-account-control",
            "title": "Account Control",
            "icon": "settings"
          },
          {
            "id": "master-pay-mode",
            "title": "Pay Mode Master",
            "icon": "wallet"
          }
        ]
      }
    ]
  },
  {
    "id": "finance",
    "title": "Accounts & Finance",
    "icon": "coins",
    "children": [
      {
        "id": "finance-dashboard",
        "title": "Finance Dashboard",
        "icon": "grid"
      },
      {
        "id": "finance-day-book",
        "title": "Day Book",
        "icon": "report"
      },
      {
        "id": "finance-journal",
        "title": "Journal",
        "icon": "invoice"
      },
      {
        "id": "finance-bank-reconciliation",
        "title": "Bank Reconciliation",
        "icon": "check"
      },
      {
        "id": "finance-contra-log",
        "title": "Contra Log",
        "icon": "exchange"
      },
      {
        "id": "finance-cash-bank-receipt",
        "title": "Cash Bank Receipt",
        "icon": "wallet"
      },
      {
        "id": "finance-cash-bank-payments",
        "title": "Cash Bank Payments",
        "icon": "wallet"
      },
      {
        "id": "finance-statement-accounts",
        "title": "Statement of Accounts",
        "icon": "report"
      },
      {
        "id": "finance-outstanding-statement",
        "title": "Outstanding Statement",
        "icon": "report"
      },
      {
        "id": "finance-petty-cash",
        "title": "Petty Cash",
        "icon": "money"
      },
      {
        "id": "pdc",
        "title": "PDC List",
        "icon": "calendar",
        "children": [
          {
            "id": "finance-pdc-issued",
            "title": "PDC Issued",
            "icon": "wallet"
          },
          {
            "id": "finance-pdc-received",
            "title": "PDC Received",
            "icon": "wallet"
          }
        ]
      },
      {
        "id": "finance-payable-voucher",
        "title": "Payable Voucher / Credit Note",
        "icon": "invoice"
      },
      {
        "id": "finance-receivable-voucher",
        "title": "Receivable Voucher / Debit Note",
        "icon": "invoice"
      },
      {
        "id": "gst",
        "title": "GST Workbench",
        "icon": "report",
        "children": [
          {
            "id": "finance-gstn",
            "title": "GSTN",
            "icon": "report"
          },
          {
            "id": "finance-gstr1",
            "title": "GSTR1",
            "icon": "report"
          }
        ]
      },
      {
        "id": "finance-reports",
        "title": "Reports",
        "icon": "report",
        "children": [
          {
            "id": "finance-customer-ageing",
            "title": "Customer Ageing by - Days",
            "icon": "user"
          },
          {
            "id": "finance-supplier-ageing",
            "title": "Supplier Ageing - By Days",
            "icon": "truck"
          }
        ]
      }
    ]
  },
  {
    "id": "sales",
    "title": "Sales",
    "icon": "trend",
    "children": [
      {
        "id": "sales-dashboard",
        "title": "Sales Dashboard",
        "icon": "grid"
      },
      {
        "id": "sales-enquiry",
        "title": "Sales Enquiry",
        "icon": "invoice"
      },
      {
        "id": "sales-quotation",
        "title": "Quotation",
        "icon": "invoice"
      },
      {
        "id": "sales-orders",
        "title": "Orders",
        "icon": "cart"
      },
      {
        "id": "sales-invoice",
        "title": "Sales Invoice",
        "icon": "invoice"
      },
      {
        "id": "sales-return",
        "title": "Sales Return",
        "icon": "exchange"
      },
      {
        "id": "sales-delivery-note",
        "title": "Delivery Note",
        "icon": "truck"
      },
      {
        "id": "sales-delivery-return",
        "title": "Delivery Note Return",
        "icon": "truck"
      },
      {
        "id": "sales-invoice-register",
        "title": "Invoice Register",
        "icon": "report"
      },
      {
        "id": "sales-list",
        "title": "List",
        "icon": "report",
        "children": [
          {
            "id": "sales-pending-delivery",
            "title": "Pending Delivery Notes",
            "icon": "truck"
          },
          {
            "id": "sales-customer-evaluation",
            "title": "Customer Evaluation",
            "icon": "user"
          }
        ]
      },
      {
        "id": "sales-reports",
        "title": "Reports",
        "icon": "report",
        "children": [
          {
            "id": "sales-return-summary",
            "title": "Sales / Return Summary Report - Date wise",
            "icon": "trend"
          },
          {
            "id": "sales-pending-order",
            "title": "Pending Sales Order List",
            "icon": "cart"
          }
        ]
      }
    ]
  },
  {
    "id": "purchase",
    "title": "Purchase",
    "icon": "cart",
    "children": [
      {
        "id": "purchase-dashboard",
        "title": "Purchase Dashboard",
        "icon": "grid"
      },
      {
        "id": "purchase-ipc",
        "title": "IPC (Payment Certificate)",
        "icon": "invoice"
      },
      {
        "id": "purchase-material-release",
        "title": "Material Release Purchase Approval",
        "icon": "check"
      },
      {
        "id": "purchase-order",
        "title": "Purchase Order",
        "icon": "cart"
      },
      {
        "id": "purchase-security-gate-inward",
        "title": "Security Gate Inward",
        "icon": "truck"
      },
      {
        "id": "purchase-grn",
        "title": "Goods Received Note",
        "icon": "truck"
      },
      {
        "id": "purchase-invoice",
        "title": "Purchase Invoice",
        "icon": "invoice"
      },
      {
        "id": "purchase-costing",
        "title": "Purchase Costing",
        "icon": "coins"
      },
      {
        "id": "purchase-pending",
        "title": "Pending List",
        "icon": "report",
        "children": [
          {
            "id": "purchase-pending-pr-po",
            "title": "Pending PR → PO",
            "icon": "cart"
          },
          {
            "id": "purchase-pending-po-grn",
            "title": "Pending PO → GRN",
            "icon": "truck"
          },
          {
            "id": "purchase-pending-grn-pi",
            "title": "Pending GRN → PI",
            "icon": "invoice"
          }
        ]
      },
      {
        "id": "purchase-reports",
        "title": "Reports",
        "icon": "report",
        "children": [
          {
            "id": "purchase-reorder-comparison",
            "title": "Reorder Comparison Report",
            "icon": "box"
          },
          {
            "id": "purchase-grn-return-summary",
            "title": "GRN/Return Summary Report",
            "icon": "truck"
          },
          {
            "id": "purchase-pending-po-grn-report",
            "title": "Pending PO → GRN Report",
            "icon": "report"
          },
          {
            "id": "purchase-pending-invoice-report",
            "title": "Pending Purchase Invoice Report",
            "icon": "invoice"
          },
          {
            "id": "purchase-return-summary",
            "title": "Purchase / Return Summary Report",
            "icon": "report"
          }
        ]
      }
    ]
  },
  {
    "id": "inventory",
    "title": "Inventory",
    "icon": "box",
    "children": [
      {
        "id": "inventory-dashboard",
        "title": "Inventory Dashboard",
        "icon": "grid"
      },
      {
        "id": "inventory-material-request",
        "title": "Material Request",
        "icon": "cart"
      },
      {
        "id": "inventory-material-issue",
        "title": "Material Issue",
        "icon": "box"
      },
      {
        "id": "inventory-reports",
        "title": "Reports",
        "icon": "report",
        "children": [
          {
            "id": "inventory-stock-report",
            "title": "Stock Report",
            "icon": "box"
          },
          {
            "id": "inventory-stock-value",
            "title": "Stock Value Report",
            "icon": "coins"
          },
          {
            "id": "inventory-stock-value-supplier",
            "title": "Stock Value Report - Supplier",
            "icon": "truck"
          },
          {
            "id": "inventory-item-movement",
            "title": "Item Movement Report",
            "icon": "exchange"
          },
          {
            "id": "inventory-stock-ageing",
            "title": "Stock Ageing Report",
            "icon": "clock"
          }
        ]
      },
      {
        "id": "inventory-stock-adjustment",
        "title": "Stock Adjustment",
        "icon": "settings"
      }
    ]
  },
  {
    "id": "projects",
    "title": "Project Management",
    "icon": "layers",
    "children": [
      {
        "id": "projects-dashboard",
        "title": "Project Dashboard",
        "icon": "grid"
      },
      {
        "id": "projects-projects",
        "title": "Projects",
        "icon": "layers"
      },
      {
        "id": "projects-task-monitor",
        "title": "Task Monitor",
        "icon": "check"
      }
    ]
  },
  {
    "id": "management",
    "title": "Management",
    "icon": "wallet",
    "children": [
      {
        "id": "cash-flow",
        "title": "Cash Flow",
        "icon": "wallet"
      },
      {
        "id": "forecast-calendar",
        "title": "Calendar",
        "icon": "calendar"
      },
      {
        "id": "reports",
        "title": "Report Centre",
        "icon": "report"
      }
    ]
  },
  {
    "id": "administration",
    "title": "Administration",
    "icon": "settings",
    "children": [
      {
        "id": "administration",
        "title": "Administration Home",
        "icon": "grid"
      },
      {
        "id": "admin-config",
        "title": "Configuration",
        "icon": "settings",
        "children": [
          {
            "id": "admin-configuration",
            "title": "Configuration Options",
            "icon": "settings"
          }
        ]
      },
      {
        "id": "admin-ui",
        "title": "User Interface",
        "icon": "settings",
        "children": [
          {
            "id": "theme-selection",
            "title": "Theme Style Selection",
            "icon": "settings"
          }
        ]
      },
      {
        "id": "activity-reports",
        "title": "Activity Reports",
        "icon": "trend",
        "children": [
          {
            "id": "admin-activity-dashboard",
            "title": "Dashboard",
            "icon": "trend"
          },
          {
            "id": "admin-top-users",
            "title": "Top Users",
            "icon": "user"
          },
          {
            "id": "admin-error-log",
            "title": "Application Error Log",
            "icon": "warn"
          },
          {
            "id": "admin-page-performance",
            "title": "Page Performance",
            "icon": "trend"
          },
          {
            "id": "admin-page-views",
            "title": "Page Views",
            "icon": "report"
          }
        ]
      },
      {
        "id": "access-control",
        "title": "Access Control",
        "icon": "user",
        "children": [
          {
            "id": "admin-users",
            "title": "Users",
            "icon": "user"
          },
          {
            "id": "admin-access-control",
            "title": "Access Control",
            "icon": "check"
          },
          {
            "id": "admin-approval-settings",
            "title": "Approval Settings",
            "icon": "check"
          },
          {
            "id": "admin-quotation-templates",
            "title": "Quotation Templates",
            "icon": "invoice"
          },
          {
            "id": "admin-project",
            "title": "Project",
            "icon": "layers"
          },
          {
            "id": "admin-company-info",
            "title": "Company Info",
            "icon": "company"
          },
          {
            "id": "admin-signature",
            "title": "Signature",
            "icon": "user"
          }
        ]
      },
      {
        "id": "feedback",
        "title": "Feedback",
        "icon": "report",
        "children": [
          {
            "id": "admin-user-feedback",
            "title": "User Feedback",
            "icon": "report"
          }
        ]
      }
    ]
  }
];
const PAGE_CATALOG = {
  "index": {
    "id": "index",
    "title": "Global Overview",
    "module": "overview",
    "kind": "dashboard",
    "icon": "grid",
    "breadcrumbs": [
      "Global Overview"
    ]
  },
  "master-branch": {
    "id": "master-branch",
    "title": "Branch",
    "module": "masters",
    "kind": "register",
    "icon": "branch",
    "source": "branch",
    "breadcrumbs": [
      "Masters",
      "General",
      "Branch"
    ]
  },
  "master-department": {
    "id": "master-department",
    "title": "Department",
    "module": "masters",
    "kind": "register",
    "icon": "company",
    "source": "department",
    "breadcrumbs": [
      "Masters",
      "General",
      "Department"
    ]
  },
  "master-salesman": {
    "id": "master-salesman",
    "title": "Salesman",
    "module": "masters",
    "kind": "register",
    "icon": "user",
    "source": "salesman",
    "breadcrumbs": [
      "Masters",
      "General",
      "Salesman"
    ]
  },
  "master-customers": {
    "id": "master-customers",
    "title": "Customers",
    "module": "masters",
    "kind": "register",
    "icon": "user",
    "source": "customers",
    "breadcrumbs": [
      "Masters",
      "General",
      "Customers"
    ]
  },
  "master-suppliers": {
    "id": "master-suppliers",
    "title": "Suppliers",
    "module": "masters",
    "kind": "register",
    "icon": "truck",
    "source": "suppliers",
    "breadcrumbs": [
      "Masters",
      "General",
      "Suppliers"
    ]
  },
  "master-document-setup": {
    "id": "master-document-setup",
    "title": "Document Setup",
    "module": "masters",
    "kind": "register",
    "icon": "invoice",
    "source": "document-setup",
    "breadcrumbs": [
      "Masters",
      "General",
      "Document Setup"
    ]
  },
  "master-bank": {
    "id": "master-bank",
    "title": "Bank",
    "module": "masters",
    "kind": "register",
    "icon": "company",
    "source": "bank",
    "breadcrumbs": [
      "Masters",
      "General",
      "Bank"
    ]
  },
  "master-bank-details": {
    "id": "master-bank-details",
    "title": "Bank Details",
    "module": "masters",
    "kind": "register",
    "icon": "wallet",
    "source": "bank-details",
    "breadcrumbs": [
      "Masters",
      "General",
      "Bank Details"
    ]
  },
  "master-quarter": {
    "id": "master-quarter",
    "title": "Quarter",
    "module": "masters",
    "kind": "register",
    "icon": "calendar",
    "source": "quarter",
    "breadcrumbs": [
      "Masters",
      "General",
      "Quarter"
    ]
  },
  "master-security-attachment": {
    "id": "master-security-attachment",
    "title": "Security Attachment Master",
    "module": "masters",
    "kind": "register",
    "icon": "report",
    "source": "security-attachment",
    "breadcrumbs": [
      "Masters",
      "General",
      "Security Attachment Master"
    ]
  },
  "master-approval-workflow": {
    "id": "master-approval-workflow",
    "title": "Approval Workflow Setup",
    "module": "masters",
    "kind": "register",
    "icon": "check",
    "source": "approval-workflow",
    "breadcrumbs": [
      "Masters",
      "General",
      "Approval Workflow Setup"
    ]
  },
  "master-unit": {
    "id": "master-unit",
    "title": "Unit Master",
    "module": "masters",
    "kind": "register",
    "icon": "box",
    "source": "unit",
    "breadcrumbs": [
      "Masters",
      "Products",
      "Unit Master"
    ]
  },
  "master-main-category": {
    "id": "master-main-category",
    "title": "Main Category",
    "module": "masters",
    "kind": "register",
    "icon": "tag",
    "source": "main-category",
    "breadcrumbs": [
      "Masters",
      "Products",
      "Main Category"
    ]
  },
  "master-sub-category": {
    "id": "master-sub-category",
    "title": "Sub Category",
    "module": "masters",
    "kind": "register",
    "icon": "tag",
    "source": "sub-category",
    "breadcrumbs": [
      "Masters",
      "Products",
      "Sub Category"
    ]
  },
  "master-products": {
    "id": "master-products",
    "title": "Products",
    "module": "masters",
    "kind": "register",
    "icon": "box",
    "source": "products",
    "breadcrumbs": [
      "Masters",
      "Products",
      "Products"
    ]
  },
  "master-opening-stock": {
    "id": "master-opening-stock",
    "title": "Opening Stock",
    "module": "masters",
    "kind": "register",
    "icon": "box",
    "source": "opening-stock",
    "breadcrumbs": [
      "Masters",
      "Products",
      "Opening Stock"
    ]
  },
  "master-chart-of-accounts": {
    "id": "master-chart-of-accounts",
    "title": "Chart of Accounts",
    "module": "masters",
    "kind": "register",
    "icon": "coins",
    "source": "chart-of-accounts",
    "breadcrumbs": [
      "Masters",
      "Accounting & Finance Masters",
      "Chart of Accounts"
    ]
  },
  "master-opening-balance": {
    "id": "master-opening-balance",
    "title": "Opening Balance",
    "module": "masters",
    "kind": "register",
    "icon": "wallet",
    "source": "opening-balance",
    "breadcrumbs": [
      "Masters",
      "Accounting & Finance Masters",
      "Opening Balance"
    ]
  },
  "master-ledger-config": {
    "id": "master-ledger-config",
    "title": "Ledger Transaction Config",
    "module": "masters",
    "kind": "register",
    "icon": "settings",
    "source": "ledger-config",
    "breadcrumbs": [
      "Masters",
      "Accounting & Finance Masters",
      "Ledger Transaction Config"
    ]
  },
  "master-account-control": {
    "id": "master-account-control",
    "title": "Account Control",
    "module": "masters",
    "kind": "register",
    "icon": "settings",
    "source": "account-control",
    "breadcrumbs": [
      "Masters",
      "Accounting & Finance Masters",
      "Account Control"
    ]
  },
  "master-pay-mode": {
    "id": "master-pay-mode",
    "title": "Pay Mode Master",
    "module": "masters",
    "kind": "register",
    "icon": "wallet",
    "source": "pay-mode",
    "breadcrumbs": [
      "Masters",
      "Accounting & Finance Masters",
      "Pay Mode Master"
    ]
  },
  "finance-dashboard": {
    "id": "finance-dashboard",
    "title": "Finance Dashboard",
    "module": "finance",
    "kind": "dashboard",
    "icon": "grid",
    "breadcrumbs": [
      "Accounts & Finance",
      "Finance Dashboard"
    ]
  },
  "finance-day-book": {
    "id": "finance-day-book",
    "title": "Day Book",
    "module": "finance",
    "kind": "register",
    "icon": "report",
    "source": "daybook",
    "breadcrumbs": [
      "Accounts & Finance",
      "Day Book"
    ]
  },
  "finance-journal": {
    "id": "finance-journal",
    "title": "Journal",
    "module": "finance",
    "kind": "register",
    "icon": "invoice",
    "source": "journal",
    "breadcrumbs": [
      "Accounts & Finance",
      "Journal"
    ]
  },
  "finance-bank-reconciliation": {
    "id": "finance-bank-reconciliation",
    "title": "Bank Reconciliation",
    "module": "finance",
    "kind": "report",
    "icon": "check",
    "source": "bank-reconciliation",
    "breadcrumbs": [
      "Accounts & Finance",
      "Bank Reconciliation"
    ]
  },
  "finance-contra-log": {
    "id": "finance-contra-log",
    "title": "Contra Log",
    "module": "finance",
    "kind": "register",
    "icon": "exchange",
    "source": "contra",
    "breadcrumbs": [
      "Accounts & Finance",
      "Contra Log"
    ]
  },
  "finance-cash-bank-receipt": {
    "id": "finance-cash-bank-receipt",
    "title": "Cash Bank Receipt",
    "module": "finance",
    "kind": "register",
    "icon": "wallet",
    "source": "receipt",
    "breadcrumbs": [
      "Accounts & Finance",
      "Cash Bank Receipt"
    ]
  },
  "finance-cash-bank-payments": {
    "id": "finance-cash-bank-payments",
    "title": "Cash Bank Payments",
    "module": "finance",
    "kind": "register",
    "icon": "wallet",
    "source": "payment",
    "breadcrumbs": [
      "Accounts & Finance",
      "Cash Bank Payments"
    ]
  },
  "finance-statement-accounts": {
    "id": "finance-statement-accounts",
    "title": "Statement of Accounts",
    "module": "finance",
    "kind": "report",
    "icon": "report",
    "source": "statement",
    "breadcrumbs": [
      "Accounts & Finance",
      "Statement of Accounts"
    ]
  },
  "finance-outstanding-statement": {
    "id": "finance-outstanding-statement",
    "title": "Outstanding Statement",
    "module": "finance",
    "kind": "report",
    "icon": "report",
    "source": "outstanding",
    "breadcrumbs": [
      "Accounts & Finance",
      "Outstanding Statement"
    ]
  },
  "finance-petty-cash": {
    "id": "finance-petty-cash",
    "title": "Petty Cash",
    "module": "finance",
    "kind": "register",
    "icon": "money",
    "source": "petty-cash",
    "breadcrumbs": [
      "Accounts & Finance",
      "Petty Cash"
    ]
  },
  "finance-pdc-issued": {
    "id": "finance-pdc-issued",
    "title": "PDC Issued",
    "module": "finance",
    "kind": "register",
    "icon": "wallet",
    "source": "pdc-issued",
    "breadcrumbs": [
      "Accounts & Finance",
      "PDC List",
      "PDC Issued"
    ]
  },
  "finance-pdc-received": {
    "id": "finance-pdc-received",
    "title": "PDC Received",
    "module": "finance",
    "kind": "register",
    "icon": "wallet",
    "source": "pdc-received",
    "breadcrumbs": [
      "Accounts & Finance",
      "PDC List",
      "PDC Received"
    ]
  },
  "finance-payable-voucher": {
    "id": "finance-payable-voucher",
    "title": "Payable Voucher / Credit Note",
    "module": "finance",
    "kind": "register",
    "icon": "invoice",
    "source": "payable-voucher",
    "breadcrumbs": [
      "Accounts & Finance",
      "Payable Voucher / Credit Note"
    ]
  },
  "finance-receivable-voucher": {
    "id": "finance-receivable-voucher",
    "title": "Receivable Voucher / Debit Note",
    "module": "finance",
    "kind": "register",
    "icon": "invoice",
    "source": "receivable-voucher",
    "breadcrumbs": [
      "Accounts & Finance",
      "Receivable Voucher / Debit Note"
    ]
  },
  "finance-gstn": {
    "id": "finance-gstn",
    "title": "GSTN",
    "module": "finance",
    "kind": "report",
    "icon": "report",
    "source": "gstn",
    "breadcrumbs": [
      "Accounts & Finance",
      "GST Workbench",
      "GSTN"
    ]
  },
  "finance-gstr1": {
    "id": "finance-gstr1",
    "title": "GSTR1",
    "module": "finance",
    "kind": "report",
    "icon": "report",
    "source": "gstr1",
    "breadcrumbs": [
      "Accounts & Finance",
      "GST Workbench",
      "GSTR1"
    ]
  },
  "finance-customer-ageing": {
    "id": "finance-customer-ageing",
    "title": "Customer Ageing by - Days",
    "module": "finance",
    "kind": "report",
    "icon": "user",
    "source": "ar",
    "breadcrumbs": [
      "Accounts & Finance",
      "Reports",
      "Customer Ageing by - Days"
    ]
  },
  "finance-supplier-ageing": {
    "id": "finance-supplier-ageing",
    "title": "Supplier Ageing - By Days",
    "module": "finance",
    "kind": "report",
    "icon": "truck",
    "source": "ap",
    "breadcrumbs": [
      "Accounts & Finance",
      "Reports",
      "Supplier Ageing - By Days"
    ]
  },
  "sales-dashboard": {
    "id": "sales-dashboard",
    "title": "Sales Dashboard",
    "module": "sales",
    "kind": "dashboard",
    "icon": "grid",
    "breadcrumbs": [
      "Sales",
      "Sales Dashboard"
    ]
  },
  "sales-enquiry": {
    "id": "sales-enquiry",
    "title": "Sales Enquiry",
    "module": "sales",
    "kind": "register",
    "icon": "invoice",
    "source": "orders:Enquiries",
    "breadcrumbs": [
      "Sales",
      "Sales Enquiry"
    ]
  },
  "sales-quotation": {
    "id": "sales-quotation",
    "title": "Quotation",
    "module": "sales",
    "kind": "register",
    "icon": "invoice",
    "source": "orders:Quotations",
    "breadcrumbs": [
      "Sales",
      "Quotation"
    ]
  },
  "sales-orders": {
    "id": "sales-orders",
    "title": "Orders",
    "module": "sales",
    "kind": "register",
    "icon": "cart",
    "source": "orders:Orders",
    "breadcrumbs": [
      "Sales",
      "Orders"
    ]
  },
  "sales-invoice": {
    "id": "sales-invoice",
    "title": "Sales Invoice",
    "module": "sales",
    "kind": "register",
    "icon": "invoice",
    "source": "invoices:Invoiced",
    "breadcrumbs": [
      "Sales",
      "Sales Invoice"
    ]
  },
  "sales-return": {
    "id": "sales-return",
    "title": "Sales Return",
    "module": "sales",
    "kind": "register",
    "icon": "exchange",
    "source": "sales-return",
    "breadcrumbs": [
      "Sales",
      "Sales Return"
    ]
  },
  "sales-delivery-note": {
    "id": "sales-delivery-note",
    "title": "Delivery Note",
    "module": "sales",
    "kind": "register",
    "icon": "truck",
    "source": "delivery-note",
    "breadcrumbs": [
      "Sales",
      "Delivery Note"
    ]
  },
  "sales-delivery-return": {
    "id": "sales-delivery-return",
    "title": "Delivery Note Return",
    "module": "sales",
    "kind": "register",
    "icon": "truck",
    "source": "delivery-return",
    "breadcrumbs": [
      "Sales",
      "Delivery Note Return"
    ]
  },
  "sales-invoice-register": {
    "id": "sales-invoice-register",
    "title": "Invoice Register",
    "module": "sales",
    "kind": "report",
    "icon": "report",
    "source": "invoices:Invoiced",
    "breadcrumbs": [
      "Sales",
      "Invoice Register"
    ]
  },
  "sales-pending-delivery": {
    "id": "sales-pending-delivery",
    "title": "Pending Delivery Notes",
    "module": "sales",
    "kind": "report",
    "icon": "truck",
    "source": "pending-delivery-note",
    "breadcrumbs": [
      "Sales",
      "List",
      "Pending Delivery Notes"
    ]
  },
  "sales-customer-evaluation": {
    "id": "sales-customer-evaluation",
    "title": "Customer Evaluation",
    "module": "sales",
    "kind": "report",
    "icon": "user",
    "source": "customer-evaluation",
    "breadcrumbs": [
      "Sales",
      "List",
      "Customer Evaluation"
    ]
  },
  "sales-return-summary": {
    "id": "sales-return-summary",
    "title": "Sales / Return Summary Report - Date wise",
    "module": "sales",
    "kind": "report",
    "icon": "trend",
    "source": "sales-return-summary",
    "breadcrumbs": [
      "Sales",
      "Reports",
      "Sales / Return Summary Report - Date wise"
    ]
  },
  "sales-pending-order": {
    "id": "sales-pending-order",
    "title": "Pending Sales Order List",
    "module": "sales",
    "kind": "report",
    "icon": "cart",
    "source": "orders:Non-executed",
    "breadcrumbs": [
      "Sales",
      "Reports",
      "Pending Sales Order List"
    ]
  },
  "purchase-dashboard": {
    "id": "purchase-dashboard",
    "title": "Purchase Dashboard",
    "module": "purchase",
    "kind": "dashboard",
    "icon": "grid",
    "breadcrumbs": [
      "Purchase",
      "Purchase Dashboard"
    ]
  },
  "purchase-ipc": {
    "id": "purchase-ipc",
    "title": "IPC (Payment Certificate)",
    "module": "purchase",
    "kind": "register",
    "icon": "invoice",
    "source": "ipc",
    "breadcrumbs": [
      "Purchase",
      "IPC (Payment Certificate)"
    ]
  },
  "purchase-material-release": {
    "id": "purchase-material-release",
    "title": "Material Release Purchase Approval",
    "module": "purchase",
    "kind": "register",
    "icon": "check",
    "source": "purchase:Awaiting approval",
    "breadcrumbs": [
      "Purchase",
      "Material Release Purchase Approval"
    ]
  },
  "purchase-order": {
    "id": "purchase-order",
    "title": "Purchase Order",
    "module": "purchase",
    "kind": "register",
    "icon": "cart",
    "source": "purchase:Purchase orders",
    "breadcrumbs": [
      "Purchase",
      "Purchase Order"
    ]
  },
  "purchase-security-gate-inward": {
    "id": "purchase-security-gate-inward",
    "title": "Security Gate Inward",
    "module": "purchase",
    "kind": "register",
    "icon": "truck",
    "source": "gate-inward",
    "breadcrumbs": [
      "Purchase",
      "Security Gate Inward"
    ]
  },
  "purchase-grn": {
    "id": "purchase-grn",
    "title": "Goods Received Note",
    "module": "purchase",
    "kind": "register",
    "icon": "truck",
    "source": "purchase:Received",
    "breadcrumbs": [
      "Purchase",
      "Goods Received Note"
    ]
  },
  "purchase-invoice": {
    "id": "purchase-invoice",
    "title": "Purchase Invoice",
    "module": "purchase",
    "kind": "register",
    "icon": "invoice",
    "source": "purchase:Purchase invoices",
    "breadcrumbs": [
      "Purchase",
      "Purchase Invoice"
    ]
  },
  "purchase-costing": {
    "id": "purchase-costing",
    "title": "Purchase Costing",
    "module": "purchase",
    "kind": "register",
    "icon": "coins",
    "source": "purchase-costing",
    "breadcrumbs": [
      "Purchase",
      "Purchase Costing"
    ]
  },
  "purchase-pending-pr-po": {
    "id": "purchase-pending-pr-po",
    "title": "Pending PR → PO",
    "module": "purchase",
    "kind": "report",
    "icon": "cart",
    "source": "purchase:Purchase requisitions",
    "breadcrumbs": [
      "Purchase",
      "Pending List",
      "Pending PR → PO"
    ]
  },
  "purchase-pending-po-grn": {
    "id": "purchase-pending-po-grn",
    "title": "Pending PO → GRN",
    "module": "purchase",
    "kind": "report",
    "icon": "truck",
    "source": "purchase:Pending delivery",
    "breadcrumbs": [
      "Purchase",
      "Pending List",
      "Pending PO → GRN"
    ]
  },
  "purchase-pending-grn-pi": {
    "id": "purchase-pending-grn-pi",
    "title": "Pending GRN → PI",
    "module": "purchase",
    "kind": "report",
    "icon": "invoice",
    "source": "pending-grn-pi",
    "breadcrumbs": [
      "Purchase",
      "Pending List",
      "Pending GRN → PI"
    ]
  },
  "purchase-reorder-comparison": {
    "id": "purchase-reorder-comparison",
    "title": "Reorder Comparison Report",
    "module": "purchase",
    "kind": "report",
    "icon": "box",
    "source": "reorder",
    "breadcrumbs": [
      "Purchase",
      "Reports",
      "Reorder Comparison Report"
    ]
  },
  "purchase-grn-return-summary": {
    "id": "purchase-grn-return-summary",
    "title": "GRN/Return Summary Report",
    "module": "purchase",
    "kind": "report",
    "icon": "truck",
    "source": "grn-return-summary",
    "breadcrumbs": [
      "Purchase",
      "Reports",
      "GRN/Return Summary Report"
    ]
  },
  "purchase-pending-po-grn-report": {
    "id": "purchase-pending-po-grn-report",
    "title": "Pending PO → GRN Report",
    "module": "purchase",
    "kind": "report",
    "icon": "report",
    "source": "purchase:Pending delivery",
    "breadcrumbs": [
      "Purchase",
      "Reports",
      "Pending PO → GRN Report"
    ]
  },
  "purchase-pending-invoice-report": {
    "id": "purchase-pending-invoice-report",
    "title": "Pending Purchase Invoice Report",
    "module": "purchase",
    "kind": "report",
    "icon": "invoice",
    "source": "pending-grn-pi",
    "breadcrumbs": [
      "Purchase",
      "Reports",
      "Pending Purchase Invoice Report"
    ]
  },
  "purchase-return-summary": {
    "id": "purchase-return-summary",
    "title": "Purchase / Return Summary Report",
    "module": "purchase",
    "kind": "report",
    "icon": "report",
    "source": "purchase-return-summary",
    "breadcrumbs": [
      "Purchase",
      "Reports",
      "Purchase / Return Summary Report"
    ]
  },
  "inventory-dashboard": {
    "id": "inventory-dashboard",
    "title": "Inventory Dashboard",
    "module": "inventory",
    "kind": "dashboard",
    "icon": "grid",
    "breadcrumbs": [
      "Inventory",
      "Inventory Dashboard"
    ]
  },
  "inventory-material-request": {
    "id": "inventory-material-request",
    "title": "Material Request",
    "module": "inventory",
    "kind": "register",
    "icon": "cart",
    "source": "material-request",
    "breadcrumbs": [
      "Inventory",
      "Material Request"
    ]
  },
  "inventory-material-issue": {
    "id": "inventory-material-issue",
    "title": "Material Issue",
    "module": "inventory",
    "kind": "register",
    "icon": "box",
    "source": "material-issue",
    "breadcrumbs": [
      "Inventory",
      "Material Issue"
    ]
  },
  "inventory-stock-report": {
    "id": "inventory-stock-report",
    "title": "Stock Report",
    "module": "inventory",
    "kind": "report",
    "icon": "box",
    "source": "stock",
    "breadcrumbs": [
      "Inventory",
      "Reports",
      "Stock Report"
    ]
  },
  "inventory-stock-value": {
    "id": "inventory-stock-value",
    "title": "Stock Value Report",
    "module": "inventory",
    "kind": "report",
    "icon": "coins",
    "source": "stock",
    "breadcrumbs": [
      "Inventory",
      "Reports",
      "Stock Value Report"
    ]
  },
  "inventory-stock-value-supplier": {
    "id": "inventory-stock-value-supplier",
    "title": "Stock Value Report - Supplier",
    "module": "inventory",
    "kind": "report",
    "icon": "truck",
    "source": "stock-supplier",
    "breadcrumbs": [
      "Inventory",
      "Reports",
      "Stock Value Report - Supplier"
    ]
  },
  "inventory-item-movement": {
    "id": "inventory-item-movement",
    "title": "Item Movement Report",
    "module": "inventory",
    "kind": "report",
    "icon": "exchange",
    "source": "item-movement",
    "breadcrumbs": [
      "Inventory",
      "Reports",
      "Item Movement Report"
    ]
  },
  "inventory-stock-ageing": {
    "id": "inventory-stock-ageing",
    "title": "Stock Ageing Report",
    "module": "inventory",
    "kind": "report",
    "icon": "clock",
    "source": "stock-age",
    "breadcrumbs": [
      "Inventory",
      "Reports",
      "Stock Ageing Report"
    ]
  },
  "inventory-stock-adjustment": {
    "id": "inventory-stock-adjustment",
    "title": "Stock Adjustment",
    "module": "inventory",
    "kind": "register",
    "icon": "settings",
    "source": "stock-adjustment",
    "breadcrumbs": [
      "Inventory",
      "Stock Adjustment"
    ]
  },
  "projects-dashboard": {
    "id": "projects-dashboard",
    "title": "Project Dashboard",
    "module": "projects",
    "kind": "dashboard",
    "icon": "grid",
    "breadcrumbs": [
      "Project Management",
      "Project Dashboard"
    ]
  },
  "projects-projects": {
    "id": "projects-projects",
    "title": "Projects",
    "module": "projects",
    "kind": "register",
    "icon": "layers",
    "source": "projects",
    "breadcrumbs": [
      "Project Management",
      "Projects"
    ]
  },
  "projects-task-monitor": {
    "id": "projects-task-monitor",
    "title": "Task Monitor",
    "module": "projects",
    "kind": "register",
    "icon": "check",
    "source": "tasks",
    "breadcrumbs": [
      "Project Management",
      "Task Monitor"
    ]
  },
  "cash-flow": {
    "id": "cash-flow",
    "title": "Cash Flow",
    "module": "cash",
    "kind": "dashboard",
    "icon": "wallet",
    "breadcrumbs": [
      "Management",
      "Cash Flow"
    ]
  },
  "forecast-calendar": {
    "id": "forecast-calendar",
    "title": "Calendar",
    "module": "calendar",
    "kind": "dashboard",
    "icon": "calendar",
    "breadcrumbs": [
      "Management",
      "Calendar"
    ]
  },
  "reports": {
    "id": "reports",
    "title": "Report Centre",
    "module": "reports",
    "kind": "dashboard",
    "icon": "report",
    "breadcrumbs": [
      "Management",
      "Report Centre"
    ]
  },
  "administration": {
    "id": "administration",
    "title": "Administration Home",
    "module": "admin",
    "kind": "admin",
    "icon": "grid",
    "source": "admin-home",
    "breadcrumbs": [
      "Administration",
      "Administration Home"
    ]
  },
  "admin-configuration": {
    "id": "admin-configuration",
    "title": "Configuration Options",
    "module": "admin",
    "kind": "register",
    "icon": "settings",
    "source": "configuration",
    "breadcrumbs": [
      "Administration",
      "Configuration",
      "Configuration Options"
    ]
  },
  "theme-selection": {
    "id": "theme-selection",
    "title": "Theme Style Selection",
    "module": "admin",
    "kind": "themes",
    "icon": "settings",
    "source": "themes",
    "breadcrumbs": [
      "Administration",
      "User Interface",
      "Theme Style Selection"
    ]
  },
  "admin-activity-dashboard": {
    "id": "admin-activity-dashboard",
    "title": "Dashboard",
    "module": "admin",
    "kind": "report",
    "icon": "trend",
    "source": "activity-dashboard",
    "breadcrumbs": [
      "Administration",
      "Activity Reports",
      "Dashboard"
    ]
  },
  "admin-top-users": {
    "id": "admin-top-users",
    "title": "Top Users",
    "module": "admin",
    "kind": "report",
    "icon": "user",
    "source": "top-users",
    "breadcrumbs": [
      "Administration",
      "Activity Reports",
      "Top Users"
    ]
  },
  "admin-error-log": {
    "id": "admin-error-log",
    "title": "Application Error Log",
    "module": "admin",
    "kind": "report",
    "icon": "warn",
    "source": "error-log",
    "breadcrumbs": [
      "Administration",
      "Activity Reports",
      "Application Error Log"
    ]
  },
  "admin-page-performance": {
    "id": "admin-page-performance",
    "title": "Page Performance",
    "module": "admin",
    "kind": "report",
    "icon": "trend",
    "source": "page-performance",
    "breadcrumbs": [
      "Administration",
      "Activity Reports",
      "Page Performance"
    ]
  },
  "admin-page-views": {
    "id": "admin-page-views",
    "title": "Page Views",
    "module": "admin",
    "kind": "report",
    "icon": "report",
    "source": "page-views",
    "breadcrumbs": [
      "Administration",
      "Activity Reports",
      "Page Views"
    ]
  },
  "admin-users": {
    "id": "admin-users",
    "title": "Users",
    "module": "admin",
    "kind": "register",
    "icon": "user",
    "source": "users",
    "breadcrumbs": [
      "Administration",
      "Access Control",
      "Users"
    ]
  },
  "admin-access-control": {
    "id": "admin-access-control",
    "title": "Access Control",
    "module": "admin",
    "kind": "register",
    "icon": "check",
    "source": "access-control",
    "breadcrumbs": [
      "Administration",
      "Access Control",
      "Access Control"
    ]
  },
  "admin-approval-settings": {
    "id": "admin-approval-settings",
    "title": "Approval Settings",
    "module": "admin",
    "kind": "register",
    "icon": "check",
    "source": "approval-settings",
    "breadcrumbs": [
      "Administration",
      "Access Control",
      "Approval Settings"
    ]
  },
  "admin-quotation-templates": {
    "id": "admin-quotation-templates",
    "title": "Quotation Templates",
    "module": "admin",
    "kind": "register",
    "icon": "invoice",
    "source": "quotation-templates",
    "breadcrumbs": [
      "Administration",
      "Access Control",
      "Quotation Templates"
    ]
  },
  "admin-project": {
    "id": "admin-project",
    "title": "Project",
    "module": "admin",
    "kind": "register",
    "icon": "layers",
    "source": "project-config",
    "breadcrumbs": [
      "Administration",
      "Access Control",
      "Project"
    ]
  },
  "admin-company-info": {
    "id": "admin-company-info",
    "title": "Company Info",
    "module": "admin",
    "kind": "register",
    "icon": "company",
    "source": "company-info",
    "breadcrumbs": [
      "Administration",
      "Access Control",
      "Company Info"
    ]
  },
  "admin-signature": {
    "id": "admin-signature",
    "title": "Signature",
    "module": "admin",
    "kind": "register",
    "icon": "user",
    "source": "signature",
    "breadcrumbs": [
      "Administration",
      "Access Control",
      "Signature"
    ]
  },
  "admin-user-feedback": {
    "id": "admin-user-feedback",
    "title": "User Feedback",
    "module": "admin",
    "kind": "register",
    "icon": "report",
    "source": "user-feedback",
    "breadcrumbs": [
      "Administration",
      "Feedback",
      "User Feedback"
    ]
  },
  "my-actions": {
    "id": "my-actions",
    "title": "My Actions",
    "module": "workspace",
    "kind": "actions",
    "icon": "check",
    "source": "actions",
    "breadcrumbs": [
      "Workspace",
      "My Actions"
    ]
  },
  "shortcuts": {
    "id": "shortcuts",
    "title": "Short key List",
    "module": "workspace",
    "kind": "shortcuts",
    "icon": "search",
    "source": "shortcuts",
    "breadcrumbs": [
      "Workspace",
      "Short key List"
    ]
  },
  "notifications": {
    "id": "notifications",
    "title": "Notifications",
    "module": "workspace",
    "kind": "notifications",
    "icon": "bell",
    "source": "notifications",
    "breadcrumbs": [
      "Workspace",
      "Notifications"
    ]
  },
  "profile": {
    "id": "profile",
    "title": "My Profile",
    "module": "workspace",
    "kind": "profile",
    "icon": "user",
    "source": "profile",
    "breadcrumbs": [
      "Workspace",
      "My Profile"
    ]
  },
  "preferences": {
    "id": "preferences",
    "title": "My Preferences",
    "module": "workspace",
    "kind": "preferences",
    "icon": "settings",
    "source": "preferences",
    "breadcrumbs": [
      "Workspace",
      "My Preferences"
    ]
  },
  "help": {
    "id": "help",
    "title": "Help & Feedback",
    "module": "workspace",
    "kind": "help",
    "icon": "info",
    "source": "help",
    "breadcrumbs": [
      "Workspace",
      "Help & Feedback"
    ]
  }
};
const UTILITY_PAGES = [
  {
    "id": "my-actions",
    "title": "My Actions",
    "icon": "check"
  },
  {
    "id": "shortcuts",
    "title": "Short key List",
    "icon": "search"
  },
  {
    "id": "notifications",
    "title": "Notifications",
    "icon": "bell"
  },
  {
    "id": "profile",
    "title": "My Profile",
    "icon": "user"
  },
  {
    "id": "preferences",
    "title": "My Preferences",
    "icon": "settings"
  },
  {
    "id": "help",
    "title": "Help & Feedback",
    "icon": "info"
  }
];
