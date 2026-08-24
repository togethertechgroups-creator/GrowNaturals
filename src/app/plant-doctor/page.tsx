'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Stethoscope,
  UploadCloud,
  Camera,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Droplets,
  Sun,
  ShieldCheck,
  Plus,
  ArrowRight,
  Info,
} from 'lucide-react';
import { ProductCard } from '@/components/ui/ProductCard';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

const symptomHints = [
  { id: 'yellow', label: '🟡 Yellowing Leaves', hint: 'Leaves turning pale or yellow from base or tips' },
  { id: 'droop', label: '🥀 Drooping / Wilting', hint: 'Limp stems or sagging foliage despite damp soil' },
  { id: 'pests', label: '🐛 Visible Pests / Webbing', hint: 'Fine webs, tiny insects, or sticky residue on undersides' },
  { id: 'spots', label: '🟤 Brown Spots / Crispy Edges', hint: 'Dry edges or spreading dark lesions on foliage' },
  { id: 'growth', label: '🌱 Stunted New Growth', hint: 'Pale small leaves or lack of emerging seasonal shoots' },
  { id: 'other', label: '🔍 General Health Check', hint: 'Routine wellness assessment & preventative care' },
];

export default function PlantDoctorPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedSymptom, setSelectedSymptom] = useState<string>('');
  const [plantName, setPlantName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [diagnosisResult, setDiagnosisResult] = useState<any | null>(null);
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      setErrorMsg('Image size exceeds 8MB. Please select a smaller photo.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result as string);
      setErrorMsg(null);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setErrorMsg(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDiagnose = async () => {
    if (!selectedImage) {
      setErrorMsg('Please upload a plant leaf or stem photo to initiate diagnosis.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/plant-doctor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: selectedImage,
          symptomHint: selectedSymptom,
          plantNameHint: plantName,
          email: userEmail,
        }),
      });

      const data = await response.json();
      if (data.success && data.diagnosis) {
        setDiagnosisResult(data.diagnosis);
        setRecommendedProducts(data.recommendedProducts || []);
        showToast('Botanical diagnosis generated successfully!', 'success');
      } else {
        setErrorMsg(data.error || 'Diagnosis failed. Please check photo and try again.');
      }
    } catch (err) {
      console.error('Diagnosis error:', err);
      setErrorMsg('Network error while analyzing plant. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setSelectedSymptom('');
    setPlantName('');
    setDiagnosisResult(null);
    setErrorMsg(null);
  };

  return (
    <div style={{ minHeight: '90vh', backgroundColor: 'var(--color-background)', padding: 'clamp(2.5rem, 5vw, 4.5rem) 0' }}>
      <div className="container-narrow">
        
        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 14px',
              backgroundColor: 'var(--color-accent-light)',
              color: 'var(--color-accent)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: '1rem',
            }}
          >
            <Stethoscope size={14} />
            <span>AI Botanical Vision Diagnostic</span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-h1)', color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
            Grow Naturals Plant Doctor
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', maxWidth: '620px', margin: '0 auto', lineHeight: 1.6 }}>
            Upload a clear photo of your plant&apos;s leaves, stem, or soil. Our botanical AI instantly analyzes visual distress patterns and prescribes organic recovery steps.
          </p>
        </div>

        {/* Diagnosis Results Card */}
        {diagnosisResult ? (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Primary Diagnosis Box */}
            <div
              style={{
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-elevated)',
                padding: 'clamp(2rem, 4vw, 3rem)',
                marginBottom: '2.5rem',
              }}
            >
              {/* Header result row */}
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border-light)' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-accent)', fontWeight: 700 }}>
                    Diagnostic Assessment
                  </span>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', color: 'var(--color-primary-dark)', marginTop: '0.25rem' }}>
                    {diagnosisResult.likelyCause}
                  </h2>
                  {diagnosisResult.plantTypeIdentified && (
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', display: 'block', marginTop: '2px' }}>
                      Specimen: <strong>{diagnosisResult.plantTypeIdentified}</strong>
                    </span>
                  )}
                </div>

                <div
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: 'var(--color-primary-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid #C3E6CB',
                    color: 'var(--color-primary)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <ShieldCheck size={16} />
                  <span>{diagnosisResult.confidence}</span>
                </div>
              </div>

              {/* Observed Symptoms */}
              {diagnosisResult.symptomsObserved && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                    Observed Visual Symptoms:
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {diagnosisResult.symptomsObserved.map((sym: string, idx: number) => (
                      <span key={idx} style={{ fontSize: '0.8125rem', padding: '4px 10px', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-full)', color: 'var(--color-text-primary)' }}>
                        • {sym}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Immediate Action Alert Box */}
              <div
                style={{
                  backgroundColor: '#FFFBEB',
                  border: '1px solid #FDE68A',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  marginBottom: '2rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                }}
              >
                <AlertTriangle size={20} color="#D97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ display: 'block', color: '#92400E', fontSize: '0.925rem', marginBottom: '0.25rem' }}>
                    Immediate Action (Next 24-48 Hours):
                  </strong>
                  <p style={{ fontSize: '0.875rem', color: '#78350F', margin: 0, lineHeight: 1.5 }}>
                    {diagnosisResult.immediateAction}
                  </p>
                </div>
              </div>

              {/* 3-Pillar Care Guide Breakdown */}
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>
                  Structured Recovery Regimen
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  
                  <div style={{ padding: '1rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.4rem' }}>
                      <Droplets size={16} />
                      <span>Watering Adjustment</span>
                    </div>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.4 }}>
                      {diagnosisResult.careGuide?.wateringAdjustment}
                    </p>
                  </div>

                  <div style={{ padding: '1rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-accent-gold)', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.4rem' }}>
                      <Sun size={16} />
                      <span>Light Adjustment</span>
                    </div>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.4 }}>
                      {diagnosisResult.careGuide?.lightAdjustment}
                    </p>
                  </div>

                  <div style={{ padding: '1rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-accent)', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.4rem' }}>
                      <Sparkles size={16} />
                      <span>Botanical Nutrition</span>
                    </div>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.4 }}>
                      {diagnosisResult.careGuide?.nutritionOrTreatment}
                    </p>
                  </div>

                </div>
              </div>

              {/* Expert Note & Actions */}
              <div style={{ padding: '1.25rem', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontStyle: 'italic', margin: 0, lineHeight: 1.5 }}>
                  &ldquo;{diagnosisResult.expertNote}&rdquo; — Grow Naturals Master Horticulturist
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
                <button onClick={handleReset} className="btn btn-secondary btn-sm" style={{ gap: '6px' }}>
                  <RotateCcw size={14} />
                  <span>Diagnose Another Specimen</span>
                </button>

                <Link
                  href="https://wa.me/919876543210?text=Hi%20Grow%20Naturals,%20I%20have%20a%20question%20regarding%20my%20Plant%20Doctor%20diagnosis."
                  target="_blank"
                  className="btn btn-primary btn-sm"
                  style={{ gap: '6px' }}
                >
                  <MessageCircle size={15} />
                  <span>Still Unsure? Speak with Nursery Expert</span>
                </Link>
              </div>

            </div>

            {/* Recommended Products for Recovery */}
            {recommendedProducts.length > 0 && (
              <div style={{ marginTop: '3rem' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-accent)', fontWeight: 600 }}>
                    Targeted Remedies
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--color-primary-dark)', margin: '0.25rem 0 0 0' }}>
                    Recommended Botanical Products for Recovery
                  </h3>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                  {recommendedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          /* Image Upload & Input Form */
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
              padding: 'clamp(1.5rem, 4vw, 3rem)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            {/* Drag & Drop Upload Zone */}
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: '2px dashed var(--color-border)',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-background)',
                padding: '3rem 1.5rem',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'border-color var(--transition-fast)',
                marginBottom: '2rem',
                position: 'relative',
              }}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                style={{ display: 'none' }}
              />

              {selectedImage ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ position: 'relative', width: '180px', height: '180px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '2px solid var(--color-primary)' }}>
                    <Image src={selectedImage} alt="Uploaded plant" fill style={{ objectFit: 'cover' }} />
                  </div>
                  <span style={{ fontSize: '0.875rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                    ✓ Photo captured. Click or drop another image to replace.
                  </span>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-accent-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-accent)',
                    }}
                  >
                    <UploadCloud size={30} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-primary-dark)', margin: 0 }}>
                    Drag & drop your plant photo here
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', margin: 0 }}>
                    or browse files from your device / camera (JPG, PNG, WebP up to 8MB)
                  </p>
                </div>
              )}
            </div>

            {/* Supplementary Inputs (Symptom hint & plant name) */}
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
                Optional: Select primary symptom observed
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                {symptomHints.map((sym) => {
                  const isSelected = selectedSymptom === sym.label;
                  return (
                    <button
                      key={sym.id}
                      type="button"
                      onClick={() => setSelectedSymptom(isSelected ? '' : sym.label)}
                      style={{
                        padding: '0.75rem',
                        textAlign: 'left',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${isSelected ? 'var(--color-accent)' : 'var(--color-border)'}`,
                        backgroundColor: isSelected ? 'var(--color-accent-light)' : 'var(--color-background)',
                        color: isSelected ? 'var(--color-accent-hover)' : 'var(--color-text-primary)',
                        fontSize: '0.8125rem',
                        fontWeight: 500,
                        transition: 'all var(--transition-fast)',
                      }}
                    >
                      <strong style={{ display: 'block', marginBottom: '2px' }}>{sym.label}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>{sym.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Plant Name & Email */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              <div>
                <label className="form-label">Plant Variety / Name (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Peace Lily, Monstera, Phalaenopsis Orchid"
                  value={plantName}
                  onChange={(e) => setPlantName(e.target.value)}
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">Email Address (To save diagnosis)</label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            {/* Error message */}
            {errorMsg && (
              <div style={{ padding: '0.85rem', backgroundColor: '#FDF2F2', border: '1px solid #F8B4B4', borderRadius: 'var(--radius-sm)', color: '#9B1C1C', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                {errorMsg}
              </div>
            )}

            {/* Action button */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button
                onClick={handleDiagnose}
                disabled={isLoading || !selectedImage}
                className="btn btn-accent btn-lg"
                style={{ minWidth: '240px', gap: '8px' }}
              >
                {isLoading ? (
                  <>
                    <div className="spinner" />
                    <span>Analyzing Image with AI Vision...</span>
                  </>
                ) : (
                  <>
                    <Stethoscope size={18} />
                    <span>Diagnose Botanical Health</span>
                  </>
                )}
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
