(() => {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const config = window.PORTFOLIO_CONFIG || {};
  const list = document.getElementById("project-list");
  const count = document.getElementById("project-count");

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function safeURL(value) {
    if (!value) return "";
    try { const url = new URL(value, window.location.href); return ["http:", "https:"].includes(url.protocol) ? escapeHTML(url.href) : ""; }
    catch { return ""; }
  }
  function renderProjects(filter = "all") {
    const visible = projects.filter(project => filter === "all" || project.category === filter);
    count.textContent = String(visible.length).padStart(2, "0") + " PROJECTS";
    if (!visible.length) { list.innerHTML = '<div class="project-empty">NO PROJECTS IN THIS CATEGORY YET.</div>'; return; }
    list.innerHTML = visible.map((project, index) => {
      const tags = (project.tags || []).map(tag => '<span>' + escapeHTML(tag) + '</span>').join("");
      const title = escapeHTML(project.title || "Untitled project");
      const href = safeURL(project.link);
      const link = href ? '<a class="project-link" href="' + href + '" target="_blank" rel="noopener noreferrer" aria-label="Open ' + title + ' repository">↗</a>' : '<span class="project-link project-link-pending" title="No public repository link is configured" aria-label="No public repository link">—</span>';
      return '<article class="project-row"><span class="project-index">' + escapeHTML(project.number || String(index + 1).padStart(2, "0")) + '</span><div><span class="project-category">' + escapeHTML(project.category || "PROJECT") + '</span><h3 class="project-title">' + title + '</h3></div><div class="project-info"><p class="project-description">' + escapeHTML(project.description || "") + '</p><div class="project-tags">' + tags + '</div></div><span class="project-year">' + escapeHTML(project.year || "") + '</span>' + link + '</article>';
    }).join("");
  }
  document.querySelectorAll(".filter").forEach(button => {
    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(filter => {
        const active = filter === button;
        filter.classList.toggle("active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      renderProjects(button.dataset.filter);
    });
  });

  const menuButton = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  mobileMenu.inert = true;
  menuButton.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.setAttribute("aria-hidden", String(!open));
    mobileMenu.inert = !open;
    if (open) mobileMenu.querySelector("a")?.focus();
  });
  mobileMenu.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      mobileMenu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
      mobileMenu.setAttribute("aria-hidden", "true");
      mobileMenu.inert = true;
      menuButton.focus();
    }
  });
  mobileMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
    mobileMenu.inert = true;
  }));

  const codingGrid = document.getElementById("coding-grid");
  const profiles = Array.isArray(config.codingProfiles) ? config.codingProfiles : [];
  codingGrid.innerHTML = profiles.map((profile, index) => {
    const href = safeURL(profile.url);
    const active = Boolean(href);
    const handle = profile.handle ? "@" + escapeHTML(profile.handle.replace(/^@/, "")) : "PROFILE LINK NOT ADDED";
    const action = active ? '<a href="' + href + '" target="_blank" rel="noopener noreferrer">VISIT PROFILE <span>↗</span></a>' : '<span class="profile-pending">ADD PROFILE URL IN CONFIG</span>';
    return '<article class="coding-card ' + (active ? "is-active" : "is-pending") + '"><div class="coding-card-top"><span class="coding-index">0' + (index + 1) + '</span><span class="coding-arrow">↗</span></div><h3>' + escapeHTML(profile.name || "Coding profile") + '</h3><p class="coding-handle">' + handle + '</p><p class="coding-description">' + escapeHTML(profile.detail || "") + '</p>' + (profile.stat ? '<p class="coding-stat">' + escapeHTML(profile.stat) + '</p>' : "") + '<div class="coding-card-footer">' + action + '</div></article>';
  }).join("");

  const contactDetails = document.getElementById("contact-details");
  const detailItems = [
    { label: "LOCATION", value: "India", icon: "◎" },
    { label: "OPPORTUNITIES", value: "Open to Data Engineering & Software Engineering roles", icon: "↗" },
    { label: "EMAIL", value: config.email || "", icon: "@", href: config.email ? "mailto:" + config.email : "" }
  ];
  contactDetails.innerHTML = detailItems.map(item => {
    const value = escapeHTML(item.value || "Email not configured");
    const content = item.href
      ? '<a href="mailto:' + escapeHTML(config.email) + '">' + value + '</a>'
      : '<p>' + value + '</p>';
    return '<div class="contact-detail"><span class="detail-icon" aria-hidden="true">' + item.icon + '</span><div><small>' + item.label + '</small>' + content + '</div></div>';
  }).join("");

  const image = document.getElementById("profile-image");
  image.src = config.profileImage || "assets/profile.jpg";
  image.addEventListener("error", () => { image.style.display = "none"; document.getElementById("portrait-placeholder").style.display = "flex"; });
  image.addEventListener("load", () => { document.getElementById("portrait-placeholder").style.display = "none"; });

  const resumeDownload = document.getElementById("resume-download");
  if (resumeDownload && safeURL(config.resume)) resumeDownload.href = config.resume;
  else if (resumeDownload) resumeDownload.hidden = true;

  const contact = document.getElementById("contact-links");
  const links = [
    config.email ? { label: "EMAIL ↗", href: "mailto:" + config.email } : null,
    config.github ? { label: "GITHUB ↗", href: config.github } : null,
    config.linkedin ? { label: "LINKEDIN ↗", href: config.linkedin } : null,
    config.resume ? { label: "RESUME ↓", href: config.resume } : null
  ].filter(Boolean);
  contact.innerHTML = links.map(item => {
    const isEmail = item.href.startsWith("mailto:");
    const href = isEmail ? "mailto:" + config.email : safeURL(item.href);
    const external = !isEmail;
    return '<a href="' + href + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : "") + ' aria-label="' + escapeHTML(item.label.replace(/[↗↓]/g, "").trim()) + '">' + escapeHTML(item.label) + '</a>';
  }).join("");
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const formStatus = document.getElementById("form-status");
    const formFields = [
      { input: document.getElementById("contact-name"), error: document.getElementById("contact-name-error"), message: "Please enter your name." },
      { input: document.getElementById("contact-email"), error: document.getElementById("contact-email-error"), message: "Please enter a valid email address.", email: true },
      { input: document.getElementById("contact-message"), error: document.getElementById("contact-message-error"), message: "Please enter a message." }
    ];
    let submitting = false;

    function clearFieldError(field) {
      field.input.setCustomValidity("");
      field.input.removeAttribute("aria-invalid");
      field.error.textContent = "";
    }

    formFields.forEach(field => {
      field.input.addEventListener("input", () => clearFieldError(field));
      field.input.addEventListener("blur", () => {
        if (!field.input.value.trim() && field.input.required) {
          field.input.setAttribute("aria-invalid", "true");
          field.error.textContent = field.message;
        }
      });
    });

    contactForm.addEventListener("submit", async event => {
      event.preventDefault();
      if (submitting) return;

      const honeypot = contactForm.elements.namedItem("_honey");
      if (honeypot && honeypot.value.trim()) {
        formStatus.textContent = "This message could not be submitted. Please use the email link below.";
        formStatus.dataset.state = "error";
        return;
      }

      let invalid = false;
      formFields.forEach(field => {
        clearFieldError(field);
        const value = field.input.value.trim();
        let error = "";
        if (!value) error = field.message;
        else if (field.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) error = field.message;
        if (error) {
          invalid = true;
          field.input.setCustomValidity(error);
          field.input.setAttribute("aria-invalid", "true");
          field.error.textContent = error;
        }
      });

      if (invalid) {
        formStatus.textContent = "Please check the highlighted fields and try again.";
        formStatus.dataset.state = "error";
        formFields.find(field => field.input.getAttribute("aria-invalid") === "true")?.input.focus();
        return;
      }
      if (!contactForm.reportValidity()) {
        formStatus.textContent = "Please check the highlighted fields and try again.";
        formStatus.dataset.state = "error";
        return;
      }

      submitting = true;
      submitButton.disabled = true;
      submitButton.setAttribute("aria-busy", "true");
      submitButton.innerHTML = '<span aria-hidden="true">…</span> SENDING';
      contactForm.setAttribute("aria-busy", "true");
      formStatus.textContent = "Sending your message…";
      formStatus.dataset.state = "loading";

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 30000);
      try {
        // FormSubmit's AJAX endpoint expects JSON, not multipart FormData.
        const payload = Object.fromEntries(new FormData(contactForm).entries());
        const response = await fetch(contactForm.action, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(payload),
          signal: controller.signal
        });

        const responseText = await response.text();
        let result;
        try {
          result = JSON.parse(responseText);
        } catch {
          throw new Error("The email service returned an unreadable response. Please email me directly.");
        }

        // FormSubmit may return HTTP 200 even when it rejects a submission.
        if (!response.ok || !result || String(result.success) !== "true") {
          throw new Error(result?.message || "The email service did not accept the message.");
        }

        contactForm.reset();
        formFields.forEach(clearFieldError);
        formStatus.textContent = "Your message has been submitted. Thank you for reaching out. I'll get back to you soon.";
        formStatus.dataset.state = "success";
      } catch (error) {
        console.error("Contact form submission failed:", error);
        formStatus.textContent = error.name === "AbortError"
          ? "The request timed out. Your message was not confirmed as sent; please try again or email me directly."
          : error instanceof TypeError
            ? "Could not connect to the email service. Please check your connection or email me directly."
            : (error.message || "Your message could not be sent. Please try again or email me directly.");
        formStatus.dataset.state = "error";
      } finally {
        window.clearTimeout(timeout);
        submitting = false;
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
        submitButton.innerHTML = '<span aria-hidden="true">\u2197</span> SEND MESSAGE';
        contactForm.setAttribute("aria-busy", "false");
      }
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  renderProjects();
})();