import type { ExperienceItem } from '../types'

export const experience: ExperienceItem[] = [
  {
    id: 'freelance',
    titleKey: 'experience.items.freelance.title',
    companyKey: 'experience.items.freelance.company',
    periodKey: 'experience.items.freelance.period',
    current: true,
    bulletKeys: [
      'experience.items.freelance.bullets.management',
      'experience.items.freelance.bullets.kioscontrol',
      'experience.items.freelance.bullets.modasVanina',
      'experience.items.freelance.bullets.gatheringHR',
      'experience.items.freelance.bullets.products',
      'experience.items.freelance.bullets.advisory',
    ],
  },
  {
    id: 'utn-metrics',
    titleKey: 'experience.items.utnMetrics.title',
    companyKey: 'experience.items.utnMetrics.company',
    periodKey: 'experience.items.utnMetrics.period',
    bulletKeys: [
      'experience.items.utnMetrics.bullets.app',
      'experience.items.utnMetrics.bullets.team',
      'experience.items.utnMetrics.bullets.quality',
    ],
  },
  {
    id: 'utn-emprende',
    titleKey: 'experience.items.utnEmprende.title',
    companyKey: 'experience.items.utnEmprende.company',
    periodKey: 'experience.items.utnEmprende.period',
    bulletKeys: [
      'experience.items.utnEmprende.bullets.system',
      'experience.items.utnEmprende.bullets.logistics',
    ],
  },
]
