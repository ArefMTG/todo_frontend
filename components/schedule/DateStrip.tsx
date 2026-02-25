'use client';

interface Props {
  selectedDate: Date;
  onChange: (date: Date) => void;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function DateStrip({ selectedDate, onChange }: Props) {
  // Build 7 days centered around today
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - 2 + i);
    return d;
  });

  return (
    <div className="flex gap-2">
      {days.map((d) => {
        const isSelected = d.toDateString() === selectedDate.toDateString();
        const isToday = d.toDateString() === today.toDateString();

        return (
          <button
            key={d.toISOString()}
            onClick={() => onChange(d)}
            className={`flex flex-col items-center py-2.5 px-3.5 rounded-2xl transition-all flex-shrink-0 ${
              isSelected
                ? 'bg-amber-400 text-white shadow-md'
                : isToday
                ? 'bg-white border-2 border-amber-300 text-amber-600'
                : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'
            }`}
          >
            <span className={`text-lg font-bold leading-none mb-0.5 ${isSelected ? 'text-white' : ''}`}>
              {d.getDate()}
            </span>
            <span className={`text-[10px] font-medium uppercase tracking-wide ${isSelected ? 'text-white/80' : 'text-gray-400'}`}>
              {DAYS[d.getDay()]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
