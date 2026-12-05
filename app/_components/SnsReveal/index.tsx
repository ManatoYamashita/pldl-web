'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';

type Props = {
  children: React.ReactNode;
};

const TARGETS = '[data-sns-heading], [data-sns-text], [data-sns-photo], [data-sns-cta]';

export default function SnsReveal({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const headings = el.querySelectorAll<HTMLElement>('[data-sns-heading]');
      const text = el.querySelector<HTMLElement>('[data-sns-text]');
      const photos = el.querySelectorAll<HTMLElement>('[data-sns-photo]');
      const cta = el.querySelector<HTMLElement>('[data-sns-cta]');

      gsap.set(headings, { y: 30, opacity: 0 });
      if (text) gsap.set(text, { y: 30, opacity: 0 });
      gsap.set(photos, { y: 50, scale: 0.6, opacity: 0 });
      if (cta) gsap.set(cta, { y: 20, opacity: 0 });

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();

          const tl = gsap.timeline();
          tl.to(headings, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', stagger: 0.1 }, 0);
          if (text) tl.to(text, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.2);
          // 写真は弾むように順に飛び出させる。終わったら transform を外し、CSS のホバーの動きに戻す
          tl.to(
            photos,
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: 'back.out(1.8)',
              stagger: 0.09,
              clearProps: 'transform',
            },
            0.25,
          );
          if (cta) tl.to(cta, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 0.6);
        },
        { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
      );

      observer.observe(el);

      return () => {
        observer.disconnect();
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      el.querySelectorAll<HTMLElement>(TARGETS).forEach((target) => {
        target.style.opacity = '1';
        target.style.transform = 'none';
      });
    });

    return () => mm.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
