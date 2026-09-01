'use client';

import React from 'react';

export const WhatsAppButton: React.FC = () => {
  const whatsappNumber = '919876543210'; // Replace with target business WhatsApp number
  const whatsappMessage = encodeURIComponent(
    'Hello Grow Naturals! 🌿 I would like to inquire about your plants and landscaping services.'
  );

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: 'fixed',
        bottom: '28px',
        right: '28px',
        zIndex: 9999,
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        backgroundColor: '#25D366',
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 8px 24px rgba(37, 211, 102, 0.45), 0 4px 12px rgba(0, 0, 0, 0.15)',
        cursor: 'pointer',
        transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1), boxShadow 240ms ease',
        textDecoration: 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.1) translateY(-2px)';
        e.currentTarget.style.boxShadow =
          '0 12px 30px rgba(37, 211, 102, 0.6), 0 6px 16px rgba(0, 0, 0, 0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1) translateY(0)';
        e.currentTarget.style.boxShadow =
          '0 8px 24px rgba(37, 211, 102, 0.45), 0 4px 12px rgba(0, 0, 0, 0.15)';
      }}
    >
      {/* Official WhatsApp SVG Vector Icon */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.533.707 4.987 2.053 7.12L2.667 29.333l6.387-1.973A13.268 13.268 0 0016 29.333c7.364 0 13.333-5.969 13.333-13.333S23.364 2.667 16 2.667zm6.653 18.64c-.28.787-1.4 1.453-2.227 1.627-.573.12-1.32.213-3.84-.827-3.226-1.333-5.306-4.613-5.466-4.827-.16-.213-1.307-1.746-1.307-3.333 0-1.587.827-2.36 1.12-2.653.28-.293.613-.36.813-.36.2 0 .4.003.574.013.186.01.44-.07.693.533.266.64.906 2.213.986 2.373.08.16.133.347.027.56-.107.213-.16.347-.32.533-.16.187-.333.413-.48.56-.16.16-.32.333-.14.64.186.307.826 1.36 1.773 2.2 1.213 1.08 2.24 1.413 2.56 1.573.32.16.507.133.693-.08.187-.213.8-0.933 1.014-1.253.213-.32.427-.267.72-.16.293.107 1.866.88 2.186 1.04.32.16.533.24.613.373.08.133.08.773-.2 1.56z"
          fill="#FFFFFF"
        />
      </svg>
    </a>
  );
};
