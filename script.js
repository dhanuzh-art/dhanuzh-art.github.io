/* ==========================================================
   Easy Profile Configuration — Edit your details right here!
   ========================================================== */
const PROFILE = {
  name: "Dhanush",
  fullName: "Dhanush",
  role: "Computer Science Engineering Student",
  initials: "D",
  dpImage: "images/dp.jpeg",
  tagline: "Passionate about coding, designing, building creative software, and exploring computer science & AI.",
  location: {
    city: "Tirupur, Tamil Nadu, India",
    mapEmbedUrl: "https://maps.google.com/maps?q=Tirupur,Tamil%20Nadu,India&t=&z=12&ie=UTF8&iwloc=&output=embed"
  },
  resume: {
    fileName: "Dhanush_Resume.pdf",
    url: "" // e.g. "assets/Dhanush_Resume.pdf" once ready
  },
  web3formsKey: "e6907d77-cab4-4b7d-8561-6ca88613bdd3",
  education: [
    {
      degree: "B.E. Computer Science and Engineering",
      institution: "Christ the King Engineering College",
      year: "Passing Year: 2029",
      highlights: "Focused on Object-Oriented Programming (Java), Data Structures, Algorithms, and Web Development."
    }
  ],
  skills: {
    "Languages": ["Java", "C / C++", "HTML5", "CSS3", "JavaScript", "SQL"],
    "Backend & Web": ["Jakarta EE / Servlets", "JDBC", "MySQL 8.0", "Apache Tomcat"],
    "Tools & Cloud": ["VS Code", "Git & GitHub", "Maven", "Docker", "Railway", "Windows Terminal"],
    "CS Fundamentals": ["Object-Oriented Programming", "Data Structures", "Algorithms"]
  },
  projects: [
    {
      title: "Student Management System",
      badge: "Java Full-Stack",
      description: "A Java web application with user registration, login authentication, search by ID, and full CRUD operations backed by MySQL.",
      tech: ["Java 11+", "Servlets 6.0", "JDBC", "MySQL", "Tomcat 10.1", "Docker"],
      liveUrl: "https://student-web-app-production-124a898b.up.railway.app/",
      repoUrl: "https://github.com/dhanuzh-art/student-management-app"
    },
    {
      title: "WhatsApp-Style Interactive Portfolio",
      badge: "Web Dev",
      description: "This chat-based portfolio built from scratch with HTML5, CSS3, and vanilla JavaScript — featuring typing indicators, quick-reply chips, themes, and sound effects.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      title: "Workspace Organization Tool",
      badge: "AI & Tools",
      description: "An automated file organizer designed to keep coursework, programming labs, and personal study notes neatly structured and categorized.",
      tech: ["Automation", "File I/O", "Workflow"],
      liveUrl: "",
      repoUrl: ""
    }
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/dhanuzh-art", type: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dhanush-v-459007372", type: "linkedin" },
    { label: "Email", href: "mailto:dhanush27122007@gmail.com", type: "email" },
    { label: "Phone", href: "tel:+919345830334", type: "phone" },
    { label: "WhatsApp", href: "https://wa.me/919345830334", type: "whatsapp" },
    { label: "Instagram", href: "https://www.instagram.com/immortal_prince_777?cnvx=MWF3Z3dqOGx3cDNpYg==", type: "instagram" }
  ]
};

/* ==========================================================
   DOM References & State
   ========================================================== */
const messageList = document.getElementById("message-list");
const chatBody = document.getElementById("chat-body");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const statusText = document.getElementById("status-text");
const quickChips = document.getElementById("quick-chips");
const themeToggleBtn = document.getElementById("theme-toggle");
const soundToggleBtn = document.getElementById("sound-toggle");
const helpBtn = document.getElementById("help-btn");
const clearBtn = document.getElementById("clear-btn");
const openDpBtn = document.getElementById("open-dp-btn");
const closeDpBtn = document.getElementById("close-dp-btn");
const dpModal = document.getElementById("dp-modal");
const headerAvatar = document.getElementById("header-avatar");
const modalAvatar = document.getElementById("modal-avatar");
const profileNameEl = document.getElementById("profile-name");
const modalNameEl = document.getElementById("modal-name");
const modalRoleEl = document.getElementById("modal-role");

