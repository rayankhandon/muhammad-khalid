export type ClaimStat = {
  prefix: string
  number: number
  decimals: number
  suffix: string
  label: string
}

export const CLAIMS_DATA = {
  totalPaidLifetime: '',
  totalPaid2025: 'PKR 11.96 Billion',
  company: [
    {
      prefix: 'PKR ',
      number: 800,
      decimals: 0,
      suffix: ' Million+',
      label: 'Paid towards supplementary benefits (hospitalization, disability, critical illness)',
    },
    {
      prefix: 'PKR ',
      number: 300,
      decimals: 0,
      suffix: ' Million+',
      label: 'Paid towards inclusive insurance claims in 2025',
    },
  ] satisfies ClaimStat[],
  death: [
    {
      prefix: 'PKR ',
      number: 4.12,
      decimals: 2,
      suffix: ' Billion',
      label: 'Death claims paid',
    },
    {
      prefix: 'PKR ',
      number: 82.3,
      decimals: 1,
      suffix: ' Million',
      label: 'Largest death claim paid',
    },
  ] satisfies ClaimStat[],
  health: [
    {
      prefix: 'PKR ',
      number: 7.04,
      decimals: 2,
      suffix: ' Billion',
      label: 'Health claims paid',
    },
  ] satisfies ClaimStat[],
  sourceLine: 'Figures for 2025. Source: EFU Life Claims Newsletter 2025 and efulife.com.',
  disclaimer:
    'This information is for general guidance only. Please confirm the terms and required documents for your plan with the official EFU Life website or claims department. This is not the official website of EFU Life Assurance Ltd.',
} as const
