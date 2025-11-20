
import type { Order } from '../types';

export const MOCK_ORDERS: Order[] = [
  {
    id: 'LXVIP202404',
    date: '2024-04-22',
    items: [
      {
        id: 101,
        name: '가죽 코트',
        category: '아우터',
        brand: 'Bottega Veneta',
        material: '천연가죽',
        stainDescription: '미세한 스크래치',
        specialRequest: "세탁 후 스크래치 부분 염색/복원 문의드립니다.",
        imageUrl: 'https://picsum.photos/seed/leathercoat/400/400',
      },
    ],
    status: '승인대기',
    pickupDate: '2024-04-23 19:00',
    deliveryDate: '2024-04-28 18:00',
    estimatedPrice: 80000,
    finalPrice: 290000,
    clinicName: "H-Art 클리닉",
    expertName: "김철수 장인",
    consultationMessages: [
        { sender: 'user', text: "첨부한 사진의 코트 스크래치가 염색으로 완전히 커버될까요? 예상 비용은 얼마인가요?", timestamp: "2024-04-22 10:05" },
        { sender: 'expert', text: "사진상으로는 미세 스크래치 복원이 가능해 보입니다. 천연 가죽의 경우 염색 시 광택 조정이 필요하며, 복원 비용은 세탁비 외에 ₩150,000~200,000 예상됩니다. 픽업 후 실물 검수 시 정확히 안내드리겠습니다.", timestamp: "2024-04-22 10:15" }
    ],
    inspectionPhotos: {
      before: 'https://picsum.photos/seed/inspect_vip_before/600/400',
      after: '',
    },
    inspectionReport: {
        imageUrl: 'https://picsum.photos/seed/inspect_report/800/600',
        annotations: [
            { id: 1, point: { x: 30, y: 45 }, title: "스크래치 A (복원 필요)", description: "약 2cm 길이의 스크래치. 염색/복원 작업으로 커버 가능합니다." },
            { id: 2, point: { x: 75, y: 60 }, title: "버클 미세 손상 B (수선 권장)", description: "버클 부분에 미세한 흠집이 있습니다. 추가 비용으로 교체 또는 수선 가능합니다."}
        ]
    }
  },
  {
    id: 'LX17032024',
    date: '2024-03-17',
    items: [
      {
        id: 1,
        name: '캐시미어 코트',
        category: '아우터',
        brand: 'Max Mara',
        material: '캐시미어 100%',
        stainDescription: '앞면에 작은 커피 얼룩',
        imageUrl: 'https://picsum.photos/seed/coat/400/400',
      },
      {
        id: 2,
        name: '가죽 토트백',
        category: '가방',
        brand: 'Hermes',
        material: '소가죽',
        stainDescription: '모서리 부분 스크래치',
        imageUrl: 'https://picsum.photos/seed/bag/400/400',
      },
    ],
    status: '클리닝중',
    pickupDate: '2024-03-18 10:00',
    deliveryDate: '2024-03-22 18:00',
    estimatedPrice: 125000,
    inspectionPhotos: {
      before: 'https://picsum.photos/seed/inspect1/600/400',
      after: '',
    },
  },
  {
    id: 'LX02032024',
    date: '2024-03-02',
    items: [
      {
        id: 3,
        name: '실크 블라우스',
        category: '상의',
        brand: 'Chanel',
        material: '실크 100%',
        stainDescription: '목 부분 약간의 변색',
        imageUrl: 'https://picsum.photos/seed/blouse/400/400',
      },
    ],
    status: '배송완료',
    pickupDate: '2024-03-03 14:00',
    deliveryDate: '2024-03-07 12:00',
    estimatedPrice: 45000,
    finalPrice: 45000,
    inspectionPhotos: {
      before: 'https://picsum.photos/seed/inspect2/600/400',
      after: 'https://picsum.photos/seed/inspect3/600/400',
    },
  },
];
