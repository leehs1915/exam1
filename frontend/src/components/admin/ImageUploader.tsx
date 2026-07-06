import { useRef, useState } from 'react';
import { api } from '../../api/client';

interface ImageUploaderProps {
  folder: 'menu' | 'gallery';
  onUploaded: (key: string) => void;
}

export function ImageUploader({ folder, onUploaded }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<string | null>(null);

  const upload = async (file: File) => {
    setError('');
    setUploading(true);
    setPreview(URL.createObjectURL(file));
    try {
      const ext = file.name.split('.').pop();
      const key = `${folder}/${crypto.randomUUID()}.${ext}`;
      await api.uploadImage(key, file);
      onUploaded(key);
    } catch (e) {
      setError(e instanceof Error ? e.message : '업로드 실패');
      setPreview(null);
    } finally {
      setUploading(false);
    }
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) upload(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) upload(file);
  };

  return (
    <div>
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-gray-300 hover:border-amber-400 rounded-lg p-6 text-center cursor-pointer transition-colors"
      >
        {preview ? (
          <img src={preview} alt="미리보기" className="h-20 mx-auto rounded object-cover" />
        ) : (
          <div className="text-gray-400 text-sm">
            <p className="text-2xl mb-1">📷</p>
            <p>클릭하거나 이미지를 드래그하세요</p>
            <p className="text-xs mt-1">JPEG, PNG, WebP · 최대 5MB</p>
          </div>
        )}
        {uploading && <p className="text-amber-600 text-sm mt-2">업로드 중...</p>}
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} className="hidden" />
    </div>
  );
}
