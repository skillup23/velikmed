'use client';

import { galleryPhotos } from '@/public/data/data';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { PiArrowLeftBold, PiArrowRightBold, PiXBold } from 'react-icons/pi';
import Heading from './Heading';

export default function ClinicGallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const isOpen = activeIndex !== null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + galleryPhotos.length) % galleryPhotos.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryPhotos.length,
    );
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeLightbox, showPrev, showNext]);

  return (
    <div className="mt-10 sm:mt-12">
      <Heading>Фотографии клиники</Heading>

      {/* Сетка 3 колонки, формат 3:4 */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
        {galleryPhotos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border-soft bg-[#F5F2EC] shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange"
            aria-label={`Открыть ${photo.alt}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              loading="lazy"
              className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </button>
        ))}
      </div>

      {/* Лайтбокс для просмотра и листания */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-xs"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фотографии"
        >
          {/* Кнопка закрытия */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Закрыть"
            className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <PiXBold className="text-[20px]" />
          </button>

          {/* Счётчик */}
          <div className="absolute top-5 left-5 z-10 rounded-full bg-black/40 px-3.5 py-1 text-[13px] font-semibold text-white">
            {activeIndex + 1} / {galleryPhotos.length}
          </div>

          {/* Стрелка влево */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Предыдущее фото"
            className="absolute left-3 sm:left-6 z-10 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-orange transition-colors cursor-pointer"
          >
            <PiArrowLeftBold className="text-[18px] sm:text-[20px]" />
          </button>

          {/* Контейнер с фото */}
          <div
            className="relative h-[78vh] w-full max-w-[90vw] sm:max-w-[700px] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryPhotos[activeIndex].src}
              alt={galleryPhotos[activeIndex].alt}
              fill
              className="object-contain rounded-xl"
              sizes="(max-width: 768px) 90vw, 700px"
            />
          </div>

          {/* Стрелка вправо */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Следующее фото"
            className="absolute right-3 sm:right-6 z-10 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-orange transition-colors cursor-pointer"
          >
            <PiArrowRightBold className="text-[18px] sm:text-[20px]" />
          </button>
        </div>
      )}
    </div>
  );
}
