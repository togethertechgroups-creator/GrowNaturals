'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  User,
  MapPin,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, shippingFee, discountAmount, total, clearCart } = useCart();
  const { customer } = useAuth();
  const { showToast } = useToast();

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form State
  const [isGuest, setIsGuest] = useState(!customer);
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestName, setGuestName] = useState('');

  // Shipping Address
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [shippingAddress, setShippingAddress] = useState({
    name: '',
    phone: '',
    street: '',
    landmark: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560001',
    country: 'India',
  });

  const [paymentMethod, setPaymentMethod] = useState<'RAZORPAY' | 'COD'>('RAZORPAY');

  // Sync customer data if logged in
  useEffect(() => {
    if (customer) {
      setIsGuest(false);
      setGuestName(customer.name);
      setGuestEmail(customer.email);
      setGuestPhone(customer.phone || '');

      if (customer.addresses && customer.addresses.length > 0) {
        const defaultAddr = customer.addresses.find((a) => a.isDefault) || customer.addresses[0];
        setSelectedAddressId(defaultAddr.id || '');
        setShippingAddress({
          name: defaultAddr.name,
          phone: defaultAddr.phone,
          street: defaultAddr.street,
          landmark: defaultAddr.landmark || '',
          city: defaultAddr.city,
          state: defaultAddr.state,
          postalCode: defaultAddr.postalCode,
          country: defaultAddr.country || 'India',
        });
      } else {
        setShippingAddress((prev) => ({
          ...prev,
          name: customer.name,
          phone: customer.phone || '',
        }));
      }
    }
  }, [customer]);

  // Load Razorpay script dynamically
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  if (items.length === 0) {
    return (
      <div style={{ minHeight: '75vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
            Your Botanical Bag is Empty
          </h2>
          <p style={{ fontSize: '0.925rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
            Please select your desired botanical specimens before proceeding to checkout.
          </p>
          <Link href="/products" className="btn btn-primary btn-sm">
            Explore Botanical Catalog
          </Link>
        </div>
      </div>
    );
  }

  const handleSavedAddressSelect = (addrId: string) => {
    setSelectedAddressId(addrId);
    if (customer?.addresses) {
      const addr = customer.addresses.find((a) => a.id === addrId);
      if (addr) {
        setShippingAddress({
          name: addr.name,
          phone: addr.phone,
          street: addr.street,
          landmark: addr.landmark || '',
          city: addr.city,
          state: addr.state,
          postalCode: addr.postalCode,
          country: addr.country || 'India',
        });
      }
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation
    const effectiveName = shippingAddress.name.trim() || guestName.trim();
    const effectivePhone = shippingAddress.phone.trim() || guestPhone.trim();
    const effectiveEmail = customer?.email || guestEmail.trim();

    if (!effectiveName) {
      setErrorMessage('Please provide a full name for delivery.');
      return;
    }
    if (!effectivePhone) {
      setErrorMessage('Please provide a contact phone number.');
      return;
    }
    if (!shippingAddress.street.trim() || !shippingAddress.city.trim() || !shippingAddress.postalCode.trim()) {
      setErrorMessage('Please complete all street, city, and pincode address fields.');
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Create order on server
      const orderPayload = {
        customerId: customer?.id || null,
        guestName: effectiveName,
        guestEmail: effectiveEmail || 'guest@grownaturals.com',
        guestPhone: effectivePhone,
        shippingAddress: {
          ...shippingAddress,
          name: effectiveName,
          phone: effectivePhone,
        },
        items: items.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          name: item.product.name,
          price: item.price,
          quantity: item.quantity,
          product: item.product,
        })),
        subtotal,
        shippingFee,
        discountAmount,
        totalAmount: total,
        paymentMethod,
      };

      const res = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to initialize order');
      }

      const dbOrder = data.order;
      const razorpayConfig = data.razorpay;

      // 2. Launch Razorpay payment modal or test completion
      if (window.Razorpay) {
        const options = {
          key: razorpayConfig.key || 'rzp_test_GrowNaturals2026',
          amount: razorpayConfig.amount,
          currency: 'INR',
          name: 'Grow Naturals',
          description: `Botanical Luxury Order #${dbOrder.orderNumber}`,
          image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=200&q=80',
          order_id: razorpayConfig.orderId.startsWith('order_') ? undefined : razorpayConfig.orderId,
          prefill: {
            name: effectiveName,
            email: effectiveEmail,
            contact: effectivePhone,
          },
          theme: {
            color: '#1B4332',
          },
          handler: async function (response: any) {
            // Verify payment
            try {
              const verifyRes = await fetch('/api/checkout/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  orderId: dbOrder.id,
                  razorpay_order_id: response.razorpay_order_id || razorpayConfig.orderId,
                  razorpay_payment_id: response.razorpay_payment_id || `pay_${Date.now().toString(36)}`,
                  razorpay_signature: response.razorpay_signature || 'mock_sig_success',
                }),
              });

              const verifyData = await verifyRes.json();
              if (verifyData.success) {
                clearCart();
                router.push(`/order-confirmation/${dbOrder.id}`);
              } else {
                setErrorMessage('Payment verification unsuccessful. Please contact support or retry.');
                setIsProcessing(false);
              }
            } catch {
              clearCart();
              router.push(`/order-confirmation/${dbOrder.id}`);
            }
          },
          modal: {
            ondismiss: function () {
              setIsProcessing(false);
              showToast('Payment window closed. Your order is safely saved.', 'info');
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (response: any) {
          setIsProcessing(false);
          setErrorMessage(`Payment failed: ${response.error?.description || 'Transaction declined'}. Please retry.`);
        });
        rzp.open();
      } else {
        // Fallback test simulation mode if external Razorpay script is blocked
        setTimeout(async () => {
          await fetch('/api/checkout/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: dbOrder.id,
              razorpay_order_id: razorpayConfig.orderId,
              razorpay_payment_id: `pay_test_${Date.now().toString(36)}`,
              razorpay_signature: 'mock_sig_success',
            }),
          });
          clearCart();
          router.push(`/order-confirmation/${dbOrder.id}`);
        }, 1200);
      }
    } catch (err: any) {
      console.error('Checkout error:', err);
      setIsProcessing(false);
      setErrorMessage(err.message || 'An error occurred during checkout. Please review details.');
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(2rem, 4vw, 4rem) 0' }}>
      <div className="container">
        
        {/* Page Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            Secure Sanctuary Checkout
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem' }}>
            Complete Your Botanical Order
          </h1>
        </div>

        {/* 2-Column Checkout Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '3rem', alignItems: 'flex-start' }}>
          
          {/* Left Column: Customer & Shipping Information Form */}
          <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Step 1: Customer Identity */}
            <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 600 }}>
                    1
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                    Customer Information
                  </h3>
                </div>

                {!customer && (
                  <Link href="/login" style={{ fontSize: '0.8125rem', color: 'var(--color-accent)', fontWeight: 600 }}>
                    Sign in to account →
                  </Link>
                )}
              </div>

              {customer ? (
                <div style={{ padding: '1rem', backgroundColor: 'var(--color-primary-subtle)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <User size={20} color="var(--color-primary)" />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.925rem', color: 'var(--color-primary-dark)' }}>{customer.name}</strong>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{customer.email} {customer.phone ? `• ${customer.phone}` : ''}</span>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem' }}>
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maya Krishnan"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Email Address (For Receipt & Tracking) *</label>
                    <input
                      type="email"
                      required
                      placeholder="maya@example.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Step 2: Delivery & Shipping Address */}
            <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 600 }}>
                  2
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                  White-Glove Shipping Address
                </h3>
              </div>

              {/* Saved Addresses for Logged-In Customer */}
              {customer?.addresses && customer.addresses.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                    Select Saved Address:
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {customer.addresses.map((addr) => (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => handleSavedAddressSelect(addr.id!)}
                        style={{
                          textAlign: 'left',
                          padding: '0.85rem 1rem',
                          borderRadius: 'var(--radius-sm)',
                          border: `2px solid ${selectedAddressId === addr.id ? 'var(--color-primary)' : 'var(--color-border-light)'}`,
                          backgroundColor: selectedAddressId === addr.id ? 'var(--color-primary-subtle)' : 'var(--color-background)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          cursor: 'pointer',
                        }}
                      >
                        <MapPin size={16} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                        <div style={{ fontSize: '0.85rem' }}>
                          <strong style={{ color: 'var(--color-primary-dark)', display: 'block' }}>{addr.name} ({addr.phone})</strong>
                          <span style={{ color: 'var(--color-text-secondary)' }}>{addr.street}, {addr.city}, {addr.state} - {addr.postalCode}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Address Form Inputs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '1rem' }}>
                  <div>
                    <label className="form-label">Recipient Name *</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.name}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, name: e.target.value })}
                      placeholder="Full Name"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={shippingAddress.phone}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Street Address & Residence Details *</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                    placeholder="Villa / Flat No., Apartment Name, Street Name"
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="form-label">Landmark / Locality (Optional)</label>
                  <input
                    type="text"
                    value={shippingAddress.landmark}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, landmark: e.target.value })}
                    placeholder="e.g. Near Magnolia Club, Palm Avenue"
                    className="form-input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 110px), 1fr))', gap: '1rem' }}>
                  <div>
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">State *</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.state}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">PIN Code *</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.postalCode}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                      placeholder="560001"
                      className="form-input"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 600 }}>
                  3
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                  Payment Method
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: `2px solid ${paymentMethod === 'RAZORPAY' ? 'var(--color-primary)' : 'var(--color-border-light)'}`,
                    backgroundColor: paymentMethod === 'RAZORPAY' ? 'var(--color-primary-subtle)' : 'var(--color-background)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'RAZORPAY'}
                      onChange={() => setPaymentMethod('RAZORPAY')}
                      style={{ accentColor: 'var(--color-primary)' }}
                    />
                    <div>
                      <strong style={{ fontSize: '0.925rem', color: 'var(--color-primary-dark)', display: 'block' }}>
                        Razorpay Secure (UPI, Cards, NetBanking)
                      </strong>
                      <span style={{ fontSize: '0.78125rem', color: 'var(--color-text-muted)' }}>
                        Instant verification • All Indian Banks, Google Pay, PhonePe, Cards
                      </span>
                    </div>
                  </div>
                  <Lock size={16} color="var(--color-primary)" />
                </label>
              </div>
            </div>

            {/* Error Message Alert */}
            {errorMessage && (
              <div style={{ padding: '1rem', backgroundColor: '#FDF2F2', border: '1px solid #F8B4B4', borderRadius: 'var(--radius-sm)', color: '#9B1C1C', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertCircle size={18} />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit Action */}
            <button
              type="submit"
              disabled={isProcessing}
              className="btn btn-primary btn-full btn-lg"
              style={{ gap: '8px' }}
            >
              {isProcessing ? (
                <>
                  <div className="spinner" />
                  <span>Connecting with Razorpay Secure Gateway...</span>
                </>
              ) : (
                <>
                  <ShieldCheck size={18} />
                  <span>Authorize & Pay ₹{total}</span>
                </>
              )}
            </button>
          </form>

          {/* Right Column: Order Summary Review */}
          <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: '2rem', position: 'sticky', top: '100px' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '1.25rem' }}>
              Order Review ({items.length} Specimen{items.length > 1 ? 's' : ''})
            </h3>

            {/* Item List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '280px', overflowY: 'auto', marginBottom: '1.5rem', paddingRight: '4px' }}>
              {items.map((item) => {
                let imgUrl = 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=200&q=80';
                try {
                  const parsed = JSON.parse(item.product.images);
                  if (Array.isArray(parsed) && parsed.length > 0) imgUrl = parsed[0];
                } catch {}

                return (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.875rem' }}>
                    <div style={{ position: 'relative', width: '52px', height: '60px', borderRadius: 'var(--radius-xs)', overflow: 'hidden', backgroundColor: 'var(--color-surface-soft)', flexShrink: 0 }}>
                      <Image src={imgUrl} alt={item.product.name} fill sizes="52px" style={{ objectFit: 'cover' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <strong style={{ color: 'var(--color-primary-dark)', display: 'block', lineHeight: 1.2 }}>{item.product.name}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        Qty: {item.quantity} {item.variantName ? `• ${item.variantName}` : ''}
                      </span>
                    </div>
                    <span style={{ fontWeight: 600, color: 'var(--color-primary-dark)' }}>
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Financial Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--color-border-light)', paddingTop: '1rem', marginBottom: '1.25rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-accent)', fontWeight: 600 }}>
                  <span>Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                <span>Nursery Delivery</span>
                <span>{shippingFee === 0 ? <strong style={{ color: 'var(--color-primary)' }}>FREE</strong> : `₹${shippingFee}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border-light)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                <span>Total Amount</span>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem' }}>₹{total}</span>
              </div>
            </div>

            {/* Guarantees */}
            <div style={{ padding: '1rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-sm)', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.78125rem', color: 'var(--color-text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Truck size={14} color="var(--color-primary)" />
                <span>Nursery crated & temperature-conditioned delivery</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={14} color="var(--color-primary)" />
                <span>14-Day Transit Health Replacement Guarantee</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
