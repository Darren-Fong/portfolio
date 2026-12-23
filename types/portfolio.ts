// Data storage interface
export interface PortfolioData {
  hero: {
    name: string
    nameZh: string
    title: string
    titleZh: string
    description: string
    descriptionZh: string
  }
  about: {
    intro: string
    introZh: string
    journey: string
    journeyZh: string
    beyond: string
    beyondZh: string
  }
  projects: Array<{
    title: string
    titleZh: string
    description: string
    descriptionZh: string
    technologies: string[]
    githubUrl: string
    liveUrl?: string
    stars?: number
    forks?: number
  }>
  competitions: {
    en: Array<{
      category: string
      items: Array<{
        name: string
        year: string
        award?: string
        description?: string
      }>
    }>
    zh: Array<{
      category: string
      items: Array<{
        name: string
        year: string
        award?: string
        description?: string
      }>
    }>
  }
  education: Array<{
    type: 'education' | 'certification'
    institution: string
    institutionZh: string
    degree: string
    degreeZh: string
    year: string
    details?: string
    detailsZh?: string
    score?: string
  }>
  skills: Array<{
    category: string
    categoryZh: string
    skills: Array<{
      name: string
      level: number
    }>
  }>
  organizations: Array<{
    type: 'school' | 'club' | 'external'
    name: string
    nameZh: string
    role: string
    roleZh: string
    period: string
    description: string
    descriptionZh: string
    achievements?: string[]
    achievementsZh?: string[]
  }>
  contact: {
    email: string
    phone: string
    location: string
    locationZh: string
    github: string
    linkedin: string
  }
}

// Default data structure
export const defaultData: PortfolioData = {
  hero: {
    name: 'Darren Fong',
    nameZh: '方子維',
    title: 'F5 Student, Ying Wa College',
    titleZh: '英華書院中五學生',
    description:
      'Building assistive iOS apps, automatic flood-defence hardware, and student tech communities across Hong Kong.',
    descriptionZh:
      '來自香港英華書院的學生開發者，專注於軟件工程、硬件發明及學生科技社群。',
  },
  about: {
    intro:
      "I'm Darren Fong, a Form 5 student at Ying Wa College in Hong Kong.",
    introZh: '我是 Darren Fong，香港英華書院中五學生。',
    journey:
      'Recognised as a Conrad Innovator (2025), IEIG Geneva Bronze Medalist (2026), and Spatial Computing Overall Champion (2025).',
    journeyZh:
      '曾獲日內瓦國際發明展銅獎（2026）、Conrad Innovator（2025）及空間計算應用挑戰賽全場總冠軍（2025）。',
    beyond:
      'Serving as President of HKJSTU, former Chairman of Ying Wa College I.T. & Computer Society, and MUN committee chair.',
    beyondZh:
      '現任香港聯校科技聯盟（HKJSTU）主席、前英華書院資訊科技學會主席，並積極參與模擬聯合國。',
  },
  projects: [],
  competitions: {
    en: [],
    zh: [],
  },
  education: [],
  skills: [],
  organizations: [],
  contact: {
    email: 'mail@darrenfong.net',
    phone: '+852 9067 8933',
    location: 'Hong Kong',
    locationZh: '香港',
    github: 'https://github.com/darren-fong',
    linkedin: 'https://linkedin.com/in/darrenfongtw',
  },
}
