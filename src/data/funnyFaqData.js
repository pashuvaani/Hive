export const CATEGORY_THEMES = {
  vet_tech: {
    accent: '#00F0FF',
    text: 'text-[#00F0FF]',
    bg: 'bg-[#00F0FF]/15',
    border: 'border-[#00F0FF]/40',
    glow: 'shadow-[0_0_25px_rgba(0,240,255,0.25)]',
    gradient: 'from-[#00F0FF]/20 via-[#0F172A] to-[#080C14]'
  },
  hackathon_life: {
    accent: '#A855F7',
    text: 'text-[#C084FC]',
    bg: 'bg-[#A855F7]/15',
    border: 'border-[#A855F7]/40',
    glow: 'shadow-[0_0_25px_rgba(168,85,247,0.25)]',
    gradient: 'from-[#A855F7]/20 via-[#0F172A] to-[#080C14]'
  },
  ai_tech: {
    accent: '#38BDF8',
    text: 'text-[#38BDF8]',
    bg: 'bg-[#38BDF8]/15',
    border: 'border-[#38BDF8]/40',
    glow: 'shadow-[0_0_25px_rgba(56,189,248,0.25)]',
    gradient: 'from-[#38BDF8]/20 via-[#0F172A] to-[#080C14]'
  },
  survival: {
    accent: '#F59E0B',
    text: 'text-[#FBBF24]',
    bg: 'bg-[#F59E0B]/15',
    border: 'border-[#F59E0B]/40',
    glow: 'shadow-[0_0_25px_rgba(245,158,11,0.25)]',
    gradient: 'from-[#F59E0B]/20 via-[#0F172A] to-[#080C14]'
  },
  teamwork: {
    accent: '#10B981',
    text: 'text-[#34D399]',
    bg: 'bg-[#10B981]/15',
    border: 'border-[#10B981]/40',
    glow: 'shadow-[0_0_25px_rgba(16,185,129,0.25)]',
    gradient: 'from-[#10B981]/20 via-[#0F172A] to-[#080C14]'
  }
};

