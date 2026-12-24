'use client';

import { doctors } from '@/public/data/data';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { PiArrowLeftBold, PiArrowRightBold } from 'react-icons/pi';

export default function Doctors() {
  const scrollRef = useRef(null);

  const scrollByAmount = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 320,
      behavior: 'smooth',
    });
  };

  return (
    <div className="mt-6">
      {/* Верхняя панель: ссылка на всех врачей + стрелки */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <Link
          href="/doctors"
          className="text-[14px] sm:text-[15px] font-bold text-orange hover:text-orange-dark transition-colors"
        >
          Все специалисты ({doctors.length}) →
        </Link>

        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Прокрутить влево"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-soft bg-white text-graphite hover:border-orange hover:text-orange transition-colors cursor-pointer"
          >
            <PiArrowLeftBold className="text-[16px]" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Прокрутить вправо"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-soft bg-white text-graphite hover:border-orange hover:text-orange transition-colors cursor-pointer"
          >
            <PiArrowRightBold className="text-[16px]" />
          </button>
        </div>
      </div>

      {/* Горизонтальная лента врачей */}
      <div
        ref={scrollRef}
        className="doctors-scroll flex gap-5 overflow-x-auto pb-5 snap-x snap-mandatory scroll-smooth"
      >
        {doctors.map(({ id, fio, spec, workYear, foto, link }) => {
          const href = link.startsWith('/') ? link : `/${link}`;

          return (
            <Link
              key={id}
              href={href}
              className="group snap-start shrink-0 w-[250px] sm:w-[275px] flex flex-col overflow-hidden rounded-3xl border border-border-soft bg-white transition-all hover:border-orange/45 hover:shadow-md"
            >
              {/* Фото врача в единой рамке */}
              <div className="relative h-[260px] w-full bg-white overflow-hidden">
                <Image
                  src={foto}
                  alt={fio}
                  fill
                  loading="lazy"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* Текстовая часть */}
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[12px] font-semibold uppercase tracking-wide text-orange">
                  {spec}
                </span>

                <h4 className="mt-1.5 text-[16px] sm:text-[17px] font-bold leading-snug text-graphite group-hover:text-orange transition-colors">
                  {fio}
                </h4>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-border-soft/70">
                  <span className="text-[13px] font-semibold text-graphite-muted">
                    {workYear}
                  </span>
                  <span className="text-[13px] font-bold text-orange group-hover:translate-x-1 transition-transform">
                    Профиль →
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
