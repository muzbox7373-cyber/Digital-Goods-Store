import React from 'react';
import { Github, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-gray-900">DigiGoods</h3>
            <p className="mt-2 text-sm text-gray-500 max-w-xs">
              실무 효율을 극대화하는 개발자 & 기획자를 위한 프리미엄 디지털 굿즈 스토어.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-gray-500">
              <span className="sr-only">GitHub</span>
              <Github size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-500">
              <span className="sr-only">Twitter</span>
              <Twitter size={20} />
            </a>
            <a href="mailto:support@digigoods.com" className="text-gray-400 hover:text-gray-500">
              <span className="sr-only">Email</span>
              <Mail size={20} />
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-100 pt-8 text-center md:text-left">
          <p className="text-xs text-gray-400">
            &copy; 2024 Digital Goods Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
