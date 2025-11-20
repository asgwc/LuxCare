
import React, { useState, useCallback } from 'react';
import HomeScreen from './components/home/HomeScreen';
import NewOrderScreen from './components/order/NewOrderScreen';
import TrackOrderScreen from './components/order/TrackOrderScreen';
import MyClosetScreen from './components/closet/MyClosetScreen';
import MembershipScreen from './components/membership/MembershipScreen';
import BottomNav from './components/shared/BottomNav';
import type { Order, OrderStatus } from './types';
import { MOCK_ORDERS } from './data/mockData';

type Screen = 'home' | 'newOrder' | 'track' | 'closet' | 'membership';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>('home');
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handleCreateOrder = useCallback((newOrder: Omit<Order, 'id'>) => {
    const createdOrder: Order = {
      ...newOrder,
      id: `LX${Date.now()}`
    };
    setOrders(prevOrders => [createdOrder, ...prevOrders]);
    setSelectedOrder(createdOrder);
    setActiveScreen('track');
  }, []);

  const handleSelectOrder = useCallback((order: Order | null) => {
    setSelectedOrder(order);
    if (order) {
      setActiveScreen('track');
    }
  }, []);

  const handleApproveOrder = useCallback((orderId: string) => {
    setOrders(prevOrders => prevOrders.map(order => 
        order.id === orderId ? { ...order, status: '클리닝중' } : order
    ));
    setSelectedOrder(prevOrder => prevOrder && prevOrder.id === orderId ? { ...prevOrder, status: '클리닝중' } : prevOrder);
  }, []);

  const handleUpdateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders(prevOrders => prevOrders.map(order => {
      if (order.id === orderId) {
          const updatedOrder = { ...order, status };
          const itemImage = updatedOrder.items.length > 0 && updatedOrder.items[0].imageUrl 
            ? updatedOrder.items[0].imageUrl 
            : 'https://picsum.photos/seed/inspect_report_mock/800/600';
          
          // Inject mock inspection report if missing when reaching '승인대기'
          if (status === '승인대기') {
             if (!updatedOrder.inspectionReport) {
                updatedOrder.inspectionReport = {
                    imageUrl: itemImage,
                    annotations: [
                        { id: 1, point: { x: 50, y: 50 }, title: "정밀 검수 결과", description: "특수 클리닝이 필요한 오염이 확인되었습니다." }
                    ]
                };
             }
             
             // Inject mock expert info and consultation if missing
             if (!updatedOrder.expertName) {
                 updatedOrder.expertName = "박명장 케어 전문가";
                 updatedOrder.consultationMessages = [
                     ...(updatedOrder.consultationMessages || []),
                     { 
                         sender: 'expert', 
                         text: "안녕하세요. 검수 결과 특수 오염이 확인되어 정밀 케어 코스로 안내드립니다. 보고서를 확인해주세요.", 
                         timestamp: new Date().toLocaleString() 
                     }
                 ];
             }

             if (!updatedOrder.finalPrice) {
                 updatedOrder.finalPrice = (updatedOrder.estimatedPrice || 0) + 15000;
             }

             // Ensure inspection photos are populated with item image if missing
             if (!updatedOrder.inspectionPhotos.before) {
                 updatedOrder.inspectionPhotos = {
                     ...updatedOrder.inspectionPhotos,
                     before: itemImage
                 };
             }
          }
          return updatedOrder;
      }
      return order;
    }));

    setSelectedOrder(prevOrder => {
        if (prevOrder && prevOrder.id === orderId) {
            const updatedOrder = { ...prevOrder, status };
            const itemImage = updatedOrder.items.length > 0 && updatedOrder.items[0].imageUrl 
                ? updatedOrder.items[0].imageUrl 
                : 'https://picsum.photos/seed/inspect_report_mock/800/600';
            
            if (status === '승인대기') {
                 if (!updatedOrder.inspectionReport) {
                    updatedOrder.inspectionReport = {
                        imageUrl: itemImage,
                        annotations: [
                            { id: 1, point: { x: 50, y: 50 }, title: "정밀 검수 결과", description: "특수 클리닝이 필요한 오염이 확인되었습니다." }
                        ]
                    };
                 }

                 if (!updatedOrder.expertName) {
                    updatedOrder.expertName = "박명장 케어 전문가";
                    updatedOrder.consultationMessages = [
                        ...(updatedOrder.consultationMessages || []),
                        { 
                            sender: 'expert', 
                            text: "안녕하세요. 검수 결과 특수 오염이 확인되어 정밀 케어 코스로 안내드립니다. 보고서를 확인해주세요.", 
                            timestamp: new Date().toLocaleString() 
                        }
                    ];
                 }

                 if (!updatedOrder.finalPrice) {
                    updatedOrder.finalPrice = (updatedOrder.estimatedPrice || 0) + 15000;
                 }

                 if (!updatedOrder.inspectionPhotos.before) {
                    updatedOrder.inspectionPhotos = {
                        ...updatedOrder.inspectionPhotos,
                        before: itemImage
                    };
                }
            }
            return updatedOrder;
        }
        return prevOrder;
    });
  }, []);


  const handleNavigate = useCallback((screen: Screen) => {
    if (screen !== 'track') {
        setSelectedOrder(null); // Reset selected order when navigating away from track
    }
    setActiveScreen(screen);
  }, []);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen onNewOrder={() => handleNavigate('newOrder')} onTrackOrder={handleSelectOrder} orders={orders} onViewMembership={() => handleNavigate('membership')} />;
      case 'newOrder':
        return <NewOrderScreen onSubmitOrder={handleCreateOrder} />;
      case 'track':
        return <TrackOrderScreen orders={orders} selectedOrder={selectedOrder} onSelectOrder={handleSelectOrder} onApproveOrder={handleApproveOrder} onUpdateStatus={handleUpdateOrderStatus} />;
      case 'membership':
        return <MembershipScreen />;
      case 'closet':
        return <MyClosetScreen orders={orders} />;
      default:
        return <HomeScreen onNewOrder={() => handleNavigate('newOrder')} onTrackOrder={handleSelectOrder} orders={orders} onViewMembership={() => handleNavigate('membership')} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      <div className="container mx-auto max-w-lg pb-24">
        <main>{renderScreen()}</main>
      </div>
      <BottomNav activeScreen={activeScreen} onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
