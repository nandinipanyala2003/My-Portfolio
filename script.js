"use strict";

/* ==========================================
   NANDINI PANYALA - PORTFOLIO JAVASCRIPT
========================================== */

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];


/* ==========================================
   1. THEME MANAGEMENT
========================================== */

const themeToggle = $("#themeToggle");
const themeIcon = themeToggle.querySelector("i");

/* FAVICON THEME CHANGE */

function updateFavicon(theme) {
    const favicon = document.getElementById("favicon");

    if (!favicon) return;

    favicon.href = theme === "dark"
        ? "public/images/dark/welcome.jpeg"
        : "public/images/light/welcome.jpeg";
}

/* THEME MANAGEMENT */

function setTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("nandini-portfolio-theme", theme);

    themeIcon.className =
        theme === "dark" ? "fas fa-sun" : "fas fa-moon";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );

    /* CHANGE FAVICON */
    updateFavicon(theme);

    /* CHANGE IMAGES */
    $$(".theme-image").forEach(image => {
        const path = image.dataset[theme];

        if (path) {
            image.src = path;
        }
    });
}

/* LOAD SAVED THEME */

const savedTheme = localStorage.getItem("nandini-portfolio-theme");

setTheme(savedTheme === "light" ? "light" : "dark");

/* ==========================================
   2. IMAGE PATH HELPER
========================================== */

function imagePath(path) {
    return path.split("/").map(part => encodeURIComponent(part)).join("/");
}

/* ==========================================
   3. TYPING ANIMATION
========================================== */

const typingElement = $("#typingText");

const roles = [
    "AI Developer",
    "Python Developer",
    "Full Stack Developer",
    "Web Developer",
    "Software Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
    const currentRole = roles[roleIndex];

    if (!deleting) {
        characterIndex++;

        typingElement.textContent =
            currentRole.substring(0, characterIndex);

        if (characterIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeRole, 1300);
            return;
        }
    } else {
        characterIndex--;

        typingElement.textContent =
            currentRole.substring(0, characterIndex);

        if (characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeRole, deleting ? 45 : 85);
}

typeRole();

/* ==========================================
   4. SKILLS DATA
   Filenames verified against portfolio assets.
========================================== */

