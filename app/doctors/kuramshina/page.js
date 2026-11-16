import ButtonFeed from '@/app/components/ButtonFeed';
import foto from '@/public/img/main/doctors/kuramshina.jpg';
import Image from 'next/image';

export const metadata = {
  title: 'Курамшина Оксана Викторовна - врач-педиатор | Клиника Великмед',
  description:
    'Курамшина Оксана Викторовна - врач-педиатр в клинике Великмед. Диагностика и лечение заболеваний у детей. Запись на консультацию врача-педиатра.',
  keywords:
    'Курамшина Оксана Викторовна, врач-педиатр, диагностика, лечение, Великмед, консультация врача-педиатра',

  // Open Graph (для ВКонтакте, Facebook)
  openGraph: {
    title: 'Курамшина Оксана Викторовна - врач-педиатр | Клиника Великмед',
    description: 'Врач-педиатр. Диагностика и лечение заболеваний у детей.',
    type: 'profile',
    url: 'https://velikmed.ru/doctors/kuramshina',
    siteName: 'Клиника Великмед',
    locale: 'ru_RU',
    images: [
      {
        url: 'https://velikmed.ru/img/main/doctors/kuramshina.jpg', // Специальное изображение для соцсетей
        width: 500,
        height: 500,
        alt: 'Курамшина Оксана Викторовна - врач-педиатр',
      },
    ],
  },

  // Для Яндекса - индексация
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
    yandex: {
      index: true,
      follow: true,
    },
  },
};

export default function Kuramshina() {
  return (
    <main>
      {/* Структурированные данные для Яндекс и Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            // Для Google
            {
              '@context': 'https://schema.org',
              '@type': 'MedicalBusiness',
              name: 'Клиника Великмед',
              medicalSpecialty: 'Гастроэнтерология',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Краснодар',
                streetAddress: 'ул. Лавочкина, д. 21',
              },
              telephone: '+7 (918) 246-88-77',
              url: 'https://velikmed.ru',
              priceRange: '₽₽',
            },
            // Для Яндекс
            {
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Курамшина Оксана Викторовна',
              jobTitle: 'врач-педиатр',
              description:
                'Врач-педиатр в клинике Великмед. Специалист по диагностике и лечению заболеваний у детей.',
              worksFor: {
                '@type': 'MedicalOrganization',
                name: 'Клиника Великмед',
              },
              knowsAbout: [
                'УЗИ',
                'Заболевания органов брюшной полости',
                'Заболевания сердца',
                'Заболевания легких',
                'Заболевания костей',
                'Педиатрия',
              ],
              experienceYears: '21',
              image: 'https://velikmed.ru/img/main/doctors/kuramshina.jpg',
            },
          ]),
        }}
      />

      <section className="section">
        <div className="container mx-auto px-5">
          <div className="mb-14 flex flex-col sm:flex-row border-orange border-0 rounded-xl gap-12">
            <Image
              src={foto}
              width={320}
              height={320}
              alt="Курамшина Оксана Викторовна - врач-педиатр клиники Великмед"
              title="Курамшина Оксана Викторовна, врач-педиатр"
              loading="lazy"
              quality={80}
              className="mx-auto sm:mx-0"
            />
            <div className="flex flex-col gap-4">
              <h1 className="font-display text-3xl text-orange">
                Курамшина Оксана Викторовна
              </h1>
              <p className="text-lg">врач-педиатр</p>
              <p className="mb-8 text-lg">стаж 21 год</p>

              <ButtonFeed style={'bg-orange mt-auto'} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
