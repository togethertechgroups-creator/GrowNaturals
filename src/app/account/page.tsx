'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  User,
  Package,
  MapPin,
  Heart,
  LogOut,
  Plus,
  Truck,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { Order, Address } from '@/types';

export default function AccountPage() {
  const router = useRouter();
  const { customer, isLoading, logout, refreshCustomer } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'profile'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Address form
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: '',
    phone: '',
    street: '',
    landmark: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560001',
    country: 'India',
    isDefault: false,
  });
  const [savingAddress, setSavingAddress] = useState(false);

  useEffect(() => {
    if (!isLoading && !customer) {
      router.push('/login');
    }
  }, [isLoading, customer, router]);

  useEffect(() => {
    if (customer) {
      fetchOrders();
    }
  }, [customer]);

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch('/api/customer/orders');
      const data = await res.json();
      if (data.success) {
        setOrders(data.orders || []);
      }
    } catch (e) {
      console.error('Error loading customer orders:', e);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAddress(true);
    try {
      const res = await fetch('/api/customer/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAddress),
      });
      const data = await res.json();
      if (data.success) {
        showToast('New shipping address saved!', 'success');
        setShowAddressModal(false);
        await refreshCustomer();
      } else {
        showToast(data.error || 'Failed to save address', 'error');
      }
    } catch {
      showToast('Error saving address', 'error');
    } finally {
      setSavingAddress(false);
    }
  };

  if (isLoading || !customer) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(2rem, 4vw, 4rem) 0' }}>
      <div className="container">
        
        {/* Page Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
              Botanical Society Member
            </span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem' }}>
              Welcome, {customer.name}
            </h1>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', margin: 0 }}>
              {customer.email} {customer.phone ? `• ${customer.phone}` : ''}
            </p>
          </div>

          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="btn btn-ghost btn-sm"
            style={{ color: 'var(--color-error)', gap: '6px' }}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* 2-Column Account Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2.5rem' }} className="account-grid-layout">
          
          {/* Navigation Sidebar */}
          <aside style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: '1.25rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <button
                onClick={() => setActiveTab('orders')}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.9rem',
                  fontWeight: activeTab === 'orders' ? 600 : 400,
                  backgroundColor: activeTab === 'orders' ? 'var(--color-primary-subtle)' : 'transparent',
                  color: activeTab === 'orders' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                }}
              >
                <Package size={18} />
                <span>Order History ({orders.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('addresses')}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.9rem',
                  fontWeight: activeTab === 'addresses' ? 600 : 400,
                  backgroundColor: activeTab === 'addresses' ? 'var(--color-primary-subtle)' : 'transparent',
                  color: activeTab === 'addresses' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                }}
              >
                <MapPin size={18} />
                <span>Address Book ({customer.addresses?.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('profile')}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.9rem',
                  fontWeight: activeTab === 'profile' ? 600 : 400,
                  backgroundColor: activeTab === 'profile' ? 'var(--color-primary-subtle)' : 'transparent',
                  color: activeTab === 'profile' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                }}
              >
                <User size={18} />
                <span>Profile & Preferences</span>
              </button>

              <Link
                href="/wishlist"
                style={{
                  padding: '0.75rem 1rem',
                  fontSize: '0.9rem',
                  color: 'var(--color-text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <Heart size={18} />
                <span>My Wishlist</span>
              </Link>
            </div>
          </aside>

          {/* Main Account Tab Content */}
          <main>
            
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                    Your Botanical Orders
                  </h3>
                </div>

                {loadingOrders ? (
                  <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                    <div className="spinner" style={{ margin: '0 auto' }} />
                  </div>
                ) : orders.length === 0 ? (
                  <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: '3rem', textAlign: 'center' }}>
                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
                      You have not placed any botanical orders yet.
                    </p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                      Discover our hand-nurtured orchids, specimen foliage, and terracotta planters.
                    </p>
                    <Link href="/products" className="btn btn-primary btn-sm">
                      Explore Catalog
                    </Link>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        style={{
                          backgroundColor: 'var(--color-surface)',
                          borderRadius: 'var(--radius-lg)',
                          border: '1px solid var(--color-border)',
                          padding: '1.75rem',
                          boxShadow: 'var(--shadow-subtle)',
                        }}
                      >
                        {/* Order Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border-light)', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                          <div>
                            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: 600 }}>Order ID</span>
                            <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                              {ord.orderNumber}
                            </h4>
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                              Placed on {new Date(ord.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                          </div>

                          <div style={{ textAlign: 'right' }}>
                            <span style={{ display: 'inline-block', padding: '4px 10px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', backgroundColor: ord.paymentStatus === 'PAID' ? 'var(--color-primary-subtle)' : 'var(--color-accent-light)', color: ord.paymentStatus === 'PAID' ? 'var(--color-primary)' : 'var(--color-accent)' }}>
                              ● {ord.orderStatus} • {ord.paymentStatus}
                            </span>
                            <span style={{ display: 'block', fontFamily: 'var(--font-serif)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary-dark)', marginTop: '4px' }}>
                              ₹{ord.totalAmount}
                            </span>
                          </div>
                        </div>

                        {/* Visual Status Tracker Bar */}
                        <div style={{ padding: '1rem 0 1.5rem 0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-primary-dark)', marginBottom: '8px' }}>
                            <span>1. Order Placed</span>
                            <span>2. Nursery Conditioning</span>
                            <span>3. White-Glove Transit</span>
                            <span>4. Sanctuary Arrival</span>
                          </div>
                          <div style={{ height: '6px', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                            <div
                              style={{
                                height: '100%',
                                width: ord.orderStatus === 'DELIVERED' ? '100%' : ord.orderStatus === 'SHIPPED' ? '75%' : ord.orderStatus === 'PROCESSING' ? '50%' : '25%',
                                backgroundColor: 'var(--color-primary)',
                              }}
                            />
                          </div>
                        </div>

                        {/* Items in order */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
                          {ord.items.map((item) => (
                            <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                {item.image && (
                                  <div style={{ position: 'relative', width: '44px', height: '48px', borderRadius: 'var(--radius-xs)', overflow: 'hidden', backgroundColor: 'var(--color-surface-soft)' }}>
                                    <Image src={item.image} alt={item.name} fill sizes="44px" style={{ objectFit: 'cover' }} />
                                  </div>
                                )}
                                <div>
                                  <strong style={{ color: 'var(--color-primary-dark)', display: 'block' }}>{item.name}</strong>
                                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Qty: {item.quantity}</span>
                                </div>
                              </div>
                              <span style={{ fontWeight: 600, color: 'var(--color-primary-dark)' }}>₹{item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', borderTop: '1px solid var(--color-border-light)', paddingTop: '1rem' }}>
                          <Link href={`/order-confirmation/${ord.id}`} className="btn btn-secondary btn-sm">
                            View Receipt Preview
                          </Link>
                          <Link href={`/track-order?orderNumber=${ord.orderNumber}&contact=${encodeURIComponent(customer.email)}`} className="btn btn-primary btn-sm">
                            Live Tracking
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                    Saved Shipping Addresses
                  </h3>
                  <button onClick={() => setShowAddressModal(true)} className="btn btn-primary btn-sm" style={{ gap: '6px' }}>
                    <Plus size={14} />
                    <span>Add New Address</span>
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.5rem' }}>
                  {customer.addresses?.map((addr) => (
                    <div
                      key={addr.id}
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)',
                        padding: '1.5rem',
                        position: 'relative',
                      }}
                    >
                      {addr.isDefault && (
                        <span className="badge badge-primary" style={{ position: 'absolute', top: '12px', right: '12px' }}>
                          Default Address
                        </span>
                      )}
                      <strong style={{ fontSize: '1rem', color: 'var(--color-primary-dark)', display: 'block', marginBottom: '0.25rem' }}>
                        {addr.name}
                      </strong>
                      <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: '0.5rem' }}>
                        {addr.street}<br />
                        {addr.landmark ? `${addr.landmark}, ` : ''}{addr.city}, {addr.state} - {addr.postalCode}<br />
                        Phone: {addr.phone}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-primary-dark)', marginBottom: '1.5rem' }}>
                  Customer Profile & Privileges
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                  <div>
                    <label className="form-label">Full Name</label>
                    <input type="text" disabled value={customer.name} className="form-input" style={{ backgroundColor: 'var(--color-surface-soft)' }} />
                  </div>
                  <div>
                    <label className="form-label">Email Address</label>
                    <input type="email" disabled value={customer.email} className="form-input" style={{ backgroundColor: 'var(--color-surface-soft)' }} />
                  </div>
                  <div>
                    <label className="form-label">Mobile Number</label>
                    <input type="tel" disabled value={customer.phone || 'Not provided'} className="form-input" style={{ backgroundColor: 'var(--color-surface-soft)' }} />
                  </div>
                </div>

                <div style={{ padding: '1.25rem', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
                    <ShieldCheck size={18} color="var(--color-primary)" />
                    <strong style={{ fontSize: '0.925rem', color: 'var(--color-primary-dark)' }}>Botanical Sanctuary Membership</strong>
                  </div>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                    As an active Grow Naturals customer, your collection receives lifetime free Plant Doctor AI diagnosis access and complimentary seasonal orchid care advisory.
                  </p>
                </div>
              </div>
            )}

          </main>

        </div>

      </div>

      {/* Add Address Modal */}
      {showAddressModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'var(--color-overlay)',
            zIndex: 'var(--z-modal, 300)' as unknown as number,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
          onClick={() => setShowAddressModal(false)}
        >
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              width: '100%',
              maxWidth: '520px',
              borderRadius: 'var(--radius-md)',
              padding: '2rem',
              boxShadow: 'var(--shadow-elevated)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '1.25rem' }}>
              Add Delivery Address
            </h3>

            <form onSubmit={handleAddAddress} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '1rem' }}>
                <div>
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newAddress.name}
                    onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={newAddress.phone}
                    onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Street Address *</label>
                <input
                  type="text"
                  required
                  value={newAddress.street}
                  onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 110px), 1fr))', gap: '0.75rem' }}>
                <div>
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    required
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">State *</label>
                  <input
                    type="text"
                    required
                    value={newAddress.state}
                    onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">PIN Code *</label>
                  <input
                    type="text"
                    required
                    value={newAddress.postalCode}
                    onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setShowAddressModal(false)} className="btn btn-ghost btn-sm">
                  Cancel
                </button>
                <button type="submit" disabled={savingAddress} className="btn btn-primary btn-sm">
                  {savingAddress ? 'Saving...' : 'Save Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