const skills = [
    {
        // name: "Python",
        category: "Programming",
        dark: "python.jpeg",
        light: "python.jpeg"
    },
    {
        name: "Java",
        category: "Programming",
        dark: "java.jpeg",
        light: "java.jpeg"
    },
    {
        name: "JavaScript",
        category: "Programming",
        dark: "javascript.jpeg",
        light: "javascript.jpeg"
    },
    {
        name: "HTML5",
        category: "Frontend",
        dark: "html5.jpeg",
        light: "html5.jpeg"
    },
    {
        name: "CSS",
        category: "Frontend",
        dark: "css.jpeg",
        light: "css.jpeg"
    },
    {
        name: "React",
        category: "Frontend",
        dark: "react.jpeg",
        light: "react.jpeg"
    },
    {
        name: "Bootstrap",
        category: "Frontend",
        dark: "bootstrap.jpeg",
        light: "bootstrap.jpeg"
    },
    {
        name: "Vite",
        category: "Frontend",
        dark: "vite.jpeg",
        light: "vite.jpeg"
    },
    {
        name: "Flask",
        category: "Backend",
        dark: "flask.jpeg",
        light: "flask.jpeg"
    },
    {
        name: "FastAPI",
        category: "Backend",
        dark: "fastAPI.jpeg",
        light: "fastAPI.jpeg"
    },
    {
        name: "Node.js",
        category: "Backend",
        dark: "node.js.jpeg",
        light: "node.js.jpeg"
    },
    {
        name: "Express.js",
        category: "Backend",
        dark: "express.js.jpeg",
        light: "express.js.jpeg"
    },
    {
        name: "REST API",
        category: "Backend",
        dark: "restAPI.jpeg",
        light: "restAPI.jpeg"
    },
    {
        name: "MySQL",
        category: "Database",
        dark: "mysql.jpeg",
        light: "mysql.jpeg"
    },
    {
        name: "PostgreSQL",
        category: "Database",
        dark: "postgreSQL.jpeg",
        light: "postgresql.jpeg"
    },
    {
        name: "SQL",
        category: "Database",
        dark: "sql.jpeg",
        light: "sql.jpeg"
    },
    {
        name: "Database",
        category: "Database",
        dark: "database.jpeg",
        light: "database.jpeg"
    },
    {
        name: "Artificial Intelligence",
        category: "AI & Tools",
        dark: "AI.jpeg",
        light: "AI.jpeg"
    },
    {
        name: "Generative AI",
        category: "AI & Tools",
        dark: "Generative AI.jpeg",
        light: "generativeAI.jpeg"
    },
    {
        name: "Gemini AI",
        category: "AI & Tools",
        dark: "Gemini AI.jpeg",
        light: "gemini AI.jpeg"
    },
    {
        name: "Git",
        category: "AI & Tools",
        dark: "git.jpeg",
        light: "git.png"
    },
    {
        name: "VS Code",
        category: "AI & Tools",
        dark: "VS Code.jpeg",
        light: "VS Code.jpeg"
    },
    {
        name: "Postman",
        category: "AI & Tools",
        dark: "postman.jpeg",
        light: "postman.jpeg"
    },
    {
        name: "Swagger",
        category: "AI & Tools",
        dark: "swagger.jpeg",
        light: "swagger.jpeg"
    },
    {
        name: "Thunder Client",
        category: "AI & Tools",
        dark: "thunder-client.png",
        light: "thunder-client.png"
    },
    {
        name: "JWT",
        category: "AI & Tools",
        dark: "jwt.jpeg",
        light: "jwt.jpeg"
    },
    {
        name: "Vercel",
        category: "AI & Tools",
        dark: "vercel.jpeg",
        light: "Vercel.jpeg"
    },
    {
        name: "Netlify",
        category: "AI & Tools",
        dark: "netlify.jpeg",
        light: "netlify.jpeg"
    }
];

/* ==========================================
   5. RENDER SKILLS
========================================== */

const skillsGrid = $("#skillsGrid");

function renderSkills(category = "All") {
    const theme =
        document.documentElement.getAttribute("data-theme");

    const folder =
        theme === "dark"
            ? "public/images/darkmode-skills/"
            : "public/images/lightmode-skills/";

    const filteredSkills = skills.filter(skill =>
        category === "All" || skill.category === category
    );

    skillsGrid.innerHTML = filteredSkills.map(skill => {
        const filename =
            theme === "dark" ? skill.dark : skill.light;

        const src = imagePath(folder + filename);

        return `
            <article class="skill-card reveal">
                <div class="skill-image-wrap">
                    <img
                        src="${src}"
                        alt="${skill.name}"
                        loading="lazy"
                    >
                </div>
            </article>
        `;
    }).join("");

    observeReveals();
}

renderSkills();

/* ==========================================
   6. THEME BUTTON
========================================== */

themeToggle.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const nextTheme =
        currentTheme === "dark" ? "light" : "dark";

    setTheme(nextTheme);

    const activeFilter = $(".filter-btn.active");

    renderSkills(
        activeFilter ? activeFilter.dataset.filter : "All"
    );
});

/* ==========================================
   7. SKILL FILTERS
========================================== */

$$(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        $$(".filter-btn").forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");

        renderSkills(button.dataset.filter);
    });
});

/* ==========================================
   8. PROJECTS - TOTAL 28 PROJECTS
========================================== */

