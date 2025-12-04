import type { Product } from "@shared/schema";
import mirrorlessImg from "@assets/generated_images/mirrorless_camera_product_shot.png";
import dslrImg from "@assets/generated_images/dslr_camera_product_shot.png";
import compactImg from "@assets/generated_images/compact_camera_product_shot.png";
import retroImg from "@assets/generated_images/retro_style_camera_shot.png";
import cinemaImg from "@assets/generated_images/cinema_camera_product_shot.png";
import mediumFormatImg from "@assets/generated_images/medium_format_camera_shot.png";

export const products: Product[] = [
  {
    id: "1",
    name: "Alpha Pro 7 IV",
    brand: "Sony",
    category: "mirrorless",
    price: 2498,
    originalPrice: 2799,
    description: "Full-frame mirrorless camera with advanced autofocus, 4K 60p video, and exceptional low-light performance. Perfect for both photo and video professionals.",
    image: mirrorlessImg,
    specs: {
      megapixels: 33,
      sensorType: "Full Frame CMOS",
      iso: "100-51200",
      video: "4K 60p / 1080p 120p",
      lensMount: "E-mount",
    },
    inStock: true,
    featured: true,
  },
  {
    id: "2",
    name: "EOS R6 Mark II",
    brand: "Canon",
    category: "mirrorless",
    price: 2499,
    description: "Versatile full-frame mirrorless with class-leading autofocus, up to 40fps shooting, and stunning 4K video capabilities for content creators.",
    image: mirrorlessImg,
    specs: {
      megapixels: 24.2,
      sensorType: "Full Frame CMOS",
      iso: "100-102400",
      video: "4K 60p / 1080p 180p",
      lensMount: "RF Mount",
    },
    inStock: true,
    featured: true,
  },
  {
    id: "3",
    name: "D850 Professional",
    brand: "Nikon",
    category: "dslr",
    price: 2796,
    originalPrice: 2999,
    description: "High-resolution DSLR delivering 45.7MP of incredible detail. Robust build quality and legendary Nikon optics make this a studio workhorse.",
    image: dslrImg,
    specs: {
      megapixels: 45.7,
      sensorType: "Full Frame BSI CMOS",
      iso: "64-25600",
      video: "4K 30p / 1080p 120p",
      lensMount: "F Mount",
    },
    inStock: true,
  },
  {
    id: "4",
    name: "EOS 5D Mark IV",
    brand: "Canon",
    category: "dslr",
    price: 2499,
    description: "Professional DSLR trusted by photographers worldwide. Exceptional image quality and reliable performance for any shooting situation.",
    image: dslrImg,
    specs: {
      megapixels: 30.4,
      sensorType: "Full Frame CMOS",
      iso: "100-32000",
      video: "4K 30p / 1080p 60p",
      lensMount: "EF Mount",
    },
    inStock: true,
  },
  {
    id: "5",
    name: "PowerShot G7 X III",
    brand: "Canon",
    category: "compact",
    price: 749,
    description: "Premium compact camera with a large 1-inch sensor, bright f/1.8-2.8 lens, and live streaming capabilities. The perfect vlogging companion.",
    image: compactImg,
    specs: {
      megapixels: 20.1,
      sensorType: "1-inch Stacked CMOS",
      iso: "125-12800",
      video: "4K 30p / 1080p 120p",
    },
    inStock: true,
  },
  {
    id: "6",
    name: "RX100 VII",
    brand: "Sony",
    category: "compact",
    price: 1299,
    originalPrice: 1399,
    description: "Pocket-sized powerhouse with real-time tracking and 20fps burst shooting. Professional features in an incredibly portable form factor.",
    image: compactImg,
    specs: {
      megapixels: 20.1,
      sensorType: "1-inch Stacked CMOS",
      iso: "100-12800",
      video: "4K 30p / 1080p 120p",
    },
    inStock: true,
  },
  {
    id: "7",
    name: "X-T5 Retro",
    brand: "Fujifilm",
    category: "mirrorless",
    price: 1699,
    description: "Stunning retro design meets cutting-edge technology. Beautiful film simulations, exceptional image quality, and tactile manual controls.",
    image: retroImg,
    specs: {
      megapixels: 40.2,
      sensorType: "APS-C X-Trans CMOS 5 HR",
      iso: "125-12800",
      video: "6.2K 30p / 4K 60p",
      lensMount: "X Mount",
    },
    inStock: true,
    featured: true,
  },
  {
    id: "8",
    name: "X100V Classic",
    brand: "Fujifilm",
    category: "compact",
    price: 1399,
    description: "The iconic street photographer's camera with a fixed 23mm f/2 lens. Timeless design meets modern performance.",
    image: retroImg,
    specs: {
      megapixels: 26.1,
      sensorType: "APS-C X-Trans CMOS 4",
      iso: "160-12800",
      video: "4K 30p / 1080p 120p",
    },
    inStock: false,
  },
  {
    id: "9",
    name: "RED Komodo 6K",
    brand: "RED",
    category: "cinema",
    price: 5995,
    description: "Compact cinema camera with global shutter and stunning 6K resolution. Professional filmmaking in an incredibly small package.",
    image: cinemaImg,
    specs: {
      megapixels: 19.9,
      sensorType: "Super 35 Global Shutter",
      iso: "250-6400",
      video: "6K 40fps / 4K 60fps",
      lensMount: "RF Mount",
    },
    inStock: true,
  },
  {
    id: "10",
    name: "Cinema EOS C70",
    brand: "Canon",
    category: "cinema",
    price: 5499,
    description: "RF-mount cinema camera bridging the gap between mirrorless and professional video. Dual Gain Output and incredible dynamic range.",
    image: cinemaImg,
    specs: {
      megapixels: 8.85,
      sensorType: "Super 35 DGO",
      iso: "100-102400",
      video: "4K 120fps / 2K 180fps",
      lensMount: "RF Mount",
    },
    inStock: true,
  },
  {
    id: "11",
    name: "GFX 100S II",
    brand: "Fujifilm",
    category: "medium-format",
    price: 4999,
    originalPrice: 5499,
    description: "102MP medium format sensor in a surprisingly compact body. Unmatched resolution and color science for demanding professionals.",
    image: mediumFormatImg,
    specs: {
      megapixels: 102,
      sensorType: "Medium Format CMOS",
      iso: "80-12800",
      video: "4K 30p",
      lensMount: "G Mount",
    },
    inStock: true,
    featured: true,
  },
  {
    id: "12",
    name: "X2D 100C",
    brand: "Hasselblad",
    category: "medium-format",
    price: 8199,
    description: "The pinnacle of medium format photography. 100MP sensor, legendary Hasselblad color science, and exquisite build quality.",
    image: mediumFormatImg,
    specs: {
      megapixels: 100,
      sensorType: "Medium Format BSI CMOS",
      iso: "64-25600",
      video: "2.7K 30p",
      lensMount: "XCD Mount",
    },
    inStock: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function filterProducts(
  categoryFilter: string[],
  priceRange: [number, number],
  brands: string[],
  inStockOnly: boolean,
  sortBy: string
): Product[] {
  let filtered = [...products];

  if (categoryFilter.length > 0) {
    filtered = filtered.filter((p) => categoryFilter.includes(p.category));
  }

  filtered = filtered.filter(
    (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
  );

  if (brands.length > 0) {
    filtered = filtered.filter((p) => brands.includes(p.brand));
  }

  if (inStockOnly) {
    filtered = filtered.filter((p) => p.inStock);
  }

  switch (sortBy) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "name":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      break;
  }

  return filtered;
}

export const allBrands = [...new Set(products.map((p) => p.brand))];
export const priceRange: [number, number] = [
  Math.min(...products.map((p) => p.price)),
  Math.max(...products.map((p) => p.price)),
];
