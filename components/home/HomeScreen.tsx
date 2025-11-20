
import React from 'react';
import type { Order } from '../../types';
import { ChevronRightIcon, TruckIcon } from '../shared/Icons';

interface HomeScreenProps {
  onNewOrder: () => void;
  onTrackOrder: (order: Order) => void;
  orders: Order[];
  onViewMembership: () => void;
}

const OrderStatusIndicator: React.FC<{ status: Order['status'] }> = ({ status }) => {
  const statusInfo: { [key in Order['status']]: { text: string; color: string } } = {
    '접수완료': { text: '접수 완료', color: 'bg-gray-100 text-gray-800' },
    '수거완료': { text: '수거 완료', color: 'bg-blue-100 text-blue-800' },
    '검수중': { text: '검수중', color: 'bg-yellow-100 text-yellow-800' },
    '승인대기': { text: '승인 대기', color: 'bg-orange-100 text-orange-800' },
    '클리닝중': { text: '클리닝중', color: 'bg-indigo-100 text-indigo-800' },
    '배송준비중': { text: '배송 준비중', color: 'bg-purple-100 text-purple-800' },
    '배송완료': { text: '배송 완료', color: 'bg-green-100 text-green-800' },
  };

  const info = statusInfo[status];

  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${info.color}`}>
      {info.text}
    </span>
  );
};


const HomeScreen: React.FC<HomeScreenProps> = ({ onNewOrder, onTrackOrder, orders, onViewMembership }) => {
    const activeOrders = orders.filter(o => o.status !== '배송완료');

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <header className="py-8">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold text-gray-900">LuxCare</h1>
          <div className="bg-amber-400 text-black px-3 py-1 rounded-full text-sm font-bold shadow-md">VIP</div>
        </div>
        <p className="text-lg text-gray-500 mt-2">당신의 소중한 의류를 위한 프리미엄 케어</p>
      </header>
      
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-6">
        <h2 className="text-xl font-bold mb-4">새로운 클리닝 신청</h2>
        <p className="text-gray-600 mb-6">전문가의 손길이 필요한 당신의 럭셔리 아이템을 맡겨주세요. 원터치로 간편하게 수거를 신청할 수 있습니다.</p>
        <button
          onClick={onNewOrder}
          className="w-full bg-amber-500 text-black font-bold py-4 px-6 rounded-xl hover:bg-amber-600 transition-colors duration-300 text-lg flex items-center justify-center shadow-lg"
        >
          원터치 픽업 요청
          <ChevronRightIcon className="w-5 h-5 ml-2" />
        </button>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">진행중인 클리닝</h2>
        {activeOrders.length > 0 ? (
          <div className="space-y-4">
            {activeOrders.map(order => (
              <div key={order.id} onClick={() => onTrackOrder(order)} className="bg-white p-5 rounded-2xl shadow-md cursor-pointer hover:shadow-xl transition-shadow">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-lg text-gray-800">주문번호: {order.id}</p>
                    <p className="text-sm text-gray-500">{order.items.map(i => i.name).join(', ')}</p>
                  </div>
                  <OrderStatusIndicator status={order.status} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 px-6 bg-white rounded-2xl shadow-md">
            <TruckIcon className="w-12 h-12 mx-auto text-gray-300" />
            <p className="mt-4 text-gray-500">진행중인 클리닝이 없습니다.</p>
          </div>
        )}
      </div>

       <div className="mt-8">
         <h3 className="text-xl font-bold text-gray-800 mb-4">프리미엄 멤버십</h3>
         <div className="bg-gradient-to-r from-gray-800 to-black p-6 rounded-2xl shadow-lg text-white">
            <h4 className="text-lg font-bold">LuxCare VIP</h4>
            <p className="mt-2 text-sm text-gray-300">정기 이용 고객을 위한 익일 특급 배송, 무료 수선 등 특별한 혜택을 만나보세요.</p>
            <button
              onClick={onViewMembership}
              className="mt-4 bg-white text-black font-bold py-2 px-4 rounded-lg text-sm hover:bg-gray-200 transition-colors"
            >
              자세히 보기
            </button>
         </div>
       </div>
    </div>
  );
};

export default HomeScreen;
