
import React, { useState, useEffect } from 'react';
import { OrderDetails, CartItem } from '../types';
import { submitOrder } from '../services/sheetService';

interface OrderModalProps {
  items: CartItem[];
  onClose: () => void;
  onSuccess: () => void;
}

const OrderModal: React.FC<OrderModalProps> = ({ items, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: localStorage.getItem('luxe_name') || '',
    address: localStorage.getItem('luxe_address') || '',
    mobile: localStorage.getItem('luxe_mobile') || ''
  });

  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const validatePhone = (phone: string) => {
    return /^[0-9]{10,15}$/.test(phone.replace(/\s/g, ''));
  };

  const handleSendOtp = () => {
    if (!validatePhone(formData.mobile)) {
      setError('Please enter a valid phone number (10+ digits).');
      return;
    }
    setError(null);
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);
    setIsOtpSent(true);
    console.log(`[DEMO] OTP for verification: ${code}`);
  };

  const handleVerifyOtp = () => {
    if (otp === generatedOtp) {
      setIsVerified(true);
      setError(null);
    } else {
      setError('Invalid OTP code. Try 1234? (Check console for real code)');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.mobile) {
      setError('Please fill in all fields.');
      return;
    }

    if (!isVerified) {
      setError('Please verify your phone number first.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    // Save for cache/hints
    localStorage.setItem('luxe_name', formData.name);
    localStorage.setItem('luxe_address', formData.address);
    localStorage.setItem('luxe_mobile', formData.mobile);

    const order: OrderDetails = {
      customerName: formData.name,
      address: formData.address,
      mobile: formData.mobile,
      items: items.map(i => ({ id: i.id, name: i.name, quantity: i.quantity, price: i.price })),
      totalPrice: totalPrice,
      orderDate: new Date().toLocaleString()
    };

    const success = await submitOrder(order);
    setIsSubmitting(false);

    if (success) {
      onSuccess();
    } else {
      setError('Failed to reach server. Please check your connection.');
    }
  };

  // Correcting the nesting of tags at the end of the return statement.
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="p-8 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-serif text-slate-900">Checkout</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl mb-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Summary</h3>
            <div className="space-y-3">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-slate-600">{item.name} (x{item.quantity})</span>
                  <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="border-t border-slate-200 pt-3 flex justify-between">
                <span className="font-bold text-slate-900">Total (COD)</span>
                <span className="font-bold text-indigo-600 text-lg">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Full Name</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Hint: Your last name will appear here"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Mobile Number</label>
                <div className="flex space-x-2">
                  <input
                    required
                    disabled={isVerified}
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => setFormData(prev => ({ ...prev, mobile: e.target.value }))}
                    className={`flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none ${isVerified ? 'bg-green-50' : ''}`}
                    placeholder="10 digit number"
                  />
                  {!isVerified && !isOtpSent && (
                    <button 
                      type="button" 
                      onClick={handleSendOtp}
                      className="bg-slate-900 text-white px-4 py-3 rounded-xl text-xs font-bold hover:bg-indigo-600 transition-colors"
                    >
                      Verify
                    </button>
                  )}
                </div>
              </div>
            </div>

            {isOtpSent && !isVerified && (
              <div className="bg-indigo-50 p-4 rounded-xl animate-in slide-in-from-top-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1.5 ml-1">Enter 4-Digit OTP (Hint: {generatedOtp})</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    maxLength={4}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-indigo-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="----"
                  />
                  <button 
                    type="button" 
                    onClick={handleVerifyOtp}
                    className="bg-indigo-600 text-white px-4 py-3 rounded-xl text-xs font-bold"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            )}

            {isVerified && (
              <div className="flex items-center space-x-2 text-green-600 text-sm font-bold bg-green-50 p-3 rounded-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>Phone Verified Successfully</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Delivery Address</label>
              <textarea
                required
                rows={2}
                value={formData.address}
                onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                placeholder="Apartment, Street, City"
              />
            </div>

            {error && <p className="text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

            <button
              type="submit"
              disabled={isSubmitting || !isVerified}
              className={`w-full py-4 rounded-xl text-white font-bold transition-all shadow-xl shadow-indigo-100 ${
                isSubmitting || !isVerified ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5'
              }`}
            >
              {isSubmitting ? 'Finalizing Order...' : isVerified ? 'Complete Purchase' : 'Verify Phone to Continue'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
