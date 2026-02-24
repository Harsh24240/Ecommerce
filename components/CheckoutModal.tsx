'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import ShippingForm, { ShippingInfo } from './ShippingForm';

interface CheckoutModalProps {
  productId: string;
  productName: string;
  price: number;
  onClose: () => void;
  onSuccess?: () => void;
}

const paymentMethods = [
  {
    id: 'paypal',
    name: 'PayPal',
    icon: '💳',
    description: 'Pay securely with PayPal',
    enabled: true,
  },
  {
    id: 'credit-card',
    name: 'Credit/Debit Card',
    icon: '💳',
    description: 'Visa, Mastercard, Amex',
    enabled: true,
  },
  {
    id: 'apple-pay',
    name: 'Apple Pay',
    icon: '🍎',
    description: 'Quick and secure',
    enabled: true,
  },
  {
    id: 'google-pay',
    name: 'Google Pay',
    icon: '📱',
    description: 'Fast checkout',
    enabled: true,
  },
  {
    id: 'bank-transfer',
    name: 'Bank Transfer',
    icon: '🏦',
    description: 'Direct bank transfer',
    enabled: true,
  },
  {
    id: 'crypto',
    name: 'Cryptocurrency',
    icon: '₿',
    description: 'Bitcoin, Ethereum, USDT',
    enabled: true,
  },
];

type CheckoutStep = 'shipping' | 'payment' | 'instructions';

