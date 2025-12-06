# ركن المصارع - WrestlerCorner

> **Full production-ready e-commerce platform for wrestling merchandise**

A comprehensive e-commerce solution built with Next.js 14, TypeScript, and modern web technologies, specifically designed for the Middle East market with full Arabic and English support.

## 🌟 Features

### 🛍️ **E-commerce Core**
- **Product Management**: Full CRUD with variants, images, inventory tracking
- **Shopping Cart**: Persistent cart with real-time updates
- **Checkout**: Multi-step checkout with address validation
- **Payment Processing**: Stripe integration with webhook support
- **Order Management**: Complete order lifecycle tracking
- **Coupon System**: Flexible discount codes and promotions

### 👥 **User Management**
- **Authentication**: NextAuth with Google OAuth and Email providers
- **Role-based Access**: Customer, Manager, and Admin roles
- **User Profiles**: Account management with order history
- **Address Book**: Multiple shipping addresses support
- **Wishlist**: Save products for later

### 🎨 **Design & UX**
- **Bilingual Support**: Arabic (RTL) and English (LTR)
- **Responsive Design**: Mobile-first approach
- **Brand Colors**: Custom theme with #000000, #D40000, #C0C0C0
- **Typography**: Cairo/Tajawal for Arabic, Bebas/Oswald for headings
- **Accessibility**: WCAG compliant with semantic HTML

### 🔧 **Admin Dashboard**
- **Analytics**: Sales reports, customer insights, product performance
- **Product Management**: Bulk operations, CSV import, variant management
- **Order Processing**: Status updates, shipping labels, customer communication
- **Customer Management**: User profiles, order history, support tickets
- **Content Management**: Categories, coupons, shipping zones

### 🚀 **Performance & SEO**
- **Image Optimization**: Cloudinary integration with automatic WebP conversion
- **Caching**: Redis support for session and data caching
- **SEO Optimized**: Meta tags, OpenGraph, structured data
- **Analytics**: Google Analytics integration
- **Sitemap**: Dynamic sitemap generation

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS with custom theme
- **UI Components**: Custom design system
- **State Management**: Zustand
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React

### **Backend**
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **File Storage**: Cloudinary
- **Email**: NodeMailer
- **API**: REST endpoints with validation

### **Development**
- **Testing**: Jest + React Testing Library
- **Linting**: ESLint + Prettier
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- Stripe account
- Cloudinary account
- Google OAuth credentials

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/WrestlerCorner/WrestlerCornerWizQ.git
   cd WrestlerCornerWizQ
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/wrestler_corner"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_SECRET_KEY="sk_test_..."
   CLOUDINARY_CLOUD_NAME="your-cloud-name"
   CLOUDINARY_API_KEY="your-api-key"
   CLOUDINARY_API_SECRET="your-api-secret"
   ```

4. **Database setup**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Run migrations
   npm run db:migrate
   
   # Seed database with sample data
   npm run db:seed
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (shop)/            # Customer-facing pages
│   ├── admin/             # Admin dashboard
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components
│   ├── forms/            # Form components
│   └── admin/            # Admin-specific components
├── lib/                  # Utility functions
│   ├── auth.ts           # Authentication utilities
│   ├── prisma.ts         # Database client
│   ├── stripe.ts         # Stripe configuration
│   └── validation/       # Zod schemas
├── services/             # Business logic layer
│   ├── product-service.ts
│   ├── order-service.ts
│   └── email-service.ts
├── types/                # TypeScript type definitions
├── prisma/               # Database schema and migrations
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
└── public/               # Static assets
    ├── images/
    └── icons/
```

## 🗄️ Database Schema

The application uses PostgreSQL with Prisma ORM. Key entities include:

- **Users**: Authentication and profile management
- **Products**: Product catalog with variants and images
- **Orders**: Order processing and tracking
- **Categories**: Product categorization
- **Coupons**: Discount and promotion system
- **Reviews**: Product reviews and ratings
- **Addresses**: Shipping and billing addresses
- **Shipping**: Zones and rates configuration

## 🔐 Authentication

The app uses NextAuth.js with multiple providers:

- **Google OAuth**: Social login
- **Email**: Magic link authentication
- **Role-based Access**: Customer, Manager, Admin roles

## 💳 Payment Processing

Stripe integration includes:

- **Payment Intents**: Secure payment processing
- **Webhooks**: Real-time payment status updates
- **Coupons**: Discount code support
- **Multi-currency**: AED primary, extensible to other currencies

## 🌍 Internationalization

Full bilingual support:

- **Arabic (RTL)**: Primary language with right-to-left layout
- **English (LTR)**: Secondary language support
- **Dynamic Content**: Database-stored translations
- **URL Structure**: Language-specific routes

## 📊 Admin Features

Comprehensive admin dashboard:

- **Dashboard**: Sales analytics and key metrics
- **Products**: CRUD operations, bulk import, variant management
- **Orders**: Processing, status updates, shipping management
- **Customers**: User management and support
- **Content**: Categories, coupons, shipping configuration
- **Settings**: Site configuration and preferences

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - automatic deployments on push to main

### Manual Deployment

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run type-check   # TypeScript type checking
npm run test         # Run tests
npm run db:generate  # Generate Prisma client
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Prisma Studio
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- **Email**: support@wrestlercorner.com
- **Documentation**: [docs.wrestlercorner.com](https://docs.wrestlercorner.com)
- **Issues**: [GitHub Issues](https://github.com/WrestlerCorner/WrestlerCornerWizQ/issues)

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Vercel** for hosting and deployment
- **Stripe** for payment processing
- **Prisma** for database management
- **TailwindCSS** for styling system

---

**Built with ❤️ for the wrestling community in the Middle East**

