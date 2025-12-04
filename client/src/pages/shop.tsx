import { useState, useEffect, useMemo } from "react";
import { useLocation, useSearch } from "wouter";
import { ProductGrid } from "@/components/product-grid";
import { ProductFilters } from "@/components/product-filters";
import { filterProducts, priceRange as defaultPriceRange } from "@/lib/products";
import type { ProductCategory } from "@shared/schema";

export default function Shop() {
  const search = useSearch();
  const searchParams = new URLSearchParams(search);
  
  const initialCategory = searchParams.get("category");
  
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>(
    initialCategory ? [initialCategory as ProductCategory] : []
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([
    defaultPriceRange[0],
    defaultPriceRange[1],
  ]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    const category = searchParams.get("category");
    if (category) {
      setSelectedCategories([category as ProductCategory]);
    }
  }, [search]);

  const filteredProducts = useMemo(() => {
    return filterProducts(
      selectedCategories,
      priceRange,
      selectedBrands,
      inStockOnly,
      sortBy
    );
  }, [selectedCategories, priceRange, selectedBrands, inStockOnly, sortBy]);

  const getCategoryTitle = () => {
    if (selectedCategories.length === 1) {
      const labels: Record<ProductCategory, string> = {
        mirrorless: "Mirrorless Cameras",
        dslr: "DSLR Cameras",
        compact: "Compact Cameras",
        "medium-format": "Medium Format Cameras",
        cinema: "Cinema Cameras",
      };
      return labels[selectedCategories[0]];
    }
    return "All Cameras";
  };

  return (
    <div className="min-h-screen">
      <div className="bg-muted/50 border-b border-border">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold" data-testid="text-shop-title">{getCategoryTitle()}</h1>
          <p className="text-muted-foreground mt-2">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} available
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="lg:hidden">
          <ProductFilters
            selectedCategories={selectedCategories}
            onCategoriesChange={setSelectedCategories}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            selectedBrands={selectedBrands}
            onBrandsChange={setSelectedBrands}
            inStockOnly={inStockOnly}
            onInStockChange={setInStockOnly}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>
        
        <div className="flex gap-8">
          <div className="hidden lg:block">
            <ProductFilters
              selectedCategories={selectedCategories}
              onCategoriesChange={setSelectedCategories}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              selectedBrands={selectedBrands}
              onBrandsChange={setSelectedBrands}
              inStockOnly={inStockOnly}
              onInStockChange={setInStockOnly}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </div>
          
          <div className="flex-1">
            <div className="hidden lg:flex items-center justify-end mb-6">
              <ProductFilters
                selectedCategories={selectedCategories}
                onCategoriesChange={setSelectedCategories}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                selectedBrands={selectedBrands}
                onBrandsChange={setSelectedBrands}
                inStockOnly={inStockOnly}
                onInStockChange={setInStockOnly}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
            </div>
            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </div>
    </div>
  );
}
