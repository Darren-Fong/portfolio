export interface MediaItem {
  src: string
  caption: string
  category:
    | 'Geneva IEIG'
    | 'London BETT'
    | 'HKJSTU & Events'
    | 'Competitions'
    | 'Model UN'
  year: string
  fit?: 'cover' | 'contain'
}

export interface ProjectItem {
  id: string
  num: string
  title: string
  category: string
  year: string
  badge?: string
  description: string
  technologies: string[]
  image?: string
  imageFit?: 'cover' | 'contain'
  imagePosition?: string
  githubUrl?: string
  liveUrl?: string
  liveLabel?: string
}

export interface HonourEntry {
  title: string
  year: string
  location?: string
  award: string
  detail: string
}

export interface HonourGroupCard {
  id: string
  num: string
  groupLabel: string
  period: string
  heading: string
  entries: HonourEntry[]
  photos?: Array<{
    src: string
    caption: string
    fit?: 'cover' | 'contain'
  }>
}

export interface RoleItem {
  id: string
  org: string
  role: string
  period: string
  summary: string
  highlights: string[]
  photos?: Array<{
    src: string
    caption: string
  }>
}

export interface MunItem {
  conference: string
  committee: string
  role: string
}

export const PORTFOLIO_CONTENT = {
  hero: {
    name: 'Darren Fong',
    majorRole: 'Conrad Innovator',
    subtitle: 'Hong Kong',
    location: 'Hong Kong',
    headline: 'Student Developer.',
    description:
      'Building assistive software, hardware prototypes, and student tech communities — from Hong Kong to London and Geneva.',
    quickFacts: [
      'Conrad Innovator',
      'IEIG Geneva Bronze Medalist',
      'HKUST I.ELITE Scholar',
      'HKU Academy for the Talented',
    ],
  },
  about: {
    photoUrl:
      'https://ax3cea16imrhbcqu.public.blob.vercel-storage.com/_XT47704.jpeg',
    school: 'Ying Wa College',
    grade: 'Form 5 · Hong Kong',
    paragraphs: [
      "I'm Darren Fong, a Form 5 student at Ying Wa College and the 2nd President of the Hong Kong Joint School Technology Union (HKJSTU). I'm focused on bridging gaps between schools, digitally empowering students, and building practical tech projects.",
      'From leading HKJSTU initiatives like RetroWeb HK and InnoGala 2026 to exhibiting engineering prototypes in Geneva and London, teaching C++ in school, and chairing Model UN committees, I enjoy turning technical ideas into real community impact.',
    ],
    programmes: [
      {
        institution: 'HKUST',
        title: 'I.ELITE Scholar',
      },
      {
        institution: 'HKU',
        title: 'Academy for the Talented Member',
      },
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'Python', 'C++'],
  },
  projects: [
    {
      id: 'hkjstu-website',
      num: '01',
      title: 'HKJSTU Website',
      category: 'Web · Organisation',
      year: '2026',
      badge: 'Hong Kong Joint School Technology Union',
      description:
        'Official web presence for the Hong Kong Joint School Technology Union (HKJSTU), connecting secondary schools across Hong Kong and showcasing RetroWeb HK and InnoGala 2026.',
      technologies: ['Web', 'HKJSTU'],
      image: '/media/project-hkjstu.jpg',
      liveUrl: 'https://hkjstu.org',
      liveLabel: 'Visit Site',
    },
    {
      id: 'vitalis-website',
      num: '02',
      title: 'Vitalis Website',
      category: 'Web · JA HK',
      year: '2025',
      badge: 'Vitalis Tech Department',
      description:
        'Official website built as a member of the Vitalis Tech Department (Ying Wa College, Junior Achievement Hong Kong Company Programme), presenting the sustainability mission and products.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      image: '/media/project-vitalis-web.jpg',
      liveUrl: 'https://ja-vitalis.vercel.app',
      liveLabel: 'Visit Site',
    },
    {
      id: 'vitalis-app',
      num: '03',
      title: 'Vitalis App',
      category: 'iOS / App Store',
      year: '2025',
      badge: 'Published on App Store',
      description:
        'Companion iPad and iPhone app published on the Apple App Store for Vitalis under the JA HK Company Programme — featuring the VitaQuest board game calculator, summary dashboard, and Vitalis AI sustainability assistant.',
      technologies: ['iOS / iPadOS', 'App Store'],
      image: '/media/project-vitalis-app.jpg',
      imagePosition: '50% 12%',
      liveUrl:
        'https://apps.apple.com/us/search?term=Vitalis%20Tsz%20Wai%20Darren%20FONG',
      liveLabel: 'App Store',
    },
    {
      id: 'colourblind-camera',
      num: '04',
      title: 'Colourblind Camera',
      category: 'iOS Assistive App',
      year: '2025',
      badge: 'Conrad Innovator 2025',
      description:
        'Assistive iOS application developed in Swift to help colourblind users distinguish visual data through real-time camera contrast filters and dynamic line-pattern conversion for complex charts.',
      technologies: ['Swift', 'iOS', 'Accessibility'],
      githubUrl: 'https://github.com/darren-fong/colourblind_camera',
    },
    {
      id: 'flood-defence',
      num: '05',
      title: 'Automatic Flood Defence System',
      category: 'Hardware & Invention',
      year: '2026',
      badge: 'IEIG Geneva Bronze & NRCT Award',
      description:
        'Automated flood-defence system exhibited at the International Exhibition of Inventions Geneva (IEIG) 2026 in the Young Talents Group, continuously refined with international inventors.',
      technologies: ['Hardware', 'Automation', 'Prototyping'],
      image: '/media/project-flood-defence.jpg',
    },
    {
      id: 'hivenautic',
      num: '06',
      title: 'HiveNautic',
      category: 'Marine Robotics',
      year: '2025',
      badge: 'Winning Team',
      description:
        'Aquatic robotic system built with Ying Wa College teammates for the Jockey Club Marine Plastic Innovative Challenge to collect marine plastic waste efficiently.',
      technologies: ['Robotics', 'Marine Engineering', 'Prototyping'],
    },
    {
      id: 'portfolio-website',
      num: '07',
      title: 'Personal Portfolio',
      category: 'Web',
      year: '2026',
      badge: 'darrenfong.net',
      description:
        'My personal portfolio website featuring scroll-driven horizontal showcases, stacking milestone cards, and clean monochrome typography.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Web'],
      image: '/media/project-portfolio.jpg',
      githubUrl: 'https://github.com/darren-fong/portfolio',
      liveUrl: 'https://darrenfong.net',
      liveLabel: 'Live Site',
    },
  ] as ProjectItem[],
  honourGroups: [
    {
      id: 'ieig-geneva',
      num: '01',
      groupLabel: 'International Exhibition',
      period: '2026',
      heading: 'International Exhibition of Inventions Geneva (IEIG)',
      entries: [
        {
          title: 'International Exhibition of Inventions Geneva (IEIG)',
          year: '2026',
          location: 'Geneva, Switzerland',
          award:
            'IEIG Official Bronze Medal (Young Talents Group) & Thailand Award for the Best International Invention & Innovation (NRCT)',
          detail:
            'Participated as a Young Talents exhibitor presenting an automatic flood defence system, learning from international inventors to further enhance and improve the system.',
        },
      ],
      photos: [
        {
          src: '/media/ieig-booth.jpg',
          caption: 'Auto-Deploying Flood Defense System booth at IEIG Geneva 2026',
        },
        {
          src: '/media/ieig-diplome.jpg',
          caption: 'Receiving the IEIG Official Bronze Medal & Diplôme in Geneva',
        },
        {
          src: '/media/ieig-nrct.jpg',
          caption: 'Receiving the NRCT Thailand Award for Best International Invention',
        },
      ],
    },
    {
      id: 'bett-london',
      num: '02',
      groupLabel: 'International Exhibition',
      period: '2024',
      heading: 'BETT Show (London)',
      entries: [
        {
          title: 'BETT Show (London)',
          year: '2024',
          location: 'London, United Kingdom',
          award: 'Student Exhibitor',
          detail:
            'Exhibited as a student exhibitor showcasing Chinese culture through fischertechnik and micro:bit technology on an international stage.',
        },
      ],
      photos: [
        {
          src: '/media/bett-london.jpg',
          caption: 'Ying Wa College team outside ExCeL London for BETT Show 2024',
        },
      ],
    },
    {
      id: 'conrad-challenge',
      num: '03',
      groupLabel: 'Honour',
      period: '2025',
      heading: 'The Conrad Challenge',
      entries: [
        {
          title: 'The Conrad Challenge',
          year: '2025',
          location: 'International',
          award: 'Conrad Innovator',
          detail:
            'Recognised as a Conrad Innovator through Colourblind Camera, an iOS assistive application developed in Swift to help colourblind users distinguish visual data via real-time camera contrast filters and dynamic line-pattern conversion for complex charts.',
        },
      ],
      photos: [
        {
          src: '/media/conrad-certificate.jpg',
          caption: '2025–2026 Conrad Innovator Official Certificate (OptiCare)',
          fit: 'contain',
        },
      ],
    },
    {
      id: 'spatial-computing',
      num: '04',
      groupLabel: 'Competition',
      period: '2025',
      heading: 'Spatial Computing 空間計算應用挑戰賽',
      entries: [
        {
          title: 'Spatial Computing 空間計算應用挑戰賽',
          year: '2025',
          location: 'Hong Kong',
          award: 'Secondary School Overall Champion + 5+ Category Awards',
          detail:
            'Achieved Secondary School Overall Champion and earned over five other category awards, showcasing skills in spatial computing and limited-time game design.',
        },
      ],
      photos: [
        {
          src: '/media/spatial-computing.jpg',
          caption: 'Overall Champion & category awards at Spatial Computing 2025',
        },
      ],
    },
    {
      id: 'olympiads',
      num: '05',
      groupLabel: 'Olympiads',
      period: '2024 – 2026',
      heading: 'AI & Informatics Olympiads',
      entries: [
        {
          title:
            'International Olympiad on Artificial Intelligence (HK) · Hong Kong Olympiad on Informatics · National Olympiad on Informatics (Hong Kong)',
          year: '2024 – 2026',
          location: 'Hong Kong',
          award: 'Olympiad Participant',
          detail:
            'Participated across AI and Informatics olympiads (IOAI HK, HKOI, NOI HK), demonstrating technical capabilities and problem-solving in computing.',
        },
      ],
    },
    {
      id: 'robotics-cyber',
      num: '06',
      groupLabel: 'STEM & Robotics',
      period: '2023 – 2025',
      heading: 'Robotics & Cybersecurity',
      entries: [
        {
          title: 'Jockey Club Marine Plastic Innovative Challenge',
          year: '2025',
          location: 'Hong Kong',
          award: 'Winning Team (HiveNautic)',
          detail:
            'Engineered an aquatic robotic system for collecting marine plastic waste with Ying Wa College teammates.',
        },
        {
          title: 'MakeX Robotics Competition',
          year: '2023 – 2025',
          location: 'Hong Kong',
          award: 'Ying Wa College Robotics Team',
          detail:
            'Designed, built, and programmed competitive robots across multiple seasons.',
        },
        {
          title: "Cyber Defender's Carnival — Booth Game Design",
          year: '2023',
          location: 'Hong Kong',
          award: 'Overall Champion & Group Champion',
          detail:
            'Built an interactive public booth game educating visitors on e-shopping fraud and online scams.',
        },
      ],
      photos: [
        {
          src: '/media/makex-robotics.jpg',
          caption: 'Ying Wa College team at MakeX Robotics Competition Hong Kong',
        },
        {
          src: '/media/cyber-carnival.jpg',
          caption: "Overall Champion at Cyber Defenders' Carnival (Scameter+)",
        },
        {
          src: '/media/hivenautic-pitch.jpg',
          caption: 'Presenting HiveNautic at the Marine Plastic Innovative Challenge',
        },
      ],
    },
  ] as HonourGroupCard[],
  roles: [
    {
      id: 'hkjstu',
      org: 'Hong Kong Joint School Technology Union (HKJSTU)',
      role: '2nd President',
      period: '2026 – Present',
      summary:
        'Serving as the 2nd President of HKJSTU, continuing the goal of bridging gaps between schools and digitally empowering all minds.',
      highlights: [
        'Made HKJSTU a supporting organisation of InnoGala 2026',
        "Hosted RetroWeb HK — focused on making websites for Hong Kong's historical shops, building real social impact while cultivating student interest in technology",
      ],
      photos: [
        {
          src: '/media/hkjstu-innogala-team.jpg',
          caption: 'HKJSTU executive team at InnoGala 2026',
        },
        {
          src: '/media/retroweb-ceremony.jpg',
          caption: 'RetroWeb HK Closing Ceremony',
        },
        {
          src: '/media/hkjstu-innogala-stage.jpg',
          caption: 'InnoGala 2026 supporting organisation stage recognition',
        },
      ],
    },
    {
      id: 'ywc-itcs',
      org: 'I.T. & Computer Society (ITCS), Ying Wa College',
      role: 'Chairman',
      period: '2025 – 2026',
      summary:
        'Hosted school and joint-school events while deepening collaboration with other schools and HKJSTU.',
      highlights: [
        'Hosted Bit Dash, a joint-school game jam during Christmas, and co-organised RetroWeb, the joint-school web development competition',
        'Hosted in-school events including office visits and workshops with Google (Hong Kong) and Goodnotes',
        'Taught a regular 3-month C++ workshop in school',
      ],
      photos: [
        {
          src: '/media/hkjstu-booth.jpg',
          caption: 'Student tech showcase booth & joint-school highlights',
        },
      ],
    },
    {
      id: 'innoboys',
      org: 'Innoboys, Ying Wa College',
      role: 'Member',
      period: '2023 – Present',
      summary:
        'Ying Wa College student innovation and robotics team designing hardware, robotics, and technology solutions for local and international competitions.',
      highlights: [
        'Won Winning Team at the Jockey Club Marine Plastic Innovative Challenge (HiveNautic)',
        'Competed in MakeX Robotics Competition across multiple seasons',
        "Won Overall Champion & Group Champion at Cyber Defender's Carnival 2023 Booth Game Design Competition",
      ],
      photos: [
        {
          src: '/media/makex-robotics.jpg',
          caption: 'MakeX Robotics Competition Hong Kong',
        },
        {
          src: '/media/cyber-carnival.jpg',
          caption: "Cyber Defenders' Carnival Overall Champion",
        },
      ],
    },
  ] as RoleItem[],
  mun: [
    { conference: 'ICEMUN 2026', committee: 'ECOSOC', role: 'Deputy Chair' },
    { conference: 'VSAMUN XVI', committee: 'HRC', role: 'Co-Chair' },
    { conference: 'TLMUN I', committee: 'LegCo', role: 'Head Chair' },
  ] as MunItem[],
  munPhotos: [
    {
      src: '/media/mun-legco.jpg',
      caption: 'TLMUN I — Legislative Council (LegCo) Head Chair on stage',
    },
    {
      src: '/media/mun-dais.jpg',
      caption: 'VSAMUN XVI - Human Rights Council (HRC) Co-Chair on stage',
    },
  ],
  gallery: [
    {
      src: '/media/ieig-booth.jpg',
      caption: 'Auto-Deploying Flood Defense System booth — IEIG Geneva 2026',
      category: 'Geneva IEIG',
      year: '2026',
    },
    {
      src: '/media/ieig-demo.jpg',
      caption: 'Demonstrating the automatic flood defence prototype in Lab Jeunesse',
      category: 'Geneva IEIG',
      year: '2026',
    },
    {
      src: '/media/ieig-diplome.jpg',
      caption: 'IEIG Official Bronze Medal & Diplôme — Salon International des Inventions de Genève',
      category: 'Geneva IEIG',
      year: '2026',
    },
    {
      src: '/media/ieig-nrct.jpg',
      caption: 'Receiving the NRCT Thailand Award for Best International Invention & Innovation',
      category: 'Geneva IEIG',
      year: '2026',
    },
    {
      src: '/media/ieig-flag.jpg',
      caption: 'Ying Wa College delegation at Inventions Geneva',
      category: 'Geneva IEIG',
      year: '2026',
    },
    {
      src: '/media/ieig-lab.jpg',
      caption: 'Meeting exhibition guests at Lab Jeunesse, IEIG Geneva',
      category: 'Geneva IEIG',
      year: '2026',
    },
    {
      src: '/media/bett-london.jpg',
      caption: 'ExCeL London — BETT Show 2024 UK & France Study Tour',
      category: 'London BETT',
      year: '2024',
    },
    {
      src: '/media/hkjstu-innogala-team.jpg',
      caption: 'HKJSTU executive team at InnoGala 2026',
      category: 'HKJSTU & Events',
      year: '2026',
    },
    {
      src: '/media/hkjstu-innogala-stage.jpg',
      caption: 'HKJSTU on stage as supporting organisation of InnoGala 2026',
      category: 'HKJSTU & Events',
      year: '2026',
    },
    {
      src: '/media/retroweb-ceremony.jpg',
      caption: 'RetroWeb HK Closing Ceremony — websites for Hong Kong historical shops',
      category: 'HKJSTU & Events',
      year: '2026',
    },
    {
      src: '/media/hkjstu-booth.jpg',
      caption: 'HKJSTU exhibition booth showcasing joint-school tech initiatives',
      category: 'HKJSTU & Events',
      year: '2026',
    },
    {
      src: '/media/conrad-certificate.jpg',
      caption: '2025–2026 Conrad Innovator Official Certificate (OptiCare)',
      category: 'Competitions',
      year: '2025',
      fit: 'contain',
    },
    {
      src: '/media/spatial-computing.jpg',
      caption: 'Spatial Computing 空間計算應用挑戰賽 — Overall Champion & 5+ awards',
      category: 'Competitions',
      year: '2025',
    },
    {
      src: '/media/hivenautic-pitch.jpg',
      caption: 'Presenting HiveNautic at the Marine Plastic Innovative Challenge',
      category: 'Competitions',
      year: '2025',
    },
    {
      src: '/media/makex-robotics.jpg',
      caption: 'Ying Wa College team at MakeX Robotics Competition Hong Kong',
      category: 'Competitions',
      year: '2024',
    },
    {
      src: '/media/cyber-carnival.jpg',
      caption: "Overall Champion at Cyber Defenders' Carnival Booth Game Design",
      category: 'Competitions',
      year: '2023',
    },
    {
      src: '/media/mun-legco.jpg',
      caption: 'TLMUN I — Legislative Council (LegCo) Head Chair',
      category: 'Model UN',
      year: '2026',
    },
    {
      src: '/media/mun-dais.jpg',
      caption: 'VSAMUN XVI — Human Rights Council (HRC) Co-Chair',
      category: 'Model UN',
      year: '2026',
    },
  ] as MediaItem[],
  contact: {
    phone: '+852 9067 8933',
    email: 'mail@darrenfong.net',
    location: 'Hong Kong',
    website: 'https://darrenfong.net',
    github: 'https://github.com/darren-fong',
    linkedin: 'https://linkedin.com/in/darrenfongtw',
  },
}
