// Everything personal lives here. Links left as '' are not clickable yet.
// A text is either a plain string (same in both languages) or { en, uk }.
export const site = {
  name: { en: 'Olena Kolomiichuk', uk: 'Олена Коломійчук' },
  role: { en: 'Graphic Designer', uk: 'Графічна дизайнерка' },
  email: 'lenafcdk@gmail.com',
  phone: '+380951794650',
  phoneLabel: '+380 95 179 46 50',
  location: { en: 'Ukraine', uk: 'Україна' },
  // PDF in /public. If left empty, "Download CV" opens an email requesting the CV.
  cvUrl: '/Olena_Kolomiichuk_Graphic_Designer_CV.pdf',
}

export const navItems = [
  { id: 'about', label: { en: 'About', uk: 'Про мене' } },
  { id: 'works', label: { en: 'Works', uk: 'Роботи' } },
  { id: 'contact', label: { en: 'Contact', uk: 'Контакти' } },
]

export const disciplines = [
  { en: 'Typography', uk: 'Типографіка' },
  { en: 'Visual Identity', uk: 'Графічний дизайн' },
  { en: 'Illustration', uk: 'Ілюстрація' },
  { en: 'Front-end', uk: 'Фронтенд' },
]

// value parts: a number counts up, { accent } is shown in the accent color, a string is plain.
export const metrics = [
  {
    label: { en: 'Global Impact', uk: 'Глобальний вплив' },
    value: [3300, { accent: '+' }],
    text: {
      en: 'Design assets published on international marketplaces.',
      uk: 'Дизайн-ресурсів опубліковано на міжнародних маркетплейсах.',
    },
  },
  {
    label: { en: 'Experience', uk: 'Досвід' },
    value: [7, { accent: { en: ' Years', uk: ' років' } }],
    text: {
      en: 'In graphic design, with work on Freepik, Shutterstock, and Envato Elements.',
      uk: 'У графічному дизайні: роботи на Freepik, Shutterstock та Envato Elements.',
    },
  },
  {
    label: { en: 'Dual Discipline', uk: 'Дві спеціалізації' },
    value: [{ en: 'Designer', uk: 'Дизайн' }, { accent: ' & ' }, { en: 'Dev', uk: 'Код' }],
    text: {
      en: 'Bridging refined aesthetic craft with semantic, accessible front-end web engineering.',
      uk: 'Поєдную естетику дизайну із семантичною та доступною фронтенд-розробкою.',
    },
  },
]

export const skillGroups = [
  {
    title: { en: 'Design', uk: 'Дизайн' },
    items: [{ name: 'Figma' }, { name: 'Adobe Illustrator' }, { name: 'Adobe Photoshop' }],
  },
  {
    title: { en: 'Development', uk: 'Розробка' },
    items: [
      { name: 'HTML & CSS' }, { name: 'JavaScript' }, { name: 'React' },
      { name: 'REST API' }, { name: 'Supabase' }, { name: 'Git' },
    ],
  },
  {
    title: { en: 'AI tools', uk: 'ШІ-інструменти' },
    items: [{ name: 'Claude' }, { name: 'Claude Code' }, { name: 'Google Stitch' }],
  },
  {
    title: { en: 'Languages', uk: 'Мови' },
    items: [
      { name: { en: 'Italian', uk: 'Італійська' }, level: { en: 'Good command', uk: 'добре володію' } },
      { name: { en: 'English', uk: 'Англійська' }, level: 'B1–B2' },
      { name: { en: 'Ukrainian', uk: 'Українська' }, level: { en: 'Native', uk: 'рідна' } },
      { name: { en: 'Russian', uk: 'російська' }, level: { en: 'Advanced', uk: 'високий рівень' } },
    ],
  },
]

export const experience = [
  {
    period: { en: '2019 – Present', uk: '2019 – дотепер' },
    title: { en: 'Graphic Content Contributor', uk: 'Авторка графічного контенту' },
    place: 'Freepik, Shutterstock',
    note: { en: '3,300+ design assets published', uk: 'Опубліковано понад 3 300 дизайн-ресурсів' },
  },
  {
    period: '2022 – 2024',
    title: { en: 'Graphic Designer (Freelance)', uk: 'Графічна дизайнерка (фриланс)' },
    place: 'Envato Elements',
    note: { en: 'Designed graphic assets for the marketplace', uk: 'Створювала графічні ресурси для маркетплейсу' },
  },
  {
    period: '2024 – 2026',
    title: { en: 'Front-End Development Teacher', uk: 'Викладачка фронтенд-розробки' },
    place: { en: '“LOGIKA” Programming School, Ukraine', uk: 'Школа програмування «LOGIKA», Україна' },
    note: { en: 'Taught HTML, CSS and JavaScript to students', uk: 'Викладала студентам HTML, CSS та JavaScript' },
  },
  {
    period: { en: 'Oct 2024 – Feb 2025', uk: 'жовт. 2024 – лют. 2025' },
    title: { en: 'Front-End Developer (Trainee)', uk: 'Фронтенд-розробниця (стажування)' },
    place: { en: 'GDP Analytics, Italy', uk: 'GDP Analytics, Італія' },
    note: { en: 'Front-end development of web interfaces', uk: 'Фронтенд-розробка вебінтерфейсів' },
  },
  {
    period: { en: 'Dec 2025 – Jun 2026', uk: 'груд. 2025 – черв. 2026' },
    title: { en: 'Software Engineer', uk: 'Інженерка-програмістка' },
    place: { en: 'Trypillia Paper and Cardboard Mill, Ukraine', uk: 'Трипільський паперово-картонний комбінат, Україна' },
    note: { en: 'Backend development and database management', uk: 'Бекенд-розробка та адміністрування баз даних' },
  },
]

