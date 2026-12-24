import { navLinks } from '@/public/data/data';
import logo from '@/public/img/main/logo-footer.png';
import Image from 'next/image';
import Link from 'next/link';
import { BiSolidFileDoc } from 'react-icons/bi';
import { MdOutlineAccessTimeFilled } from 'react-icons/md';
import { PiMapPinFill, PiPhoneFill } from 'react-icons/pi';
import ProDoctorovButton from './ProDoctorovButton';
import ProDoctorovClinika from './ProDoctorovClinika';

export default function Footer() {
  return (
    <footer className="bg-sage-dark text-white pt-10 pb-8 md:pt-12 md:pb-8">
      <div className="container mx-auto px-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-8">
          {/* Колонка 1: Логотип и виджет ПроДокторов */}
          <div className="flex flex-col items-start">
            <Link href="/">
              <Image
                src={logo}
                width={450}
                height={100}
                alt="Логотип ВеликМЕД"
                loading="lazy"
                quality={100}
                className="w-[190px] sm:w-[210px] cursor-pointer rounded-lg"
              />
            </Link>

            <div className="mt-5">
              <ProDoctorovClinika />
            </div>
          </div>

          {/* Колонка 2: Юридическая информация */}
          <div className="flex flex-col gap-2 text-[13px] leading-relaxed text-white/80">
            <h5 className="text-white/60 uppercase tracking-wider text-[12px] font-bold mb-1">
              ООО «ВеликМЕД»
            </h5>
            <p className="font-normal">
              ИНН&nbsp;2312329771 · ОГРН&nbsp;1242300050189
            </p>
            <p className="font-normal">
              350912, Краснодар, ул. им. Лавочкина,&nbsp;21, пом.&nbsp;141–156
            </p>
            <p className="font-normal">
              Лицензия{' '}
              <Link
                href="/img/docs/Лицензия.pdf"
                className="underline underline-offset-2 decoration-white/40 hover:text-brand-soft transition-colors"
                target="_blank"
              >
                Л041-01126-23/01758859
              </Link>{' '}
              от 22.01.2025. Выдана Министерством здравоохранения Краснодарского
              края.
            </p>
          </div>

          {/* Колонка 3: Разделы */}
          <div className="flex flex-col">
            <h5 className="text-white/60 uppercase tracking-wider text-[12px] font-bold mb-3">
              Разделы
            </h5>
            <nav className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2">
              {navLinks.map(({ id, url, title }) => (
                <Link
                  key={id}
                  href={url}
                  className="text-[14px] font-medium text-white/90 hover:text-brand-soft transition-colors"
                >
                  {title}
                </Link>
              ))}
              <Link
                href="/documents"
                className="flex items-center gap-2 text-[14px] font-semibold text-white hover:text-brand-soft transition-colors pt-1"
              >
                <BiSolidFileDoc className="text-[18px] text-brand-soft shrink-0" />
                <span className="underline underline-offset-4 decoration-white/30">
                  Документы и лицензии
                </span>
              </Link>
            </nav>
          </div>

          {/* Колонка 4: Контакты */}
          <div className="flex flex-col gap-3 text-[14px]">
            <h5 className="text-white/60 uppercase tracking-wider text-[12px] font-bold mb-1">
              Контакты
            </h5>

            <a
              href="tel:89182468877"
              className="flex items-center gap-2.5 hover:text-brand-soft transition-colors"
            >
              <PiPhoneFill className="text-[20px] text-brand-soft shrink-0" />
              <span className="font-semibold whitespace-nowrap">
                +7 (918) 246-88-77
              </span>
            </a>

            <a
              href="https://yandex.ru/maps/-/CHqAJMJV"
              target="_blank"
              className="flex items-start gap-2.5 hover:text-brand-soft transition-colors"
            >
              <PiMapPinFill className="text-[20px] text-brand-soft shrink-0 mt-0.5" />
              <span className="leading-snug">
                г. Краснодар, ул. Лавочкина, 21
              </span>
            </a>

            <div className="flex items-start gap-2.5 text-white/90">
              <MdOutlineAccessTimeFilled className="text-[20px] text-brand-soft shrink-0 mt-0.5" />
              <span className="leading-snug">
                пн–пт: 8:00 – 19:00
                <br />
                сб, вс: 9:00 – 15:00
              </span>
            </div>
          </div>
        </div>

        {/* Нижняя строка: копирайт и предупреждение */}
        <div className="mt-8 pt-5 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-3 text-[12px] sm:text-[13px] text-white/70">
          <p className="font-normal">©2026 «ВеликМед». Все права защищены.</p>
          <p className="font-normal text-center sm:text-right uppercase tracking-wide text-[11px] sm:text-[12px]">
            Имеются противопоказания. Необходима консультация специалиста.
          </p>
        </div>
      </div>

      <ProDoctorovButton />
    </footer>
  );
}
