import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Hero } from "@/components/hero";
import { ProductCard } from "@/components/product-card";
import { getFeaturedProducts, products } from "@/lib/products";
import type { ProductCategory } from "@shared/schema";

const categories: { name: string; category: ProductCategory; description: string }[] = [
  { name: "Mirrorless", category: "mirrorless", description: "Compact power with advanced features" },
  { name: "DSLR", category: "dslr", description: "Professional reliability and performance" },
  { name: "Compact", category: "compact", description: "Perfect for everyday photography" },
  { name: "Cinema", category: "cinema", description: "Professional video production" },
  { name: "Medium Format", category: "medium-format", description: "Ultimate image quality" },
];

export default function Home() {
  const featuredProducts = getFeaturedProducts();
  const latestProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      <Hero />

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Featured Cameras</h2>
              <p className="text-muted-foreground">Handpicked by our photography experts</p>
            </div>
            <Link href="/shop?featured=true">
              <Button variant="ghost" className="gap-2" data-testid="link-view-all-featured">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Shop by Category</h2>
            <p className="text-muted-foreground">Find the perfect camera for your needs</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link key={cat.category} href={`/shop?category=${cat.category}`}>
                <Card
                  className="h-full hover-elevate active-elevate-2 cursor-pointer transition-all"
                  data-testid={`card-category-${cat.category}`}
                >
                  <CardContent className="p-6 text-center">
                    <h3 className="font-semibold mb-1">{cat.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{cat.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Latest Arrivals</h2>
              <p className="text-muted-foreground">Fresh additions to our collection</p>
            </div>
            <Link href="/shop">
              <Button variant="ghost" className="gap-2" data-testid="link-view-all-latest">
                Shop All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Why Choose LensCraft?
              </h2>
              <p className="text-primary-foreground/80 mb-8">
                We're more than just a camera store. We're a community of passionate 
                photographers dedicated to helping you capture your best moments.
              </p>
              <div className="space-y-4">
                {[
                  "Authorized dealer for all major brands",
                  "Expert photography advice and support",
                  "30-day hassle-free returns",
                  "Free shipping on orders over $500",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                      <Star className="w-3 h-3" />
                    </div>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-primary-foreground/10 rounded-lg p-8 text-center">
              <div className="text-5xl font-bold mb-2">4.9</div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-sm text-primary-foreground/80">
                Based on 2,500+ customer reviews
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
