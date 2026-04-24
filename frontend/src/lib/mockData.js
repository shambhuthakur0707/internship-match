export const ALL_SKILLS = [
  "React", "JavaScript", "TypeScript", "Node.js", "Python", "Machine Learning",
  "TensorFlow", "PyTorch", "Data Analysis", "SQL", "MongoDB", "Figma",
  "UI/UX Design", "Tailwind CSS", "HTML", "CSS", "Java", "C++", "Git",
  "REST APIs", "GraphQL", "Next.js", "Django", "Flask", "AWS", "Docker",
  "Kubernetes", "Pandas", "NumPy", "Scikit-learn", "NLP", "Computer Vision",
  "Marketing", "Content Writing", "SEO", "Social Media", "Product Management"
];

export const DOMAINS = [
  "Web Development", "Machine Learning", "Data Science", "UI/UX Design",
  "Marketing", "Product Management", "Mobile Development", "DevOps",
  "Cybersecurity", "Content Writing"
];

export const PLATFORMS = ["LinkedIn", "Internshala", "Naukri", "Unstop", "AngelList"];

export const LOCATIONS = [
  "Remote", "Bengaluru", "Mumbai", "Delhi", "Hyderabad", "Chennai",
  "Pune", "Gurugram", "Noida", "Kolkata"
];

