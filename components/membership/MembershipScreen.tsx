
import React, { useState } from 'react';

const Checkmark: React.FC = () => (
    <svg className="w-5 h-5 text-amber-500 mr-3 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

const MembershipPlan: React.FC<{
    plan: 'Gold' | 'Platinum';
    priceMonthly: number;
    priceYearly: number;
    billingCycle: 'monthly' | 'yearly';
    benefits: string[];
}> = ({ plan, priceMonthly, priceYearly, billingCycle, benefits }) => {
    const isPlatinum = plan === 'Platinum';
    const price = billingCycle === 'monthly' ? priceMonthly : priceYearly;

    return (
        <div className={`rounded-2xl p-6 shadow-lg flex flex-col ${isPlatinum ? 'bg-black text-white border-2 border-amber-400' : 'bg-white'}`}>
            <div className="flex justify-between items-center">
                <h3 className={`text-2xl font-bold ${isPlatinum ? 'text-amber-400' : ''}`}>{plan} VIP</h3>
                {isPlatinum && <span className="bg-amber-400 text-black text-xs font-bold px-3 py-1 rounded-full">BEST</span>}
            </div>
            <p className={`mt-4 text-4xl font-bold`}>
                ₩{price.toLocaleString()}
                <span className="text-lg font-medium">/{billingCycle === 'monthly' ? '월' : '년'}</span>
            </p>
            <ul className="mt-6 space-y-3 flex-grow">
                {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                        <Checkmark />
                        <span className={`text-sm ${isPlatinum ? 'text-gray-300' : 'text-gray-600'}`}>{benefit}</span>
                    </li>
                ))}
            </ul>
            <button
              onClick={() => alert(`${plan} 멤버십 가입 기능은 곧 제공될 예정입니다.`)}
              className={`mt-8 w-full font-bold py-3 rounded-lg transition-colors ${isPlatinum ? 'bg-amber-500 text-black hover:bg-amber-600' : 'bg-gray-900 text-white hover:bg-gray-700'}`}
            >
              {plan} 플랜으로 시작하기
            </button>
        </div>
    );
};

const MembershipScreen: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const goldBenefits = [
      "월 2회 무료 익일 특급 배송",
      "클리닝 서비스 5% 상시 할인",
      "수선/염색/특수 가공 5% 할인",
      "연 1회 스페셜 케어 무료 쿠폰 (10만원 상당)",
      "1:1 채팅 문의 우선 응대"
  ];
  const platinumBenefits = [
      "무제한 무료 익일 특급 배송",
      "클리닝 서비스 10% 상시 할인",
      "수선/염색/특수 가공 10% 할인",
      "연 2회 최상위 케어 무료 쿠폰 (총 30만원 상당)",
      "시즌별 의류 보관 3개월 무료 (연 1회)",
      "전담 전문가 배정 (전화/화상 컨설팅)"
  ];

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <header className="py-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">LuxCare VIP 멤버십</h1>
        <p className="text-md text-gray-500 mt-2">차원이 다른 프리미엄 케어를 경험하세요.</p>
      </header>

      <div className="bg-gradient-to-r from-gray-800 to-black p-6 rounded-2xl shadow-lg text-white text-center mb-6">
          <h2 className="text-lg font-bold">"시간은 금입니다. LuxCare VIP가 고객님의 시간을 아껴드립니다."</h2>
          <p className="mt-2 text-sm text-gray-300">지금 바로 1년 관리 비용을 절감하고 최상위 전문가를 전담하세요.</p>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-md text-center mb-8">
          <p className="font-bold text-gray-800">플래티넘 VIP 연간 혜택 환산 시 <span className="text-amber-600">최대 ₩450,000</span> 절감!</p>
          <p className="text-xs text-gray-500">(일반 고객 연평균 지출 150만원 기준, 약 30% 절약 효과)</p>
      </div>

      <div className="flex justify-center items-center bg-gray-200 rounded-full p-1 max-w-xs mx-auto mb-8">
          <button onClick={() => setBillingCycle('monthly')} className={`w-1/2 py-2 text-sm font-bold rounded-full ${billingCycle === 'monthly' ? 'bg-white shadow' : 'text-gray-600'}`}>월간 플랜</button>
          <button onClick={() => setBillingCycle('yearly')} className={`w-1/2 py-2 text-sm font-bold rounded-full relative ${billingCycle === 'yearly' ? 'bg-white shadow' : 'text-gray-600'}`}>
              연간 플랜
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">-17%</span>
          </button>
      </div>

      <div className="space-y-6">
        <MembershipPlan
            plan="Gold"
            priceMonthly={15000}
            priceYearly={150000}
            billingCycle={billingCycle}
            benefits={goldBenefits}
        />
        <MembershipPlan
            plan="Platinum"
            priceMonthly={25000}
            priceYearly={250000}
            billingCycle={billingCycle}
            benefits={platinumBenefits}
        />
      </div>
    </div>
  );
};

export default MembershipScreen;
