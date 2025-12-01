'use client';

import Image, { ImageProps } from 'next/image';
import { useState } from 'react';

export interface OptimizedImageProps extends Omit<ImageProps, 'src'> {
  src: string;
  alt: string;
  priority?: boolean;
  placeholderType?: 'blur' | 'empty';
}

const OptimizedImage = ({
  src,
  alt,
  priority = false,
  placeholderType = 'blur',
  ...props
}: OptimizedImageProps) => {
  const [loading, setLoading] = useState(true);

  // Fungsi untuk membuat placeholder blur sederhana
  const createBlurDataUrl = (width = 10, height = 10) => {
    return `data:image/svg+xml;base64,${btoa(`
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${width}" height="${height}" fill="#e5e7eb"/>
      </svg>
    `)}`;
  };

  const isExternal = src.startsWith('http');
  const isPlaceholder = src.includes('placeholder');

  // Jika ini adalah placeholder atau gambar eksternal, gunakan placeholder sederhana
  const placeholderSrc = isPlaceholder
    ? createBlurDataUrl(20, 20)
    : (placeholderType === 'blur' ? createBlurDataUrl(10, 10) : undefined);

  return (
    <div
      className="relative overflow-hidden"
      style={{ aspectRatio: props.width && props.height ? props.width / props.height : 'auto' }}
      suppressHydrationWarning
    >
      <Image
        {...props}
        src={src}
        alt={alt}
        priority={priority}
        placeholder={placeholderType === 'blur' && !isExternal ? "blur" as const : undefined}
        blurDataURL={placeholderSrc}
        onLoad={() => setLoading(false)}
        className={`${props.className || ''} ${loading ? 'animate-pulse bg-gray-200' : ''}`}
        unoptimized={isExternal} // Nonaktifkan optimasi untuk gambar eksternal
        suppressHydrationWarning
      />
      {loading && placeholderType === 'blur' && !isExternal && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" suppressHydrationWarning />
      )}
    </div>
  );
};

export default OptimizedImage;