const projects = [
    {
        name: "AI Support Assistant",
        category: "AI & PYTHON",
        description: "An AI-powered support assistant designed to provide helpful responses to user queries.",
        tech: ["Python", "Gemini AI", "API"],
        image: "ai-support-assistant.jpeg",
        repo: "ai-support-assistant",
        live: "https://ai-support-assistant-lovat.vercel.app/register"
    },
    {
        name: "Authentication System",
        category: "BACKEND",
        description: "A user authentication project with registration and login functionality.",
        tech: ["Python", "FastAPI", "JWT"],
        image: "authentication-system.jpeg",
        repo: "authentication-system",
        live: "https://authentication-system-mvko.onrender.com/"
    },
    {
        name: "URL Shortener",
        category: "BACKEND",
        description: "A web application that converts long URLs into short, manageable links.",
        tech: ["Node.js", "JavaScript"],
        image: "url-shortener.jpeg",
        repo: "url-shortener-nodejs",
        live: "https://url-shortener-nodejs-l9qq.onrender.com"
    },
    {
        name: "Weather API App",
        category: "API PROJECT",
        description: "A weather application that retrieves weather information using an API.",
        tech: ["Python", "API"],
        image: "weather-api-app.jpeg",
        repo: "weather-api-app",
        live: "https://weather-api-app-rkfp.onrender.com"
    },
    {
        name: "Todo List App",
        category: "FRONTEND",
        description: "A task management application for creating and managing daily tasks.",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "todo-list-app.jpeg",
        repo: "todo-list-app",
        live: "https://todo-list-app-yds4.onrender.com"
    },
    {
        name: "Student API",
        category: "BACKEND",
        description: "A REST API project for managing student information and records.",
        tech: ["Python", "API", "SQL"],
        image: "student-api.jpeg",
        repo: "student-api",
        live: "https://student-api-3hft.onrender.com"
    },
    {
        name: "Notes Manager",
        category: "PYTHON",
        description: "A notes management application for creating and organising notes.",
        tech: ["Python"],
        image: "notes-manager.jpeg",
        repo: "notes-manager",
        live: "https://notes-manager-wmnj.onrender.com"
    },
    {
        name: "SNM Project",
        category: "PROJECT",
        description: "A software development project built as part of practical programming work.",
        tech: ["Programming", "Development"],
        image: "snm-project.jpeg",
        repo: "snm-project",
        live: ""
    },
    {
        name: "Folder Backup & Sync Tool",
        category: "PYTHON",
        description: "A Python utility project for folder backup and file synchronisation.",
        tech: ["Python", "File Handling"],
        image: "folder-backup-sync-tool.jpeg",
        repo: "folder-backup-sync-tool-python",
        live: "https://folder-backup-sync-tool.netlify.app/"
    },
    {
        name: "Expense Tracker CLI",
        category: "PYTHON",
        description: "A command-line application for recording and tracking expenses.",
        tech: ["Python", "CLI"],
        image: "expense-tracker-cli.jpeg",
        repo: "expense-tracker-cli",
        live: "https://preeminent-pothos-4b0b8f.netlify.app/"
    },
    {
        name: "News Aggregator CLI",
        category: "PYTHON",
        description: "A command-line project for collecting and displaying news information.",
        tech: ["Python", "CLI"],
        image: "news-aggregator-cli.jpeg",
        repo: "news-aggregator-cli",
        live: "https://news-aggregator-cli.netlify.app/"
    },
    {
        name: "CSV to Excel Converter",
        category: "PYTHON",
        description: "A utility that converts CSV data into Excel spreadsheet files.",
        tech: ["Python", "CSV", "Excel"],
        image: "csv-to-excel-converter.jpeg",
        repo: "csv-to-excel-converter",
        live: "https://csv-to-excel-converter.netlify.app/"
    },
    {
        name: "Email Sender Bot",
        category: "PYTHON",
        description: "A Python automation project for sending emails programmatically.",
        tech: ["Python", "Automation"],
        image: "email-sender-bot.jpeg",
        repo: "email-sender-bot",
        live: "https://email-sender-bot.netlify.app/"
    },
    {
        name: "News Headline Scraper",
        category: "PYTHON",
        description: "A web scraping project for collecting news headlines from websites.",
        tech: ["Python", "Web Scraping"],
        image: "news-headline-scraper.jpeg",
        repo: "news-headline-scraper",
        live: "https://news-headline-scrape.netlify.app/"
    },
    {
        name: "File Organizer Script",
        category: "PYTHON",
        description: "A Python script that organises files into folders based on file types.",
        tech: ["Python", "Automation"],
        image: "file-organizer-script.jpeg",
        repo: "file-organizer-script",
        live: "https://file-organizer-script.vercel.app/"
    },
    {
        name: "Library Inventory Manager",
        category: "PYTHON",
        description: "An application for managing library books and inventory records.",
        tech: ["Python", "Database"],
        image: "library-inventory-manager.jpeg",
        repo: "library-inventory-manager",
        live: "https://library-inventory-manager.vercel.app/"
    },
    {
        name: "Student Management Web",
        category: "WEB DEVELOPMENT",
        description: "A web-based project for managing student information.",
        tech: ["Python", "Web", "Database"],
        image: "student-management-web.jpeg",
        repo: "student-management-web",
        live: "https://student-management-web-ten.vercel.app/"
    },
    {
        name: "ATM Flask App",
        category: "WEB DEVELOPMENT",
        description: "A Flask-based ATM application demonstrating basic banking operations.",
        tech: ["Python", "Flask"],
        image: "atm-flask-app.jpeg",
        repo: "atm-flask-app",
        live: "https://atm-flask-app-a4vl.onrender.com"
    },
    {
        name: "Todo Flask App",
        category: "WEB DEVELOPMENT",
        description: "A Flask-based task management application.",
        tech: ["Python", "Flask", "HTML", "CSS"],
        image: "todo-flask-app.jpeg",
        repo: "todo-flask-app"
    },
    {
        name: "Quiz Python",
        category: "PYTHON",
        description: "A Python quiz application for answering programming and general questions.",
        tech: ["Python"],
        image: "quiz-python.jpeg",
        repo: "quiz_python",
        live: "https://quiz-python-sand.vercel.app/"
    },
    {
        name: "Multi Feature Nandu App",
        category: "PYTHON",
        description: "A multi-feature application combining different utilities in one project.",
        tech: ["Python"],
        image: "multi-feature-nandu-app.jpeg",
        repo: "multi-feature-nandu-app",
        live: "https://multi-feature-nandu-app.vercel.app/"
    },
    {
        name: "Library Project",
        category: "PYTHON",
        description: "A library-related project for practising application and record management.",
        tech: ["Python"],
        image: "library-project.jpeg",
        repo: "library-project",
        live: "https://library-project-fawn.vercel.app/"
    },
    {
        name: "Syntecxhub ToDo List",
        category: "INTERNSHIP PROJECT",
        description: "A ToDo List project completed as part of Syntecxhub project work.",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "syntecxhub-todolist.jpeg",
        repo: "Syntecxhub_Project_ToDoList",
        live: "https://syntecxhub-project-to-do-list.vercel.app/"
    },
    {
        name: "Number Guessing Game",
        category: "PYTHON",
        description: "A number guessing game created as part of Syntecxhub project work.",
        tech: ["Python"],
        image: "syntecxhub-number-guessing-game.jpeg",
        repo: "Syntecxhub_Project_NumberGuessingGame",
        live: "https://syntecxhub-project-number-guessing.vercel.app/"
    },
    {
        name: "Calculator",
        category: "FRONTEND",
        description: "A calculator project developed as part of Syntecxhub project work.",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "syntecxhub-calculator.jpeg",
        repo: "Syntecxhub_Project_Calculator",
        live: "https://syntecxhub-project-calculator.vercel.app/"
    },
    {
        name: "Landing Page",
        category: "FRONTEND",
        description: "A responsive landing page project focused on web layout and design.",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "landing-page.jpeg",
        repo: "landing-page",
        live: "https://landing-page-nine-sage.vercel.app"
    },
    {
        name: "ClonePay",
        category: "FRONTEND",
        description: "A digital payment interface practice project.",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "clonepay.jpeg",
        repo: "clonepaytm",
        live: "https://clonepaytm.vercel.app/"
    },
        ,
    {
        name: "Profile",
        category: "CSS",
        description: "A profile project built using CSS styling and web design techniques.",
        tech: ["CSS"],
        image: "profile.jpeg",
        repo: "profile",
        live: "https://profile-steel-seven.vercel.app/"
    },
    {
        name: "Todo",
        category: "WEB DEVELOPMENT",
        description: "A ToDo project built using HTML for creating and managing tasks.",
        tech: ["HTML"],
        image: "todo.jpeg",
        repo: "todo",
        live: "https://todo-six-sooty-42.vercel.app/"
    },
    {
        name: "OTP Generate",
        category: "WEB DEVELOPMENT",
        description: "An OTP generation project created for generating one-time passwords.",
        tech: ["HTML"],
        image: "otpgenerate.jpeg",
        repo: "otpgenerate",
        live: "https://otpgenerate-sigma.vercel.app/"
    },
    {
        name: "Blog",
        category: "WEB DEVELOPMENT",
        description: "A blog website project built using HTML.",
        tech: ["HTML"],
        image: "blog.jpeg",
        repo: "blog",
        live: "https://blog-rho-ruby-24.vercel.app/"
    },
    {
        name: "Store",
        category: "WEB DEVELOPMENT",
        description: "An online store website project built using HTML.",
        tech: ["HTML"],
        image: "store.jpeg",
        repo: "store",
        live: "https://store-tawny-mu.vercel.app/"
    },
    {
        name: "Resume",
        category: "WEB DEVELOPMENT",
        description: "A resume website project created using HTML.",
        tech: ["HTML"],
        image: "resume.jpeg",
        repo: "Resume-",
        live: "https://resume-three-eta-44.vercel.app/"
    },
    {
        name: "ShopBloom - AI Smart Shopping",
        category: "FULL STACK",
        description: "An AI-assisted shopping application featuring product browsing, authentication, cart, wishlist, orders and payment functionality.",
        tech: ["React", "FastAPI", "Python", "MySQL"],
        image: "shopbloom.jpeg",
        repo: null,
        status: "In Development"
    }
];

