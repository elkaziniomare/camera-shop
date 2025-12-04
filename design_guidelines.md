# Camera E-Commerce Website Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from premium e-commerce platforms like Apple's product pages, B&H Photo, and modern Shopify stores. Focus on product-first design with clean layouts that let camera imagery shine while maintaining professional credibility essential for high-value purchases.

## Core Design Elements

### Typography
- **Primary Font**: Inter or DM Sans (Google Fonts) - clean, modern sans-serif
- **Headings**: 
  - H1: 3.5rem (desktop) / 2.5rem (mobile), font-weight: 700
  - H2: 2.5rem / 2rem, font-weight: 600
  - H3: 1.75rem / 1.5rem, font-weight: 600
- **Body**: 1rem, font-weight: 400, line-height: 1.6
- **Product Prices**: 1.5rem, font-weight: 700
- **Specs/Details**: 0.875rem, font-weight: 400

### Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Section padding: py-16 md:py-20
- Component gaps: gap-6 to gap-8
- Card padding: p-6
- Button padding: px-6 py-3

### Component Library

**Navigation**
- Sticky header with logo left, category links center, cart/search icons right
- Mega-menu dropdowns for camera categories (DSLR, Mirrorless, Point-and-Shoot, Accessories)
- Cart icon with item count badge
- Search bar with autocomplete suggestions
- Mobile: Hamburger menu with full-screen overlay

**Hero Section**
- Full-width hero showcasing featured camera with lifestyle imagery
- Height: 70vh desktop / 60vh mobile
- Product title overlaid on image (left or right aligned)
- Primary CTA button with blurred background
- Subtle scroll indicator

**Product Grid**
- 4 columns desktop / 2 columns tablet / 1 column mobile
- Product cards with:
  - High-quality camera image (square aspect ratio)
  - Camera name and model
  - Price prominently displayed
  - Key specs (megapixels, sensor type)
  - "Add to Cart" button
  - Quick view icon on hover
  - Wishlist heart icon (top-right corner)

**Filters & Sorting**
- Left sidebar (desktop) / collapsible drawer (mobile)
- Category checkboxes
- Price range slider
- Brand multi-select
- Sensor type, megapixel range filters
- Sort dropdown: Price (low-high), New arrivals, Best sellers

**Product Detail Page**
- Two-column layout: Image gallery left (60%) / Product info right (40%)
- Main image with thumbnail strip below
- 360° product view option
- Product title, price, rating stars
- Specifications accordion (Sensor, Lens Mount, ISO, Resolution, Video)
- Quantity selector with stock availability
- Add to Cart + Buy Now buttons (stacked on mobile)
- Tabs for Description, Specifications, Reviews, Q&A

**Shopping Cart**
- Slide-in cart drawer from right side
- Cart items with thumbnail, name, price, quantity controls
- Remove item (X icon)
- Subtotal calculation
- "Continue Shopping" and "Checkout" buttons
- Empty cart state with suggested products

**Checkout Flow**
- Three-step progress indicator (Shipping → Payment → Review)
- Single-column form layout with generous spacing
- Input fields with floating labels
- Order summary sidebar (desktop) / collapsible section (mobile)
- Form validation with inline error messages

**Footer**
- Four-column grid (desktop) / stacked (mobile):
  - Shop (category links)
  - Support (FAQs, shipping, returns)
  - Company (about, contact, careers)
  - Newsletter signup with email input
- Social media icons
- Payment method badges
- Copyright and legal links

**Trust Elements**
- Free shipping badge
- Secure checkout indicators
- Customer review stars and counts
- "30-day return policy" banner
- "Authorized dealer" badges for brands

### Icons
Use **Heroicons** (outline style) via CDN for:
- Shopping cart, search, heart (wishlist)
- Filter, sort icons
- Star ratings
- Checkmarks for features
- Navigation arrows

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Images

**Hero Section**: 
Large lifestyle image featuring photographer using featured camera in scenic environment (mountains, urban, studio). Image should be high-quality, professional, aspirational. Size: 1920x1080px minimum.

**Product Images**: 
Professional product photography on pure backgrounds. Multiple angles per product. Square format (1:1 ratio), minimum 800x800px for detail zooming.

**Category Banners**: 
Three category showcase images for DSLR, Mirrorless, Point-and-Shoot sections. Horizontal format, showing camera close-ups with lifestyle context.

**Trust/Social Proof**: 
User-generated content gallery showing customers' camera purchases in use. Grid layout, square images.

## Interactive Elements
- Smooth scroll to top button
- Image zoom on product detail hover
- Cart item quantity with smooth increment/decrement
- Filter toggles with slide animations (minimal, subtle)
- Product card subtle lift on hover
- No excessive animations - prioritize performance and clarity