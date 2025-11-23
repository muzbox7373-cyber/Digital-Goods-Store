import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface GoodsCardProps {
  product: Product;
}

const GoodsCard: React.FC<GoodsCardProps> = ({ product }) => {
  const formattedPrice = product.price === 0 
    ? 'Free' 
    : `₩${product.price.toLocaleString()}`;

  return (
    <Link 
      to={`/product/${product.id}`}
      className="group block overflow-hidden rounded-xl bg-white border border-gray-100 transition-all hover:shadow-lg hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 p-1.5 rounded-full shadow-sm backdrop-blur-sm text-gray-900">
          <ArrowUpRight size={16} />
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-gray-800 backdrop-blur-sm shadow-sm">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1 group-hover:text-primary-600 transition-colors">
            {product.title}
          </h3>
          <span className={`shrink-0 text-sm font-bold ${product.price === 0 ? 'text-secondary-600' : 'text-gray-900'}`}>
            {formattedPrice}
          </span>
        </div>
        
        <p className="mt-2 text-sm text-gray-500 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag} 
              className="inline-flex items-center rounded bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 border border-gray-100"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default GoodsCard;
