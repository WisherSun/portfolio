// The image for each project is /public/images/<id>.webp
// Optional: year (left out if unknown), credits, url and linkLabel (the link text, default "Visit the site").
// full: true shows /images/<id>-full.webp uncropped in the pop-up (for a set of images);
// fullBg colors the space around it.
// A text is either a plain string (same in both languages) or { en, uk }.

const badges = {
  web: { en: 'Web Design & Development', uk: 'Вебдизайн і розробка' },
  packaging: { en: 'Packaging Design', uk: 'Дизайн упаковки' },
  social: { en: 'Social Media Templates', uk: 'Шаблони для соцмереж' },
  pattern: { en: 'Pattern Design', uk: 'Дизайн патернів' },
  print: { en: 'Print Design', uk: 'Поліграфічний дизайн' },
}
const designDev = { en: 'Design / Development', uk: 'Дизайн / Розробка' }
const socialMeta = { en: 'Social Media / Templates', uk: 'Соцмережі / Шаблони' }

export const projects = [
  {
    id: 'garden-muse',
    title: 'Garden Muse',
    badge: badges.web,
    text: {
      en: 'Online shop for a floral atelier: bouquets, living plants and seasonal stems with same-day delivery.',
      uk: 'Інтернет-магазин флористичного ательє: букети, живі рослини та сезонні квіти з доставкою в день замовлення.',
    },
    meta: designDev,
    credits: {
      en: 'Designed and developed end to end: visual design, application logic, database and development.',
      uk: 'Повний цикл: візуальний дизайн, логіка застосунку, база даних і розробка.',
    },
    url: 'https://gardenmuse.netlify.app/',
    alt: {
      en: 'Laptop showing the Garden Muse florist website',
      uk: 'Ноутбук із сайтом флористичного магазину Garden Muse',
    },
  },
  {
    id: 'lumivo',
    title: 'Lumivo',
    badge: badges.web,
    text: {
      en: 'Landing page for a marketing agency: services, projects, pricing and blog for small and medium businesses.',
      uk: 'Лендинг маркетингової агенції: послуги, проєкти, ціни та блог для малого й середнього бізнесу.',
    },
    meta: designDev,
    url: 'https://marketing-practice.netlify.app/',
    alt: {
      en: 'Laptop showing the Lumivo marketing agency website',
      uk: 'Ноутбук із сайтом маркетингової агенції Lumivo',
    },
  },
  {
    id: 'portfolio-site',
    title: { en: 'Personal Portfolio', uk: 'Особисте портфоліо' },
    badge: badges.web,
    text: {
      en: 'This portfolio site: a responsive one-page showcase with filterable works, case-study pop-ups and scroll animations.',
      uk: 'Цей сайт-портфоліо: адаптивна односторінкова вітрина з фільтром робіт, вікнами кейсів та анімаціями під час прокручування.',
    },
    meta: designDev,
    credits: {
      en: 'Designed and built from scratch with React and Vite: layout, typography, mockups and accessible interactions.',
      uk: 'Спроєктовано й створено з нуля на React і Vite: макет, типографіка, мокапи та доступна взаємодія.',
    },
    url: 'https://github.com/WisherSun/portfolio',
    linkLabel: { en: 'View the code', uk: 'Переглянути код' },
    alt: {
      en: 'The portfolio site shown in two browser windows and on a phone',
      uk: 'Сайт-портфоліо у двох вікнах браузера та на телефоні',
    },
    full: true,
    fullBg: '#0e7670',
    fullAlt: {
      en: 'Portfolio home page and works grid in browser windows, with the mobile version on a phone',
      uk: 'Головна сторінка портфоліо та сітка робіт у вікнах браузера, мобільна версія на телефоні',
    },
  },
  {
    id: 'kraina-labels',
    title: { en: 'Kraina Mineral Water', uk: 'Мінеральна вода «Країна»' },
    badge: badges.packaging,
    text: {
      en: 'Private-label bottle series for Zakarpatska Kraina mineral water, created for football and hockey clubs, hotels and businesses.',
      uk: 'Серія іменних етикеток для мінеральної води «Закарпатська Країна», створена для футбольних і хокейних клубів, готелів та компаній.',
    },
    meta: { en: 'Packaging / Labels', uk: 'Упаковка / Етикетки' },
    credits: {
      en: 'Designed the full label series: layout, typography and print-ready artwork for each client brand.',
      uk: 'Розробила всю серію етикеток: макет, типографіку та готові до друку файли для бренду кожного клієнта.',
    },
    alt: {
      en: 'Five Kraina mineral water bottles in a row with custom labels for Londonskaya, Desna, Hotel Kremin, Metalist 1925 and Zhytnia Sloza',
      uk: 'П’ять пляшок мінеральної води «Країна» в ряд з етикетками для «Лондонської», «Десни», готелю «Кремінь», «Металіста 1925» та «Житньої сльози»',
    },
    full: true,
    fullBg: '#1b1b1b',
    fullAlt: {
      en: 'Five Kraina mineral water bottles in a row with custom labels for Londonskaya, Desna, Hotel Kremin, Metalist 1925 and Zhytnia Sloza',
      uk: 'П’ять пляшок мінеральної води «Країна» в ряд з етикетками для «Лондонської», «Десни», готелю «Кремінь», «Металіста 1925» та «Житньої сльози»',
    },
  },
  {
    id: 'fashion-instagram',
    title: 'Fashion Instagram',
    badge: badges.social,
    text: {
      en: 'Social media templates for fashion brands: six editable Instagram posts in a soft pastel palette, delivered as PSD, AI and PDF.',
      uk: 'Шаблони для соцмереж для fashion-брендів: шість редагованих Instagram-постів у ніжній пастельній палітрі, у форматах PSD, AI та PDF.',
    },
    meta: socialMeta,
    alt: {
      en: 'Cover of the Fashion Instagram posts templates',
      uk: 'Обкладинка набору шаблонів Fashion Instagram',
    },
    full: true,
    fullBg: '#8da397',
    fullAlt: {
      en: 'All six Instagram post templates: Trendy, Big Sale, Your Shop, New Collection, Your Shop and About Us',
      uk: 'Усі шість шаблонів Instagram-постів: Trendy, Big Sale, Your Shop, New Collection, Your Shop та About Us',
    },
  },
  {
    id: 'fashion-instagram-nude',
    title: 'Nude Fashion Instagram',
    badge: badges.social,
    text: {
      en: 'Social media templates for fashion brands: six editable Instagram posts in warm nude tones, delivered as PSD, AI and PDF.',
      uk: 'Шаблони для соцмереж для fashion-брендів: шість редагованих Instagram-постів у теплих нюдових відтінках, у форматах PSD, AI та PDF.',
    },
    meta: socialMeta,
    alt: {
      en: 'Cover of the nude-toned Fashion Instagram posts templates',
      uk: 'Обкладинка шаблонів Fashion Instagram у нюдових відтінках',
    },
    full: true,
    fullBg: '#bf967a',
    fullAlt: {
      en: 'All six Instagram post templates: Your Shop, 30% Off, New Fashion New Look, 25% Discount, New Fashion and New Collection',
      uk: 'Усі шість шаблонів Instagram-постів: Your Shop, 30% Off, New Fashion New Look, 25% Discount, New Fashion та New Collection',
    },
  },
  {
    id: 'fashion-instagram-peach',
    title: 'Peach Fashion Instagram',
    badge: badges.social,
    text: {
      en: 'Social media templates for fashion and beauty brands: six editable Instagram posts in peach tones with playful geometric accents, delivered as PSD, AI and PDF.',
      uk: 'Шаблони для соцмереж для fashion- та beauty-брендів: шість редагованих Instagram-постів у персикових тонах із грайливими геометричними акцентами, у форматах PSD, AI та PDF.',
    },
    meta: socialMeta,
    alt: {
      en: 'Cover of the peach-toned Fashion Instagram posts templates',
      uk: 'Обкладинка шаблонів Fashion Instagram у персикових тонах',
    },
    full: true,
    fullBg: '#a07360',
    fullAlt: {
      en: 'All six Instagram post templates: Last Chance 20% Off, New Fashion, Trendy, Your New Style, Limited Collection and New Fashion New Look',
      uk: 'Усі шість шаблонів Instagram-постів: Last Chance 20% Off, New Fashion, Trendy, Your New Style, Limited Collection та New Fashion New Look',
    },
  },
  {
    id: 'fitness-instagram',
    title: 'Fitness Instagram',
    badge: badges.social,
    text: {
      en: 'Social media templates for gyms and personal trainers: six editable Instagram posts in bold navy and coral, delivered as PSD, AI and PDF.',
      uk: 'Шаблони для соцмереж для спортзалів і персональних тренерів: шість редагованих Instagram-постів у насиченому темно-синьому та кораловому, у форматах PSD, AI та PDF.',
    },
    meta: socialMeta,
    alt: {
      en: 'Cover of the Fitness Instagram posts templates',
      uk: 'Обкладинка набору шаблонів Fitness Instagram',
    },
    full: true,
    fullBg: '#635988',
    fullAlt: {
      en: 'All six Instagram post templates: Your Lifestyle, Big Sale 50% Off, Fitness Trainer, About Us, Healthy Lifestyle and Your Personal Fitness Trainer',
      uk: 'Усі шість шаблонів Instagram-постів: Your Lifestyle, Big Sale 50% Off, Fitness Trainer, About Us, Healthy Lifestyle та Your Personal Fitness Trainer',
    },
  },
  {
    id: 'conference-instagram',
    title: 'Online Conference Instagram',
    badge: badges.social,
    text: {
      en: 'Social media templates for webinars and online business events: four editable Instagram posts in teal and warm orange, delivered as PSD, AI and PDF.',
      uk: 'Шаблони для соцмереж для вебінарів та онлайн-бізнес-подій: чотири редаговані Instagram-пости в бірюзових і теплих помаранчевих тонах, у форматах PSD, AI та PDF.',
    },
    meta: socialMeta,
    alt: {
      en: 'Cover of the Online Conference Instagram post templates',
      uk: 'Обкладинка набору шаблонів Online Conference Instagram',
    },
    full: true,
    fullBg: '#4e6c74',
    fullAlt: {
      en: 'All four Instagram post templates: Online Conference, Webinar Conference, Online Business Conference and Online Conference with date',
      uk: 'Усі чотири шаблони Instagram-постів: Online Conference, Webinar Conference, Online Business Conference та Online Conference з датою',
    },
  },
  {
    id: 'seamless-patterns',
    title: { en: 'Seamless Patterns', uk: 'Безшовні патерни' },
    badge: badges.pattern,
    text: {
      en: 'Hand-drawn seamless patterns published on Shutterstock: ginkgo leaves, coffee cups, cacti, cheese, houses and coffee drinks, shown here as notebook covers.',
      uk: 'Мальовані вручну безшовні патерни, опубліковані на Shutterstock: листя гінкго, кавові чашки, кактуси, сир, будиночки та кавові напої — тут на обкладинках блокнотів.',
    },
    meta: { en: 'Illustration / Surface Pattern', uk: 'Ілюстрація / Патерни' },
    alt: {
      en: 'Six notebooks with hand-drawn seamless pattern covers on a linen table',
      uk: 'Шість блокнотів з обкладинками з мальованими безшовними патернами на лляному столі',
    },
    full: true,
    fullBg: '#ecf7f7',
    fullAlt: {
      en: 'All six seamless patterns: ginkgo leaves, coffee cups with hearts, cacti, cheese, houses and coffee drinks',
      uk: 'Усі шість безшовних патернів: листя гінкго, кавові чашки із сердечками, кактуси, сир, будиночки та кавові напої',
    },
  },
  {
    id: 'wedding-invitations',
    title: { en: 'Wedding Invitations', uk: 'Весільні запрошення' },
    badge: badges.print,
    text: {
      en: 'Save-the-date wedding invitation set with watercolor yellow poppies: four layouts, from handwritten script to gold-foil frames.',
      uk: 'Набір весільних запрошень save the date з акварельними жовтими маками: чотири макети — від рукописного шрифту до рамок із золотим тисненням.',
    },
    meta: { en: 'Print / Stationery', uk: 'Поліграфія / Запрошення' },
    alt: {
      en: 'Four wedding invitations with yellow watercolor poppies laid out on a sage table',
      uk: 'Чотири весільні запрошення з акварельними жовтими маками на шавлієвому столі',
    },
    full: true,
    fullBg: '#d3dacb',
    fullAlt: {
      en: 'Four save-the-date wedding invitation designs with yellow watercolor poppies, side by side',
      uk: 'Чотири дизайни весільних запрошень save the date з акварельними жовтими маками, поруч',
    },
  },
].map((project) => ({
  ...project,
  image: `/images/${project.id}.webp`,
  full: project.full ? `/images/${project.id}-full.webp` : null,
}))

// Filter buttons come from the card tags (badge), in order of first appearance.
// Each filter is a badge object; its English text is the key.
export const filters = [...new Map(projects.map((p) => [p.badge.en, p.badge])).values()]
