
import React, { useState, useEffect } from 'react';
import type { Order, OrderStatus, ChatMessage, InspectionAnnotation } from '../../types';
import { ChatBubbleIcon, ChevronRightIcon, DevicePhoneMobileIcon, TruckIcon, BuildingOfficeIcon, MagnifyingGlassIcon, SparklesIcon, CheckCircleIcon } from '../shared/Icons';

interface TrackOrderScreenProps {
  orders: Order[];
  selectedOrder: Order | null;
  onSelectOrder: (order: Order | null) => void;
  onApproveOrder: (orderId: string) => void;
  onUpdateStatus: (orderId: string, newStatus: OrderStatus) => void;
}

const PROGRESSION_ORDER: OrderStatus[] = [
    '접수완료',
    '수거완료',
    '검수중',
    '승인대기',
    '클리닝중',
    '배송준비중',
    '배송완료'
];

const STAGES = [
    { name: '접수 완료', icon: DevicePhoneMobileIcon, statuses: ['접수완료'] },
    { name: '픽업 진행', icon: TruckIcon, statuses: ['수거완료'] },
    { name: '센터 도착', icon: BuildingOfficeIcon, statuses: ['검수중', '승인대기', '클리닝중', '배송준비중', '배송완료'] }, // Implicit stage
    { name: '전문가 검수', icon: MagnifyingGlassIcon, statuses: ['검수중', '승인대기'] },
    { name: '케어 진행', icon: SparklesIcon, statuses: ['클리닝중'] },
    { name: '최종 품질 확인', icon: CheckCircleIcon, statuses: ['배송준비중'] }
];

