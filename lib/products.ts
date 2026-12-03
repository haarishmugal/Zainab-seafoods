import fs from "node:fs";
import path from "node:path";
import type { ProductCategory, SeafoodProduct } from "./types";

const PRODUCTS_PATH = path.join(process.cwd(), "data", "products.json");

export function getAllProducts(): SeafoodProduct[] {
  if (!fs.existsSync(PRODUCTS_PATH)) {
    return [];
  }
  const raw = fs.readFileSync(PRODUCTS_PATH, "utf-8");
  return JSON.parse(raw) as SeafoodProduct[];
}

export function getProductBySlug(slug: string): SeafoodProduct | undefined {
  return getAllProducts().find((p) => p.slug === slug);
}

export function filterProducts(options: {
  category?: string | null;
  search?: string | null;
}): SeafoodProduct[] {
  const products = getAllProducts();
  const category = options.category?.trim();
  const search = options.search?.trim().toLowerCase();

  return products.filter((product) => {
    if (category && category.toLowerCase() !== "all") {
      if (product.category.toLowerCase() !== category.toLowerCase()) {
        return false;
      }
    }

    if (search) {
      const haystack = [
        product.name,
        product.groupName,
        product.category,
        product.scientificName,
        product.shortDescription,
        product.specs.freezingType,
        product.specs.availableForms.join(" "),
        product.specs.packing,
      ]
        .join(" ")
        .toLowerCase();

      if (!haystack.includes(search)) {
        return false;
      }
    }

    return true;
  });
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Fin Fish",
  "Cephalopods",
  "Crustaceans",
  "Value-Added",
];
