'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Home,
  Sun,
  Clock,
  Wallet,
  Gift,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  MessageCircle,
  CheckCircle2,
  Leaf,
  Layers,
  Building,
} from 'lucide-react';
import { ProductCard } from '@/components/ui/ProductCard';
import { PageHero } from '@/components/ui/PageHero';
import { Product } from '@/types';

interface QuizAnswers {
  location: string;
  sunlight: string;
  maintenance: string;
  budget: string;
  purpose: string;
  email?: string;
}

const questions = [
  {
    id: 'location',
    title: 'Where will your new botanical sanctuary live?',
    subtitle: 'Select the primary space to ensure optimal light, humidity, and airflow matching.',
    icon: Home,
    options: [
      { label: 'Living Room & Lounge', desc: 'Spacious ambient daylight & statement focal points', value: 'Living Room' },
      { label: 'Bedroom Sanctuary', desc: 'Tranquil air-purifying foliage with soft ambient light', value: 'Bedroom' },
      { label: 'Balcony & Patio', desc: 'Fresh open air with natural sunlight exposure', value: 'Balcony' },
      { label: 'Office & Workspace', desc: 'Resilient tabletop greens to elevate productivity', value: 'Office' },
      { label: 'Outdoor Terrace & Garden', desc: 'Sun-drenched architectural specimen plants', value: 'Outdoor garden' },
      { label: 'Full Landscaping Project', desc: 'Comprehensive residential or commercial curation', value: 'Landscaping' },
    ],
  },
  {
    id: 'sunlight',
    title: 'How much natural sunlight reaches this area?',
    subtitle: 'Light is the cornerstone of plant energy and thriving blooms.',
    icon: Sun,
    options: [
      { label: 'Low / Ambient Light', desc: 'North-facing rooms, fluorescent lighting, or away from windows', value: 'Low' },
      { label: 'Moderate Filtered Daylight', desc: 'East-facing soft morning sun or sheer-curtained spaces', value: 'Medium' },
      { label: 'Bright Indirect Light', desc: 'Sun-drenched rooms without direct scorching rays on leaves', value: 'Bright Indirect' },
      { label: 'Direct Full Sun', desc: 'South/West-facing balconies or outdoor open skies (4+ hours)', value: 'Full Sun' },
    ],
  },
  {
    id: 'maintenance',
    title: 'What is your preferred botanical care rhythm?',
    subtitle: 'We match varieties suited to your daily schedule and comfort.',
    icon: Clock,
    options: [
      { label: 'Low-Maintenance / Forgiving', desc: 'Busy lifestyle; thrives with weekly check-ins and neglect tolerance', value: 'Low' },
      { label: 'Balanced Routine', desc: 'Happy to water 2-3x per week and mist foliage occasionally', value: 'Routine' },
      { label: 'Botanical Enthusiast', desc: 'Eager for rare orchids, specimen pruning, and active nurturing', value: 'Challenge' },
    ],
  },
  {
    id: 'budget',
    title: 'What is your preferred investment range?',
    subtitle: 'From accessible tabletop companions to grand specimen trees.',
    icon: Wallet,
    options: [
      { label: 'Under ₹1,500', desc: 'Tabletop blooming plants, starter foliage, and organic care', value: 'Under ₹1500' },
      { label: '₹1,500 – ₹3,000', desc: 'Signature Phalaenopsis orchids & artisan ceramic planters', value: '₹1500 - ₹3000' },
      { label: '₹3,000+', desc: 'Architectural specimen trees, giant monsteras & fiberstone pots', value: '₹3000+' },
    ],
  },
  {
    id: 'purpose',
    title: 'What is the primary intent for this botanical addition?',
    subtitle: 'Tailoring the aesthetic, fragrance, and functional traits.',
    icon: Gift,
    options: [
      { label: 'Interior Décor & Aesthetics', desc: 'Sculptural foliage that complements luxury furniture', value: 'Décor' },
      { label: 'Natural Air Purification', desc: 'NASA-proven botanical filters to elevate indoor air purity', value: 'Air-purifying' },
      { label: 'Exotic Blooms & Fragrance', desc: 'Vibrant colors and intoxicating floral aromas', value: 'Flowering' },
      { label: 'Prestige Gifting', desc: 'Luxury potted orchid or specimen ready for celebration', value: 'Gifting' },
    ],
  },
];

