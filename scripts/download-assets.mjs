// Downloads the Figma assets into public/img.
// Run it from the project root on YOUR machine:   npm run assets
//
// The URLs come from the Figma MCP server and are temporary (about 7 days).
// If a download fails (403/404) just export that layer from Figma by hand
// (right click > Copy/Paste as ... or the Export panel) with the file name shown below.

import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const BASE = "https://www.figma.com/api/mcp/asset";
const OUT = path.resolve("public/img");

// [asset id (prefix uuid), file hash, local file name]
const A = {
  nav: "43ca2dca-95cc-4285-b06b-3d982a58c151",
  story: "82c036ed-6983-415a-b412-6ed3b08a91f8",
  services: "8080e53f-9984-4dab-9d59-228b231ad2f3",
  offer: "896eed82-b36a-4bd5-b388-57f3180e1750",
  reserve: "3f80fa45-28af-463e-89da-3f7a1c4a02e8",
  recommended: "56fa917b-6bcc-44f7-9769-15082c60ef02",
  menu: "546a60a1-e2a4-469d-8c83-6831430b58e4",
  blog1: "32635d42-d592-48e4-b918-618d836a22b7",
  blog2: "a3f242bd-3248-4b2f-a9c8-d47d24ec348c",
  blog3: "703215d3-1e57-48ab-9b2c-e4f460dca90e",
  reviews: "af9980bf-d5db-4107-8c3f-eec604e8e47d",
  subscribe: "92ae03dd-e7a3-4a40-8baa-04471c2fabed",
  footer: "b8cd716c-3df9-4393-888c-1df249fb2be5",
  hero: "4f1be0fc-674a-4f9e-be86-d0f4aa1acac7",
};

const files = [
  // navigation
  [A.nav, "a0b6e.png", "logo.png"],
  [A.nav, "e4aa0.svg", "icon-account.svg"],
  [A.nav, "174ba.svg", "icon-cart.svg"],
  // hero
  [A.hero, "6fc8f.svg", "glow-hero-1.svg"],
  [A.hero, "325b5.svg", "glow-hero-2.svg"],
  [A.hero, "ee686.png", "cup.png"],
  // our story
  [A.story, "19b1a.png", "story.png"],
  [A.story, "458f7.svg", "glow-a.svg"],
  [A.story, "55b2d.svg", "glow-b.svg"],
  [A.story, "05fae.svg", "dot-active.svg"],
  [A.story, "58269.svg", "dot.svg"],
  // services
  [A.services, "27085.svg", "service-equipment.svg"],
  [A.services, "5b075.svg", "service-coffee.svg"],
  [A.services, "37c6c.svg", "service-takeaway.svg"],
  [A.services, "196ae.svg", "service-beans.svg"],
  [A.services, "4c8d0.svg", "service-pastry.svg"],
  // offer
  [A.offer, "6462e.png", "offer-bags.png"],
  // reserve
  [A.reserve, "28591.png", "reserve.png"],
  [A.reserve, "19cf4.svg", "icon-calendar.svg"],
  [A.reserve, "97238.svg", "icon-time.svg"],
  [A.reserve, "8557f.svg", "icon-guests.svg"],
  [A.reserve, "4b037.svg", "icon-arrow-down.svg"],
  [A.reserve, "81043.svg", "icon-person.svg"],
  [A.reserve, "d16e7.svg", "icon-phone.svg"],
  [A.reserve, "4d1bc.svg", "icon-email.svg"],
  // recommended
  [A.recommended, "28514.png", "product-1.png"],
  [A.recommended, "068c7.png", "product-2.png"],
  [A.recommended, "553b9.png", "product-3.png"],
  [A.recommended, "88fc4.svg", "arrow-circle-prev.svg"],
  [A.recommended, "07e4f.svg", "arrow-circle-next.svg"],
  [A.recommended, "08ce4.svg", "divider.svg"],
  [A.recommended, "79ba7.svg", "icon-cart-thin.svg"],
  [A.recommended, "78ab0.svg", "icon-info.svg"],
  // popular menu
  [A.menu, "69121.png", "popular-menu.png"],
  [A.menu, "a56d6.svg", "glow-menu.svg"],
  [A.menu, "33c0a.svg", "menu-line.svg"],
  [A.menu, "c5f41.svg", "icon-arrow-box.svg"],
  // blog
  [A.blog1, "fcea5.svg", "blog-diagram.svg"],
  [A.blog1, "cbdb7.svg", "dot-milk.svg"],
  [A.blog1, "c4b38.svg", "dot-foam.svg"],
  [A.blog1, "f4cef.svg", "dot-espresso.svg"],
  [A.blog2, "df89b.svg", "cup-50.svg"],
  [A.blog2, "4c144.svg", "cup-75.svg"],
  [A.blog2, "a3c1d.svg", "cup-100.svg"],
  [A.blog3, "171ba.png", "blog-types.png"],
  // reviews
  [A.reviews, "10049.png", "bg-customer.png"],
  [A.reviews, "cbc33.png", "review-1.png"],
  [A.reviews, "35830.png", "review-2.png"],
  [A.reviews, "950fb.png", "review-3.png"],
  [A.reviews, "bed04.png", "review-4.png"],
  [A.reviews, "f077f.png", "review-5.png"],
  [A.reviews, "6aa60.svg", "star-1.svg"],
  [A.reviews, "10c3b.svg", "star-2.svg"],
  [A.reviews, "c64d4.svg", "star-3.svg"],
  [A.reviews, "27027.svg", "star-4.svg"],
  [A.reviews, "15143.svg", "arrow-review-prev.svg"],
  [A.reviews, "778e8.svg", "arrow-review-next.svg"],
  [A.reviews, "b11e1.svg", "quote.svg"],
  // subscribe
  [A.subscribe, "7bb79.svg", "icon-bell.svg"],
  // footer
  [A.footer, "f63ba.svg", "icon-location.svg"],
  [A.footer, "a89d8.svg", "icon-mail.svg"],
  [A.footer, "182c4.svg", "icon-phone-android.svg"],
  [A.footer, "5eedc.svg", "icon-linkedin.svg"],
  [A.footer, "7cd2f.svg", "icon-pinterest.svg"],
  [A.footer, "e88e8.svg", "icon-instagram.svg"],
  [A.footer, "84a4a.svg", "grinder.svg"],
];

await mkdir(OUT, { recursive: true });

let ok = 0;
const failed = [];
for (const [id, hash, name] of files) {
  const target = path.join(OUT, name);
  if (existsSync(target)) {
    ok++;
    continue;
  }
  try {
    const res = await fetch(`${BASE}/${id}/${hash}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
    ok++;
    console.log("✓", name);
  } catch (err) {
    failed.push(name);
    console.log("✗", name, "-", err.message);
  }
}

console.log(`\n${ok}/${files.length} files ready in public/img`);
if (failed.length) {
  console.log("Export these by hand from Figma:\n  " + failed.join("\n  "));
}
console.log(
  "\nAlso export by hand (not available as downloadable layers):\n" +
    "  hero-art.png   <- Figma node 12:42  (hero main artwork)\n" +
    "  footer-bg.png  <- Figma node 12:3581 (footer coffee-beans background)"
);
