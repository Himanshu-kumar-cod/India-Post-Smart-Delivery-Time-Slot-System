import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Consignment, TimeSlot, DeliveryStatus, Notification } from './types';
import { mockConsignments, mockNotifications } from './mock-data';

interface ConsignmentContextType {
  consignments: Consignment[];
  notifications: Notification[];
  addConsignment: (c: Omit<Consignment, 'id' | 'trackingId' | 'aiSuggestedSlot' | 'aiSuccessProbability' | 'status'>) => void;
  updateSlot: (id: string, slot: TimeSlot) => void;
  updateStatus: (id: string, status: DeliveryStatus) => void;
  getAiSuggestion: () => { slot: TimeSlot; probability: number };
  markNotificationRead: (id: string) => void;
}

const ConsignmentContext = createContext<ConsignmentContextType | undefined>(undefined);

const AI_SLOTS: TimeSlot[] = ['10AM-1PM', '1PM-4PM', '4PM-7PM'];

export const ConsignmentProvider = ({ children }: { children: ReactNode }) => {
  const [consignments, setConsignments] = useState<Consignment[]>(mockConsignments);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const getAiSuggestion = () => {
    const slot = AI_SLOTS[Math.floor(Math.random() * 3)];
    const probability = Math.floor(Math.random() * 25) + 72;
    return { slot, probability };
  };

  const addConsignment = (c: Omit<Consignment, 'id' | 'trackingId' | 'aiSuggestedSlot' | 'aiSuccessProbability' | 'status'>) => {
    const ai = getAiSuggestion();
    const newC: Consignment = {
      ...c,
      id: `c${Date.now()}`,
      trackingId: `IN${Date.now().toString().slice(-10)}`,
      aiSuggestedSlot: ai.slot,
      aiSuccessProbability: ai.probability,
      status: 'booked',
    };
    setConsignments(prev => [newC, ...prev]);
    setNotifications(prev => [{
      id: `n${Date.now()}`,
      userId: c.receiverId,
      type: 'email',
      message: `New parcel ${newC.trackingId} from ${c.senderName}. Delivery slot: ${c.currentSlot}. You can modify the time slot.`,
      read: false,
      createdAt: new Date().toISOString(),
    }, ...prev]);
  };

  const updateSlot = (id: string, slot: TimeSlot) => {
    setConsignments(prev => prev.map(c => c.id === id ? { ...c, currentSlot: slot } : c));
  };

  const updateStatus = (id: string, status: DeliveryStatus) => {
    setConsignments(prev => prev.map(c => c.id === id ? { ...c, status } : c));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <ConsignmentContext.Provider value={{ consignments, notifications, addConsignment, updateSlot, updateStatus, getAiSuggestion, markNotificationRead }}>
      {children}
    </ConsignmentContext.Provider>
  );
};

export const useConsignments = () => {
  const ctx = useContext(ConsignmentContext);
  if (!ctx) throw new Error('useConsignments must be used within ConsignmentProvider');
  return ctx;
};
