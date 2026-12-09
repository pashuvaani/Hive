import React from 'react';
import { useTheme } from '../context/theme';

export function HiveLogoMark({ className = 'w-full h-full object-contain', onDark = false, alt = 'HIVE 2K27' }) {
  const { theme } = useTheme();
  const useDarkAsset = onDark || theme === 'dark';
  return (
    <img
      src={useDarkAsset ? '/images/hive-monogram-dark.png' : '/images/hive-monogram.png'}
      alt={alt}
      className={className}
      draggable={false}
    />
  );
}

export function PashuVaaniIcon({ className = 'w-full h-full object-contain', alt = 'PashuVaani Icon' }) {
  return (
    <img
      src="/images/pashuvaani-icon.png"
      alt={alt}
      className={className}
      draggable={false}
    />
  );
}

export function PashuVaaniWordmark({ className = 'h-10 w-auto object-contain', onDark = false, alt = 'PashuVaani — The Voice of Animal Health' }) {
  const { theme } = useTheme();
  const useDarkAsset = onDark || theme === 'dark';
  return (
    <img
      src={useDarkAsset ? '/images/pashuvaani-logo-dark.png' : '/images/pashuvaani-logo-light.png'}
      alt={alt}
      className={className}
      draggable={false}
    />
  );
}

export function NvidiaLogoMark({ className = 'h-9 w-auto object-contain', onDark = false, alt = 'NVIDIA' }) {
  const { theme } = useTheme();
  const useDarkAsset = onDark || theme === 'dark';
  return (
    <img
      src={useDarkAsset ? '/images/nvidia-logo-dark.png' : '/images/nvidia-logo-light.png'}
      alt={alt}
      className={className}
      draggable={false}
    />
  );
}

export function VliifLogoMark({
  className = 'h-12 w-auto object-contain',
  onDark = false,
  alt = 'VLIIF — Vety & Livestock Innovation and Incubation Foundation',
}) {
  const { theme } = useTheme();
  const useDarkAsset = onDark || theme === 'dark';
  return (
    <img
      src={useDarkAsset ? '/images/vliif-logo-dark.png' : '/images/vliif-logo-light.png'}
      alt={alt}
      className={className}
      draggable={false}
    />
  );
}

export function XyzLogoMark({ className = 'h-9 w-auto object-contain', alt = '.xyz' }) {
  return (
    <img
      src="/images/xyz-logo.png"
      alt={alt}
      className={className}
      draggable={false}
    />
  );
}
