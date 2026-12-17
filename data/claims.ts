export const CLAIMS_DATA = {
  company: {
    whoCanClaim: [
      { title: 'Nominee', detail: 'Designated beneficiary' },
      { title: 'Guardian', detail: 'If the nominee is a minor' },
      { title: 'Life Assured', detail: 'In living benefit claims' },
    ],
    reportChannels: [
      {
        title: 'Nearest EFU Life Branch',
        detail: 'Visit any EFU Life Assurance Ltd. branch in person',
        href: undefined,
      },
      {
        title: 'Claim Operations Department',
        detail: 'EFU Life House, Plot No. 112, 8th East Street, Phase 1, DHA, Karachi',
        href: undefined,
      },
      {
        title: 'Email',
        detail: 'cod@efulife.com',
        href: 'mailto:cod@efulife.com',
      },
      {
        title: 'Phone (UAN)',
        detail: '111-338-111',
        href: 'tel:111338111',
      },
    ],
    steps: [
      { step: '1', title: 'Intimate the claim', detail: 'Report the claim as soon as possible.' },
      { step: '2', title: 'Submit the required documents', detail: 'Provide the completed forms and supporting records.' },
      {
        step: '3',
        title: 'Review, decision and payment',
        detail: 'Payment is made to the nominee or life assured after identification.',
      },
    ],
    note: 'Further documents may be requested depending on the nature of the claim and the plan.',
    ctaLabel: 'Official Claims Page',
    ctaHref: 'https://www.efulife.com/our-claims',
  },
  death: {
    documents: [
      'Hospital death certificate',
      'NADRA / Union Council death certificate',
      'CNIC copies of the claimant and the deceased',
      'Original policy documents',
      "Copy of the claimant's cheque leaf",
    ],
    callout: 'Additional documents may be requested depending on your plan. Please report the claim as soon as possible.',
    ctaLabel: 'Download Death Claim Form',
    ctaHref: 'https://www.efulife.com/assets/documents/Death-Claim-Form.pdf',
  },
  health: {
    intro: 'Claims for eligible treatment are subject to the policy terms and conditions.',
    documents: ['Claim form', 'Medical bills and receipts', 'Prescriptions and treatment details'],
    listNote: 'See the official page for the final list.',
    highlight: 'Once all required documents are received and the treatment is covered, payment is made within 15 working days.',
    helplineLabel: 'Health claims helpline 111-432-584 (111-Health)',
    helplineHref: 'tel:111432584',
    ctaLabel: 'How to File a Health Claim',
    ctaHref: 'https://efulife.com/health/how-to-file-a-claim.php',
  },
  disclaimer:
    'This information is for general guidance only. Please confirm the terms and required documents for your plan with the official EFU Life website or claims department. This is not the official website of EFU Life Assurance Ltd.',
} as const
