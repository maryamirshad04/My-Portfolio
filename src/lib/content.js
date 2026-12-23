// Single source of truth for everything the store (3D) and the classic site show.
// Edit text here — both the 3D scene and the scrolling sections read from it.

export const PROFILE = {
  name: "Maryam Irshad",
  short: "Maryam",
  roles: ["Designer", "Illustrator", "Software Engineer"],
  greeting: "Hello, wanderer!",
  tagline: "Software Engineering student · frontend developer · illustrator · animator.",
  bio: [
    "I'm Maryam Irshad — a Software Engineering student, frontend developer, and illustrator with a soft spot for all things visual.",
    "I like turning ideas into things you can see, interact with, and get a little lost in. Sometimes that means building a website, sometimes drawing a character, and sometimes spending far too long getting a tiny detail just right.",
    "Currently studying at FAST-NUCES, I've had the chance to work on product interfaces at Pursue Today and contribute to the creative team at Cosmic Us, a global student organization. Beyond the screen, I'm usually sketching, painting, writing, or experimenting with animation — all of which find their way into how I approach design.",
    "I'm particularly drawn to UI/UX design, frontend development, and animation, where technology meets storytelling. I want to create digital experiences that aren't just functional, but have a little personality of their own.",
    "Anyway, that's a little about me. Make yourself at home!",
  ],
  email: "maryambajwa1611@gmail.com",
  links: {
    github: "https://github.com/maryamirshad04",
    linkedin: "https://www.linkedin.com/in/maryam-irshad-a72333374/",
    artRoom: "https://portfolio-art-gamma.vercel.app",
    instagram: "https://www.instagram.com/amarumm_/",
  },
  resume: "/resume/Maryam-Irshad-Resume.pdf",
  photo: "/img/me.webp",
  avatar: "/img/avatar-2d.webp",
};

export const EDUCATION = [
  { when: "2023 — now", what: "BS Software Engineering", where: "FAST-NUCES, Lahore" },
  { when: "2020 — 2022", what: "FSc Pre-Engineering", where: "Divisional Public School & College" },
];

export const EXPERIENCE = [
  {
    when: "Jul — Aug 2026",
    role: "Web Developer Intern",
    org: "Pursue Today",
    points: [
      "Built EnvGuard, a full-stack platform for storing and sharing environment variables (Next.js, Node, Express, Supabase).",
      "Auth & access control, encrypted secrets, audit logs, environment compare, one-time sharing, a CLI, and custom 3D UI elements in Blender.",
    ],
  },
  {
    when: "2026",
    role: "Graphic Designer Intern",
    org: "Cosmic Us",
    points: [
      "UI designs and promotional content for a global youth organization, in Canva and Sketch.",
      "Event social stories and presentation material for sessions like Policy Craft and ice-breakers, working with the team over Discord.",
    ],
  },
  {
    when: "Ongoing",
    role: "Illustrator & animator",
    org: "@amarumm_ on Instagram",
    points: [
      "1,241 followers; an animated reel reached 455K views and 76K likes.",
      "Digital paintings, motion pieces and small animated web gifts.",
    ],
  },
];

// Tech + design stack. `kind` drives the grouping in the classic site.
export const STACK = [
  { kind: "Design", items: ["Figma", "Design systems", "Brand identity", "Social & marketing graphics", "Icon design", "Presentation decks", "GIMP"] },
  { kind: "Illustration & motion", items: ["Digital painting", "Concept art", "Frame-by-frame", "Motion graphics", "Three.js scenes"] },
  { kind: "Frontend", items: ["JavaScript", "React", "Next.js", "Tailwind CSS", "Framer Motion", "React Three Fiber"] },
  { kind: "Backend", items: ["Node.js", "Express", "MongoDB", "SQL", "Spring Boot", "Supabase", "Firebase"] },
  { kind: "Habits", items: ["Git & GitHub", "VS Code", "DSA", "Teamwork", "Public speaking"] },
];

