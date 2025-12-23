
import React from 'react';
import { Room } from '../types';

interface RoomCardProps {
  room: Room;
  onSelect: (id: string) => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onSelect }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-stone-100 flex flex-col h-full">
      <div className="relative h-64 w-full overflow-hidden">
        <img 
          src={room.image} 
          alt={room.name} 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-stone-900 font-bold text-sm shadow-sm">
          R{room.price} <span className="text-stone-500 font-normal">/ night</span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-stone-900">{room.name}</h3>
          <span className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded uppercase tracking-wider font-semibold">
            {room.capacity} Guests
          </span>
        </div>
        
        <p className="text-stone-600 text-sm mb-6 flex-grow">
          {room.description}
        </p>

        <div className="mb-6">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Amenities</p>
          <div className="flex flex-wrap gap-2">
            {room.amenities.map(amenity => (
              <span key={amenity} className="text-[10px] bg-stone-50 text-stone-500 border border-stone-200 px-2 py-1 rounded-md">
                {amenity}
              </span>
            ))}
          </div>
        </div>

        <button 
          onClick={() => onSelect(room.id)}
          className="w-full bg-stone-900 text-white py-3 rounded-xl font-semibold hover:bg-amber-900 transition-colors shadow-md active:scale-95"
        >
          Select Room
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
