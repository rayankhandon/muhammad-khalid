'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, domAnimation, LazyMotion, m, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Building2,
  Calendar,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coins,
  ExternalLink,
  FileText,
  GraduationCap,
  HeartPulse,
  Info,
  Landmark,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  TrendingUp,
  Users,
  UsersRound,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ACHIEVEMENTS_DATA } from '@/data/achievements'
import { CLAIMS_DATA } from '@/data/claims'
import { CONTACT_DATA } from '@/data/contact'
import { GALLERY_DATA } from '@/data/gallery'
import { SOLUTIONS_DATA, type SolutionIconKey } from '@/data/solutions'

const EASE = [0.22, 1, 0.36, 1] as const
const WRAP = 'mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'

function useCanHover() {
  const [canHover, setCanHover] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setCanHover(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return canHover
}

function AnimatedStatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!inView || reduce) {
      setDisplay(value)
      return
    }
    if (value === '1992') {
      const controls = animate(1960, 1992, {
        duration: 0.9,
        ease: EASE,
        onUpdate: (v) => setDisplay(String(Math.round(v))),
      })
      return () => controls.stop()
    }
    if (value === '14 MILLION+') {
      const controls = animate(0, 14, {
        duration: 0.9,
        ease: EASE,
        onUpdate: (v) => setDisplay(`${Math.round(v)} MILLION+`),
      })
      return () => controls.stop()
    }
    if (value === 'PKR 263 BILLION') {
      const controls = animate(0, 263, {
        duration: 1.0,
        ease: EASE,
        onUpdate: (v) => setDisplay(`PKR ${Math.round(v)} BILLION`),
      })
      return () => controls.stop()
    }
    setDisplay(value)
  }, [inView, reduce, value])

  return <span ref={ref}>{display}</span>
}

/* ------------------------------ Reusable Primitives ------------------------------ */

export function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className='mb-4 flex items-center gap-3 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] font-normal tracking-[0.2em] uppercase text-[#647477] sm:text-[12px]'>
      <span className='text-[#007D89]'>{number}</span>
      <span aria-hidden className='h-px w-7 bg-[#D6E7E8]' />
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
        className='font-[family-name:var(--font-playfair)] text-[32px] leading-[1.08] font-bold tracking-[-0.02em] text-[#142D30] sm:text-[42px] lg:text-[54px]'
      >
        {children}
      </m.h2>
      {showUnderline && (
        <m.div
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
          className='mt-5 h-[2px] w-14 origin-left bg-[#007D89]'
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
      <span className='font-[family-name:var(--font-inter)] text-[56px] leading-none font-black tracking-[-0.04em] text-[#142D30] sm:text-[68px]'>
        {display}
      </span>
      <span className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.2em] uppercase text-[#647477]'>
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
      className='border-t border-[#D6E7E8] bg-[#FFFFFF] py-12 font-[family-name:var(--font-figtree)] lg:py-16'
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
              <span className='block text-[#142D30]'>Two Decades.</span>
              <span className='block text-[#007D89]'>One Commitment.</span>
            </m.h2>
            <m.div
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
              className='mt-5 h-[2px] w-14 origin-left bg-[#007D89]'
            />
            <AnimatedYearsCounter />
          </div>

          <m.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className='rounded-2xl border border-[#D6E7E8] bg-[#FFFFFF] p-6 shadow-[0_8px_28px_-14px_rgba(23,20,18,0.08)] sm:p-8 lg:col-span-7 lg:p-10'
          >
            <span
              aria-hidden
              className='block font-[family-name:var(--font-playfair)] text-[48px] leading-none font-bold text-[#007D89]'
            >
              &ldquo;
            </span>
            <h3 className='mt-2 font-[family-name:var(--font-playfair)] text-[22px] leading-[1.25] font-bold text-[#142D30] sm:text-[26px]'>
              Protecting lives today. Preparing for tomorrow.
            </h3>
            <div className='mt-4 space-y-4 text-[16px] leading-[1.7] text-[#647477] lg:text-[17px]'>
              <p className='font-medium text-[#142D30]'>
                Muhammad Khalid has dedicated more than 20 years of professional service to the life insurance industry
                at EFU Life Assurance Ltd.
              </p>
              <p>
                Throughout two decades of service, his work has centred on helping individuals and families understand
                life insurance and long-term financial protection with clarity and care.
              </p>
            </div>
            <div className='mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#D6E7E8] pt-4 text-[13px]'>
              <span className='font-semibold text-[#142D30]'>Muhammad Khalid</span>
              <span aria-hidden className='text-[#007D89]'>
                ·
              </span>
              <span className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.12em] uppercase text-[#647477]'>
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
      className='border-t border-[#D6E7E8] bg-[#F1EEE7] py-12 font-[family-name:var(--font-figtree)] lg:py-16'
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
            className='flex flex-col justify-between rounded-2xl bg-[#142D30] p-7 text-[#FFFFFF] transition-transform duration-300 hover:-translate-y-1 sm:p-9 lg:col-span-5'
          >
            <div>
              <p className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.2em] uppercase text-[#007D89]'>
                PROFESSIONAL SERVICE
              </p>
              <p className='mt-5 font-[family-name:var(--font-inter)] text-[44px] leading-none font-black tracking-[-0.03em] text-[#FFFFFF] sm:text-[52px]'>
                20+ YEARS
              </p>
              <p className='mt-4 font-[family-name:var(--font-playfair)] text-[22px] font-bold text-[#FFFFFF]'>
                EFU Life Assurance Ltd.
              </p>
            </div>

            <div className='mt-8'>
              <m.div
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
                className='mb-4 h-[2px] w-14 origin-left bg-[#007D89]'
              />
              <p className='font-[family-name:var(--font-ibm-plex-mono)] text-[12px] tracking-[0.14em] uppercase text-[#FFFFFF]/75'>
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
            className='rounded-2xl border border-[#D6E7E8] bg-[#FFFFFF] p-7 shadow-[0_8px_28px_-14px_rgba(23,20,18,0.08)] sm:p-9 lg:col-span-7'
          >
            <p className='mb-6 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.2em] uppercase text-[#647477]'>
              PROFESSIONAL FOCUS AREAS
            </p>

            <div className='relative pl-7'>
              <m.div
                aria-hidden
                initial={reduce ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: EASE }}
                className='absolute top-2 bottom-2 left-[5px] w-px origin-top bg-[#007D89]/50'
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
                      className='absolute top-1.5 -left-7 flex h-[11px] w-[11px] items-center justify-center rounded-full border-2 border-[#007D89] bg-[#FFFFFF]'
                    />
                    <h3 className='font-[family-name:var(--font-playfair)] text-[20px] font-bold text-[#142D30] sm:text-[22px]'>
                      {area.title}
                    </h3>
                    <p className='mt-1.5 text-[15px] leading-[1.6] text-[#647477] sm:text-[16px]'>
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
  {
    id: 'health-insurance',
    icon: HeartPulse,
    title: 'Health Insurance',
    description:
      'Coverage options that can help address eligible healthcare expenses, subject to policy terms and conditions.',
    educationalNote:
      'Health insurance can help address eligible healthcare expenses, subject to policy terms. Visit the official EFU Life website or request a consultation for current product details.',
  },
  {
    id: 'family-takaful',
    icon: Landmark,
    title: 'Family Takaful',
    description:
      'Shariah-compliant protection options designed around mutual cooperation and ethical financial principles.',
    educationalNote:
      'Family Takaful provides Shariah-compliant protection options. Visit the official EFU Life website or request a consultation for current product details.',
  },
  {
    id: 'savings-investment-planning',
    icon: ChartNoAxesCombined,
    title: 'Savings & Investment Planning',
    description:
      'Explore long-term savings and investment-linked options to help achieve future financial goals.',
    educationalNote:
      'Savings and investment-linked planning helps individuals prepare for long-term milestones. Visit the official EFU Life website or request a consultation for current product details.',
  },
  {
    id: 'business-protection',
    icon: BriefcaseBusiness,
    title: 'Business Protection',
    description:
      'Explore financial protection considerations for business owners, employees and business continuity.',
    educationalNote:
      'Business protection planning supports continuity for owners, key personnel, and employees. Visit the official EFU Life website or request a consultation for current product details.',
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
  const canHover = useCanHover()
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!canHover || reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -y * 3, ry: x * 3 })
  }

  const handleMouseLeave = () => {
    if (tilt.rx !== 0 || tilt.ry !== 0) setTilt({ rx: 0, ry: 0 })
  }

  return (
    <m.button
      type='button'
      onClick={() => onSelect(item)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileTap={reduce ? undefined : { scale: 0.985 }}
      animate={canHover && !reduce ? { rotateX: tilt.rx, rotateY: tilt.ry } : undefined}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: EASE }}
      style={canHover && !reduce ? { transformPerspective: 900 } : undefined}
      className='group flex h-full cursor-pointer flex-col justify-between rounded-[12px] border border-[#D6E7E8] bg-[#FFFFFF] p-3.5 text-left shadow-[0_6px_24px_-12px_rgba(23,20,18,0.08)] transition-colors duration-300 hover:-translate-y-1 hover:border-[#007D89] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007D89] sm:p-5 lg:rounded-[14px] lg:p-6'
    >
      <div>
        <div className='mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F4F4] text-[#007D89]'>
          <Icon className='h-5 w-5' strokeWidth={1.8} />
        </div>
        <h3 className='font-[family-name:var(--font-playfair)] text-[22px] font-bold text-[#142D30]'>
          {item.title}
        </h3>
        <p className='mt-3 text-[15px] leading-[1.6] text-[#647477]'>{item.description}</p>
      </div>

      <div className='mt-8 flex items-center justify-end'>
        <span
          aria-hidden
          className='flex h-9 w-9 items-center justify-center rounded-full border border-[#007D89] text-[#007D89] transition-all duration-300 group-hover:bg-[#007D89] group-hover:text-[#FFFFFF]'
        >
          <ArrowUpRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
        </span>
      </div>
    </m.button>
  )
}

