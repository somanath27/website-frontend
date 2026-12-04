'use client';

import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { CheckCircle, IndianRupee, Headset } from 'lucide-react';

const stats = [
  { key: 'customers', value: 10000 },
  { key: 'services', value: 8500 },
  { key: 'years', value: 5 },
];

const whyUs = [
  { icon: CheckCircle, key: 'technicians' },
  { icon: IndianRupee, key: 'pricing' },
  { icon: Headset, key: 'support' },
];

const testimonials = [
  { key: 'rahul', name: 'Rahul S.' },
  { key: 'pooja', name: 'Pooja M.' },
  { key: 'amit', name: 'Amit K.' },
];

const faqs = ['howOften', 'genuineFilters', 'warranty'];

export default function AboutPage() {
  const t = useTranslations('aboutPage');
  const [counterValues, setCounterValues] = useState(stats.map(() => 0));

  useEffect(() => {
    const intervals: ReturnType<typeof setInterval>[] = [];

    stats.forEach((stat, index) => {
      const interval = setInterval(() => {
        setCounterValues((prev) => {
          const updated = [...prev];
          const current = updated[index] ?? 0;

          if (current < stat.value) {
            updated[index] = Math.min(
              stat.value,
              current + Math.ceil(stat.value / 60)
            );
          }

          return updated;
        });
      }, 25);

      intervals.push(interval);
    });

    return () => {
      intervals.forEach(clearInterval);
    };
  }, []);

  return (
    <main className="mx-auto mt-20 max-w-7xl px-4 text-[#101010]">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mb-20 flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-24 text-center text-white shadow-xl"
      >
        <h1 className="mb-4 text-4xl font-extrabold md:text-5xl">
          {t('hero.title')}
        </h1>
        <p className="max-w-3xl text-lg md:text-xl">{t('hero.description')}</p>
        <Link
          href="/booking"
          className="mt-8 inline-block rounded-lg bg-white/10 px-8 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/20"
        >
          {t('hero.bookService')}
        </Link>
        <Image
          src="/assets/images/hero-water.svg"
          alt="Splash background"
          fill
          className="pointer-events-none absolute inset-0 -z-10 object-cover opacity-10"
        />
      </motion.section>

      {/* Mission */}
      <section className="mb-20 flex flex-col items-center gap-12 md:flex-row">
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Image
            src="/assets/images/mission.jpg"
            alt={t('mission.imageAlt')}
            width={640}
            height={426}
            className="rounded-2xl shadow-lg"
          />
        </motion.div>
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-4 text-3xl font-bold">{t('mission.title')}</h2>
          <p className="leading-relaxed text-gray-700">
            {t('mission.paragraph1')}
          </p>
          <p className="mt-4 leading-relaxed text-gray-700">
            {t('mission.paragraph2')}
          </p>
          <p className="mt-4 leading-relaxed text-gray-700">
            {t('mission.paragraph3')}
          </p>
        </motion.div>
      </section>

      {/* Counters */}
      <section className="mb-20">
        <h2 className="mb-10 text-center text-3xl font-bold">
          {t('impact.title')}
        </h2>
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.key}
              className="rounded-xl bg-white p-8 shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-4xl font-extrabold text-blue-600">
                {(counterValues[i] ?? 0).toLocaleString()}+
              </p>
              <p className="mt-2 text-gray-600">{t(`impact.${stat.key}`)}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mb-20">
        <h2 className="mb-10 text-center text-3xl font-bold">
          {t('whyUs.title')}
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {whyUs.map(({ icon: Icon, key }) => (
            <div
              key={key}
              className="flex flex-col items-center rounded-xl bg-white p-8 text-center shadow transition hover:shadow-md"
            >
              <Icon className="mb-4 h-10 w-10 text-blue-600" />
              <h3 className="mb-2 text-lg font-semibold">
                {t(`whyUs.${key}.title`)}
              </h3>
              <p className="text-gray-600">{t(`whyUs.${key}.description`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mb-20">
        <h2 className="mb-10 text-center text-3xl font-bold">
          {t('testimonials.title')}
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map(({ key, name }) => (
            <blockquote
              key={key}
              className="rounded-xl bg-white p-8 shadow-md transition hover:shadow-lg"
            >
              <p className="mb-4 italic text-gray-700">
                “{t(`testimonials.${key}`)}”
              </p>
              <footer className="text-right text-sm font-semibold">
                – {name}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="mb-10 text-center text-3xl font-bold">
          {t('faq.title')}
        </h2>
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((key) => (
            <details key={key} className="group rounded-lg bg-white p-6 shadow">
              <summary className="cursor-pointer list-none text-lg font-medium text-blue-600 transition group-open:text-blue-800">
                {t(`faq.${key}.question`)}
              </summary>
              <p className="mt-3 text-gray-700">{t(`faq.${key}.answer`)}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mb-24 max-w-4xl rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-12 text-center text-white shadow-lg">
        <h2 className="mb-4 text-3xl font-bold">{t('cta.title')}</h2>
        <p className="mb-8 text-lg">{t('cta.description')}</p>
        <Link
          href="/booking"
          className="inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-gray-100"
        >
          {t('cta.bookNow')}
        </Link>
      </section>
    </main>
  );
}
