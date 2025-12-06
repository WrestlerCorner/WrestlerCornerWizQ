import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'الصفحة الرئيسية',
  description: 'اكتشف أفضل منتجات المصارعة الحرة والملابس الرياضية في ركن المصارع',
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-section relative min-h-screen flex items-center justify-center">
        <div className="hero-pattern" />
        <div className="container relative z-10 text-center text-white">
          <h1 className="heading-font heading-responsive font-bold mb-6 animate-fade-in">
            مرحباً بك في ركن المصارع
          </h1>
          <p className="text-responsive max-w-2xl mx-auto mb-8 text-gray-200 animate-slide-up">
            اكتشف أفضل منتجات المصارعة الحرة والملابس الرياضية عالية الجودة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
            <button className="btn btn-primary btn-lg">
              تسوق الآن
            </button>
            <button className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-neutral-900">
              اكتشف المجموعات
            </button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12 text-neutral-900">
            الفئات المميزة
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'قمصان المصارعة', image: '/images/categories/shirts.jpg' },
              { name: 'الإكسسوارات', image: '/images/categories/accessories.jpg' },
              { name: 'الأحذية الرياضية', image: '/images/categories/shoes.jpg' },
            ].map((category, index) => (
              <div
                key={index}
                className="card hover-lift hover-glow cursor-pointer group"
              >
                <div className="aspect-square bg-gray-200 rounded-t-lg overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                    <span className="text-primary-600 font-semibold">
                      {category.name}
                    </span>
                  </div>
                </div>
                <div className="card-content">
                  <h3 className="font-semibold text-lg group-hover:text-primary-600 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12 text-neutral-900">
            المنتجات المميزة
          </h2>
          <div className="product-grid">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="card hover-lift hover-glow group">
                <div className="aspect-product bg-gray-200 rounded-t-lg overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <span className="text-gray-500 font-medium">
                      منتج {index + 1}
                    </span>
                  </div>
                </div>
                <div className="card-content">
                  <h3 className="font-semibold mb-2 group-hover:text-primary-600 transition-colors">
                    قميص مصارعة عالي الجودة
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    قميص مصارعة مريح ومتين مصنوع من أفضل الخامات
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary-600">
                      199 درهم
                    </span>
                    <button className="btn btn-primary btn-sm">
                      أضف للسلة
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-neutral-900 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            اشترك في النشرة الإخبارية
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            احصل على آخر العروض والمنتجات الجديدة مباشرة في بريدك الإلكتروني
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="form-input flex-1 text-neutral-900"
            />
            <button className="btn btn-primary">
              اشترك
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

