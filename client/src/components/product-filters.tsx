import { useState } from "react";
import { Filter, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { allBrands, priceRange as defaultPriceRange } from "@/lib/products";
import { productCategories, type ProductCategory } from "@shared/schema";

interface ProductFiltersProps {
  selectedCategories: ProductCategory[];
  onCategoriesChange: (categories: ProductCategory[]) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  selectedBrands: string[];
  onBrandsChange: (brands: string[]) => void;
  inStockOnly: boolean;
  onInStockChange: (inStock: boolean) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const categoryLabels: Record<ProductCategory, string> = {
  mirrorless: "Mirrorless",
  dslr: "DSLR",
  compact: "Compact",
  "medium-format": "Medium Format",
  cinema: "Cinema",
};

function FilterContent({
  selectedCategories,
  onCategoriesChange,
  priceRange,
  onPriceRangeChange,
  selectedBrands,
  onBrandsChange,
  inStockOnly,
  onInStockChange,
}: Omit<ProductFiltersProps, "sortBy" | "onSortChange">) {
  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    brand: true,
    availability: true,
  });

  const toggleCategory = (category: ProductCategory) => {
    if (selectedCategories.includes(category)) {
      onCategoriesChange(selectedCategories.filter((c) => c !== category));
    } else {
      onCategoriesChange([...selectedCategories, category]);
    }
  };

  const toggleBrand = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      onBrandsChange(selectedBrands.filter((b) => b !== brand));
    } else {
      onBrandsChange([...selectedBrands, brand]);
    }
  };

  const clearAllFilters = () => {
    onCategoriesChange([]);
    onPriceRangeChange([defaultPriceRange[0], defaultPriceRange[1]]);
    onBrandsChange([]);
    onInStockChange(false);
  };

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    inStockOnly ||
    priceRange[0] !== defaultPriceRange[0] ||
    priceRange[1] !== defaultPriceRange[1];

  return (
    <div className="space-y-6">
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearAllFilters}
          className="w-full justify-start text-muted-foreground"
          data-testid="button-clear-filters"
        >
          <X className="h-4 w-4 mr-2" />
          Clear all filters
        </Button>
      )}

      <Collapsible
        open={openSections.category}
        onOpenChange={(open) => setOpenSections((prev) => ({ ...prev, category: open }))}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-semibold">
          Category
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openSections.category ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 space-y-2">
          {productCategories.map((category) => (
            <div key={category} className="flex items-center gap-2">
              <Checkbox
                id={`category-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
                data-testid={`checkbox-category-${category}`}
              />
              <Label htmlFor={`category-${category}`} className="text-sm cursor-pointer">
                {categoryLabels[category]}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      <Collapsible
        open={openSections.price}
        onOpenChange={(open) => setOpenSections((prev) => ({ ...prev, price: open }))}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-semibold">
          Price Range
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openSections.price ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 space-y-4">
          <Slider
            value={priceRange}
            min={defaultPriceRange[0]}
            max={defaultPriceRange[1]}
            step={100}
            onValueChange={(value) => onPriceRangeChange(value as [number, number])}
            data-testid="slider-price-range"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span data-testid="text-min-price">${priceRange[0].toLocaleString()}</span>
            <span data-testid="text-max-price">${priceRange[1].toLocaleString()}</span>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      <Collapsible
        open={openSections.brand}
        onOpenChange={(open) => setOpenSections((prev) => ({ ...prev, brand: open }))}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-semibold">
          Brand
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openSections.brand ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 space-y-2">
          {allBrands.map((brand) => (
            <div key={brand} className="flex items-center gap-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => toggleBrand(brand)}
                data-testid={`checkbox-brand-${brand}`}
              />
              <Label htmlFor={`brand-${brand}`} className="text-sm cursor-pointer">
                {brand}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      <Collapsible
        open={openSections.availability}
        onOpenChange={(open) => setOpenSections((prev) => ({ ...prev, availability: open }))}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-semibold">
          Availability
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openSections.availability ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2">
          <div className="flex items-center gap-2">
            <Checkbox
              id="in-stock"
              checked={inStockOnly}
              onCheckedChange={(checked) => onInStockChange(checked as boolean)}
              data-testid="checkbox-in-stock"
            />
            <Label htmlFor="in-stock" className="text-sm cursor-pointer">
              In stock only
            </Label>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

export function ProductFilters(props: ProductFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="outline" size="sm" data-testid="button-open-filters">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px]">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent {...props} />
            </div>
          </SheetContent>
        </Sheet>

        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground hidden sm:inline">Sort by:</span>
          <Select value={props.sortBy} onValueChange={props.onSortChange}>
            <SelectTrigger className="w-[180px]" data-testid="select-sort">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="name">Name</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24">
          <h2 className="font-semibold text-lg mb-4">Filters</h2>
          <FilterContent {...props} />
        </div>
      </div>
    </>
  );
}
