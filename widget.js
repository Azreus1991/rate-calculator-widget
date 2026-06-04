/* Free Freelance Rate Calculator — embeddable open-source widget (MIT).
   Embed on any site:
     <div id="freelance-rate-calc"></div>
     <script src="https://azreus1991.github.io/rate-calculator-widget/widget.js"></script>
   Renders a self-contained calculator + an attribution link (the backlink that
   sends traffic + SEO authority back to the source).  Zero dependencies. */
(function () {
  var MOUNT = document.getElementById("freelance-rate-calc");
  if (!MOUNT) return;
  var CTA = "https://nomadhorizon0.gumroad.com/l/ahjiba?ref=widget";
  var TOOLS = "https://azreus1991.github.io/freelance-rate-calculators/";
  var css = "" +
    "#frc-w{font-family:-apple-system,Arial,sans-serif;max-width:520px;margin:0 auto;border:1px solid #d7e0dc;border-radius:14px;overflow:hidden;box-shadow:0 4px 18px rgba(14,124,102,.08)}" +
    "#frc-w *{box-sizing:border-box}" +
    "#frc-w .h{background:#0B5E4E;color:#fff;padding:16px 18px}#frc-w .h b{font-size:17px}#frc-w .h span{display:block;color:#BFEADF;font-size:12px;margin-top:2px}" +
    "#frc-w .bd{padding:16px 18px;background:#fff}" +
    "#frc-w .r{display:flex;justify-content:space-between;align-items:center;margin:8px 0}" +
    "#frc-w label{font-size:13px;color:#445}#frc-w input{width:120px;padding:7px 9px;border:1px solid #cfe3dc;border-radius:7px;font-size:14px;text-align:right}" +
    "#frc-w .out{background:#0E7C66;color:#fff;border-radius:10px;padding:14px;text-align:center;margin-top:12px}#frc-w .out b{font-size:28px}#frc-w .out small{display:block;color:#BFEADF;text-transform:uppercase;letter-spacing:1px;font-size:11px}" +
    "#frc-w a.cta{display:block;text-align:center;background:#13A589;color:#fff;text-decoration:none;font-weight:700;padding:11px;border-radius:9px;margin-top:12px;font-size:14px}" +
    "#frc-w .attr{text-align:center;font-size:11px;color:#8a9a94;padding:8px}#frc-w .attr a{color:#0B5E4E}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function row(label, id, val) {
    return '<div class="r"><label>' + label + '</label><input id="' + id + '" type="number" value="' + val + '"></div>';
  }
  MOUNT.innerHTML =
    '<div id="frc-w"><div class="h"><b>Freelance Rate Calculator</b><span>What should you charge per hour?</span></div>' +
    '<div class="bd">' +
    row("Target take-home / yr ($)", "frc-i", 85000) +
    row("Billable hours / week", "frc-h", 25) +
    row("Working weeks / year", "frc-w2", 46) +
    row("Expenses / year ($)", "frc-e", 5000) +
    row("Tax rate (%)", "frc-t", 25) +
    '<div class="out"><b id="frc-out">$0</b><small>Minimum hourly rate</small></div>' +
    '<a class="cta" href="' + CTA + '" target="_blank" rel="noopener">Land clients who\'ll pay it → templates</a>' +
    '</div><div class="attr">Free tool by <a href="' + TOOLS + '" target="_blank" rel="noopener">Freelance Rate Calculators</a></div></div>';

  function n(id) { var v = parseFloat(document.getElementById(id).value); return isNaN(v) ? 0 : v; }
  function calc() {
    var inc = n("frc-i"), h = n("frc-h"), w = n("frc-w2"), e = n("frc-e"), t = n("frc-t") / 100;
    var bh = h * w, pre = t < 1 ? inc / (1 - t) : inc, rev = (pre + e) * 1.1, hr = bh > 0 ? rev / bh : 0;
    document.getElementById("frc-out").textContent = "$" + Math.round(hr).toLocaleString() + "/hr";
  }
  ["frc-i", "frc-h", "frc-w2", "frc-e", "frc-t"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
})();
