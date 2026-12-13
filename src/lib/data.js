// ─── Portfolio Data ──────────────────────────────────────────────────────────
// Edit this file to customize all portfolio content.

export const PERSONAL = {
  name: 'Mihir Kantwala',
  title: 'Full Stack Developer',
  tagline:
    'I build modern, responsive, and scalable web applications from frontend to backend.',
  email: 'mihirkantwala301@gmail.com',
  location: 'Surat, Gujarat, India',
  github: 'https://github.com/mihir-kantwala',
  linkedin: 'https://in.linkedin.com/in/mihir-kantwala-221582318',
  resume: '/MihirKantwala_Full-Stack_Resume.pdf',
};

export const SKILLS = {
  frontend: ['HTML', 'CSS', 'React.js', 'Tailwind CSS', 'Next.js'],
  backend: ['Node.js', 'Express', 'MongoDB'],
  tools: ['Github', 'PostMan', 'Netlify / Vercel / Render'],
};

export const PROJECTS = [
  // {
  //   id: "01",
  //   title: "Orbit — Design System",
  //   description:
  //     "A comprehensive React component library with 60+ components, built on Radix UI primitives with full accessibility and dark-mode support.",
  //   tech: ["React", "TypeScript", "Storybook", "Radix UI", "Tailwind"],
  //   live: "https://example.com",
  //   repo: "https://github.com",
  //   featured: true,
  // },
  {
    id: '01',
    title: 'Bloodbank.com - platform',
    description:
      'Developed a web-based blood bank management platform that enables users to check live blood stock availability and request blood online. The system includes donor management, real-time inventory tracking, blood request handling, and an easy-to-use responsive interface for hospitals and patients.',
    tech: ['Php - laravel', 'HTML', 'TailWind'],
    // live: "https://example.com",
    repo: 'https://github.com/mihir-kantwala/BloodBank.com',
    featured: false,
  },
  {
    id: '02',
    title: 'Cotton Candy — E commerce',
    description:
      'Developed a modern e-commerce platform for fashion and lifestyle products with features like product browsing, shopping cart, secure checkout, user authentication, and responsive design. Focused on delivering a smooth user experience, mobile compatibility, and efficient product management.',
    tech: [
      'Next.js',
      'Tailwind',
      'Node.js',
      'Express',
      'MongoDB',
      'Cloudinary',
      'Razerpay',
    ],
    live: 'https://cottoncandy301.netlify.app',
    repo: 'https://github.com/mihir-kantwala/cotton-candy-frontend',
    featured: false,
  },
  {
    id: '03',
    title: 'AnonyX Chat-App',
    description:
      'A real-time full-stack MERN chat application featuring a clean, responsive, and user-friendly interface. Implemented secure JWT-based user authentication, one-to-one messaging, and group conversations with real-time message delivery powered by Socket.IO. Integrated features such as online/offline user status and typing indicator to provide a seamless messaging experience.',
    tech: ['React', 'Tailwind', 'Node.js', 'Express', 'MonogoDB', 'Socket.io'],
    repo: 'https://github.com/mihir-kantwala/AnonyX-ChatApp',
    featured: false,
  },
];

export const EXPERIENCE = [
  // {
  //   role: "Full Stack Developer",
  //   company: "Linear",
  //   period: "2021 — 2023",
  //   description:
  //     "Built real-time collaboration features for the issue tracker used by 10K+ companies. Architected the offline-first sync engine using CRDTs.",
  //   tags: ["React", "TypeScript", "Electron", "GraphQL"],
  // },
  {
    role: 'FullStack Developer internship',
    company: '360core info tech services.',
    period: '2026/jan — Present',
    description:
      'Worked on developing and maintaining end-to-end web applications using front-end and back-end technologies, APIs, and databases in this internship',
    tags: ['JavaScript', 'React', 'Next.js', 'Node', 'Mongodb'],
  },
  {
    role: 'Frontend Developer internship',
    company: '360core info tech services.',
    period: '2025/May — 2025/Jun',
    description:
      'Gained hands-on experience in frontend development with HTML, CSS, Bootstrap, Tailwind CSS, and React in this one month internship',
    tags: ['HTML', 'CSS', 'Bootstap', 'TailWind', 'JavaScript'],
  },
];
