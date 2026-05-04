// Mock resume analyzer - simulates PDF parsing and ATS analysis
export function parseResume(file) {
  // Simulate parsing delay
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockName = "Alex Johnson";
      const mockEmail = "alex.johnson@email.com";
      const mockPhone = "+91-98765-43210";
      const mockLocation = "Bangalore, India";

      resolve({
        name: mockName,
        email: mockEmail,
        phone: mockPhone,
        location: mockLocation,
        summary:
          "Full Stack Developer with 2+ years of experience in building scalable web applications using React, Node.js, and MongoDB. Passionate about creating intuitive user experiences and writing clean, maintainable code.",
        experience: [
          {
            title: "Senior Frontend Developer",
            company: "Tech Company Inc.",
            duration: "Jan 2023 - Present",
            description: "Led frontend development for customer dashboard",
          },
          {
            title: "Frontend Developer",
            company: "StartUp XYZ",
            duration: "Jun 2021 - Dec 2022",
            description: "Developed responsive web interfaces using React",
          },
        ],
        education: [
          {
            degree: "Bachelor of Technology",
            institution: "IIT Delhi",
            year: "2021",
            field: "Computer Science",
          },
          {
            degree: "Senior Secondary",
            institution: "Delhi Public School",
            year: "2017",
          },
        ],
        skills: [
          "React",
          "JavaScript",
          "TypeScript",
          "Node.js",
          "MongoDB",
          "REST APIs",
          "Git",
          "Tailwind CSS",
          "HTML",
          "CSS",
          "Docker",
          "AWS"
        ],
      });
    }, 1500);
  });
}

export function analyzeATS(resumeData, userSkills = []) {
  const allTechKeywords = [
    "React", "Vue", "Angular", "JavaScript", "TypeScript", "Python", "Java",
    "C++", "Node.js", "Express", "Django", "Flask", "MongoDB", "PostgreSQL",
    "MySQL", "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Git", "REST API",
    "GraphQL", "HTML", "CSS", "Tailwind", "Bootstrap", "Figma", "UI/UX",
    "Machine Learning", "TensorFlow", "PyTorch", "SQL", "NoSQL"
  ];

  const coreSkills = resumeData.skills || [];
  const foundSkills = coreSkills.filter((skill) =>
    allTechKeywords.some((kw) => kw.toLowerCase() === skill.toLowerCase())
  );
  const missingSkills = allTechKeywords.filter(
    (skill) => !foundSkills.some((fs) => fs.toLowerCase() === skill.toLowerCase())
  );

  // Calculate ATS score
  let score = 50; // Base score

  // Email presence (+10)
  if (resumeData.email) score += 10;

  // Phone presence (+5)
  if (resumeData.phone) score += 5;

  // Summary/objective (+10)
  if (resumeData.summary) score += 10;

  // Experience (+15)
  const expCount = resumeData.experience?.length || 0;
  if (expCount > 0) score += Math.min(15, expCount * 5);

  // Education (+10)
  const eduCount = resumeData.education?.length || 0;
  if (eduCount >= 2) score += 10;
  else if (eduCount === 1) score += 5;

  // Skills presence (+15)
  if (foundSkills.length > 5) score += 15;
  else if (foundSkills.length > 3) score += 10;
  else if (foundSkills.length > 0) score += 5;

  // Cap at 100
  score = Math.min(100, score);

  return {
    score: Math.round(score),
    foundSkills: foundSkills.slice(0, 12),
    missingSkills: missingSkills.slice(0, 12),
    metrics: [
      {
        label: "Keywords Found",
        value: foundSkills.length,
        status: foundSkills.length > 8 ? "good" : foundSkills.length > 4 ? "warning" : "error",
      },
      {
        label: "Format Parsing",
        value: "100%",
        status: "good",
      },
      {
        label: "Content Completeness",
        value: Math.round(((coreSkills.length + expCount + eduCount) / 20) * 100) + "%",
        status: expCount > 1 ? "good" : "warning",
      },
    ],
    breakdown: [
      {
        category: "Formatting & Structure",
        score: 85,
        feedback: "Your resume has a clear structure with proper sections",
      },
      {
        category: "Keywords & Technical Skills",
        score: Math.min(100, foundSkills.length * 8),
        feedback: `Found ${foundSkills.length} relevant technical keywords`,
      },
      {
        category: "Content Completeness",
        score: Math.round(((coreSkills.length + expCount) / 15) * 100),
        feedback: "Include more technical details and accomplishments",
      },
      {
        category: "Experience & Achievements",
        score: expCount > 1 ? 80 : 60,
        feedback: "Add quantifiable achievements in your experience",
      },
      {
        category: "Education Details",
        score: eduCount > 0 ? 80 : 40,
        feedback: "Include your degree, institution, and graduation year",
      },
    ],
    recommendations: [
      foundSkills.length < 10
        ? `Add more relevant technical keywords. Consider including: ${missingSkills.slice(0, 3).join(", ")}`
        : "Your technical keywords are well-covered",
      expCount < 2
        ? "Add more work experience or internship details to strengthen your profile"
        : "Great work experience coverage",
      !resumeData.summary
        ? "Add a professional summary at the top of your resume to catch recruiter's attention"
        : "Your summary looks good",
      "Use action verbs (Developed, Implemented, Led) to start bullet points",
      "Include measurable results and metrics in your achievements",
      "Keep your resume to 1-2 pages for better ATS compatibility",
      "Use standard fonts (Arial, Calibri) to avoid parsing issues",
      "Avoid graphics, tables, and columns that may confuse ATS systems",
    ],
  };
}
