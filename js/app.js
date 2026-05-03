const randomMovies = [
  "Oppenheimer",
  "Interstellar",
  "Inception",
  "Dune",
  "The Batman",
  "Avatar",
  "Soul",
  "Joker"
];

function spinRoulette() {
  const result = document.querySelector("#rouletteResult");
  const wheel = document.querySelector("#rouletteWheel");
  if (!result || !wheel) return;

  wheel.animate(
    [
      { transform: "rotate(0deg)" },
      { transform: "rotate(1080deg)" }
    ],
    {
      duration: 1100,
      easing: "cubic-bezier(.2,.8,.2,1)"
    }
  );

  setTimeout(() => {
    const movie = randomMovies[Math.floor(Math.random() * randomMovies.length)];
    result.textContent = movie;
    const modalElement = document.querySelector("#rouletteModal");
    if (modalElement && window.bootstrap) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }, 1150);
}

function matchAction(type) {
  const alertBox = document.querySelector("#matchAlert");
  if (!alertBox) return;

  if (type === "yes") {
    alertBox.className = "alert alert-success mt-3";
    alertBox.textContent = "¡Match confirmado! La película se agregó a tu lista.";
  } else {
    alertBox.className = "alert alert-danger mt-3";
    alertBox.textContent = "Película descartada. Puedes probar con otra recomendación.";
  }
}

function fakeSearch() {
  const input = document.querySelector("#searchInput");
  const label = document.querySelector("#searchLabel");
  if (!input || !label) return;
  const value = input.value.trim();
  label.textContent = value ? `Resultados para: "${value}"` : "Películas recomendadas";
}
