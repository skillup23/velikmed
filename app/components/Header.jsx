"use client";

import { navLinks } from "@/public/data/data";
import logo from "@/public/img/main/logo-g.png";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PiMapPinFill, PiPhoneFill } from "react-icons/pi";
import BurgerButton from "./BurgerButton";
import ButtonFeed from "./ButtonFeed";
import MobileNav from "./MobileNav";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  function openMobileMenu() {
    setIsOpen(!isOpen);

    const b = document.querySelector("body");

    if (isOpen === false) {
      b.classList.add("overflow-hidden");
      b.classList.remove("overflow-auto");
    } else {
      b.classList.add("overflow-auto");
      b.classList.remove("overflow-hidden");
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border-soft">
      {/* Верхняя тонкая полоска с часами работы */}
      <div className="bg-sage-dark">
        <div className="container mx-auto px-5">
          <div className="flex items-center justify-center sm:justify-between py-1.5 text-[12px] sm:text-[13px] font-medium text-white/95">
            <a
              href="https://yandex.ru/maps/-/CHqAJMJV"
              target="_blank"
              className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <PiMapPinFill className="text-[16px]" />
              <span>г. Краснодар, ул. Лавочкина, 21</span>
            </a>
            <span className="text-center">
              пн–пт 8:00–19:00 | сб–вс 9:00–15:00
            </span>
          </div>
        </div>
      </div>

      {/* Основная строка шапки */}
      <div className="container mx-auto px-5 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <Image
            src={logo}
            width={400}
            height={150}
            alt="Клиника ВеликМЕД"
            className="w-[145px] xl:w-[190px] cursor-pointer"
            priority
          />
        </Link>

        {/* Навигация (десктоп) */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map(({ id, url, title }) => (
            <Link
              key={id}
              href={url}
              className="text-[15px] font-semibold text-graphite hover:text-orange transition-colors"
            >
              {title}
            </Link>
          ))}
        </nav>

        {/* Телефон + кнопка записи (десктоп) */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href="tel:89182468877"
            className="flex items-center gap-1.5 text-graphite hover:text-orange transition-colors"
          >
            <PiPhoneFill className="text-[20px] text-orange" />
            <span className="text-[15px] font-bold whitespace-nowrap">
              +7 (918) 246-88-77
            </span>
          </a>
          <ButtonFeed style="bg-orange !px-6 !py-2.5 !text-[14px] !normal-case font-semibold" />
        </div>

        {/* Бургер (мобилка) */}
        <div
          onClick={() => {
            openMobileMenu();
          }}
          className="block lg:hidden"
        >
          <BurgerButton isOpen={isOpen} />
        </div>
      </div>

      <MobileNav
        navLinks={navLinks}
        isOpen={isOpen}
        openMobileMenu={openMobileMenu}
      />
    </header>
  );
}
