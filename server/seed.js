import { Project, Skill, Experience } from './models.js';

// Same content as client/src/data/fallback.js. The client matches projects by title or live URL
// to add the bundled screenshot, category and highlights.
const projects = [
  {
    title: 'FurShield',
    description: 'Pet care in one place for owners, vets and shelters: health records, appointments, adoption and a shop.',
    details: 'Owners, vets, shelters and admins each sign in to a different side of the same system. An owner keeps a pet’s health record and books an appointment, the vet logs the treatment against it, and a shelter manages its adoption listings.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    liveUrl: 'https://fur-shield-complete-9aqu.vercel.app/',
    githubUrl: 'https://github.com/hassan152-art/FurShield-complete',
    featured: true,
    order: 1,
  },
  {
    title: 'EventSphere',
    description: 'A college event hub where students register, organisers manage seats and admins approve what goes live.',
    details: 'Students find an event and register. If it is full they join a waitlist, and when someone cancels the next person is moved up automatically. Organisers create events and track registrations, and admins approve events before they appear.',
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    liveUrl: 'https://eventsphere-ten-kappa.vercel.app/',
    githubUrl: '',
    featured: true,
    order: 2,
  },
  {
    title: 'ScholarLedger',
    description: 'School fee software: monthly invoices, payments by student or by family, and printable receipts.',
    details: 'A school office raises monthly invoices, collects fees for one student or a whole family at once, and prints a receipt. Students get a read-only portal where they can check what is paid and what is due.',
    tags: ['TypeScript', 'React', 'Tailwind CSS', 'Express', 'MongoDB'],
    liveUrl: 'https://scholarledger-psi.vercel.app',
    githubUrl: 'https://github.com/hassan152-art/scholarledger',
    featured: true,
    order: 3,
  },
  {
    title: 'WeatherBoard',
    description: 'An installable weather dashboard that switches to a backup source when the main one fails.',
    details: 'Built for a front-end technical challenge. Search a city or use your location for current conditions, a 24-hour outlook, a 5-day forecast and air quality. The last city you viewed still opens when you are offline.',
    tags: ['React', 'Vite', 'JavaScript', 'REST APIs', 'PWA'],
    liveUrl: 'https://weatherboard-pink-seven.vercel.app',
    githubUrl: 'https://github.com/hassan152-art/weatherboard',
    featured: false,
    order: 5,
  },
  {
    title: 'Hooriya Arts POS',
    description: 'Point-of-sale and stock system for a clothing shop, with sizes and colours tracked as separate items.',
    details: 'Covers the shop day from opening the cash drawer to closing it. Every size and colour has its own SKU, barcode, price and stock count, so the till and the stockroom agree.',
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: '',
    githubUrl: 'https://github.com/hassan152-art/hooriya-arts-pos',
    featured: true,
    order: 4,
  },
  {
    title: 'Market Link',
    description: 'A farmers’ market where shoppers pre-order from local growers and collect at the stall.',
    details: 'Built for Aptech’s TechWiz 7 competition. Shoppers browse markets, farmers and products, compare items, save favourites and pre-order for a pickup time. Farmers confirm the handover with a code, and admins manage markets, announcements and an audit log.',
    tags: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    liveUrl: 'https://market-link-ashy.vercel.app/',
    githubUrl: 'https://github.com/hassan152-art/MarketLink',
    featured: false,
    order: 6,
  },
  {
    title: 'The Jacket Maker',
    description: 'A leather jacket store with a made-to-measure studio that updates the price as you design.',
    details: 'Shoppers filter the collection, save a wishlist, order with cash on delivery and track the order. In the studio they choose the shape, leather, hardware and lining of a jacket and see what each choice costs.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://the-jacket-maker.vercel.app/',
    githubUrl: 'https://github.com/hassan152-art/the-jacket-maker',
    featured: false,
    order: 7,
  },
  {
    title: 'Evenza',
    description: 'A multi-page conference website in HTML, CSS and JavaScript, with no framework.',
    details: 'A static event site with a schedule, speaker pages, a blog and a countdown to the next announcement.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://hassan152-art.github.io/Event/',
    githubUrl: 'https://github.com/hassan152-art/Event',
    featured: false,
    order: 8,
  },
  {
    title: 'Clinic and patient records',
    description: 'A records system for clinics built with C# .NET MVC on a relational database.',
    details: 'Tracks patients and their visits, with administrative reports on top of a normalised SQL schema.',
    tags: ['C# .NET MVC', 'SQL Server', 'MySQL'],
    liveUrl: '',
    githubUrl: '',
    featured: false,
    order: 9,
  },
];

const skills = [
  ['React.js', 'Frontend', 90],
  ['JavaScript (ES6+)', 'Frontend', 88],
  ['HTML5', 'Frontend', 95],
  ['CSS3', 'Frontend', 92],
  ['Tailwind CSS', 'Frontend', 88],
  ['Bootstrap', 'Frontend', 88],
  ['Framer Motion', 'Frontend', 84],
  ['jQuery', 'Frontend', 82],
  ['Node.js & Express', 'Backend', 84],
  ['REST APIs', 'Backend', 86],
  ['JWT authentication', 'Backend', 82],
  ['PHP', 'Backend', 75],
  ['C# .NET MVC', 'Backend', 74],
  ['MongoDB & Mongoose', 'Databases', 85],
  ['MySQL', 'Databases', 84],
  ['SQL Server', 'Databases', 80],
  ['Git & GitHub', 'Tools', 88],
  ['Vite', 'Tools', 85],
  ['Postman', 'Tools', 86],
  ['Vercel', 'Tools', 85],
].map(([name, category, level], i) => ({ name, category, level, order: i + 1 }));

const experiences = [
  {
    type: 'work',
    title: 'Web Developer',
    organization: 'Digitemb',
    period: '1 year',
    description: 'Built websites and web applications for clients as part of the development team.',
    bullets: [
      'Built responsive, cross-browser interfaces with React, JavaScript, Bootstrap and jQuery.',
      'Wrote server-side features in Node.js, PHP and C# .NET MVC, backed by MySQL and MongoDB.',
      'Worked in Git branches with code reviews, alongside design and project management.'
    ],
    order: 1
  },
  {
    type: 'work',
    title: 'Full-Stack Developer',
    organization: 'Independent projects',
    period: '2023 – Present',
    description: 'Design, build and deploy web apps from first sketch to live site.',
    bullets: [
      'Built FurShield, EventSphere and ScholarLedger, each with its own API and database.',
      'Deploy to Vercel and GitHub Pages straight from Git.',
      'Maintain, fix and extend existing sites.'
    ],
    order: 2
  },
  {
    type: 'education',
    title: 'Advanced Diploma in Web Development (ACCP)',
    organization: 'Aptech Computer Education, Karachi',
    period: '2023 – Present',
    description: 'A multi-year programme covering front end, back end and databases.',
    bullets: [
      'React, Node.js, PHP, C# .NET MVC, MySQL, SQL Server and MongoDB.',
      'Team projects delivered in sprints.'
    ],
    order: 1
  },
  {
    type: 'education',
    title: 'Intermediate (Higher Secondary Certificate)',
    organization: 'Degree College, Karachi',
    period: '2023 – Present',
    description: 'Computer science and mathematics.',
    bullets: [],
    order: 2
  }
];

// Fills empty collections only, so it never overwrites existing data
export async function seed() {
  if ((await Project.countDocuments()) === 0) await Project.insertMany(projects);
  if ((await Skill.countDocuments()) === 0) await Skill.insertMany(skills);
  if ((await Experience.countDocuments()) === 0) await Experience.insertMany(experiences);
}
