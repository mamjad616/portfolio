"use strict";

setUpMenu();
setUpActiveSection();
setUpFilters();
setUpCaseStudies();
setUpContactForm();
setUpBackToTop();
setUpHeroPattern();
setUpProgressBar();

// Mobile menu: opens with click, Enter or Space; closes with Escape or after a choice.
function setUpMenu() {
  const button = document.querySelector(".menu-button");
  const nav = document.querySelector("#site-nav");
  const smallScreen = window.matchMedia("(max-width: 1099px)");

  function setOpen(open) {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Close" : "Menu";
  }

  function matchScreen() {
    button.hidden = !smallScreen.matches;
    setOpen(false);
  }

  button.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setOpen(false);
      button.focus();
    }
  });
  smallScreen.addEventListener("change", matchScreen);
  matchScreen();
}

// Marks the menu link for the section crossing the upper part of the screen.
function setUpActiveSection() {
  const links = document.querySelectorAll("#site-nav a");
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      links.forEach((link) => {
        if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -69% 0px" });

  document.querySelectorAll("[data-section]").forEach((section) => observer.observe(section));
}

// A card is shown only if it matches both the category and the technology.
function setUpFilters() {
  const form = document.querySelector("#filters");
  const category = document.querySelector("#filter-category");
  const tech = document.querySelector("#filter-tech");
  const cards = [...document.querySelectorAll("#cards .card")];
  const count = document.querySelector("#filter-count");
  const empty = document.querySelector("#no-results");

  function update() {
    cards.forEach((card) => {
      const categoryOk = category.value === "all" || card.dataset.category === category.value;
      const techOk = tech.value === "all" || card.dataset.tech.split(" ").includes(tech.value);
      card.hidden = !(categoryOk && techOk);
    });
    const shown = cards.filter((card) => !card.hidden).length;
    count.textContent = `Showing ${shown} of ${cards.length} projects`;
    empty.hidden = shown > 0;
  }

  form.addEventListener("change", update);
  form.addEventListener("submit", (event) => event.preventDefault());
  // The reset event fires before the fields change, so wait one step.
  form.addEventListener("reset", () => setTimeout(update));
  form.hidden = false;
  update();
}

// Links such as #web-lab open that case study before scrolling to it.
function setUpCaseStudies() {
  function openCase(hash) {
    const target = hash.length > 1 && document.getElementById(hash.slice(1));
    if (target && target.matches("details")) {
      target.open = true;
      target.scrollIntoView();
      target.querySelector("summary").focus({ preventScroll: true });
    }
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) setTimeout(() => openCase(link.hash));
  });
  window.addEventListener("hashchange", () => openCase(location.hash));
  openCase(location.hash);
}

// Demonstration form: checks the fields, then offers a mailto link. Nothing is sent.
function setUpContactForm() {
  const address = "maryamamjad20200@gmail.com";
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  const fields = [...form.querySelectorAll("input, textarea")];
  const emptyMessages = {
    name: "Enter your name.",
    email: "Enter your email address.",
    subject: "Enter a subject.",
    message: "Write a message.",
  };

  function getError(field) {
    const value = field.value.trim();
    if (!value) return emptyMessages[field.name];
    if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return "Enter an email address like name@example.com.";
    }
    return "";
  }

  function showError(field) {
    const error = getError(field);
    document.getElementById(field.id + "-error").textContent = error;
    if (error) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
    return !error;
  }

  function addToStatus(tag, text) {
    const element = document.createElement(tag);
    element.textContent = text; // textContent, so typed text can never run as HTML
    status.append(element);
    return element;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !showError(field));
    status.replaceChildren();

    if (invalid.length > 0) {
      addToStatus("p", `Not ready yet: ${invalid.length} field${invalid.length > 1 ? "s need" : " needs"} fixing. Your text has been kept.`);
      invalid[0].focus();
      return;
    }

    const value = (name) => form.elements[name].value.trim();
    const body = `${value("message")}\n\n${value("name")}\n${value("email")}`;
    addToStatus("p", "Your message passes the checks, but it has not been sent. This form has no server. To send it, open it in your email app:");
    const link = addToStatus("a", "Open this message in my email app");
    link.className = "button";
    link.href = `mailto:${address}?subject=${encodeURIComponent(value("subject"))}&body=${encodeURIComponent(body)}`;
  });

  // After an error, check again while the visitor types. Old results no longer apply.
  form.addEventListener("input", (event) => {
    if (event.target.hasAttribute("aria-invalid")) showError(event.target);
    status.replaceChildren();
  });
}

function setUpBackToTop() {
  const link = document.querySelector("#to-top");
  const update = () => { link.hidden = window.scrollY < 600; };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

// Moves the visible circle of the hero pattern to the mouse or finger position.
function setUpHeroPattern() {
  const hero = document.querySelector("#home");
  const pattern = document.querySelector("#hero-pattern");

  hero.addEventListener("pointermove", (event) => {
    const box = hero.getBoundingClientRect();
    pattern.style.setProperty("--x", `${event.clientX - box.left}px`);
    pattern.style.setProperty("--y", `${event.clientY - box.top}px`);
  });
}

// Fills the thin line under the header as the visitor scrolls down the page.
function setUpProgressBar() {
  const bar = document.querySelector("#progress");
  const update = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}
