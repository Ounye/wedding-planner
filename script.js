// One place to update the business name
const BUSINESS_NAME = "Everlove Weddings & Events";
document.querySelectorAll("[data-business-name]").forEach((element) => {
  element.textContent = BUSINESS_NAME;
});

// Navigation: mobile menu and active section highlighting
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");
const siteHeader = document.querySelector(".site-header");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const sections = document.querySelectorAll("main section[id]");
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

sections.forEach((section) => navObserver.observe(section));

window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

// Theme toggle with localStorage
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("everlove-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  localStorage.setItem("everlove-theme", theme);
}

setTheme(savedTheme || (prefersDark ? "dark" : "light"));
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(nextTheme);
});

// Scroll reveal animations
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealElements = document.querySelectorAll(".reveal");

if (reducedMotion) {
  revealElements.forEach((element) => element.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
}

// Count-up statistics
const statElements = document.querySelectorAll("[data-count]");
const statObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix || "";
    const duration = 1400;
    const startTime = performance.now();

    function updateCount(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${Math.round(target * easedProgress)}${suffix}`;
      if (progress < 1) requestAnimationFrame(updateCount);
    }
    requestAnimationFrame(updateCount);
    observer.unobserve(element);
  });
}, { threshold: 0.5 });
statElements.forEach((element) => statObserver.observe(element));

// Animated skill bars
const skillPanel = document.querySelector(".skills-panel");
const progressBars = document.querySelectorAll(".progress-bar");
const skillObserver = new IntersectionObserver((entries, observer) => {
  if (!entries[0].isIntersecting) return;
  progressBars.forEach((bar) => {
    bar.style.width = `${bar.dataset.progress}%`;
  });
  observer.unobserve(skillPanel);
}, { threshold: 0.25 });
skillObserver.observe(skillPanel);

// Portfolio filtering
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectCards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// Portfolio project modal
const projectDetails = {
  garden: { category: "Wedding", title: "Garden Romance", date: "14 February 2025", venue: "Mt. Kenya Safari Lodge", guests: "180", description: "A romantic garden-inspired celebration with blush florals, candlelit tables and an intimate outdoor ceremony." },
  gala: { category: "Corporate", title: "Golden Gala", date: "28 November 2024", venue: "Machakos Pearl Hotel", guests: "320", description: "A polished awards evening featuring warm gold accents, dramatic staging and seamless guest registration." },
  lakeside: { category: "Wedding", title: "Lakeside “I Do”", date: "5 July 2025", venue: "Lake Naivasha Resort", guests: "220", description: "An elegant lakeside wedding filled with soft greenery, relaxed ceremony details and a lively evening reception." },
  birthday: { category: "Party", title: "Sweet Thirty", date: "19 April 2025", venue: "A Private Garden, Machakos", guests: "90", description: "A joyful milestone birthday styled with playful florals, curated dining and a custom music and entertainment plan." },
  engagement: { category: "Party", title: "Starlight Proposal", date: "11 October 2024", venue: "Ngong Hills", guests: "24", description: "An intimate surprise proposal with candlelit details, a private dinner and a beautifully timed evening reveal." },
  launch: { category: "Corporate", title: "Executive Launch", date: "8 March 2025", venue: "Nairobi Convention Centre", guests: "400", description: "A high-impact product launch combining brand storytelling, hospitality, stage production and executive guest management." }
};

const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalCategory = document.querySelector("#modal-category");
const modalDate = document.querySelector("#modal-date");
const modalVenue = document.querySelector("#modal-venue");
const modalGuests = document.querySelector("#modal-guests");
const modalDescription = document.querySelector("#modal-description");
let lastFocusedProject = null;

function openModal(projectCard) {
  const details = projectDetails[projectCard.dataset.project];
  if (!details) return;
  lastFocusedProject = projectCard;
  modalTitle.textContent = details.title;
  modalCategory.textContent = details.category;
  modalDate.textContent = details.date;
  modalVenue.textContent = details.venue;
  modalGuests.textContent = details.guests;
  modalDescription.textContent = details.description;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedProject) lastFocusedProject.focus();
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => openModal(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(card);
    }
  });
});
document.querySelectorAll("[data-modal-close]").forEach((element) => element.addEventListener("click", closeModal));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// Package buttons preselect the contact package
document.querySelectorAll(".choose-package").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#package").value = button.dataset.package;
    document.querySelector("#package").dispatchEvent(new Event("change"));
    document.querySelector("#contact").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });
});

// Testimonial slider
const testimonialSlides = document.querySelectorAll(".testimonial-slide");
const testimonialDots = document.querySelectorAll(".slider-dot");
let testimonialIndex = 0;
let testimonialTimer;

function showTestimonial(index) {
  testimonialIndex = (index + testimonialSlides.length) % testimonialSlides.length;
  testimonialSlides.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === testimonialIndex));
  testimonialDots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === testimonialIndex));
}

function restartTestimonialTimer() {
  window.clearInterval(testimonialTimer);
  testimonialTimer = window.setInterval(() => showTestimonial(testimonialIndex + 1), 5000);
}

document.querySelector(".testimonial-slider .previous").addEventListener("click", () => { showTestimonial(testimonialIndex - 1); restartTestimonialTimer(); });
document.querySelector(".testimonial-slider .next").addEventListener("click", () => { showTestimonial(testimonialIndex + 1); restartTestimonialTimer(); });
testimonialDots.forEach((dot) => dot.addEventListener("click", () => { showTestimonial(Number(dot.dataset.slide)); restartTestimonialTimer(); }));
restartTestimonialTimer();

// FAQ accordion
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const willOpen = !item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((faq) => {
      faq.classList.remove("open");
      faq.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });
    if (willOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

// Wedding countdown
const weddingDateInput = document.querySelector("#wedding-date");
const countdownMessage = document.querySelector("#countdown-message");
const countdownDays = document.querySelector("#countdown-days");
const countdownHours = document.querySelector("#countdown-hours");
const countdownMinutes = document.querySelector("#countdown-minutes");
let countdownTimer;

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
const today = new Date();
weddingDateInput.min = formatLocalDate(today);

function updateCountdown(targetDate) {
  const remaining = targetDate.getTime() - Date.now();
  if (remaining <= 0) {
    countdownDays.textContent = "0";
    countdownHours.textContent = "0";
    countdownMinutes.textContent = "0";
    countdownMessage.textContent = "That date has arrived or passed.";
    window.clearInterval(countdownTimer);
    return;
  }
  const totalMinutes = Math.floor(remaining / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  countdownDays.textContent = String(days);
  countdownHours.textContent = String(hours);
  countdownMinutes.textContent = String(minutes);
  countdownMessage.textContent = "Counting down to your special day.";
}

document.querySelector("#start-countdown").addEventListener("click", () => {
  if (!weddingDateInput.value) {
    countdownMessage.textContent = "Please choose a wedding date.";
    weddingDateInput.focus();
    return;
  }
  const targetDate = new Date(`${weddingDateInput.value}T00:00:00`);
  if (targetDate.getTime() <= Date.now()) {
    countdownMessage.textContent = "Please choose a future wedding date.";
    weddingDateInput.focus();
    return;
  }
  window.clearInterval(countdownTimer);
  updateCountdown(targetDate);
  countdownTimer = window.setInterval(() => updateCountdown(targetDate), 60000);
});

// Contact form validation and submission
const contactForm = document.querySelector("#contact-form");
const fullName = document.querySelector("#full-name");
const email = document.querySelector("#email");
const phone = document.querySelector("#phone");
const eventType = document.querySelector("#event-type");
const packageSelect = document.querySelector("#package");
const eventDate = document.querySelector("#event-date");
const guests = document.querySelector("#guests");
const message = document.querySelector("#message");
const characterCount = document.querySelector("#character-count");
const formSuccess = document.querySelector("#form-success");
const submitButton = document.querySelector(".submit-button");

eventDate.min = formatLocalDate(today);

function setError(field, messageText) {
  const error = document.querySelector(`#${field.id}-error`);
  field.classList.toggle("invalid", Boolean(messageText));
  field.setAttribute("aria-invalid", String(Boolean(messageText)));
  if (error) error.textContent = messageText;
  return !messageText;
}

function validateField(field) {
  const value = field.value.trim();
  if (field === fullName) return setError(field, value ? "" : "Please enter your full name.");
  if (field === email) {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    return setError(field, valid ? "" : "Please enter a valid email address.");
  }
  if (field === phone) {
    const valid = /^(\+254|07|01)\d{8,9}$/.test(value.replace(/[\s-]/g, ""));
    return setError(field, valid ? "" : "Enter a Kenyan number starting with 07, 01 or +254.");
  }
  if (field === eventType) return setError(field, value ? "" : "Please select an event type.");
  if (field === packageSelect) return setError(field, value ? "" : "Please select a package.");
  if (field === eventDate) {
    if (!value) return setError(field, "Please select an event date.");
    const chosen = new Date(`${value}T00:00:00`);
    return setError(field, chosen.getTime() > Date.now() ? "" : "The event date must be in the future.");
  }
  if (field === guests) return setError(field, Number(value) >= 1 ? "" : "Please enter at least 1 guest.");
  if (field === message) return setError(field, value.length >= 10 ? "" : "Please enter at least 10 characters.");
  return true;
}

const formFields = [fullName, email, phone, eventType, packageSelect, eventDate, guests, message];
formFields.forEach((field) => {
  field.addEventListener("input", () => validateField(field));
  field.addEventListener("change", () => validateField(field));
});

message.addEventListener("input", () => {
  characterCount.textContent = `${message.value.length} / 500`;
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formSuccess.classList.remove("visible");
  formSuccess.textContent = "";
  let firstInvalidField = null;

  formFields.forEach((field) => {
    if (!validateField(field) && !firstInvalidField) firstInvalidField = field;
  });

  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  submitButton.classList.add("loading");
  submitButton.disabled = true;

  window.setTimeout(() => {
    const enquiry = {
      fullName: fullName.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      eventType: eventType.value,
      package: packageSelect.value,
      eventDate: eventDate.value,
      guests: Number(guests.value),
      message: message.value.trim(),
      submittedAt: new Date().toISOString()
    };
    const previousEnquiries = JSON.parse(localStorage.getItem("everlove-enquiries") || "[]");
    previousEnquiries.push(enquiry);
    localStorage.setItem("everlove-enquiries", JSON.stringify(previousEnquiries));

    formSuccess.textContent = `Thank you ${fullName.value.trim()}! We will contact you within 24 hours.`;
    formSuccess.classList.add("visible");
    contactForm.reset();
    characterCount.textContent = "0 / 500";
    formFields.forEach((field) => setError(field, ""));
    submitButton.classList.remove("loading");
    submitButton.disabled = false;
  }, 900);
});

// WhatsApp form handoff
document.querySelector("#whatsapp-form").addEventListener("click", () => {
  const details = [
    `Hello ${BUSINESS_NAME},`,
    `Name: ${fullName.value.trim() || "Not provided"}`,
    `Email: ${email.value.trim() || "Not provided"}`,
    `Phone: ${phone.value.trim() || "Not provided"}`,
    `Event type: ${eventType.value || "Not selected"}`,
    `Package: ${packageSelect.value || "Not selected"}`,
    `Event date: ${eventDate.value || "Not selected"}`,
    `Guests: ${guests.value || "Not provided"}`,
    `Message: ${message.value.trim() || "Not provided"}`
  ];
  window.open(`https://wa.me/254790738423?text=${encodeURIComponent(details.join("\n"))}`, "_blank", "noopener,noreferrer");
});

// Footer year and back-to-top button
document.querySelector("#current-year").textContent = String(new Date().getFullYear());
const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 600);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));
