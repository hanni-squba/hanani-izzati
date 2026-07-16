import React, { useState } from 'react';
import { 
  X, Trash2, CreditCard, ShieldCheck, MapPin, CheckCircle2, ChevronRight, Lock, Printer, ShoppingBag, Plus, Minus
} from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'shipping' | 'payment' | 'invoice'>('cart');

  // Shipping details state
  const [shipName, setShipName] = useState('');
  const [shipEmail, setShipEmail] = useState('');
  const [shipPhone, setShipPhone] = useState('');
  const [shipAddress, setShipAddress] = useState('');
  const [shipCity, setShipCity] = useState('Kuala Lumpur');
  const [shipState, setShipState] = useState('WP Kuala Lumpur');
  const [shipZip, setShipZip] = useState('');

  // Payment details state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [payMethod, setPayMethod] = useState<'card' | 'fpx'>('card');
  const [selectedBank, setSelectedBank] = useState('Maybank2u');

  // Invoice generator state
  const [invoiceId, setInvoiceId] = useState('');

  if (!isOpen) return null;

  // Totals calculations
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingCost = subtotal > 600 ? 0 : 25; // Free shipping for premium purchases
  const taxCost = Math.round(subtotal * 0.06); // 6% SST tax
  const finalTotal = subtotal + shippingCost + taxCost;

  const handleNextStep = () => {
    if (step === 'cart') {
      if (cart.length === 0) return;
      setStep('shipping');
    } else if (step === 'shipping') {
      if (!shipName || !shipEmail || !shipAddress || !shipZip) {
        alert('Please fill out all required shipping details.');
        return;
      }
      setStep('payment');
    } else if (step === 'payment') {
      if (payMethod === 'card' && (!cardNumber || !cardExpiry || !cardCvv)) {
        alert('Please fill out card details.');
        return;
      }
      // Generate unique invoice ID
      setInvoiceId('INV-' + Math.floor(Math.random() * 900000 + 100000).toString());
      setStep('invoice');
    }
  };

  const handleCompleteOrder = () => {
    onClearCart();
    setStep('cart');
    onClose();
    alert('Thank you for your order! A confirmation email and shipping details have been sent to ' + shipEmail);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Dark overlay backdrop */}
      <div 
        onClick={step !== 'invoice' ? onClose : undefined} 
        className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm transition-opacity" 
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 flex flex-col justify-between shadow-2xl relative h-full">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-zinc-200/50 dark:border-zinc-800/50 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-rose-600" />
              <h2 className="font-display font-bold text-lg text-zinc-900 dark:text-white">
                {step === 'cart' && 'Your Shopping Cart'}
                {step === 'shipping' && 'Shipping Address'}
                {step === 'payment' && 'Secure Checkout'}
                {step === 'invoice' && 'Order Invoice Generated'}
              </h2>
            </div>
            {step !== 'invoice' && (
              <button 
                onClick={onClose} 
                className="p-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Progress bar indicator for checkout wizard */}
          {step !== 'invoice' && cart.length > 0 && (
            <div className="px-6 py-2 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200/40 dark:border-zinc-800/40 flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
              <span className={step === 'cart' ? 'text-rose-600' : ''}>1. Cart</span>
              <ChevronRight className="w-3 h-3" />
              <span className={step === 'shipping' ? 'text-rose-600' : ''}>2. Delivery</span>
              <ChevronRight className="w-3 h-3" />
              <span className={step === 'payment' ? 'text-rose-600' : ''}>3. Pay</span>
            </div>
          )}

          {/* Scrollable Center Form Panel */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">

            {/* Empty state */}
            {cart.length === 0 && step !== 'invoice' && (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-900 text-zinc-400 rounded-full flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-zinc-900 dark:text-white text-base">Your cart is empty</h3>
                  <p className="text-xs text-zinc-500 max-w-xs mx-auto">Configure a customized SafeStep AI Cane in our studio to begin your safety journey.</p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:bg-rose-600 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Start Customization
                </button>
              </div>
            )}

            {/* STEP 1: Cart items summary */}
            {step === 'cart' && cart.length > 0 && (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div 
                    key={item.id} 
                    className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 space-y-3"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-display font-bold text-sm text-zinc-900 dark:text-white">
                          {item.name}
                        </h4>
                        <span className="text-[10px] text-zinc-400 block font-mono">RM {item.price} each</span>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1.5 text-zinc-400 hover:text-red-500 rounded-lg cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Customized configuration specifics */}
                    {item.config && (
                      <div className="p-2.5 bg-white dark:bg-zinc-950 rounded-lg text-[10px] text-zinc-500 space-y-1 border border-zinc-150 dark:border-zinc-850">
                        <span className="block font-bold text-zinc-600 dark:text-zinc-400">Customizations:</span>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
                          <span>• Accent collar:</span>
                          <span className="text-zinc-800 dark:text-zinc-200 font-mono text-right">{item.config.accentColor}</span>
                          
                          <span>• Grip Handle:</span>
                          <span className="text-zinc-800 dark:text-zinc-200 text-right capitalize">{item.config.handleMaterial}</span>

                          <span>• LED Glow Mode:</span>
                          <span className="text-zinc-800 dark:text-zinc-200 text-right capitalize">{item.config.ledMode}</span>

                          {item.config.engraving && (
                            <>
                              <span>• Laser Engraving:</span>
                              <span className="text-rose-600 font-bold italic text-right">"{item.config.engraving}"</span>
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-sm font-bold text-zinc-900 dark:text-white">
                        RM {item.price * item.quantity}
                      </span>
                      <div className="flex items-center space-x-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 px-2 py-1">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-bold text-zinc-800 dark:text-white px-1">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* STEP 2: Shipping details */}
            {step === 'shipping' && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">Recipient Delivery Information</h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g., Sarah Lee"
                      value={shipName}
                      onChange={(e) => setShipName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="E.g., sarah@gmail.com"
                      value={shipEmail}
                      onChange={(e) => setShipEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Mobile Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="E.g., +6012-3456789"
                      value={shipPhone}
                      onChange={(e) => setShipPhone(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Street Address *</label>
                    <textarea
                      required
                      rows={2}
                      placeholder="E.g., No 15, Jalan Sultan Ismail"
                      value={shipAddress}
                      onChange={(e) => setShipAddress(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Postal Zip Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="E.g., 50250"
                        value={shipZip}
                        onChange={(e) => setShipZip(e.target.value)}
                        className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">State *</label>
                      <select
                        value={shipState}
                        onChange={(e) => setShipState(e.target.value)}
                        className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                      >
                        <option value="WP Kuala Lumpur">WP Kuala Lumpur</option>
                        <option value="Selangor">Selangor</option>
                        <option value="Penang">Penang</option>
                        <option value="Johor">Johor</option>
                        <option value="Perak">Perak</option>
                        <option value="Sarawak">Sarawak</option>
                        <option value="Sabah">Sabah</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Payment details */}
            {step === 'payment' && (
              <div className="space-y-6">
                
                {/* Payment method tabs */}
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-zinc-50 dark:bg-zinc-900 rounded-xl">
                  <button
                    onClick={() => setPayMethod('card')}
                    className={`py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                      payMethod === 'card'
                        ? 'bg-white dark:bg-zinc-950 text-rose-600 shadow'
                        : 'text-zinc-500 hover:text-zinc-800'
                    }`}
                  >
                    Credit / Debit Card
                  </button>
                  <button
                    onClick={() => setPayMethod('fpx')}
                    className={`py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                      payMethod === 'fpx'
                        ? 'bg-white dark:bg-zinc-950 text-rose-600 shadow'
                        : 'text-zinc-500 hover:text-zinc-800'
                    }`}
                  >
                    FPX Online Banking
                  </button>
                </div>

                {payMethod === 'card' ? (
                  <div className="space-y-4">
                    {/* Visual Card simulation */}
                    <div className="p-5 bg-gradient-to-br from-zinc-900 via-rose-950 to-zinc-950 text-white rounded-2xl shadow-xl relative overflow-hidden h-40 flex flex-col justify-between border border-zinc-800">
                      <div className="flex justify-between items-start">
                        <span className="font-display font-bold text-xs tracking-widest text-zinc-400">SECURE DISPATCH</span>
                        <CreditCard className="w-6 h-6 text-zinc-400" />
                      </div>
                      <div className="font-mono text-base tracking-widest py-2">
                        {cardNumber || '•••• •••• •••• ••••'}
                      </div>
                      <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider">
                        <div>
                          <span className="block text-zinc-500 text-[8px]">Card Holder</span>
                          <span>{shipName || 'Your Name'}</span>
                        </div>
                        <div>
                          <span className="block text-zinc-500 text-[8px]">Expiry</span>
                          <span>{cardExpiry || 'MM/YY'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Card Number *</label>
                        <input
                          type="text"
                          required
                          maxLength={19}
                          placeholder="4111 2222 3333 4444"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Expiry Date *</label>
                          <input
                            type="text"
                            required
                            maxLength={5}
                            placeholder="MM/YY"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">CVV Pin *</label>
                          <input
                            type="password"
                            required
                            maxLength={3}
                            placeholder="•••"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase block">Select Malaysian FPX Partner Bank</label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {['Maybank2u', 'CIMB Clicks', 'Public Bank', 'RHB Now', 'Hong Leong Connect', 'AmOnline'].map((bank) => (
                        <button
                          key={bank}
                          type="button"
                          onClick={() => setSelectedBank(bank)}
                          className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                            selectedBank === bank
                              ? 'border-rose-500 bg-rose-50/10 text-rose-600'
                              : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50'
                          }`}
                        >
                          {bank}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-zinc-400 italic">
                      You will be securely redirected to {selectedBank} login gateway to complete your payment transaction.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* STEP 4: Live Invoice Confirmation */}
            {step === 'invoice' && (
              <div className="space-y-6">
                
                {/* Success Greeting Card */}
                <div className="text-center space-y-2 py-4">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce-short">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-zinc-900 dark:text-white">
                    Order Authenticated
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Your financial clearance was approved. SafeStep dispatch is preparing your custom unit.
                  </p>
                </div>

                {/* Printable Invoice Receipt */}
                <div className="p-6 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-4 text-xs select-none">
                  <div className="flex justify-between items-start pb-3 border-b border-zinc-200 dark:border-zinc-800">
                    <div>
                      <span className="font-bold block uppercase tracking-widest text-[9px] text-zinc-400">SafeStep AI Invoice</span>
                      <span className="font-mono text-[10px] text-rose-500 font-bold">{invoiceId}</span>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-400">Date: June 24, 2026</span>
                  </div>

                  {/* Customer delivery specs summary */}
                  <div className="space-y-1">
                    <span className="block font-bold text-zinc-600 dark:text-zinc-400 uppercase text-[8px] tracking-wider">Ship To:</span>
                    <p className="font-bold text-zinc-900 dark:text-white">{shipName}</p>
                    <p className="text-zinc-500 leading-normal">{shipAddress}, {shipZip} {shipCity}, {shipState}</p>
                    <p className="text-zinc-500 font-mono text-[10px]">{shipEmail} | {shipPhone}</p>
                  </div>

                  {/* Pricing Breakdown breakdown list */}
                  <div className="space-y-1.5 pt-3 border-t border-zinc-200 dark:border-zinc-800">
                    <span className="block font-bold text-zinc-600 dark:text-zinc-400 uppercase text-[8px] tracking-wider">Financial Breakdown:</span>
                    
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Cane Custom Base:</span>
                      <span className="font-mono text-zinc-900 dark:text-white">RM {subtotal}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-zinc-500">Malaysia SST Tax (6%):</span>
                      <span className="font-mono text-zinc-900 dark:text-white">RM {taxCost}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-zinc-500">Express Insured Courier:</span>
                      <span className="font-mono text-zinc-900 dark:text-white">
                        {shippingCost === 0 ? 'FREE' : `RM ${shippingCost}`}
                      </span>
                    </div>

                    <div className="flex justify-between font-bold text-sm pt-2 border-t border-zinc-200 dark:border-zinc-800">
                      <span>Total Invoice Sum:</span>
                      <span className="font-mono text-rose-600 dark:text-rose-400">RM {finalTotal}</span>
                    </div>
                  </div>

                  {/* Verification stamps */}
                  <div className="pt-2 flex justify-between items-center text-[9px] font-mono text-zinc-500 uppercase">
                    <span>💳 Paid via {payMethod === 'card' ? 'Visa Secured' : 'FPX Direct'}</span>
                    <span>Status: Clear</span>
                  </div>
                </div>

                <button
                  onClick={() => window.print()}
                  className="w-full py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 border border-zinc-200 dark:border-zinc-700 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt / Save Invoice PDF</span>
                </button>
              </div>
            )}

          </div>

          {/* Bottom Total Sum Card & CTA buttons */}
          {cart.length > 0 && step !== 'invoice' && (
            <div className="p-6 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200/60 dark:border-zinc-800/60 space-y-4">
              <div className="space-y-1.5 text-xs text-zinc-500">
                <div className="flex justify-between">
                  <span>Subtotal sum:</span>
                  <span className="font-mono text-zinc-900 dark:text-white">RM {subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>SST Tax (6%):</span>
                  <span className="font-mono text-zinc-900 dark:text-white">RM {taxCost}</span>
                </div>
                <div className="flex justify-between">
                  <span>Malaysia Courier Shipping:</span>
                  <span className="font-mono text-zinc-900 dark:text-white">
                    {shippingCost === 0 ? 'FREE' : `RM ${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-sm text-zinc-950 dark:text-white pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <span>Final Total Code:</span>
                  <span className="font-mono text-rose-600 dark:text-rose-400">RM {finalTotal}</span>
                </div>
              </div>

              <div className="flex gap-3">
                {step !== 'cart' && (
                  <button
                    onClick={() => {
                      if (step === 'shipping') setStep('cart');
                      else if (step === 'payment') setStep('shipping');
                    }}
                    className="flex-1 py-3.5 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Back
                  </button>
                )}
                <button
                  onClick={step === 'payment' ? handleCompleteOrder : handleNextStep}
                  className="flex-[2] py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-rose-600/15 cursor-pointer flex items-center justify-center space-x-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {step === 'cart' && 'Proceed to Shipping'}
                    {step === 'shipping' && 'Proceed to Payment'}
                    {step === 'payment' && `Pay RM ${finalTotal}`}
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-center space-x-1.5 text-[10px] text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>SSL Secured Checkout. 100% Client Trust Verified.</span>
              </div>
            </div>
          )}

          {/* If on invoice step, only show complete order */}
          {step === 'invoice' && (
            <div className="p-6 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
              <button
                onClick={handleCompleteOrder}
                className="w-full py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm rounded-xl cursor-pointer shadow-lg active:scale-95 transition-all text-center"
              >
                Continue Back to Store
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
