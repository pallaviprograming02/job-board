const jobBoardIdeas = [
    // General Ideas
    {
        id: 1,
        title: "Local City Job Board",
        emoji: "🏙️",
        description: "Jobs only for one city or district - hyper-local targeting",
        category: "general",
        difficulty: "easy",
        features: [
            "City-specific job listings",
            "Location-based filtering",
            "Local recruiter verification",
            "City events & job fairs integration",
            "Local news feed"
        ],
        schema: `Users { id, name, email, city, role }\nJobs { id, title, company, city, salary, createdAt }\nApplications { id, userId, jobId, appliedAt }`,
        monetization: ["Paid job postings ($2-5/listing)", "Featured jobs ($10/week)", "Local sponsor ads"],
        mvp: ["Basic job listing CRUD", "User authentication", "Job search & filter", "Basic job application", "Email notifications"],
        challenges: ["User acquisition in single city", "Recruitment company onboarding"]
    },
    {
        id: 2,
        title: "Freshers Job Board",
        emoji: "🎓",
        description: "Entry-level jobs and internships for fresh graduates",
        category: "general",
        difficulty: "easy",
        features: [
            "Entry-level job filters",
            "Internship listings with stipend info",
            "Campus recruitment tracking",
            "Skill-matching recommendations",
            "CV builder & tips section"
        ],
        schema: `Users { id, name, email, graduationYear, degree, skills }\nJobs { id, title, experienceRequired, internshipDuration, stipend }\nApplications { id, userId, jobId, resume }`,
        monetization: ["Premium CV builder ($2/month)", "Skill assessment tests ($5)", "Featured internships"],
        mvp: ["Job listing for freshers", "Filtered search", "Basic profile", "Job application tracking"],
        challenges: ["Competing with larger boards", "Quality of listings"]
    },
    {
        id: 3,
        title: "Remote-Only Jobs",
        emoji: "🌍",
        description: "Work from home positions - no office required",
        category: "general",
        difficulty: "easy",
        features: [
            "Remote work verification",
            "Timezone display",
            "Remote company profiles",
            "Equipment allowance filtering",
            "Company culture reviews"
        ],
        schema: `Users { id, name, email, timezone, skills }\nJobs { id, title, remote_level, timezone_preference, salary }\nCompanies { id, name, remote_since, reviews }`,
        monetization: ["Featured remote jobs", "Company profiles ($20/month)", "Sponsored listings"],
        mvp: ["Remote-only job listing", "Timezone filter", "Search & apply", "Company reviews section"],
        challenges: ["High competition (FlexJobs, We Work Remotely)", "Geographic restrictions"]
    },
    {
        id: 4,
        title: "Part-Time & Weekend Jobs",
        emoji: "⏰",
        description: "Perfect for students and side-income seekers",
        category: "general",
        difficulty: "easy",
        features: [
            "Shift-based scheduling",
            "Hourly rate transparency",
            "Student preference filters",
            "Flexible payment options",
            "Time-based job sorting"
        ],
        schema: `Users { id, name, email, student, availability }\nJobs { id, title, hours_per_week, hourly_rate, shifts }\nApplications { id, userId, jobId, availableTime }`,
        monetization: ["Job posting fees", "Featured part-time listings", "Subscription for job seekers"],
        mvp: ["Part-time job listings", "Shift-based search", "Quick apply", "Simple messaging"],
        challenges: ["High job volume", "Fraud prevention"]
    },
    {
        id: 5,
        title: "Government Job Alerts Board",
        emoji: "🏛️",
        description: "Exams, results, admit cards and government job notifications",
        category: "general",
        difficulty: "medium",
        features: [
            "Real-time exam notifications",
            "Admit card reminders",
            "Results portal integration",
            "Exam date calculator",
            "Preparation resources links",
            "Cut-off score tracker"
        ],
        schema: `Users { id, email, preferredExams, notification_settings }\nExams { id, name, date, applicationDeadline, category }\nResults { id, examId, releaseDate, portalUrl }\nNotifications { id, userId, examId, type, sentAt }`,
        monetization: ["Premium exam alerts", "Coaching institute partnerships", "Sponsored study materials"],
        mvp: ["Exam calendar", "Email notifications", "Admit card tracker", "Results portal links"],
        challenges: ["Government data reliability", "Getting official information"]
    },

    // Tech & IT Ideas
    {
        id: 6,
        title: "Frontend Developer Jobs Board",
        emoji: "💻",
        description: "Specialized board for React, Vue, Angular developers",
        category: "tech",
        difficulty: "medium",
        features: [
            "Framework filtering (React, Vue, Angular)",
            "Portfolio showcase",
            "Code challenge integration",
            "Tech stack preferences",
            "Developer verified listings"
        ],
        schema: `Developers { id, name, github, portfolio, skills, experience }\nJobs { id, title, frameworks, salary, remote }\nJobsRequirements { jobId, framework, yearsRequired }`,
        monetization: ["Job posting ($10/listing)", "Featured listings ($20)", "Portfolio premium features"],
        mvp: ["Developer profiles", "Job listings with tech filters", "Apply function", "Portfolio links"],
        challenges: ["Developer competition", "Low job to dev ratio"]
    },
    {
        id: 7,
        title: "Python & Data Science Jobs",
        emoji: "🐍",
        description: "Jobs for Python developers, data scientists, ML engineers",
        category: "tech",
        difficulty: "medium",
        features: [
            "ML/AI specialization tags",
            "Python library preferences",
            "Data challenge integrations",
            "Research paper sharing",
            "Kaggle profile linking"
        ],
        schema: `Candidates { id, name, python_level, ml_exp, kaggle_profile }\nJobs { id, title, ml_required, libraries, salary }\nChallenges { id, jobId, dataset, deadline }`,
        monetization: ["Sponsored job postings", "Data science course ads", "Featured listings"],
        mvp: ["Job listings", "Candidate profiles with Python skills", "Search & apply", "Challenge integration"],
        challenges: ["Sourcing quality ML jobs", "Developer saturation"]
    },
    {
        id: 8,
        title: "Startup Tech Jobs",
        emoji: "🚀",
        description: "Early-stage startup positions only - equity focus",
        category: "tech",
        difficulty: "medium",
        features: [
            "Equity calculator",
            "Startup stage filters (Pre-seed, Seed, Series A)",
            "Funding information",
            "Founder profiles",
            "Startup culture reviews"
        ],
        schema: `Startups { id, name, stage, funding, founders }\nJobs { id, startupId, title, salary, equity, roles }\nReviews { id, startupId, rating, culture_review }`,
        monetization: ["Job postings ($15/listing)", "Startup profiles ($50/month)", "VIP startup listings"],
        mvp: ["Startup directory", "Job listings", "Equity calculator", "Basic reviews"],
        challenges: ["Startup failure rates", "Limited job volume initially"]
    },
    {
        id: 9,
        title: "Internships for Developers",
        emoji: "👨‍💼",
        description: "Internship positions for coding students",
        category: "tech",
        difficulty: "easy",
        features: [
            "Duration-based filtering",
            "Stipend vs unpaid filter",
            "Skill-level matching",
            "Placement likelihood tracker",
            "Internship success stories"
        ],
        schema: `Students { id, name, school, year, skills }\nInternships { id, company, duration, stipend, skills_required }\nApplications { id, studentId, internshipId, status }`,
        monetization: ["Company internship postings", "Premium student profiles", "College partnerships"],
        mvp: ["Internship listings", "Student profiles", "Search & apply", "Success stories section"],
        challenges: ["Limited unpaid internship interest", "Geographic restrictions"]
    },
    {
        id: 10,
        title: "Freelance Tech Gigs Board",
        emoji: "💼",
        description: "Short-term freelance projects for developers",
        category: "tech",
        difficulty: "medium",
        features: [
            "Project budget transparency",
            "Freelancer escrow system",
            "Skill-based matching",
            "Rating & review system",
            "Fixed-price vs hourly toggle"
        ],
        schema: `Freelancers { id, name, skills, portfolio, rating }\nProjects { id, title, budget, duration, skills_needed }\nBids { id, projectId, freelancerId, amount, proposal }\nPayments { id, projectId, amount, status }`,
        monetization: ["Platform commission (10-15%)", "Premium freelancer profiles", "Project boost feature"],
        mvp: ["Project listings", "Freelancer profiles", "Bidding system", "Messaging", "Simple escrow"],
        challenges: ["Payment processing", "Dispute resolution", "Fraud prevention"]
    },

    // Education & Student Ideas
    {
        id: 11,
        title: "College Placement Job Board",
        emoji: "🎓",
        description: "College-specific job placements and recruitment drives",
        category: "education",
        difficulty: "medium",
        features: [
            "College-specific job listings",
            "Campus recruitment tracking",
            "College verification",
            "Placement stats by college",
            "Alumni job referrals"
        ],
        schema: `Colleges { id, name, city, students_count }\nStudents { id, collegeId, name, branch, cgpa }\nJobs { id, collegeId, company, ctc, roles_open }\nPlacements { id, studentId, jobId, offerDate }`,
        monetization: ["Job postings for colleges ($25/listing)", "Premium college profiles", "Placement reports"],
        mvp: ["College directory", "Job listings", "Student profiles", "Placement tracking"],
        challenges: ["College onboarding", "Data accuracy"]
    },
    {
        id: 12,
        title: "Internships for Students",
        emoji: "📚",
        description: "India-focused internship board for all streams",
        category: "education",
        difficulty: "easy",
        features: [
            "Stream-based filtering (CSE, ECE, Mechanical, etc)",
            "Duration options",
            "Stipend information",
            "Letter of recommendation",
            "College partnership tracking"
        ],
        schema: `Students { id, name, college, stream, year }\nInternships { id, company, stream, duration, stipend }\nApplications { id, studentId, internshipId, appliedAt }`,
        monetization: ["Company internship postings", "Premium student profiles", "College bulk licenses"],
        mvp: ["Internship listings", "Stream filtering", "Student apply", "Basic tracking"],
        challenges: ["Quality of internships", "Student communication"]
    },
    {
        id: 13,
        title: "Scholarship + Jobs Board",
        emoji: "🏆",
        description: "Combined scholarship opportunities and entry-level jobs",
        category: "education",
        difficulty: "medium",
        features: [
            "Scholarship filtering",
            "Eligibility calculator",
            "Career path recommendations",
            "Alumni success stories",
            "Study loan information"
        ],
        schema: `Users { id, name, education_level, gpa, background }\nScholarships { id, amount, eligibility, deadline }\nJobs { id, title, suitable_for_scholarship_alumni }\nApplications { id, userId, scholarshipId, jobId }`,
        monetization: ["Scholarship provider listings", "Job postings", "Career guidance premium"],
        mvp: ["Scholarship directory", "Job listings", "Eligibility checker", "Email reminders"],
        challenges: ["Data accuracy of scholarships", "Finding quality jobs"]
    },
    {
        id: 14,
        title: "Teaching & Tutor Jobs",
        emoji: "👨‍🏫",
        description: "Online and offline tuition and teaching positions",
        category: "education",
        difficulty: "easy",
        features: [
            "Subject-based filtering",
            "Level filtering (School, College, Competitive Exams)",
            "Hourly rate transparency",
            "Student reviews",
            "Schedule flexibility"
        ],
        schema: `Tutors { id, name, subjects, education, rating }\nTutorJobs { id, title, subject, level, hourly_rate }\nStudents { id, name, grade, subjects_needed }\nMatching { id, tutorId, studentId, status }`,
        monetization: ["Teacher job postings", "Premium tutor profiles", "Verification badges"],
        mvp: ["Tutor & student profiles", "Matching system", "Reviews", "Basic messaging"],
        challenges: ["Quality of tutors", "Trust building"]
    },
    {
        id: 15,
        title: "Skill-Based Jobs (No Degree Required)",
        emoji: "🎯",
        description: "Jobs based on skills, not formal qualifications",
        category: "education",
        difficulty: "medium",
        features: [
            "Skill verification tests",
            "Portfolio-based matching",
            "Certification tracking",
            "Bootcamp graduate focus",
            "Skill progression paths"
        ],
        schema: `Users { id, name, skills, portfolioUrl, certifications }\nJobs { id, title, skills_required, certifications_accepted }\nSkillTests { id, skillId, testUrl, passing_score }\nApplications { id, userId, jobId, testScore }`,
        monetization: ["Job postings", "Skill verification ($5/test)", "Premium profiles"],
        mvp: ["Skill-based profiles", "Job listings", "Simple tests", "Apply function"],
        challenges: ["Skill verification accuracy", "Employer acceptance"]
    },

    // Niche & High-Value Ideas
    {
        id: 16,
        title: "Women-Only Job Board",
        emoji: "👩‍💼",
        description: "Safe space and opportunities specifically for women",
        category: "niche",
        difficulty: "medium",
        features: [
            "Women-focused companies",
            "Maternity benefit tracking",
            "Safety verification",
            "Peer support community",
            "Equal pay transparency",
            "Women leader directory"
        ],
        schema: `Users { id, name, email, skills, experience }\nJobs { id, company, maternity_benefits, salary_transparency }\nCompanies { id, name, women_percentage, female_leaders }\nReviews { id, companyId, rating, experience }`,
        monetization: ["Job postings ($15/listing)", "Premium company profiles ($100/month)", "Verification badges"],
        mvp: ["Job listings", "Company profiles with women metrics", "Reviews", "Community forum"],
        challenges: ["Ensuring genuine women-focused companies", "Building community"]
    },
    {
        id: 17,
        title: "Jobs for Return-to-Work Moms",
        emoji: "👨‍👩‍👧",
        description: "Career opportunities for mothers re-entering workforce",
        category: "niche",
        difficulty: "medium",
        features: [
            "Flexible work options",
            "Part-time job focus",
            "Career break friendly companies",
            "Upskilling resources",
            "Mentorship programs"
        ],
        schema: `Users { id, name, careerBreakLength, skills, flexibility_needed }\nJobs { id, company, flexibility_level, childcare_support }\nMentors { id, name, expertise, availability }\nMatching { id, userId, jobId, mentorId }`,
        monetization: ["Job postings ($20/listing)", "Mentorship program ($50/month)", "Upskilling content"],
        mvp: ["Job listings with flexibility info", "Mentor directory", "Career resources", "Community"],
        challenges: ["Employer buy-in", "Building trust"]
    },
    {
        id: 18,
        title: "Jobs for People with Disabilities",
        emoji: "♿",
        description: "Inclusive opportunities with accessibility features",
        category: "niche",
        difficulty: "hard",
        features: [
            "Accessibility compliance info",
            "Disability-friendly company verification",
            "Accommodation details",
            "Support services directory",
            "Peer mentorship"
        ],
        schema: `Users { id, name, disability_type, skills, accessibility_needs }\nJobs { id, company, accessibility_rating, accommodations }\nCompanies { id, name, disability_inclusion_score }\nReviews { id, companyId, accessibility_experience }`,
        monetization: ["Job postings ($25/listing)", "Accessibility consulting services", "Premium profiles"],
        mvp: ["Job listings with accessibility info", "Company ratings", "Accommodation details", "Reviews"],
        challenges: ["Data sensitivity", "Accessibility implementation"]
    },
    {
        id: 19,
        title: "Green / Sustainability Jobs",
        emoji: "🌱",
        description: "Environmental and sustainability-focused positions",
        category: "niche",
        difficulty: "medium",
        features: [
            "Sustainability impact tracking",
            "Company ESG scores",
            "Green certification filtering",
            "Carbon footprint neutrality info",
            "Environmental project portfolios"
        ],
        schema: `Users { id, name, sustainability_focus, skills }\nJobs { id, company, sustainability_score, impact_area }\nCompanies { id, name, esg_score, carbon_neutral }\nProjects { id, jobId, impact_description }`,
        monetization: ["Green company job postings ($20/listing)", "ESG reporting tools", "Impact tracking premium"],
        mvp: ["Sustainability job listings", "Company ESG info", "Impact tracking", "Project portfolio"],
        challenges: ["Greenwashing detection", "Impact measurement"]
    },
    {
        id: 20,
        title: "AI & Automation Jobs",
        emoji: "🤖",
        description: "Specialized positions in AI, ML, and automation",
        category: "niche",
        difficulty: "hard",
        features: [
            "AI specialization tags",
            "Tool proficiency (TensorFlow, PyTorch, etc)",
            "Research paper repository",
            "Model portfolio showcase",
            "AI community forums"
        ],
        schema: `AIProfessionals { id, name, ai_specialization, tools, publications }\nAIJobs { id, company, specialization, tools_required, salary }\nProjects { id, userId, title, description, github_link }\nChallenges { id, jobId, dataset, leaderboard }`,
        monetization: ["Premium job listings ($30/listing)", "Talent marketplace", "Research collaboration platform"],
        mvp: ["AI job listings", "Portfolio showcase", "Challenge integration", "Search by specialization"],
        challenges: ["Finding quality AI positions", "Talent competition"]
    },

    // Industry-Specific Ideas
    {
        id: 21,
        title: "Healthcare Jobs",
        emoji: "🏥",
        description: "Medical professionals, nurses, doctors, healthcare staff",
        category: "industry",
        difficulty: "medium",
        features: [
            "License verification",
            "Specialization filtering",
            "Shift availability",
            "Hospital rating integration",
            "Medical credentials verification"
        ],
        schema: `HealthcareWorkers { id, name, license_number, specialization, license_expiry }\nJobs { id, hospital, position, shift_timing, salary }\nHospitals { id, name, rating, location }\nApplications { id, workerId, jobId, credentialVerified }`,
        monetization: ["Job postings ($30/listing)", "Premium hospital profiles", "License verification"],
        mvp: ["Job listings", "Worker profiles with license info", "Hospital directory", "Search filters"],
        challenges: ["License verification", "HIPAA compliance"]
    },
    {
        id: 22,
        title: "Construction & Civil Jobs",
        emoji: "🏗️",
        description: "Construction workers, engineers, project managers",
        category: "industry",
        difficulty: "medium",
        features: [
            "Safety certification tracking",
            "Equipment operator licenses",
            "Project portfolio display",
            "Experience level filtering",
            "Site supervision options"
        ],
        schema: `Workers { id, name, certifications, experience, equipment_skills }\nJobs { id, company, position, project_location, duration }\nProjects { id, contractorId, title, location, completion_date }\nApplications { id, workerId, jobId }`,
        monetization: ["Contractor job postings ($20/listing)", "Certification tracking ($5/cert)", "Premium profiles"],
        mvp: ["Job listings", "Worker profiles", "Certification tracking", "Site location map"],
        challenges: ["Worker reliability", "Language barriers"]
    },
    {
        id: 23,
        title: "Hotel & Restaurant Jobs",
        emoji: "🍽️",
        description: "Chef, servers, housekeeping, management positions",
        category: "industry",
        difficulty: "easy",
        features: [
            "Cuisine specialization filtering",
            "Shift-based scheduling",
            "Restaurant rating integration",
            "Tip & salary transparency",
            "Chef portfolio display"
        ],
        schema: `Staff { id, name, role, cuisine_specialization, experience }\nJobs { id, restaurant, position, shift, hourly_rate }\nRestaurants { id, name, rating, cuisine_type }\nApplications { id, staffId, jobId, availableTime }`,
        monetization: ["Restaurant job postings ($15/listing)", "Premium chef profiles", "Restaurant profiles"],
        mvp: ["Job listings", "Staff profiles", "Shift scheduling", "Search by cuisine"],
        challenges: ["High turnover", "Seasonal fluctuations"]
    },
    {
        id: 24,
        title: "E-commerce Operations Jobs",
        emoji: "📦",
        description: "Logistics, warehouse, fulfillment, supply chain roles",
        category: "industry",
        difficulty: "medium",
        features: [
            "Logistics certification filters",
            "Warehouse experience levels",
            "ERP tool proficiency",
            "Supply chain knowledge tags",
            "Operations analytics dashboard"
        ],
        schema: `Professionals { id, name, experience, certifications, tools }\nJobs { id, company, position, experience_required, salary }\nEcommerceCompanies { id, name, size, main_business }\nApplications { id, profId, jobId }`,
        monetization: ["Job postings ($25/listing)", "Premium profiles", "Supply chain tools integration"],
        mvp: ["Job listings", "Professional profiles", "Certification tracking", "Company info"],
        challenges: ["Rapid growth in sector", "Sourcing quality candidates"]
    },
    {
        id: 25,
        title: "Digital Marketing Jobs",
        emoji: "📱",
        description: "SEO, SEM, content, social media, growth marketing roles",
        category: "industry",
        difficulty: "medium",
        features: [
            "Skills-based matching (Google Ads, Facebook Ads, etc)",
            "Portfolio integration (case studies)",
            "Tool proficiency tracking",
            "Marketing project showcase",
            "ROI tracking capability"
        ],
        schema: `Marketers { id, name, skills, tools, portfolio_url }\nJobs { id, company, specialization, salary, remote }\nProjects { id, marketerId, title, results, link }\nApplications { id, marketerId, jobId }`,
        monetization: ["Job postings ($20/listing)", "Portfolio premium features", "Course partnerships"],
        mvp: ["Job listings", "Marketer profiles", "Portfolio showcase", "Skill search"],
        challenges: ["Skill verification", "Portfolio authenticity"]
    },

    // India-Specific Ideas
    {
        id: 26,
        title: "Blue-Collar Jobs Board",
        emoji: "👷",
        description: "Drivers, helpers, electricians, plumbers, mechanics",
        category: "india",
        difficulty: "medium",
        features: [
            "License verification",
            "Local language support",
            "Daily wage transparency",
            "Safety compliance info",
            "Informal employment tracking"
        ],
        schema: `Workers { id, name, phone, city, skills, license }\nJobs { id, company, position, daily_wage, location }\nApplications { id, workerId, jobId, appliedAt }\nPayments { id, applicationId, amount, date }`,
        monetization: ["Employer postings ($5-10/job)", "Premium worker profiles", "SMS notifications"],
        mvp: ["Job listings", "Worker profiles", "Local lang support", "Search by location"],
        challenges: ["Low phone literacy", "Payment infrastructure", "Verification"]
    },
    {
        id: 27,
        title: "Rural Jobs Portal",
        emoji: "🌾",
        description: "Agricultural, farming, and rural area employment",
        category: "india",
        difficulty: "hard",
        features: [
            "Seasonal job filtering",
            "Crop-based job matching",
            "Government scheme integration",
            "Agricultural skill tracking",
            "Cooperative society listings"
        ],
        schema: `Farmers { id, name, location, skills, land_size }\nJobs { id, organization, position, season, location }\nSchemes { id, name, eligibility, benefits }\nApplications { id, farmerId, jobId }`,
        monetization: ["Agricultural org job postings", "Scheme awareness premium", "Government contracts"],
        mvp: ["Seasonal job listings", "Farmer profiles", "Government scheme info", "Location search"],
        challenges: ["Digital literacy", "Connectivity", "Trust building"]
    },
    {
        id: 28,
        title: "State-Wise Government Jobs",
        emoji: "🏛️",
        description: "State-level government job notifications and exams",
        category: "india",
        difficulty: "medium",
        features: [
            "State exam calendar",
            "Eligibility calculator",
            "Admit card notifications",
            "Results integration",
            "Preparation material links"
        ],
        schema: `Users { id, name, email, state, preferred_exams }\nStateExams { id, state, exam_name, date, eligibility }\nResults { id, examId, releaseDate, portalUrl }\nNotifications { id, userId, examId, type }`,
        monetization: ["Exam prep course ads", "Premium notifications", "Coaching partnerships"],
        mvp: ["State exam calendar", "Email alerts", "Exam info", "Results links"],
        challenges: ["Official data accuracy", "Regional language support"]
    },
    {
        id: 29,
        title: "Startup Jobs in Tier-2/Tier-3 Cities",
        emoji: "🚀",
        description: "Startup positions in non-metro Indian cities",
        category: "india",
        difficulty: "medium",
        features: [
            "City-based startup discovery",
            "Equity transparency",
            "Startup culture reviews",
            "Founder profiles",
            "Local ecosystem news"
        ],
        schema: `Startups { id, name, city, stage, founders }\nJobs { id, startupId, title, equity, salary }\nReviews { id, startupId, rating, culture_review }\nNews { id, title, city, publishedAt }`,
        monetization: ["Startup job postings", "Company profiles ($50/month)", "Ecosystem reports"],
        mvp: ["Startup directory by city", "Job listings", "Reviews", "Founder profiles"],
        challenges: ["Startup reliability", "Job availability"]
    },
    {
        id: 30,
        title: "Exam-Based Jobs (Banking, SSC, Railway)",
        emoji: "📝",
        description: "Jobs after clearing competitive exams in India",
        category: "india",
        difficulty: "medium",
        features: [
            "Exam eligibility calculator",
            "Cut-off score tracker",
            "Admit card management",
            "Results integration",
            "Post-selection support"
        ],
        schema: `Users { id, name, email, exams_cleared }\nExams { id, name, exam_type, difficulty_level }\nCutoffs { id, examId, year, cutoff_score }\nAdmitCards { id, userId, examId, admit_card_url }`,
        monetization: ["Exam prep course ads", "Premium study materials", "Coaching partnerships"],
        mvp: ["Exam information", "Cut-off tracker", "Admit card portal", "Results links"],
        challenges: ["Official data sourcing", "User retention after results"]
    },

    // Unique & Creative Ideas
    {
        id: 31,
        title: "One-Day Hiring Jobs",
        emoji: "⚡",
        description: "Urgent hiring needs - same day or next day jobs",
        category: "unique",
        difficulty: "hard",
        features: [
            "Real-time job notifications",
            "Quick verification process",
            "Urgent job tagging",
            "Rapid communication tools",
            "One-click apply"
        ],
        schema: `Jobs { id, title, company, urgent_flag, deadline, pay_rate }\nWorkers { id, name, availability_status, nearby_location }\nMatching { id, jobId, workerId, matched_at }\nConfirmation { id, matchingId, confirmed }`,
        monetization: ["Premium urgent postings ($50/job)", "Fast-track worker profiles", "SMS notifications"],
        mvp: ["Urgent job listings", "Worker location matching", "One-click apply", "Real-time updates"],
        challenges: ["Real-time matching", "Last-minute cancellations", "Payment processing speed"]
    },
    {
        id: 32,
        title: "Verified Recruiter Job Board",
        emoji: "✅",
        description: "Only verified, trusted recruiters can post jobs",
        category: "unique",
        difficulty: "hard",
        features: [
            "Strict recruiter verification",
            "Fraud detection system",
            "Recruiter reputation scores",
            "Background checks",
            "Complaint handling system"
        ],
        schema: `Recruiters { id, name, company, verified, background_check_status }\nJobs { id, recruiterId, title, recruiter_verified_badge }\nReviews { id, recruiterId, rating, feedback }\nComplaints { id, jobId, reportedBy, reason, status }`,
        monetization: ["Recruiter verification ($500-1000)", "Premium badge display", "Priority listing"],
        mvp: ["Recruiter verification process", "Job listings with verification badge", "Reviews", "Complaint system"],
        challenges: ["Verification process scalability", "Fraud prevention", "Trust building"]
    },
    {
        id: 33,
        title: "Referral-Based Job Board",
        emoji: "🤝",
        description: "Jobs through employee referrals with rewards",
        category: "unique",
        difficulty: "medium",
        features: [
            "Referral reward tracking",
            "Employee incentive programs",
            "Referral network visualization",
            "Successful hire tracking",
            "Leaderboard system"
        ],
        schema: `Users { id, name, email, company }\nJobs { id, company, title, referral_bonus }\nReferrals { id, referrerId, referredId, jobId, status }\nRewards { id, referralId, amount, paidAt }`,
        monetization: ["Company referral program setup ($100/month)", "Premium referral tools", "Leaderboard ads"],
        mvp: ["Job listings with referral info", "Referral tracking", "Reward management", "Simple social sharing"],
        challenges: ["Internal bias prevention", "Reward management", "Privacy concerns"]
    },
    {
        id: 34,
        title: "Anonymous Job Posting Board",
        emoji: "🤐",
        description: "Post jobs anonymously - review companies without names",
        category: "unique",
        difficulty: "medium",
        features: [
            "Anonymous company profiles",
            "Employee reviews anonymously",
            "Blind application process",
            "Salary transparency without company name",
            "Culture feedback anonymously"
        ],
        schema: `AnonymousCompanies { id, actual_company_id, anonymous_name }\nJobs { id, anon_company_id, title, salary }\nReviews { id, anon_company_id, rating, feedback }\nApplications { id, jobId, userId, accepted_anonymity }`,
        monetization: ["Premium anonymity features", "Salary data insights ($10/report)", "Company verification"],
        mvp: ["Anonymous job listings", "Review system", "Basic search", "Privacy-focused messaging"],
        challenges: ["Preventing company identification", "Quality of reviews", "Employer trust"]
    },
    {
        id: 35,
        title: "Skill-Test + Job Matching Platform",
        emoji: "🎯",
        description: "Take skill tests, get matched with perfect jobs",
        category: "unique",
        difficulty: "hard",
        features: [
            "AI skill assessment tests",
            "Automated job matching",
            "Learning path recommendations",
            "Skill gap identification",
            "Real-time skill verification"
        ],
        schema: `Users { id, name, skills }\nSkillTests { id, title, category, questions }\nTestResults { id, userId, testId, score, certificate }\nMatching { id, userId, jobId, match_score }\nJobs { id, title, required_skills, min_score }`,
        monetization: ["Test administration ($5/test)", "Premium job matching ($20/month)", "Certificate sales"],
        mvp: ["Basic skill tests", "Job matching algorithm", "Test results dashboard", "Job recommendations"],
        challenges: ["Test authenticity", "AI model accuracy", "Continuous learning"]
    }
];

