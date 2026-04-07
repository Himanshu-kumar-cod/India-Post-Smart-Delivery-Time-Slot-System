export type UserRole = 'sender' | 'receiver' | 'admin' | 'postman';

export type DeliveryStatus = 'booked' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'failed';

export type TimeSlot = '10AM-1PM' | '1PM-4PM' | '4PM-7PM';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  address?: string;
}

export interface Consignment {
  id: string;
  trackingId: string;
  senderId: string;
  senderName: string;
  senderAddress: string;
  receiverId: string;
  receiverName: string;
  receiverAddress: string;
  receiverPhone: string;
  receiverEmail: string;
  weight: number;
  description: string;
  preferredSlot: TimeSlot;
  currentSlot: TimeSlot;
  status: DeliveryStatus;
  aiSuggestedSlot: TimeSlot;
  aiSuccessProbability: number;
  createdAt: string;
  estimatedDelivery: string;
  assignedPostman?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'sms' | 'email';
  message: string;
  read: boolean;
  createdAt: string;
}