export default function CheckoutModal({
  productId,
  productName,
  price,
  onClose,
  onSuccess,
}: CheckoutModalProps) {
  const { items: cartItems } = useCart();
  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [paymentInstructions, setPaymentInstructions] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  const handleShippingSubmit = (data: ShippingInfo) => {
    setShippingInfo(data);
    setStep('payment');
  };

  const handlePayment = async (methodId: string) => {
    if (!shippingInfo) {
      alert('Please complete shipping information first');
      return;
    }

    setLoading(true);
    setSelectedMethod(methodId);

    try {
      // Call your payment API endpoint with shipping info
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId,
          productName,
          price,
          paymentMethod: methodId,
          shippingInfo,
          cartItems: productId === 'cart' ? cartItems : null,
        }),
      });

      const data = await response.json();

      // Check for API errors
      if (!response.ok || data.error) {
        setPaymentInstructions(`Error: ${data.error || 'Failed to process payment. Please try again.'}`);
        setStep('instructions');
        setLoading(false);
        return;
      }

      // Handle different payment methods
      if (data.redirectUrl) {
        // Redirect to external payment gateway (PayPal, Stripe, etc.)
        window.location.href = data.redirectUrl;
      } else if (data.checkoutUrl) {
        // Redirect to checkout page
        window.location.href = data.checkoutUrl;
      } else if (data.paymentInstructions) {
        // Show payment instructions (for bank transfer, crypto, etc.)
        setPaymentInstructions(data.paymentInstructions);
        if (data.orderId) {
          setOrderId(data.orderId);
        }
        setStep('instructions');
        setLoading(false);
      } else {
        // Default: show success message
        const generatedOrderId = data.orderId || `ORDER-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        setOrderId(generatedOrderId);
        setPaymentInstructions(
          `🎉 Order placed successfully!\n\nOrder ID: ${generatedOrderId}\n\nShipping to:\n${shippingInfo.firstName} ${shippingInfo.lastName}\n${shippingInfo.address}\n${shippingInfo.city}, ${shippingInfo.state} ${shippingInfo.zipCode}\n${shippingInfo.country}\n\nOrder Total: $${price.toFixed(2)}\nPayment Method: ${methodId}\n\nYou will receive a confirmation email at ${shippingInfo.email} shortly.`
        );
        setStep('instructions');
        setLoading(false);
        // Call onSuccess callback if provided (e.g., to clear cart)
        if (onSuccess) {
          setTimeout(() => {
            onSuccess();
            onClose();
          }, 5000);
        }
      }
    } catch (error) {
      console.error('Payment error:', error);
      setPaymentInstructions('Something went wrong. Please try again.');
      setStep('instructions');
      setLoading(false);
    }
  };

  const handleCloseInstructions = () => {
    const hadOrderId = orderId !== null;
    setPaymentInstructions(null);
    setOrderId(null);
    if (hadOrderId) {
      // If order was created, close the modal
      onClose();
    } else {
      // Go back to payment step
      setStep('payment');
    }
  };

  const handleBack = () => {
    if (step === 'payment') {
      setStep('shipping');
    }
  };

  // Show payment instructions modal
  if (step === 'instructions' && paymentInstructions) {
    return (
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">
                {orderId ? 'Order Confirmation' : 'Payment Instructions'}
              </h3>
              <button
                onClick={handleCloseInstructions}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                ✕
              </button>
            </div>
            {orderId && (
              <div className="mb-4 p-3 bg-soft-blue/20 rounded-lg">
                <p className="text-sm text-gray-600">Order ID:</p>
                <p className="font-mono font-semibold text-pink-pastel">{orderId}</p>
              </div>
            )}
            <div className="mb-6">
              <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-gray-50 p-4 rounded-lg font-sans">
                {paymentInstructions}
              </pre>
            </div>
            <div className="flex gap-3">
              {!orderId && (
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paymentInstructions);
                    alert('Payment instructions copied to clipboard!');
                  }}
                  className="flex-1 bg-soft-blue text-white py-3 rounded-full font-semibold hover:bg-mint-blue transition-colors"
                >
                  Copy Instructions
                </button>
              )}
              <button
                onClick={handleCloseInstructions}
                className={`${orderId ? 'w-full' : 'flex-1'} bg-gradient-pink text-white py-3 rounded-full font-semibold hover:shadow-lg transition-shadow`}
              >
                {orderId ? 'Close' : 'Got It'}
              </button>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    );
  }

  // Main checkout modal
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-3xl z-10">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold">Checkout</h2>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className={`px-3 py-1 rounded-full ${step === 'shipping' ? 'bg-pink-pastel text-white' : 'bg-gray-200'}`}>
                  1. Shipping
                </span>
                <span>→</span>
                <span className={`px-3 py-1 rounded-full ${step === 'payment' ? 'bg-pink-pastel text-white' : 'bg-gray-200'}`}>
                  2. Payment
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Order Summary - Always visible */}
          <div className="px-6 py-4 bg-soft-pink/20 border-b border-gray-200">
            <h3 className="font-semibold mb-3">Order Summary</h3>
            {productId === 'cart' && cartItems.length > 0 ? (
              <div className="space-y-2">
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <span className="text-gray-700">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-pink-pastel/30">
                  <span className="text-gray-700 font-semibold">Total</span>
                  <span className="text-xl font-bold text-pink-pastel">
                    ${price.toFixed(2)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <span className="text-gray-600">{productName}</span>
                <span className="text-xl font-bold text-pink-pastel">
                  ${price.toFixed(2)}
                </span>
              </div>
            )}
          </div>

          {/* Content based on step */}
          <div className="p-6">
            {step === 'shipping' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h3 className="text-xl font-bold mb-4">Shipping Information</h3>
                <ShippingForm
                  onSubmit={handleShippingSubmit}
                  initialData={shippingInfo || undefined}
                />
              </motion.div>
            )}

            {step === 'payment' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Payment Method</h3>
                  <button
                    onClick={handleBack}
                    className="text-pink-pastel hover:text-pink-pastel/80 text-sm font-semibold"
                  >
                    ← Back to Shipping
                  </button>
                </div>

                {/* Shipping Info Review */}
                {shippingInfo && (
                  <div className="mb-6 p-4 bg-soft-blue/20 rounded-xl">
                    <h4 className="font-semibold mb-2 text-sm text-gray-600">Shipping To:</h4>
                    <p className="text-sm text-gray-700">
                      {shippingInfo.firstName} {shippingInfo.lastName}<br />
                      {shippingInfo.address}<br />
                      {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}<br />
                      {shippingInfo.country}
                    </p>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  {paymentMethods.map((method) => (
                    <motion.button
                      key={method.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handlePayment(method.id)}
                      disabled={!method.enabled || loading}
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        selectedMethod === method.id
                          ? 'border-pink-pastel bg-soft-pink/20'
                          : 'border-gray-200 hover:border-pink-pastel/50 hover:bg-soft-pink/10'
                      } ${!method.enabled ? 'opacity-50 cursor-not-allowed' : ''} ${
                        loading ? 'opacity-50 cursor-wait' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{method.icon}</span>
                        <div className="flex-1">
                          <div className="font-semibold text-lg">{method.name}</div>
                          <div className="text-sm text-gray-600">
                            {method.description}
                          </div>
                        </div>
                        {selectedMethod === method.id && loading && (
                          <div className="w-5 h-5 border-2 border-pink-pastel border-t-transparent rounded-full animate-spin" />
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-3xl">
            <p className="text-sm text-gray-600 text-center">
              🔒 Your payment information is secure and encrypted
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