// ---------------------------------------------------------------------------
// Projects. `live` = real site (embedded & scrollable). `pages` = stitched
// screenshots that scroll like a page when there is no deployment.
// `poster` = colours used by the poster generator for the 3D wall + site.
// ---------------------------------------------------------------------------
export const PROJECTS = [
  {
    id: "envguard",
    title: "EnvGuard",
    kicker: "Zero-knowledge secret sharing",
    summary:
      "Stop pasting .env files into Slack. A full-stack tool for teams to store and share environment variables, encrypted in the browser before they ever reach a server.",
    role: "Brand, UI design, full-stack build",
    tags: ["Next.js", "React", "Node.js", "Express", "Supabase", "Web Crypto"],
    category: ["software", "ui"],
    repo: "https://github.com/maryamirshad04/envguardd",
    live: "https://env-guardd.vercel.app/",
    pages: [
      { label: "Landing", src: "/img/ui/envguard-landing.webp", h: 4032 },
      { label: "Login", src: "/img/ui/envguard-login.webp", h: 660 },
      { label: "Dashboard", src: "/img/ui/envguard-dashboard.webp", h: 628 },
      { label: "Project", src: "/img/ui/envguard-project.webp", h: 660 },
      { label: "Variables", src: "/img/ui/envguard-variable.webp", h: 664 },
      { label: "Compare", src: "/img/ui/envguard-compare.webp", h: 1250 },
      { label: "CLI", src: "/img/ui/envguard-cli.webp", h: 2564 },
    ],
    highlights: ["AES-256-GCM client-side encryption", "Role-based access & immutable audit log", "Web dashboard + CLI parity"],
    poster: { bg: "#0b100b", ink: "#b8ff3c", accent: "#e9ffe0", motif: "lock", line: "NOW SHOWING", tagline: "Your secrets never leave the browser." },
  },
  {
    id: "hypewall",
    title: "HypeWall",
    kicker: "Aesthetic appreciation boards",
    summary:
      "A free, customizable canvas to appreciate people with style. Pick a theme (dark academia, cottage, cyberpunk, retro), invite friends and share one link.",
    role: "Concept, theme design, frontend",
    tags: ["Next.js", "React", "Supabase", "CSS"],
    category: ["software", "ui", "design"],
    repo: "https://github.com/maryamirshad04/HypeWall",
    live: "https://hypewall-sand.vercel.app",
    pages: [
      { label: "Cover", src: "/img/ui/hypewall-cover.webp", h: 644 },
      { label: "Board", src: "/img/ui/hypewall-board.webp", h: 641 },
      { label: "Dark academia", src: "/img/ui/hypewall-darkacademia.webp", h: 642 },
      { label: "Cottage", src: "/img/ui/hypewall-cottage.webp", h: 658 },
      { label: "Cyberpunk", src: "/img/ui/hypewall-cyberpunk.webp", h: 669 },
      { label: "Retro", src: "/img/ui/hypewall-retro.webp", h: 668 },
    ],
    highlights: ["Five hand-styled visual themes", "Two-link share / view system", "Real-time messages"],
    poster: { bg: "#2a0f1d", ink: "#ffb3d1", accent: "#fff1f6", motif: "hearts", line: "A WALL FULL OF", tagline: "Celebrate people. Not templates." },
  },
  {
    id: "eventease",
    title: "EventEase",
    kicker: "Event management platform",
    summary:
      "Create, organize and manage events: invites, vendors and a dashboard that keeps everything calm. React + Vite on a Node/Express + MongoDB backend.",
    role: "UX flows, UI design, full-stack build",
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    category: ["software", "ui"],
    repo: "https://github.com/maryamirshad04/EventEase",
    live: "https://eventease-xi.vercel.app/",
    pages: [
      { label: "Landing", src: "/img/ui/eventease-landing.webp", h: 1998 },
      { label: "Dashboard", src: "/img/ui/eventease-dashboard.webp", h: 671 },
      { label: "Event", src: "/img/ui/eventease-event.webp", h: 695 },
      { label: "Invite", src: "/img/ui/eventease-invite.webp", h: 704 },
      { label: "Vendors", src: "/img/ui/eventease-vendor.webp", h: 679 },
    ],
    highlights: ["Invite + vendor management", "Clean dashboard IA", "Scalable service architecture"],
    poster: { bg: "#0d1530", ink: "#8fb4ff", accent: "#f1f4ff", motif: "ticket", line: "ONE NIGHT ONLY", tagline: "Plan it once. Run it calmly." },
  },
  {
    id: "levelwithme",
    title: "LevelWithMe",
    kicker: "Retro game builder",
    summary:
      "Build a custom retro game out of your own photos and favourite songs, a little playable gift for someone. Pixel UI, chiptune energy.",
    role: "Game design, pixel UI, frontend",
    tags: ["JavaScript", "CSS", "HTML"],
    category: ["software", "game", "ui"],
    repo: "https://github.com/maryamirshad04/LevelWithMe",
    live: "https://levelwithme.vercel.app",
    pages: [],
    highlights: ["Photo-to-sprite levels", "Music-driven moments", "Shareable game links"],
    poster: { bg: "#120b26", ink: "#7dfcff", accent: "#ffe66b", motif: "pixels", line: "PLAYER 2 READY", tagline: "Your memories, as a level." },
  },
  {
    id: "buildyournumber",
    title: "BuildYourNumber",
    kicker: "Maths game for little kids",
    summary:
      "A birthday present for my nephew: a counting and adding game where 3D block characters from 1 to 10 join together to make new numbers. Big buttons, a narrator voice and nothing to lose, so a small child can play alone.",
    role: "Game design, 3D characters, frontend",
    tags: ["Expo", "React Native Web", "TypeScript", "three.js"],
    category: ["software", "game", "ui"],
    repo: "https://github.com/maryamirshad04/BuildYourNumber",
    live: "https://buildyournumber-game.vercel.app/",
    pages: [],
    highlights: ["10 hand-designed 3D characters", "Narrated, no reading needed", "Say the answer out loud"],
    poster: { bg: "#13234a", ink: "#ffd84a", accent: "#ffffff", motif: "pixels", line: "COUNT WITH ME", tagline: "Join two numbers, make a new one." },
  },
  {
    id: "sickleaf",
    title: "SickLeaf",
    kicker: "Plant health from a photo",
    summary:
      "Detects and analyzes plant diseases from images to help growers catch problems early and care for crops better.",
    role: "Product idea, UI, ML integration",
    tags: ["Python", "Jupyter", "JavaScript", "CSS"],
    category: ["software"],
    repo: "https://github.com/maryamirshad04/sickleaf",
    live: null,
    pages: [],
    highlights: ["Image-based disease detection", "Early-warning insights"],
    poster: { bg: "#0e1a10", ink: "#9be37a", accent: "#f2ffe8", motif: "leaf", line: "COMING TO A FIELD NEAR YOU", tagline: "Catch it before it spreads." },
  },
  {
    id: "explorepakistan",
    title: "Explore Pakistan",
    kicker: "Travel guide for visitors",
    summary: "A web app tailored for foreign travellers to Pakistan, with a JavaScript frontend, Java/Spring Boot + Node backend and Firebase.",
    role: "Full-stack",
    tags: ["React", "Java", "Spring Boot", "Firebase"],
    category: ["software"],
    repo: "https://github.com/maryamirshad04/ExplorePakistan",
    live: null,
    pages: [],
    highlights: [],
  },
  {
    id: "peaksaver",
    title: "Peak Saver",
    kicker: "Desktop energy planner",
    summary: "A C++/.NET WinForms app that schedules household electricity use around district peak hours and estimates bills. UI assets made in GIMP.",
    role: "Desktop app + UI art",
    tags: ["C++", ".NET", "SQL", "GIMP"],
    category: ["software"],
    repo: "https://github.com/maryamirshad04/Peak-Saver",
    live: null,
    pages: [],
    highlights: [],
  },
  {
    id: "avwm",
    title: "AVWM",
    kicker: "Food ordering & reservations",
    summary: "A React web app for food ordering and table reservations backed by a full SQL database.",
    role: "Full-stack",
    tags: ["React", "Node.js", "SQL"],
    category: ["software"],
    repo: "https://github.com/maryamirshad04/AVWM",
    live: "https://avwm.vercel.app",
    pages: [],
    highlights: [],
    hideInWork: true, // kept for the kitten's list, not shown in the classic Web & UI section
  },
  {
    id: "raazdan",
    title: "Raazdan",
    kicker: "Urdu-first secret keeper",
    summary: "رازداں: a mobile web app that keeps your passwords and secrets safe, written for Urdu speakers. Someone in the family sets it up once, then the phone remembers.",
    role: "UX, mobile UI, frontend",
    tags: ["Mobile web", "Urdu UI", "JavaScript"],
    category: ["software", "ui"],
    repo: null,
    live: "https://raazdaan-roan.vercel.app/",
    mobile: true,
    pages: [],
    highlights: ["Right-to-left Urdu interface", "One-time family setup", "Phone-first layout"],
    poster: { bg: "#3a1d12", ink: "#f1e3c4", accent: "#fff6e6", motif: "lock", line: "KEEPER OF SECRETS", tagline: "Set it up once. The phone remembers." },
  },
  {
    id: "clearway",
    title: "ClearWay",
    kicker: "Smog-aware routing",
    summary: "A smart map app that suggests routes based on traffic, distance and real-time smog levels.",
    role: "ML + app",
    tags: ["Python", "ML", "Maps"],
    category: ["software", "ml"],
    repo: "https://github.com/maryamirshad04/ClearWay",
    live: null,
    pages: [],
    highlights: [],
  },
  {
    id: "cookiewise",
    title: "CookieWise",
    kicker: "Cookie-banner analyst",
    summary: "A browser extension that detects and analyzes cookie banners to make cookie consent simpler.",
    role: "Model + extension",
    tags: ["ML", "Browser extension", "JavaScript"],
    category: ["software", "ml"],
    repo: "https://github.com/VE-Vaniya/CookieWise",
    live: null,
    pages: [],
    highlights: [],
  },
  {
    id: "mentalhealth",
    title: "Mental Health in Tech",
    kicker: "Survey data, modelled",
    summary: "Analyzes mental-health trends in the tech industry from survey data to surface the workplace factors behind them.",
    role: "Data analysis + modelling",
    tags: ["Python", "ML", "Data"],
    category: ["software", "ml"],
    repo: "https://github.com/aykaimran/Mental-Health-in-Tech",
    live: null,
    pages: [],
    highlights: [],
  },
  {
    id: "medpredict",
    title: "MedPredict",
    kicker: "Diagnosis from clinical notes",
    summary: "A fine-tuned BERT model that classifies clinical notes into likely diagnoses, served through FastAPI.",
    role: "Model training + API",
    tags: ["PyTorch", "Transformers", "BERT", "FastAPI"],
    category: ["software", "ml"],
    repo: "https://github.com/aykaimran/MedPredict",
    live: null,
    pages: [],
    highlights: [],
  },
  {
    id: "petadoption",
    title: "Pet Adoption",
    kicker: "Desktop app for shelters",
    summary: "A C++/WinForms desktop app for pet adoption centres, backed by a SQL database.",
    role: "Desktop app",
    tags: ["C++", "WinForms", "SQL"],
    category: ["software"],
    repo: "https://github.com/VE-Vaniya/Pet-Adoption",
    live: null,
    pages: [],
    highlights: [],
  },
];

