'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HelpCircle, ChevronDown, Sparkles, Stethoscope, MessageCircle } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    category: 'Plant Care & Vitality',
    question: 'How do you ensure plants survive and thrive during transit?',
    answer: 'Every botanical specimen undergoes a 48-hour conditioning and hydration cycle prior to packaging. We secure root balls in breathable organic coir netting and crate plants in custom ventilated, shock-absorbing wooden containers with moisture-lock gel to ensure zero stress or soil displacement.',
  },
  {
    category: 'Plant Care & Vitality',
    question: 'What is the 14-Day Plant Health Guarantee?',
    answer: 'If your plant shows any signs of distress or leaf loss within 14 days of delivery, simply submit a photo through our AI Plant Doctor or contact our concierge via WhatsApp. We will diagnose the issue and provide a complimentary replacement specimen if transit shock is observed.',
  },
  {
    category: 'Pots & Materials',
    question: 'Why does Grow Naturals prioritize terracotta and fiberstone over plastic pots?',
    answer: 'Porous clay terracotta allows plant roots to breathe and prevents root-zone moisture stagnation. Our architectural fiberstone pots offer the structural grandeur of stone and concrete while remaining lightweight, UV-stabilized, and impervious to weather.',
  },
  {
    category: 'Ordering & Shipping',
    question: 'What are the delivery timelines and thresholds?',
    answer: 'We provide Complimentary White-Glove Nursery Delivery on all orders above ₹999 across India. Standard orders are delivered in 2-4 business days with live tracking updates sent directly to your phone and email.',
  },
  {
    category: 'Landscaping & Projects',
    question: 'How does the Landscaping Consultation process work?',
    answer: 'Our senior landscape architects schedule an on-site or virtual space study to review sunlight orientation, floor weight limits, and botanical vision. We then present photo-realistic 3D CAD architectural walkthroughs before procurement and installation.',
  },
  {
    category: 'Signature Features',
    question: 'How accurate is the AI Plant Doctor diagnosis?',
    answer: 'Our Plant Doctor utilizes high-resolution computer vision models trained specifically on botanical chlorosis, leaf stippling, and pest signatures. It delivers probability-framed diagnoses paired with organic treatment regimens and direct access to human horticulturists.',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Plant Care & Vitality', 'Pots & Materials', 'Ordering & Shipping', 'Landscaping & Projects', 'Signature Features'];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCat = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div style={{ backgroundColor: 'var(--color-background)', minHeight: '90vh', padding: 'clamp(2.5rem, 5vw, 5rem) 0' }}>
      <div className="container-narrow">
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 600 }}>
            Sanctuary Knowledge
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginTop: '0.25rem', marginBottom: '0.75rem' }}>
            Frequently Asked Questions
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', maxWidth: '580px', margin: '0 auto' }}>
            Everything you need to know about our nursery-acclimatized plants, white-glove transit crating, and architectural landscaping masteries.
          </p>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '2.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.8125rem',
                fontWeight: selectedCategory === cat ? 600 : 400,
                backgroundColor: selectedCategory === cat ? 'var(--color-primary)' : 'var(--color-surface)',
                color: selectedCategory === cat ? '#FFFFFF' : 'var(--color-text-primary)',
                border: `1px solid ${selectedCategory === cat ? 'var(--color-primary)' : 'var(--color-border)'}`,
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion FAQ List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3.5rem' }}>
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${isOpen ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  overflow: 'hidden',
                  transition: 'border-color var(--transition-fast)',
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--color-primary-dark)', fontWeight: 600 }}>
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    color="var(--color-primary)"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform 0.25s ease',
                      flexShrink: 0,
                    }}
                  />
                </button>

                {isOpen && (
                  <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', borderTop: '1px solid var(--color-border-light)', paddingTop: '1rem' }}>
                    <p style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.65, margin: 0 }}>
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Concierge Teaser */}
        <div style={{ padding: '2rem', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
            Have a question not addressed here?
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
            Our nursery horticulturists and concierge team are available 7 days a week.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-primary btn-sm">
              Contact Concierge
            </Link>
            <Link
              href="https://wa.me/919876543210"
              target="_blank"
              className="btn btn-secondary btn-sm"
              style={{ gap: '6px' }}
            >
              <MessageCircle size={15} />
              <span>WhatsApp Us</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
