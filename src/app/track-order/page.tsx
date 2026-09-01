'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Package, Truck, CheckCircle2, AlertCircle, Calendar, ArrowLeft } from 'lucide-react';
import { Order } from '@/types';

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialOrderNumber = searchParams.get('orderNumber') || '';
  const initialContact = searchParams.get('contact') || '';

  const [orderNumber, setOrderNumber] = useState(initialOrderNumber);
  const [emailOrPhone, setEmailOrPhone] = useState(initialContact);
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleTrack = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!orderNumber.trim() || !emailOrPhone.trim()) {
      setErrorMessage('Please enter both Order ID and Email/Mobile number.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/orders/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber, emailOrPhone }),
      });

      const data = await res.json();
      if (data.success && data.order) {
        setOrder(data.order);
      } else {
        setErrorMessage(data.error || 'No matching botanical order found.');
        setOrder(null);
      }
    } catch {
      setErrorMessage('Tracking network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrderNumber && initialContact) {
      handleTrack();
    }
  }, [initialOrderNumber, initialContact]);

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(2.5rem, 5vw, 5rem) 0' }}>
      <div className="container-narrow">
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            Live Botanical Logistics
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem' }}>
            Track Your Sanctuary Order
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', maxWidth: '540px', margin: '0 auto' }}>
            Enter your order number and registered email or phone number to view real-time nursery conditioning and transit progress.
          </p>
        </div>

        {/* Tracking Search Card */}
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)',
            padding: '2rem',
            boxShadow: 'var(--shadow-card)',
            marginBottom: '2.5rem',
          }}
        >
          <form onSubmit={handleTrack} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem', alignItems: 'flex-end' }}>
            <div>
              <label className="form-label">Order Number *</label>
              <input
                type="text"
                required
                placeholder="e.g. GN-2026-8492"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Email or Phone Number *</label>
              <input
                type="text"
                required
                placeholder="Email or Mobile"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                className="form-input"
              />
            </div>

            <button type="submit" disabled={isLoading} className="btn btn-primary btn-full" style={{ height: '48px', gap: '6px' }}>
              {isLoading ? 'Locating...' : 'Track Order'}
            </button>
          </form>

          {errorMessage && (
            <div style={{ marginTop: '1.25rem', padding: '0.85rem', backgroundColor: '#FDF2F2', border: '1px solid #F8B4B4', borderRadius: 'var(--radius-sm)', color: '#9B1C1C', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={16} />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Order Tracking Result View */}
        {order && (
          <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: '2rem', boxShadow: 'var(--shadow-card)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.25rem', borderBottom: '1px solid var(--color-border-light)', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: 600 }}>Tracking Order</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                  {order.orderNumber}
                </h3>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', backgroundColor: 'var(--color-primary-subtle)', color: 'var(--color-primary)' }}>
                  Status: {order.orderStatus}
                </span>
              </div>
            </div>

            {/* Visual Timeline */}
            <div style={{ padding: '1rem 0 2rem 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-primary-dark)', marginBottom: '10px' }}>
                <span>1. Order Confirmed</span>
                <span>2. Botanical Nurturing</span>
                <span>3. Shock-Proof Crating</span>
                <span>4. Delivered to Doorstep</span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: order.orderStatus === 'DELIVERED' ? '100%' : order.orderStatus === 'SHIPPED' ? '75%' : order.orderStatus === 'PROCESSING' ? '50%' : '25%',
                    backgroundColor: 'var(--color-primary)',
                    transition: 'width 0.5s ease',
                  }}
                />
              </div>
            </div>

            {/* Ordered Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {order.items.map((item) => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {item.image && (
                      <div style={{ position: 'relative', width: '48px', height: '54px', borderRadius: 'var(--radius-xs)', overflow: 'hidden', backgroundColor: 'var(--color-surface-soft)' }}>
                        <Image src={item.image} alt={item.name} fill sizes="48px" style={{ objectFit: 'cover' }} />
                      </div>
                    )}
                    <div>
                      <strong style={{ color: 'var(--color-primary-dark)', display: 'block' }}>{item.name}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Quantity: {item.quantity}</span>
                    </div>
                  </div>
                  <span style={{ fontWeight: 600, color: 'var(--color-primary-dark)' }}>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                Destination: <strong>{order.shippingCity}, {order.shippingState}</strong>
              </div>
              <Link href={`/order-confirmation/${order.id}`} className="btn btn-secondary btn-sm">
                View Full Receipt
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div style={{ textAlign: 'center', padding: '4rem 0' }}>Loading tracking portal...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