const companies = [
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png" },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/512px-Microsoft_logo.svg.png" },
  { name: "Stripe", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Stripe_Logo%2C_revised_2016.svg" },
  { name: "Razorpay", logo: "https://cdn.razorpay.com/logo.svg" },
  { name: "Swiggy", logo: "https://logos-world.net/wp-content/uploads/2020/11/Swiggy-Logo.png" },
  { name: "Zomato", logo: "https://upload.wikimedia.org/wikipedia/commons/7/75/Zomato_logo.png" },
  { name: "Flipkart", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Flipkart_logo.svg/512px-Flipkart_logo.svg.png" },
  { name: "CRED", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/CRED_logo.png/512px-CRED_logo.png" },
  { name: "Paytm", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Paytm_Logo_%28standalone%29.svg/512px-Paytm_Logo_%28standalone%29.svg.png" },
  { name: "Ola", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Ola_Cabs_logo.svg/512px-Ola_Cabs_logo.svg.png" },
  { name: "Meesho", logo: "https://images.meesho.com/images/marketing/1648645218443.webp" },
  { name: "PhonePe", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/PhonePe_Logo.svg/512px-PhonePe_Logo.svg.png" },
];

const templates = [
  { title: "Frontend Developer Intern", domain: "Web Development", skills: ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS"] },
  { title: "Machine Learning Intern", domain: "Machine Learning", skills: ["Python", "TensorFlow", "Machine Learning", "NumPy", "Pandas"] },
  { title: "Data Science Intern", domain: "Data Science", skills: ["Python", "SQL", "Pandas", "Data Analysis", "Scikit-learn"] },
  { title: "Product Designer Intern", domain: "UI/UX Design", skills: ["Figma", "UI/UX Design", "HTML", "CSS"] },
  { title: "Full Stack Developer Intern", domain: "Web Development", skills: ["React", "Node.js", "MongoDB", "REST APIs", "JavaScript"] },
  { title: "AI Research Intern", domain: "Machine Learning", skills: ["Python", "PyTorch", "NLP", "Computer Vision"] },
  { title: "Backend Engineer Intern", domain: "Web Development", skills: ["Node.js", "Python", "SQL", "REST APIs", "Docker"] },
  { title: "Mobile Developer Intern", domain: "Mobile Development", skills: ["React", "JavaScript", "TypeScript"] },
  { title: "DevOps Intern", domain: "DevOps", skills: ["Docker", "Kubernetes", "AWS", "Git"] },
  { title: "Growth Marketing Intern", domain: "Marketing", skills: ["Marketing", "SEO", "Content Writing", "Social Media"] },
  { title: "Product Management Intern", domain: "Product Management", skills: ["Product Management", "Data Analysis", "SQL"] },
  { title: "Content Writer Intern", domain: "Content Writing", skills: ["Content Writing", "SEO", "Social Media"] },
];

const types = ["Remote", "On-site", "Hybrid"];
const descriptions = [
  "Work with a world-class team to ship features that millions of users depend on. You'll own end-to-end projects and get mentorship from senior engineers.",
  "Join our AI team building next-gen products. Collaborate with researchers and product managers to prototype, evaluate, and deploy ML models.",
  "Design delightful experiences for our flagship product. You'll participate in user research, wireframing, prototyping, and design reviews.",
  "Build scalable backends powering our core marketplace. Work on APIs, databases, and distributed systems serving real traffic.",
  "Support our growth engine — run experiments on paid and organic channels, analyze funnels, and co-own acquisition KPIs.",
];

function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export const INTERNSHIPS = templates.flatMap((t, i) =>
  companies.map((c, j) => {
    const id = `intern-${i}-${j}`;
    const seed = hash(id);
    const stipend = 5000 + ((seed % 9) * 5000);
    const duration = [1, 2, 3, 4, 6][seed % 5];
    const location = LOCATIONS[seed % LOCATIONS.length];
    const type = types[seed % types.length];
    const platform = PLATFORMS[seed % PLATFORMS.length];
    const posted = (seed % 30) + 1;
    return {
      id,
      title: t.title,
      company: c.name,
      logo: c.logo,
      domain: t.domain,
      skills_required: t.skills,
      location,
      type,
      platform,
      stipend,
      paid: stipend > 0,
      duration_months: duration,
      posted_days_ago: posted,
      description: descriptions[seed % descriptions.length],
      responsibilities: [
        "Collaborate with cross-functional teams on product initiatives",
        "Own features end-to-end from design to deployment",
        "Write clean, tested, and documented code",
        "Participate in code reviews and technical discussions",
      ],
      perks: ["Certificate", "Letter of Recommendation", "Flexible hours", "Mentorship"],
      apply_url: "https://example.com/apply",
    };
  })
);

export function matchScore(userSkills, required) {
  if (!required?.length) return 0;
  const have = new Set(userSkills.map((s) => s.toLowerCase()));
  const matched = required.filter((s) => have.has(s.toLowerCase()));
  return Math.round((matched.length / required.length) * 100);
}

export function skillOverlap(userSkills, required) {
  const have = new Set(userSkills.map((s) => s.toLowerCase()));
  const matched = required.filter((s) => have.has(s.toLowerCase()));
  const missing = required.filter((s) => !have.has(s.toLowerCase()));
  return { matched, missing };
}

export function generateRoadmap(missingSkills) {
  const weeks = [
    { week: 1, title: "Foundations", focus: "Get comfortable with fundamentals" },
    { week: 2, title: "Core Concepts", focus: "Dive into practical usage" },
    { week: 3, title: "Hands-on Projects", focus: "Build real projects" },
    { week: 4, title: "Interview Prep", focus: "Polish & apply" },
  ];
  const resources = [
    { type: "YouTube", label: "Free video crash course" },
    { type: "Docs", label: "Official documentation" },
    { type: "Course", label: "Structured online course" },
    { type: "Project", label: "Build a portfolio project" },
  ];
  return weeks.map((w, i) => ({
    ...w,
    topics: missingSkills.slice(i, i + 2).length ? missingSkills.slice(i, i + 2) : missingSkills.slice(0, 2),
    tasks: [
      `Study ${missingSkills[0] || "core topic"} basics (3-4 hours)`,
      `Complete tutorial exercises for ${missingSkills[i % missingSkills.length] || "selected topic"}`,
      `Build a mini project using what you learned`,
      `Review, document, and share on GitHub`,
    ],
    resources: resources.map((r) => ({
      ...r,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent((missingSkills[0] || "tutorial") + " " + r.type)}`
    })),
  }));
}

export const DEFAULT_USER = {
  name: "Arjun Sharma",
  email: "arjun@student.edu",
  college: "IIT Delhi",
  year: "3rd Year",
  location: "Delhi",
  bio: "CS student passionate about AI and web development",
  avatar: "https://images.unsplash.com/photo-1770922808954-fb01766b1571?crop=entropy&cs=srgb&fm=jpg&w=400&q=85",
  skills: ["React", "JavaScript", "Python", "HTML", "CSS", "Git", "Node.js"],
  preferred_domains: ["Web Development", "Machine Learning"],
  preferred_locations: ["Remote", "Bengaluru"],
  preferred_type: "Remote",
};