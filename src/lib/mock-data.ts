import { Consignment, Notification, User } from './types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Rajesh Kumar', email: 'rajesh@example.com', phone: '+91 98765 43210', role: 'sender', address: '12, MG Road, Bengaluru, Karnataka' },
  { id: 'u2', name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 87654 32109', role: 'receiver', address: '45, Nehru Nagar, Mumbai, Maharashtra' },
  { id: 'u3', name: 'Admin Singh', email: 'admin@indiapost.gov.in', phone: '+91 76543 21098', role: 'admin' },
  { id: 'u4', name: 'Suresh Postman', email: 'suresh@indiapost.gov.in', phone: '+91 65432 10987', role: 'postman', address: 'Post Office, Sector 12, Mumbai' },
];

export const mockConsignments: Consignment[] = [
  {
    id: 'c1', trackingId: 'IN2025040701', senderId: 'u1', senderName: 'Rajesh Kumar',
    senderAddress: '12, MG Road, Bengaluru', receiverId: 'u2', receiverName: 'Priya Sharma',
    receiverAddress: '45, Nehru Nagar, Mumbai', receiverPhone: '+91 87654 32109',
    receiverEmail: 'priya@example.com', weight: 2.5, description: 'Electronics Package',
    preferredSlot: '10AM-1PM', currentSlot: '10AM-1PM', status: 'out_for_delivery',
    aiSuggestedSlot: '10AM-1PM', aiSuccessProbability: 92, createdAt: '2025-04-05',
    estimatedDelivery: '2025-04-07', assignedPostman: 'u4',
  },
  {
    id: 'c2', trackingId: 'IN2025040702', senderId: 'u1', senderName: 'Rajesh Kumar',
    senderAddress: '12, MG Road, Bengaluru', receiverId: 'u2', receiverName: 'Amit Patel',
    receiverAddress: '78, Gandhi Road, Delhi', receiverPhone: '+91 98123 45678',
    receiverEmail: 'amit@example.com', weight: 1.0, description: 'Documents',
    preferredSlot: '1PM-4PM', currentSlot: '1PM-4PM', status: 'booked',
    aiSuggestedSlot: '4PM-7PM', aiSuccessProbability: 78, createdAt: '2025-04-06',
    estimatedDelivery: '2025-04-08',
  },
  {
    id: 'c3', trackingId: 'IN2025040703', senderId: 'u1', senderName: 'Rajesh Kumar',
    senderAddress: '12, MG Road, Bengaluru', receiverId: 'u2', receiverName: 'Sneha Reddy',
    receiverAddress: '23, Lake Road, Hyderabad', receiverPhone: '+91 91234 56789',
    receiverEmail: 'sneha@example.com', weight: 5.0, description: 'Clothing Bundle',
    preferredSlot: '4PM-7PM', currentSlot: '4PM-7PM', status: 'delivered',
    aiSuggestedSlot: '4PM-7PM', aiSuccessProbability: 95, createdAt: '2025-04-03',
    estimatedDelivery: '2025-04-05', assignedPostman: 'u4',
  },
  {
    id: 'c4', trackingId: 'IN2025040704', senderId: 'u1', senderName: 'Rajesh Kumar',
    senderAddress: '12, MG Road, Bengaluru', receiverId: 'u2', receiverName: 'Vikram Joshi',
    receiverAddress: '56, Park Street, Kolkata', receiverPhone: '+91 88765 43210',
    receiverEmail: 'vikram@example.com', weight: 3.2, description: 'Books Collection',
    preferredSlot: '10AM-1PM', currentSlot: '1PM-4PM', status: 'in_transit',
    aiSuggestedSlot: '1PM-4PM', aiSuccessProbability: 85, createdAt: '2025-04-06',
    estimatedDelivery: '2025-04-09',
  },
  {
    id: 'c5', trackingId: 'IN2025040705', senderId: 'u1', senderName: 'Rajesh Kumar',
    senderAddress: '12, MG Road, Bengaluru', receiverId: 'u2', receiverName: 'Meera Nair',
    receiverAddress: '89, Beach Road, Chennai', receiverPhone: '+91 77654 32109',
    receiverEmail: 'meera@example.com', weight: 0.5, description: 'Fragile Item - Glass',
    preferredSlot: '1PM-4PM', currentSlot: '10AM-1PM', status: 'failed',
    aiSuggestedSlot: '4PM-7PM', aiSuccessProbability: 65, createdAt: '2025-04-04',
    estimatedDelivery: '2025-04-06', assignedPostman: 'u4',
  },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', userId: 'u2', type: 'email', message: 'Your parcel IN2025040701 is out for delivery. Delivery slot: 10AM-1PM.', read: false, createdAt: '2025-04-07T08:00:00' },
  { id: 'n2', userId: 'u2', type: 'sms', message: 'India Post: Parcel IN2025040702 booked. Expected delivery: Apr 8. Slot: 1PM-4PM.', read: true, createdAt: '2025-04-06T14:00:00' },
  { id: 'n3', userId: 'u2', type: 'email', message: 'Delivery of IN2025040705 failed. Please reschedule your time slot.', read: false, createdAt: '2025-04-06T18:00:00' },
];
