export type SolutionIconKey =
  | 'shield'
  | 'users'
  | 'graduation'
  | 'coins'
  | 'heart'
  | 'landmark'
  | 'chart'
  | 'briefcase'

export type SolutionItem = {
  id: string
  icon: SolutionIconKey
  title: string
  short: string
  full: string
}

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'life-insurance',
    icon: 'shield',
    title: 'Life Insurance',
    short: 'Financial protection for your loved ones.',
    full: 'Structured life insurance approaches designed to help protect the financial well-being of your loved ones.',
  },
  {
    id: 'family-protection',
    icon: 'users',
    title: 'Family Protection',
    short: 'Support household stability through life stages.',
    full: 'Comprehensive family protection concepts aimed at supporting household stability across changing life stages.',
  },
  {
    id: 'education-planning',
    icon: 'graduation',
    title: 'Education Planning',
    short: "Prepare steadily for children's education.",
    full: "Long-term financial planning approaches to help families prepare for their children's educational milestones.",
  },
  {
    id: 'retirement-planning',
    icon: 'coins',
    title: 'Retirement Planning',
    short: 'Build readiness for an independent retirement.',
    full: 'Thoughtful financial planning considerations to support a more prepared and independent retirement.',
  },
  {
    id: 'health-insurance',
    icon: 'heart',
    title: 'Health Insurance',
    short: 'Address eligible healthcare expenses.',
    full: 'Coverage options that can help address eligible healthcare expenses, subject to policy terms and conditions.',
  },
  {
    id: 'family-takaful',
    icon: 'landmark',
    title: 'Family Takaful',
    short: 'Shariah-compliant family protection options.',
    full: 'Shariah-compliant protection options designed around mutual cooperation and ethical financial principles.',
  },
  {
    id: 'savings-investment-planning',
    icon: 'chart',
    title: 'Savings & Investment Planning',
    short: 'Long-term savings and investment-linked options.',
    full: 'Explore long-term savings and investment-linked options to help achieve future financial goals.',
  },
  {
    id: 'business-protection',
    icon: 'briefcase',
    title: 'Business Protection',
    short: 'Protection for business owners and continuity.',
    full: 'Explore financial protection considerations for business owners, employees and business continuity.',
  },
]