// Ordered "best work" list for the GitHub kitten.
export const BEST_WORK = ["envguard", "hypewall", "raazdan", "levelwithme", "buildyournumber", "eventease", "clearway", "explorepakistan", "avwm", "peaksaver", "cookiewise", "mentalhealth", "sickleaf", "petadoption"];

// Trained-model projects for the cactus ("model nursery").
export const MODEL_WORK = ["sickleaf", "cookiewise", "mentalhealth", "clearway", "medpredict"];

export const INSTAGRAM = {
  handle: "@amarumm_",
  url: "https://www.instagram.com/amarumm_/",
  followers: "1,241",
  stats: [
    { value: "455K", label: "views on one animated reel" },
    { value: "76K", label: "likes on that reel" },
    { value: "55.1K", label: "views on another reel" },
  ],
};

// Cosmic Us — Policy Craft 2026 launch story series (Instagram stories, 9:16).
export const COSMIC = {
  title: "Ignition Sequence",
  client: "Cosmic Us · Policy Craft 2026",
  note: "A 7-part Instagram story series announcing a Mock MUN programme. Hand-drawn space illustrations over photographic textures, one beat per frame: launch, reassure, explain, reward, connect, urgency, final call.",
  stories: [
    { src: "/img/cosmic/story-1.webp", beat: "Launch", line: "Ignition sequence" },
    { src: "/img/cosmic/story-2.webp", beat: "Reassure", line: "No MUN experience? No problem." },
    { src: "/img/cosmic/story-3.webp", beat: "Explain", line: "4 weeks. 4 modules." },
    { src: "/img/cosmic/story-4.webp", beat: "Reward", line: "Mentorship & a certificate" },
    { src: "/img/cosmic/story-5.webp", beat: "Connect", line: "Anywhere in the galaxy" },
    { src: "/img/cosmic/story-6.webp", beat: "Urgency", line: "Seats are filling fast" },
    { src: "/img/cosmic/story-7.webp", beat: "Final call", line: "Registration closes at midnight" },
  ],
};

