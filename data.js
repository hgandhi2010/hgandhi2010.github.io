/* ==========================================================
   PORTFOLIO CONTENT — edit this file to update the site.
   Copy an existing entry, change the text, update `updated`,
   then commit. GitHub Pages republishes in about a minute.
   ========================================================== */
window.PORTFOLIO = {
  updated: "2026-12-30",

  name: "Hemin Gandhi",
  role: "Junior Programmer Analyst · RPG / IBM i",
  location: "Toronto, Ontario",
  tagline:
    "I build and maintain the systems a business runs on: RPG IV applications on IBM i, the identity and endpoint layer behind them, and hardened Linux infrastructure I design and document from the ground up.",
  photo: "profile.jpg",
  github: "hgandhi2010",
  linkedin: "https://www.linkedin.com/in/hemin-g-96519b24b/",
  resume: "",                      // e.g. "Hemin-Gandhi-Resume.pdf" to show a résumé button

  // Contact details are encoded so bots scanning the page can't read them.
  // To change them, ask Claude, or encode with: btoa("you@example.com").split("").reverse().join("")
  contact: {
    email: "==QbvNmLslWYtdGQwEDMykGak5WYn5WatVGa",
    phone: "3IzM3MjN4cDN2EzK"      // delete this line to hide your phone number
  },

  about: [
    "I'm a Junior Programmer Analyst at Spicers Canada, where I develop and maintain RPG IV programs on IBM i — the platform behind the company's order entry and day-to-day operations. I moved into the role in December 2026 after two years on Spicers' service desk.",
    "Those two years taught me how a business actually depends on its systems. I resolved incidents across the queue, imaged and deployed workstations, managed users and groups in Active Directory and supported Microsoft 365. Now I work on the application side: reading requirements, designing screen and program changes, and testing them before they reach the people who rely on them every day.",
    "Outside work I build Northvault, a production-style Linux environment I run end to end. Every change is verified before it's trusted, every decision is written down, and every mistake becomes an entry in the incident log. I studied in Seneca's ECT program, which is where I started building hardware that talks to servers — including IoT firmware during a research internship."
  ],

  spec: [
    ["role",     "Jr. Programmer Analyst"],
    ["employer", "Spicers Canada · full-time"],
    ["platform", "IBM i · RPG IV · Db2 for i"],
    ["infra",    "Linux · SSH · Git"],
    ["based",    "Toronto, ON"],
    ["status",   "Open to projects, IT consulting & freelance"]
  ],

  stats: [
    { value: "3+", label: "years in IT" },
    { value: "2",  label: "years full-time at Spicers" },
    { value: "2",  label: "technical internships" },
    { value: "5",  label: "certifications" }
  ],

  /* ---- What you're working on now ---- */
  current: [
    {
      id: "PRJ-01",
      title: "Northvault Infrastructure Lab",
      status: "Active",
      summary:
        "A production-style environment for a simulated fintech platform: a main server and a sandbox for break-fix practice, built from empty virtual machines with a security-first baseline and every step documented.",
      points: [
        "Two Ubuntu Server 26.04 LTS machines: a main server and a full-clone sandbox, each on its own localhost-only port",
        "Key-only SSH (ed25519); password and root login disabled through a prioritised sshd drop-in, verified with sshd -T",
        "Snapshot before every risky change; practised a lockout-and-rollback recovery drill on the sandbox",
        "Incident register with root cause and fix, e.g. traced a hostname that reverted after reboot to a non-persistent change using auth.log",
        "LVM storage with space held back for online growth; package management with apt; clocks kept on UTC",
        "Version-controlled in Git with conventional commits, pull requests and an append-only operations log"
      ],
      tags: ["Linux", "SSH hardening", "Virtualisation", "Snapshots & rollback", "Break-fix drills", "Git"],
      link: "https://github.com/hgandhi2010/north-vault-cloud-journey",
      diagram: true
    },
    {
      id: "PRJ-02",
      title: "Enterprise IBM i Development",
      status: "In production",
      summary:
        "RPG IV applications on IBM i that run day-to-day business operations, maintained with modern tooling.",
      points: [
        "RPG IV / ILE programs and display files for core business workflows",
        "Db2 for i data access with embedded SQL",
        "VS Code with Code for IBM i, and IBM i Access Client Solutions",
        "IBM Training: Getting Started with IBM i and IBM i Development"
      ],
      tags: ["IBM i", "RPG IV", "Db2 for i", "SQL"],
      link: ""
    }
  ],

  /* ---- Experience: one entry per organisation, newest first ---- */
  experience: [
    {
      org: "Spicers Canada",
      place: "Woodbridge, ON",
      type: "Full-time",
      roles: [
        {
          role: "Junior Programmer Analyst — RPG / IBM i",
          dates: "Dec 2026 — Present",
          points: [
            "Develop and maintain RPG IV programs on IBM i for core business workflows such as order entry",
            "Analyse requirements, design screen and program changes, and test them before release",
            "Work with Db2 for i data and SQL across the enterprise application"
          ]
        },
        {
          role: "Service Desk Technician",
          dates: "Nov 2024 — Dec 2026",
          points: [
            "Resolved end-user incidents and service requests by priority across the service desk queue",
            "Imaged and deployed workstations; tracked hardware, software and licence inventory",
            "Managed users and computers in Active Directory groups and supported onboarding",
            "Documented internal procedures and escalated issues through the right channels"
          ]
        }
      ]
    },
    {
      org: "Seneca Polytechnic",
      place: "Toronto, ON",
      type: "Internship",
      roles: [
        {
          role: "Research Assistant — IoT",
          dates: "Jul 2024 — Nov 2024",
          points: [
            "Converted Bosch ExactION smart screwdrivers from Bluetooth to Wi-Fi using ESP32 microcontrollers",
            "Streamed real-time OK/NOK results, battery and online status to a remote web server",
            "Worked across circuit design, firmware and the server-side software"
          ]
        }
      ]
    },
    {
      org: "Emerson",
      place: "Richmond Hill, ON",
      type: "Internship",
      roles: [
        {
          role: "IT Analyst",
          dates: "Apr 2023 — Mar 2024",
          points: [
            "Analysed, designed and implemented IT systems and processes to meet business objectives",
            "Troubleshot technical issues and supported users across teams",
            "Evaluated emerging technologies and recommended improvements"
          ]
        }
      ]
    }
  ],

  skills: [
    { group: "Enterprise systems", items: ["IBM i", "RPG IV / ILE", "Db2 for i", "SQL", "Microsoft 365 administration", "Active Directory"] },
    { group: "Infrastructure",     items: ["Linux (Ubuntu Server)", "SSH & access hardening", "VirtualBox snapshots & clones", "LVM storage", "apt package management", "Amazon EC2", "Azure administration"] },
    { group: "Code & tooling",     items: ["Python", "Java", "Git & GitHub", "VS Code · Code for IBM i", "Bash"] },
    { group: "Hardware & IoT",     items: ["ESP32", "Circuit design", "Embedded firmware", "Workstation imaging"] }
  ],

  /* ---- Education (shown first), then certifications ---- */
  education: [
    {
      school: "Seneca Polytechnic",
      program: "Computer Engineering Technology (ECT)",
      dates: "2022 — 2024",
      summary:
        "Seneca's computer engineering program, built on three branches: electronics, programming, and IT infrastructure and networking.",
      points: [
        "Digital and analog circuit principles, including embedded systems",
        "Building, testing and maintaining embedded and IoT devices and their applications",
        "Integrating software and hardware components over connection protocols",
        "Designing, testing and securing networked systems and computing environments",
        "Diagnosing, troubleshooting and documenting technical problems, using project-management practices"
      ]
    }
  ],

  certifications: [
    {
      name: "Getting Started with IBM i",
      issuer: "IBM Training · DL06004G",
      summary: "Hands-on introduction to the IBM i platform, its architecture and everyday operation.",
      points: [
        "IBM i architecture on IBM Power hardware",
        "Navigating the system and using basic CL commands",
        "The IBM i file system",
        "Working with libraries and objects",
        "User profiles and security concepts, with live lab access"
      ]
    },
    {
      name: "Getting Started with IBM i Development",
      issuer: "IBM Training · DL06005G",
      summary: "Foundations of building and running applications on IBM i.",
      points: [
        "Db2 for i and its database tools",
        "Source files and development tools (IDEs)",
        "Compiling and running programs",
        "Traditional programs and ILE (Integrated Language Environment)",
        "Overview of open-source programming on IBM i"
      ]
    },
    {
      name: "RPG IV Programming Fundamentals Workshop for IBM i",
      issuer: "IBM · AS06G",
      summary: "Writing, debugging and maintaining modern free-format RPG IV programs on IBM i.",
      points: [
        "RPG IV language, specifications and free-format coding",
        "The development cycle: edit, compile, bind and run",
        "Report and interactive display programs",
        "Structured and modular programming, and using the debugger",
        "Db2 for i record-level access, with an introduction to embedded SQL"
      ]
    },
    {
      name: "Introduction to Linux",
      issuer: "Course",
      summary: "Working confidently on Linux systems from the command line.",
      points: [
        "Linux distributions, the boot process and the filesystem layout",
        "Command-line navigation and file management",
        "Users, groups and file permissions",
        "Processes, packages and system services",
        "Networking basics and shell scripting"
      ]
    },
    {
      name: "Learn Python 3",
      issuer: "Course",
      summary: "Core Python programming, from syntax to object-oriented code.",
      points: [
        "Syntax, variables, data types and control flow",
        "Functions and modules",
        "Lists, dictionaries and string handling",
        "Classes and object-oriented programming",
        "Reading and writing files, and handling errors"
      ]
    }
  ]
};