let soundEnabled = localStorage.getItem("wa-portfolio-sound") !== "off";
let audioCtx = null;
let pendingReplyTimer = null;
let pendingReadTimer = null;
let activeTypingRow = null;

/* ==========================================================
   Initialization
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyProfileHeader();
  applySavedTheme();
  updateSoundIcon();
  bindEvents();
  triggerBotReply("intro", 550);
});

function applyProfileHeader() {
  profileNameEl.textContent = PROFILE.name;
  modalNameEl.textContent = PROFILE.fullName;
  modalRoleEl.textContent = PROFILE.role;
  renderAvatar(headerAvatar);
  renderAvatar(modalAvatar);
  setLastSeen();
}

function renderAvatar(container) {
  if (PROFILE.dpImage) {
    const img = document.createElement("img");
    img.src = PROFILE.dpImage;
    img.alt = `${PROFILE.name}'s profile photo`;
    img.onerror = () => {
      container.innerHTML = `<span class="avatar-initials">${escapeHtml(PROFILE.initials)}</span>`;
    };
    container.innerHTML = "";
    container.appendChild(img);
  } else {
    container.innerHTML = `<span class="avatar-initials">${escapeHtml(PROFILE.initials)}</span>`;
  }
}

function applySavedTheme() {
  const saved = localStorage.getItem("wa-portfolio-theme") || "dark";
  document.body.setAttribute("data-theme", saved);
  updateThemeIcon(saved);
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("theme-icon");
  if (!icon) return;
  if (theme === "dark") {
    icon.innerHTML = `
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    `;
  } else {
    icon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
  }
}

function updateSoundIcon() {
  const icon = document.getElementById("sound-icon");
  if (!icon) return;
  if (soundEnabled) {
    icon.innerHTML = `
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
    `;
  } else {
    icon.innerHTML = `
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <line x1="23" y1="9" x2="17" y2="15"></line>
      <line x1="17" y1="9" x2="23" y2="15"></line>
    `;
  }
}

/* ==========================================================
   Event Listeners
   ========================================================== */
function bindEvents() {
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    chatInput.value = "";
    handleUserMessage(text);
  });

  quickChips.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    const cmd = chip.getAttribute("data-command");
    if (cmd) handleUserMessage(cmd);
  });

  // Delegate clickable keyword links inside bot messages
  messageList.addEventListener("click", (e) => {
    const kw = e.target.closest("[data-cmd]");
    if (!kw) return;
    const cmd = kw.getAttribute("data-cmd");
    if (cmd) handleUserMessage(cmd);
  });

  // Delegate in-chat contact form submission
  messageList.addEventListener("submit", handleInlineContactSubmit);

  themeToggleBtn.addEventListener("click", () => {
    const current = document.body.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.body.setAttribute("data-theme", next);
    localStorage.setItem("wa-portfolio-theme", next);
    updateThemeIcon(next);
  });

  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem("wa-portfolio-sound", soundEnabled ? "on" : "off");
    updateSoundIcon();
  });

  helpBtn.addEventListener("click", () => handleUserMessage("help"));

  clearBtn.addEventListener("click", () => {
    clearPendingReply();
    messageList.innerHTML = "";
    triggerBotReply("intro", 350);
  });

  openDpBtn.addEventListener("click", openDpModal);
  openDpBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openDpModal();
    }
  });
  closeDpBtn.addEventListener("click", closeDpModal);
  dpModal.addEventListener("click", (e) => {
    if (e.target === dpModal) closeDpModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !dpModal.hidden) closeDpModal();
  });
}

function openDpModal() {
  dpModal.hidden = false;
  closeDpBtn.focus();
}

function closeDpModal() {
  dpModal.hidden = true;
  openDpBtn.focus();
}

/* ==========================================================
   Message Flow
   ========================================================== */