const projectsGrid = $("#projectsGrid");

projectsGrid.innerHTML = projects.map((project, index) => {
    const imageUrl = imagePath("public/images/project-images/" + project.image);
    const githubLink = project.repo
        ? `https://github.com/nandinipanyala2003/${project.repo}`
        : "https://github.com/nandinipanyala2003";

    return `
        <article class="project-card reveal">
            <div class="project-cover">
                <img
                    src="${imageUrl}"
                    alt="${project.name} project preview"
                    loading="lazy"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
                >
                <div class="project-image-fallback" style="display:none;">
                    <i class="fas fa-code"></i>
                </div>
                <span class="project-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>
            </div>

            <div class="project-content">
                <div class="project-meta">
                    <span class="project-category">
                        ${project.category}
                    </span>
                    <span class="project-status">
                        ${project.status || "Completed"}
                    </span>
                </div>

                <h3>${project.name}</h3>

                <p>${project.description}</p>

                <div class="project-tech">
                    ${project.tech.map(tech =>
                        `<span>${tech}</span>`
                    ).join("")}
                </div>

                <div class="project-links">

                    <a
                        href="${githubLink}"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View ${project.name} on GitHub"
                    >
                        <i class="fab fa-github"></i>
                        GitHub
                    </a>

                    ${
                        project.live
                        ? `
                            <a
                                href="${project.live}"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View live demo of ${project.name}"
                                class="live-demo-link"
                            >
                                <i class="fas fa-external-link-alt"></i>
                                Live Demo
                            </a>
                        `
                        : ""
                    }

                </div>
            </div>
        </article>
    `;
}).join("");

