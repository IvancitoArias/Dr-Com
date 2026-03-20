const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

/* cobertura */
const coverageZones = [
  "centro",
  "barrio norte",
  "san juan",
  "la esmeralda",
  "villa del parque",
  "altos de varela"
];

const coverageInput = document.getElementById("coverageInput");
const coverageButton = document.getElementById("coverageButton");
const coverageResult = document.getElementById("coverageResult");

function checkCoverage() {
  if (!coverageInput || !coverageResult) return;

  const value = coverageInput.value.trim().toLowerCase();

  if (!value) {
    coverageResult.className = "coverage-result";
    coverageResult.textContent = "Ingresá una zona, barrio o calle para consultar cobertura.";
    return;
  }

  const match = coverageZones.some((zone) => value.includes(zone));

  if (match) {
    coverageResult.className = "coverage-result ok";
    coverageResult.textContent = "¡Buenísimo! Esa zona figura con cobertura disponible.";
  } else {
    coverageResult.className = "coverage-result no";
    coverageResult.textContent = "Todavía no figura cobertura en esa zona. Podés dejarla cargada para futura expansión.";
  }
}

if (coverageButton && coverageInput) {
  coverageButton.addEventListener("click", checkCoverage);

  coverageInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") checkCoverage();
  });
}

/* animación de planes */
const revealPlans = document.querySelectorAll(".reveal-plan");

if (revealPlans.length) {
  const plansObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    {
      threshold: 0.2
    }
  );

  revealPlans.forEach((plan) => {
    plansObserver.observe(plan);
  });
}