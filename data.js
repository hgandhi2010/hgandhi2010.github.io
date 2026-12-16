/* ==========================================================
   PORTFOLIO CONTENT — edit this file to update the site.
   Add a new project, cert or role by copying an existing
   entry and changing the text. Then commit + push.
   ========================================================== */
window.PORTFOLIO = {
  updated: "2026-12-16",

  name: "Hemin Gandhi",
  role: "Junior Programmer Analyst · RPG / IBM i",
  location: "Toronto, Ontario",
  tagline:
    "I build and maintain the systems businesses run on — RPG IV applications on IBM i, Microsoft 365 and Active Directory, and hardened Linux infrastructure.",
  photo: "images/profile.jpg",           // put your headshot here
  // Contact details are encoded so bots scanning the page can't read them.
  // To change them, ask Claude, or encode with: btoa("you@example.com").split("").reverse().join("")
  contact: {
    email: "==QbvNmLslWYtdGQwEDMykGak5WYn5WatVGa",
    phone: "3IzM3MjN4cDN2EzK"                          // delete this line to hide your phone number
  },
  github: "hgandhi2010",
  linkedin: "https://www.linkedin.com/in/heming-96519b24b",
  resume: "",                            // e.g. "Hemin-Gandhi-Resume.pdf" to show a download button

  about: [
    "I work at the point where business applications, users and infrastructure meet. At Spicers Canada I develop and maintain RPG IV programs on IBM i, after two years on the service desk provisioning workstations, managing identities in Active Directory and supporting Microsoft 365.",
    "Alongside that, I'm building production-style Linux infrastructure with a security-first, documented approach: every change is verified, every decision is written down, and every incident becomes a lesson."
  ],

  stats: [
    { value: "3+", label: "years in IT" },
    { value: "3",  label: "organisations" },
    { value: "6",  label: "certifications" }
  ],

  /* ---- What you're working on now (top of the page) ---- */
  current: [
    {
      title: "Northvault Infrastructure Lab",
      status: "Active",
      summary:
        "A production-style infrastructure environment for a simulated fintech platform, built from bare metal up with a security-first baseline and full documentation.",
      points: [
        "Provisioned and operate an Ubuntu Server 26.04 LTS host on a virtualised network, reachable only through a localhost-bound port forward",
        "Enforced key-only SSH (ed25519), disabled password and root login via a prioritised sshd drop-in, and verified the effective config with sshd -T",
        "Maintain an engineering decision log and an incident register covering root cause and fix for every issue hit",
        "Version-controlled in Git with conventional commits and an append-only operations log"
      ],
      tags: ["Linux", "SSH hardening", "Virtualisation", "Git", "Documentation"],
      link: "https://github.com/hgandhi2010/north-vault-cloud-journey"
    },
    {
      title: "Enterprise IBM i Development",
      status: "In production",
      summary:
        "Developing RPG IV applications on IBM i that run day-to-day business operations, bridging traditional RPG/CL with modern tooling.",
      points: [
        "RPG IV and ILE development with Db2 for i and SQL",
        "Modern workflow: VS Code with Code for IBM i, Access Client Solutions",
        "Completed IBM Training: Getting Started with IBM i and IBM i Development"
      ],
      tags: ["IBM i", "RPG IV", "Db2 for i", "SQL"],
      link: ""
    }
  ],

  experience: [
    {
      role: "Junior Programmer Analyst — RPG / IBM i",
      org: "Spicers Canada",
      place: "Woodbridge, ON",
      dates: "Dec 2026 — Present",
      points: [
        "Develop and maintain RPG IV programs on IBM i for core business workflows such as order entry",
        "Analyse requirements, design screen and program changes, and test them before release",
        "Work with Db2 for i data and SQL across the enterprise application"
      ]
    },
    {
      role: "Service Desk Technician",
      org: "Spicers Canada",
      place: "Woodbridge, ON",
      dates: "Nov 2024 — Dec 2026",
      points: [
        "Resolve end-user incidents and service requests by priority across the service desk queue",
        "Provision and deploy workstations from standard images; manage hardware, software and licence inventory",
        "Manage users and computers in Active Directory groups; support onboarding",
        "Document internal procedures and escalate issues through the right channels"
      ]
    },
    {
      role: "Research Assistant — IoT",
      org: "Seneca Polytechnic",
      place: "Toronto, ON",
      dates: "Jul 2024 — Nov 2024",
      points: [
        "Converted Bosch ExactION smart screwdrivers from Bluetooth to Wi-Fi using ESP32 microcontrollers",
        "Streamed real-time OK/NOK results, battery and online status to a remote web server",
        "Covered circuit design, firmware and the server-side software"
      ]
    },
    {
      role: "IT Analyst",
      org: "Emerson",
      place: "Richmond Hill, ON",
      dates: "Apr 2023 — Mar 2024",
      points: [
        "Analysed, designed and implemented IT systems and processes to meet business objectives",
        "Troubleshot technical issues and supported users across teams",
        "Evaluated emerging technologies and recommended improvements"
      ]
    }
  ],

  skills: [
    { group: "Infrastructure", items: ["Linux (Ubuntu Server)", "SSH & access hardening", "VirtualBox", "Amazon EC2", "Azure administration"] },
    { group: "Enterprise",     items: ["Microsoft 365 administration", "Active Directory", "IBM i", "Workstation imaging & deployment"] },
    { group: "Code & Data",    items: ["Python", "RPG IV / ILE", "SQL / Db2 for i", "Java", "Git & GitHub"] },
    { group: "Hardware & IoT", items: ["ESP32", "Circuit design", "Embedded firmware"] }
  ],

  certifications: [
    { name: "Getting Started with IBM i",              issuer: "IBM Training" },
    { name: "Getting Started with IBM i Development",  issuer: "IBM Training" },
    { name: "RPG IV Programming Fundamentals",         issuer: "IBM i" },
    { name: "Workshop for IBM i (AS06G)",              issuer: "IBM" },
    { name: "Introduction to Linux",                   issuer: "Course" },
    { name: "Learn Python 3",                          issuer: "Course" }
  ],

  education: [
    { school: "Seneca Polytechnic", program: "ECT, Python", dates: "2022 — 2024" }
  ]
};
