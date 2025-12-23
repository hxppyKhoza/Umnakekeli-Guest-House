
import React, { useState } from 'react';
import { BookingDetails, Room, PaymentMethod } from '../types';
import { initiatePayment } from '../services/paymentService';

interface BookingFormProps {
  selectedRoom: Room;
  onCancel: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ selectedRoom, onCancel }) => {
  const [formData, setFormData] = useState<Partial<BookingDetails>>({
    roomId: selectedRoom.id,
    guests: 1,
    checkIn: '',
    checkOut: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.PAYFAST);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Basic validation
    if (!formData.guestName || !formData.email || !formData.checkIn || !formData.checkOut) {
      alert("Please fill in all required fields.");
      setIsSubmitting(false);
      return;
    }

    try {
      const fullDetails: BookingDetails = {
        ...(formData as BookingDetails),
        totalPrice: selectedRoom.price // Simple calc for demo
      };
      
      const redirectUrl = await initiatePayment(fullDetails, paymentMethod);
      window.location.hash = redirectUrl.replace('/#', '');
    } catch (error) {
      alert("Payment initiation failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-2xl border border-stone-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Complete Your Booking</h2>
        <button onClick={onCancel} className="text-stone-400 hover:text-stone-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="mb-8 p-4 bg-stone-50 rounded-xl border border-stone-100 flex items-center gap-4">
        <img src={selectedRoom.image} alt={selectedRoom.name} className="w-16 h-16 rounded-lg object-cover" />
        <div>
          <p className="font-bold text-stone-900">{selectedRoom.name}</p>
          <p className="text-sm text-stone-500">R{selectedRoom.price} / night</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Full Name</label>
            <input 
              required 
              type="text" 
              name="guestName"
              className="w-full px-4 py-3 rounded-xl border-stone-200 bg-stone-50 focus:ring-amber-500 focus:border-amber-500 border" 
              placeholder="John Doe"
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Email Address</label>
            <input 
              required 
              type="email" 
              name="email"
              className="w-full px-4 py-3 rounded-xl border-stone-200 bg-stone-50 focus:ring-amber-500 focus:border-amber-500 border" 
              placeholder="john@example.com"
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Check-in</label>
            <input 
              required 
              type="date" 
              name="checkIn"
              className="w-full px-4 py-3 rounded-xl border-stone-200 bg-stone-50 focus:ring-amber-500 focus:border-amber-500 border" 
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Check-out</label>
            <input 
              required 
              type="date" 
              name="checkOut"
              className="w-full px-4 py-3 rounded-xl border-stone-200 bg-stone-50 focus:ring-amber-500 focus:border-amber-500 border" 
              onChange={handleChange}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Payment Method</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setPaymentMethod(PaymentMethod.PAYFAST)}
              className={`p-4 border-2 rounded-xl text-center transition-all ${paymentMethod === PaymentMethod.PAYFAST ? 'border-amber-600 bg-amber-50 text-amber-900' : 'border-stone-100 hover:border-stone-200'}`}
            >
              <div className="font-bold">PayFast</div>
              <div className="text-[10px] text-stone-400">South African Rands</div>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod(PaymentMethod.STRIPE)}
              className={`p-4 border-2 rounded-xl text-center transition-all ${paymentMethod === PaymentMethod.STRIPE ? 'border-amber-600 bg-amber-50 text-amber-900' : 'border-stone-100 hover:border-stone-200'}`}
            >
              <div className="font-bold">Stripe</div>
              <div className="text-[10px] text-stone-400">Credit Card / Global</div>
            </button>
          </div>
        </div>

        <button 
          disabled={isSubmitting}
          className="w-full bg-amber-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-amber-800 transition-all shadow-lg mt-4 disabled:bg-stone-400 flex justify-center items-center"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : `Pay R${selectedRoom.price}`}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
