import Link from 'next/link';
import { MdOutlineAccessTimeFilled } from 'react-icons/md';
import { PiMapPinFill, PiPhoneFill } from 'react-icons/pi';

export default function MobileNav({ navLinks, isOpen, openMobileMenu }) {
  return (
    <div
      className={`fixed inset-x-0 top-[94px] sm:top-[98px] h-[calc(100dvh-94px)] sm:h-[calc(100dvh-98px)] z-50 lg:hidden bg-[#F8F5EF] border-t border-border-soft transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
      }`}
    >
      <div className="flex h-full flex-col justify-between overflow-y-auto px-5 py-6 pb-32">
        {/* Навигация */}
        <nav className="flex flex-col divide-y divide-border-soft">
          {navLinks.map(({ id, url, title }) => (
            <Link
              key={id}
              href={url}
              onClick={openMobileMenu}
              className="py-4 text-[18px] font-bold text-graphite hover:text-orange transition-colors flex items-center justify-between"
            >
              <span>{title}</span>
              <span className="text-orange/70 text-[20px] leading-none">→</span>
            </Link>
          ))}
        </nav>

        {/* Контакты и кнопка записи */}
        <div className="mt-8 rounded-2xl border border-border-soft bg-white p-5 space-y-4">
          <a
            href="tel:89182468877"
            className="flex items-center gap-3 text-graphite hover:text-orange transition-colors"
          >
            <PiPhoneFill className="text-[22px] text-orange shrink-0" />
            <span className="text-[17px] font-bold">+7 (918) 246-88-77</span>
          </a>

          <a
            href="https://yandex.ru/maps/-/CHqAJMJV"
            target="_blank"
            className="flex items-center gap-3 text-graphite-muted hover:text-orange transition-colors"
          >
            <PiMapPinFill className="text-[22px] text-sage shrink-0" />
            <span className="text-[14px] font-medium">
              г. Краснодар, ул. Лавочкина, 21
            </span>
          </a>

          <div className="flex items-start gap-3 text-graphite-muted">
            <MdOutlineAccessTimeFilled className="text-[22px] text-sage shrink-0 mt-0.5" />
            <span className="text-[13px] font-medium leading-5">
              пн–пт 8:00–19:00
              <br />
              сб, вс 9:00–15:00
            </span>
          </div>

          <a
            href="tel:89182468877"
            className="mt-2 block w-full rounded-xl bg-orange py-3 text-center text-[15px] font-semibold text-white hover:bg-orange-dark transition-colors"
          >
            Записаться по телефону
          </a>
        </div>
      </div>
    </div>
  );
}
