import { useState } from 'react';
import { api } from '../../api/client';
import type { GalleryImage } from '../../types';
import { LightBox } from './LightBox';

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected !== null ? images[selected] : null;

  return (
    <>
      <div className="jr-gallery-grid">
        {images.map((img, idx) => (
          <div key={img.id} className="jr-gallery-item" onClick={() => setSelected(idx)}>
            <img src={api.imageUrl(img.image_key)} alt={img.title ?? '갤러리 이미지'} loading="lazy" />
          </div>
        ))}
      </div>

      {current && selected !== null && (
        <LightBox
          image={current}
          onClose={() => setSelected(null)}
          onPrev={() => setSelected((i) => (i! > 0 ? i! - 1 : images.length - 1))}
          onNext={() => setSelected((i) => (i! < images.length - 1 ? i! + 1 : 0))}
        />
      )}
    </>
  );
}
