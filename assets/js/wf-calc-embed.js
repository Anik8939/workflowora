/* WorkFlowora — Shared Live Embedded Calculator Engine for Guide Pages */
(function () {
  window.GLOBAL_CURRENCY = window.GLOBAL_CURRENCY || '$';
  var EMBED_TEMPLATES = {"loan": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-loan\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🏦 High Demand</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Loan &amp; Mortgage EMI Calculator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Exact reducing-balance formula: EMI = P × r × (1+r)^n / ((1+r)^n − 1) with extra-principal payoff simulation.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('loan')\" oninput=\"calcRealWorkspace('loan')\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"loan-p\">Loan Principal Amount</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"loan-p\" min=\"100\" step=\"1000\" type=\"number\" value=\"250000\"/></div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"loan-r\">Annual Interest Rate (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"loan-r\" max=\"50\" min=\"0\" step=\"0.05\" type=\"number\" value=\"6.75\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"loan-y\">Loan Tenure (Years)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"loan-y\" max=\"40\" min=\"1\" step=\"1\" type=\"number\" value=\"20\"/></div>\n</div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"loan-extra\">Optional Extra Monthly Principal</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"loan-extra\" min=\"0\" step=\"50\" type=\"number\" value=\"0\"/></div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-loan\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "compound": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-compound\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🌱 Wealth</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Compound Interest &amp; APY Calculator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Compounds initial principal plus recurring monthly deposits and calculates true Effective Annual Yield (APY).</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('compound')\" oninput=\"calcRealWorkspace('compound')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ci-p\">Initial Principal</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ci-p\" min=\"0\" step=\"500\" type=\"number\" value=\"10000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ci-m\">Monthly Contribution</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ci-m\" min=\"0\" step=\"50\" type=\"number\" value=\"500\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ci-r\">Nominal Annual Rate (APR %)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ci-r\" max=\"50\" min=\"0\" step=\"0.1\" type=\"number\" value=\"8\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ci-y\">Years to Grow</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ci-y\" max=\"60\" min=\"1\" step=\"1\" type=\"number\" value=\"15\"/></div>\n</div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ci-f\">Compounding Frequency</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ci-f\"><option selected=\"\" value=\"12\">Monthly (12/yr)</option><option value=\"365\">Daily (365/yr)</option><option value=\"4\">Quarterly (4/yr)</option><option value=\"2\">Semi-Annually (2/yr)</option><option value=\"1\">Annually (1/yr)</option></select></div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-compound\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "margin": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-margin\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">📈 E-Commerce</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Profit Margin &amp; Break-Even ROAS</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Determines exact unit contribution margin, Break-Even CPA, Break-Even ROAS, and Target ROAS.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('margin')\" oninput=\"calcRealWorkspace('margin')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"roas-price\">Selling Price (AOV)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"roas-price\" min=\"0.01\" step=\"1\" type=\"number\" value=\"80\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"roas-cogs\">Product Cost (COGS)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"roas-cogs\" min=\"0\" step=\"1\" type=\"number\" value=\"22\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"roas-ship\">Shipping &amp; Packaging</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"roas-ship\" min=\"0\" step=\"0.5\" type=\"number\" value=\"7.50\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"roas-fee\">Payment Fee (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"roas-fee\" max=\"30\" min=\"0\" step=\"0.1\" type=\"number\" value=\"2.9\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"roas-fixed\">Fixed Fee / Order</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"roas-fixed\" min=\"0\" step=\"0.05\" type=\"number\" value=\"0.30\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"roas-net\">Target Net Profit Margin (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"roas-net\" max=\"80\" min=\"0\" step=\"1\" type=\"number\" value=\"20\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-margin\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "freelance": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-freelance\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">💼 Freelance</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Freelance Hourly &amp; Day Rate Calculator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Accounts for non-billable admin/sales time, overhead expenses, unpaid vacation weeks, and self-employment taxes.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('freelance')\" oninput=\"calcRealWorkspace('freelance')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fr-net\">Target Annual Net Income</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fr-net\" min=\"1000\" step=\"1000\" type=\"number\" value=\"85000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fr-exp\">Annual Business Expenses</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fr-exp\" min=\"0\" step=\"500\" type=\"number\" value=\"9600\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fr-tax\">Tax Reserve Buffer (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fr-tax\" max=\"60\" min=\"0\" step=\"1\" type=\"number\" value=\"28\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fr-off\">Unpaid Vacation/Sick Weeks</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fr-off\" max=\"30\" min=\"0\" step=\"1\" type=\"number\" value=\"5\"/></div>\n</div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fr-hrs\">Billable Hours per Working Week</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fr-hrs\" max=\"60\" min=\"5\" step=\"1\" type=\"number\" value=\"25\"/></div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-freelance\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "invoice": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-invoice\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🧾 Printable PDF</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Printable PDF Invoice Generator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Build itemized B2B invoices with live totals, tax/discount calculations, and clean print-to-PDF formatting.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('invoice')\" oninput=\"calcRealWorkspace('invoice')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inv-from\">Your Business / Name</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inv-from\" type=\"text\" value=\"WorkFlowora Studio LLC\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inv-email\">Your Email</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inv-email\" type=\"email\" value=\"billing@yourdomain.com\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inv-client\">Bill To (Client)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inv-client\" type=\"text\" value=\"Acme Digital Inc.\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inv-num\">Invoice #</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inv-num\" type=\"text\" value=\"INV-2026-014\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inv-date\">Issue Date</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inv-date\" type=\"date\" value=\"2026-11-19\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inv-due\">Due Date (Net-15)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inv-due\" type=\"date\" value=\"2026-12-04\"/></div>\n</div>\n<div>\n<label class=\"block text-xs font-bold text-stone-700 mb-1\">Line Items</label>\n<div class=\"space-y-2\" id=\"wf-inv-rows\">\n<div class=\"grid grid-cols-12 gap-2 wf-inv-row\">\n<input class=\"col-span-6 px-2.5 py-2 rounded-lg border border-stone-300 bg-white text-xs inv-desc\" type=\"text\" value=\"UX Architecture &amp; Wireframes\"/>\n<input class=\"col-span-2 px-2 py-2 rounded-lg border border-stone-300 bg-white text-xs inv-qty\" min=\"0\" step=\"0.5\" type=\"number\" value=\"12\"/>\n<input class=\"col-span-3 px-2 py-2 rounded-lg border border-stone-300 bg-white text-xs inv-rate\" min=\"0\" step=\"1\" type=\"number\" value=\"110\"/>\n<button class=\"col-span-1 rounded-lg bg-stone-200 text-xs font-bold\" onclick=\"wfRemoveInvRow(this)\" type=\"button\">×</button>\n</div>\n<div class=\"grid grid-cols-12 gap-2 wf-inv-row\">\n<input class=\"col-span-6 px-2.5 py-2 rounded-lg border border-stone-300 bg-white text-xs inv-desc\" type=\"text\" value=\"Performance Audit\"/>\n<input class=\"col-span-2 px-2 py-2 rounded-lg border border-stone-300 bg-white text-xs inv-qty\" min=\"0\" step=\"1\" type=\"number\" value=\"1\"/>\n<input class=\"col-span-3 px-2 py-2 rounded-lg border border-stone-300 bg-white text-xs inv-rate\" min=\"0\" step=\"1\" type=\"number\" value=\"650\"/>\n<button class=\"col-span-1 rounded-lg bg-stone-200 text-xs font-bold\" onclick=\"wfRemoveInvRow(this)\" type=\"button\">×</button>\n</div>\n</div>\n<button class=\"mt-2 px-3 py-1.5 rounded-lg bg-stone-200 hover:bg-stone-300 text-xs font-bold text-charcoal\" onclick=\"wfAddInvRow()\" type=\"button\">+ Add Line Item</button>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inv-tax\">Tax (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inv-tax\" max=\"50\" min=\"0\" step=\"0.5\" type=\"number\" value=\"0\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inv-disc\">Discount (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inv-disc\" max=\"100\" min=\"0\" step=\"0.5\" type=\"number\" value=\"0\"/></div>\n</div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inv-notes\">Payment Terms &amp; Late Fee Clause</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inv-notes\" type=\"text\" value=\"Net-15. Overdue balances accrue 1.5% monthly late fee after due date.\"/></div>\n<button class=\"btn-coral px-5 py-2.5 text-sm w-full\" onclick=\"window.print()\" type=\"button\">🖨️ Print / Save PDF Invoice</button>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-invoice\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "wordcount": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-wordcount\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🎙️ WPM &amp; Speech</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Word &amp; Speaking Time (WPM) Counter</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Real-time word, character, sentence, silent reading (238 WPM), and presentation pacing (130 WPM) counter.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('wordcount')\" oninput=\"calcRealWorkspace('wordcount')\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"wpm-text\">Paste Your Speech, Video Script, or Article</label><textarea class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"wpm-text\" rows=\"6\">Good morning everyone. Today we are reviewing our quarterly cash runway, customer acquisition efficiency, and how tightening onboarding cut churn by twenty-two percent. Let us walk through the three numbers that matter most for Q4 execution.</textarea></div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"wpm-read\">Silent Reading Speed (WPM)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"wpm-read\" max=\"600\" min=\"80\" step=\"5\" type=\"number\" value=\"238\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"wpm-speak\">Speaking Pace (WPM)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"wpm-speak\" max=\"260\" min=\"70\" step=\"5\" type=\"number\" value=\"130\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-wordcount\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "bmi": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-bmi\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🏃 Health</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">BMI &amp; TDEE Calorie Calculator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Computes WHO Body Mass Index, Mifflin-St Jeor Basal Metabolic Rate (BMR), and daily TDEE targets.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('bmi')\" oninput=\"calcRealWorkspace('bmi')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"bt-sex\">Biological Sex</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"bt-sex\"><option value=\"male\">Male</option><option value=\"female\">Female</option></select></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"bt-age\">Age (Years)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"bt-age\" max=\"100\" min=\"15\" type=\"number\" value=\"30\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"bt-w\">Weight (kg)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"bt-w\" max=\"250\" min=\"30\" step=\"0.5\" type=\"number\" value=\"74\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"bt-h\">Height (cm)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"bt-h\" max=\"230\" min=\"120\" step=\"1\" type=\"number\" value=\"176\"/></div>\n</div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"bt-act\">Weekly Activity Level</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"bt-act\"><option value=\"1.2\">Sedentary (1.2x)</option><option value=\"1.375\">Lightly Active (1.375x)</option><option selected=\"\" value=\"1.55\">Moderately Active (1.55x)</option><option value=\"1.725\">Very Active (1.725x)</option><option value=\"1.9\">Athlete / Heavy Labor (1.9x)</option></select></div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-bmi\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "cacltv": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-cacltv\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🚀 SaaS</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">SaaS LTV:CAC &amp; Payback Calculator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Gross-margin-adjusted Customer Lifetime Value, LTV:CAC efficiency ratio, and CAC payback months.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('cacltv')\" oninput=\"calcRealWorkspace('cacltv')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"saas-arpu\">Monthly ARPU</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"saas-arpu\" min=\"1\" step=\"5\" type=\"number\" value=\"99\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"saas-gm\">Gross Margin (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"saas-gm\" max=\"100\" min=\"1\" step=\"1\" type=\"number\" value=\"80\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"saas-churn\">Monthly Logo Churn (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"saas-churn\" max=\"50\" min=\"0.1\" step=\"0.1\" type=\"number\" value=\"3.5\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"saas-cac\">Fully Loaded CAC</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"saas-cac\" min=\"1\" step=\"25\" type=\"number\" value=\"550\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-cacltv\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "dti": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-dti\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🏠 Mortgage 28/36</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Debt-to-Income (DTI 28/36) Calculator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Evaluates Front-End housing ratio (28% benchmark) and Back-End total debt ratio (36% / 43% QM cap).</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('dti')\" oninput=\"calcRealWorkspace('dti')\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"dti-inc\">Gross Monthly Household Income (Pre-Tax)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"dti-inc\" min=\"100\" step=\"100\" type=\"number\" value=\"8500\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"dti-house\">Monthly Housing Payment (PITI + HOA)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"dti-house\" min=\"0\" step=\"50\" type=\"number\" value=\"2150\"/></div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"dti-auto\">Auto Loans</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"dti-auto\" min=\"0\" step=\"20\" type=\"number\" value=\"420\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"dti-stu\">Student Loans</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"dti-stu\" min=\"0\" step=\"20\" type=\"number\" value=\"250\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"dti-cc\">Credit Card Minimums</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"dti-cc\" min=\"0\" step=\"10\" type=\"number\" value=\"130\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"dti-oth\">Other Monthly Debt</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"dti-oth\" min=\"0\" step=\"20\" type=\"number\" value=\"0\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-dti\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "creditpayoff": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-creditpayoff\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">💳 Debt Freedom</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Credit Card Payoff Calculator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Compares your fixed payoff plan against a 2% declining minimum payment trap to show exact interest saved.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('creditpayoff')\" oninput=\"calcRealWorkspace('creditpayoff')\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"cc-bal\">Current Card Balance</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"cc-bal\" min=\"50\" step=\"100\" type=\"number\" value=\"6500\"/></div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"cc-apr\">Credit Card APR (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"cc-apr\" max=\"60\" min=\"0\" step=\"0.1\" type=\"number\" value=\"24.99\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"cc-pmt\">Planned Monthly Payment</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"cc-pmt\" min=\"10\" step=\"10\" type=\"number\" value=\"260\"/></div>\n</div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"cc-min\">Minimum Payment Rule (% of balance, $25 floor)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"cc-min\" max=\"10\" min=\"1\" step=\"0.5\" type=\"number\" value=\"2\"/></div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-creditpayoff\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "salary": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-salary\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">💰 Budgeting</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Salary 50/30/20 Budget Calculator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Allocates net pay into Needs, Wants, and Savings/Debt with 6-month emergency fund milestones.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('salary')\" oninput=\"calcRealWorkspace('salary')\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"bg-net\">Monthly Take-Home (Net) Salary</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"bg-net\" min=\"100\" step=\"100\" type=\"number\" value=\"5200\"/></div>\n<div class=\"grid grid-cols-3 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"bg-n\">Needs (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"bg-n\" max=\"100\" min=\"0\" step=\"5\" type=\"number\" value=\"50\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"bg-w\">Wants (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"bg-w\" max=\"100\" min=\"0\" step=\"5\" type=\"number\" value=\"30\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"bg-s\">Savings (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"bg-s\" max=\"100\" min=\"0\" step=\"5\" type=\"number\" value=\"20\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-salary\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "tax": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-tax\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🏛️ US 2026 Rules</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">US 1099 Self-Employment Tax (2026)</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Applies 92.35% SE taxable base, 15.3% Social Security/Medicare ($184,500 cap), 50% SE deduction, and 2026 federal brackets.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('tax')\" oninput=\"calcRealWorkspace('tax')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"t1099-gross\">Annual Gross 1099 Revenue ($ USD)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"t1099-gross\" min=\"0\" step=\"1000\" type=\"number\" value=\"110000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"t1099-exp\">Schedule C Deductions ($ USD)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"t1099-exp\" min=\"0\" step=\"500\" type=\"number\" value=\"18000\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"t1099-st\">Filing Status</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"t1099-st\"><option value=\"single\">Single</option><option value=\"mfj\">Married Filing Jointly</option><option value=\"hoh\">Head of Household</option></select></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"t1099-state\">Est. State Tax (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"t1099-state\" max=\"15\" min=\"0\" step=\"0.5\" type=\"number\" value=\"5\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-tax\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "runway": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-runway\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🔥 Startups</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Startup Cash Runway &amp; Burn Rate</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Models zero-growth runway floor vs. month-by-month compounding MRR to test Default Alive status.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('runway')\" oninput=\"calcRealWorkspace('runway')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sr-cash\">Cash Balance on Hand</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sr-cash\" min=\"0\" step=\"10000\" type=\"number\" value=\"650000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sr-burn\">Monthly Gross Burn</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sr-burn\" min=\"100\" step=\"1000\" type=\"number\" value=\"62000\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sr-mrr\">Current Monthly Revenue (MRR)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sr-mrr\" min=\"0\" step=\"1000\" type=\"number\" value=\"24000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sr-g\">Monthly MRR Growth (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sr-g\" max=\"100\" min=\"-20\" step=\"0.5\" type=\"number\" value=\"8\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-runway\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "retirement": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-retirement\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🏖️ FIRE 4% Rule</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">FIRE Retirement Calculator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Computes your 25x FIRE Number, Safe Withdrawal monthly passive income, and month-by-month years to FIRE.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('retirement')\" oninput=\"calcRealWorkspace('retirement')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fire-age\">Current Age</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fire-age\" max=\"80\" min=\"18\" type=\"number\" value=\"31\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fire-port\">Current Invested Portfolio</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fire-port\" min=\"0\" step=\"5000\" type=\"number\" value=\"85000\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fire-exp\">Annual Retirement Expenses</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fire-exp\" min=\"5000\" step=\"1000\" type=\"number\" value=\"48000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fire-save\">Monthly Investment Savings</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fire-save\" min=\"0\" step=\"100\" type=\"number\" value=\"2200\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fire-ret\">Expected Real Return (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fire-ret\" max=\"15\" min=\"1\" step=\"0.25\" type=\"number\" value=\"7\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fire-swr\">Safe Withdrawal Rate (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fire-swr\" max=\"6\" min=\"2\" step=\"0.1\" type=\"number\" value=\"4\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-retirement\">\n<p class=\"text-sm text-stone-500\">Calculating...</p>\n</div>\n</div>\n</div>", "refinance": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-refinance\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🔄 Mortgage</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Mortgage Refinance Break-Even</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Compares current remaining mortgage P&amp;I against your refinance offer to compute exact break-even months and lifetime interest impact.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('refinance')\" oninput=\"calcRealWorkspace('refinance')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ref-bal\">Remaining Loan Balance</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ref-bal\" min=\"1000\" step=\"5000\" type=\"number\" value=\"320000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ref-cur-r\">Current Rate (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ref-cur-r\" max=\"30\" min=\"0\" step=\"0.05\" type=\"number\" value=\"7.25\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ref-cur-y\">Remaining Years</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ref-cur-y\" max=\"40\" min=\"1\" type=\"number\" value=\"24\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ref-new-r\">New Refinance Rate (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ref-new-r\" max=\"30\" min=\"0\" step=\"0.05\" type=\"number\" value=\"6.00\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ref-new-y\">New Loan Term (Years)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ref-new-y\" max=\"40\" min=\"5\" type=\"number\" value=\"20\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ref-cost\">Total Closing Costs</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ref-cost\" min=\"0\" step=\"250\" type=\"number\" value=\"5200\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-refinance\"></div>\n</div>\n</div>", "rental": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-rental\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🏢 Real Estate</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Rental Cap Rate &amp; Cash-on-Cash ROI</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Calculates Annual NOI, unlevered Cap Rate, 30-year mortgage debt service, monthly cash flow, and Cash-on-Cash ROI.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('rental')\" oninput=\"calcRealWorkspace('rental')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ren-price\">Purchase Price</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ren-price\" min=\"10000\" step=\"5000\" type=\"number\" value=\"300000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ren-down\">Down Payment (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ren-down\" max=\"100\" min=\"0\" step=\"5\" type=\"number\" value=\"25\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ren-close\">Closing &amp; Rehab Costs</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ren-close\" min=\"0\" step=\"500\" type=\"number\" value=\"9000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ren-rent\">Monthly Gross Rent</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ren-rent\" min=\"100\" step=\"50\" type=\"number\" value=\"2650\"/></div>\n</div>\n<div class=\"grid grid-cols-3 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ren-vac\">Vacancy (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ren-vac\" max=\"40\" min=\"0\" step=\"1\" type=\"number\" value=\"6\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ren-exp\">Monthly OpEx</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ren-exp\" min=\"0\" step=\"25\" type=\"number\" value=\"820\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ren-rate\">Mortgage Rate (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ren-rate\" max=\"20\" min=\"0\" step=\"0.1\" type=\"number\" value=\"6.75\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-rental\"></div>\n</div>\n</div>", "emergency": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-emergency\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🛡️ Safety Net</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Emergency Fund Runway Calculator</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Sizes your bare-bones safety net and simulates exact months to full funding with monthly high-yield interest.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('emergency')\" oninput=\"calcRealWorkspace('emergency')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"em-exp\">Monthly Essential Expenses</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"em-exp\" min=\"100\" step=\"100\" type=\"number\" value=\"3200\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"em-mo\">Target Runway (Months)</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"em-mo\"><option value=\"3\">3 Months (Dual W-2)</option><option selected=\"\" value=\"6\">6 Months (Standard)</option><option value=\"9\">9 Months (Freelance)</option><option value=\"12\">12 Months (Max Buffer)</option></select></div>\n</div>\n<div class=\"grid grid-cols-3 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"em-cur\">Current Cash Saved</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"em-cur\" min=\"0\" step=\"250\" type=\"number\" value=\"4500\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"em-add\">Monthly Addition</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"em-add\" min=\"0\" step=\"50\" type=\"number\" value=\"800\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"em-apy\">HYSA APY (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"em-apy\" max=\"15\" min=\"0\" step=\"0.1\" type=\"number\" value=\"4.25\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-emergency\"></div>\n</div>\n</div>", "nrr": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-nrr\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">📊 SaaS Metrics</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">SaaS NRR, GRR &amp; Rule of 40</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Evaluates cohort Net Revenue Retention (NRR), Gross Revenue Retention (GRR), and the SaaS Rule of 40 score.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('nrr')\" oninput=\"calcRealWorkspace('nrr')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"nrr-start\">Starting Cohort MRR</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"nrr-start\" min=\"100\" step=\"1000\" type=\"number\" value=\"100000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"nrr-exp\">Expansion MRR (Upgrades)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"nrr-exp\" min=\"0\" step=\"500\" type=\"number\" value=\"22000\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"nrr-con\">Contraction MRR (Downgrades)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"nrr-con\" min=\"0\" step=\"500\" type=\"number\" value=\"4000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"nrr-ch\">Churned MRR (Cancellations)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"nrr-ch\" min=\"0\" step=\"500\" type=\"number\" value=\"7000\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"nrr-yoy\">YoY Revenue Growth (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"nrr-yoy\" max=\"300\" min=\"-50\" step=\"1\" type=\"number\" value=\"36\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"nrr-fcf\">Free Cash Flow Margin (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"nrr-fcf\" max=\"80\" min=\"-100\" step=\"1\" type=\"number\" value=\"8\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-nrr\"></div>\n</div>\n</div>", "inflation": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-inflation\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">📉 Macro</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Inflation &amp; Purchasing Power</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Computes future purchasing power in today's dollars and the nominal future amount needed to preserve lifestyle.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('inflation')\" oninput=\"calcRealWorkspace('inflation')\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inf-amt\">Cash Amount Today</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inf-amt\" min=\"100\" step=\"1000\" type=\"number\" value=\"100000\"/></div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inf-r\">Average Annual Inflation (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inf-r\" max=\"30\" min=\"0\" step=\"0.1\" type=\"number\" value=\"3.2\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"inf-y\">Time Horizon (Years)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"inf-y\" max=\"60\" min=\"1\" step=\"1\" type=\"number\" value=\"15\"/></div>\n</div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-inflation\"></div>\n</div>\n</div>", "capgains": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-capgains\">\n\n<div>\n<span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">💹 2026 US Tax</span>\n<h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Capital Gains Tax Estimator (2026)</h2>\n<p class=\"text-sm text-stone-600 mt-1\">Estimates 2026 US federal Long-Term (0%/15%/20%) vs. Short-Term ordinary capital gains tax plus 3.8% NIIT.</p>\n</div>\n<div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" onchange=\"calcRealWorkspace('capgains')\" oninput=\"calcRealWorkspace('capgains')\">\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"cg-buy\">Cost Basis (Purchase Price USD)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"cg-buy\" min=\"0\" step=\"1000\" type=\"number\" value=\"30000\"/></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"cg-sell\">Sale Proceeds (USD)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"cg-sell\" min=\"0\" step=\"1000\" type=\"number\" value=\"50000\"/></div>\n</div>\n<div class=\"grid grid-cols-2 gap-3\">\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"cg-hold\">Holding Period</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"cg-hold\"><option selected=\"\" value=\"long\">Long-Term (&gt; 1 Year)</option><option value=\"short\">Short-Term (≤ 1 Year)</option></select></div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"cg-st\">Filing Status</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"cg-st\"><option value=\"single\">Single</option><option value=\"mfj\">Married Filing Jointly</option><option value=\"hoh\">Head of Household</option></select></div>\n</div>\n<div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"cg-inc\">Other Taxable Ordinary Income (USD)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"cg-inc\" min=\"0\" step=\"2500\" type=\"number\" value=\"95000\"/></div>\n</div>\n<div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-capgains\"></div>\n</div>\n</div>", "rentvsbuy": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-rentvsbuy\">\n\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">⚖️ Viral Simulator</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Rent vs. Buy 10-Year Net Worth Showdown</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Models mortgage amortization, property tax, 1% maintenance, 6% selling costs, rent inflation, and down-payment stock market opportunity cost.</p>\n  </div>\n  <div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" oninput=\"calcRealWorkspace('rentvsbuy')\" onchange=\"calcRealWorkspace('rentvsbuy')\">\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"rvb-price\">Home Purchase Price</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"rvb-price\" type=\"number\" value=\"450000\" min=\"50000\" step=\"10000\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"rvb-down\">Down Payment (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"rvb-down\" type=\"number\" value=\"20\" min=\"3\" max=\"80\" step=\"1\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"rvb-rate\">30-Yr Mortgage Rate (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"rvb-rate\" type=\"number\" value=\"6.5\" min=\"1\" max=\"18\" step=\"0.1\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"rvb-app\">Annual Home Appreciation (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"rvb-app\" type=\"number\" value=\"3.5\" min=\"0\" max=\"15\" step=\"0.25\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"rvb-rent\">Comparable Monthly Rent</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"rvb-rent\" type=\"number\" value=\"2400\" min=\"300\" step=\"50\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"rvb-rinf\">Annual Rent Increase (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"rvb-rinf\" type=\"number\" value=\"3.0\" min=\"0\" max=\"15\" step=\"0.25\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"rvb-inv\">Stock Index Return (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"rvb-inv\" type=\"number\" value=\"8.0\" min=\"1\" max=\"15\" step=\"0.25\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"rvb-yrs\">Holding Horizon (Years)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"rvb-yrs\" type=\"number\" value=\"10\" min=\"1\" max=\"30\" step=\"1\"></div>\n      </div>\n    </div>\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-rentvsbuy\"></div>\n  </div>\n</div>", "quitw2": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-quitw2\">\n\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🚀 Career Switch</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Quit W-2 to Freelance Readiness Simulator</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Compares your full W-2 compensation package (base pay + employer FICA + healthcare + 401(k) match + paid PTO) against 1099 self-employment costs and billable utilization.</p>\n  </div>\n  <div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" oninput=\"calcRealWorkspace('quitw2')\" onchange=\"calcRealWorkspace('quitw2')\">\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"qw2-sal\">Current W-2 Base Salary</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"qw2-sal\" type=\"number\" value=\"95000\" min=\"15000\" step=\"2500\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"qw2-hc\">Monthly Health Ins. Cost (1099)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"qw2-hc\" type=\"number\" value=\"600\" min=\"0\" step=\"50\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"qw2-match\">W-2 401(k) Employer Match (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"qw2-match\" type=\"number\" value=\"4.0\" min=\"0\" max=\"20\" step=\"0.5\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"qw2-sw\">Monthly Software &amp; Overhead</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"qw2-sw\" type=\"number\" value=\"450\" min=\"0\" step=\"50\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"qw2-off\">Unpaid Vacation &amp; Holidays (Wks)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"qw2-off\" type=\"number\" value=\"4\" min=\"0\" max=\"25\" step=\"1\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"qw2-hrs\">Billable Hours / Working Week</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"qw2-hrs\" type=\"number\" value=\"25\" min=\"5\" max=\"60\" step=\"1\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"qw2-ret\">Signed Monthly Retainers So Far</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"qw2-ret\" type=\"number\" value=\"4500\" min=\"0\" step=\"250\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"qw2-cash\">Liquid Emergency Cash Saved</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"qw2-cash\" type=\"number\" value=\"28000\" min=\"0\" step=\"1000\"></div>\n      </div>\n    </div>\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-quitw2\"></div>\n  </div>\n</div>", "scorp": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-scorp\">\n\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🏛️ 2026 Tax Strategy</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">S-Corp vs. Sole Proprietor LLC Tax Savings Calculator</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Compares 2026 Schedule C Self-Employment tax (15.3% on 92.35% profit, $184,500 SS cap) against an S-Corp W-2 reasonable salary + K-1 distribution split after CPA, payroll, and FUTA/SUTA compliance costs.</p>\n  </div>\n  <div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" oninput=\"calcRealWorkspace('scorp')\" onchange=\"calcRealWorkspace('scorp')\">\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sc-rev\">Annual Gross Revenue ($ USD)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sc-rev\" type=\"number\" value=\"175000\" min=\"20000\" step=\"5000\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sc-exp\">Non-Salary Operating Expenses</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sc-exp\" type=\"number\" value=\"25000\" min=\"0\" step=\"1000\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sc-sal\">Reasonable W-2 Officer Salary</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sc-sal\" type=\"number\" value=\"72000\" min=\"15000\" step=\"2000\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sc-cpa\">Annual Payroll &amp; 1120-S CPA Cost</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sc-cpa\" type=\"number\" value=\"2400\" min=\"0\" step=\"200\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sc-futa\">Est. FUTA / SUTA &amp; State Corp Fee</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sc-futa\" type=\"number\" value=\"650\" min=\"0\" step=\"50\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sc-rate\">Marginal Federal Income Tax (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sc-rate\" type=\"number\" value=\"24\" min=\"10\" max=\"37\" step=\"2\"></div>\n      </div>\n    </div>\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-scorp\"></div>\n  </div>\n</div>", "remoteoffer": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-remoteoffer\">\n\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🌍 Global Arbitrage</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Remote Job Offer Tax &amp; Purchasing Power Arbitrage</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Compare Offer A vs. Offer B side-by-side after 2026 single-filer income tax, statutory social contributions, and typical 1-bedroom city living costs.</p>\n  </div>\n  <div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" oninput=\"calcRealWorkspace('remoteoffer')\" onchange=\"calcRealWorkspace('remoteoffer')\">\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ro-city-a\">Offer A — City / Hub</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ro-city-a\"><option value=\"dubai\">Dubai, UAE (0% Tax)</option><option value=\"austin\" selected>Austin, TX (0% State Tax)</option><option value=\"nyc\">New York City, NY</option><option value=\"london\">London, UK</option><option value=\"berlin\">Berlin, Germany</option><option value=\"singapore\">Singapore</option><option value=\"lisbon\">Lisbon, Portugal</option><option value=\"toronto\">Toronto, Canada</option></select></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ro-sal-a\">Offer A Gross Salary ($ USD)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ro-sal-a\" type=\"number\" value=\"100000\" min=\"15000\" step=\"2500\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ro-city-b\">Offer B — City / Hub</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ro-city-b\"><option value=\"dubai\">Dubai, UAE (0% Tax)</option><option value=\"austin\">Austin, TX (0% State Tax)</option><option value=\"nyc\">New York City, NY</option><option value=\"london\" selected>London, UK</option><option value=\"berlin\">Berlin, Germany</option><option value=\"singapore\">Singapore</option><option value=\"lisbon\">Lisbon, Portugal</option><option value=\"toronto\">Toronto, Canada</option></select></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ro-sal-b\">Offer B Gross Salary ($ USD)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ro-sal-b\" type=\"number\" value=\"100000\" min=\"15000\" step=\"2500\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ro-life\">Lifestyle Multiplier</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ro-life\"><option value=\"0.8\">Lean Solo (0.8x)</option><option value=\"1.0\" selected>Standard 1-BR (1.0x)</option><option value=\"1.45\">Comfortable / Couple (1.45x)</option></select></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ro-yrs\">Wealth Compounding Horizon</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ro-yrs\"><option value=\"3\">3 Years</option><option value=\"5\" selected>5 Years (at 7% return)</option><option value=\"10\">10 Years (at 7% return)</option></select></div>\n      </div>\n    </div>\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-remoteoffer\"></div>\n  </div>\n</div>", "speechplanner": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-speechplanner\">\n\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🎙️ Script Planner</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Presentation &amp; Speech Word-Count Planner</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Calculates exact script word count, recommended slide cap, and midpoint pacing checkpoints after subtracting Q&amp;A time and natural pause buffers.</p>\n  </div>\n  <div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" oninput=\"calcRealWorkspace('speechplanner')\" onchange=\"calcRealWorkspace('speechplanner')\">\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sp-mins\">Total Slot Duration (Minutes)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sp-mins\" type=\"number\" value=\"12\" min=\"1\" max=\"120\" step=\"1\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sp-qa\">Reserved Q&amp;A Time (Minutes)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sp-qa\" type=\"number\" value=\"0\" min=\"0\" max=\"60\" step=\"1\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sp-wpm\">Speaking Pace (WPM)</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sp-wpm\"><option value=\"110\">Slow / Deliberate (110 WPM)</option><option value=\"130\" selected>Optimal Keynote (130 WPM)</option><option value=\"145\">Conversational / Webinar (145 WPM)</option><option value=\"160\">Fast YouTube / Podcast (160 WPM)</option></select></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sp-buf\">Pause &amp; Slide Buffer (%)</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sp-buf\"><option value=\"5\">Tight Studio Voiceover (5%)</option><option value=\"15\" selected>Standard Live Presentation (15%)</option><option value=\"22\">Heavy Demo / Audience Interaction (22%)</option></select></div>\n      </div>\n      <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"sp-slides\">Planned Number of Slides (Optional)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"sp-slides\" type=\"number\" value=\"10\" min=\"0\" max=\"120\" step=\"1\"></div>\n    </div>\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-speechplanner\"></div>\n  </div>\n</div>", "houseafford": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-houseafford\">\n\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🏡 28/36 DTI Stress-Test</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Home Affordability &amp; 28/36 DTI Stress-Test</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Calculates full monthly PITI + PMI, front-end and back-end DTI ratios, cash needed to close, and the exact home price that fits a safe 28% housing cap.</p>\n  </div>\n  <div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" oninput=\"calcRealWorkspace('houseafford')\" onchange=\"calcRealWorkspace('houseafford')\">\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ha-inc\">Gross Annual Salary ($)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ha-inc\" type=\"number\" value=\"95000\" min=\"20000\" max=\"2000000\" step=\"1000\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ha-price\">Target Home Price ($)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ha-price\" type=\"number\" value=\"400000\" min=\"50000\" max=\"5000000\" step=\"5000\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ha-dp\">Down Payment (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ha-dp\" type=\"number\" value=\"10\" min=\"0\" max=\"80\" step=\"1\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ha-rate\">30-Yr Mortgage Rate (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ha-rate\" type=\"number\" value=\"7.23\" min=\"2\" max=\"14\" step=\"0.05\"></div>\n      </div>\n      <div class=\"grid grid-cols-3 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ha-tax\">Property Tax (%/yr)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ha-tax\" type=\"number\" value=\"1.15\" min=\"0\" max=\"5\" step=\"0.05\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ha-ins\">Insurance + HOA ($/mo)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ha-ins\" type=\"number\" value=\"185\" min=\"0\" max=\"3000\" step=\"15\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"ha-debt\">Other Debts ($/mo)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"ha-debt\" type=\"number\" value=\"350\" min=\"0\" max=\"15000\" step=\"25\"></div>\n      </div>\n    </div>\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-houseafford\"></div>\n  </div>\n</div>", "fxfees": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-fxfees\">\n\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">💸 Cross-Border Payouts</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Stripe vs. PayPal vs. Wise International Fee Comparator</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Calculates true net payout after card processing fees, international surcharges, wire fees, and hidden FX spreads—plus 12-month freelance savings.</p>\n  </div>\n  <div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6 items-start\">\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" oninput=\"calcRealWorkspace('fxfees')\" onchange=\"calcRealWorkspace('fxfees')\">\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fx-inv\">Invoice Amount ($)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fx-inv\" type=\"number\" value=\"5000\" min=\"10\" max=\"500000\" step=\"100\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fx-freq\">Invoices Per Year</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fx-freq\" type=\"number\" value=\"12\" min=\"1\" max=\"365\" step=\"1\"></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fx-conv\">Currency Conversion Needed?</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fx-conv\"><option value=\"1\" selected>Yes (Cross-Currency FX)</option><option value=\"0\">No (Same-Currency Settlement)</option></select></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fx-wise-method\">Wise Receiving Rail</label><select class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fx-wise-method\"><option value=\"local\" selected>Local Bank Details (ACH/SEPA/FPS — $0)</option><option value=\"wire\">Incoming USD Wire / SWIFT ($6.11)</option></select></div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fx-pp-spread\">PayPal FX Markup (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fx-pp-spread\" type=\"number\" value=\"3.5\" min=\"0\" max=\"6\" step=\"0.25\"></div>\n        <div><label class=\"block text-xs font-bold text-stone-700 mb-1\" for=\"fx-wise-rate\">Wise Conversion Fee (%)</label><input class=\"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-semibold text-charcoal focus:outline-none focus:ring-2 focus:ring-orange-500\" id=\"fx-wise-rate\" type=\"number\" value=\"0.45\" min=\"0.2\" max=\"2.5\" step=\"0.05\"></div>\n      </div>\n    </div>\n    <div class=\"space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200\" id=\"ws-out-fxfees\"></div>\n  </div>\n</div>", "debtsnowball": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-debtsnowball\">\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">❄️ Debt Payoff</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Debt Avalanche vs. Snowball Payoff Simulator</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Compare exact payoff months, total interest paid, and psychological quick wins across up to 4 debts.</p>\n  </div>\n<div class=\"space-y-4\">\n  <div class=\"grid grid-cols-1 md:grid-cols-2 gap-6\">\n    <div class=\"space-y-3\" oninput=\"calcRealWorkspace('debtsnowball')\" onchange=\"calcRealWorkspace('debtsnowball')\">\n      <div class=\"p-3 rounded-xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 space-y-2\">\n        <div class=\"text-[11px] font-bold uppercase tracking-wider text-terracotta\">Debt 1 — Primary Credit Card</div>\n        <div class=\"grid grid-cols-3 gap-2\">\n          <div><label class=\"block text-[11px] font-semibold text-stone-500 mb-1\">Balance</label><input id=\"ds-b1\" type=\"number\" value=\"8500\" min=\"0\" step=\"100\" class=\"w-full px-2.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/></div>\n          <div><label class=\"block text-[11px] font-semibold text-stone-500 mb-1\">APR (%)</label><input id=\"ds-r1\" type=\"number\" value=\"22.36\" min=\"0\" max=\"60\" step=\"0.1\" class=\"w-full px-2.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/></div>\n          <div><label class=\"block text-[11px] font-semibold text-stone-500 mb-1\">Min / Mo</label><input id=\"ds-m1\" type=\"number\" value=\"215\" min=\"0\" step=\"5\" class=\"w-full px-2.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/></div>\n        </div>\n      </div>\n      <div class=\"p-3 rounded-xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 space-y-2\">\n        <div class=\"text-[11px] font-bold uppercase tracking-wider text-terracotta\">Debt 2 — Store / High-APR Card</div>\n        <div class=\"grid grid-cols-3 gap-2\">\n          <div><label class=\"block text-[11px] font-semibold text-stone-500 mb-1\">Balance</label><input id=\"ds-b2\" type=\"number\" value=\"2400\" min=\"0\" step=\"100\" class=\"w-full px-2.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/></div>\n          <div><label class=\"block text-[11px] font-semibold text-stone-500 mb-1\">APR (%)</label><input id=\"ds-r2\" type=\"number\" value=\"26.99\" min=\"0\" max=\"60\" step=\"0.1\" class=\"w-full px-2.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/></div>\n          <div><label class=\"block text-[11px] font-semibold text-stone-500 mb-1\">Min / Mo</label><input id=\"ds-m2\" type=\"number\" value=\"75\" min=\"0\" step=\"5\" class=\"w-full px-2.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/></div>\n        </div>\n      </div>\n      <div class=\"p-3 rounded-xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 space-y-2\">\n        <div class=\"text-[11px] font-bold uppercase tracking-wider text-terracotta\">Debt 3 — Personal / Auto Loan</div>\n        <div class=\"grid grid-cols-3 gap-2\">\n          <div><label class=\"block text-[11px] font-semibold text-stone-500 mb-1\">Balance</label><input id=\"ds-b3\" type=\"number\" value=\"6100\" min=\"0\" step=\"100\" class=\"w-full px-2.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/></div>\n          <div><label class=\"block text-[11px] font-semibold text-stone-500 mb-1\">APR (%)</label><input id=\"ds-r3\" type=\"number\" value=\"11.90\" min=\"0\" max=\"60\" step=\"0.1\" class=\"w-full px-2.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/></div>\n          <div><label class=\"block text-[11px] font-semibold text-stone-500 mb-1\">Min / Mo</label><input id=\"ds-m3\" type=\"number\" value=\"195\" min=\"0\" step=\"5\" class=\"w-full px-2.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/></div>\n        </div>\n      </div>\n      <div>\n        <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\">Extra Monthly Payoff Accelerator ($ / mo)</label>\n        <input id=\"ds-extra\" type=\"number\" value=\"350\" min=\"0\" step=\"25\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n      </div>\n    </div>\n    <div id=\"ws-out-debtsnowball\" class=\"space-y-3\"></div>\n  </div>\n</div>\n</div>", "roth401k": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-roth401k\">\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🏦 Retirement Tax</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Roth 401(k) vs. Traditional 401(k) Break-Even Simulator</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Model after-tax retirement wealth, exact break-even future tax rate, and Year-1 tax savings under 2026–2027 IRS rules.</p>\n  </div>\n<div class=\"space-y-4\">\n  <div class=\"grid grid-cols-1 md:grid-cols-2 gap-6\">\n    <div class=\"space-y-3\" oninput=\"calcRealWorkspace('roth401k')\" onchange=\"calcRealWorkspace('roth401k')\">\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\">Annual 401(k) Contribution ($)</label>\n          <input id=\"r4k-contrib\" type=\"number\" value=\"25500\" min=\"500\" max=\"75000\" step=\"500\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n          <span class=\"text-[11px] text-stone-500\">2027 IRS: $25.5k / $34k (50+) / $37.25k (60-63)</span>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\">Years Until Retirement</label>\n          <input id=\"r4k-years\" type=\"number\" value=\"20\" min=\"1\" max=\"45\" step=\"1\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\">Current Marginal Tax Rate (%)</label>\n          <input id=\"r4k-tnow\" type=\"number\" value=\"24\" min=\"0\" max=\"55\" step=\"1\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n          <span class=\"text-[11px] text-stone-500\">Federal + State marginal rate today</span>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\">Retirement Effective Rate (%)</label>\n          <input id=\"r4k-tret\" type=\"number\" value=\"15\" min=\"0\" max=\"55\" step=\"1\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n          <span class=\"text-[11px] text-stone-500\">Avg tax rate on future withdrawals</span>\n        </div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\">Expected Annual Return (%)</label>\n          <input id=\"r4k-ret\" type=\"number\" value=\"7.5\" min=\"1\" max=\"15\" step=\"0.5\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\">Comparison Mode</label>\n          <select id=\"r4k-mode\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\">\n            <option value=\"maxcap\" selected>Maxed-Out Cap (+Reinvest Tax Refund)</option>\n            <option value=\"parity\">Equal Take-Home Paycheck Parity</option>\n          </select>\n        </div>\n      </div>\n    </div>\n    <div id=\"ws-out-roth401k\" class=\"space-y-3\"></div>\n  </div>\n</div>\n</div>", "overtime": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-overtime\">\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">⏱️ FLSA Payroll</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Overtime & Time-and-a-Half Pay Calculator (1.5x & 2.0x)</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Calculate regular, 1.5x overtime, 2.0x double-time, FLSA regular rate with bonuses, and estimated net take-home pay.</p>\n  </div>\n<div class=\"space-y-4\">\n  <div class=\"grid grid-cols-1 md:grid-cols-2 gap-6\">\n    <div class=\"space-y-3\" oninput=\"calcRealWorkspace('overtime')\" onchange=\"calcRealWorkspace('overtime')\">\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ot-rate\">Regular Hourly Rate</label>\n          <input id=\"ot-rate\" type=\"number\" value=\"28\" min=\"1\" max=\"1000\" step=\"0.5\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ot-reg\">Regular Hours (1.0x)</label>\n          <input id=\"ot-reg\" type=\"number\" value=\"40\" min=\"0\" max=\"168\" step=\"0.5\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ot-15\">Overtime Hours (1.5x)</label>\n          <input id=\"ot-15\" type=\"number\" value=\"8\" min=\"0\" max=\"128\" step=\"0.5\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ot-20\">Double-Time Hours (2.0x)</label>\n          <input id=\"ot-20\" type=\"number\" value=\"2\" min=\"0\" max=\"128\" step=\"0.5\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ot-bonus\">Nondiscretionary Bonus / Shift Diff</label>\n          <input id=\"ot-bonus\" type=\"number\" value=\"0\" min=\"0\" max=\"50000\" step=\"25\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n          <span class=\"text-[11px] text-stone-500\">Blended into FLSA Regular Rate</span>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ot-tax\">Est. Effective Tax Rate (%)</label>\n          <input id=\"ot-tax\" type=\"number\" value=\"22\" min=\"0\" max=\"55\" step=\"1\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n          <span class=\"text-[11px] text-stone-500\">Federal + FICA + State est.</span>\n        </div>\n      </div>\n      <div>\n        <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ot-freq\">Pay Period Frequency</label>\n        <select id=\"ot-freq\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\">\n          <option value=\"52\" selected>Weekly (52 paychecks/yr)</option>\n          <option value=\"26\">Bi-Weekly (26 paychecks/yr)</option>\n          <option value=\"24\">Semi-Monthly (24 paychecks/yr)</option>\n          <option value=\"12\">Monthly (12 paychecks/yr)</option>\n        </select>\n      </div>\n    </div>\n    <div id=\"ws-out-overtime\" class=\"space-y-3\"></div>\n  </div>\n</div>\n</div>", "dpiprint": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-dpiprint\">\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🖨️ Pre-Press & Design</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">DPI to Pixels & 300-DPI Print Size Calculator</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Convert mm, cm, or inches to print-ready pixel dimensions with 3mm / 0.125 in bleed, megapixels, and RGB/CMYK file size.</p>\n  </div>\n<div class=\"space-y-4\">\n  <div class=\"grid grid-cols-1 md:grid-cols-2 gap-6\">\n    <div class=\"space-y-3\" oninput=\"calcRealWorkspace('dpiprint')\" onchange=\"calcRealWorkspace('dpiprint')\">\n      <div>\n        <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"dpi-mode\">Calculation Mode</label>\n        <select id=\"dpi-mode\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\">\n          <option value=\"to_px\" selected>Print Size → Required Pixels (Canvas Setup)</option>\n          <option value=\"to_print\">Image Pixels → Max Sharp Print Size</option>\n        </select>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"dpi-w\">Width (Size or Pixels)</label>\n          <input id=\"dpi-w\" type=\"number\" value=\"210\" min=\"0.1\" max=\"100000\" step=\"0.1\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"dpi-h\">Height (Size or Pixels)</label>\n          <input id=\"dpi-h\" type=\"number\" value=\"297\" min=\"0.1\" max=\"100000\" step=\"0.1\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n      </div>\n      <div class=\"grid grid-cols-3 gap-2\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"dpi-unit\">Print Unit</label>\n          <select id=\"dpi-unit\" class=\"w-full px-2.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\">\n            <option value=\"mm\" selected>mm (ISO)</option>\n            <option value=\"in\">Inches (US)</option>\n            <option value=\"cm\">cm</option>\n          </select>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"dpi-ppi\">DPI / PPI</label>\n          <input id=\"dpi-ppi\" type=\"number\" value=\"300\" min=\"10\" max=\"2400\" step=\"10\" class=\"w-full px-2.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"dpi-bleed\">Bleed / Edge</label>\n          <select id=\"dpi-bleed\" class=\"w-full px-2 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\">\n            <option value=\"3mm\" selected>3 mm (ISO)</option>\n            <option value=\"0.125in\">0.125 in (US)</option>\n            <option value=\"0\">No Bleed</option>\n          </select>\n        </div>\n      </div>\n      <div class=\"flex flex-wrap gap-1.5 pt-1\">\n        <button type=\"button\" onclick=\"document.getElementById('dpi-mode').value='to_px';document.getElementById('dpi-unit').value='mm';document.getElementById('dpi-w').value=210;document.getElementById('dpi-h').value=297;document.getElementById('dpi-ppi').value=300;document.getElementById('dpi-bleed').value='3mm';calcRealWorkspace('dpiprint')\" class=\"px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-bold hover:bg-orange-100 dark:hover:bg-orange-950/40\">A4 300 DPI</button>\n        <button type=\"button\" onclick=\"document.getElementById('dpi-mode').value='to_px';document.getElementById('dpi-unit').value='in';document.getElementById('dpi-w').value=8.5;document.getElementById('dpi-h').value=11;document.getElementById('dpi-ppi').value=300;document.getElementById('dpi-bleed').value='0.125in';calcRealWorkspace('dpiprint')\" class=\"px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-bold hover:bg-orange-100 dark:hover:bg-orange-950/40\">US Letter</button>\n        <button type=\"button\" onclick=\"document.getElementById('dpi-mode').value='to_px';document.getElementById('dpi-unit').value='in';document.getElementById('dpi-w').value=18;document.getElementById('dpi-h').value=24;document.getElementById('dpi-ppi').value=150;document.getElementById('dpi-bleed').value='0.125in';calcRealWorkspace('dpiprint')\" class=\"px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-bold hover:bg-orange-100 dark:hover:bg-orange-950/40\">18×24 Poster</button>\n        <button type=\"button\" onclick=\"document.getElementById('dpi-mode').value='to_print';document.getElementById('dpi-w').value=3840;document.getElementById('dpi-h').value=2160;document.getElementById('dpi-ppi').value=300;calcRealWorkspace('dpiprint')\" class=\"px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-bold hover:bg-orange-100 dark:hover:bg-orange-950/40\">4K → Print Size</button>\n      </div>\n    </div>\n    <div id=\"ws-out-dpiprint\" class=\"space-y-3\"></div>\n  </div>\n</div>\n</div>", "timesheet": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-timesheet\">\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">🕒 Weekly Payroll</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Weekly Timesheet & Decimal Hours Worked Calculator</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Log daily clock-in, clock-out, and unpaid breaks across 7 days to compute exact decimal hours, 1.5x overtime, and gross pay.</p>\n  </div>\n<div class=\"space-y-4\">\n  <div class=\"grid grid-cols-1 lg:grid-cols-2 gap-6\">\n    <div class=\"space-y-2.5\" oninput=\"calcRealWorkspace('timesheet')\" onchange=\"calcRealWorkspace('timesheet')\">\n      <div class=\"grid grid-cols-2 gap-3 pb-1\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ts-rate\">Hourly Rate</label>\n          <input id=\"ts-rate\" type=\"number\" value=\"30\" min=\"0\" step=\"0.5\" class=\"w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ts-otcap\">Weekly OT Threshold (hrs)</label>\n          <input id=\"ts-otcap\" type=\"number\" value=\"40\" min=\"1\" max=\"168\" step=\"1\" class=\"w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n      </div>\n      <div class=\"grid grid-cols-12 gap-1.5 text-[11px] font-bold text-stone-500 px-1\">\n        <div class=\"col-span-2\">Day</div><div class=\"col-span-4\">Start</div><div class=\"col-span-4\">End</div><div class=\"col-span-2\">Break(m)</div>\n      </div>\n      <div class=\"grid grid-cols-12 gap-1.5 items-center\"><span class=\"col-span-2 text-xs font-bold\">Mon</span><input id=\"ts-s0\" type=\"time\" value=\"09:00\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-e0\" type=\"time\" value=\"17:30\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-b0\" type=\"number\" value=\"30\" min=\"0\" step=\"5\" class=\"col-span-2 px-1.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/></div>\n      <div class=\"grid grid-cols-12 gap-1.5 items-center\"><span class=\"col-span-2 text-xs font-bold\">Tue</span><input id=\"ts-s1\" type=\"time\" value=\"09:00\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-e1\" type=\"time\" value=\"17:30\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-b1\" type=\"number\" value=\"30\" min=\"0\" step=\"5\" class=\"col-span-2 px-1.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/></div>\n      <div class=\"grid grid-cols-12 gap-1.5 items-center\"><span class=\"col-span-2 text-xs font-bold\">Wed</span><input id=\"ts-s2\" type=\"time\" value=\"09:00\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-e2\" type=\"time\" value=\"18:00\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-b2\" type=\"number\" value=\"30\" min=\"0\" step=\"5\" class=\"col-span-2 px-1.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/></div>\n      <div class=\"grid grid-cols-12 gap-1.5 items-center\"><span class=\"col-span-2 text-xs font-bold\">Thu</span><input id=\"ts-s3\" type=\"time\" value=\"09:00\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-e3\" type=\"time\" value=\"18:00\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-b3\" type=\"number\" value=\"30\" min=\"0\" step=\"5\" class=\"col-span-2 px-1.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/></div>\n      <div class=\"grid grid-cols-12 gap-1.5 items-center\"><span class=\"col-span-2 text-xs font-bold\">Fri</span><input id=\"ts-s4\" type=\"time\" value=\"09:00\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-e4\" type=\"time\" value=\"17:30\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-b4\" type=\"number\" value=\"30\" min=\"0\" step=\"5\" class=\"col-span-2 px-1.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/></div>\n      <div class=\"grid grid-cols-12 gap-1.5 items-center\"><span class=\"col-span-2 text-xs font-bold text-stone-500\">Sat</span><input id=\"ts-s5\" type=\"time\" value=\"\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-e5\" type=\"time\" value=\"\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-b5\" type=\"number\" value=\"0\" min=\"0\" step=\"5\" class=\"col-span-2 px-1.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/></div>\n      <div class=\"grid grid-cols-12 gap-1.5 items-center\"><span class=\"col-span-2 text-xs font-bold text-stone-500\">Sun</span><input id=\"ts-s6\" type=\"time\" value=\"\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-e6\" type=\"time\" value=\"\" class=\"col-span-4 px-2 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/><input id=\"ts-b6\" type=\"number\" value=\"0\" min=\"0\" step=\"5\" class=\"col-span-2 px-1.5 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-semibold\"/></div>\n    </div>\n    <div id=\"ws-out-timesheet\" class=\"space-y-3\"></div>\n  </div>\n</div>\n</div>", "aspectratio": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-aspectratio\">\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">📐 Creator Sizing</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Aspect Ratio & Social Media Image Resize Calculator</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Compute simplified aspect ratios, proportional resize dimensions, and megapixels for YouTube, Instagram, Pinterest, and 4K.</p>\n  </div>\n<div class=\"space-y-4\">\n  <div class=\"grid grid-cols-1 md:grid-cols-2 gap-6\">\n    <div class=\"space-y-3\" oninput=\"calcRealWorkspace('aspectratio')\" onchange=\"calcRealWorkspace('aspectratio')\">\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ar-w\">Original Width (px)</label>\n          <input id=\"ar-w\" type=\"number\" value=\"1920\" min=\"1\" max=\"100000\" step=\"1\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ar-h\">Original Height (px)</label>\n          <input id=\"ar-h\" type=\"number\" value=\"1080\" min=\"1\" max=\"100000\" step=\"1\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n      </div>\n      <div>\n        <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"ar-neww\">Target New Width (px — auto-scales height)</label>\n        <input id=\"ar-neww\" type=\"number\" value=\"1200\" min=\"1\" max=\"100000\" step=\"1\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n      </div>\n      <div class=\"flex flex-wrap gap-1.5 pt-1\">\n        <button type=\"button\" onclick=\"document.getElementById('ar-w').value=1920;document.getElementById('ar-h').value=1080;document.getElementById('ar-neww').value=1280;calcRealWorkspace('aspectratio')\" class=\"px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-bold hover:bg-orange-100 dark:hover:bg-orange-950/40\">16:9 YouTube</button>\n        <button type=\"button\" onclick=\"document.getElementById('ar-w').value=1080;document.getElementById('ar-h').value=1920;document.getElementById('ar-neww').value=720;calcRealWorkspace('aspectratio')\" class=\"px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-bold hover:bg-orange-100 dark:hover:bg-orange-950/40\">9:16 Reels/Shorts</button>\n        <button type=\"button\" onclick=\"document.getElementById('ar-w').value=1000;document.getElementById('ar-h').value=1500;document.getElementById('ar-neww').value=1200;calcRealWorkspace('aspectratio')\" class=\"px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-bold hover:bg-orange-100 dark:hover:bg-orange-950/40\">2:3 Pinterest</button>\n        <button type=\"button\" onclick=\"document.getElementById('ar-w').value=1080;document.getElementById('ar-h').value=1350;document.getElementById('ar-neww').value=1080;calcRealWorkspace('aspectratio')\" class=\"px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-bold hover:bg-orange-100 dark:hover:bg-orange-950/40\">4:5 Instagram</button>\n        <button type=\"button\" onclick=\"document.getElementById('ar-w').value=1200;document.getElementById('ar-h').value=628;document.getElementById('ar-neww').value=1200;calcRealWorkspace('aspectratio')\" class=\"px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[11px] font-bold hover:bg-orange-100 dark:hover:bg-orange-950/40\">1.91:1 LinkedIn</button>\n      </div>\n    </div>\n    <div id=\"ws-out-aspectratio\" class=\"space-y-3\"></div>\n  </div>\n</div>\n</div>", "noticedays": "<div class=\"clean-card p-5 sm:p-7 space-y-5 bg-white border-2 border-orange-200\" id=\"workspace-noticedays\">\n  <div>\n    <span class=\"px-3 py-1 rounded-full bg-orange-100 text-terracottaDark text-xs font-bold\">📅 HR & Deadlines</span>\n    <h2 class=\"font-display font-extrabold text-2xl sm:text-3xl text-charcoal mt-2\">Working Days & Two Weeks Notice Last-Day Calculator</h2>\n    <p class=\"text-sm text-stone-600 mt-1\">Calculate exact business days, weekend/holiday exclusions, and your recommended final active workday.</p>\n  </div>\n<div class=\"space-y-4\">\n  <div class=\"grid grid-cols-1 md:grid-cols-2 gap-6\">\n    <div class=\"space-y-3\" oninput=\"calcRealWorkspace('noticedays')\" onchange=\"calcRealWorkspace('noticedays')\">\n      <div>\n        <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"nd-mode\">Calculator Mode</label>\n        <select id=\"nd-mode\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\">\n          <option value=\"notice\" selected>2 Weeks / Notice Period → Find Last Working Day</option>\n          <option value=\"between\">Count Working Days Between Two Dates</option>\n        </select>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"nd-start\">Notice / Start Date</label>\n          <input id=\"nd-start\" type=\"date\" value=\"2027-01-04\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"nd-end\">End Date (Date-Range Mode)</label>\n          <input id=\"nd-end\" type=\"date\" value=\"2027-01-29\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\"/>\n        </div>\n      </div>\n      <div class=\"grid grid-cols-2 gap-3\">\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"nd-len\">Notice Length</label>\n          <select id=\"nd-len\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-xs font-bold\">\n            <option value=\"14\" selected>2 Weeks (14 Calendar Days)</option>\n            <option value=\"10b\">10 Business Days</option>\n            <option value=\"30\">30 Calendar Days</option>\n            <option value=\"60\">60 Calendar Days</option>\n            <option value=\"90\">90 Calendar Days</option>\n          </select>\n        </div>\n        <div>\n          <label class=\"block text-xs font-bold text-stone-600 dark:text-stone-300 mb-1\" for=\"nd-hol\">Public Holidays in Window</label>\n          <input id=\"nd-hol\" type=\"number\" value=\"0\" min=\"0\" max=\"20\" step=\"1\" class=\"w-full px-3 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1D1D26] text-sm font-bold\"/>\n        </div>\n      </div>\n    </div>\n    <div id=\"ws-out-noticedays\" class=\"space-y-3\"></div>\n  </div>\n</div>\n</div>"};

  function wfNum(id, fb) {
      var el = document.getElementById(id);
      if (!el) return fb || 0;
      var v = parseFloat(el.value);
      return isFinite(v) ? v : (fb || 0);
    }
    function wfStr(id, fb) {
      var el = document.getElementById(id);
      return el ? el.value : (fb || '');
    }
    function wfEsc(s) {
      return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }
    function wfFmt(v, symOverride) {
      return wfMoney(v, symOverride);
    }
    function wfMoney(v, symOverride) {
      var sym = symOverride || window.GLOBAL_CURRENCY || '$';
      var n = isFinite(v) ? v : 0;
      var sign = n < 0 ? '-' : '';
      return sign + sym + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    function wfMetric(label, val, idAttr) {
      return '<div class="p-3.5 rounded-xl bg-white border border-stone-200">' +
        '<div class="text-[11px] font-bold uppercase tracking-wider text-stone-500">' + label + '</div>' +
        '<div class="font-display font-extrabold text-lg text-charcoal mt-0.5"' + (idAttr ? ' id="' + idAttr + '"' : '') + '>' + val + '</div>' +
      '</div>';
    }
    function wfHero(label, val, idAttr) {
      return '<div class="p-4 rounded-2xl bg-orange-50 border border-orange-200">' +
        '<div class="text-xs font-bold uppercase tracking-wider text-terracottaDark">' + label + '</div>' +
        '<div class="font-display font-extrabold text-2xl sm:text-3xl text-terracottaDark mt-1"' + (idAttr ? ' id="' + idAttr + '"' : '') + '>' + val + '</div>' +
      '</div>';
    }
    function wfAddInvRow() {
      var wrap = document.getElementById('wf-inv-rows');
      if (!wrap) return;
      var d = document.createElement('div');
      d.className = 'grid grid-cols-12 gap-2 wf-inv-row';
      d.innerHTML = '<input class="col-span-6 px-2.5 py-2 rounded-lg border border-stone-300 bg-white text-xs inv-desc" type="text" value="Consulting Services">' +
        '<input class="col-span-2 px-2 py-2 rounded-lg border border-stone-300 bg-white text-xs inv-qty" type="number" value="1" min="0" step="0.5">' +
        '<input class="col-span-3 px-2 py-2 rounded-lg border border-stone-300 bg-white text-xs inv-rate" type="number" value="100" min="0" step="1">' +
        '<button type="button" onclick="wfRemoveInvRow(this)" class="col-span-1 rounded-lg bg-stone-200 text-xs font-bold">×</button>';
      wrap.appendChild(d);
      calcRealWorkspace('invoice');
    }
    function wfRemoveInvRow(btn) {
      var wrap = document.getElementById('wf-inv-rows');
      if (wrap && wrap.querySelectorAll('.wf-inv-row').length > 1) {
        btn.closest('.wf-inv-row').remove();
        calcRealWorkspace('invoice');
      }
    }

    
function calcRealWorkspace(tid) {
      var out = document.getElementById('ws-out-' + tid) || document.getElementById('res-' + tid);
      if (!out) return;

      if (tid === 'loan') {
        var P = Math.max(0, wfNum('loan-p', 250000));
        var r = Math.max(0, wfNum('loan-r', 6.75)) / 12 / 100;
        var yrs = Math.max(1, Math.min(50, wfNum('loan-y', 20)));
        var extra = Math.max(0, wfNum('loan-extra', 0));
        var n = Math.round(yrs * 12);
        var emi = r > 0 ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : (P / n);
        var baseInt = Math.max(0, emi * n - P);
        var bal = P, mo = 0, actInt = 0;
        while (bal > 0.01 && mo < 720) {
          mo++;
          var mi = bal * r;
          var mp = Math.min(bal, (emi - mi) + extra);
          if (mp <= 0) break;
          bal = Math.max(0, bal - mp);
          actInt += mi;
        }
        var saved = Math.max(0, baseInt - actInt);
        var prinPct = (P + actInt) > 0 ? (P / (P + actInt) * 100) : 100;
        out.innerHTML = wfHero('Monthly EMI Payment', wfMoney(emi) + ' / mo', 'loan-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Total Interest', wfMoney(actInt), 'loan-out2') +
            wfMetric('Total Payment', wfMoney(P + actInt), 'loan-out3') +
            wfMetric('Interest Saved (Extra)', wfMoney(saved)) +
            wfMetric('Payoff Time', (mo / 12).toFixed(1) + ' yrs (' + Math.max(0, n - mo) + ' mo saved)') +
          '</div>' +
          '<div class="w-full h-3 rounded-full bg-stone-200 overflow-hidden flex"><div style="width:' + prinPct.toFixed(1) + '%" class="bg-orange-600"></div><div style="width:' + (100 - prinPct).toFixed(1) + '%" class="bg-stone-400"></div></div>' +
          '<p class="text-xs text-stone-500">Principal ' + prinPct.toFixed(1) + '% vs. Interest ' + (100 - prinPct).toFixed(1) + '%</p>';
      } else if (tid === 'compound') {
        var P = Math.max(0, wfNum('ci-p', 10000));
        var pmt = Math.max(0, wfNum('ci-m', 500));
        var r = Math.max(0, wfNum('ci-r', 8)) / 100;
        var t = Math.max(1, Math.min(60, wfNum('ci-y', 15)));
        var m = Math.max(1, wfNum('ci-f', 12));
        var apy = (Math.pow(1 + r / m, m) - 1) * 100;
        var mEff = Math.pow(1 + r / m, m / 12) - 1;
        var months = Math.round(t * 12);
        var fv = P * Math.pow(1 + r / m, m * t) + (mEff === 0 ? pmt * months : pmt * ((Math.pow(1 + mEff, months) - 1) / mEff));
        var contrib = P + pmt * months;
        var gain = Math.max(0, fv - contrib);
        out.innerHTML = wfHero('Projected Future Value', wfMoney(fv), 'compound-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Total Contributions', wfMoney(contrib), 'compound-out2') +
            wfMetric('Compound Interest Earned', wfMoney(gain), 'compound-out3') +
            wfMetric('Effective Annual Yield (APY)', apy.toFixed(2) + '%') +
            wfMetric('Growth Multiple', (contrib > 0 ? (fv / contrib).toFixed(2) : '0.00') + 'x') +
          '</div>';
      } else if (tid === 'margin') {
        var price = Math.max(0.01, wfNum('roas-price', 80));
        var cogs = Math.max(0, wfNum('roas-cogs', 22));
        var ship = Math.max(0, wfNum('roas-ship', 7.5));
        var fee = price * (Math.max(0, wfNum('roas-fee', 2.9)) / 100) + Math.max(0, wfNum('roas-fixed', 0.3));
        var targetNet = Math.max(0, wfNum('roas-net', 20));
        var profit = price - (cogs + ship + fee);
        var marginPct = (profit / price) * 100;
        var beRoas = profit > 0 ? price / profit : Infinity;
        var tRoas = (marginPct - targetNet) > 0 ? 100 / (marginPct - targetNet) : Infinity;
        out.innerHTML = wfHero('Break-Even ROAS', isFinite(beRoas) ? beRoas.toFixed(2) + 'x' : 'N/A', 'margin-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Contribution Profit / Order', wfMoney(profit), 'margin-out2') +
            wfMetric('Pre-Ad Profit Margin', marginPct.toFixed(1) + '%', 'margin-out3') +
            wfMetric('Break-Even CPA (Max Ad Spend)', wfMoney(Math.max(0, profit))) +
            wfMetric('Target ROAS (' + targetNet + '% Net)', isFinite(tRoas) ? tRoas.toFixed(2) + 'x' : 'Unachievable') +
          '</div>';
      } else if (tid === 'freelance') {
        var net = Math.max(0, wfNum('fr-net', 85000));
        var exp = Math.max(0, wfNum('fr-exp', 9600));
        var tax = Math.max(0, Math.min(70, wfNum('fr-tax', 28))) / 100;
        var off = Math.max(0, Math.min(40, wfNum('fr-off', 5)));
        var hrs = Math.max(1, wfNum('fr-hrs', 25));
        var annHrs = Math.max(1, 52 - off) * hrs;
        var gross = (net / (1 - tax)) + exp;
        var hrRate = gross / annHrs;
        out.innerHTML = wfHero('Minimum Billable Hourly Rate', wfMoney(hrRate) + ' / hr', 'freelance-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Full-Day Rate (8 hrs)', wfMoney(hrRate * 8), 'freelance-out2') +
            wfMetric('Annual Gross Revenue Needed', wfMoney(gross), 'freelance-out3') +
            wfMetric('Monthly Revenue Target', wfMoney(gross / 12)) +
            wfMetric('Annual Billable Hours', annHrs.toLocaleString('en-US') + ' hrs') +
          '</div>';
      } else if (tid === 'invoice') {
        var rows = document.querySelectorAll('#wf-inv-rows .wf-inv-row');
        var sub = 0, htmlRows = '';
        rows.forEach(function (r) {
          var d = r.querySelector('.inv-desc').value || 'Service';
          var q = Math.max(0, parseFloat(r.querySelector('.inv-qty').value) || 0);
          var rt = Math.max(0, parseFloat(r.querySelector('.inv-rate').value) || 0);
          var amt = q * rt; sub += amt;
          htmlRows += '<tr class="border-b border-stone-200"><td class="py-1.5">' + wfEsc(d) + '</td><td class="py-1.5 text-right">' + q + '</td><td class="py-1.5 text-right">' + wfMoney(rt) + '</td><td class="py-1.5 text-right font-bold">' + wfMoney(amt) + '</td></tr>';
        });
        var discPct = Math.max(0, Math.min(100, wfNum('inv-disc', 0)));
        var taxPct = Math.max(0, wfNum('inv-tax', 0));
        var disc = sub * (discPct / 100);
        var tax = (sub - disc) * (taxPct / 100);
        var grand = sub - disc + tax;
        out.innerHTML = '<div class="bg-white text-stone-900 p-5 rounded-xl border border-stone-300 text-xs space-y-3">' +
          '<div class="flex justify-between border-b-2 border-stone-900 pb-2"><div><div class="font-extrabold text-base">INVOICE</div><div class="font-bold">' + wfEsc(wfStr('inv-from')) + '</div><div class="text-stone-500">' + wfEsc(wfStr('inv-email')) + '</div></div>' +
          '<div class="text-right"><div><strong>#</strong> ' + wfEsc(wfStr('inv-num')) + '</div><div><strong>Date:</strong> ' + wfEsc(wfStr('inv-date')) + '</div><div><strong>Due:</strong> ' + wfEsc(wfStr('inv-due')) + '</div></div></div>' +
          '<div><strong>Bill To:</strong> ' + wfEsc(wfStr('inv-client')) + '</div>' +
          '<table class="w-full"><thead><tr class="border-b border-stone-300 text-stone-500"><th class="text-left py-1">Item</th><th class="text-right py-1">Qty</th><th class="text-right py-1">Rate</th><th class="text-right py-1">Amount</th></tr></thead><tbody>' + htmlRows + '</tbody></table>' +
          '<div class="text-right space-y-0.5 pt-2"><div>Subtotal: <strong id="invoice-out2">' + wfMoney(sub) + '</strong></div>' +
          (disc > 0 ? '<div>Discount: -' + wfMoney(disc) + '</div>' : '') +
          '<div>Tax: <span id="invoice-out3">' + wfMoney(tax) + '</span></div>' +
          '<div class="text-base font-extrabold pt-1 border-t border-stone-300">Total Due: <span id="invoice-out1">' + wfMoney(grand) + '</span></div></div>' +
          '<div class="text-[11px] text-stone-500 border-t border-dashed border-stone-300 pt-2">' + wfEsc(wfStr('inv-notes')) + '</div></div>';
      } else if (tid === 'wordcount') {
        var txt = wfStr('wpm-text', '');
        var tr = txt.trim();
        var words = tr ? tr.split(/\s+/).filter(Boolean).length : 0;
        var chars = txt.length;
        var charsNo = txt.replace(/\s+/g, '').length;
        var sents = tr ? tr.split(/[.!?]+/).filter(function (s) { return s.trim().length > 0; }).length : 0;
        var rWpm = Math.max(60, wfNum('wpm-read', 238));
        var sWpm = Math.max(60, wfNum('wpm-speak', 130));
        function fmtS(sec) { var s = Math.round(sec); return Math.floor(s/60) + 'm ' + (s%60 < 10 ? '0' : '') + (s%60) + 's'; }
        out.innerHTML = wfHero('Speaking Time (' + sWpm + ' WPM)', fmtS((words / sWpm) * 60), 'wordcount-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Silent Reading (' + rWpm + ' WPM)', fmtS((words / rWpm) * 60), 'wordcount-out2') +
            wfMetric('Total Words', words.toLocaleString('en-US'), 'wordcount-out3') +
            wfMetric('Characters (incl. spaces)', chars.toLocaleString('en-US')) +
            wfMetric('Sentences / Avg Word Len', sents + ' / ' + (words > 0 ? (charsNo / words).toFixed(1) : '0.0')) +
          '</div>';
      } else if (tid === 'bmi') {
        var sex = wfStr('bt-sex', 'male');
        var age = Math.max(15, wfNum('bt-age', 30));
        var w = Math.max(25, wfNum('bt-w', 74));
        var h = Math.max(100, wfNum('bt-h', 176));
        var act = wfNum('bt-act', 1.55);
        var bmi = w / ((h / 100) * (h / 100));
        var bmr = 10 * w + 6.25 * h - 5 * age + (sex === 'male' ? 5 : -161);
        var tdee = bmr * act;
        var cat = bmi < 18.5 ? 'Underweight' : (bmi < 25 ? 'Normal' : (bmi < 30 ? 'Overweight' : 'Obese'));
        out.innerHTML = wfHero('Maintenance Calories (TDEE)', Math.round(tdee).toLocaleString('en-US') + ' kcal/day', 'bmi-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('BMI & WHO Category', bmi.toFixed(1) + ' (' + cat + ')', 'bmi-out2') +
            wfMetric('Mifflin-St Jeor BMR', Math.round(bmr).toLocaleString('en-US') + ' kcal', 'bmi-out3') +
            wfMetric('Fat Loss (-500 kcal)', Math.max(1200, Math.round(tdee - 500)).toLocaleString('en-US') + ' kcal') +
            wfMetric('Lean Bulk (+300 kcal)', Math.round(tdee + 300).toLocaleString('en-US') + ' kcal') +
          '</div>';
      } else if (tid === 'cacltv') {
        var arpu = Math.max(0.01, wfNum('saas-arpu', 99));
        var gm = Math.max(1, Math.min(100, wfNum('saas-gm', 80))) / 100;
        var churn = Math.max(0.05, wfNum('saas-churn', 3.5)) / 100;
        var cac = Math.max(0.01, wfNum('saas-cac', 550));
        var life = 1 / churn;
        var mGp = arpu * gm;
        var ltv = mGp * life;
        var ratio = ltv / cac;
        var payback = cac / mGp;
        out.innerHTML = wfHero('LTV : CAC Ratio', ratio.toFixed(2) + ' : 1', 'cacltv-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Gross-Margin LTV', wfMoney(ltv), 'cacltv-out2') +
            wfMetric('CAC Payback Period', payback.toFixed(1) + ' months', 'cacltv-out3') +
            wfMetric('Avg Customer Lifespan', life.toFixed(1) + ' months') +
            wfMetric('Monthly Gross Profit / User', wfMoney(mGp)) +
          '</div>';
      } else if (tid === 'dti') {
        var inc = Math.max(1, wfNum('dti-inc', 8500));
        var house = Math.max(0, wfNum('dti-house', 2150));
        var oth = Math.max(0, wfNum('dti-auto', 420)) + Math.max(0, wfNum('dti-stu', 250)) + Math.max(0, wfNum('dti-cc', 130)) + Math.max(0, wfNum('dti-oth', 0));
        var tot = house + oth;
        var front = (house / inc) * 100;
        var back = (tot / inc) * 100;
        var status = (front <= 28 && back <= 36) ? 'Meets 28/36 Benchmark' : (back <= 43 ? 'Within 43% QM Cap' : 'Above 43% Risk Cap');
        out.innerHTML = wfHero('Back-End (Total) DTI', back.toFixed(1) + '% — ' + status, 'dti-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Front-End (Housing) DTI', front.toFixed(1) + '% (Target ≤28%)', 'dti-out2') +
            wfMetric('Total Monthly Debt', wfMoney(tot), 'dti-out3') +
            wfMetric('Non-Housing Debt', wfMoney(oth)) +
            wfMetric('Room Under 36% Cap', wfMoney(Math.max(0, inc * 0.36 - tot)) + '/mo') +
          '</div>';
      } else if (tid === 'creditpayoff') {
        var b0 = Math.max(0, wfNum('cc-bal', 6500));
        var apr = Math.max(0, wfNum('cc-apr', 24.99));
        var pmt = Math.max(1, wfNum('cc-pmt', 260));
        var minP = Math.max(1, wfNum('cc-min', 2)) / 100;
        var r = apr / 12 / 100;
        if (r > 0 && pmt <= b0 * r) {
          out.innerHTML = wfHero('Warning: Never Paid Off', 'Increase payment above ' + wfMoney(b0 * r + 10), 'creditpayoff-out1');
          return;
        }
        var b = b0, mF = 0, iF = 0;
        while (b > 0.01 && mF < 600) { mF++; var i1 = b * r; var p1 = Math.min(b + i1, pmt); iF += i1; b = b + i1 - p1; }
        var bm = b0, mM = 0, iM = 0;
        while (bm > 0.01 && mM < 600) { mM++; var i2 = bm * r; var p2 = Math.max(25, bm * minP); if (p2 <= i2 + 0.01) p2 = i2 + Math.max(1, bm * 0.01); p2 = Math.min(bm + i2, p2); iM += i2; bm = bm + i2 - p2; }
        out.innerHTML = wfHero('Debt-Free Timeline', mF + ' months (' + (mF / 12).toFixed(1) + ' yrs)', 'creditpayoff-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Total Interest (Fixed Plan)', wfMoney(iF), 'creditpayoff-out2') +
            wfMetric('Interest Saved vs. Minimums', wfMoney(Math.max(0, iM - iF)), 'creditpayoff-out3') +
            wfMetric('Total Paid (Fixed)', wfMoney(b0 + iF)) +
            wfMetric('Min-Payment Trap Duration', mM >= 600 ? '50+ yrs' : mM + ' mo (' + (mM / 12).toFixed(1) + ' yrs)') +
          '</div>';
      } else if (tid === 'salary') {
        var net = Math.max(0, wfNum('bg-net', 5200));
        var pn = Math.max(0, wfNum('bg-n', 50)), pw = Math.max(0, wfNum('bg-w', 30)), ps = Math.max(0, wfNum('bg-s', 20));
        var s = pn + pw + ps || 100;
        var needs = net * (pn / s), wants = net * (pw / s), save = net * (ps / s);
        out.innerHTML = wfHero('Annual Savings & Debt Power', wfMoney(save * 12) + ' / yr', 'salary-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Needs (' + Math.round(pn / s * 100) + '%)', wfMoney(needs) + '/mo', 'salary-out2') +
            wfMetric('Wants (' + Math.round(pw / s * 100) + '%)', wfMoney(wants) + '/mo', 'salary-out3') +
            wfMetric('Savings & Debt (' + Math.round(ps / s * 100) + '%)', wfMoney(save) + '/mo') +
            wfMetric('6-Mo Emergency Fund Goal', wfMoney(needs * 6) + (save > 0 ? ' (' + Math.ceil((needs * 6) / save) + ' mo)' : '')) +
          '</div>';
      } else if (tid === 'tax') {
        var gross = Math.max(0, wfNum('t1099-gross', 110000));
        var exp = Math.max(0, wfNum('t1099-exp', 18000));
        var st = wfStr('t1099-st', 'single');
        var stPct = Math.max(0, wfNum('t1099-state', 5)) / 100;
        var netP = Math.max(0, gross - exp);
        var seBase = netP * 0.9235;
        var ss = Math.min(seBase, 184500) * 0.124;
        var med = seBase * 0.029 + Math.max(0, seBase - (st === 'mfj' ? 250000 : 200000)) * 0.009;
        var seTax = ss + med;
        var seDed = seTax * 0.5;
        var stdDed = st === 'mfj' ? 32200 : (st === 'hoh' ? 24150 : 16100);
        var taxInc = Math.max(0, netP - seDed - stdDed);
        var br = st === 'mfj'
          ? [[24800,0.10],[100800,0.12],[211400,0.22],[403550,0.24],[512450,0.32],[768700,0.35],[Infinity,0.37]]
          : (st === 'hoh'
            ? [[17700,0.10],[67450,0.12],[105700,0.22],[201750,0.24],[256200,0.32],[640600,0.35],[Infinity,0.37]]
            : [[12400,0.10],[50400,0.12],[105700,0.22],[201775,0.24],[256225,0.32],[640600,0.35],[Infinity,0.37]]);
        var fed = 0, prev = 0;
        for (var i = 0; i < br.length; i++) { if (taxInc > prev) { fed += (Math.min(taxInc, br[i][0]) - prev) * br[i][1]; prev = br[i][0]; } }
        var stateTax = Math.max(0, netP - seDed) * stPct;
        var totTax = seTax + fed + stateTax;
        out.innerHTML = wfHero('Quarterly 1040-ES Payment (USD)', wfMoney(totTax / 4, '$') + ' / qtr', 'tax-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Self-Employment Tax (15.3%)', wfMoney(seTax, '$'), 'tax-out2') +
            wfMetric('Federal Income Tax', wfMoney(fed, '$'), 'tax-out3') +
            wfMetric('Net Schedule C Profit', wfMoney(netP, '$')) +
            wfMetric('Total Est. Tax (Eff. ' + (netP > 0 ? (totTax / netP * 100).toFixed(1) : '0.0') + '%)', wfMoney(totTax, '$')) +
          '</div><p class="text-xs text-stone-500">Includes 50% SE deduction (' + wfMoney(seDed, '$') + '). 2026 Deadlines: Apr 15, Jun 15, Sep 15, Jan 15.</p>';
      } else if (tid === 'runway') {
        var cash0 = Math.max(0, wfNum('sr-cash', 650000));
        var burn = Math.max(1, wfNum('sr-burn', 62000));
        var mrr0 = Math.max(0, wfNum('sr-mrr', 24000));
        var g = wfNum('sr-g', 8) / 100;
        var netBurn = burn - mrr0;
        var zRun = netBurn <= 0 ? Infinity : cash0 / netBurn;
        var c = cash0, m = mrr0, mo = 0, alive = false, beMo = null;
        if (netBurn <= 0) { alive = true; beMo = 0; }
        else {
          for (var k = 1; k <= 120; k++) {
            m = m * (1 + g);
            var nb = burn - m;
            if (nb <= 0) { alive = true; beMo = k; break; }
            c -= nb;
            if (c <= 0) { mo = k; break; }
            mo = k;
          }
          if (!alive && c > 0) alive = true;
        }
        out.innerHTML = wfHero('Growth-Adjusted Runway', alive ? 'Default Alive (Break-Even Mo ' + beMo + ')' : 'Default Dead (' + mo + ' mo)', 'runway-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Monthly Net Burn', netBurn <= 0 ? 'Cash Positive' : wfMoney(netBurn), 'runway-out2') +
            wfMetric('Zero-Growth Runway Floor', isFinite(zRun) ? zRun.toFixed(1) + ' months' : 'Infinite', 'runway-out3') +
            wfMetric('Monthly Gross Burn', wfMoney(burn)) +
            wfMetric('Burn Multiple (Net/MRR)', mrr0 > 0 ? Math.max(0, netBurn / mrr0).toFixed(2) + 'x' : 'N/A') +
          '</div>';
      } else if (tid === 'retirement') {
        var age = Math.max(18, wfNum('fire-age', 31));
        var port = Math.max(0, wfNum('fire-port', 85000));
        var exp = Math.max(1000, wfNum('fire-exp', 48000));
        var save = Math.max(0, wfNum('fire-save', 2200));
        var ret = Math.max(0.1, wfNum('fire-ret', 7)) / 100;
        var swr = Math.max(1, wfNum('fire-swr', 4)) / 100;
        var fireNum = exp / swr;
        var mr = ret / 12, bal = port, mo = 0;
        while (bal < fireNum && mo < 720) { mo++; bal = bal * (1 + mr) + save; }
        var yrs = mo / 12;
        out.innerHTML = wfHero('Your FIRE Number (' + (1 / swr).toFixed(0) + 'x)', wfMoney(fireNum), 'retirement-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Years to FIRE', mo >= 720 ? '60+ yrs' : yrs.toFixed(1) + ' years', 'retirement-out2') +
            wfMetric('Projected FIRE Age', mo >= 720 ? '90+' : (age + yrs).toFixed(1) + ' yrs old', 'retirement-out3') +
            wfMetric('Safe Monthly Passive Income', wfMoney(exp / 12) + '/mo') +
            wfMetric('Current Progress', Math.min(100, (port / fireNum * 100)).toFixed(1) + '%') +
          '</div>';
      } else if (tid === 'refinance') {
        var bal = Math.max(100, wfNum('ref-bal', 320000));
        var r1 = Math.max(0, wfNum('ref-cur-r', 7.25)) / 12 / 100;
        var n1 = Math.max(1, Math.round(wfNum('ref-cur-y', 24) * 12));
        var r2 = Math.max(0, wfNum('ref-new-r', 6.00)) / 12 / 100;
        var n2 = Math.max(1, Math.round(wfNum('ref-new-y', 20) * 12));
        var cost = Math.max(0, wfNum('ref-cost', 5200));
        var p1 = r1 > 0 ? (bal * r1 * Math.pow(1 + r1, n1)) / (Math.pow(1 + r1, n1) - 1) : bal / n1;
        var p2 = r2 > 0 ? (bal * r2 * Math.pow(1 + r2, n2)) / (Math.pow(1 + r2, n2) - 1) : bal / n2;
        var mSave = p1 - p2;
        var int1 = p1 * n1 - bal, int2 = p2 * n2 - bal;
        var netLife = int1 - (int2 + cost);
        var beMo = mSave > 0 ? Math.ceil(cost / mSave) : null;
        out.innerHTML = wfHero('Refinance Break-Even Point', beMo ? beMo + ' months (' + (beMo / 12).toFixed(1) + ' yrs)' : 'Higher Monthly Payment', 'refinance-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Current vs. New P&I', wfMoney(p1) + ' → ' + wfMoney(p2), 'refinance-out2') +
            wfMetric('Monthly Cash-Flow Change', (mSave >= 0 ? '+' : '') + wfMoney(mSave) + '/mo', 'refinance-out3') +
            wfMetric('Net Lifetime Savings (After Costs)', (netLife >= 0 ? '+' : '') + wfMoney(netLife)) +
            wfMetric('Remaining vs. New Interest', wfMoney(int1) + ' vs ' + wfMoney(int2)) +
          '</div>';
      } else if (tid === 'rental') {
        var price = Math.max(1000, wfNum('ren-price', 300000));
        var downPct = Math.max(0, Math.min(100, wfNum('ren-down', 25))) / 100;
        var close = Math.max(0, wfNum('ren-close', 9000));
        var rent = Math.max(0, wfNum('ren-rent', 2650));
        var vac = Math.max(0, Math.min(80, wfNum('ren-vac', 6))) / 100;
        var opex = Math.max(0, wfNum('ren-exp', 820));
        var mr = Math.max(0, wfNum('ren-rate', 6.75)) / 12 / 100;
        var loan = price * (1 - downPct);
        var cashIn = price * downPct + close;
        var pmt = loan > 0 ? (mr > 0 ? (loan * mr * Math.pow(1 + mr, 360)) / (Math.pow(1 + mr, 360) - 1) : loan / 360) : 0;
        var annNoi = (rent * (1 - vac) - opex) * 12;
        var capRate = (annNoi / price) * 100;
        var annCf = annNoi - pmt * 12;
        var coc = cashIn > 0 ? (annCf / cashIn) * 100 : 0;
        out.innerHTML = wfHero('Cap Rate / Cash-on-Cash ROI', capRate.toFixed(2) + '% Cap  •  ' + coc.toFixed(2) + '% CoC', 'rental-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Annual NOI', wfMoney(annNoi), 'rental-out2') +
            wfMetric('Monthly Net Cash Flow', (annCf >= 0 ? '+' : '') + wfMoney(annCf / 12) + '/mo', 'rental-out3') +
            wfMetric('Monthly Mortgage (30-Yr)', wfMoney(pmt)) +
            wfMetric('Total Cash Invested', wfMoney(cashIn)) +
          '</div>';
      } else if (tid === 'emergency') {
        var exp = Math.max(100, wfNum('em-exp', 3200));
        var tgtMo = Math.max(1, wfNum('em-mo', 6));
        var cur = Math.max(0, wfNum('em-cur', 4500));
        var add = Math.max(0, wfNum('em-add', 800));
        var apy = Math.max(0, wfNum('em-apy', 4.25)) / 100;
        var target = exp * tgtMo;
        var gap = Math.max(0, target - cur);
        var bal = cur, mo = 0, mr = Math.pow(1 + apy, 1/12) - 1;
        while (bal < target && mo < 600 && (add > 0 || (bal > 0 && mr > 0))) { mo++; bal = bal * (1 + mr) + add; }
        out.innerHTML = wfHero('Emergency Fund Target (' + tgtMo + ' Mo)', wfMoney(target), 'emergency-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Remaining Shortfall', wfMoney(gap), 'emergency-out2') +
            wfMetric('Time to Full Target', gap <= 0 ? 'Fully Funded!' : (mo >= 600 ? '50+ yrs' : mo + ' months'), 'emergency-out3') +
            wfMetric('Current Runway Covered', (cur / exp).toFixed(1) + ' months') +
            wfMetric('Est. Annual HYSA Interest at Goal', wfMoney(target * apy) + '/yr') +
          '</div>';
      } else if (tid === 'nrr') {
        var st = Math.max(1, wfNum('nrr-start', 100000));
        var ex = Math.max(0, wfNum('nrr-exp', 22000));
        var co = Math.max(0, wfNum('nrr-con', 4000));
        var ch = Math.max(0, wfNum('nrr-ch', 7000));
        var yoy = wfNum('nrr-yoy', 36);
        var fcf = wfNum('nrr-fcf', 8);
        var nrr = ((st + ex - co - ch) / st) * 100;
        var grr = Math.max(0, ((st - co - ch) / st) * 100);
        var r40 = yoy + fcf;
        out.innerHTML = wfHero('Net Revenue Retention (NRR)', nrr.toFixed(1) + '%', 'nrr-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Gross Revenue Retention (GRR)', grr.toFixed(1) + '%', 'nrr-out2') +
            wfMetric('Rule of 40 Score', r40.toFixed(1) + '% (' + (r40 >= 40 ? 'Passes ≥40%' : 'Below 40%') + ')', 'nrr-out3') +
            wfMetric('Ending Cohort MRR', wfMoney(st + ex - co - ch)) +
            wfMetric('Net Expansion / Churn', ((ex - co - ch) >= 0 ? '+' : '') + wfMoney(ex - co - ch)) +
          '</div>';
      } else if (tid === 'inflation') {
        var amt = Math.max(0, wfNum('inf-amt', 100000));
        var ir = Math.max(0, wfNum('inf-r', 3.2)) / 100;
        var yrs = Math.max(1, wfNum('inf-y', 15));
        var realVal = amt / Math.pow(1 + ir, yrs);
        var futureEq = amt * Math.pow(1 + ir, yrs);
        var lossPct = amt > 0 ? ((amt - realVal) / amt) * 100 : 0;
        out.innerHTML = wfHero('Future Purchasing Power (Today\'s Dollars)', wfMoney(realVal), 'inflation-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Cumulative Purchasing Power Lost', lossPct.toFixed(1) + '%', 'inflation-out2') +
            wfMetric('Future Nominal Amount Needed', wfMoney(futureEq), 'inflation-out3') +
            wfMetric('Dollar Value Eroded', '-' + wfMoney(amt - realVal)) +
            wfMetric('Cumulative Inflation Factor', (Math.pow(1 + ir, yrs)).toFixed(2) + 'x') +
          '</div>';
      } else if (tid === 'capgains') {
        var buy = Math.max(0, wfNum('cg-buy', 30000));
        var sell = Math.max(0, wfNum('cg-sell', 50000));
        var hold = wfStr('cg-hold', 'long');
        var fst = wfStr('cg-st', 'single');
        var ord = Math.max(0, wfNum('cg-inc', 95000));
        var gain = sell - buy;
        var fedTax = 0, niit = 0;
        if (gain > 0) {
          if (hold === 'long') {
            var b0 = fst === 'mfj' ? 98900 : (fst === 'hoh' ? 66200 : 49450);
            var b15 = fst === 'mfj' ? 613700 : (fst === 'hoh' ? 579600 : 545500);
            var rem = gain, cursor = ord;
            if (cursor < b0) { var z = Math.min(rem, b0 - cursor); rem -= z; cursor += z; }
            if (rem > 0 && cursor < b15) { var m15 = Math.min(rem, b15 - cursor); fedTax += m15 * 0.15; rem -= m15; cursor += m15; }
            if (rem > 0) { fedTax += rem * 0.20; }
          } else {
            var br = fst === 'mfj'
              ? [[24800,0.10],[100800,0.12],[211400,0.22],[403550,0.24],[512450,0.32],[768700,0.35],[Infinity,0.37]]
              : [[12400,0.10],[50400,0.12],[105700,0.22],[201775,0.24],[256225,0.32],[640600,0.35],[Infinity,0.37]];
            function ordTax(inc) { var tx = 0, pr = 0; for (var j=0;j<br.length;j++){ if(inc>pr){ tx += (Math.min(inc, br[j][0])-pr)*br[j][1]; pr=br[j][0]; } } return tx; }
            fedTax = ordTax(ord + gain) - ordTax(ord);
          }
          var niitTh = fst === 'mfj' ? 250000 : 200000;
          var niitBase = Math.min(gain, Math.max(0, (ord + gain) - niitTh));
          niit = niitBase * 0.038;
        }
        var totTax = fedTax + niit;
        var eff = gain > 0 ? (totTax / gain) * 100 : 0;
        out.innerHTML = wfHero('Estimated Federal Capital Gains Tax', gain <= 0 ? '$0.00 (Capital Loss)' : wfMoney(totTax, '$'), 'capgains-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Realized Gain / Loss', (gain >= 0 ? '+' : '') + wfMoney(gain, '$'), 'capgains-out2') +
            wfMetric('Net After-Tax Profit', wfMoney(gain - totTax, '$'), 'capgains-out3') +
            wfMetric('Effective Tax on Gain', eff.toFixed(1) + '% (' + (hold === 'long' ? 'Long-Term' : 'Short-Term') + ')') +
            wfMetric('3.8% NIIT Surtax', wfMoney(niit, '$')) +
          '</div>';
      } else if (tid === 'rentvsbuy') {
        var price = Math.max(50000, wfNum('rvb-price', 450000));
        var downPct = Math.max(3, Math.min(80, wfNum('rvb-down', 20))) / 100;
        var mRate = Math.max(0.1, wfNum('rvb-rate', 6.5)) / 12 / 100;
        var appRate = Math.max(0, wfNum('rvb-app', 3.5)) / 100;
        var rent0 = Math.max(100, wfNum('rvb-rent', 2400));
        var rInf = Math.max(0, wfNum('rvb-rinf', 3.0)) / 100;
        var invRate = Math.max(0, wfNum('rvb-inv', 8.0)) / 12 / 100;
        var yrs = Math.max(1, Math.min(30, Math.round(wfNum('rvb-yrs', 10))));

        var downAmt = price * downPct;
        var buyClose = price * 0.03;
        var loanBal = price - downAmt;
        var pmt = (loanBal * mRate * Math.pow(1 + mRate, 360)) / (Math.pow(1 + mRate, 360) - 1);

        var homeVal = price;
        var curRent = rent0;
        var renterPort = downAmt + buyClose;
        var totalBuyOut = downAmt + buyClose;
        var totalRentOut = 0;

        for (var m = 1; m <= yrs * 12; m++) {
          var intr = loanBal * mRate;
          var prin = Math.min(loanBal, pmt - intr);
          loanBal = Math.max(0, loanBal - prin);
          var propTaxMaintIns = (homeVal * 0.025) / 12;
          var monthlyBuyCost = pmt + propTaxMaintIns;
          totalBuyOut += monthlyBuyCost;
          totalRentOut += curRent;

          var diff = monthlyBuyCost - curRent;
          renterPort = renterPort * (1 + invRate) + diff;
          if (m % 12 === 0) {
            homeVal = homeVal * (1 + appRate);
            curRent = curRent * (1 + rInf);
          }
        }
        var sellCosts = homeVal * 0.06;
        var buyerNetWorth = homeVal - loanBal - sellCosts;
        var diffNw = buyerNetWorth - renterPort;
        var verdict = diffNw >= 0
          ? 'BUYING WINS by +' + wfMoney(diffNw)
          : 'RENT & INVEST WINS by +' + wfMoney(Math.abs(diffNw));

        out.innerHTML = wfHero(yrs + '-Year Net Worth Verdict', verdict, 'rentvsbuy-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Buyer Net Equity (After 6% Sale)', wfMoney(buyerNetWorth), 'rentvsbuy-out2') +
            wfMetric('Renter Invested Portfolio', wfMoney(renterPort), 'rentvsbuy-out3') +
            wfMetric('Est. Year-' + yrs + ' Home Value', wfMoney(homeVal)) +
            wfMetric('Monthly Mortgage P&I', wfMoney(pmt) + '/mo') +
          '</div>' +
          '<p class="text-xs text-stone-500">Assumes 3% buyer closing costs, 2.5%/yr combined property tax + insurance + 1% maintenance, and 6% agent/closing sale fee.</p>';
      } else if (tid === 'quitw2') {
        var sal = Math.max(10000, wfNum('qw2-sal', 95000));
        var hcMo = Math.max(0, wfNum('qw2-hc', 600));
        var matchPct = Math.max(0, Math.min(25, wfNum('qw2-match', 4.0))) / 100;
        var swMo = Math.max(0, wfNum('qw2-sw', 450));
        var wksOff = Math.max(0, Math.min(35, wfNum('qw2-off', 4)));
        var billHrs = Math.max(1, wfNum('qw2-hrs', 25));
        var signedRet = Math.max(0, wfNum('qw2-ret', 4500));
        var cashSaved = Math.max(0, wfNum('qw2-cash', 28000));

        var empFica = Math.min(sal, 184500) * 0.062 + sal * 0.0145;
        var empMatch = sal * matchPct;
        var annHc = hcMo * 12;
        var annSw = swMo * 12;
        var reqGross1099 = sal + empFica + empMatch + annHc + annSw;
        var multiplier = reqGross1099 / sal;

        var workWks = Math.max(1, 52 - wksOff);
        var annBillHrs = workWks * billHrs;
        var hrFloor = reqGross1099 / annBillHrs;
        var reqMoGross = reqGross1099 / 12;

        var retCoverPct = Math.min(100, (signedRet / reqMoGross) * 100);
        var estMoBurn = (sal * 0.60) / 12 + hcMo + swMo;
        var runwayMo = estMoBurn > 0 ? (cashSaved / estMoBurn) : 0;

        var readyScore = Math.min(100, Math.round((retCoverPct * 0.55) + (Math.min(6, runwayMo) / 6 * 45)));
        var verdict = (readyScore >= 75 && runwayMo >= 5)
          ? 'READY TO LEAP (' + readyScore + '/100 Score)'
          : (readyScore >= 50
            ? 'ALMOST READY (' + readyScore + '/100 — Build Retainer/Runway)'
            : 'HIGH RISK (' + readyScore + '/100 — Stay W-2 While Building)');

        out.innerHTML = wfHero('Break-Even 1099 Gross & Readiness', wfMoney(reqGross1099) + '/yr  •  ' + verdict, 'quitw2-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Minimum Billable Hourly Floor', wfMoney(hrFloor) + '/hr (' + annBillHrs + ' hrs/yr)', 'quitw2-out2') +
            wfMetric('1099 vs. W-2 Multiplier', multiplier.toFixed(2) + 'x of W-2 Base (' + wfMoney(reqMoGross) + '/mo)', 'quitw2-out3') +
            wfMetric('Hidden W-2 Benefits Replaced', wfMoney(empFica + empMatch + annHc) + '/yr (FICA+401k+Health)') +
            wfMetric('Retainer Coverage / Cash Runway', retCoverPct.toFixed(0) + '% Covered  •  ' + runwayMo.toFixed(1) + ' Mo Runway') +
          '</div>' +
          '<p class="text-xs text-stone-500">Includes 7.65% employer FICA half (' + wfMoney(empFica) + '), ' + (matchPct * 100).toFixed(1) + '% 401(k) match (' + wfMoney(empMatch) + '), health insurance (' + wfMoney(annHc) + '), and business overhead (' + wfMoney(annSw) + ').</p>';
      } else if (tid === 'scorp') {
        var rev = Math.max(0, wfNum('sc-rev', 175000));
        var exp = Math.max(0, wfNum('sc-exp', 25000));
        var netBeforeSal = Math.max(0, rev - exp);
        var sal = Math.min(netBeforeSal, Math.max(0, wfNum('sc-sal', 72000)));
        var cpaCost = Math.max(0, wfNum('sc-cpa', 2400));
        var futaCost = Math.max(0, wfNum('sc-futa', 650));

        // 1. Default LLC / Sole Proprietor Schedule C SE Tax (2026 SS cap $184,500)
        var seBase = netBeforeSal * 0.9235;
        var llcSs = Math.min(seBase, 184500) * 0.124;
        var llcMed = seBase * 0.029 + Math.max(0, seBase - 200000) * 0.009;
        var llcSeTax = llcSs + llcMed;

        // 2. S-Corp W-2 FICA (Employer 7.65% + Employee 7.65% on W-2 Salary only)
        var scSs = Math.min(sal, 184500) * 0.124;
        var scMed = sal * 0.029 + Math.max(0, sal - 200000) * 0.009;
        var scFicaTax = scSs + scMed;

        var totalScorpAdmin = cpaCost + futaCost;
        var grossPayrollTaxSaved = llcSeTax - scFicaTax;
        var netAnnualSavings = grossPayrollTaxSaved - totalScorpAdmin;
        var k1Dist = Math.max(0, netBeforeSal - sal - (scFicaTax * 0.5) - totalScorpAdmin);
        var salRatio = netBeforeSal > 0 ? (sal / netBeforeSal) * 100 : 0;

        var verdict = netAnnualSavings >= 1500
          ? 'S-CORP WINS: Saves +' + wfMoney(netAnnualSavings, '$') + '/yr Net'
          : (netAnnualSavings > 0
            ? 'BORDERLINE (+' + wfMoney(netAnnualSavings, '$') + '/yr — Wait for Higher Profit)'
            : 'KEEP SIMPLE LLC (S-Corp Costs ' + wfMoney(Math.abs(netAnnualSavings), '$') + ' More)');

        out.innerHTML = wfHero('Net Annual S-Corp Tax Savings (After Fees)', verdict, 'scorp-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Sole Prop LLC SE Tax (15.3%)', wfMoney(llcSeTax, '$') + '/yr', 'scorp-out2') +
            wfMetric('S-Corp W-2 FICA Tax', wfMoney(scFicaTax, '$') + '/yr (' + salRatio.toFixed(0) + '% Salary)', 'scorp-out3') +
            wfMetric('SE Tax Free K-1 Distribution', wfMoney(k1Dist, '$') + '/yr') +
            wfMetric('Gross Tax Saved vs. Admin Fees', '+' + wfMoney(grossPayrollTaxSaved, '$') + ' vs. -' + wfMoney(totalScorpAdmin, '$')) +
          '</div>' +
          '<p class="text-xs text-stone-500">Applies 2026 $184,500 Social Security cap. Keep W-2 salary reasonable (typically 40%–60% of net profit for solo service businesses) to satisfy IRS Rev. Rul. 74-44.</p>';
      } else if (tid === 'remoteoffer') {
        var HUBS = {
          dubai:     { name: 'Dubai, UAE',       effTax: function(s){ return 0; }, colYr: 44400 },
          singapore: { name: 'Singapore',        effTax: function(s){ return Math.max(0, (s - 15000) * 0.095); }, colYr: 48000 },
          austin:    { name: 'Austin, TX',       effTax: function(s){ var fed = Math.max(0, s - 16100) * 0.172; var fica = Math.min(s, 184500)*0.062 + s*0.0145; return fed + fica; }, colYr: 39600 },
          nyc:       { name: 'New York City',    effTax: function(s){ var fed = Math.max(0, s - 16100) * 0.172; var st = s * 0.092; var fica = Math.min(s, 184500)*0.062 + s*0.0145; return fed + st + fica; }, colYr: 62400 },
          london:    { name: 'London, UK',       effTax: function(s){ var inc = Math.max(0, s - 16000) * 0.275; var ni = Math.max(0, Math.min(s, 64000) - 16000)*0.08 + Math.max(0, s - 64000)*0.02; return inc + ni; }, colYr: 52800 },
          berlin:    { name: 'Berlin, Germany',  effTax: function(s){ var inc = Math.max(0, s - 13000) * 0.285; var soc = Math.min(s, 96000) * 0.195; return inc + soc; }, colYr: 36000 },
          lisbon:    { name: 'Lisbon, Portugal', effTax: function(s){ var inc = Math.max(0, s - 8000) * 0.30; var soc = s * 0.11; return inc + soc; }, colYr: 30000 },
          toronto:   { name: 'Toronto, Canada',  effTax: function(s){ var inc = Math.max(0, s - 11000) * 0.265; var cpp = Math.min(s, 55000) * 0.065; return inc + cpp; }, colYr: 42000 }
        };
        var ca = wfStr('ro-city-a', 'austin'), cb = wfStr('ro-city-b', 'london');
        var sa = Math.max(10000, wfNum('ro-sal-a', 100000)), sb = Math.max(10000, wfNum('ro-sal-b', 100000));
        var mult = Math.max(0.5, wfNum('ro-life', 1.0));
        var yrs = Math.max(1, wfNum('ro-yrs', 5));

        var ha = HUBS[ca] || HUBS.austin, hb = HUBS[cb] || HUBS.london;
        var taxA = ha.effTax(sa), taxB = hb.effTax(sb);
        var netA = Math.max(0, sa - taxA), netB = Math.max(0, sb - taxB);
        var colA = ha.colYr * mult, colB = hb.colYr * mult;
        var saveA = netA - colA, saveB = netB - colB;
        var diffYr = saveA - saveB;
        var fvFactor = (Math.pow(1.07, yrs) - 1) / 0.07;
        var wealthGap = Math.abs(diffYr) * fvFactor;

        var winner = diffYr >= 0
          ? ha.name + ' WINS by +' + wfMoney(diffYr, '$') + '/yr'
          : hb.name + ' WINS by +' + wfMoney(Math.abs(diffYr), '$') + '/yr';

        out.innerHTML = wfHero('True Annual Savings Winner', winner, 'remoteoffer-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric(ha.name + ' Net / Savings', wfMoney(netA, '$') + ' net (' + (saveA>=0?'+':'') + wfMoney(saveA, '$') + ' saved)', 'remoteoffer-out2') +
            wfMetric(hb.name + ' Net / Savings', wfMoney(netB, '$') + ' net (' + (saveB>=0?'+':'') + wfMoney(saveB, '$') + ' saved)', 'remoteoffer-out3') +
            wfMetric('Effective Tax Rate (A vs. B)', (taxA/sa*100).toFixed(1) + '% vs. ' + (taxB/sb*100).toFixed(1) + '%') +
            wfMetric(yrs + '-Year Invested Wealth Gap (7%)', '+' + wfMoney(wealthGap, '$')) +
          '</div>' +
          '<p class="text-xs text-stone-500">US citizens remain subject to worldwide IRS filing (use FEIE up to ~$130k+ if qualifying abroad). Living costs reflect 1-BR urban rent, groceries, transit, and healthcare baseline.</p>';
      } else if (tid === 'speechplanner') {
        var totMin = Math.max(1, wfNum('sp-mins', 12));
        var qaMin = Math.max(0, Math.min(totMin - 0.5, wfNum('sp-qa', 0)));
        var wpm = Math.max(80, wfNum('sp-wpm', 130));
        var bufPct = Math.max(0, Math.min(40, wfNum('sp-buf', 15))) / 100;
        var slides = Math.max(0, Math.round(wfNum('sp-slides', 10)));

        var activeMin = Math.max(0.5, totMin - qaMin);
        var effectiveMin = activeMin * (1 - bufPct);
        var targetWords = Math.round(effectiveMin * wpm);
        var rawNoBufWords = Math.round(activeMin * wpm);
        var recSlides = Math.max(1, Math.round(activeMin * 0.85));
        var secPerSlide = slides > 0 ? Math.round((activeMin * 60) / slides) : 0;
        var wordsPerSlide = slides > 0 ? Math.round(targetWords / slides) : 0;
        var pagesDouble = (targetWords / 250).toFixed(1);

        out.innerHTML = wfHero('Recommended Script Length', targetWords.toLocaleString() + ' words', 'speechplanner-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Raw Continuous Cap (0% Buffer)', rawNoBufWords.toLocaleString() + ' words max', 'speechplanner-out2') +
            wfMetric('Active Speaking vs. Buffer', effectiveMin.toFixed(1) + ' min talk • ' + (activeMin - effectiveMin).toFixed(1) + ' min pauses', 'speechplanner-out3') +
            wfMetric('Pacing Per Slide (' + (slides || recSlides) + ' slides)', slides > 0 ? (secPerSlide + ' sec / ~' + wordsPerSlide + ' words') : ('Recommended: ~' + recSlides + ' slides')) +
            wfMetric('Double-Spaced Script Pages', '~' + pagesDouble + ' pages (250 w/pg)') +
          '</div>' +
          '<p class="text-xs text-stone-500">Checkpoint: You should reach word #' + Math.round(targetWords / 2).toLocaleString() + ' at exactly ' + (activeMin / 2).toFixed(1) + ' minutes to finish cleanly on schedule.</p>';
      } else if (tid === 'houseafford') {
        var inc = Math.max(10000, wfNum('ha-inc', 95000));
        var price = Math.max(25000, wfNum('ha-price', 400000));
        var dpPct = Math.max(0, Math.min(80, wfNum('ha-dp', 10)));
        var rate = Math.max(0.5, wfNum('ha-rate', 7.23));
        var taxPct = Math.max(0, wfNum('ha-tax', 1.15));
        var insMo = Math.max(0, wfNum('ha-ins', 185));
        var debtMo = Math.max(0, wfNum('ha-debt', 350));

        var grossMo = inc / 12;
        var dpAmt = price * (dpPct / 100);
        var loan = Math.max(0, price - dpAmt);
        var r = (rate / 100) / 12;
        var n = 360;
        var pi = loan > 0 ? loan * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : 0;
        var taxMo = (price * (taxPct / 100)) / 12;
        var pmiMo = dpPct >= 20 ? 0 : (loan * 0.0075) / 12;
        var totalPiti = pi + taxMo + insMo + pmiMo;

        var feDti = (totalPiti / grossMo) * 100;
        var beDti = ((totalPiti + debtMo) / grossMo) * 100;
        var cashToClose = dpAmt + (price * 0.03);

        var maxHousing28 = Math.max(0, grossMo * 0.28 - insMo);
        var pmtFactor = (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        var pmiRateFactor = dpPct >= 20 ? 0 : (0.0075 / 12);
        var denom = (1 - dpPct / 100) * (pmtFactor + pmiRateFactor) + (taxPct / 100) / 12;
        var safePrice28 = denom > 0 ? Math.round(maxHousing28 / denom) : 0;

        var verdict = beDti <= 36 && feDti <= 28 ? 'Comfortable (Passes 28/36)' : (beDti <= 43 ? 'Stretch Budget (Lender Approvable)' : (beDti <= 50 ? 'High-Risk Stretch (Needs Strong Reserves)' : 'Over Conventional Limit (>50% DTI)'));

        out.innerHTML = wfHero('Total Monthly PITI + PMI (' + verdict + ')', wfFmt(totalPiti) + '/mo', 'houseafford-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Front-End Housing DTI', feDti.toFixed(1) + '% (Target &le; 28%)', 'houseafford-out2') +
            wfMetric('Back-End Total DTI', beDti.toFixed(1) + '% (Fannie Mae &le; 45%)', 'houseafford-out3') +
            wfMetric('P&I + Tax + Ins + PMI', wfFmt(pi) + ' + ' + wfFmt(taxMo) + ' + ' + wfFmt(insMo) + ' + ' + wfFmt(pmiMo)) +
            wfMetric('28% Rule Safe Home Price', wfFmt(safePrice28) + ' (Cash to Close: ' + wfFmt(cashToClose) + ')') +
          '</div>' +
          '<p class="text-xs text-stone-500">Monthly Gross Income: ' + wfFmt(grossMo) + ' • Loan Amount: ' + wfFmt(loan) + ' • Estimated Closing Costs (3%): ' + wfFmt(price * 0.03) + '.</p>';
                        } else if (tid === 'timesheet') {
        var rate = Math.max(0, wfNum('ts-rate', 30));
        var otCap = Math.max(1, wfNum('ts-otcap', 40));
        var totMin = 0, daysWorked = 0;
        function parseHM(v) { if (!v || v.indexOf(':') === -1) return null; var p = v.split(':'); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
        for (var i = 0; i < 7; i++) {
          var sEl = document.getElementById('ts-s' + i);
          var eEl = document.getElementById('ts-e' + i);
          var bMin = Math.max(0, wfNum('ts-b' + i, 0));
          var sm = parseHM(sEl ? sEl.value : '');
          var em = parseHM(eEl ? eEl.value : '');
          if (sm !== null && em !== null) {
            var diff = em - sm;
            if (diff < 0) diff += 1440;
            var netM = Math.max(0, diff - bMin);
            if (netM > 0) { totMin += netM; daysWorked++; }
          }
        }
        var decHrs = totMin / 60;
        var wholeH = Math.floor(totMin / 60);
        var remM = Math.round(totMin % 60);
        var regHrs = Math.min(decHrs, otCap);
        var otHrs = Math.max(0, decHrs - otCap);
        var regPay = regHrs * rate;
        var otPay = otHrs * rate * 1.5;
        var gross = regPay + otPay;
        out.innerHTML = wfHero('Total Weekly Hours', decHrs.toFixed(2) + ' hrs (' + wholeH + 'h ' + remM + 'm)', 'timesheet-out1') +
          wfMetric('Weekly Gross Pay', wfFmt(gross) + ' (' + daysWorked + ' shift days)', 'timesheet-out2') +
          wfMetric('Regular Hours & Pay', regHrs.toFixed(2) + ' hrs • ' + wfFmt(regPay), 'timesheet-out3') +
          wfMetric('1.5x Overtime Hours & Pay', otHrs.toFixed(2) + ' hrs • ' + wfFmt(otPay), 'ts-out4') +
          wfMetric('Projected Monthly / Annual Gross', wfFmt(gross * 4.333) + '/mo • ' + wfFmt(gross * 52) + '/yr', 'ts-out5') +
          '<p class="text-xs text-stone-500 pt-1"><strong>Payroll tip:</strong> Always bill using decimal hours (' + decHrs.toFixed(2) + '), not clock notation (' + wholeH + '.' + (remM < 10 ? '0' : '') + remM + ').</p>';
      } else if (tid === 'aspectratio') {
        var w = Math.max(1, Math.round(wfNum('ar-w', 1920)));
        var h = Math.max(1, Math.round(wfNum('ar-h', 1080)));
        var newW = Math.max(1, Math.round(wfNum('ar-neww', 1200)));
        function arGcd(a, b) { while (b) { var t = b; b = a % b; a = t; } return a || 1; }
        var g = arGcd(w, h);
        var rw = w / g, rh = h / g;
        var decR = w / h;
        var newH = Math.round(newW * (h / w));
        var mp = (w * h) / 1000000;
        var orient = w > h ? 'Landscape (Horizontal)' : (h > w ? 'Portrait (Vertical)' : 'Square (1:1)');
        var known = (rw === 16 && rh === 9) ? 'YouTube / 4K Widescreen' : ((rw === 9 && rh === 16) ? 'Shorts / Reels / TikTok' : ((rw === 2 && rh === 3) ? 'Pinterest Standard Pin' : ((rw === 4 && rh === 5) ? 'Instagram Portrait Feed' : ((rw === 1 && rh === 1) ? 'Universal Square' : (Math.abs(decR - 1.91) < 0.03 ? 'LinkedIn / Open Graph Card' : 'Custom Proportion')))));
        out.innerHTML = wfHero('Aspect Ratio: ' + rw + ':' + rh, decR.toFixed(2) + ':1  •  ' + known, 'aspectratio-out1') +
          wfMetric('Proportional Resize Output', newW.toLocaleString() + ' × ' + newH.toLocaleString() + ' px', 'aspectratio-out2') +
          wfMetric('Original Resolution & Megapixels', w.toLocaleString() + ' × ' + h.toLocaleString() + ' px (' + mp.toFixed(2) + ' MP)', 'aspectratio-out3') +
          wfMetric('Orientation', orient, 'ar-out4') +
          '<p class="text-xs text-stone-500 pt-1"><strong>Creator tip:</strong> Need native 300-DPI print math? Try our DPI to Pixels Calculator or browse ready-sized 4K assets on stock.workflowora.com.</p>';
      } else if (tid === 'noticedays') {
        var modeEl = document.getElementById('nd-mode');
        var mode = modeEl ? modeEl.value : 'notice';
        var sVal = (document.getElementById('nd-start') || {}).value || '2027-01-04';
        var eVal = (document.getElementById('nd-end') || {}).value || '2027-01-29';
        var lenVal = (document.getElementById('nd-len') || {}).value || '14';
        var hols = Math.max(0, Math.round(wfNum('nd-hol', 0)));
        function pDate(s) { var p = s.split('-'); return new Date(parseInt(p[0],10), parseInt(p[1],10)-1, parseInt(p[2],10)); }
        function fmtDate(d) { return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }); }
        var dStart = pDate(sVal);
        if (mode === 'notice') {
          var dEnd = new Date(dStart.getTime());
          var bDays = 0, wEnds = 0;
          if (lenVal === '10b') {
            var count = 0;
            while (count < 10) {
              var dw = dEnd.getDay();
              if (dw !== 0 && dw !== 6) count++;
              if (count < 10) dEnd.setDate(dEnd.getDate() + 1);
            }
          } else {
            var cal = parseInt(lenVal, 10) || 14;
            dEnd.setDate(dEnd.getDate() + cal - 1);
            if (dEnd.getDay() === 6) dEnd.setDate(dEnd.getDate() - 1);
            else if (dEnd.getDay() === 0) dEnd.setDate(dEnd.getDate() - 2);
          }
          var cur = new Date(dStart.getTime());
          while (cur <= dEnd) {
            var day = cur.getDay();
            if (day === 0 || day === 6) wEnds++; else bDays++;
            cur.setDate(cur.getDate() + 1);
          }
          var netWork = Math.max(0, bDays - hols);
          var totCal = Math.round((dEnd - dStart) / 86400000) + 1;
          out.innerHTML = wfHero('Recommended Last Working Day', fmtDate(dEnd), 'noticedays-out1') +
            wfMetric('Net Working Days', netWork + ' business days (' + (netWork * 8) + ' standard work hrs)', 'noticedays-out2') +
            wfMetric('Calendar Span', totCal + ' calendar days (' + wEnds + ' weekend days, ' + hols + ' holidays)', 'noticedays-out3') +
            wfMetric('Notice Submitted', fmtDate(dStart), 'nd-out4') +
            '<p class="text-xs text-stone-500 pt-1"><strong>HR tip:</strong> If your end date lands on a weekend, Friday is automatically selected as your final active workday.</p>';
        } else {
          var dEnd2 = pDate(eVal);
          if (dEnd2 < dStart) { var tmp = dStart; dStart = dEnd2; dEnd2 = tmp; }
          var bDays2 = 0, wEnds2 = 0;
          var cur2 = new Date(dStart.getTime());
          while (cur2 <= dEnd2) {
            var dy = cur2.getDay();
            if (dy === 0 || dy === 6) wEnds2++; else bDays2++;
            cur2.setDate(cur2.getDate() + 1);
          }
          var netWork2 = Math.max(0, bDays2 - hols);
          var totCal2 = Math.round((dEnd2 - dStart) / 86400000) + 1;
          out.innerHTML = wfHero('Total Working Days', netWork2 + ' business days', 'noticedays-out1') +
            wfMetric('Total Standard Work Hours (8h/day)', (netWork2 * 8).toLocaleString() + ' hours', 'noticedays-out2') +
            wfMetric('Calendar Days & Weeks', totCal2 + ' days (' + (totCal2 / 7).toFixed(1) + ' weeks)', 'noticedays-out3') +
            wfMetric('Weekends & Holidays Excluded', wEnds2 + ' weekend days + ' + hols + ' holidays', 'nd-out4') +
            '<p class="text-xs text-stone-500 pt-1"><strong>Range:</strong> ' + fmtDate(dStart) + ' through ' + fmtDate(dEnd2) + ' (inclusive).</p>';
        }
      } else if (tid === 'dpiprint') {
        var modeEl = document.getElementById('dpi-mode');
        var mode = modeEl ? modeEl.value : 'to_px';
        var w = Math.max(0.1, wfNum('dpi-w', 210));
        var h = Math.max(0.1, wfNum('dpi-h', 297));
        var unitEl = document.getElementById('dpi-unit');
        var unit = unitEl ? unitEl.value : 'mm';
        var ppi = Math.max(10, wfNum('dpi-ppi', 300));
        var bleedEl = document.getElementById('dpi-bleed');
        var bleedOpt = bleedEl ? bleedEl.value : '3mm';
        var bleedIn = bleedOpt === '3mm' ? (3 / 25.4) : (bleedOpt === '0.125in' ? 0.125 : 0);
        function gcd(a, b) { a = Math.round(a); b = Math.round(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
        if (mode === 'to_px') {
          var wIn = unit === 'in' ? w : (unit === 'cm' ? w / 2.54 : w / 25.4);
          var hIn = unit === 'in' ? h : (unit === 'cm' ? h / 2.54 : h / 25.4);
          var trimPxW = Math.max(1, Math.round(wIn * ppi));
          var trimPxH = Math.max(1, Math.round(hIn * ppi));
          var bleedPxW = Math.round((wIn + 2 * bleedIn) * ppi);
          var bleedPxH = Math.round((hIn + 2 * bleedIn) * ppi);
          var mp = (bleedPxW * bleedPxH) / 1000000;
          var rgbMB = (bleedPxW * bleedPxH * 3) / (1024 * 1024);
          var cmykMB = (bleedPxW * bleedPxH * 4) / (1024 * 1024);
          var g = gcd(trimPxW, trimPxH);
          var arText = (trimPxW / g) + ':' + (trimPxH / g) + ' (' + (trimPxW / trimPxH).toFixed(2) + ':1)';
          out.innerHTML = wfHero('Print-Ready Canvas (' + ppi + ' DPI)', trimPxW.toLocaleString() + ' × ' + trimPxH.toLocaleString() + ' px', 'dpiprint-out1') +
            wfMetric('With Bleed (' + bleedOpt + ' per side)', bleedPxW.toLocaleString() + ' × ' + bleedPxH.toLocaleString() + ' px', 'dpiprint-out2') +
            wfMetric('Physical Trim Equivalent', wIn.toFixed(2) + ' × ' + hIn.toFixed(2) + ' in  •  ' + (wIn * 25.4).toFixed(1) + ' × ' + (hIn * 25.4).toFixed(1) + ' mm', 'dpiprint-out3') +
            wfMetric('Resolution & Uncompressed Size', mp.toFixed(2) + ' MP  •  RGB ' + rgbMB.toFixed(1) + ' MB / CMYK ' + cmykMB.toFixed(1) + ' MB', 'dpi-out4') +
            wfMetric('Aspect Ratio', arText, 'dpi-out5') +
            '<p class="text-xs text-stone-500 pt-1"><strong>Pre-press tip:</strong> Export vector text &amp; logos as PDF/X-4; keep raster images at ' + ppi + ' PPI.</p>';
        } else {
          var pxW = Math.round(w);
          var pxH = Math.round(h);
          var maxWIn = pxW / ppi;
          var maxHIn = pxH / ppi;
          var mp2 = (pxW * pxH) / 1000000;
          var verdict = ppi >= 250 ? 'Exhibition / Magazine Sharp (Close Viewing)' : (ppi >= 140 ? 'Poster / Wall Art Crisp (3–5 ft Viewing)' : 'Large Banner / Screen Only (6+ ft Viewing)');
          out.innerHTML = wfHero('Max Sharp Print at ' + ppi + ' DPI', maxWIn.toFixed(2) + '" × ' + maxHIn.toFixed(2) + '"', 'dpiprint-out1') +
            wfMetric('Metric Print Dimensions', (maxWIn * 2.54).toFixed(1) + ' × ' + (maxHIn * 2.54).toFixed(1) + ' cm  (' + Math.round(maxWIn * 25.4) + ' × ' + Math.round(maxHIn * 25.4) + ' mm)', 'dpiprint-out2') +
            wfMetric('At 150 DPI (Poster Distance)', (pxW / 150).toFixed(2) + '" × ' + (pxH / 150).toFixed(2) + '"', 'dpiprint-out3') +
            wfMetric('Total Megapixels', mp2.toFixed(2) + ' MP (' + pxW.toLocaleString() + ' × ' + pxH.toLocaleString() + ' px)', 'dpi-out4') +
            wfMetric('Quality Verdict', verdict, 'dpi-out5') +
            '<p class="text-xs text-stone-500 pt-1"><strong>Need larger prints?</strong> Lower DPI to 150 for wall posters or use native high-res assets from stock.workflowora.com.</p>';
        }
      } else if (tid === 'overtime') {
        var rate = Math.max(0.01, wfNum('ot-rate', 28));
        var regH = Math.max(0, wfNum('ot-reg', 40));
        var ot15H = Math.max(0, wfNum('ot-15', 8));
        var ot20H = Math.max(0, wfNum('ot-20', 2));
        var bonus = Math.max(0, wfNum('ot-bonus', 0));
        var taxPct = Math.max(0, Math.min(55, wfNum('ot-tax', 22))) / 100;
        var freqEl = document.getElementById('ot-freq');
        var freq = freqEl ? parseInt(freqEl.value, 10) || 52 : 52;
        var totH = regH + ot15H + ot20H;
        var straightAll = (totH * rate) + bonus;
        var flsaRegRate = totH > 0 ? (straightAll / totH) : rate;
        var ot15Rate = flsaRegRate * 1.5;
        var ot20Rate = flsaRegRate * 2.0;
        var basePay = regH * rate;
        var ot15Pay = (ot15H * rate) + (ot15H * flsaRegRate * 0.5);
        var ot20Pay = (ot20H * rate) + (ot20H * flsaRegRate * 1.0);
        var grossPay = straightAll + (ot15H * flsaRegRate * 0.5) + (ot20H * flsaRegRate * 1.0);
        var estTax = grossPay * taxPct;
        var netPay = grossPay - estTax;
        var effHr = totH > 0 ? (grossPay / totH) : 0;
        var extraOtOnly = grossPay - (regH * rate);
        out.innerHTML = wfHero('Total Gross Pay (' + totH.toFixed(1) + ' hrs)', wfFmt(grossPay), 'overtime-out1') +
          wfMetric('Estimated Take-Home (Net)', wfFmt(netPay) + ' (after ' + (taxPct * 100).toFixed(0) + '% est. tax: ' + wfFmt(estTax) + ')', 'overtime-out2') +
          wfMetric('1.5x Overtime Rate & Pay', wfFmt(ot15Rate) + '/hr • ' + wfFmt(ot15Pay) + ' (' + ot15H + ' hrs)', 'overtime-out3') +
          wfMetric('2.0x Double-Time Rate & Pay', wfFmt(ot20Rate) + '/hr • ' + wfFmt(ot20Pay) + ' (' + ot20H + ' hrs)', 'ot-out4') +
          wfMetric('Blended Effective Hourly Rate', wfFmt(effHr) + '/hr (FLSA Regular Rate: ' + wfFmt(flsaRegRate) + '/hr)', 'ot-out5') +
          '<p class="text-xs text-stone-500 pt-1"><strong>Annualized at this pace:</strong> ' + wfFmt(grossPay * freq) + '/yr gross • Extra OT + Bonus this period: ' + wfFmt(extraOtOnly) + '.</p>';
      } else if (tid === 'roth401k') {
        var c = Math.max(500, wfNum('r4k-contrib', 25500));
        var yrs = Math.max(1, Math.min(45, wfNum('r4k-years', 20)));
        var tNow = Math.max(0, Math.min(55, wfNum('r4k-tnow', 24))) / 100;
        var tRet = Math.max(0, Math.min(55, wfNum('r4k-tret', 15))) / 100;
        var r = Math.max(0.1, wfNum('r4k-ret', 7.5)) / 100;
        var modeEl = document.getElementById('r4k-mode');
        var mode = modeEl ? modeEl.value : 'maxcap';
        var fvFac = (Math.pow(1 + r, yrs) - 1) / r;
        var grossFv = c * fvFac;
        var tradAfterTax = grossFv * (1 - tRet);
        var yrTaxSaved = c * tNow;
        var rothFinal, tradFinal, breakEvenPct, modeNote;
        if (mode === 'maxcap') {
          var sideBasis = yrTaxSaved * yrs;
          var sideGross = yrTaxSaved * fvFac;
          var sideAfterTax = sideGross - Math.max(0, sideGross - sideBasis) * 0.15;
          rothFinal = grossFv;
          tradFinal = tradAfterTax + sideAfterTax;
          breakEvenPct = (sideAfterTax / grossFv) * 100;
          modeNote = 'Max-Cap Mode: Traditional invests ' + wfFmt(yrTaxSaved) + '/yr tax refund into taxable brokerage (15% LTCG).';
        } else {
          rothFinal = (c * (1 - tNow)) * fvFac;
          tradFinal = tradAfterTax;
          breakEvenPct = tNow * 100;
          modeNote = 'Paycheck Parity Mode: Both options reduce take-home pay by ' + wfFmt(c * (1 - tNow)) + '/yr.';
        }
        var diff = rothFinal - tradFinal;
        var winner = Math.abs(diff) < 100 ? 'Virtual Tie' : (diff > 0 ? 'Roth 401(k) Wins by ' + wfFmt(diff) : 'Traditional 401(k) Wins by ' + wfFmt(-diff));
        var pretaxEquiv = tNow < 0.99 ? c / (1 - tNow) : c;
        out.innerHTML = wfHero(winner, wfFmt(Math.max(rothFinal, tradFinal)) + ' after-tax', 'roth401k-out1') +
          wfMetric('Roth 401(k) After-Tax Value', wfFmt(rothFinal) + ' (100% tax-free)', 'roth401k-out2') +
          wfMetric('Traditional 401(k) After-Tax Value', wfFmt(tradFinal) + ' (at ' + (tRet * 100).toFixed(0) + '% withdrawal tax)', 'roth401k-out3') +
          wfMetric('Exact Break-Even Retirement Tax Rate', breakEvenPct.toFixed(1) + '% (Above = Roth wins)', 'r4k-out4') +
          wfMetric('Year-1 Traditional Tax Savings / Roth Cap Boost', wfFmt(yrTaxSaved) + '/yr saved • Roth = ' + wfFmt(pretaxEquiv) + ' pre-tax equiv.', 'r4k-out5') +
          '<p class="text-xs text-stone-500 pt-1"><strong>Model note:</strong> ' + modeNote + '</p>';
      } else if (tid === 'debtsnowball') {
        var rawDebts = [
          { name: 'Debt 1 (Card)', bal: Math.max(0, wfNum('ds-b1', 8500)), apr: Math.max(0, wfNum('ds-r1', 22.36)), min: Math.max(0, wfNum('ds-m1', 215)) },
          { name: 'Debt 2 (Store)', bal: Math.max(0, wfNum('ds-b2', 2400)), apr: Math.max(0, wfNum('ds-r2', 26.99)), min: Math.max(0, wfNum('ds-m2', 75)) },
          { name: 'Debt 3 (Loan)', bal: Math.max(0, wfNum('ds-b3', 6100)), apr: Math.max(0, wfNum('ds-r3', 11.90)), min: Math.max(0, wfNum('ds-m3', 195)) }
        ];
        var extra = Math.max(0, wfNum('ds-extra', 350));
        function runSim(mode) {
          var arr = rawDebts.filter(function(d){ return d.bal > 0; }).map(function(d){ return { name: d.name, bal: d.bal, apr: d.apr, min: d.min, paid: 0 }; });
          var totInt = 0, mo = 0, firstWin = 0, ord = [];
          var budget = arr.reduce(function(s, d){ return s + d.min; }, 0) + (mode === 'min' ? 0 : extra);
          while (arr.some(function(d){ return d.bal > 0.01; }) && mo < 360) {
            mo++;
            for (var i = 0; i < arr.length; i++) {
              if (arr[i].bal > 0.01) {
                var intr = arr[i].bal * (arr[i].apr / 100 / 12);
                arr[i].bal += intr;
                totInt += intr;
              }
            }
            var spent = 0;
            for (var j = 0; j < arr.length; j++) {
              if (arr[j].bal > 0.01) {
                var p = Math.min(arr[j].bal, arr[j].min);
                arr[j].bal -= p;
                spent += p;
                if (arr[j].bal <= 0.01 && arr[j].paid === 0) {
                  arr[j].bal = 0; arr[j].paid = mo; ord.push(arr[j].name + ' (Mo ' + mo + ')');
                  if (!firstWin) firstWin = mo;
                }
              }
            }
            if (mode !== 'min') {
              var rem = Math.max(0, budget - spent);
              while (rem > 0.01) {
                var act = arr.filter(function(d){ return d.bal > 0.01; });
                if (!act.length) break;
                act.sort(function(a, b){ return mode === 'avalanche' ? (b.apr - a.apr || a.bal - b.bal) : (a.bal - b.bal || b.apr - a.apr); });
                var t = act[0], pay = Math.min(t.bal, rem);
                t.bal -= pay; rem -= pay;
                if (t.bal <= 0.01 && t.paid === 0) {
                  t.bal = 0; t.paid = mo; ord.push(t.name + ' (Mo ' + mo + ')');
                  if (!firstWin) firstWin = mo;
                }
              }
            }
          }
          return { months: mo, interest: totInt, firstWin: firstWin, order: ord };
        }
        var av = runSim('avalanche'), sn = runSim('snowball'), mn = runSim('min');
        var diffInt = Math.max(0, sn.interest - av.interest);
        var saveVsMin = Math.max(0, mn.interest - av.interest);
        var totBal = rawDebts.reduce(function(s, d){ return s + d.bal; }, 0);
        var totMin = rawDebts.reduce(function(s, d){ return s + d.min; }, 0);
        out.innerHTML = wfHero('Debt Avalanche Saves ' + wfFmt(diffInt) + ' vs. Snowball', av.months + ' mos (' + (av.months/12).toFixed(1) + ' yrs)', 'debtsnowball-out1') +
          wfMetric('Avalanche Total Interest', wfFmt(av.interest) + ' • First win Mo ' + av.firstWin, 'debtsnowball-out2') +
          wfMetric('Snowball Total Interest', wfFmt(sn.interest) + ' • ' + sn.months + ' mos (Win Mo ' + sn.firstWin + ')', 'debtsnowball-out3') +
          wfMetric('Saved vs. Minimum-Only Trap', wfFmt(saveVsMin) + ' saved (' + Math.max(0, mn.months - av.months) + ' mos faster)', 'ds-out4') +
          wfMetric('Total Debt & Monthly Outflow', wfFmt(totBal) + ' debt • ' + wfFmt(totMin + extra) + '/mo total', 'ds-out5') +
          '<p class="text-xs text-stone-500 pt-1"><strong>Avalanche payoff order:</strong> ' + av.order.join(' &rarr; ') + '</p>';
      } else if (tid === 'fxfees') {
        var inv = Math.max(10, wfNum('fx-inv', 5000));
        var freq = Math.max(1, Math.round(wfNum('fx-freq', 12)));
        var needFx = wfNum('fx-conv', 1) === 1;
        var wiseEl = document.getElementById('fx-wise-method');
        var wiseMethod = wiseEl ? wiseEl.value : 'local';
        var ppSpread = Math.max(0, wfNum('fx-pp-spread', 3.5)) / 100;
        var wisePct = Math.max(0, wfNum('fx-wise-rate', 0.45)) / 100;

        var stFee = inv * (0.029 + 0.015 + (needFx ? 0.010 : 0)) + 0.30;
        var stAchFee = Math.min(5.0, inv * 0.008);
        var ppFee = inv * (0.0349 + 0.0150 + (needFx ? ppSpread : 0)) + 0.49;
        var wFixed = wiseMethod === 'wire' ? 6.11 : 0;
        var wFee = wFixed + (needFx ? inv * wisePct : 0);

        var stNet = Math.max(0, inv - stFee);
        var ppNet = Math.max(0, inv - ppFee);
        var wNet = Math.max(0, inv - wFee);

        var annualSaveVsPP = (ppFee - wFee) * freq;
        var annualSaveVsSt = (stFee - wFee) * freq;

        out.innerHTML = wfHero('Best Net Payout: Wise Business (Saves ' + wfFmt(annualSaveVsPP) + '/yr vs. PayPal)', wfFmt(wNet) + ' net', 'fxfees-out1') +
          '<div class="grid grid-cols-2 gap-3">' +
            wfMetric('Wise Total Fee (' + ((wFee / inv) * 100).toFixed(2) + '%)', wfFmt(wFee) + ' • Net ' + wfFmt(wNet), 'fxfees-out2') +
            wfMetric('Stripe Intl Card (' + ((stFee / inv) * 100).toFixed(2) + '%)', wfFmt(stFee) + ' • Net ' + wfFmt(stNet), 'fxfees-out3') +
            wfMetric('PayPal Commercial (' + ((ppFee / inv) * 100).toFixed(2) + '%)', wfFmt(ppFee) + ' • Net ' + wfFmt(ppNet)) +
            wfMetric('Annual Savings vs. Stripe Cards', wfFmt(annualSaveVsSt) + '/yr (Stripe US ACH cap: ' + wfFmt(stAchFee) + ')') +
          '</div>' +
          '<p class="text-xs text-stone-500">Gross Annual Billing: ' + wfFmt(inv * freq) + ' (' + freq + ' invoices) • Wise Business has a one-time $31 USD setup fee for local account details.</p>';
      }
    }


    

  function wfEmbedToast(msg) {
    try {
      var id = 'wf-embed-toast';
      var el = document.getElementById(id);
      if (!el) {
        el = document.createElement('div');
        el.id = id;
        el.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;background:#141413;color:#FAF9F5;border:1px solid #EA580C;padding:10px 16px;border-radius:12px;font-size:13px;font-weight:700;box-shadow:0 10px 28px rgba(0,0,0,0.28);transition:opacity 0.25s ease;';
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.style.opacity = '1';
      clearTimeout(window.__wfEmbedToastTimer);
      window.__wfEmbedToastTimer = setTimeout(function () { if (el) el.style.opacity = '0'; }, 2600);
    } catch (e) {}
  }

  function wfEmbedCopy(text, okMsg) {
    function fb() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        wfEmbedToast(okMsg);
      } catch (e) { wfEmbedToast('Copy failed — please copy manually'); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { wfEmbedToast(okMsg); }).catch(fb);
    } else { fb(); }
  }

  function wfEmbedCollect(tid) {
    var ws = document.getElementById('workspace-' + tid);
    var h2 = ws ? ws.querySelector('h2') : null;
    var title = (h2 && h2.textContent ? h2.textContent.trim() : tid.toUpperCase() + ' Calculator');
    var outEl = document.getElementById('ws-out-' + tid) || document.getElementById('res-' + tid);
    var outputs = [];
    if (outEl) {
      var cards = outEl.querySelectorAll('.rounded-2xl, .rounded-xl');
      for (var i = 0; i < cards.length && outputs.length < 4; i++) {
        var kids = cards[i].children;
        if (kids && kids.length >= 2) {
          var lbl = (kids[0].textContent || '').trim();
          var val = (kids[1].textContent || '').trim();
          if (lbl && val) outputs.push(lbl + ': ' + val);
        }
      }
    }
    return { tid: tid, title: title, outputs: outputs };
  }

  function wfEmbedCopyResult(tid) {
    var d = wfEmbedCollect(tid);
    var lines = ['WorkFlowora Studio — ' + d.title];
    for (var i = 0; i < d.outputs.length; i++) lines.push('• ' + d.outputs[i]);
    lines.push('Try it free: ' + window.location.href);
    wfEmbedCopy(lines.join('\n'), '✓ Calculation summary copied!');
  }

  function wfEmbedShare(tid) {
    var d = wfEmbedCollect(tid);
    var url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: d.title + ' — WorkFlowora Studio', text: d.outputs[0] || d.title, url: url }).catch(function () {
        wfEmbedCopy(url, '✓ Tool link copied!');
      });
    } else {
      wfEmbedCopy(url, '✓ Tool link copied!');
    }
  }

  function wfEmbedDownloadPng(tid) {
    var d = wfEmbedCollect(tid);
    var canvas = document.createElement('canvas');
    canvas.width = 1200; canvas.height = 630;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#141413'; ctx.fillRect(0, 0, 1200, 630);
    ctx.fillStyle = '#EA580C'; ctx.fillRect(0, 0, 1200, 14);
    ctx.strokeStyle = '#332F2B'; ctx.lineWidth = 3; ctx.strokeRect(48, 48, 1104, 534);
    ctx.fillStyle = '#EA580C'; ctx.fillRect(88, 84, 52, 52);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 30px sans-serif'; ctx.fillText('W', 102, 121);
    ctx.fillStyle = '#FAF9F5'; ctx.font = 'bold 32px sans-serif'; ctx.fillText('WorkFlowora Studio', 158, 114);
    ctx.fillStyle = '#A8A29E'; ctx.font = '20px sans-serif'; ctx.fillText('34 Free Financial & Business Calculators \u2022 www.workflowora.com', 158, 142);
    ctx.fillStyle = '#FDBA74'; ctx.font = 'bold 22px sans-serif'; ctx.fillText('INSTANT CALCULATION SNAPSHOT', 88, 210);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 40px sans-serif'; ctx.fillText((d.title || 'WorkFlowora Calculator').slice(0, 48), 88, 268);
    var y = 335;
    for (var i = 0; i < Math.min(d.outputs.length, 3); i++) {
      ctx.fillStyle = '#262320'; ctx.fillRect(88, y - 36, 1024, 54);
      ctx.fillStyle = '#FDE047'; ctx.font = 'bold 24px sans-serif'; ctx.fillText(d.outputs[i].slice(0, 68), 108, y);
      y += 68;
    }
    ctx.fillStyle = '#EA580C'; ctx.fillRect(88, 505, 1024, 52);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 22px sans-serif'; ctx.fillText('Calculate yours 100% free at https://www.workflowora.com', 112, 538);
    var link = document.createElement('a');
    link.download = 'WorkFlowora-' + tid + '-Result.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    wfEmbedToast('✓ Result PNG downloaded!');
  }

  window.calcRealWorkspace = calcRealWorkspace;
  window.wfAddInvRow = wfAddInvRow;
  window.wfRemoveInvRow = wfRemoveInvRow;
  window.wfEmbedCopyResult = wfEmbedCopyResult;
  window.wfEmbedShare = wfEmbedShare;
  window.wfEmbedDownloadPng = wfEmbedDownloadPng;

  document.addEventListener('DOMContentLoaded', function () {
    var mounts = [];
    var legacy = document.getElementById('wf-embedded-calc');
    if (legacy) mounts.push(legacy);
    var attrMounts = document.querySelectorAll('[data-wf-calc]');
    for (var i = 0; i < attrMounts.length; i++) {
      if (mounts.indexOf(attrMounts[i]) === -1) mounts.push(attrMounts[i]);
    }
    mounts.forEach(function (mount) {
      var tid = mount.getAttribute('data-tool') || mount.getAttribute('data-wf-calc');
      if (tid && EMBED_TEMPLATES[tid]) {
        var bar = '<div class="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-stone-200 no-print">' +
          '<button type="button" onclick="wfEmbedCopyResult(\'' + tid + '\')" class="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-300 text-xs font-bold text-charcoal transition">📋 Copy Summary</button>' +
          '<button type="button" onclick="window.print()" class="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-300 text-xs font-bold text-charcoal transition">🖨️ Print / PDF</button>' +
          '<button type="button" onclick="wfEmbedShare(\'' + tid + '\')" class="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-300 text-xs font-bold text-charcoal transition">🔗 Share Tool</button>' +
          '<button type="button" onclick="wfEmbedDownloadPng(\'' + tid + '\')" class="px-3 py-1.5 rounded-lg bg-terracotta hover:bg-terracottaDark text-xs font-bold text-white transition">📸 Result PNG</button>' +
          '</div>';
        mount.innerHTML = EMBED_TEMPLATES[tid].replace(/<\/div>\s*$/, bar + '</div>');
        calcRealWorkspace(tid);
      }
    });
  });
})();
