import fs from "node:fs";
import path from "node:path";
import type { ProductCategory, SeafoodProduct } from "../lib/types.ts";

const BASE_URL = "https://www.sunexportsveraval.com";
const OUTPUT_JSON = path.join(process.cwd(), "data", "products.json");
const IMAGES_DIR = path.join(process.cwd(), "public", "images", "products");

const SPECIES_METADATA: Array<{
  match: RegExp;
  scientificName: string;
  category: ProductCategory;
  groupName: string;
  freezingBadge: SeafoodProduct["freezingBadge"];
  forms: string[];
  defaultGlazing: string;
  defaultPacking: string;
  defaultSizes: string;
}> = [
  {
    match: /ribbon/i,
    scientificName: "Trichiurus lepturus",
    category: "Fin Fish",
    groupName: "Ribbon Fish",
    freezingBadge: "IWP / IQF",
    forms: ["Whole Round", "IWP (Individually Wrapped)", "Block Frozen"],
    defaultGlazing: "0% - 10% (or as per buyer spec)",
    defaultPacking: "10 kg / 15 kg / 20 kg Master Carton, IWP or Block",
    defaultSizes: "100-200g, 200-300g, 300-500g, 500-700g, 700-1000g",
  },
  {
    match: /squid rings|squid row/i,
    scientificName: "Loligo duvauceli",
    category: "Value-Added",
    groupName: "Squid Value-Added",
    freezingBadge: "IQF",
    forms: ["Rings Blanched", "Row Cut", "IQF", "Cleaned"],
    defaultGlazing: "10% - 20% Protective Ice Glaze",
    defaultPacking: "1 kg x 10 Bags / 10 kg Master Carton (or Retail Pouch)",
    defaultSizes: "3-5 cm Ring Diameter / Custom Row Cut",
  },
  {
    match: /squid/i,
    scientificName: "Loligo duvauceli",
    category: "Cephalopods",
    groupName: "Indian Squid",
    freezingBadge: "Block Frozen",
    forms: ["Whole Round", "Whole Cleaned", "Tube & Tentacles", "IQF", "Block Frozen"],
    defaultGlazing: "5% - 10% Protective Glaze",
    defaultPacking: "2 kg x 5 / 10 kg / 20 kg Block Master Carton",
    defaultSizes: "U/3, 3/6, 6/10, 10/20, 20/40 pcs/kg",
  },
  {
    match: /cuttlefish skewer/i,
    scientificName: "Sepia pharaonis",
    category: "Value-Added",
    groupName: "Cuttlefish Value-Added",
    freezingBadge: "IQF",
    forms: ["Skewers", "IQF", "Cleaned", "Ready-to-Grill"],
    defaultGlazing: "10% - 15% IQF Glaze",
    defaultPacking: "500g / 1 kg Vacuum Tray or Polybag, 10 kg Master Carton",
    defaultSizes: "40-60g / 60-80g per skewer",
  },
  {
    match: /cuttle/i,
    scientificName: "Sepia pharaonis",
    category: "Cephalopods",
    groupName: "Cuttlefish",
    freezingBadge: "IQF",
    forms: ["Whole Cleaned", "Whole Round", "Fillets", "IQF", "Block Frozen"],
    defaultGlazing: "10% - 20% (Net weight guaranteed)",
    defaultPacking: "1 kg x 10 IQF / 5 kg x 2 Block Master Carton",
    defaultSizes: "U/1, 1/2, 2/4, 5/7, 8/12, 13/20 pcs/kg",
  },
  {
    match: /shrimp/i,
    scientificName: "Litopenaeus vannamei / Parapenaeopsis stylifera",
    category: "Crustaceans",
    groupName: "Blanched PUD Shrimps",
    freezingBadge: "IQF",
    forms: ["PUD (Peeled Undeveined)", "Blanched IQF", "PDTO", "Cooked & Peeled"],
    defaultGlazing: "10% - 20% Protective IQF Glaze",
    defaultPacking: "1 kg x 10 Plain / Printed Polybags in 10 kg Master Carton",
    defaultSizes: "20/40, 40/60, 60/80, 80/120, 100/200 pcs/lb",
  },
  {
    match: /grouper fillet/i,
    scientificName: "Epinephelus diacanthus",
    category: "Value-Added",
    groupName: "Grouper Fillet",
    freezingBadge: "IQF",
    forms: ["Skinless Boneless Fillets", "Skin-On Fillets", "IQF"],
    defaultGlazing: "5% - 10% IQF Glaze",
    defaultPacking: "1 kg x 10 IWP Vacuum / 10 kg Master Carton",
    defaultSizes: "100-200g, 200-300g, 300-500g, 500g+ per fillet",
  },
  {
    match: /reef cod/i,
    scientificName: "Epinephelus malabaricus",
    category: "Fin Fish",
    groupName: "Reef Cod / Grouper",
    freezingBadge: "Block Frozen",
    forms: ["Whole Round", "Whole Gutted", "Fillets", "Steaks"],
    defaultGlazing: "5% - 10% Protective Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton (IWP / Bulk)",
    defaultSizes: "500-1000g, 1-2 kg, 2-4 kg, 4 kg+",
  },
  {
    match: /mackerel/i,
    scientificName: "Rastrelliger kanagurta",
    category: "Fin Fish",
    groupName: "Indian Mackerel",
    freezingBadge: "Block Frozen",
    forms: ["Whole Round", "Headless Gutted", "IQF", "Block Frozen"],
    defaultGlazing: "5% - 10% Glaze",
    defaultPacking: "10 kg Block / 10 kg IQF Master Carton",
    defaultSizes: "4-6, 6-8, 8-10, 10-12 pcs/kg",
  },
  {
    match: /pomfret/i,
    scientificName: "Pampus argenteus",
    category: "Fin Fish",
    groupName: "Silver Pomfret",
    freezingBadge: "IWP / IQF",
    forms: ["Whole Round", "Whole Gutted", "IWP", "IQF"],
    defaultGlazing: "5% - 10% Protective Glaze",
    defaultPacking: "10 kg Master Carton (Individually Poly-Wrapped)",
    defaultSizes: "100-200g, 200-300g, 300-400g, 400-500g, 500g+",
  },
  {
    match: /tiger tooth croaker/i,
    scientificName: "Otolithes ruber",
    category: "Fin Fish",
    groupName: "Tiger Tooth Croaker",
    freezingBadge: "Block Frozen",
    forms: ["Whole Round", "Headless", "Block Frozen"],
    defaultGlazing: "5% - 10% Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton",
    defaultSizes: "100-200g, 200-300g, 300-500g, 500g+",
  },
  {
    match: /silver croaker/i,
    scientificName: "Pennahia argentata",
    category: "Fin Fish",
    groupName: "Silver Croaker",
    freezingBadge: "Block Frozen",
    forms: ["Whole Round", "IWP", "Block Frozen"],
    defaultGlazing: "5% - 10% Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton",
    defaultSizes: "100-200g, 200-300g, 300-500g",
  },
  {
    match: /yellow croaker/i,
    scientificName: "Larimichthys polyactis",
    category: "Fin Fish",
    groupName: "Yellow Croaker",
    freezingBadge: "Block Frozen",
    forms: ["Whole Round", "Gutted", "Block Frozen"],
    defaultGlazing: "5% - 10% Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton",
    defaultSizes: "100-200g, 200-400g, 400-600g",
  },
  {
    match: /seer/i,
    scientificName: "Scomberomorus commerson",
    category: "Fin Fish",
    groupName: "Seer Fish (King Fish)",
    freezingBadge: "IWP / IQF",
    forms: ["Whole Round", "Whole Gutted", "Steaks", "IWP"],
    defaultGlazing: "5% - 10% Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton (IWP)",
    defaultSizes: "1-2 kg, 2-4 kg, 4-6 kg, 6 kg+",
  },
  {
    match: /tuna/i,
    scientificName: "Thunnus tonggol / Katsuwonus pelamis",
    category: "Fin Fish",
    groupName: "Tuna Fish",
    freezingBadge: "Block Frozen",
    forms: ["Whole Round", "Loins", "Steaks", "HGT"],
    defaultGlazing: "0% - 5% Glaze",
    defaultPacking: "20 kg / 25 kg Bulk / Master Carton",
    defaultSizes: "1-2 kg, 2-4 kg, 4-8 kg+",
  },
  {
    match: /leather jacket/i,
    scientificName: "Aluterus monoceros",
    category: "Fin Fish",
    groupName: "Leather Jacket Fish",
    freezingBadge: "Block Frozen",
    forms: ["Whole Round", "Skinless Whole", "Headless Gutted", "IQF"],
    defaultGlazing: "5% - 10% Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton",
    defaultSizes: "100-200g, 200-300g, 300-500g, 500g+",
  },
  {
    match: /baracuda|barracuda/i,
    scientificName: "Sphyraena jello",
    category: "Fin Fish",
    groupName: "Barracuda Fish",
    freezingBadge: "IWP / IQF",
    forms: ["Whole Round", "Steaks", "IWP"],
    defaultGlazing: "5% - 10% Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton",
    defaultSizes: "500-1000g, 1-2 kg, 2-4 kg",
  },
  {
    match: /sole/i,
    scientificName: "Cynoglossus macrostomus",
    category: "Fin Fish",
    groupName: "Sole Fish",
    freezingBadge: "IQF",
    forms: ["Whole Round", "Skinless Cleaned", "Fillets", "IQF"],
    defaultGlazing: "5% - 10% Glaze",
    defaultPacking: "10 kg Master Carton / 1 kg x 10 IQF",
    defaultSizes: "50-100g, 100-200g, 200-300g",
  },
  {
    match: /eel/i,
    scientificName: "Congresox talabonoides",
    category: "Fin Fish",
    groupName: "Indian Pike Conger / Eel",
    freezingBadge: "Block Frozen",
    forms: ["Whole Round", "Headless Gutted", "Portion Cuts"],
    defaultGlazing: "5% Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton",
    defaultSizes: "500-1000g, 1-2 kg, 2-4 kg+",
  },
  {
    match: /hilsa/i,
    scientificName: "Tenualosa ilisha",
    category: "Fin Fish",
    groupName: "Hilsa Fish",
    freezingBadge: "IWP / IQF",
    forms: ["Whole Round", "IWP", "Block Frozen"],
    defaultGlazing: "5% - 10% Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton (IWP)",
    defaultSizes: "500-700g, 700-1000g, 1000g+",
  },
  {
    match: /emperor/i,
    scientificName: "Lethrinus nebulosus",
    category: "Fin Fish",
    groupName: "Emperor Fish",
    freezingBadge: "Block Frozen",
    forms: ["Whole Round", "Gutted & Scaled", "Fillets"],
    defaultGlazing: "5% - 10% Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton",
    defaultSizes: "300-500g, 500-1000g, 1-2 kg",
  },
];

function decodeEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&rsquo;/gi, "'")
    .replace(/&lsquo;/gi, "'")
    .replace(/&rdquo;/gi, '"')
    .replace(/&ldquo;/gi, '"')
    .replace(/&ndash;/gi, "-")
    .replace(/&mdash;/gi, "-")
    .replace(/&deg;/gi, "°")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getMetadata(title: string) {
  const found = SPECIES_METADATA.find((entry) => entry.match.test(title));
  if (found) return found;
  return {
    scientificName: "Marine Seafood Species",
    category: "Fin Fish" as ProductCategory,
    groupName: title,
    freezingBadge: "Block Frozen" as const,
    forms: ["Whole", "Cleaned", "Block Frozen"],
    defaultGlazing: "5% - 10% Protective Glaze",
    defaultPacking: "10 kg / 20 kg Master Carton",
    defaultSizes: "Standard Export Grades",
  };
}

function sanitizeImageUrl(url: string): string {
  if (!url) return "";
  if (url.startsWith("//")) return `https:${url}`;
  if (url.startsWith("/")) return `${BASE_URL}${url}`;
  return url;
}

async function fetchHtml(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.text();
}

async function downloadImage(url: string, slug: string): Promise<string> {
  if (!url) return "";
  const cleanUrl = sanitizeImageUrl(url);
  const extMatch = cleanUrl.match(/\.(jpg|jpeg|png|webp)(?:\?|$)/i);
  const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
  const fileName = `${slug}.${ext}`;
  const outPath = path.join(IMAGES_DIR, fileName);

  try {
    const res = await fetch(cleanUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });
    if (!res.ok) return "";
    const arrayBuffer = await res.arrayBuffer();
    if (arrayBuffer.byteLength < 500) return "";
    fs.writeFileSync(outPath, Buffer.from(arrayBuffer));
    return `/images/products/${fileName}`;
  } catch {
    return "";
  }
}

