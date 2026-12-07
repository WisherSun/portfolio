// Everything personal lives here. Links left as '' are not clickable yet.
export const site = {
  name: 'Olena Kolomiichuk',
  role: 'Graphic Designer',
  email: 'lenafcdk@gmail.com',
  phone: '+380951794650',
  phoneLabel: '+380 95 179 46 50',
  location: 'Ukraine',
  // PDF in /public. If left empty, "Download CV" opens an email requesting the CV.
  cvUrl: '/Olena_Kolomiichuk_Graphic_Designer_CV.pdf',
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Works' },
  { id: 'contact', label: 'Contact' },
]

export const disciplines = ['Typography', 'Visual Identity', 'Illustration', 'Front-end']

// value parts: a number counts up, { accent } is shown in the accent color, a string is plain.
export const metrics = [
  {
    label: 'Global Impact',
    value: [3300, { accent: '+' }],
    text: 'Design assets published on international marketplaces.',
  },
  {
    label: 'Experience',
    value: [7, { accent: ' Years' }],
    text: 'In graphic design, with work on Freepik, Shutterstock, and Envato Elements.',
  },
  {
    label: 'Dual Discipline',
    value: ['Designer', { accent: ' & ' }, 'Dev'],
    text: 'Bridging refined aesthetic craft with semantic, accessible front-end web engineering.',
  },
]

export const skillGroups = [
  {
    title: 'Design',
    items: [{ name: 'Figma' }, { name: 'Adobe Illustrator' }, { name: 'Adobe Photoshop' }],
  },
  {
    title: 'Development',
    items: [
      { name: 'HTML & CSS' }, { name: 'JavaScript' }, { name: 'React' },
      { name: 'REST API' }, { name: 'Supabase' }, { name: 'Git' },
    ],
  },
  {
    title: 'AI tools',
    items: [{ name: 'Claude' }, { name: 'Claude Code' }, { name: 'Google Stitch' }],
  },
  {
    title: 'Languages',
    items: [
      { name: 'Italian', level: 'Good command' },
      { name: 'English', level: 'B1–B2' },
      { name: 'Ukrainian', level: 'Native' },
      { name: 'Russian', level: 'Advanced' },
    ],
  },
]

export const experience = [
  {
    period: '2019 – Present',
    title: 'Graphic Content Contributor',
    place: 'Freepik, Shutterstock',
    note: '3,300+ design assets published',
  },
  {
    period: '2022 – 2024',
    title: 'Graphic Designer (Freelance)',
    place: 'Envato Elements',
    note: 'Designed graphic assets for the marketplace',
  },
  {
    period: '2024 – 2026',
    title: 'Front-End Development Teacher',
    place: '“LOGIKA” Programming School, Ukraine',
    note: 'Taught HTML, CSS and JavaScript to students',
  },
  {
    period: 'Oct 2024 – Feb 2025',
    title: 'Front-End Developer (Trainee)',
    place: 'GDP Analytics, Italy',
    note: 'Front-end development of web interfaces',
  },
  {
    period: 'Dec 2025 – Jun 2026',
    title: 'Software Engineer',
    place: 'Trypillia Paper and Cardboard Mill, Ukraine',
    note: 'Backend development and database management',
  },
]

export const education = [
  {
    year: 2024,
    period: 'Sep 2023 – Dec 2024',
    title: 'Master’s Degree in Computer Science',
    place: 'State University “Kyiv Aviation Institute”, Kyiv, Ukraine',
  },
  {
    year: 2017,
    period: 'Sep 2014 – May 2017',
    title: 'Bachelor’s Degree in Construction',
    place: 'Kyiv National University of Construction and Architecture',
  },
  {
    year: 2014,
    period: 'Sep 2010 – May 2014',
    title: 'Junior Specialist Diploma in Building Design',
    place:
      'College of Construction, Architecture and Design, Kyiv National University of Construction and Architecture',
  },
]

export const socials = [
  { label: 'Portfolio', name: 'Freepik', note: '3,300+ Assets', url: 'https://magnific.com/author/user16565305' },
  { label: 'Inspiration', name: 'Pinterest', note: 'Boards & Type', url: 'https://www.pinterest.com/SunWisher_/' },
  { label: 'Development', name: 'GitHub', note: 'Code Repos', url: 'https://github.com/WisherSun' },
  { label: 'Network', name: 'LinkedIn', note: 'Professional', url: 'https://www.linkedin.com/in/olena-kolomiichuk/' },
]