const ideasGrid = document.getElementById('ideasGrid');
const searchInput = document.getElementById('searchInput');
const tabButtons = document.querySelectorAll('.tab-btn');
const detailsModal = document.getElementById('detailsModal');
const closeModal = document.querySelector('.close-modal');
const noResults = document.getElementById('noResults');

let currentFilter = 'all';
let searchTerm = '';

function renderIdeas() {
    ideasGrid.innerHTML = '';
    let filtered = jobBoardIdeas;

    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(idea => idea.category === currentFilter);
    }

    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(idea => 
            idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            idea.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    if (filtered.length === 0) {
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    filtered.forEach((idea, index) => {
        const card = document.createElement('div');
        card.className = 'idea-card';
        card.style.animationDelay = `${index * 0.05}s`;
        
        card.innerHTML = `
            <div class="idea-header">
                <div class="idea-emoji">${idea.emoji}</div>
                <div class="idea-title">${idea.title}</div>
            </div>
            <p class="idea-description">${idea.description}</p>
            <div class="category-label">${idea.category.charAt(0).toUpperCase() + idea.category.slice(1)}</div>
            <div class="idea-difficulty difficulty-${idea.difficulty}">
                ${idea.difficulty.charAt(0).toUpperCase() + idea.difficulty.slice(1)}
            </div>
            <button class="view-details-btn" onclick="showDetails(${idea.id})">View Full Details</button>
        `;
        
        ideasGrid.appendChild(card);
    });
}

function showDetails(id) {
    const idea = jobBoardIdeas.find(i => i.id === id);
    if (!idea) return;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>${idea.emoji} ${idea.title}</h2>
        
        <div class="modal-section">
            <h3>📋 Description</h3>
            <p>${idea.description}</p>
        </div>

        <div class="modal-section">
            <h3>✨ Key Features</h3>
            <ul>
                ${idea.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-section">
            <h3>🗄️ Database Schema</h3>
            <div class="db-schema">${idea.schema}</div>
        </div>

        <div class="modal-section">
            <h3>💰 Monetization Ideas</h3>
            <div class="monetization-grid">
                ${idea.monetization.map(m => `<div class="monetization-item">💵 ${m}</div>`).join('')}
            </div>
        </div>

        <div class="modal-section">
            <h3>🚀 MVP Roadmap</h3>
            <ul>
                ${idea.mvp.map(m => `<li><strong>Week:</strong> ${m}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-section">
            <h3>⚠️ Key Challenges</h3>
            <ul>
                ${idea.challenges.map(c => `<li>${c}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-section">
            <h3>📊 Difficulty Level</h3>
            <div class="idea-difficulty difficulty-${idea.difficulty}">
                ${idea.difficulty.toUpperCase()}
            </div>
            <p style="margin-top: 10px; color: #666;">
                ${idea.difficulty === 'easy' ? 'Perfect for beginners and quick MVPs' : 
                  idea.difficulty === 'medium' ? 'Requires solid full-stack knowledge' : 
                  'For experienced developers with complex systems'}
            </p>
        </div>
    `;

    detailsModal.classList.add('show');
}

closeModal.addEventListener('click', () => {
    detailsModal.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target === detailsModal) {
        detailsModal.classList.remove('show');
    }
});

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderIdeas();
    });
});

searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderIdeas();
});

// Initial render
renderIdeas();

// Make showDetails accessible globally
window.showDetails = showDetails;