function extractLinks(html: string): string[] {
  const matches = html.matchAll(/href="(\/[^"]+\.html)"/gi);
  const out = new Set<string>();
  for (const m of matches) {
    const href = m[1];
    if (
      !href.includes("contact-us") &&
      !href.includes("company-profile") &&
      !href.includes("products.html") &&
      !href.includes("seafood-export") &&
      !href.includes("sms_now")
    ) {
      out.add(href);
    }
  }
  return Array.from(out);
}

async function main() {
  fs.mkdirSync(path.dirname(OUTPUT_JSON), { recursive: true });
  fs.mkdirSync(IMAGES_DIR, { recursive: true });

  console.log("Fetching main products page from sunexportsveraval.com...");
  const productsHtml = await fetchHtml(`${BASE_URL}/products.html`);
  const allLinks = extractLinks(productsHtml);

  const productDetailPaths = new Set<string>();
  const categoryPaths: string[] = [];

  for (const href of allLinks) {
    if (/-\d{5,}\.html$/.test(href)) {
      productDetailPaths.add(href);
    } else {
      categoryPaths.push(href);
    }
  }

  for (const catPath of categoryPaths) {
    try {
      const catHtml = await fetchHtml(`${BASE_URL}${catPath}`);
      for (const link of extractLinks(catHtml)) {
        if (/-\d{5,}\.html$/.test(link)) {
          productDetailPaths.add(link);
        }
      }
    } catch (err) {
      console.warn(`Warning fetching category ${catPath}:`, err);
    }
  }

  console.log(`Discovered ${productDetailPaths.size} product pages. Scraping...`);

  const products: SeafoodProduct[] = [];
  const seenSlugs = new Set<string>();

  for (const detailPath of Array.from(productDetailPaths).sort()) {
    const fullUrl = `${BASE_URL}${detailPath}`;
    try {
      const html = await fetchHtml(fullUrl);
      const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      const rawName = h1Match ? stripTags(h1Match[1]) : "";
      if (!rawName) continue;

      const normalizedName = rawName
        .replace(/\bFIsh\b/g, "Fish")
        .replace(/\bBaracuda\b/gi, "Barracuda")
        .replace(/\bWholecleand\b/gi, "Whole Cleaned")
        .replace(/\bPud\b/g, "PUD")
        .replace(/\bIqf\b/g, "IQF")
        .replace(/\bIwp\b/g, "IWP");

      let slug = toSlug(normalizedName);
      if (seenSlugs.has(slug)) {
        const idSuffix = detailPath.match(/-(\d+)\.html$/)?.[1] || String(products.length + 1);
        slug = `${slug}-${idSuffix.slice(-4)}`;
      }
      seenSlugs.add(slug);

      const rawDetails: Record<string, string> = {};
      const listMatches = html.matchAll(
        /<ul[^>]*class="pro_details_list"[^>]*>\s*<li[^>]*>([\s\S]*?)<\/li>\s*<li[^>]*>([\s\S]*?)<\/li>/gi
      );
      for (const m of listMatches) {
        const k = stripTags(m[1]);
        const v = stripTags(m[2]);
        if (k && v) rawDetails[k] = v;
      }

      const idMatch = detailPath.match(/-(\d+)\.html$/);
      const productId = idMatch ? idMatch[1] : slug;

      const bigImgMatch =
        html.match(new RegExp(`https?:\\/\\/cpimg\\.tistatic\\.com\\/0*${productId}\\/[^"'\\s>]+`, "i")) ||
        html.match(/<div[^>]*class="product_big_img_container"[^>]*>[\s\S]*?<img[^>]+src="([^"]+)"/i) ||
        html.match(/https?:\/\/cpimg\.tistatic\.com\/[^"'\s>]+\.(?:jpg|jpeg|png|webp)/i);

      const imgSrc = bigImgMatch ? (bigImgMatch[1] || bigImgMatch[0]) : "";
      const localImg = await downloadImage(imgSrc, slug);

      const aboutSectionMatch = html.match(/<div[^>]*class="pro_det_about"[^>]*>([\s\S]*?)<\/div>\s*(?:<div|<!--)/i);
      const aboutBlock = aboutSectionMatch ? aboutSectionMatch[1] : "";
      const paraMatches = aboutBlock.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi);
      const aboutParagraphs: string[] = [];
      for (const pm of paraMatches) {
        const txt = stripTags(pm[1]);
        if (txt.length > 35 && !txt.startsWith("Features:") && !aboutParagraphs.includes(txt)) {
          aboutParagraphs.push(txt);
        }
      }

      const meta = getMetadata(normalizedName);
      const rawDesc = aboutParagraphs.slice(0, 2).join(" ");
      const cleanedDesc = (
        rawDesc ||
        `Export-grade ${normalizedName} (${meta.scientificName}) sourced directly from Veraval harbor landings along the Gujarat coast (FAO Area 51) and processed at Zainab Seafoods under strict EU/HACCP cold-chain controls.`
      ).replace(/Sun Exports/gi, "Zainab Seafoods");

      const formFromSpec = rawDetails["Form"] || rawDetails["Shape"];
      const availableForms = Array.from(
        new Set([
          ...meta.forms,
          ...(formFromSpec
            ? formFromSpec
                .split(/[,/]/)
                .map((s) => s.trim())
                .filter((s) => s && s.toLowerCase() !== "other")
            : []),
        ])
      );

      const preservation =
        rawDetails["Preservation Process"] ||
        rawDetails["Freezing Process"] ||
        meta.freezingBadge;

      const freezingBadge: SeafoodProduct["freezingBadge"] = /iqf/i.test(preservation)
        ? "IQF"
        : /iwp/i.test(normalizedName)
        ? "IWP / IQF"
        : "Block Frozen";

      const product: SeafoodProduct = {
        id: productId,
        slug,
        name: normalizedName,
        groupName: meta.groupName,
        category: meta.category,
        scientificName: meta.scientificName,
        shortDescription:
          cleanedDesc.length > 155 ? `${cleanedDesc.slice(0, 152).trim()}...` : cleanedDesc,
        description: cleanedDesc,
        image: localImg || sanitizeImageUrl(imgSrc),
        sourceImageUrl: sanitizeImageUrl(imgSrc),
        sourceUrl: fullUrl,
        featured:
          /ribbon|silver pomfret|squid big|cuttle fish whole|m 20-40|indian mackerel|grouper fillet/i.test(
            normalizedName
          ),
        freezingBadge,
        specs: {
          scientificName: meta.scientificName,
          origin: "Veraval, Gujarat, India",
          faoArea: "FAO Area 51 (Western Indian Ocean)",
          freezingType: preservation,
          availableForms,
          processingType:
            rawDetails["Processing Type"]?.replace(/Other,\s*/gi, "") ||
            "Fresh, Cleaned, Frozen",
          glazing: rawDetails["Glazing"] || meta.defaultGlazing,
          packing: rawDetails["Packing"] || meta.defaultPacking,
          sizeGrades: rawDetails["Weight"] || meta.defaultSizes,
          shelfLife: rawDetails["Shelf Life"] || "18-24 Months at -18°C or below",
          storageTemp: rawDetails["Storage Temperature"] || "-18°C or below",
          moq: "1 x 20ft / 40ft Reefer FCL (or LCL Trial Shipment)",
          supplyAbility: "150+ MT Per Month",
          deliveryTime: rawDetails["Delivery Time"] || "10-15 Days from Order Confirmation",
          grade: rawDetails["Grade"] || "Export Grade A",
          exportMarkets:
            rawDetails["Export Markets"] ||
            "European Union, China, Southeast Asia, Middle East, Africa",
          rawDetails,
        },
      };

      products.push(product);
      console.log(`  [+] Scraped: ${product.name} (${product.category}) -> ${product.image}`);
    } catch (err) {
      console.warn(`  [!] Failed ${fullUrl}:`, err);
    }
  }

  fs.writeFileSync(OUTPUT_JSON, JSON.stringify(products, null, 2), "utf-8");
  console.log(`\nSaved ${products.length} products to ${OUTPUT_JSON}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