console.log("Total projects displayed:", projects.length);

/* ==========================================
   9. CERTIFICATES
========================================== */

const certificates = [
    "AI-Fluency-Framework-Foundation.pdf",
    "AIFluency.pdf",
    "AWS Cloud Practitioner.pdf",
    "Codegnan.pdf",
    "Fundamentals of DevOps On AWS.pdf",
    "Fundamentals of Error Troubleshooting.pdf",
    "Gen-Ai-Nasscom.pdf",
    "HTML.pdf",
    "HTTP Connector.pdf",
    "JavaScript-Intermediate.pdf",
    "JavaScript-Intro.pdf",
    "Manage recipe health with RecipeOps by Workato.pdf",
    "Nodejs.pdf",
    "python-internship.pdf",
    "Python.pdf",
    "python_bootcamp.pdf",
    "software_engineer certificate.pdf",
    "sql-internship.pdf",
    "SQL.pdf",
    "typing.advance.pdf",
    "typing.inter.pdf",
    "typing.pdf",
    "UIUX.pdf",
    "Workato Enterprise AI Essentials.pdf",
    "Workato Foundations Level 1.pdf",
    "Workato Foundations Level 2.pdf",
    "Yuva-AI.pdf"
];

const certificateGrid = $("#certificateGrid");

