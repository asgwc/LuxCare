
export interface Item {
  id: number;
  name: string;
  category: string;
  brand: string;
  material: string;
  stainDescription: string;
  imageUrl: string;
  specialRequest?: string;
}

export interface ChatMessage {
    sender: 'user' | 'expert';
    text: string;
    timestamp: string;
}

export interface InspectionAnnotation {
    id: number;
    point: { x: number; y: number }; 
    title: string;
    description: string;
}

export interface InspectionReport {
    imageUrl: string;
    annotations: InspectionAnnotation[];
}

export type OrderStatus = '접수완료' | '수거완료' | '검수중' | '승인대기' | '클리닝중' | '배송준비중' | '배송완료';

export interface Order {
  id: string;
  date: string;
  items: Item[];
  status: OrderStatus;
  pickupDate: string;
  deliveryDate: string;
  estimatedPrice: number;
  finalPrice?: number;
  inspectionPhotos: { before: string; after: string };
  inspectionReport?: InspectionReport;
  clinicName?: string;
  expertName?: string;
  consultationMessages?: ChatMessage[];
}
