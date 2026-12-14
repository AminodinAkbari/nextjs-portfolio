import { ValidPages } from "@/config/constants";
import { Language } from "./types";

export interface LocalizedPageCopy {
  title: string;
  description: string;
  metadata: {
    title: string;
    description: string;
  };
}

export interface LocalizedProjectCopy {
  title: string;
  shortDescription: string;
  descriptionDetails: {
    paragraphs: string[];
    bullets: string[];
  };
  pagesInfoArr: {
    title: string;
    description?: string;
  }[];
}

export interface LocalizedExperienceCopy {
  position: string;
  location: string;
  description: string[];
  achievements: string[];
}

export interface LocalizedSkillItem {
  name: string;
  description: string;
}

export interface LocalizedSkillGroup {
  title: string;
  skills: Record<string, LocalizedSkillItem>;
}

export interface Dictionary {
  site: {
    name: string;
    authorName: string;
    description: string;
  };
  nav: {
    projects: string;
    experience: string;
    contributions: string;
    skills: string;
    blogs: string;
    contact: string;
    menu: string;
    openMenuAria: string;
  };
  theme: {
    toggleAria: string;
    light: string;
    dark: string;
    retro: string;
    cyberpunk: string;
    paper: string;
    aurora: string;
    synthwave: string;
    system: string;
  };
  languageToggle: {
    switchToEnAria: string;
    switchToFaAria: string;
    groupAria: string;
  };
  pages: Record<ValidPages, LocalizedPageCopy>;
  home: {
    heroName: string;
    heroRole: string;
    heroBio: string;
    heroImageAlt: string;
    englishResume: string;
    englishResumeAria: string;
    persianResume: string;
    persianResumeAria: string;
    contactCta: string;
    contactAria: string;
    viewAll: string;
  };
  projects: {
    tabs: {
      all: string;
      personal: string;
      professional: string;
    };
    readMore: string;
    allProjects: string;
    techStack: string;
    description: string;
    pageInfo: string;
    sourceCodeTooltip: string;
    websiteLinkTooltip: string;
    personalTypeAria: string;
    professionalTypeAria: string;
    items: Record<string, LocalizedProjectCopy>;
  };
  experience: {
    present: string;
    moreSkills: (count: number) => string;
    viewDetails: string;
    backToExperience: string;
    viewAllExperience: string;
    notFoundTitle: string;
    metaTitle: (position: string, company: string) => string;
    metaDescription: (position: string, company: string) => string;
    tabs: {
      summary: string;
      achievements: string;
      skills: string;
    };
    headings: {
      roleSummary: string;
      keyAchievements: string;
      technologiesAndSkills: string;
    };
    skillsNote: (company: string) => string;
    visitCompanyAria: (company: string) => string;
    items: Record<string, LocalizedExperienceCopy>;
  };
  contributions: {
    viewPullRequestAria: (repo: string) => string;
    items: Record<string, string>;
  };
  skills: {
    groups: Record<string, LocalizedSkillGroup>;
  };
  contact: {
    form: {
      nameLabel: string;
      namePlaceholder: string;
      nameMinError: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailInvalidError: string;
      messageLabel: string;
      messagePlaceholder: string;
      messageMinError: string;
      socialLabel: string;
      socialPlaceholder: string;
      socialInvalidError: string;
      submit: string;
      successTitle: string;
      successDescription: string;
    };
    githubCard: {
      title: string;
      description: string;
      button: string;
    };
  };
  vpnNotice: {
    beforeBold: string;
    boldText: string;
    afterBold: string;
    dismissAria: string;
  };
  common: {
    redirectingResume: string;
    selectOption: string;
    close: string;
    socialLinkAria: (name: string) => string;
  };
}

