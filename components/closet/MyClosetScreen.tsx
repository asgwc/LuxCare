
import React from 'react';
import type { Order } from '../../types';
import { WardrobeIcon } from '../shared/Icons';

interface MyClosetScreenProps {
  orders: Order[];
}

const MyClosetScreen: React.FC<MyClosetScreenProps> = ({ orders }) => {
  const cleanedItems = orders
    .filter(order => order.status === '배송완료')
    .flatMap(order => order.items.map(item => ({ ...item, orderDate: order.date })));

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <header className="py-8">
        <h1 className="text-3xl font-bold text-gray-900">나의 디지털 옷장</h1>
        <p className="text-md text-gray-500 mt-2">클리닝 이력을 통해 소중한 제품을 관리하세요.</p>
      </header>
      
      {cleanedItems.length > 0 ? (
        <div className="grid grid-cols-2 gap-4">
          {cleanedItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-md overflow-hidden group">
              <img src={item.imageUrl} alt={item.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="p-4">
                <p className="font-bold text-md truncate">{item.name}</p>
                <p className="text-sm text-gray-500 truncate">{item.brand}</p>
                <p className="text-xs text-gray-400 mt-2">최근 클리닝: {new Date(item.orderDate).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 px-6 bg-white rounded-2xl shadow-md">
            <WardrobeIcon className="w-16 h-16 mx-auto text-gray-300" />
            <p className="mt-4 text-gray-500">클리닝이 완료된 제품이 없습니다.</p>
            <p className="text-sm text-gray-400">서비스를 이용하고 나만의 옷장을 채워보세요.</p>
        </div>
      )}
    </div>
  );
};

export default MyClosetScreen;
