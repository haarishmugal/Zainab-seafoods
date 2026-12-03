import { NextRequest, NextResponse } from "next/server";
import { filterProducts, PRODUCT_CATEGORIES } from "@/lib/products";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  const products = filterProducts({ category, search });

  const categoryCounts = PRODUCT_CATEGORIES.reduce<Record<string, number>>(
    (acc, cat) => {
      acc[cat] = filterProducts({ category: cat }).length;
      return acc;
    },
    {}
  );

  return NextResponse.json({
    total: products.length,
    categories: PRODUCT_CATEGORIES,
    categoryCounts,
    products,
  });
}
