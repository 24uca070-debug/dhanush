// =========================================
// PROJECT CONCEPTS
// Update these titles, stacks, and features later.
// =========================================
const projectConcepts = {
  ecommerce: {
    category: "Web & Full-Stack",
    title: "E-commerce Website",
    overview: "A proposed responsive shopping platform where users can browse products, manage a cart, and complete a demonstration checkout and payment workflow.",
    stack: ["HTML", "CSS", "JavaScript", "Python", "Database"],
    features: ["Product listing and search", "Shopping cart management", "Demo checkout and payment flow", "User account and order history"]
  },
  portal: {
    category: "Web & Full-Stack",
    title: "College Event or Attendance Portal",
    overview: "A proposed college portal for publishing events, registering students, and recording attendance with role-based access for students and administrators.",
    stack: ["HTML", "CSS", "JavaScript", "Python", "Database"],
    features: ["Student and administrator roles", "Event registration", "Attendance submission and records", "Admin dashboard"]
  },
  finance: {
    category: "Web & Full-Stack",
    title: "Personal Finance Tracker",
    overview: "A proposed personal finance dashboard for tracking income and expenses, organizing categories, and understanding spending patterns through charts.",
    stack: ["HTML", "CSS", "JavaScript", "Chart.js", "Database"],
    features: ["Income and expense entries", "Category-based budgeting", "Monthly summaries", "Visual spending charts"]
  },
  resume: {
    category: "AI & Data",
    title: "Resume Skill-Matching Tool",
    overview: "A proposed tool that extracts skills from a resume and compares them with a job description to identify matches and gaps.",
    stack: ["Python", "HTML", "CSS", "JavaScript", "Text Processing"],
    features: ["Resume text upload", "Job requirement extraction", "Skill match score", "Suggestions for missing skills"]
  },
  chatbot: {
    category: "AI & Data",
    title: "Student-Support Chatbot",
    overview: "A proposed chatbot with a simple web interface that uses an API to respond to common student questions and help with academic or campus information.",
    stack: ["HTML", "CSS", "JavaScript", "Python", "Chat API"],
    features: ["Conversational web interface", "API-based responses", "Frequently asked questions", "Clear fallback for unknown questions"]
  },
  classifier: {
    category: "AI & Data",
    title: "Sentiment or Spam Classifier",
    overview: "A proposed text classification application with a simple web interface for predicting whether input is positive, negative, or spam-related.",
    stack: ["Python", "HTML", "CSS", "JavaScript", "Machine Learning"],
    features: ["Text input interface", "Classification prediction", "Confidence display", "Example text testing"]
  }
};

// =========================================
// SKILL TABS
// Add or edit skill details here.
// =========================================
const skillDetails = {
  python: {
    label: "Python",
    mark: "Py",
    description: "Practicing core concepts, problem-solving, data handling, and building console-based applications."
  },
  html: {
    label: "HTML",
    mark: "<>",
    description: "Practicing semantic page structure, accessible forms, lists, sections, and well-organized document markup."
  },
  css: {
    label: "CSS",
    mark: "#",
    description: "Practicing responsive layouts, reusable components, animations, cards, and modern visual styles."
  }
};

const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const backToTop = document.querySelector(".back-to-top");
const toast = document.getElementById("toast");

// =========================================
// THEME: saved under "portfolio-theme"
// =========================================
const savedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
const initialTheme = savedTheme || preferredTheme;

function applyTheme(theme) {
  if (theme === "light") {
    root.setAttribute("data-theme", "light");
    themeToggle.setAttribute("aria-label", "Switch to dark theme");
  } else {
    root.removeAttribute("data-theme");
    themeToggle.setAttribute("aria-label", "Switch to light theme");
  }
}

applyTheme(initialTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  applyTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

// =========================================
// MOBILE NAVIGATION
// =========================================
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// =========================================
// SKILL TABS
// =========================================
const skillTabs = document.querySelectorAll(".skill-tab");
const skillDetail = document.getElementById("skill-detail");

skillTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    skillTabs.forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const skill = skillDetails[tab.dataset.skill];
    skillDetail.innerHTML = `
      <div class="skill-mark">${skill.mark}</div>
      <div>
        <h3>${skill.label}</h3>
        <p>${skill.description}</p>
      </div>`;
  });
});

// =========================================
// PROJECT FILTERS
// =========================================
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// =========================================
// PROJECT MODAL
// =========================================
const modal = document.getElementById("project-modal");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalOverview = document.getElementById("modal-overview");
const modalStack = document.getElementById("modal-stack");
const modalFeatures = document.getElementById("modal-features");
let lastModalTrigger = null;

function openProjectModal(projectKey, trigger) {
  const project = projectConcepts[projectKey];
  if (!project) return;

  lastModalTrigger = trigger;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalOverview.textContent = project.overview;
  modalStack.innerHTML = project.stack.map(item => `<span class="tech-tag">${item}</span>`).join("");
  modalFeatures.innerHTML = project.features.map(item => `<li>${item}</li>`).join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}

function closeProjectModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastModalTrigger) lastModalTrigger.focus();
}

document.querySelectorAll(".view-details").forEach(button => {
  button.addEventListener("click", () => openProjectModal(button.dataset.project, button));
});

document.querySelectorAll("[data-close-modal]").forEach(element => {
  element.addEventListener("click", closeProjectModal);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProjectModal();
});

// =========================================
// COPY BUTTONS AND TOAST
// =========================================
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    // Fallback for file:// hosting or restricted clipboard access.
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    textArea.remove();
  }
}

document.querySelectorAll(".copy-button").forEach(button => {
  button.addEventListener("click", async () => {
    await copyText(button.dataset.copy);
    button.textContent = "Copied!";
    button.classList.add("copied");
    showToast(button.dataset.copy === "8438157220" ? "Phone number copied!" : "Email copied!");

    window.setTimeout(() => {
      button.textContent = button.dataset.label;
      button.classList.remove("copied");
    }, 2200);
  });
});

// =========================================
// CONTACT FORM VALIDATION
// This demo confirms locally; it does not send email.
// =========================================
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function setFieldError(field, message) {
  const errorElement = field.parentElement.querySelector(".field-error");
  field.classList.toggle("invalid", Boolean(message));
  errorElement.textContent = message;
}

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const messageField = document.getElementById("message");
  let valid = true;

  setFieldError(nameField, "");
  setFieldError(emailField, "");
  setFieldError(messageField, "");
  formStatus.textContent = "";

  if (nameField.value.trim().length < 2) {
    setFieldError(nameField, "Please enter at least 2 characters.");
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailField.value.trim())) {
    setFieldError(emailField, "Please enter a valid email address.");
    valid = false;
  }

  if (messageField.value.trim().length < 10) {
    setFieldError(messageField, "Please enter a message of at least 10 characters.");
    valid = false;
  }

  if (!valid) {
    formStatus.textContent = "Please correct the highlighted fields.";
    formStatus.style.color = "#ef6a6a";
    return;
  }

  formStatus.style.color = "";
  formStatus.textContent = "Thank you! Your message has been validated.";
  showToast("Message confirmed successfully!");
  contactForm.reset();
});

// =========================================
// BACK TO TOP AND ACTIVE NAVIGATION
// =========================================
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);

  const sections = document.querySelectorAll("main section[id]");
  let currentId = "";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 140) currentId = section.id;
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Set footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();
