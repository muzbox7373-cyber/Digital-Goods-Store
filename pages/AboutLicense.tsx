import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../components/Button';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-6 text-left focus:outline-none"
      >
        <span className="text-base font-medium text-gray-900">{question}</span>
        {isOpen ? <ChevronUp className="h-5 w-5 text-gray-500" /> : <ChevronDown className="h-5 w-5 text-gray-500" />}
      </button>
      {isOpen && (
        <div className="pb-6 pr-12">
          <p className="text-sm leading-relaxed text-gray-600">{answer}</p>
        </div>
      )}
    </div>
  );
};

const AboutLicense: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      
      {/* Header */}
      <div className="bg-gray-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            About & License
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            현업 개발자가 직접 만든, 효율의 끝판왕 디지털 굿즈입니다.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        
        {/* Story */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Why DigiGoods?</h2>
          <div className="prose prose-blue text-gray-600">
            <p className="mb-4">
              안녕하세요, 5년 차 풀스택 개발자 John입니다. 실무에서 프로젝트를 시작할 때마다 반복되는 
              초기 세팅, 문서화, 그리고 디자인 시스템 구축에 지치셨나요?
            </p>
            <p>
              DigiGoods는 "퇴근 시간을 3시간 앞당기자"는 목표로 시작되었습니다.
              제가 직접 실무에서 사용하며 수없이 개선해온 템플릿과 코드 조각들을 모았습니다.
              더 이상 구글링과 스택오버플로우에서 시간을 낭비하지 말고, 검증된 리소스로 바로 시작하세요.
            </p>
          </div>
        </section>

        {/* License Grid */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">License Guide</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 p-6 shadow-sm hover:border-primary-200 transition-colors">
              <h3 className="text-lg font-bold text-gray-900">Personal License</h3>
              <p className="mt-2 text-sm text-gray-500">개인 학습 및 토이 프로젝트용</p>
              <ul className="mt-6 space-y-3 text-sm text-gray-600">
                <li className="flex items-start">✅ 개인 포트폴리오 사용 가능</li>
                <li className="flex items-start">✅ 무제한 개인 프로젝트</li>
                <li className="flex items-start opacity-50">🚫 상업적 클라이언트 프로젝트 불가</li>
                <li className="flex items-start opacity-50">🚫 재판매 및 재배포 불가</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-primary-200 bg-primary-50/50 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-primary-700">Commercial License</h3>
              <p className="mt-2 text-sm text-primary-600">프리랜서 및 에이전시용</p>
              <ul className="mt-6 space-y-3 text-sm text-gray-700">
                <li className="flex items-start">✅ 개인 포트폴리오 사용 가능</li>
                <li className="flex items-start">✅ 상업적 프로젝트 1개 적용 가능</li>
                <li className="flex items-start">✅ 클라이언트 납품 가능</li>
                <li className="flex items-start opacity-50">🚫 재판매 및 재배포 불가</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          <div className="divide-y divide-gray-200">
            <FAQItem 
              question="구매 후 환불이 가능한가요?" 
              answer="디지털 상품의 특성상 다운로드 이후에는 환불이 불가능합니다. 구매 전 상세 페이지의 미리보기와 스펙을 꼼꼼히 확인해주세요. 파일에 오류가 있는 경우 7일 이내 수정본을 보내드립니다." 
            />
            <FAQItem 
              question="업데이트는 무료인가요?" 
              answer="네, 구매하신 상품에 대한 마이너 업데이트(버그 수정 등)는 평생 무료로 제공됩니다. 메이저 버전 업데이트의 경우 기존 구매자에게 할인 혜택을 제공합니다." 
            />
            <FAQItem 
              question="팀원들과 공유해도 되나요?" 
              answer="아니요, 라이선스는 1인 1계정 기준입니다. 팀 내에서 공유가 필요하다면 'Team License'를 별도로 문의해주시기 바랍니다." 
            />
            <FAQItem 
              question="기술 지원을 받을 수 있나요?" 
              answer="기본적인 설치 및 실행 문제에 대해서는 이메일 지원을 해드립니다. 다만, 코드 커스터마이징이나 개인 프로젝트의 로직 구현에 대한 컨설팅은 포함되어 있지 않습니다." 
            />
          </div>
        </section>

        <div className="mt-16 text-center">
            <p className="text-gray-500 mb-4">더 궁금한 점이 있으신가요?</p>
            <Button variant="outline">Contact Support</Button>
        </div>

      </div>
    </div>
  );
};

export default AboutLicense;
