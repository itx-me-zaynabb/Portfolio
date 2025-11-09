// Wait for DOM content
document.addEventListener("DOMContentLoaded", function () {
  // Initialize Typed.js if available
  if (window.Typed) {
    new Typed("#element", {
      strings: [
        "Frontend Developer",
        "JavaScript Developer",
        "React.js Developer",
      ],
      typeSpeed: 50,
      backSpeed: 25,
      backDelay: 1400,
      loop: true,
    });
  }

  // Small dataset for project modals
  const projects = {
    todo: {
      title: "Todo List",
      desc: "A minimal todo-list app with add/edit/delete and localStorage persistence — focused on clean UX and accessibility.",
      demo: "#",
    },
    music: {
      title: "Music Player",
      desc: "A simple browser music player supporting play/pause, next/prev and basic progress controls. Built with vanilla JS and HTML audio.",
      demo: "#",
    },
    weather: {
      title: "Weather App",
      desc: "A small app that fetches weather by city and shows current temperature and forecast. Uses a lightweight API and responsive layout.",
      demo: "#",
    },
    aurora: {
      title: "Aurora Notes",
      desc: "A notes app named 'Aurora Notes' — create, edit and save notes locally with a clean UI and keyboard shortcuts.",
      demo: "#",
    },
  };

  // Modal elements
  const backdrop = document.getElementById("modalBackdrop");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalDemo = document.getElementById("modalDemo");
  const modalClose = document.getElementById("modalClose");

  // Open modal with project data
  document.querySelectorAll(".project-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      const p = projects[key];
      modalTitle.textContent = p.title;
      modalDesc.textContent = p.desc;
      modalDemo.href = p.demo;
      modalDemo.textContent =
        p.demo === "#" ? "Demo (not hosted)" : "View Demo";
      backdrop.style.display = "flex";
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      modalClose.focus();
    });
  });

  // Close modal function
  function closeModal() {
    backdrop.style.display = "none";
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Accessibility: ensure download resumes gracefully if file absent (browser handles 404)
});
