import { useEffect } from 'react';
import { api } from '../../api/client';
import type { GalleryImage } from '../../types';

interface LightBoxProps {
  image: GalleryImage;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightBox({ image, onClose, onPrev, onNext }: LightBoxProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={onClose}>
      <button onClick={onClose} className="absolute top-4 right-4 text-white text-3xl leading-none">&times;</button>
      <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="absolute left-4 text-white text-4xl px-2">‹</button>
      <div className="max-w-3xl max-h-[90vh] px-12" onClick={(e) => e.stopPropagation()}>
        <img
          src={api.imageUrl(image.image_key)}
          alt={image.title ?? '갤러리 이미지'}
          className="max-w-full max-h-[80vh] object-contain rounded"
        />
        {image.title && <p className="text-white text-center mt-3 text-sm">{image.title}</p>}
      </div>
      <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="absolute right-4 text-white text-4xl px-2">›</button>
    </div>
  );
}
