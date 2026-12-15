'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, domAnimation, LazyMotion, m, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  Coins,
  GraduationCap,
  ShieldCheck,
  UsersRound,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1] as const
const WRAP = 'mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'

/* ------------------------------ Reusable Primitives ------------------------------ */

export function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className='mb-4 flex items-center gap-3 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] font-normal tracking-[0.2em] uppercase text-[#77716E] sm:text-[12px]'>
      <span className='text-[#FF4829]'>{number}</span>
      <span aria-hidden className='h-px w-7 bg-[#E3DED5]' />
      <span>{label}</span>
    </div>
  )
}

export function SectionHeading({
  id,
  children,
  showUnderline = false,
}: {
  id: string
  children: React.ReactNode
  showUnderline?: boolean
}) {
  const reduce = useReducedMotion()

  return (
    <div>
      <m.h2
        id={id}
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: EASE }}
        className='font-[family-name:var(--font-playfair)] text-[32px] leading-[1.08] font-bold tracking-[-0.02em] text-[#171412] sm:text-[42px] lg:text-[54px]'
      >
        {children}
      </m.h2>
      {showUnderline && (
        <m.div
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
          className='mt-5 h-[2px] w-14 origin-left bg-[#FF4829]'
        />
      )}
    </div>
  )
}

/* ------------------------------ 01 — About Me ------------------------------ */

function AnimatedYearsCounter() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => `${Math.round(v)}+`)
  const [display, setDisplay] = useState('20+')

  useEffect(() => {
    if (reduce) {
      setDisplay('20+')
      return
    }
    if (!inView) return
    count.set(0)
    const controls = animate(count, 20, { duration: 1.1, ease: EASE })
    const unsub = rounded.on('change', (v) => setDisplay(v))
    return () => {
      controls.stop()
      unsub()
    }
  }, [inView, reduce, count, rounded])

  return (
    <div ref={ref} className='mt-8 flex items-baseline gap-4'>
      <span className='font-[family-name:var(--font-inter)] text-[56px] leading-none font-black tracking-[-0.04em] text-[#171412] sm:text-[68px]'>
        {display}
      </span>
      <span className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.2em] uppercase text-[#77716E]'>
        YEARS OF SERVICE
      </span>
    </div>
  )
}