function handleUserMessage(text) {
  const tickEl = appendSentMessage(text);
  playTickSound("sent");

  // Clear command executes cleanly
  const normalized = text.toLowerCase().trim();
  if (normalized === "clear" || normalized === "reset") {
    clearPendingReply();
    setTimeout(() => {
      messageList.innerHTML = "";
      triggerBotReply("intro", 350);
    }, 300);
    return;
  }

  // Mark message as read (blue double ticks) after short delay
  if (pendingReadTimer) clearTimeout(pendingReadTimer);
  pendingReadTimer = setTimeout(() => {
    pendingReadTimer = null;
    if (tickEl) tickEl.classList.add("read");
    triggerBotReply(normalized, 650);
  }, 260);
}

function appendSentMessage(text) {
  const li = document.createElement("li");
  li.className = "msg-row sent";

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  const content = document.createElement("span");
  content.className = "bubble-content";
  content.textContent = text;

  const meta = document.createElement("span");
  meta.className = "bubble-meta";
  meta.innerHTML = `
    <span>${formatTime(new Date())}</span>
    <span class="tick-icon" aria-label="sent">${DOUBLE_TICK_SVG}</span>
  `;

  bubble.appendChild(content);
  bubble.appendChild(meta);
  li.appendChild(bubble);
  messageList.appendChild(li);
  scrollToBottom();

  return meta.querySelector(".tick-icon");
}

function appendReceivedMessage(htmlContent) {
  const li = document.createElement("li");
  li.className = "msg-row received";

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  const content = document.createElement("div");
  content.className = "bubble-content";
  content.innerHTML = htmlContent;

  const meta = document.createElement("span");
  meta.className = "bubble-meta";
  meta.textContent = formatTime(new Date());

  bubble.appendChild(content);
  bubble.appendChild(meta);
  li.appendChild(bubble);
  messageList.appendChild(li);
  scrollToBottom();
  playTickSound("received");
}

