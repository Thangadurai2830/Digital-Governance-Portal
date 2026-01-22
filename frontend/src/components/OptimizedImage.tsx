import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  placeholder?: string;
  loading?: 'lazy' | 'eager';
}

const ImageContainer = styled.div<{ aspectRatio?: number }>`
  position: relative;
  width: 100%;
  ${(props: { aspectRatio?: number }) =>
    props.aspectRatio
      ? `padding-bottom: ${(1 / props.aspectRatio) * 100}%;`
      : ''}
  overflow: hidden;
  background-color: #f0f0f0;
`;

const StyledImage = styled.img<{ loaded: boolean }>`
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: ${(props: { loaded: boolean }) => (props.loaded ? 1 : 0)};
  transition: opacity 0.3s ease-in-out;
  position: ${(props: { loaded: boolean }) => (props.loaded ? 'static' : 'absolute')};
  top: 0;
  left: 0;
`;

const Placeholder = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s ease-in-out infinite;

  @keyframes loading {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }
`;

/**
 * Optimized Image component with lazy loading and WebP support
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  className,
  placeholder,
  loading = 'lazy',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Convert to WebP if supported
  useEffect(() => {
    const checkWebPSupport = () => {
      const canvas = document.createElement('canvas');
      return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    };

    const supportsWebP = checkWebPSupport();
    if (supportsWebP && src) {
      // Try WebP version first
      const webpSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
      setImageSrc(webpSrc);
    } else {
      setImageSrc(src);
    }
  }, [src]);

  // Lazy loading with Intersection Observer
  useEffect(() => {
    if (loading === 'lazy' && imgRef.current) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && imageSrc) {
              const img = new Image();
              img.src = imageSrc;
              img.onload = () => setLoaded(true);
              img.onerror = () => {
                // Fallback to original if WebP fails
                if (imageSrc !== src) {
                  setImageSrc(src);
                } else {
                  setError(true);
                }
              };
              observerRef.current?.disconnect();
            }
          });
        },
        { rootMargin: '50px' }
      );

      observerRef.current.observe(imgRef.current);
    } else if (loading === 'eager' && imageSrc) {
      const img = new Image();
      img.src = imageSrc;
      img.onload = () => setLoaded(true);
      img.onerror = () => {
        if (imageSrc !== src) {
          setImageSrc(src);
        } else {
          setError(true);
        }
      };
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [imageSrc, loading, src]);

  if (error) {
    return (
      <ImageContainer className={className}>
        <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
          {alt}
        </div>
      </ImageContainer>
    );
  }

  return (
    <ImageContainer
      className={className}
      aspectRatio={width && height ? width / height : undefined}
    >
      {!loaded && <Placeholder />}
      {imageSrc && (
        <StyledImage
          ref={imgRef}
          src={loaded ? imageSrc : undefined}
          alt={alt}
          width={width}
          height={height}
          loaded={loaded}
          loading={loading}
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (imageSrc !== src) {
              setImageSrc(src);
            } else {
              setError(true);
            }
          }}
        />
      )}
    </ImageContainer>
  );
};

