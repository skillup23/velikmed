import Link from 'next/link';

const specialists = [
  'Терапевт',
  'Педиатр',
  'Эндокринолог',
  'Гастроэнтеролог',
  'Невролог',
  'Кардиолог',
  'Онколог',
  'Гинеколог',
  'Хирург',
  'Косметолог',
];

export default function UslugiMain() {
  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr] gap-5">
      {/* 1. Приём специалистов (широкая, высокая, белая — главный якорь) */}
      <Link
        href="/uslugi"
        className="group lg:row-span-2 flex flex-col justify-between rounded-3xl border border-border-soft bg-white p-6 sm:p-8 shadow-sm transition-all hover:border-orange/45 hover:shadow-md"
      >
        <div>
          <h4 className="text-[22px] sm:text-[26px] font-bold text-graphite group-hover:text-orange transition-colors">
            Приём специалистов
          </h4>
          <p className="mt-1.5 text-[14px] sm:text-[15px] font-medium text-graphite-muted">
            Консультации взрослых и детских врачей
          </p>

          <ul className="mt-7 grid grid-cols-2 gap-x-5 gap-y-3 text-[15px] sm:text-[16px] font-medium text-graphite">
            {specialists.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-orange shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-4 border-t border-border-soft flex items-center justify-between">
          <span className="text-[14px] font-semibold text-graphite-muted">
            Все направления
          </span>
          <span className="text-[14px] font-bold text-orange group-hover:translate-x-1 transition-transform">
            Перейти →
          </span>
        </div>
      </Link>

      {/* 2. Педиатрия (насыщенный горный зелёный) */}
      <Link
        href="/pediatrics"
        className="group flex flex-col justify-between rounded-3xl border border-sage/60 bg-[#C5DDD0] p-6 sm:p-7 transition-all hover:border-sage-dark hover:shadow-md"
      >
        <div>
          <span className="inline-block rounded-full bg-sage-dark px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white mb-3">
            Для детей
          </span>
          <h4 className="text-[20px] sm:text-[22px] font-bold text-graphite group-hover:text-sage-dark transition-colors">
            Педиатрия
          </h4>
          <ul className="mt-3.5 space-y-2 text-[14px] sm:text-[15px] font-medium text-graphite/90">
            <li>Детский гастроэнтеролог</li>
            <li>Детский невролог</li>
            <li>Справки и вызов на дом</li>
          </ul>
        </div>

        <div className="mt-6 pt-3.5 border-t border-sage-dark/25 flex items-center justify-between">
          <span className="text-[14px] font-bold text-sage-dark">
            Подробнее
          </span>
          <span className="text-[14px] font-bold text-sage-dark group-hover:translate-x-1 transition-transform">
            →
          </span>
        </div>
      </Link>

      {/* 3. Хирургия (тёплый персиково-оранжевый) */}
      <Link
        href="/uslugi"
        className="group flex flex-col justify-between rounded-3xl border border-orange/35 bg-[#FAD7CA] p-6 sm:p-7 transition-all hover:border-orange/60 hover:shadow-md"
      >
        <div>
          <h4 className="text-[20px] sm:text-[22px] font-bold text-graphite group-hover:text-orange transition-colors">
            Хирургия
          </h4>
          <ul className="mt-3.5 space-y-2 text-[14px] sm:text-[15px] font-medium text-graphite/85">
            <li>Малоинвазивная хирургия</li>
            <li>Эстетическая гинекология</li>
          </ul>
        </div>

        <div className="mt-6 pt-3.5 border-t border-orange/25 flex items-center justify-between">
          <span className="text-[14px] font-semibold text-graphite/85">
            Подробнее
          </span>
          <span className="text-[14px] font-bold text-orange group-hover:translate-x-1 transition-transform">
            →
          </span>
        </div>
      </Link>

      {/* 4. Диагностика (плотный шалфей) */}
      <Link
        href="/uslugi"
        className="group flex flex-col justify-between rounded-3xl border border-[#8EA699]/60 bg-[#D6E2DC] p-6 sm:p-7 transition-all hover:border-sage-dark hover:shadow-md"
      >
        <div>
          <h4 className="text-[20px] sm:text-[22px] font-bold text-graphite group-hover:text-sage-dark transition-colors">
            Диагностика
          </h4>
          <ul className="mt-3.5 space-y-2 text-[14px] sm:text-[15px] font-medium text-graphite/85">
            <li>Лаборатория CL</li>
            <li>УЗИ-диагностика</li>
          </ul>
        </div>

        <div className="mt-6 pt-3.5 border-t border-sage-dark/20 flex items-center justify-between">
          <span className="text-[14px] font-semibold text-graphite/85">
            Подробнее
          </span>
          <span className="text-[14px] font-bold text-sage-dark group-hover:translate-x-1 transition-transform">
            →
          </span>
        </div>
      </Link>

      {/* 5. Больничный лист (выразительный тёплый песок) */}
      <Link
        href="/uslugi"
        className="group flex flex-col justify-between rounded-3xl border border-[#C9B38F] bg-[#EADCC5] p-6 sm:p-7 transition-all hover:border-orange/50 hover:shadow-md"
      >
        <div>
          <h4 className="text-[20px] sm:text-[22px] font-bold text-graphite group-hover:text-orange transition-colors leading-snug">
            Больничный лист
          </h4>
          <p className="mt-3 text-[14px] sm:text-[15px] font-medium text-graphite/85">
            Экспертиза временной нетрудоспособности (оформление ЭЛН)
          </p>
        </div>

        <div className="mt-6 pt-3.5 border-t border-[#C9B38F]/80 flex items-center justify-between">
          <span className="text-[14px] font-semibold text-graphite/85">
            Подробнее
          </span>
          <span className="text-[14px] font-bold text-orange group-hover:translate-x-1 transition-transform">
            →
          </span>
        </div>
      </Link>
    </div>
  );
}
