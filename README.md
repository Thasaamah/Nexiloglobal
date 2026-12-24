# Nexilo ERP — Enterprise Dashboard V2

This source package extends the approved global management dashboard with an enterprise navigation and account shell. Every destination is a separate physical HTML document. No build or internet dependency is required for the interface.

## Open the prototype

Extract the whole ZIP, keeping the directory structure intact. Open `index.html` in a modern browser.

For consistent local preference persistence and demo-record editing across pages, serve the extracted directory over HTTP (recommended):

```bash
cd Nexilo_ERP_Enterprise_Dashboard_V2
python3 -m http.server 8000
```

Visit http://localhost:8000/ in the browser. Stop the server with Ctrl+C when finished. Any ordinary static web server can also host this package.

## Main pages and interactions

- `index.html` — Global Overview, country/company/branch/date/currency filters, sales and invoice summaries, ageing, inventory, targets, profit and loss, cash-flow and forecast calendar.
- `finance-dashboard.html`, `sales-dashboard.html`, `purchase-dashboard.html`, `inventory-dashboard.html`, `projects-dashboard.html` — module-specific dashboards.
- Individual transaction, master and report HTML files — all menu items from the supplied ERP screenshots are represented in the navigation.
- `theme-selection.html`, `profile.html`, `preferences.html` — personal appearance, profile and workspace settings.
- `cash-flow.html`, `forecast-calendar.html`, `reports.html` — management reporting.
- `administration.html` and individual admin screens — settings, users and access control, activity, feedback.
- Click a module name to open its dashboard; click its chevron to expand the menu. Use the header menu button to collapse the navigation rail. Search pages from the header or sidebar.
- Dashboard regions and records include drill-down dialogs, searchable detailed registers and CSV export. Editable sample registers support local-only record changes.

## Scope and currencies

Qatar: Everprint, Nexilo and Thasaamah Qatar (QAR). UAE: Thasaamah UAE (AED). India: Cloudnate and Thasaamah Pvt Ltd (INR). The consolidated view converts sample amounts into a selected reporting currency. Exchange rates are illustrative constants for this prototype, not live rates.

## Maintain individual pages

The package includes 106 HTML pages. To revise a single screen, edit its corresponding HTML file. Each file declares its own PAGE descriptor and contains an empty `<template id="page-custom"></template>` where page-specific markup can be inserted. A populated template replaces that page's standard renderer. Keep the shared shell markup and script order intact unless intentionally changing them.

Shared code:

| File | Responsibility |
|---|---|
| assets/css/dashboard.css | Approved dashboard styles and chart layout |
| assets/css/enterprise.css | Enterprise shell, themes, responsive layout and register styling |
| assets/js/dashboard.js | Dashboard datasets, filter calculations, visualization and detailed reports |
| assets/js/navigation.js | Complete menu tree and page catalog |
| assets/js/registers.js | Transaction/master/report schema, sample records and forms |
| assets/js/shell.js | Shared header, sidebar, page routing, appearance, profile and utilities |

`generate_pages.py` is the original scaffold generator. It is not required to run or deploy the application. Running it regenerates the initial HTML templates and navigation catalog, so back up customized pages first.

## Brand and appearance

Uses the supplied Nexilo artwork as the logo source. The default Poppins font is a visual approximation of the original ERP screenshot typography; the exact original font cannot be determined from screenshots alone. An alternative Inter font and four light theme palettes are available. Both typefaces are bundled locally under their supplied open-font licenses. Personal settings are stored in browser localStorage.

## Integration notes

This is a front-end prototype. Dashboard data, register rows, exchange rates, administration and identity information are illustrative. Profile/theme changes and editable records are local demo functionality, not production identity, authorization, finance posting, approval, or database operations. A production implementation must replace sample datasets with authorized ERP/Oracle APEX data services and implement server-side access and validation.

## Validation

Run `node validate.js` from the extracted folder to check the complete menu tree, every physical page, standard renderer output, CSV data, the dashboard report links and the core reporting totals and currency scope. Automated checks passed for all 106 pages, 89 register/report screens and 578 report links. A visual browser regression check was not available for this revision.