// Small animated web gifts: show these in the motion section (live, embeddable).
export const WEB_TOYS = [
  { title: "Mary's Art Room", note: "My art, inside a tiny retro computer", url: "https://portfolio-art-gamma.vercel.app" },
  { title: "Raazdan", note: "Urdu-first secret keeper (mobile)", url: "https://raazdaan-roan.vercel.app/", mobile: true },
  { title: "Be my valentine", note: "Playful interactive card", url: "https://valentine-surprise-seven-sable.vercel.app" },
];

export const ARTWORKS = [
  { id: 1, title: "Abstract Portrait", note: "Exploring colour, emotion and form.", src: "/img/art/image1.webp", sm: "/img/art/image1-sm.webp", tag: "Illustration" },
  { id: 2, title: "Concept Landscape", note: "An environment designed for mood and storytelling.", src: "/img/art/image2.webp", sm: "/img/art/image2-sm.webp", tag: "Concept art" },
  { id: 3, title: "Dark Academia", note: "Candlelight, ink and old paper.", src: "/img/art/image3.webp", sm: "/img/art/image3-sm.webp", tag: "Illustration" },
  { id: 4, title: "Village Train", note: "The nostalgia of childhood trains.", src: "/img/art/image4.webp", sm: "/img/art/image4-sm.webp", tag: "Painting" },
  { id: 5, title: "Digital Surrealism", note: "Where reality and imagination blur.", src: "/img/art/image5.webp", sm: "/img/art/image5-sm.webp", tag: "Concept art" },
  { id: 6, title: "Urban Dreams", note: "A neon-soaked future city.", src: "/img/art/image6.webp", sm: "/img/art/image6-sm.webp", tag: "Illustration" },
  { id: 7, title: "Minimalist Study", note: "Simplicity and negative space.", src: "/img/art/image7.webp", sm: "/img/art/image7-sm.webp", tag: "Study" },
];