function showTypingIndicator() {
  const li = document.createElement("li");
  li.className = "msg-row received typing-row";
  li.innerHTML = `
    <div class="bubble">
      <div class="typing-dots" aria-label="Typing">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  messageList.appendChild(li);
  statusText.textContent = "typing...";
  statusText.classList.add("is-typing");
  scrollToBottom();
  return li;
}

function clearPendingReply() {
  if (pendingReadTimer) {
    clearTimeout(pendingReadTimer);
    pendingReadTimer = null;
  }
  if (pendingReplyTimer) {
    clearTimeout(pendingReplyTimer);
    pendingReplyTimer = null;
  }
  if (activeTypingRow) {
    activeTypingRow.remove();
    activeTypingRow = null;
  }
  statusText.textContent = "online";
  statusText.classList.remove("is-typing");
}

function triggerBotReply(input, delayMs = 700) {
  clearPendingReply();
  const typingRow = showTypingIndicator();
  activeTypingRow = typingRow;

  pendingReplyTimer = setTimeout(() => {
    typingRow.remove();
    if (activeTypingRow === typingRow) activeTypingRow = null;
    pendingReplyTimer = null;
    const replyHtml = buildReply(input);
    appendReceivedMessage(replyHtml);
    statusText.textContent = "online";
    statusText.classList.remove("is-typing");
    setTimeout(setLastSeen, 4000);
  }, delayMs);
}

/* ==========================================================
   Bot Responses
   ========================================================== */
function buildReply(raw) {
  const text = raw.toLowerCase().trim();

  if (text === "intro") {
    return `
      Hey there! 👋<br><br>
      I'm <span class="highlight-accent">${escapeHtml(PROFILE.fullName)}</span>, a <strong>${escapeHtml(PROFILE.role)}</strong> 💻<br><br>
      ${escapeHtml(PROFILE.tagline)}<br><br>
      Type <span class="kw" data-cmd="help">'help'</span> or tap any chip below to explore my skills, projects, education, resume, and more!
    `;
  }

  if (/(^|\b)(help|menu|commands|options)(\b|$)/.test(text)) {
    return `
      Here's what you can ask me about (tap any keyword!):
      <div class="cmd-list">
        <div class="cmd-row"><span class="kw" data-cmd="about">about</span> — Quick intro &amp; focus</div>
        <div class="cmd-row"><span class="kw" data-cmd="skills">skills</span> — Languages, tools &amp; CS stack</div>
        <div class="cmd-row"><span class="kw" data-cmd="projects">projects</span> — Apps &amp; software I've built</div>
        <div class="cmd-row"><span class="kw" data-cmd="education">education</span> — Degree &amp; academic focus</div>
        <div class="cmd-row"><span class="kw" data-cmd="resume">resume</span> — View / download my CV</div>
        <div class="cmd-row"><span class="kw" data-cmd="contact">contact</span> — Social links &amp; profiles</div>
        <div class="cmd-row"><span class="kw" data-cmd="message">message</span> — Send me a message directly</div>
        <div class="cmd-row"><span class="kw" data-cmd="location">location</span> — Where I'm based</div>
        <div class="cmd-row"><span class="kw" data-cmd="clear">clear</span> — Reset this chat</div>
      </div>
    `;
  }

  if (/(^|\b)(about|who are you|info|bio|site)(\b|$)/.test(text)) {
    return `
      <span class="section-label">About Me</span>
      I'm <strong>${escapeHtml(PROFILE.fullName)}</strong>, pursuing my undergraduate degree in Computer Science &amp; Engineering.<br><br>
      🎯 <strong>Current Focus:</strong> Java OOP, Full-Stack Web Development (Servlets, JDBC, MySQL), Data Structures, and problem solving.<br><br>
      🚀 <strong>Goals:</strong> Building real-world applications, contributing to open-source on GitHub, and growing as a software engineer.<br><br>
      <span style="color: var(--text-secondary); font-size: 0.82rem;">Built from scratch with HTML5, CSS3 &amp; vanilla JavaScript.</span>
    `;
  }

  if (/(^|\b)(skills?|tech|stack|languages?|tools?)(\b|$)/.test(text)) {
    const blocks = Object.entries(PROFILE.skills)
      .map(([category, items]) => `
        <span class="section-label">${escapeHtml(category)}</span>
        <div class="pill-group">
          ${items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
        </div>
      `)
      .join("");
    return `${blocks}<br><span style="font-size:0.84rem;">Want to see them in action? Tap <span class="kw" data-cmd="projects">'projects'</span>!</span>`;
  }

  if (/(^|\b)(projects?|work|apps?|portfolio)(\b|$)/.test(text)) {
    const cards = PROFILE.projects
      .map((p) => {
        const links = [];
        if (p.liveUrl) {
          links.push(`<a class="card-link" href="${escapeAttr(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`);
        }
        if (p.repoUrl) {
          links.push(`<a class="card-link" href="${escapeAttr(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>`);
        }
        return `
          <div class="mini-card">
            <div class="mini-card-head">
              <span class="mini-card-title">${escapeHtml(p.title)}</span>
              <span class="mini-badge">${escapeHtml(p.badge)}</span>
            </div>
            <p>${escapeHtml(p.description)}</p>
            <div class="mini-tech">
              ${p.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
            </div>
            ${links.length ? `<div class="mini-links">${links.join("")}</div>` : ""}
          </div>
        `;
      })
      .join("");
    return `Here are some of the projects I've built:<div class="project-stack">${cards}</div><div style="margin-top:10px; font-size:0.83rem;">See more on my <a class="card-link" href="https://github.com/dhanuzh-art" target="_blank" rel="noopener noreferrer">GitHub Profile ↗</a></div>`;
  }

  if (/(^|\b)(education|college|degree|study|studies|school)(\b|$)/.test(text)) {
    const entries = PROFILE.education
      .map((ed) => `
        <div class="mini-card">
          <div class="mini-card-head">
            <span class="mini-card-title">${escapeHtml(ed.degree)}</span>
            <span class="mini-badge">${escapeHtml(ed.year)}</span>
          </div>
          <p><strong>${escapeHtml(ed.institution)}</strong><br>${escapeHtml(ed.highlights)}</p>
        </div>
      `)
      .join("");
    return `<span class="section-label">Education</span><div class="project-stack">${entries}</div>`;
  }

  if (/(^|\b)(experience|exp|internship|job)(\b|$)/.test(text)) {
    return `
      <span class="section-label">Experience</span>
      I'm currently a Computer Science Engineering student focused on building real-world projects (like my deployed <span class="highlight-accent">Student Management System</span> using Java, Servlets, MySQL, Docker &amp; Railway) and open to internships &amp; collaborative opportunities! 🚀<br><br>
      Tap <span class="kw" data-cmd="message">'message'</span> to reach out directly.
    `;
  }

  if (/(^|\b)(resume|cv|pdf)(\b|$)/.test(text)) {
    const hasResume = Boolean(PROFILE.resume.url);
    return `
      <div class="resume-card">
        <div class="resume-preview">
          <div class="pdf-badge">PDF</div>
          <span style="font-size:0.78rem; color: var(--text-secondary);">
            ${hasResume ? "Ready to download" : "Resume PDF will be added soon"}
          </span>
        </div>
        <div class="resume-footer">
          <div class="resume-info">
            <strong>${escapeHtml(PROFILE.resume.fileName)}</strong>
            <span>${hasResume ? "PDF Document" : "Add link in script.js"}</span>
          </div>
          ${
            hasResume
              ? `<a class="download-btn" href="${escapeAttr(PROFILE.resume.url)}" download="${escapeAttr(PROFILE.resume.fileName)}">Download ↓</a>`
              : `<button type="button" class="download-btn" data-cmd="message">Request CV</button>`
          }
        </div>
      </div>
    `;
  }

  if (/(^|\b)(contact|socials?|links?|connect|github|linkedin|email|phone|whatsapp|instagram)(\b|$)/.test(text)) {
    const activeSocials = PROFILE.socials.filter((s) => Boolean(s.href));
    if (activeSocials.length === 0) {
      return `
        <span class="section-label">Connect With Me</span>
        My social links aren't added yet — update the <code>socials</code> array in <code>script.js</code> anytime!<br><br>
        Meanwhile, you can send me a message right inside this chat — tap <span class="kw" data-cmd="message">'message'</span>! ✉️
      `;
    }
    return `
      <span class="section-label">Connect With Me</span>
      <div class="social-grid">
        ${activeSocials
          .map((s) => {
            const isExternal = s.href.startsWith("http");
            const attrs = isExternal ? ` target="_blank" rel="noopener noreferrer"` : "";
            return `
              <a class="social-tile" href="${escapeAttr(s.href)}"${attrs}>
                ${getSocialIcon(s.type)}
                <span>${escapeHtml(s.label)}</span>
              </a>
            `;
          })
          .join("")}
      </div>
      <div style="margin-top:8px; font-size:0.83rem;">Or send a quick note right here: <span class="kw" data-cmd="message">'message'</span></div>
    `;
  }

  if (/(^|\b)(message|msg|hire|mail|send message|dm)(\b|$)/.test(text)) {
    return `
      <span class="section-label">Send Me a Message</span>
      Drop your details below and it'll go straight to my inbox:
      <form class="chat-form-card" data-inline-contact="true">
        <input type="text" name="name" placeholder="Your name" required />
        <input type="email" name="email" placeholder="Your email" required />
        <textarea name="message" rows="3" placeholder="Hi Dhanush! Let's connect..." required></textarea>
        <button type="submit">Send Message ✈</button>
        <div class="inline-form-status" aria-live="polite"></div>
      </form>
    `;
  }

  if (/(^|\b)(location|address|city|where|place)(\b|$)/.test(text)) {
    if (!PROFILE.location.city && !PROFILE.location.mapEmbedUrl) {
      return `
        <span class="section-label">Location</span>
        Location not added yet — update <code>PROFILE.location</code> in <code>script.js</code> to display your city and Google Map preview! 📍
      `;
    }
    return `
      <span class="section-label">Location</span>
      ${
        PROFILE.location.mapEmbedUrl
          ? `<iframe src="${escapeAttr(PROFILE.location.mapEmbedUrl)}" width="100%" height="180" style="border:0; border-radius:8px; margin:6px 0;" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Location map"></iframe>`
          : ""
      }
      <div>📍 ${escapeHtml(PROFILE.location.city)}</div>
    `;
  }

  if (/^(hi|hello|hey|hlo|vanakkam|namaste|good morning|good evening|good afternoon)\b/.test(text)) {
    return `Hey! Welcome to my portfolio chat 😊<br>Type <span class="kw" data-cmd="help">'help'</span> to see everything you can explore — or tap a quick chip below!`;
  }

  if (/(thank|thanks|thx|nandri|awesome|cool|nice|great)/.test(text)) {
    return `You're welcome! Happy you dropped by 🙌<br>Feel free to <span class="kw" data-cmd="message">send me a message</span> anytime.`;
  }

  if (/(bye|goodbye|see ya|cya)/.test(text)) {
    return `See you around! Thanks for visiting my portfolio 👋`;
  }

  return `I didn't quite catch that 😅<br>Try typing <span class="kw" data-cmd="help">'help'</span> or tap one of the quick reply chips below!`;
}

