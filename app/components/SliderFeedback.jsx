'use client';

import { useRef } from 'react';
import { PiArrowLeftBold, PiArrowRightBold, PiStarFill } from 'react-icons/pi';

const reviews = [
  {
    id: 1,
    author: 'Емильянова Екатерина',
    date: '06.09.2025',
    text: `Отличное отношение к пациентам со стороны врачей и со стороны администраторов. Стоимость услуг приемлемая. Результаты анализов быстро готовятся.

Отдельную благодарность хочу выразить Елене Анатольевне. Врач от Бога, доброжелательная, внимательная, грамотная.`,
  },
  {
    id: 2,
    author: 'Филякова Маргарита',
    date: '16.09.2025',
    text: `Хочу выразить огромную благодарность коллективу клиники «ВеликМед» за профессионализм, внимание к пациентам и высокий уровень обслуживания!

Я обратилась сюда впервые несколько месяцев назад с проблемами со здоровьем, и уже после первого приема поняла, что попала в надежные руки. Врачи внимательно выслушали меня, провели тщательное обследование и предложили оптимальный план лечения.

Особую признательность хочу выразить моему лечащему врачу Иванову Сергею Петровичу – он не только помог мне справиться с заболеванием, но и всегда поддерживал морально, что очень важно в процессе выздоровления. Отдельного упоминания заслуживает атмосфера в самой клинике. Здесь чувствуешь себя комфортно и спокойно, персонал вежлив и готов помочь в любой ситуации. Оборудование современное, а чистота и порядок радуют глаз. Теперь я рекомендую клинику «ВеликМед» всем своим знакомым и близким. Спасибо вам за вашу работу и заботу о пациентах!`,
  },
  {
    id: 3,
    author: 'Котлярова Елена',
    date: '17.09.2025',
    text: `Сдавала кровь на гормоны, очень вежливый персонал, без ожидания оформили необходимые документы.

Чистое и комфортное помещение. Всё прошло быстро и аккуратно. Также проходили обследование УЗИ с дочкой, всё отлично. Рекомендую.`,
  },
  {
    id: 4,
    author: 'Пациент +7 938 53XXXXX',
    date: '20.09.2025',
    text: `Знала, что у нас во дворе открылась клиника «Великмед», но как-то сомневалась зайти, есть уже часто посещаемые клиники, но дальше от дома.

Ситуация требовала быстрого решения проблемы, желательно сейчас. Зашла спросить, есть ли время на сегодня, меня сразу же записали на прием в ближайший час. Проблему решили сразу же, дали много полезных рекомендаций, прием был комфортным и информативным. Планирую и дальше посещать эту клинику.

Рекомендую к обследованиям по УЗИ и гинекологии. Других врачей пока не приходилось посещать в данной клинике. Также объяснили, что прикрепляют к клинике по СНИЛС, и все данные есть онлайн в личном кабинете «Медточки».`,
  },
  {
    id: 5,
    author: 'Пациент +7 961 58XXXXX',
    date: '18.09.2025',
    text: `Понравились чистота и вежливость персонала. Прихожу как к себе домой, а не в больницу, очень уютно. Администратор Ирина очень вежливая и добрая девушка.

Расположение больницы относительно хорошо, я добираюсь с ГМР. Сдавала много раз кровь, Наталья — профессионал своего дела, спасибо большое.`,
  },
];

export default function SliderFeedback() {
  const scrollRef = useRef(null);

  const scrollByAmount = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 380,
      behavior: 'smooth',
    });
  };

  return (
    <div className="mt-6">
      {/* Верхняя панель: ссылки на площадки + стрелки */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 text-[13px] sm:text-[14px] font-semibold">
          <a
            href="https://prodoctorov.ru/krasnodar/lpu/105329-klinika-velikmed/otzivi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-orange/30 bg-white px-4 py-1.5 text-orange hover:bg-orange hover:text-white transition-colors"
          >
            ПроДокторов · 5,0 →
          </a>
          <a
            href="https://yandex.ru/maps/-/CParJR~r"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-sage/35 bg-white px-4 py-1.5 text-sage-dark hover:bg-sage-dark hover:text-white transition-colors"
          >
            Яндекс Карты · 4,8 →
          </a>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Предыдущие отзывы"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-soft bg-white text-graphite hover:border-orange hover:text-orange transition-colors cursor-pointer"
          >
            <PiArrowLeftBold className="text-[16px]" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Следующие отзывы"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-soft bg-white text-graphite hover:border-orange hover:text-orange transition-colors cursor-pointer"
          >
            <PiArrowRightBold className="text-[16px]" />
          </button>
        </div>
      </div>

      {/* Горизонтальная лента отзывов */}
      <div
        ref={scrollRef}
        className="doctors-scroll flex gap-5 overflow-x-auto pb-5 snap-x snap-mandatory scroll-smooth"
      >
        {reviews.map(({ id, author, date, text }) => (
          <article
            key={id}
            className="snap-start shrink-0 w-[300px] sm:w-[370px] flex flex-col justify-between rounded-3xl border border-border-soft bg-white p-6 shadow-sm"
          >
            <div>
              {/* Шапка карточки: автор + звёзды */}
              <div className="flex items-start justify-between gap-3">
                <h5 className="text-[16px] font-bold leading-snug text-graphite">
                  {author}
                </h5>
                <div className="flex items-center gap-0.5 text-orange shrink-0 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <PiStarFill key={i} className="text-[14px]" />
                  ))}
                </div>
              </div>

              {/* Текст отзыва */}
              <p className="mt-4 max-h-[210px] overflow-y-auto pr-1 text-[14px] sm:text-[15px] leading-relaxed text-graphite-muted whitespace-pre-line">
                {text}
              </p>
            </div>

            {/* Дата */}
            <div className="mt-5 pt-3.5 border-t border-border-soft/70 flex items-center justify-between text-[13px] font-medium text-graphite-muted">
              <span>{date}</span>
              <span className="text-[12px] font-semibold text-sage-dark">
                Проверенный отзыв
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