export function AboutSection() {
  const reduce = useReducedMotion()

  return (
    <section
      id='about'
      aria-labelledby='about-heading'
      className='border-t border-[#E3DED5] bg-[#F6F4F0] py-12 font-[family-name:var(--font-figtree)] lg:py-16'
    >
      <div className={WRAP}>
        <SectionLabel number='01' label='ABOUT ME' />
        <div className='grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12'>
          <div className='lg:col-span-5'>
            <m.h2
              id='about-heading'
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: EASE }}
              className='font-[family-name:var(--font-playfair)] text-[34px] leading-[1.06] font-bold tracking-[-0.02em] sm:text-[44px] lg:text-[54px]'
            >
              <span className='block text-[#171412]'>Two Decades.</span>
              <span className='block text-[#FF4829]'>One Commitment.</span>
            </m.h2>
            <m.div
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
              className='mt-5 h-[2px] w-14 origin-left bg-[#FF4829]'
            />
            <AnimatedYearsCounter />
          </div>

          <m.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className='rounded-2xl border border-[#E3DED5] bg-[#FBF9F5] p-6 shadow-[0_8px_28px_-14px_rgba(23,20,18,0.08)] sm:p-8 lg:col-span-7 lg:p-10'
          >
            <span
              aria-hidden
              className='block font-[family-name:var(--font-playfair)] text-[48px] leading-none font-bold text-[#FF4829]'
            >
              &ldquo;
            </span>
            <h3 className='mt-2 font-[family-name:var(--font-playfair)] text-[22px] leading-[1.25] font-bold text-[#171412] sm:text-[26px]'>
              Protecting lives today. Preparing for tomorrow.
            </h3>
            <div className='mt-4 space-y-4 text-[16px] leading-[1.7] text-[#77716E] lg:text-[17px]'>
              <p className='font-medium text-[#171412]'>
                Muhammad Khalid has dedicated more than 20 years of professional service to the life insurance industry
                at EFU Life Assurance Ltd.
              </p>
              <p>
                Throughout two decades of service, his work has centred on helping individuals and families understand
                life insurance and long-term financial protection with clarity and care.
              </p>
            </div>
            <div className='mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E3DED5] pt-4 text-[13px]'>
              <span className='font-semibold text-[#171412]'>Muhammad Khalid</span>
              <span aria-hidden className='text-[#FF4829]'>
                ·
              </span>
              <span className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.12em] uppercase text-[#77716E]'>
                EFU Life Assurance Ltd.
              </span>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ 02 — Professional Experience ------------------------------ */

const FOCUS_AREAS = [
  {
    title: 'Life Insurance',
    description: 'Helping individuals understand life insurance options tailored to personal responsibilities.',
  },
  {
    title: 'Family Protection',
    description: 'Supporting households in planning financial continuity for the people who depend on them.',
  },
  {
    title: 'Long-term Financial Planning',
    description: 'Encouraging thoughtful, long-horizon preparation for future milestones and retirement.',
  },
]

export function ExperienceSection() {
  const reduce = useReducedMotion()

  return (
    <section
      id='experience'
      aria-labelledby='experience-heading'
      className='border-t border-[#E3DED5] bg-[#F1EEE7] py-12 font-[family-name:var(--font-figtree)] lg:py-16'
    >
      <div className={WRAP}>
        <SectionLabel number='02' label='PROFESSIONAL EXPERIENCE' />
        <div className='mb-8 max-w-2xl'>
          <SectionHeading id='experience-heading'>A Journey of Commitment.</SectionHeading>
        </div>

        <div className='grid gap-6 lg:grid-cols-12'>
          {/* Left Dark Charcoal Card */}
          <m.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className='flex flex-col justify-between rounded-2xl bg-[#171412] p-7 text-[#F6F4F0] transition-transform duration-300 hover:-translate-y-1 sm:p-9 lg:col-span-5'
          >
            <div>
              <p className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.2em] uppercase text-[#FF4829]'>
                PROFESSIONAL SERVICE
              </p>
              <p className='mt-5 font-[family-name:var(--font-inter)] text-[44px] leading-none font-black tracking-[-0.03em] text-[#F6F4F0] sm:text-[52px]'>
                20+ YEARS
              </p>
              <p className='mt-4 font-[family-name:var(--font-playfair)] text-[22px] font-bold text-[#F6F4F0]'>
                EFU Life Assurance Ltd.
              </p>
            </div>

            <div className='mt-8'>
              <m.div
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
                className='mb-4 h-[2px] w-14 origin-left bg-[#FF4829]'
              />
              <p className='font-[family-name:var(--font-ibm-plex-mono)] text-[12px] tracking-[0.14em] uppercase text-[#F6F4F0]/75'>
                Experience. Dedication. Commitment.
              </p>
            </div>
          </m.div>

          {/* Right Warm Ivory Focus Card */}
          <m.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className='rounded-2xl border border-[#E3DED5] bg-[#FBF9F5] p-7 shadow-[0_8px_28px_-14px_rgba(23,20,18,0.08)] sm:p-9 lg:col-span-7'
          >
            <p className='mb-6 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.2em] uppercase text-[#77716E]'>
              PROFESSIONAL FOCUS AREAS
            </p>

            <div className='relative pl-7'>
              <m.div
                aria-hidden
                initial={reduce ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: EASE }}
                className='absolute top-2 bottom-2 left-[5px] w-px origin-top bg-[#FF4829]/50'
              />

              <div className='space-y-6'>
                {FOCUS_AREAS.map((area, idx) => (
                  <m.div
                    key={area.title}
                    initial={reduce ? false : { opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE }}
                    className='relative'
                  >
                    <span
                      aria-hidden
                      className='absolute top-1.5 -left-7 flex h-[11px] w-[11px] items-center justify-center rounded-full border-2 border-[#FF4829] bg-[#FBF9F5]'
                    />
                    <h3 className='font-[family-name:var(--font-playfair)] text-[20px] font-bold text-[#171412] sm:text-[22px]'>
                      {area.title}
                    </h3>
                    <p className='mt-1.5 text-[15px] leading-[1.6] text-[#77716E] sm:text-[16px]'>
                      {area.description}
                    </p>
                  </m.div>
                ))}
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ 03 — Insurance Solutions ------------------------------ */

export interface InsuranceSolution {
  id: string
  icon: LucideIcon
  title: string
  description: string
  educationalNote: string
}

const INSURANCE_SOLUTIONS: InsuranceSolution[] = [
  {
    id: 'life-insurance',
    icon: ShieldCheck,
    title: 'Life Insurance',
    description: 'Understanding how life insurance can help provide financial protection for loved ones.',
    educationalNote:
      'Life insurance is designed to help protect your family’s financial stability in the event of unexpected loss. This general educational overview is intended to support informed conversations rather than serve as official EFU Life policy terms.',
  },
  {
    id: 'family-protection',
    icon: UsersRound,
    title: 'Family Protection',
    description: "Evaluating your family's financial needs and exploring suitable protection considerations.",
    educationalNote:
      'Every household has distinct responsibilities, dependants, and long-term goals. Reviewing your family’s protection needs helps clarify how coverage can support ongoing living expenses and peace of mind.',
  },
  {
    id: 'education-planning',
    icon: GraduationCap,
    title: 'Education Planning',
    description:
      "Long-term financial planning approaches to help families prepare for their children's educational milestones.",
    educationalNote:
      'Planning early for higher education allows families to prepare steadily for future tuition and academic milestones without undue financial strain.',
  },
  {
    id: 'retirement-planning',
    icon: Coins,
    title: 'Retirement Planning',
    description: 'Thoughtful financial planning considerations to support a more prepared and independent retirement.',
    educationalNote:
      'Long-term retirement planning focuses on building financial readiness so you can maintain independence and comfort in your later years.',
  },
]

export function InsuranceCard({
  item,
  index,
  onSelect,
}: {
  item: InsuranceSolution
  index: number
  onSelect: (item: InsuranceSolution) => void
}) {
  const Icon = item.icon
  const reduce = useReducedMotion()

  return (
    <m.button
      type='button'
      onClick={() => onSelect(item)}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
      className='group flex h-full cursor-pointer flex-col justify-between rounded-[12px] border border-[#E3DED5] bg-[#FBF9F5] p-3.5 text-left shadow-[0_6px_24px_-12px_rgba(23,20,18,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF4829] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4829] sm:p-5 lg:rounded-[14px] lg:p-6'
    >
      <div>
        <div className='mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCE9DB] text-[#FF4829]'>
          <Icon className='h-5 w-5' strokeWidth={1.8} />
        </div>
        <h3 className='font-[family-name:var(--font-playfair)] text-[22px] font-bold text-[#171412]'>
          {item.title}
        </h3>
        <p className='mt-3 text-[15px] leading-[1.6] text-[#77716E]'>{item.description}</p>
      </div>

      <div className='mt-8 flex items-center justify-end'>
        <span
          aria-hidden
          className='flex h-9 w-9 items-center justify-center rounded-full border border-[#FF4829] text-[#FF4829] transition-all duration-300 group-hover:bg-[#FF4829] group-hover:text-[#FBF9F5]'
        >
          <ArrowUpRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
        </span>
      </div>
    </m.button>
  )
}

export function SolutionsSection() {
  const [selected, setSelected] = useState<InsuranceSolution | null>(null)

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  return (
    <section
      id='solutions'
      aria-labelledby='solutions-heading'
      className='border-t border-[#E3DED5] bg-[#F6F4F0] py-12 font-[family-name:var(--font-figtree)] lg:py-16'
    >
      <div className={WRAP}>
        <SectionLabel number='03' label='INSURANCE SOLUTIONS' />
        <div className='mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end'>
          <SectionHeading id='solutions-heading'>Protecting What Matters.</SectionHeading>
          <p className='max-w-md text-[16px] leading-[1.6] text-[#77716E]'>
            Explore essential perspectives on life insurance and financial planning, with a focus on protecting what
            matters most.
          </p>
        </div>

        <div className='grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5'>
          {INSURANCE_SOLUTIONS.map((item, idx) => (
            <InsuranceCard key={item.id} item={item} index={idx} onSelect={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <m.div
            role='dialog'
            aria-modal='true'
            aria-labelledby='solution-modal-title'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className='fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/60 p-4'
          >
            <m.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className='relative w-full max-w-lg rounded-2xl border border-[#E3DED5] bg-[#FBF9F5] p-7 shadow-xl sm:p-8'
            >
              <button
                type='button'
                onClick={() => setSelected(null)}
                aria-label='Close educational overview'
                className='absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E3DED5] text-[#171412] transition-colors hover:border-[#FF4829] hover:text-[#FF4829]'
              >
                <X className='h-4 w-4' />
              </button>
              <p className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.18em] uppercase text-[#FF4829]'>
                Educational Overview
              </p>
              <h3
                id='solution-modal-title'
                className='mt-2 font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#171412] sm:text-3xl'
              >
                {selected.title}
              </h3>
              <p className='mt-4 text-[16px] leading-[1.7] text-[#77716E]'>{selected.educationalNote}</p>
              <div className='mt-6 border-t border-[#E3DED5] pt-4 text-xs text-[#77716E]'>
                General educational information only. Official EFU Life Assurance Ltd. policy terms are provided during
                personal consultation.
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ------------------------------ 04 — Achievements ------------------------------ */

export interface AchievementItem {
  title: string
  mobileTitle: string
  src: string
  alt: string
}

const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Certificates',
    mobileTitle: 'Certificates',
    src: '/images/portfolio/certificate.png',
    alt: 'Illustrative photograph of a framed certificate on an executive desk',
  },
  {
    title: 'Awards & Recognitions',
    mobileTitle: 'Awards',
    src: '/images/portfolio/crystal-award.png',
    alt: 'Illustrative photograph of a crystal achievement trophy with warm lighting',
  },
  {
    title: 'Service Milestones',
    mobileTitle: 'Milestones',
    src: '/images/portfolio/service-milestones.png',
    alt: 'Illustrative photograph of an executive notebook, fountain pen, and professional documents',
  },
]

export function AchievementCard({ item, index }: { item: AchievementItem; index: number }) {
  const reduce = useReducedMotion()

  return (
    <m.article
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EASE }}
      className='group relative overflow-hidden rounded-[11px] border border-[#E3DED5] bg-[#FBF9F5] shadow-[0_4px_16px_-8px_rgba(23,20,18,0.08)] sm:aspect-[16/10] sm:bg-[#EFE9DF] sm:shadow-none lg:rounded-[14px]'
    >
      {/* Mobile compact 1:1 image + title below */}
      <a href='#achievements' className='flex h-full min-h-11 flex-col justify-between sm:hidden'>
        <div className='aspect-square w-full overflow-hidden bg-[#EFE9DF]'>
          <img
            src={item.src}
            alt={item.alt}
            loading='lazy'
            className='h-full w-full object-cover object-center'
          />
        </div>
        <div className='flex flex-col items-start gap-2 p-2.5'>
          <h3 className='font-[family-name:var(--font-playfair)] text-[13px] leading-tight font-bold text-[#171412]'>
            {item.mobileTitle}
          </h3>
          <span
            aria-hidden
            className='flex h-6 w-6 items-center justify-center rounded-full bg-[#FF4829] text-[#FBF9F5]'
          >
            <ArrowUpRight className='h-3.5 w-3.5' />
          </span>
        </div>
      </a>

      {/* Tablet & Desktop full-bleed card */}
      <div className='hidden h-full w-full sm:block'>
        <img
          src={item.src}
          alt={item.alt}
          loading='lazy'
          className='h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105'
        />
        <div
          aria-hidden
          className='absolute inset-0 bg-gradient-to-t from-[#171412]/80 via-[#171412]/20 to-transparent'
        />
        <div className='absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5'>
          <h3 className='font-[family-name:var(--font-playfair)] text-lg font-bold text-[#FBF9F5] sm:text-xl'>
            {item.title}
          </h3>
          <span
            aria-hidden
            className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF4829] text-[#FBF9F5] transition-transform duration-300 group-hover:scale-105'
          >
            <ArrowUpRight className='h-4 w-4' />
          </span>
        </div>
      </div>
    </m.article>
  )
}

export function AchievementsSection() {
  return (
    <section
      id='achievements'
      aria-labelledby='achievements-heading'
      className='border-t border-[#E3DED5] bg-[#F1EEE7] py-10 font-[family-name:var(--font-figtree)] lg:py-16'
    >
      <div className={WRAP}>
        <SectionLabel number='04' label='ACHIEVEMENTS' />
        <div className='grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-10'>
          <div className='lg:col-span-4'>
            <SectionHeading id='achievements-heading'>Milestones That Matter.</SectionHeading>
            <p className='mt-3 text-[15px] leading-[1.6] text-[#77716E] sm:mt-4 sm:text-[16px]'>
              Professional development and career milestones across two decades of dedicated service.
            </p>
            <p className='mt-3 hidden font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.12em] uppercase text-[#77716E] sm:block'>
              Illustrative category imagery — verified records published upon confirmation.
            </p>
          </div>

          <div className='lg:col-span-8'>
            <div className='grid grid-cols-3 gap-2 sm:gap-4'>
              {ACHIEVEMENTS.map((item, idx) => (
                <AchievementCard key={item.title} item={item} index={idx} />
              ))}
            </div>
            <p className='mt-3 font-[family-name:var(--font-ibm-plex-mono)] text-[10.5px] tracking-[0.12em] uppercase text-[#77716E] sm:hidden'>
              Illustrative category imagery.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ 05 — Professional Gallery ------------------------------ */

export interface GalleryItem {
  title: string
  src: string
  alt: string
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    title: 'Corporate Conference',
    src: '/images/portfolio/corporate-conference.png',
    alt: 'Illustrative photograph of a corporate conference auditorium with warm lighting',
  },
  {
    title: 'Corporate Architecture',
    src: '/images/portfolio/corporate-office.png',
    alt: 'Illustrative photograph of modern corporate office architecture in natural daylight',
  },
  {
    title: 'Financial Planning',
    src: '/images/portfolio/financial-planning.png',
    alt: 'Illustrative photograph of financial planning documents, pen, and miniature house model',
  },
  {
    title: 'Family Protection',
    src: '/images/portfolio/family-protection.png',
    alt: 'Illustrative photograph of a family walking together at sunset',
  },
]

export function GalleryCard({
  item,
  index,
  onOpen,
}: {
  item: GalleryItem
  index: number
  onOpen: (item: GalleryItem) => void
}) {
  const reduce = useReducedMotion()

  return (
    <m.button
      type='button'
      onClick={() => onOpen(item)}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
      aria-label={`View ${item.title} photograph`}
      className='group relative aspect-video w-full cursor-pointer overflow-hidden rounded-[12px] border border-[#E3DED5] bg-[#EFE9DF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4829]'
    >
      <img
        src={item.src}
        alt={item.alt}
        loading='lazy'
        className='h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105'
      />
    </m.button>
  )
}

export function GallerySection() {
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null)

  useEffect(() => {
    if (!activeImage) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveImage(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeImage])

  return (
    <section
      id='gallery'
      aria-labelledby='gallery-heading'
      className='border-t border-[#E3DED5] bg-[#F6F4F0] py-12 font-[family-name:var(--font-figtree)] lg:py-16'
    >
      <div className={WRAP}>
        <SectionLabel number='05' label='PROFESSIONAL GALLERY' />
        <div className='mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end'>
          <SectionHeading id='gallery-heading'>Moments in Service.</SectionHeading>
          <p className='max-w-md text-[15px] leading-[1.6] text-[#77716E]'>
            Illustrative professional themes reflecting financial planning, corporate environments, and family
            security.
          </p>
        </div>

        <div className='grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5'>
          {GALLERY_ITEMS.map((item, idx) => (
            <GalleryCard key={item.title} item={item} index={idx} onOpen={setActiveImage} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <m.div
            role='dialog'
            aria-modal='true'
            aria-label={activeImage.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className='fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/80 p-4'
          >
            <m.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className='relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#E3DED5]/20 bg-[#171412]'
            >
              <button
                type='button'
                onClick={() => setActiveImage(null)}
                aria-label='Close image lightbox'
                className='absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#171412]/70 text-[#FBF9F5] transition-colors hover:bg-[#FF4829]'
              >
                <X className='h-4 w-4' />
              </button>
              <img src={activeImage.src} alt={activeImage.alt} className='aspect-video w-full object-cover' />
              <div className='flex items-center justify-between px-6 py-4 text-sm text-[#FBF9F5]'>
                <span className='font-medium'>{activeImage.title}</span>
                <span className='font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[#77716E]'>
                  Illustrative theme
                </span>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ------------------------------ 06 — Contact ------------------------------ */

export function ConsultationForm() {
  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: '',
  })
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setNotice('')

    if (!formState.fullName.trim() || !formState.phone.trim() || !formState.email.trim() || !formState.message.trim()) {
      setError('Please complete all required fields before requesting a consultation.')
      return
    }

    setNotice('Consultation endpoint is not yet connected. Please connect a backend or email handler to enable live submissions.')
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className='space-y-5 rounded-[16px] border border-[#E3DED5] bg-[#FBF9F5] p-6 shadow-[0_10px_30px_-15px_rgba(23,20,18,0.08)] sm:p-8'
    >
      <div className='grid gap-5 sm:grid-cols-2'>
        <div>
          <label
            htmlFor='fullName'
            className='mb-2 block font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#171412]'
          >
            Full Name
          </label>
          <input
            id='fullName'
            name='fullName'
            type='text'
            required
            value={formState.fullName}
            onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
            placeholder='Your full name'
            className='min-h-12 w-full rounded-xl border border-[#E3DED5] bg-[#F6F4F0] px-4 py-3 text-[16px] text-[#171412] placeholder:text-[#77716E]/70 transition-colors focus:border-[#FF4829] focus:outline-none'
          />
        </div>

        <div>
          <label
            htmlFor='phone'
            className='mb-2 block font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#171412]'
          >
            Phone Number
          </label>
          <input
            id='phone'
            name='phone'
            type='tel'
            required
            value={formState.phone}
            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
            placeholder='Your phone number'
            className='min-h-12 w-full rounded-xl border border-[#E3DED5] bg-[#F6F4F0] px-4 py-3 text-[16px] text-[#171412] placeholder:text-[#77716E]/70 transition-colors focus:border-[#FF4829] focus:outline-none'
          />
        </div>
      </div>

      <div>
        <label
          htmlFor='email'
          className='mb-2 block font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#171412]'
        >
          Email Address
        </label>
        <input
          id='email'
          name='email'
          type='email'
          required
          value={formState.email}
          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
          placeholder='you@example.com'
          className='w-full rounded-xl border border-[#E3DED5] bg-[#F6F4F0] px-4 py-3 text-[15px] text-[#171412] placeholder:text-[#77716E]/70 transition-colors focus:border-[#FF4829] focus:outline-none'
        />
      </div>

      <div>
        <label
          htmlFor='message'
          className='mb-2 block font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#171412]'
        >
          Message
        </label>
        <textarea
          id='message'
          name='message'
          rows={4}
          required
          value={formState.message}
          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
          placeholder='How can I assist you?'
          className='w-full resize-none rounded-xl border border-[#E3DED5] bg-[#F6F4F0] px-4 py-3 text-[16px] text-[#171412] placeholder:text-[#77716E]/70 transition-colors focus:border-[#FF4829] focus:outline-none'
        />
      </div>

      <div className='pt-1'>
        <button
          type='submit'
          className='group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#FF4829] px-7 py-3.5 font-[family-name:var(--font-inter)] text-[13px] font-semibold tracking-[0.08em] uppercase text-[#FBF9F5] transition-colors duration-300 hover:bg-[#171412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4829] sm:w-auto'
        >
          <span>REQUEST CONSULTATION</span>
          <ArrowRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1' />
        </button>
      </div>

      {error && (
        <p role='alert' className='text-sm text-[#FF4829]'>
          {error}
        </p>
      )}
      {notice && (
        <p role='status' className='text-sm text-[#77716E]'>
          {notice}
        </p>
      )}
    </form>
  )
}

export function ContactSection() {
  return (
    <section
      id='contact'
      aria-labelledby='contact-heading'
      className='border-t border-[#E3DED5] bg-[#F1EEE7] py-12 font-[family-name:var(--font-figtree)] lg:py-16'
    >
      <div className={WRAP}>
        <SectionLabel number='06' label='CONTACT' />
        <div className='grid gap-10 lg:grid-cols-12 lg:gap-12'>
          <div className='lg:col-span-5'>
            <SectionHeading id='contact-heading'>Let&apos;s Talk About Your Future.</SectionHeading>
            <p className='mt-5 max-w-md text-[16px] leading-[1.65] text-[#77716E] lg:text-[17px]'>
              Reach out to discuss life insurance and financial protection considerations for you and your family.
            </p>
          </div>

          <div className='lg:col-span-7'>
            <ConsultationForm />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Footer ------------------------------ */

export function PortfolioFooter() {
  return (
    <footer className='border-t border-[#E3DED5] bg-[#F6F4F0] py-8 font-[family-name:var(--font-figtree)]'>
      <div className={`${WRAP} flex flex-col justify-between gap-4 sm:flex-row sm:items-end`}>
        <div className='flex items-start justify-between gap-4 sm:block'>
          <div>
            <p className='font-[family-name:var(--font-inter)] text-[14px] font-black tracking-[0.04em] uppercase text-[#171412]'>
              MUHAMMAD KHALID
            </p>
            <p className='mt-1 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.14em] uppercase text-[#77716E]'>
              20+ YEARS OF PROFESSIONAL SERVICE · EFU LIFE ASSURANCE LTD.
            </p>
          </div>
          <a
            href='#top'
            aria-label='Back to top'
            className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF4829] text-[#FBF9F5] transition-colors hover:bg-[#171412] sm:hidden'
          >
            <ArrowUpRight className='h-4 w-4 -rotate-45' />
          </a>
        </div>
        <p className='max-w-md text-[13px] leading-relaxed text-[#77716E] sm:text-right'>
          Personal professional portfolio of Muhammad Khalid. This is an independent personal portfolio and is not the
          official EFU Life Assurance Ltd. corporate website.
        </p>
      </div>
    </footer>
  )
}

/* ------------------------------ Wrapper ------------------------------ */

export function BelowHeroPortfolio() {
  return (
    <LazyMotion features={domAnimation}>
      <AboutSection />
      <ExperienceSection />
      <SolutionsSection />
      <AchievementsSection />
      <GallerySection />
      <ContactSection />
    </LazyMotion>
  )
}
