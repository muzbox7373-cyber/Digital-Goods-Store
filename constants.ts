import { Category, Product } from './types';
import { 
  GOODS_THUMB_TEMPLATE, 
  GOODS_THUMB_EBOOK, 
  GOODS_THUMB_CODE,
  GOODS_THUMB_SAAS
} from './images/assets';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Next.js SaaS Starter Kit',
    price: 49000,
    category: Category.TEMPLATE,
    description: '초기 세팅 시간을 2주에서 1시간으로 단축시키는 완벽한 보일러플레이트.',
    longDescription: '인증, 결제, 데이터베이스 연동이 모두 완료된 Next.js 14 기반 스타터 키트입니다. SaaS 제품을 빠르게 런칭하고 싶은 개발자를 위해 제작되었습니다.',
    tags: ['Next.js', 'React', 'SaaS'],
    imageUrl: GOODS_THUMB_SAAS,
    author: 'DevJohn',
    features: ['Authentication (Auth.js)', 'Stripe Payments', 'Supabase Database', 'Tailwind UI Components'],
    techStack: ['TypeScript', 'Next.js 14', 'TailwindCSS', 'Prisma']
  },
  {
    id: '2',
    title: '실무 리액트 최적화 가이드',
    price: 25000,
    category: Category.EBOOK,
    description: '불필요한 리렌더링을 잡고 성능을 2배 높이는 실전 노하우.',
    longDescription: '대규모 트래픽을 처리하는 프론트엔드 시스템에서 겪은 성능 최적화 사례를 모았습니다. useMemo, useCallback의 올바른 사용법부터 렌더링 파이프라인 심층 분석까지 다룹니다.',
    tags: ['React', 'Performance', 'E-Book'],
    imageUrl: GOODS_THUMB_EBOOK,
    author: 'SeniorDev_K',
    features: ['PDF 150 pages', 'Example Code Repos', 'Checklist Template'],
    techStack: ['React', 'Chrome DevTools']
  },
  {
    id: '3',
    title: 'Advanced Hook Collection',
    price: 0,
    category: Category.SNIPPET,
    description: '복사해서 바로 쓰는 검증된 커스텀 훅 모음집.',
    longDescription: 'useLocalStorage, useDebounce, useIntersectionObserver 등 실무에서 자주 쓰이는 훅 30종을 타입스크립트로 완벽하게 구현했습니다.',
    tags: ['Hooks', 'TypeScript', 'Utils'],
    imageUrl: GOODS_THUMB_CODE,
    author: 'OpenSourceLover',
    features: ['30+ Custom Hooks', 'Unit Tests Included', 'JSDoc Comments'],
    techStack: ['TypeScript', 'React']
  },
  {
    id: '4',
    title: 'Notion Project Manager',
    price: 15000,
    category: Category.TEMPLATE,
    description: '개발자와 디자이너 협업을 위한 올인원 노션 템플릿.',
    longDescription: '스프린트 관리, 백로그 추적, 회의록, 디자인 시스템 문서화가 하나의 워크스페이스에서 가능하도록 설계된 템플릿입니다.',
    tags: ['Notion', 'Productivity', 'Agile'],
    imageUrl: GOODS_THUMB_TEMPLATE,
    author: 'PM_Sarah',
    features: ['Sprint Board', 'Bug Tracker', 'Meeting Notes', 'Design System Wiki'],
    techStack: ['Notion']
  },
    {
    id: '5',
    title: 'Framer Motion UI Kit',
    price: 32000,
    category: Category.SNIPPET,
    description: '화려한 인터랙션을 위한 모션 컴포넌트 라이브러리.',
    longDescription: '웹사이트에 생동감을 불어넣는 50가지 이상의 애니메이션 컴포넌트. 복사/붙여넣기만으로 전문가 수준의 마이크로 인터랙션을 구현하세요.',
    tags: ['Animation', 'Framer Motion', 'UI'],
    imageUrl: GOODS_THUMB_SAAS,
    author: 'MotionMaster',
    features: ['50+ Components', 'Smooth 60fps', 'Accessible'],
    techStack: ['React', 'Framer Motion', 'TypeScript']
  },
];
