import { TimeSlot } from '@/lib/types';
import { Clock } from 'lucide-react';

interface TimeSlotPickerProps {
  value: TimeSlot;
  onChange: (slot: TimeSlot) => void;
  aiSuggested?: TimeSlot;
  disabled?: boolean;
}

const slots: { value: TimeSlot; label: string; icon: string }[] = [
  { value: '10AM-1PM', label: '10:00 AM – 1:00 PM', icon: '🌅' },
  { value: '1PM-4PM', label: '1:00 PM – 4:00 PM', icon: '☀️' },
  { value: '4PM-7PM', label: '4:00 PM – 7:00 PM', icon: '🌇' },
];

const TimeSlotPicker = ({ value, onChange, aiSuggested, disabled }: TimeSlotPickerProps) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground flex items-center gap-2">
        <Clock className="h-4 w-4 text-primary" />
        Select Delivery Time Slot
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {slots.map((slot) => (
          <button
            key={slot.value}
            type="button"
            disabled={disabled}
            onClick={() => onChange(slot.value)}
            className={`relative p-4 rounded-xl border-2 transition-all duration-200 text-left
              ${value === slot.value
                ? 'border-primary bg-primary/5 shadow-glow'
                : 'border-border hover:border-primary/40 bg-card'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {aiSuggested === slot.value && (
              <span className="absolute -top-2 -right-2 text-xs gradient-primary text-primary-foreground px-2 py-0.5 rounded-full font-medium">
                AI Pick ✨
              </span>
            )}
            <span className="text-xl">{slot.icon}</span>
            <p className="font-semibold text-foreground mt-1">{slot.label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {slot.value === '10AM-1PM' ? 'Morning delivery' : slot.value === '1PM-4PM' ? 'Afternoon delivery' : 'Evening delivery'}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeSlotPicker;
