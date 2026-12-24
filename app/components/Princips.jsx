import { princips } from '@/public/data/data';
import principPhoto from '@/public/img/main/princip-photo.jpg';
import Image from 'next/image';

export default function Princips() {
  return (
    <div className="mt-6 overflow-hidden rounded-3xl border border-orange/30 bg-[#FAD7CA] grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]">
      {/* Левая часть: список принципов */}
      <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
        <span className="mb-4 inline-flex w-fit items-center rounded-full bg-orange px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
          Подход клиники
        </span>

        <ul className="divide-y divide-orange/20">
          {princips.map(({ id, number, text }) => (
            <li
              key={id}
              className="py-3.5 sm:py-4 flex items-center gap-4 sm:gap-6 first:pt-1 last:pb-0"
            >
              <span className="w-[44px] sm:w-[56px] shrink-0 font-display text-[28px] sm:text-[38px] font-extrabold leading-none text-orange">
                {number}
              </span>
              <h4 className="text-[16px] sm:text-[20px] font-bold leading-snug text-graphite">
                {text}
              </h4>
            </li>
          ))}
        </ul>
      </div>

      {/* Правая часть: живое фото */}
      <div className="relative min-h-[240px] sm:min-h-[320px] lg:min-h-full">
        <Image
          src={principPhoto}
          alt="Приём в клинике ВеликМЕД"
          fill
          className="object-cover object-center"
        />
      </div>
    </div>
  );
}
