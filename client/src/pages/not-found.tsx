import { Link } from "wouter";
import { Home, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-muted-foreground mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Sorry, we couldn't find the page you're looking for. 
          It might have been moved or doesn't exist.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/">
            <Button variant="outline" className="gap-2" data-testid="button-go-home">
              <Home className="h-4 w-4" />
              Go Home
            </Button>
          </Link>
          <Link href="/shop">
            <Button className="gap-2" data-testid="button-browse-cameras">
              <ShoppingBag className="h-4 w-4" />
              Browse Cameras
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
