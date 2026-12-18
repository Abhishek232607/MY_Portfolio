export const profile = {
  name: 'Abhishek',
  title: 'Java & Full-Stack Developer',
  location: 'Bengaluru, India',
  email: 'abhishekabhi61995@gmail.com',
  phone: '+91 79758 29123',
  phoneHref: '+917975829123',
  resume: '/Abhishek-Resume.pdf',
  // Add your profile links here; a link is shown only when it has a value.
  socials: { github: '', linkedin: '' },
  summary:
    'I build desktop products, REST back ends and web apps, from bus-fleet software and live sports scoreboards to a 219-product e-commerce platform. Four years of Java, Spring Boot, MySQL and React, now shipping Next.js and TypeScript too.',
};

export const board = [
  { head: 'TUCKIT', line: 'Service-provider desktop app' },
  { head: 'BUS ITS', line: 'Transport system with people counting' },
  { head: 'SCOREBOARDS', line: 'Cricket, football, hockey, volleyball' },
  { head: 'TECHAAGAM', line: 'E-commerce platform, 219 products' },
];

export const stats = [
  { value: '4+', label: 'years building production software' },
  { value: '219', label: 'products live on Techaagam' },
  { value: '30+', label: 'API routes built for one store' },
  { value: '6', label: 'shipped products across desktop and web' },
];

export const experience = [
  {
    role: 'Freelance Full-Stack Developer',
    org: 'Techaagam',
    place: 'Bengaluru',
    period: 'June 2026 – Present',
    points: [
      'Develop and maintain Techaagam, an e-commerce platform built with Next.js and TypeScript, with 219 products in a full category and sub-category hierarchy.',
      'Built the admin dashboard, product detail pages, quote request system, search and NextAuth authentication, backed by 30+ API routes.',
      'Designed the Supabase PostgreSQL database with Drizzle ORM, managing schema migrations and SQL queries, and integrated ImageKit for product image delivery.',
      'Customise pages to client requirements and supervise development and debugging to keep releases stable.',
    ],
  },
  {
    role: 'Java Developer',
    org: 'AuroTec',
    place: 'Bengaluru',
    period: 'April 2022 – Present',
    points: [
      'Developed TUCKIT, a service-provider desktop application with Java Swing, Servlets and an SQL database.',
      'Built the Internet Transport System (ITS) for bus operations, including a people-counting system that tracks passengers entering, exiting and their path.',
      'Developed the All Sports Products suite and an advertisement display application in Java Swing for cricket, football, hockey and volleyball.',
      'Enhanced REST APIs with Spring Boot, JDBC and Hibernate, and debugged Spring Boot applications for error-free performance.',
      'Optimised code with Java 8 features, and worked with Redis Cache Server and WSL across the full cycle from requirements to testing and release.',
      'Contributed to React.js and React Native projects as part of a team.',
    ],
  },
];

export const projects = [
  {
    name: 'Techaagam',
    kind: 'web',
    featured: true,
    url: 'https://www.techaagam.com',
    blurb:
      'A production e-commerce platform with 219 products across a complete category hierarchy, an admin dashboard, a quote request system, search and authentication, served by 30+ API routes.',
    stack: ['Next.js', 'TypeScript', 'Supabase PostgreSQL', 'Drizzle ORM', 'NextAuth', 'ImageKit'],
  },
  {
    name: 'TUCKIT',
    kind: 'desktop',
    blurb: 'A service-provider desktop application with a Swing front end, Servlet back end and SQL database.',
    stack: ['Java Swing', 'Servlets', 'SQL'],
  },
  {
    name: 'Internet Transport System',
    kind: 'desktop',
    blurb: 'A Java product for bus operations, with a people-counting system that tracks passengers entering and exiting along with their path.',
    stack: ['Java', 'Spring Boot', 'REST'],
  },
  {
    name: 'All Sports Products',
    kind: 'desktop',
    blurb: 'A suite of scoring and display applications for cricket, football, hockey and volleyball, plus an advertisement display app.',
    stack: ['Java Swing'],
  },
  {
    name: 'REST API platform work',
    kind: 'backend',
    blurb: 'Enhanced and debugged Spring Boot services with JDBC and Hibernate, using Redis caching and Java 8 Streams for faster responses.',
    stack: ['Spring Boot', 'Hibernate', 'Redis', 'Java 8'],
  },
  {
    name: 'Municipal Corporation System',
    kind: 'web',
    blurb: 'A JSP web application for municipal admin tasks such as complaints, billing and employee data.',
    stack: ['JSP', 'Eclipse', 'XAMPP'],
  },
  {
    name: 'College Management System',
    kind: 'web',
    blurb: 'A PHP web application to manage students, faculty, courses, exams and attendance.',
    stack: ['PHP', 'MySQL', 'XAMPP'],
  },
  {
    name: 'Pollution Control Services',
    kind: 'web',
    blurb: 'A JSP web application to track and report environmental pollution data.',
    stack: ['JSP', 'Eclipse', 'WAMP'],
  },
  {
    name: 'Locker Application',
    kind: 'desktop',
    blurb: 'A Swing desktop app for locker services in public places such as malls, temples and stations.',
    stack: ['Java Swing', 'MySQL'],
  },
];

export const skills = [
  { group: 'Languages', items: ['Core Java', 'Java 8 (Streams, Functional Interfaces)', 'Java Swing', 'TypeScript', 'HTML', 'CSS'] },
  { group: 'Frameworks', items: ['Spring Boot', 'Hibernate', 'JDBC', 'Servlets', 'REST APIs', 'React.js', 'React Native', 'Next.js'] },
  { group: 'Data', items: ['MySQL', 'PostgreSQL (Supabase)', 'Drizzle ORM', 'Redis Cache Server'] },
  { group: 'Tools and platforms', items: ['Git', 'GitHub', 'Linux', 'WSL', 'IntelliJ IDEA', 'Eclipse', 'Visual Studio', 'NextAuth', 'ImageKit'] },
  { group: 'How I work', items: ['Requirement analysis', 'Debugging', 'Performance optimisation', 'Build and deployment', 'Team collaboration'] },
];

export const education = {
  degree: 'Master of Computer Applications (MCA)',
  school: 'Jawaharlal Nehru National College of Engineering, Visvesvaraya Technological University, Bangalore',
  year: '2020',
  certs: ['Java Programming, NPTEL', 'Python (Basic), NPTEL'],
  languages: 'English, Kannada, Telugu',
};