export default function PlantQuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [emailInput, setEmailInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<{ products: Product[]; profileSummary: any } | null>(null);

  const handleSelectOption = (value: string) => {
    const question = questions[currentStep];
    const newAnswers = { ...answers, [question.id]: value };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      submitQuiz(newAnswers);
    }
  };

  const submitQuiz = async (finalAnswers: Partial<QuizAnswers>) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...finalAnswers, email: emailInput }),
      });
      const data = await response.json();
      if (data.success) {
        setResults({
          products: data.products,
          profileSummary: data.profileSummary,
        });
      }
    } catch (err) {
      console.error('Failed to submit quiz:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setResults(null);
  };

  const currentQ = questions[currentStep];
  const progressPercent = ((currentStep + 1) / questions.length) * 100;

  return (
    <div style={{ minHeight: '90vh', backgroundColor: 'var(--color-background)' }}>
      {/* Plant Quiz Custom Lavender Gold Finder Hero Banner */}
      <PageHero
        badge="60-SECOND PLANT FINDER QUIZ"
        badgeIcon={<Sparkles size={14} color="#C084FC" />}
        title="Find Your Perfect"
        titleHighlight="Botanical Match"
        subtitle="Answer 5 quick lifestyle questions. Our master horticulturists match air-purifying, sun-loving, or indoor flora tailored to your space."
        bgImage="https://images.unsplash.com/photo-1592417817098-8f3d6ef23a85?auto=format&fit=crop&w=1800&q=80"
        bgColor="#230F2D"
        accentColor="#C084FC"
        gradientOverlay="linear-gradient(135deg, rgba(35, 15, 45, 0.94) 0%, rgba(20, 45, 35, 0.88) 55%, rgba(10, 25, 18, 0.92) 100%)"
        stats={[
          { val: '60 Secs', label: 'Match Time' },
          { val: '100%', label: 'Custom Fit' },
          { val: 'Botanical', label: 'AI Curation' },
        ]}
      />

      <div className="container-narrow" style={{ padding: 'clamp(2rem, 4vw, 3.5rem) 0' }}>
        
        {/* Results View */}
        {results ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header Result Card */}
            <div
              style={{
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                padding: 'clamp(2rem, 4vw, 3rem)',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-card)',
                marginBottom: '3rem',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary-subtle)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-primary)',
                  marginBottom: '1rem',
                }}
              >
                <Sparkles size={28} />
              </div>

              <span style={{ display: 'block', fontSize: '0.8125rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-accent)', fontWeight: 600, marginBottom: '0.5rem' }}>
                Your Personalized Botanical Profile
              </span>

              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h2)', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>
                Sanctuary Matches for Your Space
              </h1>

              <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', maxWidth: '640px', margin: '0 auto 2rem auto', lineHeight: 1.6 }}>
                {results.profileSummary.matchedReason}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginBottom: '2rem' }}>
                <span className="badge badge-primary">📍 {answers.location}</span>
                <span className="badge badge-gold">☀️ {answers.sunlight} Light</span>
                <span className="badge badge-accent">🪴 {answers.maintenance} Routine</span>
                <span className="badge badge-dark">✨ {answers.purpose}</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                <button onClick={resetQuiz} className="btn btn-secondary btn-sm" style={{ gap: '6px' }}>
                  <RotateCcw size={14} />
                  <span>Retake Plant Quiz</span>
                </button>
                <Link
                  href="https://wa.me/919876543210?text=Hi%20Grow%20Naturals,%20I%20just%20took%20the%20Plant%20Quiz%20and%20would%20love%20to%20talk%20to%20a%20horticulturist."
                  target="_blank"
                  className="btn btn-primary btn-sm"
                  style={{ gap: '6px' }}
                >
                  <MessageCircle size={14} />
                  <span>Talk to Plant Expert (WhatsApp)</span>
                </Link>
              </div>
            </div>

            {/* Matched Product Grid */}
            <div style={{ marginBottom: '3rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                  Recommended Botanicals ({results.products.length})
                </h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '2rem' }}>
                {results.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          /* Multi-Step Quiz Question Flow */
          <div>
            {/* Header & Progress */}
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 12px',
                  backgroundColor: 'var(--color-primary-subtle)',
                  borderRadius: 'var(--radius-full)',
                  color: 'var(--color-primary)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '1rem',
                }}
              >
                <Sparkles size={14} />
                <span>60-Second Plant Finder</span>
              </div>

              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
                Discover Your Ideal Plant Match
              </h1>
              <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', margin: 0 }}>
                Question {currentStep + 1} of {questions.length}
              </p>

              {/* Animated Progress Bar */}
              <div
                style={{
                  width: '100%',
                  maxWidth: '480px',
                  height: '6px',
                  backgroundColor: 'var(--color-border)',
                  borderRadius: 'var(--radius-full)',
                  margin: '1.5rem auto 0 auto',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  style={{
                    height: '100%',
                    backgroundColor: 'var(--color-primary)',
                    borderRadius: 'var(--radius-full)',
                  }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Question Step Container */}
            <div
              style={{
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)',
                padding: 'clamp(1.5rem, 4vw, 3rem)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQ.id}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div style={{ marginBottom: '2rem' }}>
                    <h2
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.65rem',
                        color: 'var(--color-primary-dark)',
                        marginBottom: '0.5rem',
                      }}
                    >
                      {currentQ.title}
                    </h2>
                    <p style={{ fontSize: '0.925rem', color: 'var(--color-text-muted)', margin: 0 }}>
                      {currentQ.subtitle}
                    </p>
                  </div>

                  {/* Options List */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1rem' }}>
                    {currentQ.options.map((opt) => {
                      const isSelected = answers[currentQ.id as keyof QuizAnswers] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          onClick={() => handleSelectOption(opt.value)}
                          style={{
                            textAlign: 'left',
                            padding: '1.25rem',
                            borderRadius: 'var(--radius-md)',
                            border: `2px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-border-light)'}`,
                            backgroundColor: isSelected ? 'var(--color-primary-subtle)' : 'var(--color-background)',
                            transition: 'all var(--transition-fast)',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-primary-dark)' }}>
                              {opt.label}
                            </span>
                            <div
                              style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                border: `2px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                backgroundColor: isSelected ? 'var(--color-primary)' : 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#FFFFFF',
                                flexShrink: 0,
                              }}
                            >
                              {isSelected && <CheckCircle2 size={14} />}
                            </div>
                          </div>
                          <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.4 }}>
                            {opt.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Back & Loading State */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border-light)' }}>
                {currentStep > 0 ? (
                  <button
                    onClick={() => setCurrentStep((prev) => prev - 1)}
                    className="btn btn-ghost btn-sm"
                    style={{ gap: '6px' }}
                  >
                    <ArrowLeft size={16} />
                    <span>Previous Question</span>
                  </button>
                ) : (
                  <div />
                )}

                {isLoading && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', fontSize: '0.875rem', fontWeight: 600 }}>
                    <div className="spinner" />
                    <span>Analyzing botanical criteria...</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
