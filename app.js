document.addEventListener("DOMContentLoaded", () => {
  //Conectar swipe con Modal
  document.querySelectorAll(".swiper-slide").forEach((slide) => {
    slide.addEventListener("click", () => {
      const id = slide.dataset.project;
      openProject(id); // ← usa la función que ya tienes para abrir el modal
    });
  });

  // --- FORMULARIO (EMAILJS) ---
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      emailjs.sendForm("service_c27xeef", "template_pnj6vhr", this).then(
        () => {
          document.getElementById("formMessage").textContent =
            "✅ ¡Tu mensaje fue enviado con éxito!";
          this.reset();
        },
        (error) => {
          document.getElementById("formMessage").textContent =
            "❌ Error al enviar el mensaje. Intenta de nuevo.";
          console.error("Error:", error);
        }
      );
    });
  }

  // --- MODAL PORTFOLIO ---
  const projects = {
    1: {
      title: "Fonoteca",
      tech: "HTML, CSS, JS",
      description:
        "El desarrollo de la Fonoteca Bicentenario permite albergar miles de audios que preservan la memoria histórica. El objetivo es dar a conocer ",
      images: [
        "assets/trabajo fonoteca1.webp",
        "assets/trabajo fonoteca2.webp",
        "assets/trabajo fonoteca3.webp",
        "assets/trabajo fonoteca4.webp",
      ],
      embed:
        "https://xd.adobe.com/embed/0dd41eb8-0ebd-4a14-8200-c250e43f6a7f-5887/",
    },
    2: {
      title: "Oriunda",
      tech: "WordPress, WPBakery, Google Analytics",
      description: "Sitio web para marca Oriunda.",
      images: [
        "assets/oriunda1.webp",
        "assets/oriunda2.webp",
        "assets/oriunda3.webp",
        "assets/oriunda4.webp",
      ],
    },
    3: {
      title: "PEB",
      tech: "Adobe XD, UX/UI",
      description: "Diseño UX/UI para el portal educativo PEB.",
      images: ["assets/peb2.webp", "assets/peb3.webp", "assets/peb4.webp"],
      embed:
        "https://xd.adobe.com/embed/7b0e5841-22a1-4681-a1a7-a3c0f3e0ae41-2e5d/",
    },
    4: {
      title: "Ilustraciones PEB",
      tech: "Adobe Fresco, Photoshop",
      description: "Serie de ilustraciones para el proyecto PEB.",
      images: [
        "assets/ilustracionespeb1.webp",
        "assets/ilustracionespeb2.webp",
        "assets/ilustracionespeb3.webp",
      ],
    },
    5: {
      title: "Fotografiando al Perú",
      tech: "Adobe XD, UX/UI",
      description: "Portal de fotografía cultural.",
      images: ["assets/trabajo fotografiando al peru.png"],
      embed:
        "https://xd.adobe.com/embed/a8def9d7-25b1-47ce-9b53-4faf0fee1e48-fd8d/",
    },
  };

  // --- MODAL PORTFOLIO CORREGIDO ---
  const modal = document.getElementById("portfolioModal");
  const modalTitle = document.getElementById("modal-title");
  const modalTech = document.getElementById("modal-tech");
  const modalDesc = document.getElementById("modal-description");
  const modalGallery = document.getElementById("modal-gallery");

  let currentProjectId = null;

  function openProject(id) {
    const project = projects[id];
    if (!project) return;

    currentProjectId = parseInt(id, 10);

    modalTitle.textContent = project.title;
    modalTech.textContent = project.tech;
    modalDesc.textContent = project.description;

    modalGallery.innerHTML = "";

    // Insertar embed si existe
    if (project.embed) {
      const slide = document.createElement("div");
      slide.classList.add("swiper-slide");
      slide.innerHTML = `
      <iframe src="${project.embed}" width="100%" height="600" style="border:none; border-radius:8px;" allowfullscreen></iframe>
    `;
      modalGallery.appendChild(slide);
    }

    // Insertar imágenes
    project.images.forEach((img) => {
      const slide = document.createElement("div");
      slide.classList.add("swiper-slide");
      slide.innerHTML = `<img src="${img}" alt="${project.title}">`;
      modalGallery.appendChild(slide);
    });

    // Swiper
    if (window.modalSwiper) {
      window.modalSwiper.update();
    } else {
      window.modalSwiper = new Swiper(".modalSwiper", {
        loop: true,
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
      });
    }

    // 🔥 Actualizar previews dinámicamente
    const currentIndex = projectIds.indexOf(currentProjectId);
    const prevIndex =
      (currentIndex - 1 + projectIds.length) % projectIds.length;
    const nextIndex = (currentIndex + 1) % projectIds.length;

    document.getElementById("preview-prev").src =
      projects[prevIndex + 1].images[0];
    document.getElementById("preview-next").src =
      projects[nextIndex + 1].images[0];

    modal.classList.add("show");
  }

  // Cerrar modal
  document.getElementById("btnVolver").addEventListener("click", () => {
    modal.classList.remove("show");
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("show");
  });

  const nextBtn = modal.querySelector(".modal-next");
  const prevBtn = modal.querySelector(".modal-prev");

  const projectIds = Object.keys(projects)
    .map(Number)
    .sort((a, b) => a - b);

  nextBtn.addEventListener("click", () => {
    const currentIndex = projectIds.indexOf(currentProjectId);
    const nextIndex = (currentIndex + 1) % projectIds.length;
    openProject(projectIds[nextIndex]);
  });

  prevBtn.addEventListener("click", () => {
    const currentIndex = projectIds.indexOf(currentProjectId);
    const prevIndex =
      (currentIndex - 1 + projectIds.length) % projectIds.length;
    openProject(projectIds[prevIndex]);
  });
});