const VisualTimeline: React.FC<{ currentStatus: OrderStatus }> = ({ currentStatus }) => {
    let activeStageIndex = -1;
    
    // Find the active stage based on current status
    if (currentStatus === '접수완료') activeStageIndex = 0;
    else if (currentStatus === '수거완료') activeStageIndex = 1;
    else if (currentStatus === '검수중' || currentStatus === '승인대기') activeStageIndex = 3;
    else if (currentStatus === '클리닝중') activeStageIndex = 4;
    else if (currentStatus === '배송준비중') activeStageIndex = 5;
    else if (currentStatus === '배송완료') activeStageIndex = 6; // All completed

    return (
        <div className="flex items-center">
            {STAGES.map((stage, index) => {
                const isCompleted = index < activeStageIndex;
                const isCurrent = index === activeStageIndex;

                return (
                    <React.Fragment key={stage.name}>
                        <div className="flex flex-col items-center">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500
                                ${isCurrent ? 'bg-amber-500 text-black animate-pulse' : isCompleted ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-400'}`}>
                                <stage.icon className="w-6 h-6" />
                            </div>
                            <p className={`mt-2 text-xs font-medium text-center w-16 ${isCurrent || isCompleted ? 'text-gray-900' : 'text-gray-500'}`}>{stage.name}</p>
                        </div>
                        {index < STAGES.length - 1 && (
                            <div className={`flex-1 h-1 transition-colors duration-500 ${isCompleted ? 'bg-gray-800' : 'bg-gray-200'}`}></div>
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

const PickupTrackingComponent: React.FC = () => (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h3 className="text-xl font-bold mb-4">딜리버리 이동 중</h3>
        <div className="h-40 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
            <p className="text-gray-500 text-sm">(지도 API 연동: 실시간 위치 표시 영역)</p>
        </div>
        <div className="flex items-center">
            <img src="https://i.pravatar.cc/150?u=driver" alt="Driver" className="w-12 h-12 rounded-full mr-4"/>
            <div>
                <p className="font-bold">김기사 딜리버리 전문가</p>
                <p className="text-sm text-gray-600">센터 도착 예상: <span className="font-bold text-amber-600">15분 남음</span></p>
            </div>
        </div>
    </div>
);

const QualityCheckComponent: React.FC<{ order: Order, onConfirm: () => void }> = ({ order, onConfirm }) => {
    const itemImage = order.items.length > 0 ? order.items[0].imageUrl : null;
    const displayImage = order.inspectionPhotos.after || itemImage || 'https://picsum.photos/seed/inspect_after_placeholder/600/400';

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-4">✨ 최종 품질 확인</h3>
            <p className="text-gray-600 mb-4">케어가 완료된 제품의 사진을 확인하세요. 배송 준비가 완료되었습니다.</p>
            <img src={displayImage} alt="After cleaning" className="rounded-lg w-full mb-4 object-cover h-64"/>
            <button 
                onClick={onConfirm}
                className="w-full bg-gray-900 text-white font-bold py-3 px-5 rounded-xl hover:bg-gray-700 transition-colors duration-300"
            >
                배송 시작 (완료 처리)
            </button>
        </div>
    );
};

const DeliveryCompleteComponent: React.FC<{ order: Order, onClose: () => void }> = ({ order, onClose }) => {
    const itemImage = order.items.length > 0 ? order.items[0].imageUrl : null;
    const beforeImage = order.inspectionPhotos.before || itemImage || 'https://picsum.photos/seed/before/400/400';
    // Use item image for 'after' as well if specific after-photo is missing, ensuring consistency with user's upload.
    const afterImage = order.inspectionPhotos.after || itemImage || 'https://picsum.photos/seed/after/400/400';

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-green-500">
            <h3 className="text-xl font-bold mb-4 text-green-700">✅ 배송 및 케어 완료</h3>
            <p className="text-gray-600 mb-4">고객님의 소중한 제품이 안전하게 배송되었습니다.</p>
            
            <div className="flex space-x-2 mb-4">
                <div className="w-1/2">
                    <p className="text-xs font-bold text-gray-500 mb-1">Before</p>
                    <img src={beforeImage} alt="Before" className="rounded-lg w-full h-32 object-cover grayscale"/>
                </div>
                <div className="w-1/2">
                     <p className="text-xs font-bold text-amber-600 mb-1">After (Care Complete)</p>
                    <img src={afterImage} alt="After" className="rounded-lg w-full h-32 object-cover shadow-md border-2 border-amber-400"/>
                </div>
            </div>

            <button 
                onClick={onClose}
                className="w-full bg-gray-900 text-white font-bold py-3 px-5 rounded-xl hover:bg-gray-700 transition-colors duration-300"
            >
                확인 (목록으로 이동)
            </button>
        </div>
    );
};

const ChatComponent: React.FC<{ messages: ChatMessage[], expertName: string }> = ({ messages, expertName }) => (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h3 className="text-xl font-bold mb-4 flex items-center">
            <ChatBubbleIcon className="w-6 h-6 mr-2 text-gray-500"/>
            1:1 전문가 컨설팅
        </h3>
        <div className="space-y-4 max-h-60 overflow-y-auto pr-2 mb-4">
            {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`rounded-xl p-3 max-w-xs lg:max-w-md ${msg.sender === 'user' ? 'bg-amber-400 text-black' : 'bg-gray-200 text-gray-800'}`}>
                        <p className="text-sm font-bold mb-1 flex justify-between items-center">
                            {msg.sender === 'user' ? "나" : expertName}
                            <span className="text-xs font-normal opacity-50 ml-2">{msg.timestamp.split(' ')[1] || ''}</span>
                        </p>
                        <p className="text-sm">{msg.text}</p>
                    </div>
                </div>
            ))}
        </div>
        <div className="flex items-center border-t pt-3">
            <input type="text" placeholder="전문가에게 문의하기..." className="flex-1 border rounded-l-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
            <button className="bg-gray-900 text-white px-4 py-2 rounded-r-lg text-sm font-bold hover:bg-gray-700">전송</button>
        </div>
    </div>
);

const InspectionReportComponent: React.FC<{ order: Order, onApprove: (id: string) => void }> = ({ order, onApprove }) => {
    const [activeAnnotation, setActiveAnnotation] = useState<InspectionAnnotation | null>(null);
    const report = order.inspectionReport;
    if (!report) return null;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-amber-500">
            <h3 className="text-xl font-bold mb-1 text-red-600">🚨 검수 보고서 확인 대기</h3>
            <p className="text-gray-600 mb-4">코트의 최종 견적을 확인하고 클리닝 진행을 승인해주세요.</p>
            
            <div className="relative w-full mb-4">
                <img src={report.imageUrl} alt="Inspection" className="rounded-lg w-full"/>
                {report.annotations.map(anno => (
                    <button key={anno.id} 
                        className="absolute w-6 h-6 bg-red-500 rounded-full text-white flex items-center justify-center font-bold animate-pulse"
                        style={{ left: `${anno.point.x}%`, top: `${anno.point.y}%` }}
                        onClick={() => setActiveAnnotation(anno)}
                    >
                        {anno.id}
                    </button>
                ))}
            </div>

            {activeAnnotation && (
                 <div className="bg-gray-100 p-3 rounded-lg mb-4">
                    <h4 className="font-bold text-gray-900">{activeAnnotation.title}</h4>
                    <p className="text-sm text-gray-700">{activeAnnotation.description}</p>
                 </div>
            )}
            
            <div className="border-t pt-4">
                <div className="flex justify-between items-center text-lg">
                    <span className="text-gray-500">최종 견적</span>
                    <span className="font-bold text-2xl text-gray-900">{order.finalPrice?.toLocaleString()}원</span>
                </div>
                 <p className="text-xs text-gray-500 text-right mt-1">세탁 ₩{order.estimatedPrice?.toLocaleString() || '0'} + 염색/복원 추가</p>
            </div>
            
            <button
              onClick={() => onApprove(order.id)}
              className="mt-6 w-full bg-gray-900 text-white font-bold py-4 px-6 rounded-xl hover:bg-gray-700 transition-colors duration-300 flex items-center justify-center"
            >
              최종 견적 및 검수 내용 동의
              <ChevronRightIcon className="w-5 h-5 ml-2" />
            </button>
        </div>
    );
};

const TrackOrderScreen: React.FC<TrackOrderScreenProps> = ({ orders, selectedOrder, onSelectOrder, onApproveOrder, onUpdateStatus }) => {

  useEffect(() => {
    // If order is null, complete, or waiting for user approval ('승인대기'), stop the timer.
    if (!selectedOrder || selectedOrder.status === '배송완료' || selectedOrder.status === '승인대기') {
        return;
    }

    const interval = setInterval(() => {
        const currentStatusIndex = PROGRESSION_ORDER.indexOf(selectedOrder.status);

        if (currentStatusIndex === -1 || currentStatusIndex >= PROGRESSION_ORDER.length - 1) {
            clearInterval(interval);
            return;
        }

        const nextStatus = PROGRESSION_ORDER[currentStatusIndex + 1];
        onUpdateStatus(selectedOrder.id, nextStatus);

    }, 10000); // 10 seconds

    return () => clearInterval(interval);
  }, [selectedOrder, onUpdateStatus]);

  const renderOrderDetails = (order: Order) => (
    <div className="space-y-6">
       <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">진행 현황: {order.id}</h2>
        <div className="mt-4 overflow-x-auto pb-4">
            <VisualTimeline currentStatus={order.status} />
        </div>
      </div>

      {order.status === '수거완료' && <PickupTrackingComponent />}
      
      {order.status === '승인대기' && (
          order.inspectionReport ? (
            <InspectionReportComponent order={order} onApprove={onApproveOrder} />
          ) : (
             <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-200">
                <div className="animate-pulse flex flex-col items-center py-8">
                    <div className="w-12 h-12 border-4 border-gray-200 border-t-amber-500 rounded-full animate-spin mb-4"></div>
                    <p className="text-center text-gray-500 font-medium">검수 보고서를 생성하고 있습니다...</p>
                    <p className="text-center text-xs text-gray-400 mt-1">잠시만 기다려주세요.</p>
                </div>
            </div>
          )
      )}

      {order.status === '배송준비중' && (
          <QualityCheckComponent 
            order={order} 
            onConfirm={() => onUpdateStatus(order.id, '배송완료')}
          />
      )}

      {order.status === '배송완료' && (
          <DeliveryCompleteComponent order={order} onClose={() => onSelectOrder(null)} />
      )}

      {order.consultationMessages && order.consultationMessages.length > 0 && order.expertName && (
          <ChatComponent messages={order.consultationMessages} expertName={order.expertName}/>
      )}

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h3 className="text-xl font-bold mb-4">주문 정보</h3>
        <div className="space-y-3">
          <div className="flex justify-between"><span className="text-gray-500">주문번호</span><span className="font-medium">{order.id}</span></div>
          {order.clinicName && <div className="flex justify-between"><span className="text-gray-500">담당 클리닉</span><span className="font-medium">{order.clinicName}</span></div>}
          <div className="flex justify-between"><span className="text-gray-500">수거일시</span><span className="font-medium">{order.pickupDate}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">배송일시</span><span className="font-medium">{order.deliveryDate}</span></div>
          <div className="flex justify-between text-lg"><span className="text-gray-500">예상 금액</span><span className="font-bold text-gray-900">{order.estimatedPrice.toLocaleString()}원</span></div>
        </div>
      </div>
    </div>
  );

  const renderOrderList = () => (
    <div className="space-y-4">
        {orders.length > 0 ? orders.map(order => (
            <div key={order.id} onClick={() => onSelectOrder(order)} className="bg-white p-5 rounded-2xl shadow-md cursor-pointer hover:shadow-xl transition-shadow">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="font-bold text-lg text-gray-800">주문번호: {order.id}</p>
                        <p className="text-sm text-gray-500 mt-1">{order.items.map(i => i.name).join(', ')}</p>
                        <p className="text-sm text-gray-400 mt-1">{new Date(order.date).toLocaleDateString()}</p>
                    </div>
                     <span className={`px-2 py-1 text-xs font-semibold rounded-full ${order.status === '배송완료' ? 'bg-green-100 text-green-800' : order.status === '승인대기' ? 'bg-orange-100 text-orange-800' : 'bg-indigo-100 text-indigo-800'}`}>
                        {order.status}
                    </span>
                </div>
            </div>
        )) : (
             <div className="text-center py-20 px-6 bg-white rounded-2xl shadow-md">
                <p className="mt-4 text-gray-500">주문 내역이 없습니다.</p>
                <p className="text-sm text-gray-400">새로운 클리닝을 신청해보세요.</p>
            </div>
        )}
    </div>
  );

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <header className="py-8">
        <h1 className="text-3xl font-bold text-gray-900">클리닝 진행 현황</h1>
        {selectedOrder && (
             <button onClick={() => onSelectOrder(null)} className="text-sm text-gray-600 mt-2 hover:underline">{'<'} 모든 주문 보기</button>
        )}
      </header>
      {selectedOrder ? renderOrderDetails(selectedOrder) : renderOrderList()}
    </div>
  );
};

export default TrackOrderScreen;
