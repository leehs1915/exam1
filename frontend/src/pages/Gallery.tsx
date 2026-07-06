import { useEffect, useRef, useState } from 'react';
import { galleryApi } from '../api/gallery';
import type { GalleryImage } from '../types';
import { GalleryGrid } from '../components/gallery/GalleryGrid';

function Spinner() {
  return (
    <div className="jr-spinner">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#e7e0d8" strokeWidth="4"/>
        <path d="M4 12a8 8 0 018-8" stroke="#b45309" strokeWidth="4" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

export function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle]     = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [preview, setPreview]  = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState(false);
  const urlRef = useRef<HTMLInputElement>(null);

  const load = () => {
    setLoading(true);
    galleryApi.list().then(setImages).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleUrlBlur = () => {
    const v = imageUrl.trim();
    setPreview(v.startsWith('http') ? v : '');
  };

  const handleRegister = async () => {
    const url = imageUrl.trim();
    if (!url) { setError('이미지 경로(URL)를 입력해주세요.'); urlRef.current?.focus(); return; }
    if (!url.startsWith('http')) { setError('http:// 또는 https:// 로 시작하는 URL을 입력해주세요.'); return; }

    setSubmitting(true);
    setError('');
    setSuccess(false);
    try {
      await galleryApi.register({ title: title.trim() || undefined, image_url: url });
      setTitle('');
      setImageUrl('');
      setPreview('');
      setSuccess(true);
      load();
      setTimeout(() => setSuccess(false), 3000);
    } catch (e) {
      setError(e instanceof Error ? e.message : '등록에 실패했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="jr-layout--full">
      <div className="jr-feed-head" style={{ marginBottom: 24 }}>
        <div>
          <h1 className="jr-feed-title">갤러리</h1>
          <p className="jr-feed-sub">대추빵 가게의 맛있는 빵 사진들을 감상하세요.</p>
        </div>
      </div>

      {/* 사진 등록 폼 */}
      <div className="jr-panel" style={{ marginBottom: 32 }}>
        <h2 className="jr-panel__title">📷 사진 등록</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 12, alignItems: 'start' }}>

          {/* 왼쪽: 입력 필드 */}
          <div>
            <label className="jr-label">제목 (선택)</label>
            <input
              className="jr-input"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="예: 대추빵 신제품"
            />

            <label className="jr-label">이미지 경로 (URL) *</label>
            <input
              ref={urlRef}
              className="jr-input"
              value={imageUrl}
              onChange={e => { setImageUrl(e.target.value); setError(''); }}
              onBlur={handleUrlBlur}
              placeholder="https://example.com/photo.jpg"
            />

            {error && (
              <p style={{ color: '#b91c1c', fontSize: 13, marginTop: -8, marginBottom: 12 }}>{error}</p>
            )}
            {success && (
              <p style={{ color: '#166534', fontSize: 13, marginTop: -8, marginBottom: 12 }}>✅ 등록되었습니다!</p>
            )}

            <button
              className="jr-btn-primary"
              style={{ width: '100%', justifyContent: 'center', height: 44 }}
              onClick={handleRegister}
              disabled={submitting}
            >
              {submitting ? '등록 중...' : '등록하기'}
            </button>
          </div>

          {/* 오른쪽: 미리보기 */}
          <div style={{
            background: '#fef3c7',
            border: '1px dashed #d4a76a',
            borderRadius: 12,
            minHeight: 180,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}>
            {preview ? (
              <img
                src={preview}
                alt="미리보기"
                style={{ width: '100%', maxHeight: 240, objectFit: 'cover', borderRadius: 12 }}
                onError={() => setPreview('')}
              />
            ) : (
              <div style={{ textAlign: 'center', color: '#c4a57a', padding: 20 }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>🖼️</div>
                <div style={{ fontSize: 13 }}>URL을 입력하면<br/>미리보기가 표시됩니다</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 갤러리 목록 */}
      {loading ? (
        <Spinner />
      ) : images.length === 0 ? (
        <div className="jr-empty">
          <div style={{ fontSize: 40, marginBottom: 10 }}>📷</div>
          <div className="jr-empty__title">등록된 사진이 없습니다</div>
          <div className="jr-empty__sub">위 폼으로 첫 번째 사진을 등록해보세요.</div>
        </div>
      ) : (
        <GalleryGrid images={images} />
      )}
    </div>
  );
}