export const CLIPS = [
  { id: 1, src: "/clips-web/art-preview.mp4", thumb: "/clips-web/art-preview.jpg", title: "Can You Find Me?", note: "A song turned into an illustration." },
  { id: 2, src: "/clips-web/art-preview-2.mp4", thumb: "/clips-web/art-preview-2.jpg", title: "Obvious", note: "Abstract motion graphics experiment." },
  { id: 3, src: "/clips-web/art-preview-3.mp4", thumb: "/clips-web/art-preview-3.jpg", title: "Departure Lane", note: "Nostalgia and an old rural village." },
  { id: 4, src: "/clips-web/art-preview-4.mp4", thumb: "/clips-web/art-preview-4.jpg", title: "Safar", note: "Hostel life: always on the road." },
  { id: 5, src: "/clips-web/art-preview-5.mp4", thumb: "/clips-web/art-preview-5.jpg", title: "Dark Academia", note: "A ghostly touch wrapped in candlelight." },
  { id: 6, src: "/clips-web/art-preview-6.mp4", thumb: "/clips-web/art-preview-6.jpg", title: "Haunted Wilderness", note: "Walking a path unchosen." },
  { id: 7, src: "/clips-web/art-preview-7.mp4", thumb: "/clips-web/art-preview-7.jpg", title: "Manga Inspired", note: "A little experimentation." },
  { id: 8, src: "/clips-web/art-preview-8.mp4", thumb: "/clips-web/art-preview-8.jpg", title: "Minimalist Motion", note: "Orange." },
  { id: 9, src: "/clips-web/art-preview-9.mp4", thumb: "/clips-web/art-preview-9.jpg", title: "Cosmic Journey", note: "Cyberpunk-inspired UI elements." },
  { id: 10, src: "/clips-web/art-preview-10.mp4", thumb: "/clips-web/art-preview-10.jpg", title: "The Penguin", note: "It made me think. Why?" },
];