export const translations: Record<Language, Dictionary> = {
  en: {
    site: {
      name: "Aminodin Akbari - Backend-first Full-Stack Developer",
      authorName: "Aminodin Akbari",
      description:
        "Aminodin Akbari - Software engineer working at the intersection of AI, data, and scalable software systems.",
    },
    nav: {
      projects: "Projects",
      experience: "Experience",
      contributions: "Contributions",
      skills: "Skills",
      blogs: "Blogs",
      contact: "Contact",
      menu: "Menu",
      openMenuAria: "Toggle navigation menu",
    },
    theme: {
      toggleAria: "Toggle theme",
      light: "Light",
      dark: "Dark",
      retro: "Retro",
      cyberpunk: "Cyberpunk",
      paper: "Paper",
      aurora: "Aurora",
      synthwave: "Synthwave",
      system: "System",
    },
    languageToggle: {
      switchToEnAria: "Switch language to English",
      switchToFaAria: "تغییر زبان به فارسی",
      groupAria: "Language switcher",
    },
    pages: {
      home: {
        title: "Home",
        description: "Welcome to my portfolio website.",
        metadata: {
          title: "Home",
          description:
            "Aminodin Akbari - Software engineer working at the intersection of AI, data, and scalable software systems. Explore my projects, experience, and contributions.",
        },
      },
      skills: {
        title: "Skills",
        description: "Key skills that define my professional identity.",
        metadata: {
          title: "Skills",
          description:
            "Aminodin Akbari's key skills that define his professional identity.",
        },
      },
      projects: {
        title: "Projects",
        description: "Showcasing impactful projects and technical achievements.",
        metadata: {
          title: "Projects",
          description: "Aminodin Akbari's projects in building web applications.",
        },
      },
      contact: {
        title: "Contact",
        description: "Let's connect and explore collaborations.",
        metadata: {
          title: "Contact",
          description: "Contact Aminodin Akbari.",
        },
      },
      contributions: {
        title: "Contributions",
        description: "Open-source contributions and community involvement.",
        metadata: {
          title: "Contributions",
          description:
            "Aminodin Akbari's open-source contributions and community involvement.",
        },
      },
      resume: {
        title: "Resume",
        description: "Aminodin Akbari's resume.",
        metadata: {
          title: "Resume",
          description: "Aminodin Akbari's resume.",
        },
      },
      blogs: {
        title: "Blogs",
        description:
          "Thoughts on AI, software engineering, and building in public.",
        metadata: {
          title: "Blogs",
          description:
            "Aminodin Akbari's blog — thoughts on AI, software engineering, and building in public.",
        },
      },
      experience: {
        title: "Experience",
        description: "Professional journey and career timeline.",
        metadata: {
          title: "Experience",
          description:
            "Aminodin Akbari's professional journey and experience timeline.",
        },
      },
    },
    home: {
      heroName: "Aminodin Akbari",
      heroRole: "Backend-first Full-Stack Developer",
      heroBio:
        "Software engineer working at the intersection of AI, data, and scalable software systems.",
      heroImageAlt: "Aminodin Akbari - Backend-first Full-Stack Developer",
      englishResume: "English Resume",
      englishResumeAria: "View English resume",
      persianResume: "رزومه فارسی",
      persianResumeAria: "View Persian resume",
      contactCta: "Contact",
      contactAria: "Contact Aminodin Akbari",
      viewAll: "View All",
    },
    projects: {
      tabs: {
        all: "All",
        personal: "Personal",
        professional: "Professional",
      },
      readMore: "Read more",
      allProjects: "All Projects",
      techStack: "Tech Stack",
      description: "Description",
      pageInfo: "Page Info",
      sourceCodeTooltip: "Link to the source code.",
      websiteLinkTooltip:
        "Please note that some project links may be temporarily unavailable.",
      personalTypeAria: "Personal project",
      professionalTypeAria: "Professional project",
      items: {
        "payment-affiliate-services": {
          title: "Payment & Affiliate Services",
          shortDescription:
            "Backend services powering App For Language (FunFluen)'s Stripe payments and affiliate system, including subscriptions, referral tracking, commission logic, webhooks, and secure API access.",
          pagesInfoArr: [
            {
              title: "Payment Service",
              description:
                "Internal payment infrastructure for Stripe customer management, checkout sessions, subscription management, and webhook processing.",
            },
            {
              title: "Affiliate Service",
              description:
                "Referral and commission backend that tracks clicks, sign-ups, and purchases while integrating with Stripe webhooks and Redis-based rate limiting. (No screenshot for some security reasons! You can view further information after contacting me and obtaining permission from my former company).",
            },
          ],
          descriptionDetails: {
            paragraphs: [
              "I developed and maintained backend services that powered App For Language (FunFluen)'s payment and affiliate infrastructure using FastAPI, MongoDB, Redis, and Stripe.",
              "The payment service centralized Stripe interactions such as customer creation, checkout sessions, subscription management, and webhook processing, while persisting subscription state in MongoDB for other services to consume.",
              "The affiliate service handled referral links, click tracking, sign-up and purchase attribution, and commission logic. It integrated with the payment flow through Stripe customer metadata and webhook events, allowing referral statistics to be updated without polling.",
              "Together, the services used centralized JWT authentication, Redis-based rate limiting, webhook-driven workflows, and Dockerized deployment as part of a multi-service backend architecture.",
            ],
            bullets: [
              "Built a layered FastAPI payment service that abstracted Stripe SDK operations behind reusable service-level functions.",
              "Implemented secure checkout and API authentication using cookie-based token refresh flows and header-based JWT authentication.",
              "Implemented Stripe webhook processing with signature verification and idempotent event handling for subscription and payment-related events.",
              "Built an affiliate backend for referral links, click tracking, sign-up and purchase attribution, and automated commission calculations.",
              "Connected affiliate attribution to the payment flow by storing affiliate codes in Stripe customer metadata and processing Stripe webhook events.",
              "Implemented Redis-based rate limiting for referral clicks to reduce bot and click-spam abuse.",
              "Used MongoDB for persistent payment and affiliate data and Redis for caching and rate-limiting workloads.",
              "Dockerized the services and their database environments for predictable development and deployment.",
            ],
          },
        },
        "subtitle-translation-with-ai": {
          title: "AI Subtitle Translation",
          shortDescription:
            "Async FastAPI microservice that translates WebVTT subtitles between languages using Gemini through OpenRouter, with background job tracking and MongoDB persistence.",
          pagesInfoArr: [
            {
              title: "AI Subtitle Translation API",
              description:
                "A production-oriented translation microservice that processes WebVTT subtitle files asynchronously while preserving subtitle IDs and timestamp alignment.",
            },
          ],
          descriptionDetails: {
            paragraphs: [
              "I developed an asynchronous FastAPI microservice for translating WebVTT subtitle files between languages using Google's Gemini model through OpenRouter.",
              "The service processes translation jobs in the background, persists job state in MongoDB, and provides a polling-based workflow without blocking the API request.",
              "The implementation was designed around defensive AI integration, with strict structured prompting, duplicate-job prevention, output validation, and recovery from common LLM formatting issues.",
            ],
            bullets: [
              "Designed a structured LLM workflow that converts subtitle cues into a strict JSON array of [ID, text] and requires the model to preserve IDs exactly.",
              "Implemented asynchronous translation processing with FastAPI BackgroundTasks and a MongoDB-backed job lifecycle: pending → processing → completed/failed.",
              "Added idempotency checks to prevent duplicate translation jobs for the same video and language pair.",
              "Implemented defensive parsing and automatic recovery for common LLM output issues such as unexpected JSON formatting and markdown code fences.",
              "Validated subtitle IDs and failed jobs immediately when mismatches could corrupt timestamp alignment.",
              "Kept the service lightweight with FastAPI, OpenAI-compatible API access through OpenRouter, PyMongo, and standard Python libraries.",
            ],
          },
        },
        "research-vault": {
          title: "Research Vault (15 GitHub stars)",
          shortDescription:
            "Self-hosted research and knowledge management platform for collecting web research, reading articles distraction-free, taking notes, and using optional AI-powered research helpers.",
          pagesInfoArr: [
            {
              title: "Website Content Extract",
              description:
                "When you save a web link, Research Vault automatically fetches the page in the background and strips away navigation bars, ads, sidebars, and other clutter—leaving just the main article text. This happens asynchronously via a Celery worker so you can keep working while extraction runs. The extracted content is stored alongside the link, making it searchable and available for the reader view even if the original site goes down or changes later. If extraction fails (paywall, network error, unusual markup), the link is simply marked as 'failed' and you can retry later.",
            },
            {
              title: "Highlighting Text",
              description:
                "In the built-in reader mode, you can select any passage of an extracted article and mark it as a highlight. Each highlight can optionally carry a personal annotation—your own note about why that passage matters. Highlights are tied to the specific link and project, and they're included when you export a project to Markdown (rendered as blockquotes with annotations). This lets you build a personal collection of the most meaningful excerpts across all your saved sources without leaving the app.",
            },
            {
              title: "How Search Works (Full-Text & Semantic)",
              description:
                "Full-text search uses PostgreSQL's built-in text search engine. It looks for your query words in note titles/contents and link titles/snippets/extracted text, ranking results by how prominently and frequently the terms appear. This is fast, requires no AI keys, and works entirely locally.\nSemantic search takes the top full-text matches (up to 10) and sends them to an AI model with your query. The model reorders them by meaning rather than keyword overlap—so a search for 'machine learning overfitting' can surface a note about 'regularization techniques' even if those exact words aren't in it. If no AI key is configured or the AI call fails, results fall back to the original full-text order automatically.",
            },
          ],
          descriptionDetails: {
            paragraphs: [
              "I built Research Vault as a self-hosted research and knowledge management platform for collecting information from the web, organizing it into projects, and reading saved articles in a distraction-free environment.",
              "The application uses an asynchronous FastAPI backend with PostgreSQL, Redis, Celery, and SearXNG to handle authentication, article extraction, background processing, search, notes, tags, highlights, and reading-list workflows.",
              "AI features are optional and designed as one-shot helpers rather than a chatbot. They provide research roadmaps, article summaries, highlight explanations, tag suggestions, and semantic search while the application remains fully functional without an AI provider.",
            ],
            bullets: [
              "Built a complete async FastAPI backend with JWT authentication, user isolation, validation, and full CRUD workflows for research projects, notes, links, tags, and highlights.",
              "Implemented web research using self-hosted SearXNG with automatic background article extraction through Celery and Redis.",
              "Built a distraction-free reader with highlights, annotations, and reading-list states such as to_read, reading, done, and archived.",
              "Implemented PostgreSQL full-text search with relevance ranking across saved links and notes, with optional semantic reranking when AI providers are configured.",
              "Added Redis-backed rate limiting for authentication and AI endpoints to provide brute-force protection and reduce abuse.",
              "Integrated multiple optional AI providers through OpenRouter, Hugging Face, and Groq with a fallback strategy when one provider is unavailable.",
              "Implemented Markdown export to compile an entire research project, including notes, links, and highlights, into a downloadable document.",
              "Containerized the complete stack with Docker Compose, including FastAPI, PostgreSQL, Redis, SearXNG, and Celery.",
              "Covered the API with asynchronous integration tests and designed the application around a clean, extensible backend architecture.",
            ],
          },
        },
        "sudo-explain": {
          title: "Sudo Explain",
          shortDescription:
            "A bilingual full-stack blog platform built with Django REST Framework and React, featuring JWT authentication, typo-tolerant search, threaded comments, and a staff publishing dashboard.",
          pagesInfoArr: [
            {
              title: "Homepage – Dark Theme",
              description:
                "Terminal-inspired post grid with search, skeleton loading, responsive layout, and dark/light theme support.",
            },
            {
              title: "Post Detail – Bilingual Content",
              description:
                "Full article view with English/Persian content switching, tags, category, view count, and cover image.",
            },
            {
              title: "Threaded Comments",
              description:
                "Nested comment threads with replies, likes, moderation, and abuse-prevention mechanisms.",
            },
            {
              title: "Author Profile",
              description:
                "Public author page with profile information, statistics, and a paginated list of published posts.",
            },
            {
              title: "Staff Dashboard",
              description:
                "Staff-only publishing interface for creating and editing posts, uploading images, and managing tags and categories.",
            },
          ],
          descriptionDetails: {
            paragraphs: [
              "I built Sudo Explain as a bilingual full-stack blogging platform for technical content, combining a React frontend with a Django REST Framework backend and PostgreSQL. The platform supports paginated posts, full-text search, tag and category filtering, bilingual English/Persian content, threaded comments, public author profiles, and a dedicated staff publishing dashboard.",
              "The backend uses PostgreSQL full-text search with GIN indexes and trigram similarity to provide ranked and typo-tolerant search results. Security and data integrity are handled through JWT authentication, custom CORS and Content-Security-Policy middleware, HTML sanitization with Bleach, image validation with Pillow, soft deletion, request throttling, and user-scoped access control.",
              "The React frontend provides a terminal-inspired interface with dark/light themes, skeleton loading states, and authenticated workflows. Axios interceptors handle silent JWT refresh and retry concurrent requests after token expiration, while Redis and Celery are configured to support background processing such as AI-generated post summaries.",
            ],
            bullets: [
              "Implemented PostgreSQL full-text search using GIN indexes, SearchRank, and trigram similarity for ranked and typo-tolerant results.",
              "Built a bilingual content system with separate English and Persian post fields and a frontend language toggle.",
              "Designed a recursive threaded comment system with nested replies, edit timeouts, moderation, soft deletion, and per-user limits.",
              "Implemented comment likes with database uniqueness constraints, DRF throttling, and optimistic frontend updates.",
              "Built a view-tracking system using deduplication by IP and client-generated visitor ID, atomic F-expression updates, and rate limiting.",
              "Implemented JWT authentication with Axios-based silent token refresh and queued retry handling for concurrent 401 responses.",
              "Developed custom CORS and Content-Security-Policy middleware and added HTML sanitization and image validation to protect user-generated content.",
              "Created a staff-only dashboard for post CRUD operations, cover and inline image uploads, tag management, category selection, and soft deletion.",
              "Configured Celery and Redis for background processing, including support for AI-generated post summaries.",
              "Containerized the Django backend with Docker, Gunicorn, PostgreSQL, environment-based configuration, and WhiteNoise.",
            ],
          },
        },
      },
    },
    experience: {
      present: "Present",
      moreSkills: (count) => `+${count} more`,
      viewDetails: "View Details",
      backToExperience: "Back to Experience",
      viewAllExperience: "View All Experience",
      notFoundTitle: "Experience Not Found",
      metaTitle: (position, company) => `${position} at ${company} | Experience`,
      metaDescription: (position, company) =>
        `Detailed information about my role as ${position} at ${company}.`,
      tabs: {
        summary: "Summary",
        achievements: "Achievements",
        skills: "Skills",
      },
      headings: {
        roleSummary: "Role Summary",
        keyAchievements: "Key Achievements",
        technologiesAndSkills: "Technologies & Skills",
      },
      skillsNote: (company) =>
        `These are the primary technologies and skills utilized during my time at ${company}.`,
      visitCompanyAria: (company) => `Visit ${company} website`,
      items: {
        "app-for-language": {
          position: "Backend Engineer",
          location: "Remote",
          description: [
            "Maintained, debugged, deployed, and updated backend services running in production environments.",
            "Designed and implemented new backend services and REST APIs while extending existing codebases with new product features.",
            "Managed Dockerized applications and Linux-based servers, including troubleshooting and production support.",
            "Wrote and maintained automated tests to improve software quality and reliability.",
          ],
          achievements: [
            "Developed and maintained production backend services using Python and FastAPI.",
            "Built new backend services and APIs for product features across App For Language and FunFluen.",
            "Worked with PostgreSQL, MongoDB, Redis, Docker, and Linux in a multi-service backend environment.",
            "Implemented payment and affiliate services integrating Stripe, webhooks, subscription management, referral tracking, and commission workflows.",
            "Handled production troubleshooting, deployments, bug fixes, and ongoing maintenance of backend systems.",
          ],
        },
      },
    },
    contributions: {
      viewPullRequestAria: (repo) => `View pull request on ${repo}`,
      items: {
        raztodo:
          "Added unit tests for the FastAPI explain route, covering previously untested code paths and completing the issue for full route coverage.",
        bitbox:
          "Implemented the `int_to_roman` tool to convert integers to Roman numeral strings.",
      },
    },
    skills: {
      groups: {
        "Backend Development": {
          title: "Backend Development",
          skills: {
            Python: {
              name: "Python",
              description:
                "Build backend services, automation tools, APIs, and data-driven applications.",
            },
            FastAPI: {
              name: "FastAPI",
              description:
                "Build high-performance, modern REST APIs and backend services with Python.",
            },
            Django: {
              name: "Django",
              description:
                "Develop robust web applications and backend systems with Python's mature web framework.",
            },
            "Django REST Framework": {
              name: "Django REST Framework",
              description:
                "Build structured REST APIs and authentication systems on top of Django.",
            },
            Celery: {
              name: "Celery",
              description:
                "Run background jobs, scheduled tasks, and distributed workers in Python applications.",
            },
          },
        },
        Databases: {
          title: "Databases",
          skills: {
            PostgreSQL: {
              name: "PostgreSQL",
              description:
                "Design and manage reliable relational databases for production applications.",
            },
            Redis: {
              name: "Redis",
              description:
                "Use in-memory data structures for caching, queues, sessions, and background processing.",
            },
            MongoDB: {
              name: "MongoDB",
              description:
                "Work with flexible document-oriented data models for NoSQL storage.",
            },
          },
        },
        "Infrastructure & Deployment": {
          title: "Infrastructure & Deployment",
          skills: {
            Docker: {
              name: "Docker",
              description:
                "Containerize applications and create reproducible development and deployment environments.",
            },
            "Linux Server Administration": {
              name: "Linux Server Administration",
              description:
                "Manage Linux servers, processes, networking, permissions, and production environments.",
            },
            Nginx: {
              name: "Nginx",
              description:
                "Configure reverse proxies, web servers, SSL termination, and application routing.",
            },
          },
        },
        "Development Practices": {
          title: "Development Practices",
          skills: {
            "API Design": {
              name: "API Design",
              description:
                "Design clean, versioned, and well-documented APIs for real-world clients.",
            },
            "CI/CD": {
              name: "CI/CD",
              description:
                "Automate build, test, and deployment pipelines for fast and safe releases.",
            },
          },
        },
        "Software Engineering": {
          title: "Software Engineering",
          skills: {
            Git: {
              name: "Git",
              description:
                "Manage source code, branches, collaboration, and version history with Git.",
            },
            "Software Testing": {
              name: "Software Testing",
              description:
                "Write unit, integration, and end-to-end tests to keep software reliable.",
            },
            "SOLID Principles": {
              name: "SOLID Principles",
              description:
                "Apply object-oriented design principles to build maintainable, extensible code.",
            },
          },
        },
        Frontend: {
          title: "Frontend",
          skills: {
            TypeScript: {
              name: "TypeScript",
              description:
                "Write safer and more maintainable JavaScript applications with static typing.",
            },
            React: {
              name: "React",
              description:
                "Build interactive user interfaces using reusable components and modern React patterns.",
            },
            "Next.js": {
              name: "Next.js",
              description:
                "Build modern full-stack React applications with routing and optimized production builds.",
            },
            "Tailwind CSS": {
              name: "Tailwind CSS",
              description:
                "Build responsive user interfaces efficiently with a utility-first CSS framework.",
            },
          },
        },
        "Currently Exploring": {
          title: "Currently Exploring",
          skills: {
            Prometheus: {
              name: "Prometheus",
              description:
                "Learning metrics collection and time-series monitoring through small side projects.",
            },
            Grafana: {
              name: "Grafana",
              description:
                "Exploring dashboards and visualization for metrics and system health.",
            },
            Elasticsearch: {
              name: "Elasticsearch",
              description:
                "Exploring full-text search and indexing for larger datasets.",
            },
            Kibana: {
              name: "Kibana",
              description:
                "Exploring data visualization and querying on top of Elasticsearch.",
            },
          },
        },
      },
    },
    contact: {
      form: {
        nameLabel: "Name",
        namePlaceholder: "Enter your name",
        nameMinError: "Name must contain at least 3 characters.",
        emailLabel: "Email",
        emailPlaceholder: "Enter your email",
        emailInvalidError: "Please enter a valid email.",
        messageLabel: "Message",
        messagePlaceholder: "Enter your message",
        messageMinError: "Please write something more descriptive.",
        socialLabel: "Social (optional)",
        socialPlaceholder: "Link for social account",
        socialInvalidError: "Please enter a valid URL.",
        submit: "Submit",
        successTitle: "Thank you!",
        successDescription:
          "Your message has been received! I appreciate your contact and will get back to you shortly.",
      },
      githubCard: {
        title: "Like this template?",
        description: "It's open source. Explore and contribute on GitHub.",
        button: "Source Code",
      },
    },
    vpnNotice: {
      beforeBold:
        "My AI assistant usually sits here — but it's not reachable from Iran. ",
      boldText: "Use a VPN",
      afterBold: " if you want to chat with it. 😔",
      dismissAria: "Dismiss notice",
    },
    common: {
      redirectingResume: "Redirecting to the resume...",
      selectOption: "Select option",
      close: "Close",
      socialLinkAria: (name) => `Visit ${name}`,
    },
  },

  fa: {
    site: {
      name: "امین‌الدین اکبری - توسعه‌دهنده Full-Stack با تمرکز بر Backend",
      authorName: "امین‌الدین اکبری",
      description:
        "امین‌الدین اکبری - مهندس نرم‌افزار فعال در حوزه AI، داده و سیستم‌های نرم‌افزاری مقیاس‌پذیر.",
    },
    nav: {
      projects: "پروژه‌ها",
      experience: "تجربه کاری",
      contributions: "مشارکت‌ها",
      skills: "مهارت‌ها",
      blogs: "وبلاگ",
      contact: "تماس",
      menu: "منو",
      openMenuAria: "باز و بسته کردن منوی ناوبری",
    },
    theme: {
      toggleAria: "تغییر تم ظاهری",
      light: "روشن",
      dark: "تیره",
      retro: "رترو",
      cyberpunk: "سایبرپانک",
      paper: "کاغذی",
      aurora: "شفق",
      synthwave: "سینث‌ویو",
      system: "سیستم",
    },
    languageToggle: {
      switchToEnAria: "تغییر زبان به انگلیسی",
      switchToFaAria: "تغییر زبان به فارسی",
      groupAria: "انتخاب زبان",
    },
    pages: {
      home: {
        title: "خانه",
        description: "به وب‌سایت شخصی من خوش آمدید.",
        metadata: {
          title: "خانه",
          description:
            "امین‌الدین اکبری - مهندس نرم‌افزار فعال در حوزه AI، داده و سیستم‌های نرم‌افزاری مقیاس‌پذیر. پروژه‌ها، تجربه‌های کاری و مشارکت‌های Open Source من را ببینید.",
        },
      },
      skills: {
        title: "مهارت‌ها",
        description: "مهارت‌ها و ابزارهای کلیدی که هویت حرفه‌ای من را می‌سازند.",
        metadata: {
          title: "مهارت‌ها",
          description:
            "مهارت‌های فنی و ابزارهای تخصصی امین‌الدین اکبری در توسعه Backend و Full-Stack.",
        },
      },
      projects: {
        title: "پروژه‌ها",
        description: "گزیده‌ای از پروژه‌های کاربردی و دستاوردهای فنی من.",
        metadata: {
          title: "پروژه‌ها",
          description:
            "پروژه‌های امین‌الدین اکبری در زمینه توسعه سرویس‌های Backend و اپلیکیشن‌های وب.",
        },
      },
      contact: {
        title: "تماس",
        description: "خوشحال می‌شوم در ارتباط باشیم و درباره همکاری گفتگو کنیم.",
        metadata: {
          title: "تماس",
          description: "راه‌های ارتباطی و فرم تماس با امین‌الدین اکبری.",
        },
      },
      contributions: {
        title: "مشارکت‌ها",
        description: "مشارکت‌های Open Source و فعالیت در جامعه توسعه‌دهندگان.",
        metadata: {
          title: "مشارکت‌ها",
          description:
            "مشارکت‌های Open Source امین‌الدین اکبری در پروژه‌های GitHub.",
        },
      },
      resume: {
        title: "رزومه",
        description: "رزومه امین‌الدین اکبری.",
        metadata: {
          title: "رزومه",
          description: "رزومه امین‌الدین اکبری.",
        },
      },
      blogs: {
        title: "وبلاگ",
        description: "نوشته‌هایی درباره AI، مهندسی نرم‌افزار و ساخت محصول.",
        metadata: {
          title: "وبلاگ",
          description:
            "وبلاگ امین‌الدین اکبری — نوشته‌هایی درباره AI و مهندسی نرم‌افزار.",
        },
      },
      experience: {
        title: "تجربه کاری",
        description: "مسیر حرفه‌ای و سابقه فعالیت من در توسعه نرم‌افزار.",
        metadata: {
          title: "تجربه کاری",
          description: "مسیر حرفه‌ای و تجربه‌های کاری امین‌الدین اکبری.",
        },
      },
    },
    home: {
      heroName: "امین‌الدین اکبری",
      heroRole: "توسعه‌دهنده Full-Stack با تمرکز بر Backend",
      heroBio:
        "مهندس نرم‌افزار، فعال در نقطه تلاقی AI، داده و سیستم‌های نرم‌افزاری مقیاس‌پذیر.",
      heroImageAlt: "امین‌الدین اکبری - توسعه‌دهنده Full-Stack با تمرکز بر Backend",
      englishResume: "رزومه انگلیسی",
      englishResumeAria: "مشاهده رزومه انگلیسی",
      persianResume: "رزومه فارسی",
      persianResumeAria: "مشاهده رزومه فارسی",
      contactCta: "تماس با من",
      contactAria: "تماس با امین‌الدین اکبری",
      viewAll: "مشاهده همه",
    },
    projects: {
      tabs: {
        all: "همه",
        personal: "شخصی",
        professional: "حرفه‌ای",
      },
      readMore: "جزئیات بیشتر",
      allProjects: "همه پروژه‌ها",
      techStack: "تکنولوژی‌ها",
      description: "توضیحات",
      pageInfo: "بخش‌های پروژه",
      sourceCodeTooltip: "مشاهده کد منبع در GitHub",
      websiteLinkTooltip:
        "توجه داشته باشید که برخی لینک‌های پروژه ممکن است به‌صورت موقت در دسترس نباشند.",
      personalTypeAria: "پروژه شخصی",
      professionalTypeAria: "پروژه حرفه‌ای",
      items: {
        "payment-affiliate-services": {
          title: "Payment & Affiliate Services",
          shortDescription:
            "سرویس‌های Backend سیستم پرداخت Stripe و همکاری در فروش (Affiliate) برای App For Language (FunFluen) شامل مدیریت اشتراک‌ها، ردیابی معرفی‌ها، محاسبه پورسانت، Webhookها و دسترسی امن به API.",
          pagesInfoArr: [
            {
              title: "سرویس پرداخت (Payment Service)",
              description:
                "زیرساخت داخلی پرداخت برای مدیریت مشتریان Stripe، جلسات Checkout، مدیریت اشتراک‌ها و پردازش Webhookها.",
            },
            {
              title: "سرویس همکاری در فروش (Affiliate Service)",
              description:
                "سرویس Backend ردیابی معرفی و محاسبه پورسانت که کلیک‌ها، ثبت‌نام‌ها و خریدها را ثبت می‌کند و با Webhookهای Stripe و Rate Limiting مبتنی بر Redis یکپارچه شده است. (به دلایل امنیتی تصویری درج نشده است؛ پس از تماس و دریافت مجوز از شرکت سابق، جزئیات بیشتر قابل ارائه است).",
            },
          ],
          descriptionDetails: {
            paragraphs: [
              "توسعه و نگهداری سرویس‌های Backend زیرساخت پرداخت و سیستم Affiliate برای App For Language (FunFluen) را با استفاده از FastAPI، MongoDB، Redis و Stripe انجام دادم.",
              "سرویس پرداخت، تمام تعاملات با Stripe شامل ساخت مشتری، ایجاد Checkout Session، مدیریت اشتراک‌ها و پردازش Webhookها را متمرکز می‌کرد و وضعیت اشتراک‌ها را در MongoDB ذخیره می‌کرد تا سایر سرویس‌ها از آن استفاده کنند.",
              "سرویس Affiliate مدیریت لینک‌های معرفی، ثبت کلیک‌ها، انتساب ثبت‌نام و خرید، و منطق محاسبه پورسانت را بر عهده داشت. این سرویس از طریق Metadata مشتری در Stripe و رویدادهای Webhook به جریان پرداخت متصل بود تا آمار معرفی‌ها بدون نیاز به Polling به‌روزرسانی شود.",
              "این دو سرویس در قالب یک معماری چندسرویسی (Multi-service) با احراز هویت متمرکز JWT، محدودسازی نرخ درخواست (Rate Limiting) با Redis، جریان‌های مبتنی بر Webhook و Deployment با Docker اجرا می‌شدند.",
            ],
            bullets: [
              "طراحی یک سرویس پرداخت لایه‌بندی‌شده با FastAPI که عملیات Stripe SDK را در قالب توابع قابل استفاده مجدد در لایه سرویس انتزاع می‌کرد.",
              "پیاده‌سازی فرآیند امن Checkout و احراز هویت API با استفاده از Refresh Token مبتنی بر Cookie و احراز هویت JWT در Header.",
              "پیاده‌سازی پردازش Webhookهای Stripe همراه با اعتبارسنجی امضا (Signature Verification) و مدیریت Idempotent رویدادهای پرداخت و اشتراک.",
              "توسعه Backend سیستم Affiliate برای لینک‌های معرفی، ردیابی کلیک، انتساب ثبت‌نام و خرید، و محاسبه خودکار پورسانت.",
              "اتصال منطق Affiliate به چرخه پرداخت با ذخیره کد معرف در Metadata مشتریان Stripe و پردازش رویدادهای Webhook.",
              "پیاده‌سازی Rate Limiting مبتنی بر Redis برای کلیک‌های معرفی به‌منظور جلوگیری از ربات‌ها و کلیک‌های اسپم.",
              "استفاده از MongoDB برای ذخیره‌سازی پایدار داده‌های پرداخت و Affiliate، و Redis برای کش و مدیریت Rate Limiting.",
              "کانتینری‌سازی سرویس‌ها و محیط دیتابیس‌ها با Docker برای توسعه و Deployment قابل پیش‌بینی و پایدار.",
            ],
          },
        },
        "subtitle-translation-with-ai": {
          title: "AI Subtitle Translation",
          shortDescription:
            "میکروسرویس ناهمگام (Async) با FastAPI برای ترجمه زیرنویس‌های WebVTT بین زبان‌ها با مدل Gemini از طریق OpenRouter، همراه با پیگیری تسک‌های پس‌زمینه و ذخیره‌سازی در MongoDB.",
          pagesInfoArr: [
            {
              title: "AI Subtitle Translation API",
              description:
                "میکروسرویس ترجمه آماده برای محیط Production که فایل‌های زیرنویس WebVTT را به‌صورت ناهمگام پردازش می‌کند و شناسه و زمان‌بندی دقیق زیرنویس‌ها را حفظ می‌کند.",
            },
          ],
          descriptionDetails: {
            paragraphs: [
              "یک میکروسرویس ناهمگام با FastAPI برای ترجمه فایل‌های زیرنویس WebVTT میان زبان‌های مختلف با استفاده از مدل Gemini گوگل از طریق OpenRouter توسعه دادم.",
              "این سرویس وظایف ترجمه را در پس‌زمینه اجرا می‌کند، وضعیت هر Job را در MongoDB ذخیره می‌کند و یک جریان کاری مبتنی بر Polling ارائه می‌دهد تا درخواست API مسدود نشود.",
              "طراحی این سرویس بر پایه یکپارچه‌سازی دفاعی با AI انجام شده و شامل پرامپت‌نویسی ساختاریافته، جلوگیری از ثبت Job تکراری، اعتبارسنجی خروجی و بازیابی خودکار از خطاهای رایج فرمت‌بندی در خروجی LLM است.",
            ],
            bullets: [
              "طراحی یک جریان ساختاریافته برای LLM که بخش‌های زیرنویس را به یک آرایه JSON دقیق از [ID, text] تبدیل کرده و مدل را ملزم به حفظ دقیق شناسه‌ها می‌کند.",
              "پیاده‌سازی پردازش ناهمگام ترجمه با FastAPI BackgroundTasks و چرخه وضعیت Job در MongoDB به صورت pending ← processing ← completed/failed.",
              "افزودن بررسی Idempotency برای جلوگیری از ایجاد Jobهای ترجمه تکراری برای یک ویدیو و جفت زبان مشخص.",
              "پیاده‌سازی تجزیه دفاعی (Defensive Parsing) و بازیابی خودکار برای مشکلات رایج خروجی LLM مانند JSON ناقص یا بلاک‌های اضافی Markdown.",
              "اعتبارسنجی شناسه‌های زیرنویس و متوقف کردن فوری Job در صورت مغایرت، برای جلوگیری از به‌هم‌ریختگی زمان‌بندی (Timestamp).",
              "نگه داشتن ساختار سبک و تمیز سرویس با FastAPI، دسترسی API سازگار با OpenAI از طریق OpenRouter، کتابخانه PyMongo و کتابخانه‌های استاندارد Python.",
            ],
          },
        },
        "research-vault": {
          title: "Research Vault (15 ستاره در GitHub)",
          shortDescription:
            "پلتفرم Self-Hosted مدیریت پژوهش و دانش برای گردآوری منابع وب، مطالعه مقالات بدون حواس‌پرتی، یادداشت‌برداری و بهره‌گیری از ابزارهای اختیاری AI برای پژوهش.",
          pagesInfoArr: [
            {
              title: "استخراج خودکار محتوای وب‌سایت",
              description:
                "وقتی لینکی را ذخیره می‌کنید، Research Vault به‌صورت خودکار صفحه را در پس‌زمینه واکشی کرده و منوها، تبلیغات، سایدبارها و بخش‌های اضافه را حذف می‌کند تا فقط متن اصلی مقاله باقی بماند. این فرآیند به‌صورت ناهمگام توسط Workerهای Celery انجام می‌شود تا در حین استخراج بتوانید به کار خود ادامه دهید. محتوای استخراج‌شده کنار لینک ذخیره می‌شود و حتی اگر سایت اصلی از دسترس خارج شود یا تغییر کند، همچنان قابل جستجو و مطالعه است. در صورت بروز خطا (مانند Paywall یا خطای شبکه)، وضعیت لینک به‌عنوان failed ثبت می‌شود و بعداً می‌توانید دوباره تلاش کنید.",
            },
            {
              title: "هایلایت متن و حاشیه‌نویسی",
              description:
                "در حالت مطالعه داخلی (Reader Mode)، می‌توانید هر بخش از مقاله استخراج‌شده را انتخاب و هایلایت کنید. برای هر هایلایت امکان افزودن یادداشت شخصی نیز وجود دارد تا دلیل اهمیت آن بخش را ثبت کنید. هایلایت‌ها به لینک و پروژه مربوطه متصل هستند و هنگام خروجی گرفتن از پروژه با فرمت Markdown (به‌صورت نقل‌قول همراه با یادداشت‌ها) در فایل نهایی قرار می‌گیرند.",
            },
            {
              title: "نحوه عملکرد جستجو (Full-Text و Semantic)",
              description:
                "جستجوی متنی (Full-Text) از موتور جستجوی داخلی PostgreSQL استفاده می‌کند و عبارت شما را در عنوان و متن یادداشت‌ها و همچنین عنوان، خلاصه و متن استخراج‌شده لینک‌ها جستجو کرده و نتایج را بر اساس میزان ارتباط و تکرار رتبه‌بندی می‌کند. این جستجو سریع است، به کلید AI نیازی ندارد و کاملاً محلی اجرا می‌شود.\nجستجوی معنایی (Semantic Search) تا ۱۰ نتیجه برتر جستجوی متنی را همراه با عبارت جستجو به یک مدل AI می‌فرستد تا نتایج را بر اساس معنا مرتب کند؛ برای مثال جستجوی «machine learning overfitting» می‌تواند یادداشتی درباره «regularization techniques» را بالا بیاورد. اگر کلید AI تنظیم نشده باشد یا درخواست با خطا مواجه شود، سیستم به‌صورت خودکار به همان ترتیب Full-Text برمی‌گردد.",
            },
          ],
          descriptionDetails: {
            paragraphs: [
              "Research Vault را به‌عنوان یک پلتفرم Self-Hosted برای مدیریت پژوهش و دانش ساختم تا بتوان اطلاعات وب را گردآوری کرد، در قالب پروژه‌ها دسته‌بندی کرد و مقالات ذخیره‌شده را در محیطی آرام و بدون حواس‌پرتی مطالعه نمود.",
              "این اپلیکیشن از یک Backend ناهمگام با FastAPI در کنار PostgreSQL، Redis، Celery و SearXNG برای مدیریت احراز هویت، استخراج مقالات، پردازش‌های پس‌زمینه، جستجو، یادداشت‌ها، تگ‌ها، هایلایت‌ها و لیست مطالعه استفاده می‌کند.",
              "قابلیت‌های AI کاملاً اختیاری هستند و به‌جای چت‌بات، به‌شکل ابزارهای تک‌منظوره طراحی شده‌اند؛ از جمله پیشنهاد نقشه راه پژوهش، خلاصه‌سازی مقالات، توضیح هایلایت‌ها، پیشنهاد تگ و جستجوی معنایی، در حالی که تمام امکانات اصلی برنامه بدون هیچ سرویس‌دهنده AI نیز کاملاً کار می‌کنند.",
            ],
            bullets: [
              "پیاده‌سازی Backend ناهمگام کامل با FastAPI شامل احراز هویت JWT، جداسازی داده‌های کاربران، اعتبارسنجی و عملیات CRUD برای پروژه‌ها، یادداشت‌ها، لینک‌ها، تگ‌ها و هایلایت‌ها.",
              "راه‌اندازی جستجوی وب با SearXNG به‌صورت Self-Hosted و استخراج خودکار متن مقالات در پس‌زمینه با Celery و Redis.",
              "ساخت محیط مطالعه بدون حواس‌پرتی با امکان هایلایت، یادداشت‌گذاری و مدیریت وضعیت مطالعه (to_read، reading، done و archived).",
              "پیاده‌سازی جستجوی Full-Text در PostgreSQL با رتبه‌بندی ارتباط در لینک‌ها و یادداشت‌ها، به‌همراه رتبه‌بندی معنایی اختیاری در صورت پیکربندی AI.",
              "افزودن Rate Limiting مبتنی بر Redis برای مسیرهای احراز هویت و AI به‌منظور جلوگیری از حملات Brute-Force و سوءاستفاده.",
              "یکپارچه‌سازی چند سرویس‌دهنده اختیاری AI از طریق OpenRouter، Hugging Face و Groq با مکانیزم Fallback در صورت از دسترس خارج شدن یکی از آن‌ها.",
              "پیاده‌سازی خروجی Markdown برای تبدیل کل یک پروژه پژوهشی شامل یادداشت‌ها، لینک‌ها و هایلایت‌ها به یک سند قابل دانلود.",
              "کانتینری‌سازی کل استک با Docker Compose شامل FastAPI، PostgreSQL، Redis، SearXNG و Celery.",
              "پوشش API با تست‌های یکپارچه‌سازی ناهمگام (Async Integration Tests) و طراحی معماری Backend تمیز و توسعه‌پذیر.",
            ],
          },
        },
        "sudo-explain": {
          title: "Sudo Explain",
          shortDescription:
            "پلتفرم وبلاگ دوزبانه Full-Stack ساخته‌شده با Django REST Framework و React، دارای احراز هویت JWT، جستجوی مقاوم به غلط املایی، دیدگاه‌های تو در تو و پنل انتشار مخصوص نویسندگان.",
          pagesInfoArr: [
            {
              title: "صفحه اصلی – تم تیره",
              description:
                "نمایش شبکه‌ای پست‌ها با الهام از محیط ترمینال، شامل جستجو، حالت بارگذاری Skeleton، طراحی واکنش‌گرا و پشتیبانی از تم روشن و تیره.",
            },
            {
              title: "جزئیات پست – محتوای دوزبانه",
              description:
                "نمای کامل مقاله با امکان جابه‌جایی بین محتوای انگلیسی و فارسی، نمایش تگ‌ها، دسته‌بندی، تعداد بازدید و تصویر کاور.",
            },
            {
              title: "دیدگاه‌های تو در تو (Threaded Comments)",
              description:
                "سیستم نظرات سلسله‌مراتبی شامل پاسخ‌دهی، لایک، مدیریت و تایید نظرات، و سازوکارهای جلوگیری از اسپم.",
            },
            {
              title: "پروفایل نویسنده",
              description:
                "صفحه عمومی نویسنده شامل اطلاعات پروفایل، آمار فعالیت و فهرست صفحه‌بندی‌شده مقالات منتشرشده.",
            },
            {
              title: "داشبورد نویسندگان (Staff Dashboard)",
              description:
                "رابط کاربری اختصاصی برای ایجاد و ویرایش پست‌ها، بارگذاری تصاویر و مدیریت تگ‌ها و دسته‌بندی‌ها.",
            },
          ],
          descriptionDetails: {
            paragraphs: [
              "پلتفرم Sudo Explain را به‌عنوان یک سیستم وبلاگ‌نویسی دوزبانه Full-Stack برای محتوای فنی طراحی و پیاده‌سازی کردم که Frontend آن با React و Backend آن با Django REST Framework و PostgreSQL ساخته شده است. این پلتفرم از صفحه‌بندی پست‌ها، جستجوی متنی، فیلتر بر اساس تگ و دسته‌بندی، محتوای دوزبانه انگلیسی/فارسی، دیدگاه‌های تو در تو، پروفایل عمومی نویسندگان و داشبورد اختصاصی انتشار پشتیبانی می‌کند.",
              "در سمت Backend از جستجوی Full-Text در PostgreSQL با ایندکس‌های GIN و شباهت Trigram برای ارائه نتایج رتبه‌بندی‌شده و مقاوم در برابر غلط املایی استفاده شده است. امنیت و یکپارچگی داده‌ها نیز با احراز هویت JWT، میان‌افزارهای سفارشی CORS و Content-Security-Policy، پاک‌سازی HTML با Bleach، اعتبارسنجی تصاویر با Pillow، حذف نرم (Soft Delete)، محدودسازی درخواست‌ها و کنترل دسترسی سطح کاربر تضمین شده است.",
              "Frontend ساخته‌شده با React رابطی الهام‌گرفته از ترمینال با تم روشن و تیره، Skeleton Loading و جریان‌های احراز هویت‌شده ارائه می‌دهد. Interceptorهای Axios تمدید بی‌وقفه توکن JWT و تکرار درخواست‌های هم‌زمان پس از انقضای توکن را مدیریت می‌کنند، و Redis و Celery برای پردازش‌های پس‌زمینه مانند تولید خلاصه پست با AI پیکربندی شده‌اند.",
            ],
            bullets: [
              "پیاده‌سازی جستجوی Full-Text در PostgreSQL با ایندکس‌های GIN، SearchRank و شباهت Trigram برای نتایج دقیق و مقاوم به غلط املایی.",
              "طراحی سیستم محتوای دوزبانه با فیلدهای مجزای انگلیسی و فارسی برای هر پست و کلید تغییر زبان در Frontend.",
              "طراحی سیستم دیدگاه‌های بازگشتی و تو در تو با پاسخ‌های تودرتو، محدودیت زمان ویرایش، مدیریت نظرات، Soft Delete و سقف تعداد برای هر کاربر.",
              "پیاده‌سازی لایک دیدگاه‌ها با محدودیت یکتایی در سطح دیتابیس، Throttling در DRF و به‌روزرسانی Optimistic در رابط کاربری.",
              "ساخت سیستم ثبت بازدید با حذف موارد تکراری بر اساس IP و شناسه بازدیدکننده، به‌روزرسانی اتمیک با F-expression و Rate Limiting.",
              "پیاده‌سازی احراز هویت JWT با تمدید خودکار توکن در Axios و صف‌بندی مجدد درخواست‌های هم‌زمان هنگام دریافت خطای 401.",
              "توسعه Middleware سفارشی برای CORS و Content-Security-Policy همراه با پاک‌سازی HTML و اعتبارسنجی تصاویر برای محافظت در برابر محتوای مخرب.",
              "ساخت داشبورد اختصاصی Staff برای عملیات CRUD پست‌ها، آپلود تصویر کاور و تصاویر داخل متن، مدیریت تگ‌ها و دسته‌بندی‌ها و حذف نرم.",
              "پیکربندی Celery و Redis برای پردازش‌های پس‌زمینه، از جمله پشتیبانی از خلاصه‌سازی پست‌ها با AI.",
              "کانتینری‌سازی Backend مبتنی بر Django با Docker، Gunicorn، PostgreSQL، پیکربندی مبتنی بر متغیرهای محیطی و WhiteNoise.",
            ],
          },
        },
      },
    },
    experience: {
      present: "اکنون",
      moreSkills: (count) => `+${count} مورد دیگر`,
      viewDetails: "مشاهده جزئیات",
      backToExperience: "بازگشت به تجربه‌های کاری",
      viewAllExperience: "مشاهده همه تجربه‌های کاری",
      notFoundTitle: "تجربه کاری یافت نشد",
      metaTitle: (position, company) => `${position} در ${company} | تجربه کاری`,
      metaDescription: (position, company) =>
        `جزئیات نقش و دستاوردهای من به‌عنوان ${position} در ${company}.`,
      tabs: {
        summary: "خلاصه نقش",
        achievements: "دستاوردها",
        skills: "مهارت‌ها",
      },
      headings: {
        roleSummary: "خلاصه مسئولیت‌ها",
        keyAchievements: "دستاوردهای کلیدی",
        technologiesAndSkills: "تکنولوژی‌ها و مهارت‌ها",
      },
      skillsNote: (company) =>
        `این‌ها تکنولوژی‌ها و مهارت‌های اصلی هستند که در دوران همکاری با ${company} از آن‌ها استفاده کردم.`,
      visitCompanyAria: (company) => `مشاهده وب‌سایت ${company}`,
      items: {
        "app-for-language": {
          position: "مهندس Backend",
          location: "دورکاری (Remote)",
          description: [
            "نگهداری، خطایابی، Deployment و به‌روزرسانی سرویس‌های Backend فعال در محیط Production.",
            "طراحی و پیاده‌سازی سرویس‌های Backend و REST APIهای جدید و توسعه کدهای موجود برای افزودن قابلیت‌های تازه محصول.",
            "مدیریت اپلیکیشن‌های کانتینری با Docker و سرورهای Linux، شامل عیب‌یابی و پشتیبانی محیط Production.",
            "نوشتن و نگهداری تست‌های خودکار برای افزایش کیفیت و پایداری نرم‌افزار.",
          ],
          achievements: [
            "توسعه و نگهداری سرویس‌های Backend در محیط Production با Python و FastAPI.",
            "ساخت سرویس‌ها و APIهای جدید برای ویژگی‌های محصول در App For Language و FunFluen.",
            "کار با PostgreSQL، MongoDB، Redis، Docker و Linux در یک معماری Backend چندسرویسی.",
            "پیاده‌سازی سرویس‌های پرداخت و همکاری در فروش (Affiliate) شامل یکپارچه‌سازی Stripe، Webhookها، مدیریت اشتراک‌ها، ردیابی معرفی‌ها و محاسبه پورسانت.",
            "مدیریت عیب‌یابی در محیط Production، انجام Deploymentها، رفع باگ‌ها و نگهداری مستمر سیستم‌های Backend.",
          ],
        },
      },
    },
    contributions: {
      viewPullRequestAria: (repo) => `مشاهده Pull Request در مخزن ${repo}`,
      items: {
        raztodo:
          "افزودن Unit Test برای مسیر explain در FastAPI به‌منظور پوشش مسیرهای تست‌نشده کد و تکمیل Issue مربوط به پوشش کامل مسیر.",
        bitbox:
          "پیاده‌سازی ابزار `int_to_roman` برای تبدیل اعداد صحیح به معادل رشته‌ای اعداد رومی.",
      },
    },
    skills: {
      groups: {
        "Backend Development": {
          title: "توسعه Backend",
          skills: {
            Python: {
              name: "Python",
              description:
                "توسعه سرویس‌های Backend، ابزارهای اتوماسیون، APIها و اپلیکیشن‌های داده‌محور.",
            },
            FastAPI: {
              name: "FastAPI",
              description:
                "طراحی و پیاده‌سازی REST APIها و سرویس‌های Backend مدرن و پرسرعت با Python.",
            },
            Django: {
              name: "Django",
              description:
                "ساخت اپلیکیشن‌های وب و سیستم‌های Backend پایدار با فریم‌ورک بالغ Python.",
            },
            "Django REST Framework": {
              name: "Django REST Framework",
              description:
                "توسعه REST APIهای ساختاریافته و سیستم‌های احراز هویت روی Django.",
            },
            Celery: {
              name: "Celery",
              description:
                "اجرای پردازش‌های پس‌زمینه، تسک‌های زمان‌بندی‌شده و Workerهای توزیع‌شده در پروژه‌های Python.",
            },
          },
        },
        Databases: {
          title: "پایگاه‌های داده",
          skills: {
            PostgreSQL: {
              name: "PostgreSQL",
              description:
                "طراحی و مدیریت پایگاه‌های داده رابطه‌ای قابل اعتماد برای اپلیکیشن‌های Production.",
            },
            Redis: {
              name: "Redis",
              description:
                "استفاده از ساختارهای داده در حافظه برای کش، صف‌ها، نشست‌ها (Sessions) و پردازش‌های پس‌زمینه.",
            },
            MongoDB: {
              name: "MongoDB",
              description:
                "کار با مدل‌های داده سندمحور و منعطف برای ذخیره‌سازی NoSQL.",
            },
          },
        },
        "Infrastructure & Deployment": {
          title: "زیرساخت و Deployment",
          skills: {
            Docker: {
              name: "Docker",
              description:
                "کانتینری‌سازی اپلیکیشن‌ها و ساخت محیط‌های توسعه و Deployment یکپارچه و تکرارپذیر.",
            },
            "Linux Server Administration": {
              name: "مدیریت سرور Linux",
              description:
                "مدیریت سرورهای Linux، پردازش‌ها، شبکه، سطح دسترسی‌ها و محیط‌های Production.",
            },
            Nginx: {
              name: "Nginx",
              description:
                "پیکربندی Reverse Proxy، وب‌سرور، SSL Termination و مسیریابی درخواست‌ها.",
            },
          },
        },
        "Development Practices": {
          title: "اصول و روش‌های توسعه",
          skills: {
            "API Design": {
              name: "طراحی API",
              description:
                "طراحی APIهای تمیز، نسخه‌بندی‌شده و مستند برای کلاینت‌های واقعی.",
            },
            "CI/CD": {
              name: "CI/CD",
              description:
                "خودکارسازی پایپ‌لاین‌های Build، تست و Deployment برای انتشار سریع و مطمئن.",
            },
          },
        },
        "Software Engineering": {
          title: "مهندسی نرم‌افزار",
          skills: {
            Git: {
              name: "Git",
              description:
                "مدیریت سورس‌کد، شاخه‌ها (Branches)، همکاری تیمی و تاریخچه نسخه‌ها با Git.",
            },
            "Software Testing": {
              name: "تست نرم‌افزار",
              description:
                "نوشتن تست‌های Unit، Integration و End-to-End برای حفظ پایداری نرم‌افزار.",
            },
            "SOLID Principles": {
              name: "اصول SOLID",
              description:
                "به‌کارگیری اصول طراحی شیءگرا برای نوشتن کدهای خوانا، قابل نگهداری و توسعه‌پذیر.",
            },
          },
        },
        Frontend: {
          title: "توسعه Frontend",
          skills: {
            TypeScript: {
              name: "TypeScript",
              description:
                "نوشتن اپلیکیشن‌های JavaScript ایمن‌تر و قابل نگهداری‌تر با تایپ‌دهی ایستا.",
            },
            React: {
              name: "React",
              description:
                "ساخت رابط‌های کاربری تعاملی با کامپوننت‌های قابل استفاده مجدد و الگوهای مدرن React.",
            },
            "Next.js": {
              name: "Next.js",
              description:
                "توسعه اپلیکیشن‌های Full-Stack مدرن با React همراه با مسیریابی و خروجی بهینه برای Production.",
            },
            "Tailwind CSS": {
              name: "Tailwind CSS",
              description:
                "طراحی سریع رابط‌های کاربری واکنش‌گرا با فریم‌ورک CSS مبتنی بر Utility.",
            },
          },
        },
        "Currently Exploring": {
          title: "در حال یادگیری و بررسی",
          skills: {
            Prometheus: {
              name: "Prometheus",
              description:
                "یادگیری جمع‌آوری متریک‌ها و پایش سری‌زمانی سیستم‌ها از طریق پروژه‌های جانبی کوچک.",
            },
            Grafana: {
              name: "Grafana",
              description:
                "آشنایی با داشبوردها و مصورسازی متریک‌ها و وضعیت سلامت سیستم.",
            },
            Elasticsearch: {
              name: "Elasticsearch",
              description:
                "بررسی جستجوی Full-Text و ایندکس‌گذاری برای مجموعه‌داده‌های بزرگ‌تر.",
            },
            Kibana: {
              name: "Kibana",
              description:
                "بررسی مصورسازی و کوئری‌گیری از داده‌ها بر بستر Elasticsearch.",
            },
          },
        },
      },
    },
    contact: {
      form: {
        nameLabel: "نام",
        namePlaceholder: "نام خود را وارد کنید",
        nameMinError: "نام باید حداقل ۳ کاراکتر داشته باشد.",
        emailLabel: "ایمیل",
        emailPlaceholder: "ایمیل خود را وارد کنید",
        emailInvalidError: "لطفاً یک آدرس ایمیل معتبر وارد کنید.",
        messageLabel: "پیام",
        messagePlaceholder: "پیام خود را بنویسید",
        messageMinError: "لطفاً پیام خود را با جزئیات بیشتری بنویسید.",
        socialLabel: "شبکه اجتماعی (اختیاری)",
        socialPlaceholder: "لینک حساب شبکه اجتماعی",
        socialInvalidError: "لطفاً یک لینک معتبر وارد کنید.",
        submit: "ارسال پیام",
        successTitle: "سپاسگزارم!",
        successDescription:
          "پیام شما با موفقیت دریافت شد. از ارتباط شما ممنونم و در اولین فرصت پاسخ خواهم داد.",
      },
      githubCard: {
        title: "این قالب را دوست دارید؟",
        description:
          "این پروژه Open Source است. می‌توانید کد آن را در GitHub ببینید و مشارکت کنید.",
        button: "کد منبع",
      },
    },
    vpnNotice: {
      beforeBold:
        "دستیار هوشمند من معمولاً اینجاست، اما از داخل ایران در دسترس نیست. برای گفتگو با آن لطفاً ",
      boldText: "از VPN استفاده کنید",
      afterBold: ". 😔",
      dismissAria: "بستن اعلان",
    },
    common: {
      redirectingResume: "در حال انتقال به رزومه...",
      selectOption: "انتخاب گزینه",
      close: "بستن",
      socialLinkAria: (name) => `مشاهده ${name}`,
    },
  },
};

export function getDictionary(language: Language): Dictionary {
  return translations[language];
}
