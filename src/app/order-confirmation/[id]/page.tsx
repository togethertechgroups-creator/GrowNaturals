'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import {
  CheckCircle2,
  Package,
  Truck,
  Calendar,
  MapPin,
  ArrowRight,
  Printer,
  Sparkles,
  Phone,
} from 'lucide-react';
import { Order } from '@/types';

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params?.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${orderId}`);
        const data = await res.json();
        if (data.success && data.order) {
          setOrder(data.order);
        }
      } catch (e) {
        console.error('Error fetching order confirmation:', e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (isLoading) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }} />
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)' }}>
            Confirming your botanical sanctuary order...
          </p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div style={{ padding: '6rem 1rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-primary-dark)' }}>
          Order Receipt Not Found
        </h2>
        <Link href="/" className="btn btn-primary btn-sm" style={{ marginTop: '1.5rem' }}>
          Return to Sanctuary Home
        </Link>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(2.5rem, 5vw, 5rem) 0' }}>
      <div className="container-narrow">
        
        {/* Top Success Banner */}
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-card)',
            padding: 'clamp(2rem, 4vw, 3rem)',
            textAlign: 'center',
            marginBottom: '2.5rem',
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-primary-subtle)',
              color: 'var(--color-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.25rem',
            }}
          >
            <CheckCircle2 size={36} />
          </div>

          <span style={{ fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
            Payment Confirmed • White-Glove Nursery Preparation
          </span>

          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
            Thank You for Your Botanical Order!
          </h1>

          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', maxWidth: '560px', margin: '0 auto 1.5rem auto', lineHeight: 1.6 }}>
            Order <strong>#{order.orderNumber}</strong> has been secured. Our horticulturists are currently conditioning your specimens for safe, temperature-controlled transit.
          </p>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', color: 'var(--color-primary-dark)', fontWeight: 500 }}>
            <Calendar size={15} color="var(--color-primary)" />
            <span>Estimated White-Glove Delivery: <strong>2-4 Business Days</strong></span>
          </div>
        </div>

        {/* Order Details & Summary Card */}
        <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: '2rem', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.25rem', borderBottom: '1px solid var(--color-border-light)', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>Order ID</span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                {order.orderNumber}
              </h3>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>Payment Status</span>
              <span style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: order.paymentStatus === 'PAID' ? 'var(--color-primary)' : 'var(--color-accent)' }}>
                ● {order.paymentStatus} ({order.paymentMethod})
              </span>
            </div>
          </div>

          {/* Itemized list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
            {order.items.map((item) => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--color-border-light)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {item.image && (
                    <div style={{ position: 'relative', width: '56px', height: '64px', borderRadius: 'var(--radius-xs)', overflow: 'hidden', backgroundColor: 'var(--color-surface-soft)', flexShrink: 0 }}>
                      <Image src={item.image} alt={item.name} fill sizes="56px" style={{ objectFit: 'cover' }} />
                    </div>
                  )}
                  <div>
                    <strong style={{ fontSize: '0.95rem', color: 'var(--color-primary-dark)', display: 'block' }}>{item.name}</strong>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>Quantity: {item.quantity}</span>
                  </div>
                </div>

                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--color-primary-dark)' }}>
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          {/* Delivery Snapshot & Totals Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '2rem', paddingTop: '1rem' }}>
            <div>
              <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                Delivery Destination
              </h4>
              <p style={{ fontSize: '0.925rem', color: 'var(--color-text-primary)', lineHeight: 1.5, margin: 0 }}>
                <strong>{order.shippingName}</strong><br />
                {order.shippingStreet}<br />
                {order.shippingCity}, {order.shippingState} - {order.shippingPostalCode}<br />
                Phone: {order.shippingPhone}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                <span>Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>
              {order.discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-accent)', fontWeight: 600 }}>
                  <span>Privilege Discount</span>
                  <span>-₹{order.discountAmount}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                <span>Nursery Delivery</span>
                <span>{order.shippingFee === 0 ? <strong style={{ color: 'var(--color-primary)' }}>FREE</strong> : `₹${order.shippingFee}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: '0.5rem', borderTop: '1px solid var(--color-border-light)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                <span>Total Paid</span>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>₹{order.totalAmount}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          <Link href="/products" className="btn btn-primary btn-sm">
            <span>Continue Botanical Exploration</span>
            <ArrowRight size={14} />
          </Link>
          <Link href={`/track-order?orderNumber=${order.orderNumber}&contact=${encodeURIComponent(order.guestEmail || order.shippingPhone)}`} className="btn btn-secondary btn-sm">
            <span>Track Order Timeline</span>
          </Link>
          <button onClick={() => window.print()} className="btn btn-ghost btn-sm" style={{ gap: '6px' }}>
            <Printer size={15} />
            <span>Print Receipt</span>
          </button>
        </div>

      </div>
    </div>
  );
}
