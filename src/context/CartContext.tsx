'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ProductVariant, CartItem } from '@/types';
import { useToast } from './ToastContext';

export const OFFER_THRESHOLD = 2500;
export const OFFER_DISCOUNT = 500;

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  freeShippingThreshold: number;
  discountAmount: number;
  offerThreshold: number;
  offerDiscount: number;
  isOfferUnlocked: boolean;
  offerDiscountAmount: number;
  amountNeededForOffer: number;
  offerProgress: number;
  couponCode: string;
  appliedCoupon: string | null;
  total: number;
  hasShownOfferModal: boolean;
  markOfferModalShown: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (product: Product, quantity?: number, variant?: ProductVariant | null) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const CART_STORAGE_KEY = 'gn_cart_items_v1';
const FREE_SHIPPING_THRESHOLD = 999;
const STANDARD_SHIPPING_FEE = 150;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [hasShownOfferModal, setHasShownOfferModal] = useState(false);
  const { showToast } = useToast();

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Error loading cart from storage', e);
    }
    setIsHydrated(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isHydrated]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);
  const markOfferModalShown = () => setHasShownOfferModal(true);

  const addToCart = (product: Product, quantity = 1, variant: ProductVariant | null = null) => {
    const itemPrice = variant ? variant.price : product.price;
    const itemId = variant ? `${product.id}-${variant.id}` : product.id;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          product,
          variantId: variant ? variant.id : null,
          variantName: variant ? variant.name : null,
          quantity,
          price: itemPrice,
        },
      ];
    });

    showToast(`Added ${product.name} to cart`, 'success');
  };

  const removeFromCart = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
    showToast('Item removed from cart', 'info');
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
    setCouponCode('');
    setHasShownOfferModal(false);
  };

  const applyCoupon = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    if (clean === 'BOTANICAL10' || clean === 'WELCOME10') {
      setAppliedCoupon(clean);
      showToast(`Coupon ${clean} applied! 10% discount added.`, 'success');
      return true;
    } else if (clean === 'GROW20') {
      setAppliedCoupon(clean);
      showToast(`Coupon ${clean} applied! 20% discount added.`, 'success');
      return true;
    } else {
      showToast('Invalid coupon code.', 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    showToast('Coupon removed.', 'info');
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  // ₹500 OFF Offer Calculations
  const isOfferUnlocked = subtotal >= OFFER_THRESHOLD;
  const offerDiscountAmount = isOfferUnlocked ? OFFER_DISCOUNT : 0;
  const amountNeededForOffer = Math.max(0, OFFER_THRESHOLD - subtotal);
  const offerProgress = Math.min(100, Math.round((subtotal / OFFER_THRESHOLD) * 100));

  const couponDiscountRate = appliedCoupon === 'GROW20' ? 0.20 : appliedCoupon ? 0.10 : 0;
  const couponDiscountAmount = Math.round(subtotal * couponDiscountRate);
  const totalDiscountAmount = couponDiscountAmount + offerDiscountAmount;

  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || items.length === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const total = Math.max(0, subtotal - totalDiscountAmount + shippingFee);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        itemCount,
        subtotal,
        shippingFee,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        discountAmount: totalDiscountAmount,
        offerThreshold: OFFER_THRESHOLD,
        offerDiscount: OFFER_DISCOUNT,
        isOfferUnlocked,
        offerDiscountAmount,
        amountNeededForOffer,
        offerProgress,
        couponCode,
        appliedCoupon,
        total,
        hasShownOfferModal,
        markOfferModalShown,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