/* ==========================================================
   In-Chat Contact Form Submission (Web3Forms)
   ========================================================== */
async function handleInlineContactSubmit(e) {
  const form = e.target;
  if (!form.matches("[data-inline-contact]")) return;
  e.preventDefault();

  const btn = form.querySelector("button[type='submit']");
  const statusEl = form.querySelector(".inline-form-status");
  btn.disabled = true;
  btn.textContent = "Sending...";
  statusEl.className = "inline-form-status";
  statusEl.textContent = "";

  const formData = new FormData(form);
  formData.append("access_key", PROFILE.web3formsKey);
  formData.append("subject", "New message from WhatsApp-Style Portfolio!");
  formData.append("from_name", "Portfolio Visitor");

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });
    const data = await res.json();
    if (res.ok && data.success) {
      statusEl.classList.add("ok");
      statusEl.textContent = "Message sent successfully! I'll get back to you soon.";
      form.reset();
      playTickSound("received");
    } else {
      throw new Error(data.message || "Could not send message.");
    }
  } catch (err) {
    statusEl.classList.add("err");
    statusEl.textContent = "Couldn't send right now. Please try again later.";
  } finally {
    btn.disabled = false;
    btn.textContent = "Send Message ✈";
    scrollToBottom();
  }
}

/* ==========================================================
   Utilities & Icons
   ========================================================== */