const SOLUTION_ICONS: Record<SolutionIconKey, LucideIcon> = {
  shield: ShieldCheck,
  users: UsersRound,
  graduation: GraduationCap,
  coins: Coins,
  heart: HeartPulse,
  landmark: Landmark,
  chart: ChartNoAxesCombined,
  briefcase: BriefcaseBusiness,
}

function askAboutSolution(title: string) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(
    new CustomEvent('portfolio:prefill-message', {
      detail: `Hi, I would like to know more about ${title}.`,
    }),
  )
  const contactEl = document.getElementById('contact')
  contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.setTimeout(() => {
    const textarea = document.querySelector<HTMLTextAreaElement>('#contact textarea')
    textarea?.focus({ preventScroll: true })
  }, 450)
}

export function SolutionsSection() {
  const [openId, setOpenId] = useState<string | null>(null)
  const reduce = useReducedMotion()

  return (
    <section
      id='solutions'
      aria-labelledby='solutions-heading'
      className='border-t border-[#D6E7E8] bg-[#FFFFFF] py-12 font-[family-name:var(--font-figtree)] lg:py-16'
    >
      <div className={WRAP}>
        <SectionLabel number='04' label='INSURANCE SOLUTIONS' />
        <div className='mb-8 flex flex-col justify-between gap-6 lg:mb-10 lg:flex-row lg:items-end'>
          <SectionHeading id='solutions-heading'>Protecting What Matters.</SectionHeading>
          <p className='max-w-md text-[16px] leading-[1.6] text-[#647477]'>
            Explore essential perspectives on life insurance and financial planning, with a focus on protecting what
            matters most.
          </p>
        </div>

        {/* Mobile (< 768px): compact expandable accordion list */}
        <p className='mb-3 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.14em] uppercase text-[#647477] md:hidden'>
          Tap a topic to learn more.
        </p>
        <div className='flex flex-col gap-2.5 md:hidden'>
          {SOLUTIONS_DATA.map((item, idx) => {
            const Icon = SOLUTION_ICONS[item.icon]
            const isOpen = openId === item.id
            return (
              <m.div
                key={item.id}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
                className={`overflow-hidden rounded-xl border bg-[#FFFFFF] transition-colors duration-200 ${
                  isOpen ? 'border-[#007D89]' : 'border-[#D6E7E8]'
                }`}
              >
                <button
                  type='button'
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className='flex min-h-[68px] w-full cursor-pointer items-center gap-3 px-3.5 py-3 text-left'
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                      isOpen ? 'scale-105 bg-[#007D89] text-[#FFFFFF]' : 'bg-[#E5F4F4] text-[#007D89]'
                    }`}
                  >
                    <Icon className='h-5 w-5' strokeWidth={1.8} />
                  </span>
                  <span className='min-w-0 flex-1'>
                    <span className='block truncate font-[family-name:var(--font-playfair)] text-[1.1rem] leading-snug font-bold text-[#142D30]'>
                      {item.title}
                    </span>
                    <span className='block truncate text-[13px] text-[#647477]'>{item.short}</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#007D89] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-250 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className='overflow-hidden'>
                    <div className='border-t border-[#D6E7E8]/70 px-3.5 pt-3 pb-4'>
                      <p className='text-[14px] leading-[1.6] text-[#647477]'>{item.full}</p>
                      <button
                        type='button'
                        onClick={() => askAboutSolution(item.title)}
                        className='mt-3.5 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#007D89] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#005B64]'
                      >
                        <span>Ask about this</span>
                        <ArrowRight className='h-4 w-4' />
                      </button>
                    </div>
                  </div>
                </div>
              </m.div>
            )
          })}
        </div>

        {/* Desktop (>= 768px): compact 3-4 column grid */}
        <div className='hidden md:grid md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-5'>
          {SOLUTIONS_DATA.map((item, idx) => {
            const Icon = SOLUTION_ICONS[item.icon]
            return (
              <m.button
                key={item.id}
                type='button'
                onClick={() => askAboutSolution(item.title)}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                className='group flex h-full cursor-pointer flex-col justify-between rounded-[14px] border border-[#D6E7E8] bg-[#FFFFFF] p-5 text-left shadow-[0_6px_24px_-12px_rgba(23,20,18,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#007D89] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007D89]'
              >
                <div>
                  <div className='mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F4F4] text-[#007D89]'>
                    <Icon className='h-5 w-5' strokeWidth={1.8} />
                  </div>
                  <h3 className='font-[family-name:var(--font-playfair)] text-[1.25rem] leading-snug font-bold text-[#142D30]'>
                    {item.title}
                  </h3>
                  <p className='mt-2 line-clamp-3 text-[14px] leading-[1.6] text-[#647477]'>{item.full}</p>
                </div>

                <div className='mt-5 flex items-center justify-end'>
                  <span
                    aria-hidden
                    className='flex h-9 w-9 items-center justify-center rounded-full border border-[#007D89] text-[#007D89] transition-all duration-300 group-hover:bg-[#007D89] group-hover:text-[#FFFFFF]'
                  >
                    <ArrowUpRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                  </span>
                </div>
              </m.button>
            )
          })}
        </div>
      </div>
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
      className='group relative overflow-hidden rounded-[11px] border border-[#D6E7E8] bg-[#FFFFFF] shadow-[0_4px_16px_-8px_rgba(23,20,18,0.08)] sm:aspect-[16/10] sm:bg-[#EFE9DF] sm:shadow-none lg:rounded-[14px]'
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
          <h3 className='font-[family-name:var(--font-playfair)] text-[13px] leading-tight font-bold text-[#142D30]'>
            {item.mobileTitle}
          </h3>
          <span
            aria-hidden
            className='flex h-6 w-6 items-center justify-center rounded-full bg-[#007D89] text-[#FFFFFF]'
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
          className='absolute inset-0 bg-gradient-to-t from-[#142D30]/80 via-[#142D30]/20 to-transparent'
        />
        <div className='absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5'>
          <h3 className='font-[family-name:var(--font-playfair)] text-lg font-bold text-[#FFFFFF] sm:text-xl'>
            {item.title}
          </h3>
          <span
            aria-hidden
            className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#007D89] text-[#FFFFFF] transition-transform duration-300 group-hover:scale-105'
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
      className='border-t border-[#D6E7E8] bg-[#F1EEE7] py-10 font-[family-name:var(--font-figtree)] lg:py-16'
    >
      <div className={WRAP}>
        <SectionLabel number='05' label='ACHIEVEMENTS' />
        <div className='grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-10'>
          <div className='lg:col-span-4'>
            <SectionHeading id='achievements-heading'>Milestones That Matter.</SectionHeading>
            <p className='mt-3 text-[15px] leading-[1.6] text-[#647477] sm:mt-4 sm:text-[16px]'>
              Professional development and career milestones across two decades of dedicated service.
            </p>
            <p className='mt-3 hidden font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.12em] uppercase text-[#647477] sm:block'>
              Illustrative category imagery — verified records published upon confirmation.
            </p>
          </div>

          <div className='lg:col-span-8'>
            <div className='grid grid-cols-3 gap-2 sm:gap-4'>
              {ACHIEVEMENTS.map((item, idx) => (
                <AchievementCard key={item.title} item={item} index={idx} />
              ))}
            </div>
            <p className='mt-3 font-[family-name:var(--font-ibm-plex-mono)] text-[10.5px] tracking-[0.12em] uppercase text-[#647477] sm:hidden'>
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
      className='group relative aspect-video w-full cursor-pointer overflow-hidden rounded-[12px] border border-[#D6E7E8] bg-[#EFE9DF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007D89]'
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
      className='border-t border-[#D6E7E8] bg-[#FFFFFF] py-12 font-[family-name:var(--font-figtree)] lg:py-16'
    >
      <div className={WRAP}>
        <SectionLabel number='06' label='PROFESSIONAL GALLERY' />
        <div className='mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end'>
          <SectionHeading id='gallery-heading'>Moments in Service.</SectionHeading>
          <p className='max-w-md text-[15px] leading-[1.6] text-[#647477]'>
            Illustrative professional themes reflecting financial planning, corporate environments, and family
            security.
          </p>
        </div>

        <div className='grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5'>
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
            className='fixed inset-0 z-50 flex items-center justify-center bg-[#142D30]/80 p-4'
          >
            <m.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className='relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D6E7E8]/20 bg-[#142D30]'
            >
              <button
                type='button'
                onClick={() => setActiveImage(null)}
                aria-label='Close image lightbox'
                className='absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#142D30]/70 text-[#FFFFFF] transition-colors hover:bg-[#007D89]'
              >
                <X className='h-4 w-4' />
              </button>
              <img src={activeImage.src} alt={activeImage.alt} className='aspect-video w-full object-cover' />
              <div className='flex items-center justify-between px-6 py-4 text-sm text-[#FFFFFF]'>
                <span className='font-medium'>{activeImage.title}</span>
                <span className='font-[family-name:var(--font-ibm-plex-mono)] text-xs text-[#647477]'>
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

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      if (typeof detail === 'string') {
        setFormState((prev) => ({ ...prev, message: detail }))
      }
    }
    window.addEventListener('portfolio:prefill-message', onPrefill)
    return () => window.removeEventListener('portfolio:prefill-message', onPrefill)
  }, [])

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
      className='space-y-5 rounded-[16px] border border-[#D6E7E8] bg-[#FFFFFF] p-6 shadow-[0_10px_30px_-15px_rgba(23,20,18,0.08)] sm:p-8'
    >
      <div className='grid gap-5 sm:grid-cols-2'>
        <div>
          <label
            htmlFor='fullName'
            className='mb-2 block font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#142D30]'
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
            className='min-h-12 w-full rounded-xl border border-[#D6E7E8] bg-[#FFFFFF] px-4 py-3 text-[16px] text-[#142D30] placeholder:text-[#647477]/70 transition-colors focus:border-[#007D89] focus:outline-none'
          />
        </div>

        <div>
          <label
            htmlFor='phone'
            className='mb-2 block font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#142D30]'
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
            className='min-h-12 w-full rounded-xl border border-[#D6E7E8] bg-[#FFFFFF] px-4 py-3 text-[16px] text-[#142D30] placeholder:text-[#647477]/70 transition-colors focus:border-[#007D89] focus:outline-none'
          />
        </div>
      </div>

      <div>
        <label
          htmlFor='email'
          className='mb-2 block font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#142D30]'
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
          className='w-full rounded-xl border border-[#D6E7E8] bg-[#FFFFFF] px-4 py-3 text-[15px] text-[#142D30] placeholder:text-[#647477]/70 transition-colors focus:border-[#007D89] focus:outline-none'
        />
      </div>

      <div>
        <label
          htmlFor='message'
          className='mb-2 block font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#142D30]'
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
          className='w-full resize-none rounded-xl border border-[#D6E7E8] bg-[#FFFFFF] px-4 py-3 text-[16px] text-[#142D30] placeholder:text-[#647477]/70 transition-colors focus:border-[#007D89] focus:outline-none'
        />
      </div>

      <div className='pt-1'>
        <button
          type='submit'
          className='group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#007D89] px-7 py-3.5 font-[family-name:var(--font-inter)] text-[13px] font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] transition-colors duration-300 hover:bg-[#142D30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007D89] sm:w-auto'
        >
          <span>REQUEST CONSULTATION</span>
          <ArrowRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1' />
        </button>
      </div>

      {error && (
        <p role='alert' className='text-sm text-[#007D89]'>
          {error}
        </p>
      )}
      {notice && (
        <p role='status' className='text-sm text-[#647477]'>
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
      className='border-t border-[#D6E7E8] bg-[#F1EEE7] py-12 font-[family-name:var(--font-figtree)] lg:py-16'
    >
      <div className={WRAP}>
        <SectionLabel number='06' label='CONTACT' />
        <div className='grid gap-10 lg:grid-cols-12 lg:gap-12'>
          <div className='lg:col-span-5'>
            <SectionHeading id='contact-heading'>Let&apos;s Talk About Your Future.</SectionHeading>
            <p className='mt-5 max-w-md text-[16px] leading-[1.65] text-[#647477] lg:text-[17px]'>
              Reach out to discuss life insurance and financial protection considerations for you and your family.
            </p>
            <div className='mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap'>
              <a
                href={CONTACT_DATA.telHref}
                className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#007D89] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#005B64] sm:w-auto'
              >
                <Phone className='h-4 w-4' />
                <span>Call Now · {CONTACT_DATA.phone}</span>
              </a>
              <a
                href={CONTACT_DATA.directionsUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#007D89] bg-[#F0F8F8] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#003F46] transition-colors hover:bg-[#007D89] hover:text-[#FFFFFF] sm:w-auto'
              >
                <MapPin className='h-4 w-4' />
                <span>Sadiqabad Branch</span>
              </a>
            </div>
            <p className='mt-3 text-[13px] text-[#647477]'>{CONTACT_DATA.branchAddress}</p>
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
    <footer className='border-t border-[#005B64] bg-[#003F46] py-12 font-[family-name:var(--font-figtree)] text-[#FFFFFF] sm:py-16'>
      <div className={WRAP}>
        {/* Top block */}
        <div className='flex items-center gap-4'>
          <div className='shrink-0 rounded-[12px] bg-[#FFFFFF] p-1.5'>
            <Image
              src='/images/efu-life-logo.png'
              alt='EFU Life Assurance Ltd. logo'
              width={1142}
              height={1378}
              className='h-14 w-auto object-contain'
            />
          </div>
          <div>
            <p className='font-[family-name:var(--font-inter)] text-[16px] font-black tracking-[0.04em] uppercase text-[#FFFFFF]'>
              MUHAMMAD KHALID
            </p>
            <p className='mt-1 font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.12em] uppercase text-[#D6E7E8]'>
              20+ years of professional service · EFU Life Assurance Ltd.
            </p>
          </div>
        </div>

        {/* Link blocks */}
        <div className='mt-10 grid gap-8 sm:grid-cols-3'>
          <div>
            <p className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#9CC5C9]'>
              Explore
            </p>
            <ul className='mt-3 space-y-1 text-[14px] text-[#D6E7E8]'>
              {[
                { label: 'About Me', href: '#about' },
                { label: 'Experience', href: '#experience' },
                { label: 'About EFU Life', href: '#about-efu-life' },
                { label: 'Solutions', href: '#solutions' },
                { label: 'Claims', href: '#claims' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className='inline-flex min-h-11 items-center transition-colors hover:text-[#FFFFFF] sm:min-h-8'
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#9CC5C9]'>
              Contact
            </p>
            <ul className='mt-3 space-y-1 text-[14px] text-[#D6E7E8]'>
              <li>
                <a
                  href={CONTACT_DATA.telHref}
                  className='inline-flex min-h-11 items-center gap-2 font-medium text-[#FFFFFF] transition-colors hover:text-[#D6E7E8] sm:min-h-8'
                >
                  <Phone className='h-3.5 w-3.5 shrink-0' />
                  <span>{CONTACT_DATA.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_DATA.directionsUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex min-h-11 items-center gap-2 font-medium text-[#FFFFFF] underline decoration-[#007D89] underline-offset-4 transition-colors hover:text-[#D6E7E8] sm:min-h-8'
                >
                  <MapPin className='h-3.5 w-3.5 shrink-0' />
                  <span>Sadiqabad Branch</span>
                </a>
              </li>
              <li className='pt-1 text-[13px] text-[#D6E7E8]'>Sadiqabad, Punjab, Pakistan</li>
            </ul>
          </div>

          <div>
            <p className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#9CC5C9]'>
              Official
            </p>
            <ul className='mt-3 space-y-1 text-[14px] text-[#D6E7E8]'>
              <li>
                <a
                  href='https://www.efulife.com/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex min-h-11 items-center gap-1.5 font-medium text-[#FFFFFF] underline decoration-[#007D89] underline-offset-4 transition-colors hover:text-[#D6E7E8] sm:min-h-8'
                >
                  <span>Official EFU Life Website</span>
                  <ExternalLink className='h-3.5 w-3.5 shrink-0' />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom block */}
        <div className='mt-10 flex flex-col justify-between gap-4 border-t border-[#005B64] pt-6 sm:flex-row sm:items-end'>
          <div className='max-w-2xl space-y-2 text-[12px] leading-relaxed text-[#D6E7E8]'>
            <p>
              This is the personal professional portfolio of Muhammad Khalid and is not the official corporate website
              of EFU Life Assurance Ltd. Company information is provided for general informational purposes.
            </p>
            <p className='text-[#9CC5C9]'>© 2026 Muhammad Khalid. All rights reserved.</p>
          </div>
          <a
            href='#top'
            aria-label='Back to top'
            className='flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-full bg-[#007D89] text-[#FFFFFF] transition-colors hover:bg-[#005B64]'
          >
            <ArrowUpRight className='h-4 w-4 -rotate-45' />
          </a>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------ About EFU Life ------------------------------ */

const EFU_STATS = [
  {
    icon: Calendar,
    value: '1992',
    label: 'Established in Pakistan',
  },
  {
    icon: Users,
    value: '14 MILLION+',
    label: 'Lives Insured',
  },
  {
    icon: Award,
    value: 'AA++',
    label: 'Insurer Financial Strength Rating — VIS, Stable Outlook',
  },
  {
    icon: TrendingUp,
    value: 'PKR 263 BILLION',
    label: 'Funds Under Management — 2025',
  },
] as const

export function AboutEfuLifeSection() {
  const reduceMotion = useReducedMotion()
  const canHover = useCanHover()
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover || reduceMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setParallax({ x: nx * -8, y: ny * -8 })
  }

  const handleMouseLeave = () => {
    if (parallax.x !== 0 || parallax.y !== 0) setParallax({ x: 0, y: 0 })
  }

  return (
    <section
      id='about-efu-life'
      className='border-t border-[#D6E7E8] bg-[#F0F8F8] py-14 font-[family-name:var(--font-figtree)] sm:py-20 lg:py-24'
    >
      <div className={WRAP}>
        <div className='grid items-center gap-6 lg:grid-cols-2 lg:gap-14'>
          <div>
            <div className='mb-5'>
              <Image
                src='/images/efu-life-logo.png'
                alt='EFU Life Assurance Ltd. logo'
                width={1142}
                height={1378}
                className='h-16 w-auto object-contain lg:h-20'
              />
            </div>
            <SectionLabel number='03' label='ABOUT EFU LIFE' />
            <h2 className='font-[family-name:var(--font-playfair)] text-[34px] leading-[1.08] font-bold tracking-tight text-[#003F46] sm:text-[44px]'>
              A Legacy of Protection.
              <span className='mt-1 block text-[#007D89]'>Building Financial Security Since 1992.</span>
            </h2>
            <m.div
              initial={reduceMotion ? undefined : { scaleX: 0 }}
              whileInView={reduceMotion ? undefined : { scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE }}
              className='mt-5 h-[2px] w-14 origin-left bg-[#007D89]'
            />
            <p className='mt-6 text-[16px] leading-[1.7] text-[#142D30]'>
              EFU Life Assurance Ltd. began operations in 1992 as Pakistan&apos;s first private-sector life insurance
              company. Today, its business includes life insurance, health insurance and family takaful, with financial
              planning solutions designed around different stages of life.
            </p>
            <p className='mt-4 text-[15px] leading-[1.7] text-[#647477]'>
              The company&apos;s offerings address financial protection, savings and long-term planning needs for
              individuals, families and businesses.
            </p>
            <div className='mt-7 flex justify-center'>
              <a
                href='https://www.efulife.com/'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#007D89] px-6 py-3 text-xs font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#005B64]'
              >
                <span>Visit Official Website</span>
                <ExternalLink className='h-4 w-4' />
              </a>
            </div>
          </div>

          <m.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={
              reduceMotion
                ? undefined
                : canHover
                  ? { opacity: 0, clipPath: 'inset(0 0 100% 0)' }
                  : { opacity: 0, y: 12 }
            }
            whileInView={
              reduceMotion
                ? undefined
                : canHover
                  ? { opacity: 1, clipPath: 'inset(0 0 0% 0)' }
                  : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
            className='group overflow-hidden rounded-[14px] border border-[#D6E7E8] bg-[#FFFFFF] shadow-[0_12px_32px_-12px_rgba(0,63,70,0.16)] lg:rounded-[16px]'
          >
            <div className='relative aspect-[1435/1096] w-full overflow-hidden bg-[#F7FAFA]'>
              <m.img
                src='/images/efu-life-building.webp'
                alt='EFU Life Assurance Ltd. building exterior with tower and EFU logos'
                loading='lazy'
                animate={canHover && !reduceMotion ? { x: parallax.x, y: parallax.y } : undefined}
                transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                className='h-full w-full scale-[1.02] object-cover transition-transform duration-500 ease-out lg:group-hover:scale-[1.05]'
              />
            </div>
          </m.div>
        </div>

        <div className='mt-8 lg:mt-14'>
          <div className='mb-5 flex flex-wrap items-center justify-between gap-2'>
            <p className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.16em] uppercase text-[#005B64]'>
              EFU Life Assurance Ltd. — Company Statistics
            </p>
          </div>

          <div className='grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4'>
            {EFU_STATS.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <m.div
                  key={stat.label}
                  initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                  className='flex flex-col justify-between rounded-2xl border border-[#D6E7E8] bg-[#FFFFFF] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#007D89] sm:p-6'
                >
                  <div className='mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F8F8] text-[#007D89]'>
                    <Icon className='h-5 w-5' />
                  </div>
                  <div>
                    <p className='font-[family-name:var(--font-inter)] text-[22px] leading-tight font-black tracking-tight text-[#007D89] sm:text-[26px]'>
                      <AnimatedStatValue value={stat.value} />
                    </p>
                    <p className='mt-1.5 text-[13px] leading-snug font-medium text-[#003F46] sm:text-[14px]'>
                      {stat.label}
                    </p>
                  </div>
                </m.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CoverageCalculatorSection() {
  const [age, setAge] = useState('35')
  const [monthlyIncome, setMonthlyIncome] = useState('150000')
  const [loans, setLoans] = useState('500000')
  const [children, setChildren] = useState('2')
  const [savings, setSavings] = useState('1000000')
  const [error, setError] = useState<string | null>(null)
  const [displayCoverage, setDisplayCoverage] = useState(21500000)
  const reduceMotion = useReducedMotion()

  const parsedAge = Number(age)
  const parsedIncome = Number(monthlyIncome)
  const parsedLoans = Number(loans)
  const parsedChildren = Number(children)
  const parsedSavings = Number(savings)

  const targetCoverage = Math.max(
    0,
    (Number.isFinite(parsedIncome) ? parsedIncome * 12 * 10 : 0) +
      (Number.isFinite(parsedLoans) ? parsedLoans : 0) +
      (Number.isFinite(parsedChildren) ? parsedChildren * 2000000 : 0) -
      (Number.isFinite(parsedSavings) ? parsedSavings : 0),
  )

  useEffect(() => {
    if (
      !Number.isFinite(parsedAge) ||
      parsedAge < 18 ||
      parsedAge > 75 ||
      !Number.isFinite(parsedIncome) ||
      parsedIncome < 0 ||
      !Number.isFinite(parsedLoans) ||
      parsedLoans < 0 ||
      !Number.isFinite(parsedChildren) ||
      parsedChildren < 0 ||
      !Number.isFinite(parsedSavings) ||
      parsedSavings < 0
    ) {
      setError('Please enter valid non-negative numbers (Age between 18 and 75).')
      return
    }
    setError(null)

    if (reduceMotion) {
      setDisplayCoverage(targetCoverage)
      return
    }
    const controls = animate(displayCoverage, targetCoverage, {
      duration: 0.45,
      ease: EASE,
      onUpdate: (v) => setDisplayCoverage(Math.round(v)),
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [age, monthlyIncome, loans, children, savings, reduceMotion])

  return (
    <section
      id='coverage-calculator'
      aria-labelledby='calculator-heading'
      className='border-t border-[#D6E7E8] bg-[#F0F8F8] py-14 font-[family-name:var(--font-figtree)] sm:py-20'
    >
      <div className={WRAP}>
        <SectionLabel number='04B' label='COVERAGE CALCULATOR' />
        <div className='mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end'>
          <h2
            id='calculator-heading'
            className='font-[family-name:var(--font-playfair)] text-[32px] leading-[1.1] font-bold tracking-tight text-[#003F46] sm:text-[42px]'
          >
            Estimate Your Protection Need.
          </h2>
          <p className='max-w-md text-[15px] leading-[1.6] text-[#647477]'>
            A simple Human Life Value estimate based on your income, obligations, children&apos;s education fund, and
            existing savings.
          </p>
        </div>

        <div className='grid gap-6 lg:grid-cols-12 lg:gap-8'>
          <div className='grid gap-4 rounded-2xl border border-[#D6E7E8] bg-[#FFFFFF] p-5 sm:grid-cols-2 sm:p-7 lg:col-span-7'>
            <div>
              <label htmlFor='calc-age' className='mb-1.5 block text-xs font-semibold tracking-wider uppercase text-[#003F46]'>
                Umar (Age)
              </label>
              <input
                id='calc-age'
                type='number'
                min={18}
                max={75}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className='min-h-11 w-full rounded-xl border border-[#D6E7E8] bg-[#F7FAFA] px-3.5 py-2.5 text-sm text-[#142D30] outline-none transition-colors focus:border-[#007D89]'
              />
            </div>

            <div>
              <label htmlFor='calc-income' className='mb-1.5 block text-xs font-semibold tracking-wider uppercase text-[#003F46]'>
                Mahana Income (PKR)
              </label>
              <input
                id='calc-income'
                type='number'
                min={0}
                step={5000}
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(e.target.value)}
                className='min-h-11 w-full rounded-xl border border-[#D6E7E8] bg-[#F7FAFA] px-3.5 py-2.5 text-sm text-[#142D30] outline-none transition-colors focus:border-[#007D89]'
              />
            </div>

            <div>
              <label htmlFor='calc-loans' className='mb-1.5 block text-xs font-semibold tracking-wider uppercase text-[#003F46]'>
                Mojooda Qarz / Loans (PKR)
              </label>
              <input
                id='calc-loans'
                type='number'
                min={0}
                step={10000}
                value={loans}
                onChange={(e) => setLoans(e.target.value)}
                className='min-h-11 w-full rounded-xl border border-[#D6E7E8] bg-[#F7FAFA] px-3.5 py-2.5 text-sm text-[#142D30] outline-none transition-colors focus:border-[#007D89]'
              />
            </div>

            <div>
              <label htmlFor='calc-children' className='mb-1.5 block text-xs font-semibold tracking-wider uppercase text-[#003F46]'>
                Bachon ki Tadaad (Children)
              </label>
              <input
                id='calc-children'
                type='number'
                min={0}
                max={15}
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className='min-h-11 w-full rounded-xl border border-[#D6E7E8] bg-[#F7FAFA] px-3.5 py-2.5 text-sm text-[#142D30] outline-none transition-colors focus:border-[#007D89]'
              />
            </div>

            <div className='sm:col-span-2'>
              <label htmlFor='calc-savings' className='mb-1.5 block text-xs font-semibold tracking-wider uppercase text-[#003F46]'>
                Mojooda Savings (PKR)
              </label>
              <input
                id='calc-savings'
                type='number'
                min={0}
                step={10000}
                value={savings}
                onChange={(e) => setSavings(e.target.value)}
                className='min-h-11 w-full rounded-xl border border-[#D6E7E8] bg-[#F7FAFA] px-3.5 py-2.5 text-sm text-[#142D30] outline-none transition-colors focus:border-[#007D89]'
              />
            </div>

            {error && (
              <p role='alert' className='text-xs font-medium text-[#007D89] sm:col-span-2'>
                {error}
              </p>
            )}
          </div>

          <div className='flex flex-col justify-between rounded-2xl bg-[#003F46] p-6 text-[#FFFFFF] sm:p-8 lg:col-span-5'>
            <div>
              <p className='font-[family-name:var(--font-ibm-plex-mono)] text-[11px] tracking-[0.18em] uppercase text-[#D6E7E8]'>
                Estimated Zaroori Coverage
              </p>
              <p className='mt-3 font-[family-name:var(--font-inter)] text-[32px] leading-tight font-black tracking-tight text-[#FFFFFF] sm:text-[40px]'>
                PKR {displayCoverage.toLocaleString('en-PK')}
              </p>
              <p className='mt-4 text-[14px] leading-relaxed text-[#D6E7E8]'>
                Ye sirf andaza hai, aap ki asal zaroorat ke liye consultation lein.
              </p>
            </div>

            <div className='mt-8'>
              <a
                href='#contact'
                className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#007D89] px-6 py-3 text-xs font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#005B64]'
              >
                <span>Request Consultation</span>
                <ArrowRight className='h-4 w-4' />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const CLAIMS_TABS = [
  { id: 'company' as const, label: 'Company Claims', shortLabel: 'Company', icon: Building2 },
  { id: 'death' as const, label: 'Death Claims', shortLabel: 'Death', icon: FileText },
  { id: 'health' as const, label: 'Health Claims', shortLabel: 'Health', icon: HeartPulse },
]

export function ClaimsSection() {
  const [activeTab, setActiveTab] = useState<'company' | 'death' | 'health'>('company')
  const reduce = useReducedMotion()

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveTab(CLAIMS_TABS[(idx + 1) % CLAIMS_TABS.length].id)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveTab(CLAIMS_TABS[(idx - 1 + CLAIMS_TABS.length) % CLAIMS_TABS.length].id)
    }
  }

  return (
    <section
      id='claims'
      aria-labelledby='claims-heading'
      className='border-t border-[#D6E7E8] bg-[#FFFFFF] py-14 font-[family-name:var(--font-figtree)] sm:py-20'
    >
      <div className={WRAP}>
        <SectionLabel number='05' label='CLAIMS' />
        <div className='mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end'>
          <SectionHeading id='claims-heading'>Claims Made Clear.</SectionHeading>
          <p className='max-w-md text-[15px] leading-[1.6] text-[#647477]'>
            The claims process in simple terms, so you know what to do when it matters most.
          </p>
        </div>

        {/* Segmented Pill Control */}
        <div className='overflow-x-auto pb-1'>
          <div
            role='tablist'
            aria-label='Claims categories'
            className='inline-flex min-w-full rounded-full border border-[#D6E7E8] bg-[#F0F8F8] p-1 sm:min-w-0'
          >
            {CLAIMS_TABS.map((tab, idx) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type='button'
                  role='tab'
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold tracking-[0.06em] uppercase whitespace-nowrap transition-colors sm:flex-none sm:px-5 ${
                    isActive ? 'text-[#FFFFFF]' : 'text-[#003F46] hover:text-[#007D89]'
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId={reduce ? undefined : 'claims-active-tab'}
                      transition={{ duration: 0.25, ease: EASE }}
                      className='absolute inset-0 rounded-full bg-[#007D89]'
                    />
                  )}
                  <Icon className='relative z-10 h-4 w-4 shrink-0' />
                  <span className='relative z-10 sm:hidden'>{tab.shortLabel}</span>
                  <span className='relative z-10 hidden sm:inline'>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Tab Panel */}
        <AnimatePresence mode='wait'>
          <m.div
            key={activeTab}
            role='tabpanel'
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE }}
            className='mt-6 rounded-2xl border border-[#D6E7E8] bg-[#F7FAFA] p-5 sm:p-8'
          >
            {activeTab === 'company' && (
              <div className='space-y-8'>
                <div>
                  <h3 className='font-[family-name:var(--font-playfair)] text-[20px] font-bold text-[#003F46]'>
                    Who can claim
                  </h3>
                  <div className='mt-3 grid gap-3 sm:grid-cols-3'>
                    {CLAIMS_DATA.company.whoCanClaim.map((item) => (
                      <div
                        key={item.title}
                        className='flex items-start gap-3 rounded-xl border border-[#D6E7E8] bg-[#FFFFFF] p-4'
                      >
                        <ShieldCheck className='mt-0.5 h-5 w-5 shrink-0 text-[#007D89]' />
                        <div>
                          <p className='text-sm font-semibold text-[#003F46]'>{item.title}</p>
                          <p className='mt-0.5 text-[13px] text-[#647477]'>{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className='font-[family-name:var(--font-playfair)] text-[20px] font-bold text-[#003F46]'>
                    How to report a claim
                  </h3>
                  <div className='mt-3 grid gap-3 sm:grid-cols-2'>
                    {CLAIMS_DATA.company.reportChannels.map((ch) => {
                      const Icon = ch.href?.startsWith('mailto:')
                        ? Mail
                        : ch.href?.startsWith('tel:')
                          ? Phone
                          : MapPin
                      const content = (
                        <div className='flex items-start gap-3 rounded-xl border border-[#D6E7E8] bg-[#FFFFFF] p-4 transition-colors hover:border-[#007D89]'>
                          <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E5F4F4] text-[#007D89]'>
                            <Icon className='h-4 w-4' />
                          </div>
                          <div className='min-w-0'>
                            <p className='text-sm font-semibold text-[#003F46]'>{ch.title}</p>
                            <p className='mt-0.5 text-[13px] break-words text-[#647477]'>{ch.detail}</p>
                          </div>
                        </div>
                      )
                      return ch.href ? (
                        <a key={ch.title} href={ch.href} className='block min-h-11'>
                          {content}
                        </a>
                      ) : (
                        <div key={ch.title}>{content}</div>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <h3 className='font-[family-name:var(--font-playfair)] text-[20px] font-bold text-[#003F46]'>
                    How it works
                  </h3>
                  <div className='relative mt-4 space-y-4 pl-8'>
                    <div aria-hidden className='absolute top-2 bottom-2 left-[13px] w-px bg-[#D6E7E8]' />
                    {CLAIMS_DATA.company.steps.map((s) => (
                      <div key={s.step} className='relative'>
                        <span className='absolute top-0.5 -left-8 flex h-7 w-7 items-center justify-center rounded-full bg-[#007D89] text-xs font-bold text-[#FFFFFF]'>
                          {s.step}
                        </span>
                        <p className='text-sm font-semibold text-[#003F46]'>{s.title}</p>
                        <p className='mt-0.5 text-[13px] text-[#647477]'>{s.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className='text-[13px] text-[#647477]'>{CLAIMS_DATA.company.note}</p>

                <a
                  href={CLAIMS_DATA.company.ctaHref}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#007D89] px-6 py-3 text-xs font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#005B64] sm:w-auto'
                >
                  <span>{CLAIMS_DATA.company.ctaLabel}</span>
                  <ExternalLink className='h-4 w-4' />
                </a>
              </div>
            )}

            {activeTab === 'death' && (
              <div className='space-y-6'>
                <div>
                  <h3 className='font-[family-name:var(--font-playfair)] text-[20px] font-bold text-[#003F46]'>
                    Documents you will need
                  </h3>
                  <ul className='mt-3 space-y-2.5'>
                    {CLAIMS_DATA.death.documents.map((doc) => (
                      <li
                        key={doc}
                        className='flex items-center gap-3 rounded-xl border border-[#D6E7E8] bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#142D30]'
                      >
                        <CheckCircle2 className='h-4 w-4 shrink-0 text-[#007D89]' />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='flex items-start gap-3 rounded-xl border border-[#D6E7E8] bg-[#E5F4F4] p-4 text-[14px] text-[#003F46]'>
                  <Info className='mt-0.5 h-5 w-5 shrink-0 text-[#007D89]' />
                  <p>{CLAIMS_DATA.death.callout}</p>
                </div>

                <a
                  href={CLAIMS_DATA.death.ctaHref}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#007D89] px-6 py-3 text-xs font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#005B64] sm:w-auto'
                >
                  <span>{CLAIMS_DATA.death.ctaLabel}</span>
                  <ExternalLink className='h-4 w-4' />
                </a>
              </div>
            )}

            {activeTab === 'health' && (
              <div className='space-y-6'>
                <p className='text-[15px] text-[#142D30]'>{CLAIMS_DATA.health.intro}</p>

                <div>
                  <h3 className='font-[family-name:var(--font-playfair)] text-[20px] font-bold text-[#003F46]'>
                    Documents you will need
                  </h3>
                  <ul className='mt-3 space-y-2.5'>
                    {CLAIMS_DATA.health.documents.map((doc) => (
                      <li
                        key={doc}
                        className='flex items-center gap-3 rounded-xl border border-[#D6E7E8] bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#142D30]'
                      >
                        <CheckCircle2 className='h-4 w-4 shrink-0 text-[#007D89]' />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                  <p className='mt-2.5 text-[13px] text-[#647477]'>{CLAIMS_DATA.health.listNote}</p>
                </div>

                <div className='flex items-start gap-3 rounded-xl border border-[#D6E7E8] bg-[#E5F4F4] p-4 text-[14px] text-[#003F46]'>
                  <Clock className='mt-0.5 h-5 w-5 shrink-0 text-[#007D89]' />
                  <p>{CLAIMS_DATA.health.highlight}</p>
                </div>

                <a
                  href={CLAIMS_DATA.health.helplineHref}
                  className='flex min-h-11 items-center gap-3 rounded-xl border border-[#D6E7E8] bg-[#FFFFFF] p-4 transition-colors hover:border-[#007D89]'
                >
                  <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E5F4F4] text-[#007D89]'>
                    <Phone className='h-4 w-4' />
                  </div>
                  <span className='text-sm font-semibold text-[#003F46]'>{CLAIMS_DATA.health.helplineLabel}</span>
                </a>

                <a
                  href={CLAIMS_DATA.health.ctaHref}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#007D89] px-6 py-3 text-xs font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#005B64] sm:w-auto'
                >
                  <span>{CLAIMS_DATA.health.ctaLabel}</span>
                  <ExternalLink className='h-4 w-4' />
                </a>
              </div>
            )}
          </m.div>
        </AnimatePresence>

        {/* Help Bar */}
        <div className='mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D6E7E8] bg-[#F0F8F8] p-5 sm:flex-row sm:items-center'>
          <p className='font-[family-name:var(--font-playfair)] text-[20px] font-bold text-[#003F46]'>
            Need help with a claim?
          </p>
          <a
            href={CONTACT_DATA.telHref}
            className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#007D89] px-6 py-3 text-xs font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#005B64] sm:w-auto'
          >
            <Phone className='h-4 w-4' />
            <span>Call Now</span>
          </a>
        </div>

        <p className='mt-4 text-[12px] leading-relaxed text-[#647477]'>{CLAIMS_DATA.disclaimer}</p>
      </div>
    </section>
  )
}

/* ------------------------------ Wrapper ------------------------------ */

export function BelowHeroPortfolio() {
  return (
    <LazyMotion features={domAnimation}>
      <AboutSection />
      <ExperienceSection />
      <AboutEfuLifeSection />
      <SolutionsSection />
      <ClaimsSection />
      <CoverageCalculatorSection />
      {ACHIEVEMENTS_DATA.length > 0 && <AchievementsSection />}
      {GALLERY_DATA.length > 0 && <GallerySection />}
      <ContactSection />
    </LazyMotion>
  )
}
