/* =============================================================================
   content.js — THE ONLY FILE YOU NEED TO EDIT TO CHANGE SITE CONTENT
   -----------------------------------------------------------------------------
   Everything below is plain data. Add, edit or delete entries and refresh the
   page. No build step, no compiling, nothing to install.

   Rules of thumb:
     • Keep the quotes "" around text.
     • Keep the comma , between items.
     • [ ] is a list. { } is one item inside a list.
     • If the page goes blank after an edit, you probably deleted a comma,
       a quote or a bracket. Undo your change and try again.

   See CONTENT-GUIDE.md in the project root for copy-paste templates.
   ========================================================================== */

window.SITE_DATA = {
  /* --------------------------------------------------------------------------
     1. PROFILE — name, title, contact details, hero copy
     -------------------------------------------------------------------------- */
  profile: {
    name: "Tejas Bhagat",
    fullName: "Tejas Prashant Bhagat",
    brand: "TRACLET",
    title: "SAP Integration Consultant",
    subtitle: "SAP PI/PO & CPI · Cloud · Security · Hardware",
    tagline: "I build, break, automate and integrate things.",
    // The words that cycle in the hero, in order.
    rotatingWords: ["Hacking", "Cloud", "Computer Internals", "SAP Integration", "Gaming"],
    email: "tejas.p.bhagat@gmail.com",
    location: "Pimple Saudagar, Pune, Maharashtra 411027, India",
    locationShort: "Pune, Maharashtra, India",
    degree: "B.E. Electronics & Telecommunication",
    currentRole: "SAP Application Integration Management, Tetra Pak",
    focus: "SAP PI/PO · CPI · API Management",
    now: "SAP CPI · Joule Studio · AI-assisted integration",
    offHours: "Gaming · Trekking · Bike Riding · Photography",
    photo: "assets/img/me.jpg",
    photoAlt:
      "Black-and-white portrait of Tejas Bhagat, SAP integration consultant, looking towards the camera.",
    // Signal strip words that scroll under the hero.
    ticker: [
      "SAP PI/PO", "SAP CPI", "API Management", "EDI / B2B", "AS2", "ISO 20022",
      "Groovy", "XSLT", "AWS", "GCP", "Azure", "Security Research", "Hardware", "Gaming"
    ],
    // Impact ledger under the hero. `value` counts up; add a short `note` for context.
    stats: [
      { value: 900, suffix: "+", label: "Stuck bank files cleared", note: "Restored processing and delivery into SAP ECC." },
      { value: 13, suffix: "h", label: "Mean time to resolve", note: "Down from roughly 40 hours after a ServiceNow dashboard push." },
      { value: 3, suffix: "", label: "ISO 20022 versions", note: "PAIN.002 acknowledgement mapping across v3, v9 and v10." },
      { value: 12, suffix: "", label: "Certifications", note: "SAP, cloud, security, Linux and databases." }
    ]
  },

  /* --------------------------------------------------------------------------
     1b. TRACE LAB — the interactive packet path under the hero
     -------------------------------------------------------------------------- */
  trace: {
    packet: "INVOICE → PAIN.002 ACK",
    hops: [
      {
        id: "ecc",
        label: "SAP ECC",
        role: "Source / target",
        ok: "Document picked up and queued",
        note: "Emits the business document, and receives the bank acknowledgement back into the SAP landscape."
      },
      {
        id: "po",
        label: "SAP PI/PO",
        role: "Mapping",
        ok: "ESR mapping valid, channel selected",
        note: "ESR message mapping, adapter channel selection and routing. XML structure and field values are checked here."
      },
      {
        id: "as2",
        label: "AS2 / EDI",
        role: "Transport",
        ok: "Signature and certificate check passed",
        note: "Signs, encrypts and exchanges the payload with the partner. Certificates and MDNs live at this hop."
      },
      {
        id: "bank",
        label: "Bank endpoint",
        role: "Partner",
        ok: "PAIN.002 acknowledgement returned",
        note: "Processes the payment instruction and returns the PAIN.002 acknowledgement."
      }
    ],
    failures: [
      {
        hop: "as2",
        code: "CERT-EXPIRED",
        message: "AS2 handshake refused — the certificate chain expired.",
        fix: "Renew the certificate, update the AS2 channel, replay the payload."
      },
      {
        hop: "po",
        code: "MAP-MISMATCH",
        message: "PAIN.002 mapping returned an empty control total.",
        fix: "Patch the ESR mapping, retest across the supported message versions, redeploy."
      },
      {
        hop: "bank",
        code: "MDN-TIMEOUT",
        message: "No MDN came back from the partner endpoint before timeout.",
        fix: "Check DMZ and firewall rules, confirm the partner endpoint, resend."
      }
    ]
  },

  /* --------------------------------------------------------------------------
     2. LINKS — social / external profiles
     -------------------------------------------------------------------------- */
  links: {
    github: "https://github.com/TejasPBhagat/",
    linkedin: "https://www.linkedin.com/in/tejas-prashant-bhagat/",
    instagram: "https://www.instagram.com/_tejasb13_/",
    cloudSkillsBoost:
      "https://www.cloudskillsboost.google/public_profiles/7ec928bc-5a6b-463d-a55a-b1fe4d696e81",
    oldSite: "https://tejasbhagat.pages.dev/"
  },

  /* --------------------------------------------------------------------------
     3. EXPERIENCE — newest first. "featured: true" makes a card visually heavier.
     -------------------------------------------------------------------------- */
  /* TEMPLATE — copy this block, paste it where you want it in the list:
     {
       role: "Job title",
       company: "Company name",
       period: "Month YYYY – Month YYYY",     // or "Month YYYY – Present"
       location: "City, Country",
       featured: false,                        // true = bigger, accented card
       bullets: [
         "What you did, one sentence per bullet.",
         "Another achievement."
       ],
       tech: ["Tool", "Tool", "Tool"]          // chips at the bottom of the card
     },
  */
  experience: [
    {
      role: "SAP Application Integration Management — Analyst / Integration Consultant",
      company: "Tetra Pak",
      period: "July 2025 – Present",
      location: "Pune, India",
      featured: true,
      bullets: [
        "Main contact person for SAP PI/PO, representing the entire Tetra Pak integration team.",
        "Completed 3 months of structured knowledge transfer on SAP PI/PO, SAP CPI (Cloud Integration), API Management, communication channels and adapter configuration.",
        "Design and deliver mapping logic changes and GAP requests — small enhancement projects — across live integration landscapes.",
        "Integrate SAP and non-SAP systems over IDoc, SOAP, REST, SFTP, JDBC and file-based interfaces.",
        "Major projects delivered: E-Invoicing (country-compliance electronic invoicing), SSN / Stock Exchange integrations, and Certificate Renewal Automation."
      ],
      tech: [
        "SAP PI/PO",
        "SAP CPI",
        "SAP API Management",
        "Groovy",
        "XSLT & Message Mapping",
        "IDoc",
        "SOAP/REST",
        "Cloud Connector"
      ]
    },
    {
      role: "Analyst — Global Service Desk",
      company: "Tetra Pak",
      period: "July 2024 – July 2025",
      location: "Pune, India",
      featured: true,
      bullets: [
        "First MNC role straight out of college, supporting Tetra Pak internal users only.",
        "ServiceNow task, incident and ticket handling end to end, with strict prioritisation and SLA management.",
        "VMware Horizon Client, virtual desktop and VM support and provisioning.",
        "Basic to advanced troubleshooting across Windows, network, access and application issues.",
        "Requirement gathering, customer communication and expectation handling, with consistently high user-satisfaction scores.",
        "Wrote and maintained knowledge-base documentation and runbooks."
      ],
      tech: ["ServiceNow", "VMware Horizon", "Active Directory", "ITIL practices"]
    },
    {
      role: "Salesforce Developer Intern",
      company: "SmartInternz Ltd.",
      period: "Apr 2023 – Jun 2023",
      location: "Remote",
      featured: false,
      bullets: [
        "Apex development, testing and debugging.",
        "Built flows and configured the security model.",
        "Worked in VS Code with the SFDX CLI, Lightning Web Components (LWC) and APIs."
      ],
      tech: ["Apex", "LWC", "SFDX CLI", "Salesforce Flows"]
    },
    {
      role: "Cybersecurity Intern",
      company: "VIEH Group Ltd.",
      period: "Feb 2023 – Mar 2023",
      location: "Remote",
      featured: false,
      bullets: [
        "Secure coding and network security fundamentals.",
        "Implemented cryptographic algorithms for encryption and decryption.",
        "Documented project initialisation and progress tracking; delivered weekly applied security projects."
      ],
      tech: ["Secure Coding", "Network Security", "Cryptography"]
    },
    {
      role: "Android Developer Intern",
      company: "AICTE & GDSC",
      period: "Jul 2022 – Sep 2022",
      location: "Remote",
      featured: false,
      bullets: [
        "Kotlin Android development; shipped multiple apps plus UI and graphic assets.",
        "Juggled 12 concurrent tasks across the internship cohort.",
        "Tested builds on Android 13 hardware."
      ],
      tech: ["Kotlin", "Android SDK", "UI Design"]
    }
  ],

  /* --------------------------------------------------------------------------
     4. SKILLS — four clusters of tag chips. No progress bars, by design.
     -------------------------------------------------------------------------- */
  skills: [
    {
      cluster: "SAP & Integration",
      accent: "lime",
      items: [
        "SAP PI/PO",
        "SAP CPI",
        "SAP API Management",
        "Groovy Scripting",
        "Message Mapping & XSLT",
        "IDoc / SOAP / REST",
        "Adapter & Channel Config",
        "SAP–non-SAP Integration"
      ]
    },
    {
      cluster: "Cloud & Infra",
      accent: "cyan",
      items: [
        "AWS",
        "Google Cloud Platform",
        "Microsoft Azure",
        "Multi-Cloud Networking",
        "Linux",
        "VMware Horizon",
        "Serverless"
      ]
    },
    {
      cluster: "Security & Hacking",
      accent: "violet",
      items: [
        "Application Security",
        "Network Security",
        "Cryptography",
        "Vulnerability Management",
        "Secure Coding",
        "Certificate & PKI Management"
      ]
    },
    {
      cluster: "Systems & Tools",
      accent: "amber",
      items: [
        "Python",
        "ServiceNow",
        "MongoDB",
        "Computer Hardware & Builds",
        "Documentation",
        "Adobe Lightroom"
      ]
    }
  ],

  /* --------------------------------------------------------------------------
     5. INTERESTS — the four obsessions. "icon" must be one of:
        terminal | cloud | chip | gamepad
     -------------------------------------------------------------------------- */
  interests: [
    {
      title: "Hacking / Security",
      icon: "terminal",
      accent: "lime",
      blurb:
        "A CTF mindset applied to real systems: application security, network security and cryptography.",
      points: ["CTF mindset", "AppSec", "Network security", "Crypto"]
    },
    {
      title: "Cloud",
      icon: "cloud",
      accent: "cyan",
      blurb:
        "Multi-cloud by choice, not by accident — how networks, identity and serverless glue actually fit together.",
      points: ["AWS", "GCP", "Azure", "Multi-cloud networking", "Serverless"]
    },
    {
      title: "Computer Hardware",
      icon: "chip",
      accent: "amber",
      blurb:
        "Builds, internals and benchmarks. Taking machines apart is still the fastest way to understand them.",
      points: ["PC builds", "Internals", "Benchmarking", "Repair", "Peripherals"]
    },
    {
      title: "Gaming",
      icon: "gamepad",
      accent: "violet",
      blurb:
        "Competitive and casual. Off the keyboard it turns into trekking, bike riding and photography.",
      points: ["Competitive", "Casual", "Trekking", "Bike riding", "Photography"]
    }
  ],

  /* --------------------------------------------------------------------------
     5b. ON THE BENCH — what's currently being learned / broken / built
     -------------------------------------------------------------------------- */
  bench: [
    {
      period: "Now",
      tag: "Learning",
      accent: "red",
      title: "SAP Joule Studio + AI-assisted integration",
      detail:
        "Certified Joule Studio developer, exploring where AI agents fit into SAP integration work without adding noise."
    },
    {
      period: "2026",
      tag: "Language",
      accent: "amber",
      title: "Deutsch, A1",
      detail:
        "Learning the basics deliberately. Not a working language yet — just the start of the road."
    },
    {
      period: "Ongoing",
      tag: "Security",
      accent: "lime",
      title: "CTF labs and security practice",
      detail:
        "Top 7% in a TryHackMe Capture-the-Flag; application security and network puzzles stay on the bench."
    },
    {
      period: "2023",
      tag: "Hackathon",
      accent: "cyan",
      title: "5G & Beyond Hackathon",
      detail:
        "Top 40 teams working on a 5G concept — hardware, networking and telecom all in the same room."
    }
  ],

  /* --------------------------------------------------------------------------
     6. PROJECTS — category must be one of: Enterprise | Automation | Personal
     -------------------------------------------------------------------------- */
  /* TEMPLATE — copy this block and paste it into the list below:
     {
       title: "Project name",
       org: "Company or College or Personal",
       year: "2026",
       category: "Enterprise",            // Enterprise | Automation | Personal
       description: "One or two sentences about what it does.",
       tags: ["Tech", "Tech"],
       link: ""                            // leave "" for no link
     },
  */
  projects: [
    {
      title: "E-Invoicing Integration",
      org: "Tetra Pak",
      year: "2025–26",
      category: "Enterprise",
      description:
        "Country-compliance electronic invoicing across SAP and government / partner endpoints.",
      schematic: ["SAP ECC", "PI/PO + CPI", "Compliance endpoints"],
      caseStudy: {
        problem:
          "Country-compliance e-invoicing: XML, certificates, adapters and external endpoints all have to agree.",
        action:
          "Worked the interfaces end to end — mapping logic, adapter channels, certificates and incident triage across SAP PI/PO and CPI.",
        result:
          "Compliance documents kept moving between SAP and government / partner endpoints."
      },
      tags: ["SAP CPI", "PI/PO", "Compliance"],
      link: ""
    },
    {
      title: "SSN / Stock Exchange Integration",
      org: "Tetra Pak",
      year: "2025–26",
      category: "Enterprise",
      description: "Secure data exchange interfaces with stock-exchange systems.",
      schematic: ["SAP ECC", "SAP PI/PO", "SFTP / Exchange"],
      caseStudy: {
        problem:
          "Secure data exchange with stock-exchange systems, where transport and certificates matter as much as the mapping.",
        action:
          "Built and troubleshot SAP PI/PO interfaces over SFTP and file-based channels, including connectivity and certificate checks.",
        result:
          "Reliable, monitored exchange between SAP and stock-exchange systems."
      },
      tags: ["SAP PI/PO", "SFTP", "Security"],
      link: ""
    },
    {
      title: "Certificate Renewal Automation",
      org: "Tetra Pak",
      year: "2025–26",
      category: "Automation",
      description:
        "Automated monitoring and renewal of integration certificates, removing manual expiry risk.",
      schematic: ["Certificate expiry", "Groovy monitor", "Renewal workflow"],
      caseStudy: {
        problem:
          "Expired certificates break integrations quietly — usually at the worst possible moment.",
        action:
          "Automated monitoring and renewal of integration certificates, with Groovy handling the repetitive checks.",
        result:
          "Manual expiry risk removed from the renewal loop."
      },
      tags: ["Automation", "Groovy", "PKI"],
      link: ""
    },
    {
      title: "Mapping Logic GAPs",
      org: "Tetra Pak",
      year: "Ongoing",
      category: "Enterprise",
      description:
        "A continuous stream of enhancement requests: message mapping changes, new channels and interface fixes.",
      schematic: ["ISO 20022 PAIN.002", "ESR mapping", "SAP ECC"],
      caseStudy: {
        problem:
          "Bank acknowledgements (PAIN.002) shifted across ISO 20022 versions, and 900+ files were stuck.",
        action:
          "Built ESR mapping enhancements across v3, v9 and v10, then restored processing of the stuck banking acknowledgements.",
        result:
          "Acknowledgements flowed into SAP ECC again."
      },
      tags: ["XSLT", "Message Mapping", "Groovy"],
      link: ""
    },
    {
      title: "Automated Online Examination System",
      org: "College",
      year: "2023",
      category: "Personal",
      description: "Python backend with a relational database, authentication and authorization.",
      tags: ["Python", "MySQL", "Auth"],
      link: ""
    },
    {
      title: "Static Website Login Management System",
      org: "College",
      year: "2022",
      category: "Personal",
      description: "NetBeans UI wired to MySQL over JDBC, running on a XAMPP (PHP/MySQL/Apache) stack.",
      tags: ["Java", "JDBC", "MySQL"],
      link: "https://tejas-bhagat.gitbook.io/login-page-with-attached-mysql-database-server/"
    },
    {
      title: "Serverless Portfolio Website",
      org: "Personal",
      year: "2024",
      category: "Personal",
      description:
        "Earlier portfolio built with React and TypeScript, styled with Tailwind/CSS3 and deployed serverless on Cloudflare Pages.",
      tags: ["React", "TypeScript", "Cloudflare"],
      link: "https://tejasbhagat.pages.dev/"
    }
  ],

  /* --------------------------------------------------------------------------
     7. CERTIFICATIONS — category must be one of: SAP | Cloud | Security | Linux | Other
     -------------------------------------------------------------------------- */
  /* TEMPLATE — copy this block and paste it into the list below:
     {
       name: "Certification name",
       issuer: "Who issued it",
       category: "Cloud",                 // SAP | Cloud | Security | Linux | Other
       link: ""                            // leave "" for no link
     },
  */
  certifications: [
    {
      name: "SAP Certified – Joule Studio Developer",
      issuer: "SAP",
      category: "SAP",
      link: "https://www.credly.com/earner/earned/badge/2fe86077-59fc-4434-a03c-bc20dafff188"
    },
    { name: "Multi-Cloud Network Associate", issuer: "Aviatrix", category: "Cloud", link: "assets/img/certificates/cloud-1.pdf" },
    {
      name: "Oracle Cloud Infrastructure Foundations Associate",
      issuer: "Oracle",
      category: "Cloud",
      link: "assets/img/certificates/cloud-3.pdf"
    },
    { name: "Cloud Practitioner Essentials", issuer: "AWS", category: "Cloud", link: "assets/img/certificates/cloud-2.pdf" },
    {
      name: "Certified AppSec Practitioner (CAP)",
      issuer: "The SecOps Group",
      category: "Security",
      link: "assets/img/certificates/cybersecurity-4.pdf"
    },
    { name: "MongoDB Basic Fundamentals", issuer: "MongoDB", category: "Other", link: "assets/img/certificates/database-1.jpg" },
    { name: "Python Basic", issuer: "HackerRank", category: "Other", link: "assets/img/certificates/code-1.pdf" },
    { name: "NDG Linux Essentials", issuer: "Cisco", category: "Linux", link: "assets/img/certificates/linux-1.pdf" },
    { name: "Vulnerability Management", issuer: "Qualys", category: "Security", link: "assets/img/certificates/cybersecurity-1.pdf" },
    { name: "Network Security Associate 1", issuer: "Fortinet", category: "Security", link: "assets/img/certificates/cybersecurity-3.pdf" },
    { name: "Information Security Associate", issuer: "SkillFront", category: "Security", link: "assets/img/certificates/linux-2.pdf" },
    { name: "Introduction to Cybersecurity", issuer: "Cisco", category: "Security", link: "assets/img/certificates/linux-3.pdf" }
  ],

  /* --------------------------------------------------------------------------
     8. EDUCATION — newest first
     -------------------------------------------------------------------------- */
  education: [
    {
      institution: "International Institute of Information Technology, Pune",
      qualification: "B.E. Electronics & Telecommunication",
      period: "2021 – 2024",
      result: "",
      highlights: ["Top 100 — Microsoft AI Hackathon", "1st place — Tug of War (3rd year)"]
    },
    {
      institution: "SNBP Jr. College of Science & Commerce",
      qualification: "CBSE HSC",
      period: "2019 – 2020",
      result: "82.4%",
      highlights: ["Python Lab Assistant", "1st Runner-Up — Zilla Parishad U-19 Football"]
    },
    {
      institution: "SNBP International School, Rahatani",
      qualification: "CBSE SSC",
      period: "2006 – 2018",
      result: "80.2%",
      highlights: ["Rubik's Cube top-10 (35 s)", "Interclass cricket MVP"]
    }
  ]
};
