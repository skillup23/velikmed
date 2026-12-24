'use client';

import { useEffect, useRef, useState } from 'react';

const YandexMap = () => {
  const mapRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMapReady, setIsMapReady] = useState(false);
  const scriptLoadedRef = useRef(false);
  const mapInitializedRef = useRef(false);

  // Отслеживаем появление карты в viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        rootMargin: '200px',
        threshold: 0.1,
      },
    );

    const node = mapRef.current;
    if (node) observer.observe(node);

    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  // Загружаем карту только когда она видима
  useEffect(() => {
    if (!isVisible || mapInitializedRef.current) return;

    const initMap = () => {
      if (!mapRef.current || mapInitializedRef.current) return;

      try {
        window.ymaps.ready(() => {
          if (!mapRef.current || mapInitializedRef.current) return;

          mapInitializedRef.current = true;

          const map = new window.ymaps.Map(mapRef.current, {
            center: [45.038153, 39.122856],
            zoom: 16,
            controls: [],
          });

          map.behaviors.disable([
            'scrollZoom',
            'dblClickZoom',
            'rightMouseButtonMagnifier',
            'multiTouch',
          ]);

          map.controls.add('zoomControl', {
            size: 'small',
            position: { right: 12, top: 100 },
          });

          map.controls.add('geolocationControl', {
            position: { right: 12, top: 180 },
          });

          const placemark = new window.ymaps.Placemark(
            [45.038153, 39.122856],
            {
              hintContent: 'ВеликМЕД',
              balloonContent: `
                <div style="padding: 8px; font-family: sans-serif;">
                  <strong>ВеликМЕД</strong><br/>
                  <div>г. Краснодар, ул. Лавочкина, 21</div>
                  <div style="margin-top: 8px;">
                    <a href="https://yandex.ru/maps/org/velikmed/219700175050/"
                       target="_blank"
                       style="color: #e15225; text-decoration: none; font-weight: 600;">
                      Открыть в Яндекс.Картах →
                    </a>
                  </div>
                </div>
              `,
            },
            {
              preset: 'islands#orangeMedicalIcon',
              iconColor: '#e15225',
            },
          );

          map.geoObjects.add(placemark);

          if (window.innerWidth < 768) {
            map.behaviors.disable('drag');
          }

          setIsMapReady(true);
        });
      } catch (error) {
        console.error('Error initializing map:', error);
      }
    };

    const loadMap = () => {
      if (!window.ymaps && !scriptLoadedRef.current) {
        scriptLoadedRef.current = true;

        const script = document.createElement('script');
        script.src =
          'https://api-maps.yandex.ru/2.1/?apikey=82d6ee1a-17d2-4939-b863-509822c2c026&lang=ru_RU&load=Map,Placemark,control.ZoomControl,control.GeolocationControl';
        script.async = true;
        script.defer = true;

        script.onload = () => {
          initMap();
          script.onload = null;
          script.onerror = null;
        };

        script.onerror = (error) => {
          console.error('Failed to load Yandex Maps:', error);
          script.onload = null;
          script.onerror = null;
        };

        document.head.appendChild(script);
      } else if (window.ymaps) {
        initMap();
      }
    };

    const timeoutId = setTimeout(loadMap, 300);
    return () => clearTimeout(timeoutId);
  }, [isVisible]);

  return (
    <div
      ref={mapRef}
      className="relative h-[380px] sm:h-[420px] w-full overflow-hidden rounded-3xl border border-border-soft bg-[#F5F2EC]"
    >
      {!isMapReady && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange border-t-transparent" />
          <div className="text-[14px] font-medium text-graphite-muted">
            Загрузка карты...
            <br />
            <span className="text-[12px]">г. Краснодар, ул. Лавочкина, 21</span>
          </div>
          <a
            href="https://yandex.ru/maps/org/velikmed/219700175050/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center rounded-xl bg-orange px-4 py-2 text-[14px] font-semibold text-white hover:bg-orange-dark transition-colors"
          >
            Открыть в Яндекс.Картах
          </a>
        </div>
      )}
    </div>
  );
};

export default YandexMap;