function setLastSeen() {
  if (statusText.classList.contains("is-typing")) return;
  statusText.textContent = `last seen today at ${formatTime(new Date())}`;
}

function formatTime(date) {
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${ampm}`;
}

function scrollToBottom() {
  requestAnimationFrame(() => {
    chatBody.scrollTop = chatBody.scrollHeight;
  });
}

function playTickSound(type) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    const now = audioCtx.currentTime;
    if (type === "sent") {
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } else {
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.07);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    }
  } catch (_) {
    // Ignore audio errors on restricted devices
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}

const DOUBLE_TICK_SVG = `<svg viewBox="0 0 18 11" width="16" height="10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6l3.5 3.5L11 2"/><path d="M6.5 6L10 9.5 16.5 2"/></svg>`;

function getSocialIcon(type) {
  const icons = {
    github: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.67 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.4-2.69 5.37-5.25 5.66.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-.98 1.83-2 3.77-2 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21h-4V9z"/></svg>`,
    email: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.86 19.86 0 0 1 3.1 5.18 2 2 0 0 1 5.11 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.61a2 2 0 0 1-.45 2.11L9 10.7a16 16 0 0 0 4.3 4.3l1.26-1.28a2 2 0 0 1 2.11-.45c.84.29 1.71.5 2.61.62A2 2 0 0 1 22 16.92z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.04 2a9.94 9.94 0 0 0-8.52 15.08L2 22l5.06-1.49A9.95 9.95 0 1 0 12.04 2zm5.82 14.07c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11a16.5 16.5 0 0 1-1.64-.61c-2.88-1.24-4.76-4.14-4.9-4.33-.15-.19-1.17-1.56-1.17-2.97s.74-2.1 1-2.39c.27-.29.58-.36.77-.36h.55c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`
  };
  return icons[type] || "";
}
