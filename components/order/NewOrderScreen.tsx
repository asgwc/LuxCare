import React, { useState, useRef } from 'react';
import type { Item, Order } from '../../types';
import { PlusCircleIcon, ArrowLeftIcon, ArrowRightIcon, CameraIcon } from '../shared/Icons';

interface NewOrderScreenProps {
  onSubmitOrder: (order: Omit<Order, 'id'>) => void;
}

const NewOrderScreen: React.FC<NewOrderScreenProps> = ({ onSubmitOrder }) => {
  const [step, setStep] = useState(1);
  const [items, setItems] = useState<Omit<Item, 'id'>[]>([]);
  const [currentItem, setCurrentItem] = useState<Omit<Item, 'id'>>({
    name: '',
    category: '',
    brand: '',
    material: '',
    stainDescription: '',
    specialRequest: '',
    imageUrl: '',
  });
  const [pickupDate, setPickupDate] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentItem({ ...currentItem, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddItem = () => {
    if (currentItem.name && currentItem.category) {
      const itemToAdd = { ...currentItem };
      if (!itemToAdd.imageUrl) {
          itemToAdd.imageUrl = `https://picsum.photos/seed/${itemToAdd.name.replace(/\s/g, '') || 'default'}/400/400`;
      }
      setItems([...items, itemToAdd]);
      setCurrentItem({
        name: '',
        category: '',
        brand: '',
        material: '',
        stainDescription: '',
        specialRequest: '',
        imageUrl: '',
      });
    }
  };
  
  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  }

  const handleSubmit = () => {
    const newOrder: Omit<Order, 'id'> = {
      date: new Date().toISOString().split('T')[0],
      items: items.map((item, index) => ({ ...item, id: Date.now() + index })),
      status: '접수완료',
      pickupDate,
      deliveryDate,
      estimatedPrice: items.length * 75000, 
      inspectionPhotos: { before: '', after: '' },
      clinicName: "H-Art 클리닉 (자동 추천)",
      expertName: "김철수 장인",
      consultationMessages: currentItem.specialRequest ? [{ sender: 'user', text: currentItem.specialRequest || '상담 요청', timestamp: new Date().toISOString() }] : [],
    };
    onSubmitOrder(newOrder);
  };

  const renderStepOne = () => (
    <div>
      <h2 className="text-2xl font-bold mb-4">클리닝할 제품 추가</h2>
      <div className="bg-white p-4 rounded-lg shadow-sm space-y-4">
        <input type="text" placeholder="제품명 (예: 가죽 코트)" value={currentItem.name} onChange={(e) => setCurrentItem({ ...currentItem, name: e.target.value })} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-gray-800" />
        <input type="text" placeholder="카테고리 (예: 가죽/모피)" value={currentItem.category} onChange={(e) => setCurrentItem({ ...currentItem, category: e.target.value })} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-gray-800" />
        <input type="text" placeholder="브랜드 (예: Bottega Veneta)" value={currentItem.brand} onChange={(e) => setCurrentItem({ ...currentItem, brand: e.target.value })} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-gray-800" />
        <textarea placeholder="오염, 손상 부위 상세 설명" value={currentItem.stainDescription} onChange={(e) => setCurrentItem({ ...currentItem, stainDescription: e.target.value })} className="w-full p-3 border rounded-md h-24 focus:ring-2 focus:ring-gray-800" />
        <textarea placeholder="추가 요청 (예: 스크래치 부분 염색/복원 문의)" value={currentItem.specialRequest} onChange={(e) => setCurrentItem({ ...currentItem, specialRequest: e.target.value })} className="w-full p-3 border rounded-md h-24 focus:ring-2 focus:ring-gray-800" />
        
        <div className="pt-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
                오염 부위 사진 첨부 (선택)
            </label>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                style={{ display: 'none' }}
            />
            <div className="flex items-center space-x-4">
                {currentItem.imageUrl ? (
                <div className="relative">
                    <img src={currentItem.imageUrl} alt="첨부된 사진" className="w-24 h-24 rounded-lg object-cover shadow-md"/>
                    <button
                    type="button"
                    onClick={() => setCurrentItem({ ...currentItem, imageUrl: '' })}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 shadow-lg"
                    aria-label="Remove image"
                    >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                    </svg>
                    </button>
                </div>
                ) : (
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-24 h-24 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-gray-800 hover:text-gray-800 transition"
                >
                    <CameraIcon className="w-8 h-8"/>
                    <span className="text-xs mt-1 font-medium">사진 첨부</span>
                </button>
                )}
                <p className="text-sm text-gray-500">
                사진을 첨부하시면<br/>더 정확한 상담이 가능합니다.
                </p>
            </div>
        </div>

        <button onClick={handleAddItem} className="w-full flex justify-center items-center bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-md hover:bg-gray-300">
            <PlusCircleIcon className="w-6 h-6 mr-2" /> 제품 추가하기
        </button>
      </div>
      {items.length > 0 && (
        <div className="mt-6">
          <h3 className="font-bold mb-2">추가된 제품 ({items.length}개)</h3>
          <ul className="space-y-2">
            {items.map((item, index) => (
              <li key={index} className="bg-white p-3 rounded-md shadow-sm flex items-center justify-between">
                <div className="flex items-center">
                    <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-md mr-4 object-cover"/>
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.brand}</p>
                    </div>
                </div>
                <button onClick={() => removeItem(index)} className="text-red-500 hover:text-red-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-6 flex justify-end">
        <button onClick={() => setStep(2)} disabled={items.length === 0} className="w-full bg-gray-900 text-white font-bold py-4 px-6 rounded-xl hover:bg-gray-700 transition-colors duration-300 disabled:bg-gray-400 flex items-center justify-center">
          다음 <ArrowRightIcon className="w-5 h-5 ml-2"/>
        </button>
      </div>
    </div>
  );

  const renderStepTwo = () => (
    <div>
      <h2 className="text-2xl font-bold mb-4">예상 견적 및 전문가 매칭</h2>
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <p className="text-gray-600">AI가 제품 정보를 바탕으로 최적의 클리닝 코스와 전문가를 추천합니다.</p>
        <div className="mt-4 border-t pt-4 space-y-2">
            <p className="font-semibold text-lg">추천 클리닝 코스: <span className="text-indigo-600">프리미엄 디럭스 케어</span></p>
             <p className="font-semibold text-lg">매칭된 전문 클리닉: <span className="text-indigo-600">H-Art 클리닉 (가죽 전문)</span></p>
             <p className="text-sm text-gray-500 mt-1">1:1 전문가 컨설팅이 필요하시면 다음 단계에서 신청이 완료됩니다.</p>
        </div>
        <div className="text-right mt-4">
            <p className="text-gray-500">예상 견적 (세탁비 기준)</p>
            <p className="text-3xl font-bold">{ (items.length * 75000).toLocaleString() }원</p>
        </div>
      </div>
      <div className="mt-6 flex justify-between items-center">
         <button onClick={() => setStep(1)} className="w-1/3 bg-gray-200 text-gray-800 font-bold py-4 px-6 rounded-xl hover:bg-gray-300 flex items-center justify-center">
            <ArrowLeftIcon className="w-5 h-5 mr-2" /> 이전
        </button>
        <button onClick={() => setStep(3)} className="w-2/3 ml-2 bg-gray-900 text-white font-bold py-4 px-6 rounded-xl hover:bg-gray-700 transition-colors duration-300 flex items-center justify-center">
          다음 <ArrowRightIcon className="w-5 h-5 ml-2"/>
        </button>
      </div>
    </div>
  );

  const renderStepThree = () => (
    <div>
        <h2 className="text-2xl font-bold mb-4">수거 및 배송 예약</h2>
        <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
            <div>
                <label className="font-semibold block mb-2">수거 희망일시</label>
                <input type="datetime-local" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-gray-800"/>
            </div>
            <div>
                <label className="font-semibold block mb-2">배송 희망일시</label>
                <input type="datetime-local" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-gray-800"/>
            </div>
            <div>
                <label className="font-semibold block mb-2">주소</label>
                <input type="text" value="서울시 강남구 테헤란로 123 (자동 입력)" readOnly className="w-full p-3 border rounded-md bg-gray-100" />
            </div>
        </div>
         <div className="mt-6 flex justify-between items-center">
            <button onClick={() => setStep(2)} className="w-1/3 bg-gray-200 text-gray-800 font-bold py-4 px-6 rounded-xl hover:bg-gray-300 flex items-center justify-center">
                <ArrowLeftIcon className="w-5 h-5 mr-2" /> 이전
            </button>
            <button onClick={handleSubmit} disabled={!pickupDate || !deliveryDate} className="w-2/3 ml-2 bg-gray-900 text-white font-bold py-4 px-6 rounded-xl hover:bg-gray-700 transition-colors duration-300 disabled:bg-gray-400">
                신청 완료하기
            </button>
        </div>
    </div>
  );

  const ProgressIndicator = () => (
      <div className="flex items-center justify-center mb-8">
          {[1,2,3].map(num => (
              <React.Fragment key={num}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= num ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-500'}`}>
                      {num}
                  </div>
                  {num < 3 && <div className={`h-1 w-16 ${step > num ? 'bg-gray-900' : 'bg-gray-200'}`}></div>}
              </React.Fragment>
          ))}
      </div>
  )

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
       <header className="py-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center">클리닝 신청</h1>
      </header>
      <ProgressIndicator/>
      {step === 1 && renderStepOne()}
      {step === 2 && renderStepTwo()}
      {step === 3 && renderStepThree()}
    </div>
  );
};

export default NewOrderScreen;