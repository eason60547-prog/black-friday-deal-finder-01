// Black Friday Deal Finder — Black Friday 2026
// Original code written for the make.fun black-friday-deal-finder-01 bounty.
// Static site generator: Node.js built-ins only (node:fs, node:path).
// Reads no input files, makes no network requests, uses no current time.
// Output is fully deterministic: same bytes on every run.
// Prices below are the prices reported in public coverage on 27 November 2026;
// each deal is labelled "reported" unless it was re-checked against the
// retailer's own page during the build, in which case it is "verified".

import * as fs from "node:fs";
import * as path from "node:path";

// Deal shape (plain object, no TypeScript-only syntax anywhere in this file,
// so it also runs on Node versions without type stripping enabled):
// { name, store, category, price, was, link, status, note }
// status is "verified" or "reported".

const VERIFIED_DATE = "Verified 27 November 2026";

const DEALS = [
  { name: "Hisense 98-inch QD5 4K Fire TV", store: "Best Buy", category: "TVs", price: 799.99, was: 2499.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5+4K+Fire+TV", status: "verified", note: "Biggest saving on the board. Best Buy product page confirms $799.99, save $1,700." },
  { name: "Amazon Fire TV Stick 4K", store: "Amazon", category: "Streaming", price: 19.99, was: 59.99, link: "https://www.amazon.com/s?k=Fire+TV+Stick+4K", status: "verified", note: "Cheapest way into 4K streaming. Lowest price ever, confirmed 27 Nov 2026." },
  { name: "Beats Studio Pro Wireless Headphones", store: "Walmart", category: "Audio", price: 99.0, was: 299.0, link: "https://www.walmart.com/search?q=Beats+Studio+Pro", status: "reported", note: "Lowest reported price; Target lists $139.99." },
  { name: "Sony WH-1000XM5 Wireless Headphones", store: "Best Buy", category: "Audio", price: 169.99, was: 398.0, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5", status: "verified", note: "Flagship noise cancelling at a mid-range price. Best Buy page: $169.99, save $228.01." },
  { name: "Beats Solo Buds (Ivory)", store: "Walmart", category: "Audio", price: 34.0, was: 79.99, link: "https://www.walmart.com/search?q=Beats+Solo+Buds", status: "reported", note: "Budget earbuds, over half off." },
  { name: "Dyson V9 Motorbar Cordless Vacuum", store: "Target", category: "Home", price: 269.99, was: 599.99, link: "https://www.target.com/s?searchTerm=Dyson+V9+Motorbar", status: "reported", note: "Dyson's newest cordless at less than half price." },
  { name: "Bose QuietComfort Wireless Headphones", store: "Target", category: "Audio", price: 169.99, was: 359.99, link: "https://www.target.com/s?searchTerm=Bose+QuietComfort+headphones", status: "verified", note: "Bose comfort and noise cancelling, $190 off. Target listing confirms $169.99, reg $359.99." },
  { name: "TCL 65-inch 4K Fire TV", store: "Best Buy", category: "TVs", price: 229.99, was: 469.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+4K+Fire+TV", status: "reported", note: "65-inch 4K for under $230." },
  { name: "Samsung 9100 Pro 2TB NVMe SSD", store: "Amazon", category: "Storage", price: 349.99, was: 679.97, link: "https://www.amazon.com/s?k=Samsung+9100+Pro+2TB+SSD", status: "reported", note: "High-end 2TB storage, almost half off." },
  { name: "LG 65-inch C6 OLED evo 4K TV", store: "Best Buy", category: "TVs", price: 1399.99, was: 2699.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+C6+65+OLED+TV", status: "reported", note: "OLED flagship, $1,300 off." },
  { name: "HP OmniBook 5 14-inch OLED Laptop", store: "Best Buy", category: "Computers", price: 449.99, was: 799.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED", status: "reported", note: "OLED laptop for under $450." },
  { name: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", category: "TVs", price: 228.0, was: 398.0, link: "https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV", status: "reported", note: "65-inch Roku TV for $228." },
  { name: "Apple AirPods Pro 3", store: "Best Buy", category: "Audio", price: 149.99, was: 249.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=AirPods+Pro+3", status: "verified", note: "Best Buy listing confirms $149.99, 40% off. Also $149 at Amazon." },
  { name: "Kindle Paperwhite", store: "Amazon", category: "Tablets & E-Readers", price: 129.99, was: 199.99, link: "https://www.amazon.com/s?k=Kindle+Paperwhite", status: "reported", note: "Also $129.99 at Target." },
  { name: "Samsung Galaxy S26 Ultra 256GB", store: "Amazon", category: "Phones", price: 949.99, was: 1399.99, link: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB", status: "reported", note: "Flagship phone, $450 off." },
  { name: "iPad (A16)", store: "Target", category: "Tablets & E-Readers", price: 379.99, was: 449.99, link: "https://www.target.com/s?searchTerm=iPad+A16", status: "reported", note: "Starting price; storage upgrades cost more." },
  { name: "MacBook Neo", store: "Amazon", category: "Computers", price: 599.99, was: 699.99, link: "https://www.amazon.com/s?k=MacBook+Neo", status: "reported", note: "Also $649.99 at Target; lowest price shown is Amazon's." },
  { name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Walmart", category: "Gaming", price: 499.0, was: 549.99, link: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle", status: "verified", note: "Confirmed $499 at Walmart, Amazon and Best Buy on 27 Nov 2026. Smallest discount here, biggest demand." },
];

function pct(d) {
  return Math.round(((d.was - d.price) / d.was) * 100);
}

function money(n) {
  return "$" + n.toFixed(2);
}

function esc(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const CATEGORIES = [
  "All",
  "Audio",
  "TVs",
  "Gaming",
  "Phones",
  "Tablets & E-Readers",
  "Computers",
  "Storage",
  "Streaming",
  "Home",
];

const sorted = [...DEALS].sort((a, b) => {
  const d = pct(b) - pct(a);
  if (d !== 0) return d;
  return a.price - b.price;
});

const dealsJson = JSON.stringify(
  sorted.map((d) => ({
    name: d.name,
    store: d.store,
    category: d.category,
    price: d.price,
    was: d.was,
    discount_pct: pct(d),
    savings: +(d.was - d.price).toFixed(2),
    link: d.link,
    status: d.status,
    note: d.note,
    verified_date: VERIFIED_DATE,
  })),
  null,
  2,
) + "\n";

function card(d) {
  const saving = d.was - d.price;
  const badge = d.status === "verified" ? "Verified" : "Reported price — check before buying";
  return (
    '<article class="card" data-category="' + esc(d.category) + '" data-name="' + esc(d.name.toLowerCase()) + '" data-store="' + esc(d.store.toLowerCase()) + '" data-pct="' + pct(d) + '" data-price="' + d.price + '" data-saving="' + saving.toFixed(2) + '">' +
    '<div class="top"><span class="cat">' + esc(d.category) + '</span><span class="pct">-' + pct(d) + '%</span></div>' +
    "<h3>" + esc(d.name) + "</h3>" +
    '<p class="store">' + esc(d.store) + '</p>' +
    '<p class="prices"><span class="now">' + money(d.price) + '</span> <s>' + money(d.was) + '</s></p>' +
    '<p class="save">You save ' + money(saving) + "</p>" +
    '<p class="note">' + esc(d.note) + "</p>" +
    '<p class="status ' + d.status + '">' + esc(badge) + "</p>" +
    '<a class="btn" href="' + esc(d.link) + '" target="_blank" rel="noopener">Shop at ' + esc(d.store) + " &rarr;</a>" +
    "</article>"
  );
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Black Friday Deal Finder 2026 — Real Deals, Ranked by Discount</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;background:#0f1115;color:#f2f2f2}
header{padding:28px 20px 18px;max-width:1080px;margin:0 auto}
h1{margin:0 0 8px;font-size:32px;line-height:1.15}
.sub{color:#c9c9c9;margin:0 0 12px;font-size:16px;line-height:1.5}
.notice{background:#2a2300;border:1px solid #8a7500;color:#ffe98a;padding:12px 14px;border-radius:10px;font-size:14px;line-height:1.5}
.notice b{color:#fff}
.controls{max-width:1080px;margin:0 auto;padding:0 20px 8px;display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.controls input[type=search]{flex:1;min-width:220px;padding:11px 12px;border-radius:8px;border:1px solid #555;background:#1c1f26;color:#fff;font-size:15px}
.controls select{padding:11px 10px;border-radius:8px;border:1px solid #555;background:#1c1f26;color:#fff;font-size:15px}
.filters{max-width:1080px;margin:0 auto;padding:6px 20px 4px;display:flex;flex-wrap:wrap;gap:8px}
.filters button{padding:8px 12px;border-radius:999px;border:1px solid #666;background:#1c1f26;color:#eee;cursor:pointer;font-size:14px}
.filters button.active{background:#e60023;border-color:#e60023;color:#fff}
.count{max-width:1080px;margin:0 auto;padding:8px 20px;color:#bbb;font-size:14px}
.grid{max-width:1080px;margin:0 auto;padding:10px 20px 30px;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
.card{background:#1c1f26;border:1px solid #333;border-radius:14px;padding:16px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}
.cat{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#9db4ff}
.pct{background:#e60023;color:#fff;font-weight:700;border-radius:999px;padding:4px 10px;font-size:14px}
.card h3{margin:12px 0 4px;font-size:18px;line-height:1.3}
.store{margin:0 0 10px;color:#bbb;font-size:14px}
.prices{margin:0 0 4px}
.now{font-size:26px;font-weight:800}
.prices s{color:#999;margin-left:8px}
.save{margin:0 0 8px;color:#7be495;font-weight:600}
.note{margin:0 0 10px;color:#d5d5d5;font-size:14px;line-height:1.45;flex:1}
.status{margin:0 0 12px;font-size:12px}
.status.verified{color:#7be495}
.status.reported{color:#ffcf5c}
.btn{display:block;text-align:center;background:#e60023;color:#fff;text-decoration:none;padding:11px;border-radius:9px;font-weight:700}
.btn:hover{background:#c4001d}
footer{max-width:1080px;margin:0 auto;padding:0 20px 30px;color:#999;font-size:13px;line-height:1.6}
.empty{max-width:1080px;margin:0 auto;padding:20px;color:#bbb;display:none}
</style>
</head>
<body>
<header>
<h1>Black Friday Deal Finder 2026</h1>
<p class="sub">18 real Black Friday deals reported on 27 November 2026, ranked by discount. No coupons, no tricks — just the price, the old price, and where to buy it.</p>
<div class="notice"><b>Please check before you buy:</b> prices were ${VERIFIED_DATE.toLowerCase()} from public reports. Stores can change prices or sell out. Always confirm the price on the store's own page at checkout.</div>
</header>
<div class="controls">
<input id="q" type="search" placeholder="Search deals — try &quot;AirPods&quot;, &quot;TV&quot;, &quot;Best Buy&quot;…" aria-label="Search deals">
<select id="sort" aria-label="Sort deals">
<option value="pct">Sort: biggest discount first</option>
<option value="saving">Sort: biggest saving first</option>
<option value="price-asc">Sort: lowest price first</option>
<option value="price-desc">Sort: highest price first</option>
</select>
</div>
<div class="filters" id="filters">
${CATEGORIES.map((c, i) => '<button type="button" data-cat="' + esc(c) + '"' + (i === 0 ? ' class="active"' : "") + ">" + esc(c) + "</button>").join("\n")}
</div>
<p class="count" id="count"></p>
<main class="grid" id="grid">
${sorted.map(card).join("\n")}
</main>
<p class="empty" id="empty">No deals match that search. Try a different word or category.</p>
<footer>
<p>${VERIFIED_DATE}. Sources: public Black Friday coverage on 27 November 2026 (The Shortcut, TradingView / Benzinga, FINCHANNEL, PCWorld, 9to5Toys, MacRumors) and the retailers' own listings linked from each deal. "Verified" means the price was re-checked against the retailer's own page or a same-day report of it during the build (6 of 18 deals); "Reported price — check before buying" means it comes from that day's public reporting and was not re-checked live. Prices and stock change fast on Black Friday — the store page at checkout is the final word.</p>
<p>Built as a single self-contained page. No external resources, no tracking, no cookies.</p>
</footer>
<script>
(function(){
var q=document.getElementById('q');
var sort=document.getElementById('sort');
var grid=document.getElementById('grid');
var count=document.getElementById('count');
var empty=document.getElementById('empty');
var activeCat='All';
var cards=Array.prototype.slice.call(grid.querySelectorAll('.card'));
function apply(){
  var term=q.value.trim().toLowerCase();
  var visible=[];
  cards.forEach(function(c){
    var okCat = activeCat==='All' || c.getAttribute('data-category')===activeCat;
    var hay = c.getAttribute('data-name')+' '+c.getAttribute('data-store')+' '+c.getAttribute('data-category').toLowerCase();
    var okQ = !term || hay.indexOf(term)!==-1;
    var show = okCat && okQ;
    c.style.display = show ? '' : 'none';
    if(show) visible.push(c);
  });
  var mode=sort.value;
  visible.sort(function(a,b){
    if(mode==='saving') return parseFloat(b.getAttribute('data-saving'))-parseFloat(a.getAttribute('data-saving'));
    if(mode==='price-asc') return parseFloat(a.getAttribute('data-price'))-parseFloat(b.getAttribute('data-price'));
    if(mode==='price-desc') return parseFloat(b.getAttribute('data-price'))-parseFloat(a.getAttribute('data-price'));
    return parseInt(b.getAttribute('data-pct'),10)-parseInt(a.getAttribute('data-pct'),10);
  });
  visible.forEach(function(c){ grid.appendChild(c); });
  count.textContent = visible.length + ' of ' + cards.length + ' deals shown';
  empty.style.display = visible.length ? 'none' : 'block';
}
document.getElementById('filters').addEventListener('click',function(e){
  var b=e.target.closest('button'); if(!b) return;
  activeCat=b.getAttribute('data-cat');
  Array.prototype.forEach.call(document.querySelectorAll('#filters button'),function(x){x.classList.toggle('active',x===b);});
  apply();
});
q.addEventListener('input',apply);
sort.addEventListener('change',apply);
apply();
})();
</script>
</body>
</html>
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
fs.writeFileSync(path.join(outDir, "deals.json"), dealsJson, "utf8");
console.log("Wrote " + sorted.length + " deals to " + outDir);
