/** Edit this file to personalize your portfolio (static copy). */
export const site = {
  brand: {
    logo: "</>",
    name: "Rejaur Rahman",
    fullName: "Rejaur Rahman",
    role: "Cybersecurity",
    roleSuffix: "& Full-Stack Development",
    tagline:
      "Cybersecurity trainee at Per Scholas in New York. I build web applications and investigate access issues in network and Linux labs.",
  },
  social: {
    github: "https://github.com/Reja1205",
    linkedin: "https://www.linkedin.com/in/rejaurr",
    /** Leave empty to hide the Facebook icon in the header. */
    facebook: "",
    email: "rejaur.techpro@gmail.com",
  },
  hero: {
    greeting: "Hey, I'm Rejaur",
    resumeUrl: "https://rejaur-rahman-security.tinklingpaste16.chatgpt.site/resume.pdf",
    /** JPEG in `frontend/public/` (e.g. `bootcamp_certificate.jpg`) — set to "" to hide the button. */
    bootcampCertificateUrl: "/bootcamp_certificate.jpg",
    imageSrc: "/my_pic.jpeg",
    imageAlt: "Rejaur Rahman — professional headshot",
  },
  nav: [
    { label: "Labs", href: "#labs" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
  stats: [
    { icon: "monitor", value: "15+", label: "Cisco Packet Tracer labs" },
    { icon: "code", value: "MERN", label: "Core stack" },
    { icon: "award", value: "AWS", label: "Cloud Practitioner" },
    { icon: "users", value: "3", label: "Deployed applications" },
  ],
  about: {
    title: "About Me",
    hello: "Hello! I'm Rejaur 👋",
    paragraphs: [
      "I’m training in **Cybersecurity with AI Tools at Per Scholas** and seeking an entry-level SOC or cybersecurity analyst role in New York.",
      "Building web applications taught me how a login travels from a browser to an API. In my security labs, I work backwards from a failed login to the network settings, service status and authentication records.",
    ],
    bring: [
      { title: "Network defense", desc: "I configured wireless authentication with RADIUS and verified access with assigned accounts.", icon: "brackets" },
      { title: "Linux investigation", desc: "I reviewed SSH service and login records in an Ubuntu Server VM.", icon: "lightbulb" },
      { title: "Application security", desc: "I separated administrator and customer permissions in an online store.", icon: "target" },
      { title: "Community software", desc: "I built Amal Reports with Supabase and Resend so MUNA members can track habits and generate personal reports.", icon: "heart" },
    ],
  },
  education: {
    formal: [
      {
        range: "Nov 2026 – Mar 2027 (expected)",
        org: "Per Scholas · Cybersecurity with AI Tools",
        detail: "Network defense, endpoint security and SIEM fundamentals. Preparing for the CompTIA Security+ exam.",
      },
      {
        range: "2015",
        org: "Bachelor of Business Management",
        detail: "National University, Bangladesh.",
      },
    ],
    /**
     * Self-taught timeline (oldest → newest). Optional: `certificateUrl` + `certificateLabel`.
     * `https://…` links (e.g. Credly) render as an outlined “Show credential” pill; `/file…` uses the solid purple certificate button.
     */
    self: [
      {
        range: "2021",
        org: "Computer & browser fundamentals",
        detail:
          "Started structured learning with computer basics and browser skills — files, navigation, safe habits, and everyday productivity on the web.",
      },
      {
        range: "2021 – 2023",
        org: "QA automation, APIs & manual testing",
        detail:
          "Java and Selenium for UI automation, REST API testing in Postman, and disciplined manual testing alongside automated checks.",
      },
      {
        range: "2022 – 2024",
        org: "Web stack → JavaScript, MERN & Next.js",
        detail:
          "HTML, CSS, and JavaScript, then the MERN stack, Next.js, Node.js, and Express.js through courses and hands-on projects.",
      },
      {
        range: "2024",
        org: "Intensive MERN full stack bootcamp — TS4U",
        detail:
          "Immersive full stack program: MongoDB, Express, React, Node, deployment practices, and portfolio-ready builds.",
        certificateUrl: "/bootcamp_certificate.jpg",
        certificateLabel: "View bootcamp certificate",
      },
      {
        range: "2024",
        org: "AWS Certified Cloud Practitioner",
        detail:
          "Foundational cloud concepts, AWS services, security, billing, and support — industry-recognized certification.",
        certificateUrl:
          "https://www.credly.com/badges/6046272c-1b64-4080-8369-7c0770a471dc",
        certificateLabel: "Show credential",
      },
      {
        range: "2024",
        org: "Coursera — Introduction to AI",
        detail:
          "University-partnered introduction to AI concepts, real-world use cases, and responsible AI practices.",
        certificateUrl:
          "https://www.coursera.org/account/accomplishments/verify/53SY4FGO0DYE",
        certificateLabel: "Show credential",
      },
      {
        range: "2026",
        org: "Cisco Networking Basics",
        detail: "Routing, switching and IPv4 troubleshooting.",
        certificateUrl: "https://www.credly.com/badges/3bc03ab7-2fe2-4699-b888-9aec6a52b58d",
      },
      {
        range: "December 2026",
        org: "Cisco Network Defense",
        detail: "Completed through Cisco Networking Academy at Per Scholas.",
        certificateUrl: "https://www.netacad.com/recognitions/verify/3bd8acc2-1401-44a4-9250-afc61fbd9783",
      },
      { range: "2026", org: "Google AI Fundamentals", detail: "Responsible use of AI tools and prompt design." },
    ],
    continuous: "I’m preparing for CompTIA Security+ (SY0-701) and studying security monitoring at Per Scholas.",
  },
  experiences: [
    {
      id: "1",
      company: "Personal projects",
      type: "Full stack",
      logoLetter: "R",
      role: "Full Stack Developer (MERN / Next.js)",
      location: "Remote · New York",
      rangeLabel: "2024 – Present",
      duration: "Ongoing",
      responsibilities: [
        "Shipped **Community Housing Marketplace** — local listings, property search, help center; live on Vercel.",
        "Built and deployed Online Store — Next.js, Express, MongoDB, auth, admin dashboard, order management. Live on Vercel.",
        "APIs, MongoDB data modeling, and production debugging across Render and Vercel environments.",
      ],
      technologies: [
        "Next.js",
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "TypeScript",
        "Docker",
        "Tailwind CSS",
      ],
    },
    {
      id: "2",
      company: "TS4U IT Engineering Bootcamp",
      type: "Internship",
      logoLetter: "T",
      role: "MERN Stack Developer Intern",
      location: "Remote · Warren, MI",
      rangeLabel: "2026",
      duration: "Internship",
      responsibilities: [
        "Built React and Next.js interfaces with Express APIs and MongoDB.",
        "Implemented JWT authentication and role-based access controls.",
        "Tested API workflows and troubleshot deployments using GitHub and CI/CD.",
      ],
      technologies: ["React", "Node.js", "Express", "MongoDB"],
    },
  ],
  skillCategories: [
    { title: "Network security", icon: "globe", items: "Cisco Packet Tracer, AAA, RADIUS, ACLs, IPv4, DNS, DHCP, NAT, routing and switching" },
    { title: "Systems & access", icon: "server", items: "Ubuntu Server, UTM, OpenSSH, systemctl, journalctl, Windows fundamentals, RBAC and JWT" },
    {
      title: "Front-End",
      icon: "brackets",
      items:
        "HTML, CSS, JavaScript, React, Next.js, TypeScript, Tailwind CSS, Bootstrap",
    },
    {
      title: "Back-End",
      icon: "server",
      items:
        "Node.js, Express.js, RESTful APIs, Server-side Rendering, Mongoose, Prisma",
    },
    {
      title: "Databases",
      icon: "database",
      items: "MongoDB, PostgreSQL, Firebase, Local Storage, Session Storage",
    },
    {
      title: "Tools & Platforms",
      icon: "wrench",
      items: "Git, GitHub, VS Code, Vercel, Render, Netlify, Docker, Cypress",
    },
    {
      title: "Others",
      icon: "globe",
      items: "Responsive Design, Redux, State Management, Agile",
    },
  ],
  projects: [
    {
      title: "Amal Reports",
      description: "I built a digital report book for MUNA. Members track daily activities, plan each month and submit reports to their assigned supervisor for feedback.",
      client: "MUNA · Nonprofit",
      completion: "Live",
      technologies: "React, Vite, Supabase Auth, PostgreSQL, Resend",
      challenges: "A supervisor can also be a member. I used row-level security policies to check who owns each report and who is assigned to review it.",
      category: "Reporting and access control",
      liveUrl: "https://www.amalreports.com/",
      caseStudy: "https://rejaur-rahman-security.tinklingpaste16.chatgpt.site/?v=4#amal-reports",
    },
    {
      title: "Community Housing Marketplace",
      description:
        "Local-first marketplace to buy, sell, and rent homes within a community: featured listings, search by city/state/ZIP, verified-owner positioning, help guides, and fair-housing aware footer — built for trust without broker noise.",
      imageSrc: "/projects/community-housing/01-featured-properties.png",
      gallery: [
        "/projects/community-housing/01-featured-properties.png",
        "/projects/community-housing/02-dashboard-overview.png",
        "/projects/community-housing/03-create-listing.png",
        "/projects/community-housing/04-register.png",
        "/projects/community-housing/05-login.png",
      ],
      client: "Personal / community product",
      completion: "Shipped · live on Vercel",
      technologies:
        "Next.js, React, responsive UI, listing flows, search & filters, auth entry points, Vercel.",
      challenges:
        "Balancing marketing story (trust, no broker hassle) with clear CTAs for buyers, renters, and listers on one surface.",
      category: "Real estate / marketplace",
      liveUrl: "https://community-housing-marketplace-ilgq.vercel.app/",
      frontendRepo: "https://github.com/Reja1205/community-housing-marketplace",
      backendRepo: "https://github.com/Reja1205/community-housing-marketplace",
    },
    {
      title: "BigBag Online Store",
      description:
        "Full-stack e-commerce platform with admin dashboard and order management system — production deployment on Vercel.",
      imageSrc:
        "https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=800&fit=crop",
      client: "Personal project",
      completion: "Shipped · live",
      technologies: "Next.js, Express, MongoDB, admin dashboard, orders.",
      challenges:
        "I fixed CORS preflight issues between Vercel and Render and added GitHub Actions build checks before merging.",
      category: "E-commerce",
      liveUrl: "https://online-store-six-gules.vercel.app",
      frontendRepo: "https://github.com/Reja1205/online-store",
      backendRepo: "https://github.com/Reja1205/online-store",
    },
    {
      title: "Portfolio (this site)",
      description:
        "Next.js portfolio with Express contact API and MongoDB — showcases projects and provides a production-ready MERN-style split deploy.",
      imageSrc:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop",
      client: "Personal project",
      completion: "In progress",
      technologies: "Next.js, Tailwind CSS, Express, MongoDB.",
      challenges:
        "CORS and environment configuration across Vercel (frontend) and Render (API).",
      category: "Portfolio",
      liveUrl: "#home",
      frontendRepo: "https://github.com/Reja1205",
      backendRepo: "https://github.com/Reja1205",
    },
  ],
  blog: [
    {
      slug: "community-housing-marketplace-mern-ai",
      title:
        "Building a Community Housing Marketplace Platform with the MERN Stack and AI",
      category: "Case study",
      date: "Feb 2026",
      readTime: "12 min read",
      excerpt:
        "As both a software developer and a real estate professional, I built a full-stack MERN marketplace for community-focused listings, in-app messaging, and trust — blending housing domain experience with modern engineering.",
      imageSrc: "/projects/community-housing/01-featured-properties.png",
      content: [
        "As both a **software developer** and a **real estate professional**, I wanted to build a platform that solves real-world housing communication problems within local communities across the United States. That idea led me to create the **Community Housing Marketplace** — a full-stack MERN application designed for buying, selling, and renting properties with direct communication between users and property owners.",
        { h2: "Why I Built This Project" },
        "Many housing platforms feel overly complicated, expensive, or disconnected from community-level interaction. I wanted to create a modern marketplace where:",
        {
          ul: [
            "Homeowners can list properties directly",
            "Buyers and renters can contact owners easily",
            "Users can communicate safely inside the platform",
            "Property discovery feels simple and transparent",
          ],
        },
        "This project combines my **real estate experience since 2021** with my **software development journey** that began in 2022.",
        { h2: "Technologies Used" },
        "The platform was built using a modern **full-stack JavaScript** architecture.",
        { h3: "Frontend" },
        {
          ul: [
            "Next.js (App Router)",
            "React.js",
            "Tailwind CSS",
            "Axios",
          ],
        },
        { h3: "Backend" },
        {
          ul: [
            "Node.js",
            "Express.js",
            "MongoDB + Mongoose",
            "JWT Authentication",
          ],
        },
        { h3: "Cloud & Services" },
        {
          ul: [
            "Cloudinary for image uploads",
            "Nodemailer for email notifications",
            "MongoDB Atlas database hosting",
          ],
        },
        { h2: "Core Features" },
        { h3: "Secure Authentication System" },
        "Users can register accounts, verify email addresses, log in securely, and reset forgotten passwords.",
        { h3: "Property Listing System" },
        "Owners can create property listings, upload multiple images, add property details and descriptions, and manage listings from their dashboard.",
        { h3: "AI-Powered Listing Descriptions" },
        "The platform supports AI-generated property descriptions to help users create more professional listings faster.",
        { h3: "Favorites / Wishlist" },
        "Users can save properties and revisit them later.",
        { h3: "Buyer & Seller Messaging System" },
        "One of the most important features is the internal messaging system. Buyers, renters, and property owners can communicate directly inside the platform while also receiving email notifications for new messages.",
        { h3: "Admin Dashboard" },
        {
          ul: [
            "User management",
            "Property management",
            "Report management",
            "Marketplace moderation tools",
          ],
        },
        { h3: "Compliance & Trust Features" },
        {
          ul: [
            "Fair Housing policy pages",
            "Community guidelines",
            "Reporting system for suspicious listings",
            "Terms of use and privacy policy pages",
          ],
        },
        { h2: "Challenges During Development" },
        "One challenge was implementing real-world authentication flows such as email verification, password reset tokens, and session synchronization across devices.",
        "Another important challenge was designing a scalable messaging and notification system while keeping the user experience clean and simple.",
        { h2: "What I Learned" },
        "This project significantly improved my understanding of **full-stack application architecture**, **authentication and authorization**, **cloud storage integration**, production deployment preparation, **real-world SaaS workflows**, and **marketplace platform design**. I also gained practical experience connecting business requirements with technical implementation.",
        { h2: "Future Improvements" },
        {
          ul: [
            "Stripe subscription system",
            "Real-time dashboard notifications",
            "Push notifications",
            "SMS alerts",
            "Advanced search and map integration",
            "Mobile application version",
          ],
        },
        { h2: "Final Thoughts" },
        "Building the Community Housing Marketplace has been one of the most valuable projects in my development journey because it combines technical engineering with real-world business and housing experience. This project reflects my interest in **SaaS applications**, **marketplace systems**, **AI-assisted workflows**, **full-stack development**, and **real-world business solutions**. I plan to continue improving and scaling the platform as I grow as a developer and entrepreneur.",
      ],
    },
    {
      slug: "shipping-mern-vercel",
      title: "What I learned shipping MERN apps to Vercel",
      category: "Next.js",
      date: "May 2026",
      readTime: "5 min read",
      excerpt:
        "Environment variables, API base URLs, and keeping your Express backend URL in sync with NEXT_PUBLIC_API_URL.",
      imageSrc:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=500&fit=crop",
      content: [
        "Deploying a **Next.js** frontend on Vercel while your **Express** API and **MongoDB** live elsewhere is a common MERN split — and most failures I hit were configuration, not framework bugs.",
        "**Environment variables** are the first place I double-check. Server-only secrets stay without the public prefix. Anything the browser needs — like the API base URL — uses **NEXT_PUBLIC_** so Next can inline it at build time. Mixing those up either leaks secrets or breaks client-side fetches in production.",
        "I keep one small **fetch wrapper** that reads the API URL from a single env var. That way preview branches, local `.env.local`, and production stay aligned and I am not hunting for a hard-coded `localhost` string.",
        "**CORS** and **cookies** need explicit alignment when the UI and API are on different domains. I document allowed origins for each environment and match `SameSite` / secure settings between Docker locally and deployed hosts.",
        "Once traffic is real, **logging and simple health checks** on the API tell you more than a green deploy badge. Watching response times after a Vercel traffic spike taught me to plan for cold starts and connection pooling on the database side.",
      ],
    },
    {
      slug: "docker-production-parity",
      title: "Docker for local parity with production",
      category: "DevOps",
      date: "May 2026",
      readTime: "6 min read",
      excerpt:
        "Why a Dockerfile helped my full stack apps stay consistent between machines, teammates, and CI.",
      imageSrc:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop",
      content: [
        "Before I standardized on **Docker**, “works on my machine” meant Node versions, native dependencies, and even port defaults drifted between laptops. That friction shows up again the moment CI runs tests or a teammate clones the repo.",
        "A single **Dockerfile** for the API (and optionally **docker-compose** for API + database) encodes the runtime: Node version, install steps, and start command. New contributors run one command and get the same stack I use locally.",
        "Parity also helps **CI**. Running tests inside the same image the deploy uses catches missing system libraries early instead of after a failed build on Render or another host.",
        "I still keep **.env.example** files in sync with what the containers expect, and I avoid baking secrets into images. Secrets stay in platform env vars; the image only defines how the app runs.",
        "The payoff is calmer releases: if the container passes tests and runs locally, production differences are mostly networking and configuration — not mystery dependency gaps.",
      ],
    },
    {
      slug: "mongodb-store-patterns",
      title: "MongoDB patterns for store apps",
      category: "MongoDB",
      date: "May 2026",
      readTime: "7 min read",
      excerpt:
        "Orders, inventory, and admin roles — modeling decisions that paid off in my store apps.",
      imageSrc:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop",
      content: [
        "Store-style apps push **MongoDB** toward clear boundaries: **users**, **catalog items**, **carts**, **orders**, and **admin audit** data. Getting those collections right early prevents painful migrations when checkout rules change.",
        "For **orders**, I model line items as embedded documents when they are read-heavy with the parent order, and reference product snapshots so price and title stay faithful to the moment of purchase even if the catalog changes later.",
        "**Inventory** needs careful updates. I prefer explicit update patterns (for example conditional updates on stock count) instead of read-modify-write races when two shoppers hit the last unit.",
        "**Admin roles** map cleanly to a small set of permissions on the user document or a separate role collection, depending on how often roles change. Either way, the API checks authorization at the route layer — the database stores facts, not policy.",
        "Indexing fields used in **filters and sorts** (status, createdAt, userId) kept dashboards responsive as seed data grew. The theme across projects: design for how data is queried, not only how it is written.",
      ],
    },
  ],
  contact: {
    phone: "",
    whatsapp: "",
    email: "rejaur.techpro@gmail.com",
    address: "New York",
  },
  footer: {
    quickLinks: [
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Blog", href: "#blog" },
      { label: "Contact", href: "#contact" },
    ],
    copyrightName: "Rejaur Rahman",
  },
} as const;

export type ExperienceItem = (typeof site.experiences)[number];
export type ProjectItem = (typeof site.projects)[number];
export type BlogItem = (typeof site.blog)[number];
