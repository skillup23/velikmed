import bannerMain from "@/public/img/main/bannerMain3.png";
import bannerMainFon from "@/public/img/main/bannerMainFon.svg";
import bannerMainFonMob from "@/public/img/main/bannerMainFonMob2.svg";
import yandexGood from "@/public/img/main/yandexGood.webp";

import Image from "next/image";
import Link from "next/link";

import { activeSales, clinicNews } from "@/public/data/data";
import ButtonFeed from "./components/ButtonFeed";
import ClinicGallery from "./components/ClinicGallery";
import Doctors from "./components/Doctors";
import Heading from "./components/Heading";
import Princips from "./components/Princips";
import SliderFeedback from "./components/SliderFeedback";
import UslugiMain from "./components/UslugiMain";
import YandexMap2 from "./components/YandexMap2";

export default function Home() {
  return (
    <main className="w-full">
      {/* ----------------- Первый экран ----------------------- */}
      <section className="pt-6 sm:pt-10">
        <div className="container mx-auto px-5">
          <div className="relative overflow-hidden rounded-3xl border border-border-soft bg-orange-light py-6 pl-6 pr-0 sm:py-10 sm:pl-10 lg:py-12 lg:pl-12 flex flex-col sm:flex-row items-center justify-between gap-8">
            {/* Левая часть: текст и кнопки */}
            <div className="relative z-10 sm:w-1/2">
              <span className="mb-4 inline-flex items-center rounded-full bg-brand-soft/60 px-3.5 py-1 text-[12px] sm:text-[13px] font-semibold text-orange">
                Семейная клиника в Краснодаре
              </span>

              <h1 className="font-display font-extrabold text-graphite text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.1] tracking-tight">
                Клиника ВеликМЕД
              </h1>

              <p className="mt-4 mb-7 sm:mb-9 text-[15px] sm:text-[17px] leading-relaxed font-medium text-graphite-muted">
                современная клиника доктора Великжаниной
                <br className="hidden sm:block" /> для заботы о вашем здоровье
              </p>

              <div className="flex flex-wrap gap-3">
                <ButtonFeed style="bg-orange !px-7 !py-3 !text-[15px] !normal-case font-semibold" />
                <Link
                  href="/uslugi"
                  className="inline-flex items-center justify-center rounded-xl border border-border-soft bg-cream px-6 py-3 text-[15px] font-semibold text-graphite hover:border-sage hover:text-sage-dark transition-colors"
                >
                  Все услуги
                </Link>
              </div>
            </div>

            {/* Правая часть: фото основательницы */}
            <div className="relative z-10 sm:w-1/2 flex justify-center sm:justify-end">
              <Image
                src={bannerMain}
                width="auto"
                height="auto"
                alt="Елена Анатольевна Великжанина — основатель клиники ВеликМЕД"
                className="w-[280px] sm:w-[380px] lg:w-[420px] -mb-6 sm:-mb-10 lg:-mb-12 rounded-2xl"
                priority
              />
            </div>

            {/* Фирменные SVG-круги (мягкий фон) */}
            <Image
              src={bannerMainFon}
              width="auto"
              height="auto"
              alt=""
              className="hidden sm:block absolute right-0 bottom-0 opacity-50 pointer-events-none"
            />
            <Image
              src={bannerMainFonMob}
              width="auto"
              height="auto"
              alt=""
              className="sm:hidden absolute right-0 bottom-0 w-full opacity-50 pointer-events-none rounded-3xl"
            />
          </div>
        </div>
      </section>

      {/* ----------------- Услуги ----------------------- */}
      <section className="section" id="uslugi">
        <div className="container mx-auto px-5">
          <Heading>Услуги</Heading>
          <UslugiMain />

          {/* Баннер: Вызов педиатра на дом */}
          <div className="mt-5 overflow-hidden rounded-3xl border border-sage/60 bg-[#C5DDD0] flex flex-col md:flex-row items-stretch justify-between">
            {/* Левая часть: текст и кнопки */}
            <div className="p-6 sm:p-8 lg:p-10 md:w-[58%] flex flex-col justify-center">
              <span className="mb-3 inline-flex w-fit items-center rounded-full bg-sage-dark px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                Забота без лишнего стресса
              </span>

              <h3 className="font-display text-[24px] sm:text-[32px] font-extrabold leading-tight text-graphite">
                Вызов педиатра на дом
              </h3>

              <p className="mt-3 max-w-xl text-[14px] sm:text-[16px] font-medium leading-relaxed text-graphite/85">
                Если у ребёнка температура или его сложно привезти в клинику —
                врач приедет к вам домой. Осмотрит, даст рекомендации и при
                необходимости оформит больничный лист или справку.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="tel:89182468877"
                  className="inline-flex items-center justify-center rounded-xl bg-sage-dark px-6 py-3 text-[15px] font-semibold text-white hover:bg-sage transition-colors"
                >
                  Вызвать врача
                </a>
                <Link
                  href="/pediatrics"
                  className="inline-flex items-center justify-center rounded-xl border border-sage-dark/30 bg-white/80 px-5 py-3 text-[15px] font-semibold text-sage-dark hover:bg-white transition-colors"
                >
                  Подробнее о педиатрии →
                </Link>
              </div>
            </div>

            {/* Правая часть: фото / ИИ-иллюстрация с пометкой */}
            <div className="relative md:w-[42%] min-h-[220px] sm:min-h-[260px] bg-sage/20">
              <Image
                src="/img/main/pediatr-home.jpg"
                alt="Педиатр на дом в Краснодаре"
                fill
                className="object-cover object-center"
              />
              <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-graphite-muted shadow-sm backdrop-blur-sm">
                Иллюстрация, созданная ИИ
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- Наши принципы ----------------------- */}
      <section className="section">
        <div className="container mx-auto px-5">
          <Heading>Наши принципы</Heading>
          <Princips />
        </div>
      </section>

      {/* ----------------- Наши специалисты ----------------------- */}
      <section className="section" id="doctors">
        <div className="container mx-auto px-5">
          <Heading>Наши специалисты</Heading>
          <Doctors />
        </div>
      </section>

      {/* ----------------- О Клинике ----------------------- */}
      <section className="section" id="oklinike">
        <div className="container mx-auto px-5">
          <div className="overflow-hidden rounded-3xl bg-sage-dark p-6 sm:p-10 lg:p-12 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-8 lg:gap-12 items-center">
              {/* Левая часть: описание, чипы и цифры */}
              <div>
                <h2 className="font-display font-bold text-[28px] sm:text-[42px] leading-tight text-white">
                  Клиника ВеликМЕД
                  <br />в Краснодаре
                </h2>

                <p className="mt-4 max-w-2xl text-[15px] sm:text-[17px] font-medium leading-relaxed text-white/85">
                  Современная семейная клиника доктора Великжаниной. Принимаем
                  взрослых и детей на основе доказательной медицины — без лишних
                  назначений и с вниманием к каждому пациенту.
                </p>

                {/* Чипы направлений и лабораторий-партнёров */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {[
                    "Лаборатория ИНВИТРО",
                    "Лаборатория CL",
                    "Педиатрия и вызов на дом",
                    "УЗИ-диагностика",
                    "Малоинвазивная хирургия",
                    "Больничный лист (ЭЛН)",
                  ].map((label) => (
                    <span
                      key={label}
                      className="rounded-full border border-white/35 bg-white/10 px-4 py-1.5 text-[13px] sm:text-[14px] font-medium text-white backdrop-blur-sm"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {/* 4 карточки с цифрами */}
                <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-4">
                  <div className="rounded-2xl border border-white/25 bg-white/10 p-5 sm:p-6">
                    <div className="font-display text-[32px] sm:text-[42px] font-extrabold leading-none">
                      25
                    </div>
                    <div className="mt-2 text-[13px] sm:text-[14px] font-medium text-white/85">
                      врачей и специалистов
                    </div>
                  </div>

                  <a
                    href="https://prodoctorov.ru/krasnodar/lpu/105329-klinika-velikmed/otzivi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-white/25 bg-white/10 p-5 sm:p-6 transition-colors hover:bg-white/20"
                  >
                    <div className="font-display text-[32px] sm:text-[42px] font-extrabold leading-none">
                      5,0
                    </div>
                    <div className="mt-2 text-[13px] sm:text-[14px] font-medium text-white/85">
                      рейтинг · 400+ отзывов
                      <br />
                      на ПроДокторов →
                    </div>
                  </a>

                  <a
                    href="https://yandex.ru/maps/-/CParJR~r"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-white/25 bg-white/10 p-5 sm:p-6 transition-colors hover:bg-white/20"
                  >
                    <div className="font-display text-[32px] sm:text-[42px] font-extrabold leading-none">
                      4,8
                    </div>
                    <div className="mt-2 text-[13px] sm:text-[14px] font-medium text-white/85">
                      оценка в Яндексе ·
                      <br />
                      Хорошее место 2026 →
                    </div>
                  </a>

                  <div className="rounded-2xl border border-white/25 bg-white/10 p-5 sm:p-6">
                    <div className="font-display text-[32px] sm:text-[42px] font-extrabold leading-none">
                      2
                    </div>
                    <div className="mt-2 text-[13px] sm:text-[14px] font-medium text-white/85">
                      лаборатории-партнёра:
                      <br />
                      ИНВИТРО и CL
                    </div>
                  </div>
                </div>
              </div>

              {/* Правая часть: плашка Яндекс Хорошее место + виртуальный тур */}
              <div className="flex flex-col items-center gap-4 mt-auto">
                <a
                  href="https://yandex.ru/maps/-/CParJR~r"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl shadow-lg transition-transform hover:scale-[1.02]"
                >
                  <Image
                    src={yandexGood}
                    width={500}
                    height={500}
                    alt="Хорошее Место 2026 по мнению Яндекс"
                    loading="lazy"
                    quality={85}
                    className="w-full max-w-[280px] sm:max-w-[300px] h-auto rounded-2xl"
                  />
                </a>

                <a
                  href="https://yandex.ru/maps/-/CLB3MVpN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full max-w-[300px] items-center justify-center rounded-xl bg-orange px-5 py-3 text-[14px] sm:text-[15px] font-semibold text-white transition-colors hover:bg-orange-dark"
                >
                  Виртуальный тур по клинике →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- Акции (скрыты, если activeSales пуст) ----------------------- */}
      {activeSales.length > 0 && (
        <section className="section" id="sales">
          <div className="container mx-auto px-5">
            <Heading>Акции</Heading>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {activeSales.map(({ id, title, href, image }) => (
                <li key={id}>
                  <Link
                    href={href}
                    target="_blank"
                    prefetch={false}
                    className="block overflow-hidden rounded-3xl border border-border-soft bg-white shadow-sm transition-all hover:border-orange/45 hover:shadow-md"
                  >
                    <Image
                      src={image}
                      width={600}
                      height={800}
                      alt={title}
                      loading="lazy"
                      quality={75}
                      className="w-full h-auto"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ----------------- Жизнь клиники и статьи ----------------------- */}
      {clinicNews.length > 0 && (
        <section className="section" id="news">
          <div className="container mx-auto px-5">
            <Heading>Жизнь клиники и статьи</Heading>

            <div
              className={`mt-6 grid grid-cols-1 gap-5 ${
                clinicNews.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"
              }`}
            >
              {clinicNews.map(
                ({ id, tag, title, excerpt, image, alt, href }) => (
                  <Link
                    key={id}
                    href={href}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-border-soft bg-white shadow-sm transition-all hover:border-orange/45 hover:shadow-md"
                  >
                    <div className="relative h-[220px] sm:h-[250px] w-full overflow-hidden bg-[#F5F2EC]">
                      <Image
                        src={image}
                        alt={alt}
                        fill
                        loading="lazy"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <span className="inline-flex w-fit items-center rounded-full bg-brand-soft/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange">
                        {tag}
                      </span>

                      <h4 className="mt-3 text-[18px] sm:text-[20px] font-bold leading-snug text-graphite group-hover:text-orange transition-colors">
                        {title}
                      </h4>

                      <p className="mt-2.5 text-[14px] sm:text-[15px] leading-relaxed text-graphite-muted">
                        {excerpt}
                      </p>

                      <div className="mt-auto pt-5 flex items-center justify-between border-t border-border-soft/70">
                        <span className="text-[14px] font-bold text-orange group-hover:translate-x-1 transition-transform">
                          Читать статью →
                        </span>
                      </div>
                    </div>
                  </Link>
                ),
              )}
            </div>

            <ClinicGallery />
          </div>
        </section>
      )}

      {/* ----------------- Отзывы ----------------------- */}
      <section className="section">
        <div className="container mx-auto px-5">
          <Heading>Отзывы</Heading>
          <SliderFeedback />
        </div>
      </section>

      {/* ----------------- Контакты ----------------------- */}
      <section className="section" id="contacts">
        <div className="container mx-auto px-5 mb-20">
          <Heading>Контакты</Heading>

          <div className="mt-6 overflow-hidden rounded-3xl border border-border-soft bg-white p-5 sm:p-7 lg:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-8 items-stretch">
            {/* Левая часть: контактные данные */}
            <div className="flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-wider text-graphite-muted">
                    Телефон
                  </p>
                  <a
                    href="tel:89182468877"
                    className="mt-1 inline-block text-[20px] sm:text-[24px] font-extrabold text-graphite hover:text-orange transition-colors"
                  >
                    +7 (918) 246-88-77
                  </a>
                </div>

                <div>
                  <p className="text-[12px] font-bold uppercase tracking-wider text-graphite-muted">
                    Email
                  </p>
                  <a
                    href="mailto:info@velikmed.ru"
                    className="mt-1 inline-block text-[18px] sm:text-[20px] font-bold text-graphite hover:text-orange transition-colors"
                  >
                    info@velikmed.ru
                  </a>
                </div>

                <div>
                  <p className="text-[12px] font-bold uppercase tracking-wider text-graphite-muted">
                    Адрес
                  </p>
                  <p className="mt-1 text-[18px] sm:text-[20px] font-bold leading-snug text-graphite">
                    г. Краснодар, ул. Лавочкина, 21
                  </p>
                </div>

                <div>
                  <p className="text-[12px] font-bold uppercase tracking-wider text-graphite-muted">
                    Время работы
                  </p>
                  <p className="mt-1 text-[16px] sm:text-[18px] font-semibold leading-relaxed text-graphite">
                    пн–пт: 8:00 – 19:00
                    <br />
                    сб, вс: 9:00 – 15:00
                  </p>
                </div>
              </div>

              {/* Кнопки действий */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:89182468877"
                  className="inline-flex items-center justify-center rounded-xl bg-orange px-6 py-3 text-[15px] font-semibold text-white hover:bg-orange-dark transition-colors"
                >
                  Позвонить
                </a>
                <a
                  href="https://yandex.ru/maps/35/krasnodar/?from=api-maps&ll=39.122856%2C45.038153&mode=routes&origin=jsapi_2_1_79&rtext=~45.038153%2C39.122856&rtt=auto&ruri=~&utm_source=jsapi&z=16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-border-soft bg-cream px-5 py-3 text-[15px] font-semibold text-graphite hover:border-sage hover:text-sage-dark transition-colors"
                >
                  Маршрут на карте →
                </a>
              </div>
            </div>

            {/* Правая часть: карта */}
            <div className="min-h-[340px] sm:min-h-[400px] overflow-hidden rounded-2xl border border-border-soft">
              <YandexMap2 />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
