# MiniPrint™ - Portable Mini Bluetooth Thermal Printer Website

A high-end professional dropshipping website for a Portable Mini Bluetooth Thermal Printer, built with Next.js, Tailwind CSS, and Framer Motion.

## 🎨 Design Features

- **Kawaii Aesthetic**: Soft pastel colors (pink, mint blue, white)
- **Modern & Minimalist**: Clean Apple-like layout with rounded corners
- **Smooth Animations**: Framer Motion for playful micro-animations
- **Mobile-First**: Optimized for TikTok ads and mobile conversions
- **SEO Optimized**: Product schema and meta tags included

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Project Structure

```
├── app/
│   ├── api/
│   │   └── checkout/          # Multi-payment method API route
│   ├── layout.tsx              # Root layout with SEO
│   ├── page.tsx                # Main page
│   └── globals.css             # Global styles
├── components/
│   ├── Header.tsx              # Navigation header
│   ├── Hero.tsx                # Hero section
│   ├── Features.tsx            # Features section
│   ├── ProductOptions.tsx      # Product pricing cards
│   ├── LearningSection.tsx     # Use cases section
│   ├── Reviews.tsx             # Customer reviews
│   ├── FAQ.tsx                 # FAQ accordion
│   ├── Footer.tsx              # Footer with links
│   ├── CheckoutButton.tsx      # Checkout button
│   └── CheckoutModal.tsx       # Payment method selection modal
└── package.json
```

## 💳 E-commerce Integration

### Multi-Payment Method Support

The website supports multiple payment methods out of the box:

- **PayPal** - Secure PayPal checkout
- **Credit/Debit Card** - Visa, Mastercard, Amex
- **Apple Pay** - Quick mobile payments
- **Google Pay** - Fast checkout
- **Bank Transfer** - Direct bank transfers
- **Cryptocurrency** - Bitcoin, Ethereum, USDT

### Setting Up Payment Methods

1. **PayPal Integration**:
   - Sign up for PayPal Business account
   - Get your API credentials
   - Update `app/api/checkout/route.ts` with PayPal SDK
   - Install: `npm install @paypal/checkout-server-sdk`

2. **Credit Card Processing**:
   - Choose a payment processor (Stripe, Square, etc.)
   - Install their SDK (e.g., `npm install stripe`)
   - Add API keys to `.env.local`
   - Update the `credit-card` case in `app/api/checkout/route.ts`

3. **Apple Pay / Google Pay**:
   - Configure in your payment processor dashboard
   - Update mobile payment handlers in `app/api/checkout/route.ts`

4. **Bank Transfer / Crypto**:
   - Update payment instructions in `app/api/checkout/route.ts`
   - Add your bank details or crypto wallet addresses

### Configuration

Edit `app/api/checkout/route.ts` to integrate with your preferred payment providers. Each payment method case can be customized to work with your payment gateway.

## 🎯 Website Sections

1. **Header**: Logo, navigation, and "Buy Now" CTA
2. **Hero**: Large product image with headline and CTAs
3. **Features**: 4 feature cards with icons
4. **Product Options**: Pricing cards with hover effects
5. **Learning & Productivity**: Use case examples
6. **Reviews**: Customer testimonials with star ratings
7. **FAQ**: Accordion-style questions and answers
8. **Footer**: Social links, contact, and policies

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize colors:
- `pink-pastel`: #FFB6D9
- `mint-blue`: #B6E5D8
- `soft-pink`: #FFE5F1
- `soft-blue`: #E5F5FF

### Product Image

Replace the emoji placeholder in `components/Hero.tsx` with your actual product image:

```tsx
<Image
  src="/printer-image.jpg"
  alt="MiniPrint Portable Printer"
  width={500}
  height={500}
  className="rounded-3xl"
/>
```

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1280px+)

## 🔍 SEO Features

- Meta tags for title, description, and keywords
- Open Graph tags for social sharing
- Product schema markup (JSON-LD)
- Semantic HTML structure

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables for your payment providers
4. Deploy!

### Other Platforms

The site can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Self-hosted with Node.js

## 📝 License

This project is created for commercial use. Customize as needed for your dropshipping business.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: TypeScript
- **E-commerce**: Multi-payment method support (PayPal, Credit Card, Apple Pay, Google Pay, Bank Transfer, Crypto)

## 📧 Support

For questions or issues, contact: support@miniprint.com

---

Built with 💕 for students and stationery lovers