export const education = [
  {
    year: 2024,
    period: { en: 'Sep 2023 – Dec 2024', uk: 'вер. 2023 – груд. 2024' },
    title: { en: 'Master’s Degree in Computer Science', uk: 'Магістр комп’ютерних наук' },
    place: {
      en: 'State University “Kyiv Aviation Institute”, Kyiv, Ukraine',
      uk: 'Державний університет «Київський авіаційний інститут», Київ, Україна',
    },
  },
  {
    year: 2017,
    period: { en: 'Sep 2014 – May 2017', uk: 'вер. 2014 – трав. 2017' },
    title: { en: 'Bachelor’s Degree in Construction', uk: 'Бакалавр будівництва' },
    place: {
      en: 'Kyiv National University of Construction and Architecture',
      uk: 'Київський національний університет будівництва і архітектури',
    },
  },
  {
    year: 2014,
    period: { en: 'Sep 2010 – May 2014', uk: 'вер. 2010 – трав. 2014' },
    title: {
      en: 'Junior Specialist Diploma in Building Design',
      uk: 'Диплом молодшого спеціаліста з проєктування будівель',
    },
    place: {
      en: 'College of Construction, Architecture and Design, Kyiv National University of Construction and Architecture',
      uk: 'Коледж будівництва, архітектури та дизайну Київського національного університету будівництва і архітектури',
    },
  },
]

export const socials = [
  {
    label: { en: 'Portfolio', uk: 'Портфоліо' },
    name: 'Freepik',
    note: { en: '3,300+ Assets', uk: '3 300+ ресурсів' },
    url: 'https://magnific.com/author/user16565305',
  },
  {
    label: { en: 'Inspiration', uk: 'Натхнення' },
    name: 'Pinterest',
    note: { en: 'Boards & Type', uk: 'Дошки та шрифти' },
    url: 'https://www.pinterest.com/SunWisher_/',
  },
  {
    label: { en: 'Development', uk: 'Розробка' },
    name: 'GitHub',
    note: { en: 'Code Repos', uk: 'Репозиторії коду' },
    url: 'https://github.com/WisherSun',
  },
  {
    label: { en: 'Network', uk: 'Нетворкінг' },
    name: 'LinkedIn',
    note: { en: 'Professional', uk: 'Професійний профіль' },
    url: 'https://www.linkedin.com/in/olena-kolomiichuk/',
  },
]

// Recommendation letters. The scans live in public/letters; the quotes are taken from them
// (the Ukrainian quotes are translations of the English originals).
export const recommendations = [
  {
    id: 'trypillia',
    quote: {
      en: 'One of Olena’s strongest qualities is her ability to learn quickly and adapt to new tasks and technologies.',
      uk: 'Одна з найсильніших якостей Олени — здатність швидко вчитися та адаптуватися до нових задач і технологій.',
    },
    name: { en: 'Serhii Chechko', uk: 'Сергій Чечко' },
    role: { en: 'Head of IT Department', uk: 'Керівник ІТ-відділу' },
    company: { en: 'Trypilskyi Package Mill', uk: 'Трипільський пакувальний комбінат' },
    date: { en: 'Jun 2026', uk: 'черв. 2026' },
  },
  {
    id: 'gdp-analytics',
    quote: {
      en: 'Olena showed a solid willingness to learn and improve. She was reliable, respectful, and pleasant to work with.',
      uk: 'Олена виявила щире прагнення вчитися та вдосконалюватися. Вона була надійною, ввічливою та приємною в роботі.',
    },
    name: { en: 'Dr. Giovanni Battista Gardino', uk: 'Д-р Джованні Баттіста Гардіно' },
    role: { en: 'Chief Executive Officer', uk: 'Генеральний директор' },
    company: { en: 'GDP Analytics, Italy', uk: 'GDP Analytics, Італія' },
    date: { en: 'May 2026', uk: 'трав. 2026' },
  },
  {
    id: 'logika',
    quote: {
      en: 'Olena proved to be a responsible and well-organized educator who is able to connect with students and explain complex topics in a clear and accessible way.',
      uk: 'Олена зарекомендувала себе як відповідальна й організована викладачка, яка вміє знайти підхід до учнів і пояснити складні теми чітко та доступно.',
    },
    name: { en: 'Kateryna Podenako', uk: 'Катерина Поденако' },
    role: { en: 'Director of LOGIKA School', uk: 'Директорка школи LOGIKA' },
    company: { en: 'Ukrainka, Obukhiv', uk: 'Українка, Обухів' },
    date: { en: 'May 2026', uk: 'трав. 2026' },
  },
]