certificateGrid.innerHTML = certificates.map(file => {
    const name = file
        .replace(/\.pdf$/i, "")
        .replace(/[-_]/g, " ");

    const url = imagePath("certificates/" + file);

    return `
        <article class="certificate-card glass-card reveal">
            <i class="fas fa-file-circle-check"></i>

            <div class="certificate-info">
                <h3>${name}</h3>
                <p>Professional learning certificate</p>

                <a href="${url}" target="_blank" rel="noopener noreferrer">
                    View Certificate
                    <i class="fas fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        </article>
    `;
}).join("");

/* ==========================================
   10. CLAUDE BADGES
========================================== */

const badges = [
    "claude-academy-badge-claude-code-101.pdf",
    "claude-academy-badge-claude-platform-101.pdf",
    "claude-academy-badge-introduction-to-claude-cowork.pdf",
    "claude-academy-badge-introduction-to-claude-tag.pdf"
];

const badgeGrid = $("#badgeGrid");

badgeGrid.innerHTML = badges.map(file => {
    const name = file
        .replace("claude-academy-badge-", "")
        .replace(/\.pdf$/i, "")
        .replace(/-/g, " ");

    const url = imagePath("badges/" + file);

    return `
        <article class="badge-card glass-card reveal">
            <i class="fas fa-award"></i>

            <div class="certificate-info">
                <h3>${name}</h3>
                <p>Claude Academy Learning Badge</p>

                <a href="${url}" target="_blank" rel="noopener noreferrer">
                    View Badge
                    <i class="fas fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        </article>
    `;
}).join("");

/* ==========================================
   11. MOBILE MENU
========================================== */

const menuToggle = $("#menuToggle");
const nav = $("#nav");

menuToggle.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");

    menuToggle.innerHTML = opened
        ? '<i class="fas fa-xmark"></i>'
        : '<i class="fas fa-bars"></i>';

    menuToggle.setAttribute("aria-expanded", String(opened));
});

$$(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");

        menuToggle.innerHTML =
            '<i class="fas fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", "false");
    });
});

/* ==========================================
   12. SCROLL REVEAL
========================================== */

function observeReveals() {
    const elements = $$(".reveal:not(.visible)");

    if (!("IntersectionObserver" in window)) {
        elements.forEach(element =>
            element.classList.add("visible")
        );
        return;
    }

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    elements.forEach(element =>
        observer.observe(element)
    );
}

$$(".section, .section-heading, .glass-card").forEach(element => {
    if (
        !element.classList.contains("reveal") &&
        !element.closest(".hero")
    ) {
        element.classList.add("reveal");
    }
});

observeReveals();

/* ==========================================
   13. ACTIVE NAVIGATION
========================================== */

const sections = $$("main section[id]");
const navLinks = $$(".nav a");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    );
                });
            }
        });
    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section =>
        sectionObserver.observe(section)
    );
}

/* ==========================================
   14. FOOTER YEAR
========================================== */

$("#year").textContent = new Date().getFullYear();

/* ==========================================
   15. IMAGE ERROR CHECK
========================================== */

document.addEventListener("error", event => {
    if (event.target.tagName === "IMG") {
        console.error(
            "Image could not load:",
            event.target.src
        );
    }
}, true);

/* ==========================================
   16. CONSOLE MESSAGE
========================================== */

console.log(
    "%c NANDINI PANYALA | DEVELOPER PORTFOLIO ",
    "background:#07172c;color:#42f5ed;padding:12px;font-size:14px;font-weight:bold"
);