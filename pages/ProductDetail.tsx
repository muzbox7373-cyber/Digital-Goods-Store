import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import Button from '../components/Button';
import { Check, ArrowLeft, ShieldCheck, User } from 'lucide-react';
import { AUTHOR_PROFILE } from '../images/assets';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-gray-900">Product Not Found</h2>
        <Link to="/">
          <Button variant="outline">Go Back Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Navigation */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900">
            <ArrowLeft size={16} className="mr-2" />
            Back to Gallery
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-2">
          {/* Left Column: Images */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl bg-gray-100 border border-gray-200 shadow-sm">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            </div>
            {/* Thumbnail Placeholders for a slider vibe */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-lg bg-gray-100 border border-gray-200 overflow-hidden cursor-pointer hover:opacity-75 transition-opacity">
                    <img src={product.imageUrl} className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" alt="preview" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Info */}
          <div>
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700">
                        {product.category}
                    </span>
                    {product.tags.map(tag => (
                        <span key={tag} className="text-xs text-gray-500">#{tag}</span>
                    ))}
                </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                {product.title}
              </h1>
              <div className="mt-4 flex items-center gap-4">
                <p className="text-3xl font-bold text-gray-900">
                    {product.price === 0 ? 'Free' : `₩${product.price.toLocaleString()}`}
                </p>
                {product.price > 0 && (
                     <span className="text-sm text-gray-500 line-through">₩{(product.price * 1.5).toLocaleString()}</span>
                )}
              </div>
            </div>

            <div className="prose prose-sm text-gray-600 mb-8">
              <p className="text-lg leading-relaxed">{product.longDescription}</p>
            </div>

            {/* Author */}
            <div className="mb-8 flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <img src={AUTHOR_PROFILE} alt={product.author} className="w-12 h-12 rounded-full object-cover" />
                <div>
                    <p className="text-sm font-medium text-gray-900">Created by {product.author}</p>
                    <p className="text-xs text-gray-500">Verified Seller • 4.9/5 Rating</p>
                </div>
            </div>

            {/* Features List */}
            <div className="mb-8">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-900">
                What's Included
              </h3>
              <ul className="space-y-3">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-600">
                    <Check className="mr-3 h-5 w-5 shrink-0 text-secondary-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

             {/* Tech Stack */}
             <div className="mb-10">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-900">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.techStack.map((tech, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-md font-mono border border-gray-200">
                        {tech}
                    </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <Button size="lg" variant="primary" fullWidth className="h-14 text-lg">
                {product.price === 0 ? 'Download Now' : 'Purchase Access'}
              </Button>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-2">
                <ShieldCheck size={14} />
                <span>Secure payment via Stripe</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
