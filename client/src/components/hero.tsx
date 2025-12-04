import { Link } from "wouter";
import { ArrowRight, Shield, Truck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/hero_photographer_landscape.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Photographer in mountain landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>
      
      <div className="relative container mx-auto px-4 py-24 md:py-32 lg:py-40">
        <div className="max-w-2xl">
          <p className="text-primary-foreground/80 text-sm font-medium uppercase tracking-wider mb-4">
            Professional Camera Equipment
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Capture Your Vision with Precision
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
            Discover our curated collection of professional cameras from leading brands. 
            From mirrorless to medium format, find the perfect tool for your creativity.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/shop">
              <Button size="lg" className="gap-2" data-testid="button-shop-now">
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/shop?featured=true">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white/30 text-white"
                data-testid="button-view-featured"
              >
                View Featured
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative bg-background border-t border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">Free Shipping</p>
                <p className="text-xs text-muted-foreground">On orders over $500</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <RotateCcw className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">30-Day Returns</p>
                <p className="text-xs text-muted-foreground">Hassle-free returns</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">Authorized Dealer</p>
                <p className="text-xs text-muted-foreground">Official warranty included</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