export const FUNNY_FAQS = [
  {
    id: 1,
    q: "I'm an engineering student. What do I know about animals?",
    category: "vet_tech",
    categoryLabel: "🩺 Vet vs Tech",
    tag: "💀 CRITICAL WARNING",
    funnyAnswer: "Probably less than a vet student. That's kind of the entire plot of HIVE. You bring the tech skills; they bring the biological ground truth. Please do not Google one symptom on WebMD and start diagnosing the entire animal kingdom. 💀",
    punchline: "WebMD is not a veterinary degree. Leave the diagnosis to the vet.",
    corporateAnswer: "Interdisciplinary cross-domain convergence bridges computational algorithms with empirical biological ground truth in an agile cohort.",
    reactions: { funny: 128, mood: 94, fire: 76 }
  },
  {
    id: 2,
    q: "I'm a vet student. Do I need to know how to code in Python or C++?",
    category: "vet_tech",
    categoryLabel: "🩺 Vet vs Tech",
    tag: "🩺 VET GROUND TRUTH",
    funnyAnswer: "Nope. Your patients already have four legs and unpredictable tempers; you don't need to debug syntax errors to help them. You bring animal-health knowledge. Your tech teammates bring the code. Together, you keep the cow alive and the server running.",
    punchline: "You don't need to learn Python when your patient is an 800kg buffalo.",
    corporateAnswer: "Domain subject-matter specialists deliver clinical etiologies while technical peers orchestrate low-latency software pipelines.",
    reactions: { funny: 142, mood: 110, fire: 89 }
  },
  {
    id: 3,
    q: "Can I come just for the vibes, snacks, and free stickers?",
    category: "hackathon_life",
    categoryLabel: "☕ 3 AM Hackathon Life",
    tag: "🍿 VIBE CHECK",
    funnyAnswer: "We deeply respect the honesty. Truly. But the vibes come hard-bundled with real problem statements, teamwork, and 48 hours of actually building something. Please arrive with at least one functioning brain cell (and preferably your own laptop charger).",
    punchline: "Free stickers won't pitch your project to the jury on Sunday afternoon.",
    corporateAnswer: "Participants immerse themselves in an experiential co-creation culture supported by enterprise event provisioning.",
    reactions: { funny: 195, mood: 140, fire: 112 }
  },
  {
    id: 4,
    q: "Is 'trust me bro' a valid scientific research methodology?",
    category: "survival",
    categoryLabel: "🎓 Survival & Advice",
    tag: "🧪 PEER REVIEW",
    funnyAnswer: "Only if your project is titled 'Trust Me Bro: A Comprehensive Case Study in Absolutely Zero Evidence'. Otherwise, our veterinary faculty and mentors might ask for tiny little nuisances called 'clinical ground truth' and 'statistical validation'.",
    punchline: "'Trust me bro' has a 0.00% statistical p-value at GADVASU.",
    corporateAnswer: "All hypotheses are subjected to empirical rigor, quantitative baselines, and peer-reviewed reproducibility frameworks.",
    reactions: { funny: 167, mood: 88, fire: 104 }
  },
  {
    id: 5,
    q: "Do I need to be an academic 9.9 CGPA topper to join?",
    category: "survival",
    categoryLabel: "🎓 Survival & Advice",
    tag: "🎓 CGPA TRUTH",
    funnyAnswer: "No. Your university grade sheet isn't entering the room before you. HIVE is about street-smart problem solving, creative hacks, and grit. You can build game-changing tech without possessing a colour-coded study timetable for your colour-coded study timetable.",
    punchline: "Your GPA won't debug your hardware sensor at 3 AM.",
    corporateAnswer: "We cultivate meritocratic cognitive diversity regardless of standardized collegiate grading distributions.",
    reactions: { funny: 153, mood: 119, fire: 98 }
  },
  {
    id: 6,
    q: "Can we solve all animal-health problems by just slapping AI on it?",
    category: "ai_tech",
    categoryLabel: "🤖 AI & Tech Realities",
    tag: "🤖 HYPE DETECTOR",
    funnyAnswer: "Can you fix a broken relationship with an animated PowerPoint slide? Same answer. AI is a tool, not a magical fairy that cures bovine mastitis by itself. Sometimes the smartest solution isn't a 70-billion parameter transformer — sometimes it's just asking a better clinical question.",
    punchline: "AI is a tool, not a mythical creature that fixes every bug you feed it.",
    corporateAnswer: "Artificial intelligence functions as an augmented decision-support utility aligned with precision physiological interventions.",
    reactions: { funny: 184, mood: 132, fire: 121 }
  },
  {
    id: 7,
    q: "What if our prototype looks like it was assembled at 3:45 AM in the dark?",
    category: "hackathon_life",
    categoryLabel: "☕ 3 AM Hackathon Life",
    tag: "🛠️ DUCT TAPE & PRAYERS",
    funnyAnswer: "If it works, explain how. If it doesn't work, explain what you learned. If it looks like modern abstract art held together by hot glue, zip-ties, and collective prayer, our judges will definitely have follow-up questions — but we respect the hustle.",
    punchline: "If duct tape can't fix it, you simply haven't used enough duct tape.",
    corporateAnswer: "Agile hardware prototyping prioritizes functional validation over cosmetic industrial packaging.",
    reactions: { funny: 176, mood: 145, fire: 95 }
  },
  {
    id: 8,
    q: "What can we actually build in 48 hours? A finished enterprise unicorn?",
    category: "hackathon_life",
    categoryLabel: "☕ 3 AM Hackathon Life",
    tag: "⏱️ REALITY CHECK",
    funnyAnswer: "A concept, proof of concept, or working hardware/software prototype. A finished, world-changing enterprise product in one weekend? Let's not get ahead of ourselves. Even your semester group project takes three weeks, four panic attacks, and 47 unread WhatsApp reminders.",
    punchline: "Aim for a functional proof of concept, not a NASDAQ listing by Sunday night.",
    corporateAnswer: "Teams deliver accelerated minimum viable prototypes (MVPs) designed for phased post-hackathon incubation.",
    reactions: { funny: 139, mood: 102, fire: 88 }
  },
  {
    id: 9,
    q: "What if our prototype completely crashes during the live pitch?",
    category: "teamwork",
    categoryLabel: "💡 Teamwork & Chaos",
    tag: "💥 DEMO GODS",
    funnyAnswer: "First off: Welcome to innovation. If everything worked on the first try, debugging wouldn't have an entire personality and software engineers wouldn't need so much iced coffee. Test it, break it, learn why it blew up, and pitch what you discovered.",
    punchline: "Demo crashes are character development. Tell the judges what broke and why.",
    corporateAnswer: "Runtime edge cases provide vital empirical telemetry for architectural fault-tolerance audits.",
    reactions: { funny: 162, mood: 127, fire: 109 }
  },
  {
    id: 10,
    q: "What if my team absolutely hates my favorite idea?",
    category: "teamwork",
    categoryLabel: "💡 Teamwork & Chaos",
    tag: "⚔️ TEAM DYNAMICS",
    funnyAnswer: "Congratulations! You've just unlocked a legendary feature called 'Feedback'. You can discuss the facts, iterate, and find a stronger approach. Or dramatically announce: 'You guys aren't ready for my visionary genius.' (Please pick the first option).",
    punchline: "Debate the problem, not your teammates. Save the drama for Bollywood.",
    corporateAnswer: "Disciplinary friction fosters constructive discourse, catalyzing optimal collective consensus.",
    reactions: { funny: 148, mood: 115, fire: 92 }
  },
  {
    id: 11,
    q: "Can our squad survive the 48 hours purely on caffeine and adrenaline?",
    category: "hackathon_life",
    categoryLabel: "☕ 3 AM Hackathon Life",
    tag: "☕ BIOLOGICAL HAZARD",
    funnyAnswer: "We strongly discourage conducting medical experiments on your own nervous system. Hydration, eating actual food with nutritional value, and taking power naps are still mandatory to remain a functioning human. Revolutionary concept, we know.",
    punchline: "Caffeine is a stimulant, not an essential food group. Drink some water.",
    corporateAnswer: "Optimal human cognitive throughput is sustained through balanced physiological pacing and wellness ergonomics.",
    reactions: { funny: 210, mood: 168, fire: 145 }
  },
  {
    id: 12,
    q: "Is it normal if my laptop currently has 37 browser tabs open?",
    category: "ai_tech",
    categoryLabel: "🤖 AI & Tech Realities",
    tag: "🔥 RAM ON FIRE",
    funnyAnswer: "That is strictly between your conscience and your screaming laptop cooling fans. Just make sure that when you screen-share during the jury presentation, your active tab isn't titled 'how to write a loop in python 10 minutes before submission'.",
    punchline: "Close tab #18 before your Chrome browser claims another gigabyte of RAM.",
    corporateAnswer: "Multi-threaded information retrieval operates at elevated concurrency during exploratory research phases.",
    reactions: { funny: 188, mood: 154, fire: 130 }
  },
  {
    id: 13,
    q: "Can I put 'Founder & CEO' on my LinkedIn after this weekend?",
    category: "survival",
    categoryLabel: "🎓 Survival & Advice",
    tag: "💼 LINKEDIN FLEX",
    funnyAnswer: "Your LinkedIn bio is your own personal fiction novel — you do you. But actually validating an idea that keeps an animal alive is an infinitely bigger flex than collecting buzzwords and aesthetic corporate banners on LinkedIn.",
    punchline: "Building something useful is a way better flex than collecting honorary titles.",
    corporateAnswer: "Experiential entrepreneurial milestones can be articulated across professional network profiles.",
    reactions: { funny: 172, mood: 121, fire: 118 }
  },
  {
    id: 14,
    q: "What do I tell my parents I'm doing for 48 hours straight?",
    category: "survival",
    categoryLabel: "🎓 Survival & Advice",
    tag: "🏡 PARENTAL ADVISORY",
    funnyAnswer: "Tell them: 'I am collaborating on an interdisciplinary veterinary health-tech engineering initiative at GADVASU.' Guaranteed 100% parental pride. Do NOT tell them: 'I am staring at terminal logs in a dark auditorium eating samosas with strangers at 3 AM'.",
    punchline: "Say 'Applied Veterinary Engineering at GADVASU'. Works like a charm every time.",
    corporateAnswer: "Formal university-backed co-curricular applied engineering initiative hosted at GADVASU campus.",
    reactions: { funny: 245, mood: 198, fire: 182 }
  },
  {
    id: 15,
    q: "Can our team yell 'We're cooking!' every 15 minutes?",
    category: "teamwork",
    categoryLabel: "💡 Teamwork & Chaos",
    tag: "👨‍🍳 CHEF MODE",
    funnyAnswer: "Yes. In fact, we encourage chef-level confidence. But remember: at hour 47, the judges are going to ask to eat what you've been cooking. Make sure there is actual working code on the plate, not just vibes, swagger, and seasoning.",
    punchline: "If you're cooking, make sure the kitchen doesn't burn down before evaluation.",
    corporateAnswer: "High-velocity team momentum is encouraged subject to verifiable deliverable milestones.",
    reactions: { funny: 204, mood: 161, fire: 139 }
  }
];
