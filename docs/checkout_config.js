"use strict";
// ============================================================================
// POLAR CHECKOUT CONFIG — the ONE place to put real checkout URLs.
//
// After creating products in Polar (Starter plan, $0/month):
//   1. Dashboard → Products → create "VetterGrid Solo"  at $59  one-time USD
//   2. Dashboard → Products → create "VetterGrid Team"  at $129 one-time USD
//      (attach the matching ZIP from product/packages/ as a File Download
//       benefit so buyers get the file immediately after payment)
//   3. Copy each product's checkout URL (or a Checkout Link that offers both)
//      and replace the placeholder strings below — and in the inline config
//      block at the top of index.html (keep both in sync).
//   4. Replace #replace-with-support-email with the verified support email
//      you confirmed in Polar (Polar review requires it).
//
// The Free Sample needs NO Polar product: index.html links directly to the
// bundled VetterGrid_Sample.zip sitting next to it.
//
// Nothing here ever points at a real-looking fake URL: placeholders are
// literal "#replace-with-..." strings on purpose.
// ============================================================================
window.VG_STOREFRONT_CONFIG = {
  soloCheckoutUrl: "#replace-with-polar-checkout-url", // Polar: Solo  $59 one-time
  teamCheckoutUrl: "#replace-with-polar-checkout-url", // Polar: Team  $129 one-time
  freeDownloadUrl: "VetterGrid_Sample.zip",            // direct relative link
  supportEmail: "#replace-with-support-email"
};

// Apply config to any element that still carries the placeholder href/text.
(function applyConfig() {
  var c = window.VG_STOREFRONT_CONFIG;
  function setHref(id, url) {
    var el = document.getElementById(id);
    if (el && url && url.indexOf("#replace-with-") !== 0) el.setAttribute("href", url);
  }
  setHref("btn-solo", c.soloCheckoutUrl);
  setHref("btn-team", c.teamCheckoutUrl);
  setHref("btn-free", c.freeDownloadUrl);
  if (c.supportEmail && c.supportEmail.indexOf("#replace-with-") !== 0) {
    var s = document.getElementById("support-email");
    if (s) { s.textContent = c.supportEmail; s.setAttribute("href", "mailto:" + c.supportEmail); }
  }
  // While placeholders remain, disable the buy buttons so no dead checkout ships.
  ["btn-solo", "btn-team"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el && el.getAttribute("href").indexOf("#replace-with-polar-checkout-url") === 0) {
      el.classList.add("placeholder");
      el.setAttribute("aria-disabled", "true");
      el.addEventListener("click", function (ev) {
        ev.preventDefault();
        alert("Checkout link not configured yet — the store owner must paste the Polar URL into checkout_config.js.");
      });
    }
  });
})();