// Hover copy for every interactive object in the store.
export const TOOLTIPS = {
  mirror: { label: "Convex mirror", line: "That's not your reflection. Click to meet her." },
  cctv: { label: "CCTV · CAM 02", line: "It only records animations." },
  polaroids: { label: "Cork board", line: "Pinned illustrations. Pick one up." },
  posters: { label: "Now showing", line: "Every poster is a project." },
  laptop: { label: "Laptop", line: "Home to countless commits." },
  mug: { label: "Coffee mug", line: "Powered by caffeine and curiosity." },
  sketchbook: { label: "Sketchbook", line: "Posters, stories and reels." },
  controller: { label: "Game controller", line: "Player 2 has entered the game." },
  kitten: { label: "Octo-kitten", line: "Feed it a star on GitHub." },
  plant: { label: "Cactus · model nursery", line: "Things I trained. They grow slowly." },
  sign: { label: "Maryam's Corner", line: "Open late. Ideas & code." },
  door: { label: "Staff only →", line: "Step out to the full portfolio." },
  guestbook: { label: "Visitor notebook", line: "Leave a note on your way out." },
  caffeine: { label: "CAFFEINE", line: "Required dependency for debugging." },
};

// Jokes printed on aisle products (hover them on the walk in).
export const PRODUCTS = [
  { name: "CAFFEINE", line: "Required dependency for debugging.", color: "#c8402f", ink: "#ffe9c9" },
  { name: "SEMICOLONS;", line: "Bulk pack. You'll forget one anyway.", color: "#2f5fc8", ink: "#e6efff" },
  { name: "404 NOODLES", line: "Flavour not found.", color: "#e0b030", ink: "#2b1d00" },
  { name: "MERGE JAM", line: "Conflicts guaranteed.", color: "#8a2d6b", ink: "#ffd8f2" },
  { name: "PIXEL DUST", line: "Sprinkle on any UI.", color: "#2c8f74", ink: "#dfffee" },
  { name: "KERNING OIL", line: "For tight letter-spacing.", color: "#d9762a", ink: "#fff1e0" },
  { name: "HEX SAUCE", line: "#FF6B6B, extra hot.", color: "#d23a3a", ink: "#fff" },
  { name: "BEZIER CURLS", line: "Smooth from every handle.", color: "#5d4bb8", ink: "#efeaff" },
  { name: "NULL BAR", line: "0 calories. 0 anything.", color: "#3a3a3a", ink: "#cfcfcf" },
  { name: "RGB TEA", line: "Brew in three channels.", color: "#2a7f3a", ink: "#eaffde" },
  { name: "LOREM IPSUM", line: "Filler, now in snack size.", color: "#bfa27a", ink: "#2a1f10" },
  { name: "GRADIENT SODA", line: "Fizzes from pink to teal.", color: "#c74b8f", ink: "#e9fff8" },
];

export const CREDITS = [
  ["Convex Mirror", "WuYin"],
  ["Surveillance CCTV camera", "Kory"],
  ["PSX-Style Cork Board, Notes, Polaroids & Pins", "Icevanilla"],
  ["Laptop", "Aullwen"],
  ["Pac Man Ceramic Coffee Mug", "Alfking49"],
  ["sketchbook", "Kisielev Mikhail"],
  ["Game Controller – Version 1", "Reality_3D"],
  ["Github_kitten", "m.adityamondal2003"],
  ["Cactus", "Frank McMains"],
];
