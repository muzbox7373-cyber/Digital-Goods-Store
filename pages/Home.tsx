import React, { useState, useMemo } from 'react';
import { Category } from '../types';
import { PRODUCTS } from '../constants';
import GoodsCard from '../components/GoodsCard';
import Button from '../components/Button';
import { HERO_BG } from '../images/assets';
import { Download } from 'lucide-react';

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ALL);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === Category.ALL) return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const categories = [
    { label: 'All', value: Category.ALL },
    { label: 'Templates', value: Category.TEMPLATE },
    { label: 'E-Books', value: Category.EBOOK },
    { label: 'Code Snippets', value: Category.SNIPPET },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gray-900 py-20 sm:py-32">
        <div className="absolute inset-0">
          <img
            src={HERO_BG}
            alt="Developer Desk Setup"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40" />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            퇴근 시간을 3시간 앞당기는<br className="hidden sm:block" />
            <span className="text-primary-500">실무 치트키</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            주니어 개발자와 기획자를 위한 검증된 노션 템플릿, 전자책, 그리고 바로 쓰는 코드 스니펫.<br />
            더 이상 맨땅에 헤딩하지 마세요.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button size="lg" variant="primary" className="shadow-xl shadow-primary-900/20">
              Browse Gallery
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white border-transparent backdrop-blur-sm gap-2">
              <Download size={20} />
              Free Starter Pack
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setSelectedCategory(cat.value)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat.value
                  ? 'bg-gray-900 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-y-10 gap-x-8 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-12">
          {filteredProducts.map((product) => (
            <GoodsCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">해당 카테고리에 상품이 없습니다.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
