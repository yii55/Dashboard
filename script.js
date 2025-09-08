// ========== BUSCADOR ==========
document
  .getElementById("searchInput")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      const query = e.target.value.trim();
      if (query) {
        window.open(
          `https://www.google.com/search?q=${encodeURIComponent(query)}`,
          "_blank"
        );
      }
    }
  });

// ========== RELOJ Y FECHA ==========
function updateClock() {
  const now = new Date();
  let hours = now.getHours().toString().padStart(2, "0");
  let minutes = now.getMinutes().toString().padStart(2, "0");
  let seconds = now.getSeconds().toString().padStart(2, "0");
  document.getElementById(
    "clock"
  ).textContent = `${hours}:${minutes}:${seconds}`;

  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedDate = now.toLocaleDateString("es-AR", options);
  document.getElementById("date").textContent = formattedDate;
}
setInterval(updateClock, 1000);
updateClock();

// ========== PELÍCULAS DE TMDB ==========
const apiKey = ""; // Tu API Key

function fetchMovie(endpoint, elementId, titleId) {
  fetch(
    `https://api.themoviedb.org/3/${endpoint}?api_key=${apiKey}&language=es-ES&page=1`
  )
    .then((res) => res.json())
    .then((data) => {
      const randomIndex = Math.floor(Math.random() * data.results.length);
      const movie = data.results[randomIndex];
      const title = movie.title || movie.name;
      const imagePath = movie.backdrop_path || movie.poster_path;
      const imageUrl = `https://image.tmdb.org/t/p/w500${imagePath}`;

      document.getElementById(
        elementId
      ).style.backgroundImage = `url('${imageUrl}')`;
      document.getElementById(titleId).textContent = title;
    })
    .catch((err) => {
      console.error(err);
      document.getElementById(titleId).textContent = "Error";
    });
}

fetchMovie("movie/popular", "popularMovie", "popularTitle");
fetchMovie("movie/top_rated", "topRatedMovie", "topRatedTitle");
fetchMovie("movie/now_playing", "nowPlayingMovie", "nowPlayingTitle");

// ========== CALENDARIO ==========
const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
let currentDate = new Date();

function renderCalendar(date) {
  calendar.innerHTML = "";
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthNames = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];
  monthYear.textContent = `${monthNames[month]} ${year}`;

  for (let i = 0; i < firstDay; i++) {
    calendar.innerHTML += `<div></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const isToday =
      day === new Date().getDate() &&
      month === new Date().getMonth() &&
      year === new Date().getFullYear();
    const div = document.createElement("div");
    div.textContent = day;
    if (isToday) div.classList.add("today");
    calendar.appendChild(div);
  }
}

prev.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar(currentDate);
});

next.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar(currentDate);
});

renderCalendar(currentDate);

// ========== CRIPTOMONEDAS (COINGECKO API) ==========
let precioAnterior = { bitcoin: null, ethereum: null };

function actualizarPrecios() {
  fetch(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd"
  )
    .then((res) => res.json())
    .then((data) => {
      actualizarMoneda("btc", data.bitcoin.usd, "bitcoin");
      actualizarMoneda("eth", data.ethereum.usd, "ethereum");
    })
    .catch(() => {
      document.getElementById("btc").textContent = "Error";
      document.getElementById("eth").textContent = "Error";
    });
}

function actualizarMoneda(id, nuevoPrecio, moneda) {
  const elemento = document.getElementById(id);
  const precioAnteriorValor = precioAnterior[moneda];

  let clase = "same";

  if (precioAnteriorValor !== null) {
    if (nuevoPrecio > precioAnteriorValor) {
      clase = "up";
    } else if (nuevoPrecio < precioAnteriorValor) {
      clase = "down";
    }
  }

  elemento.className = clase;
  elemento.innerHTML = `<span class="dolar">$</span>${nuevoPrecio}`;

  precioAnterior[moneda] = nuevoPrecio;
}

actualizarPrecios();
setInterval(actualizarPrecios, 60000);

// ========== cargar fondo ==========


const bgInput = document.getElementById('bgInput');


document.getElementById('bgLink').addEventListener('click', function (e) {
  e.preventDefault(); // evita que el <a> recargue o salte
  bgInput.click(); // dispara el input
});

// Escuchar cuando el usuario elige una imagen
bgInput.addEventListener('change', function (e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (event) {
    const base64 = event.target.result;

    // Guardar en localStorage
    localStorage.setItem('bgImage', base64);

    // Aplicar como fondo inmediatamente
    document.body.style.backgroundImage = `url(${base64})`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundRepeat = 'no-repeat';
  };

  reader.readAsDataURL(file); // convierte imagen a base64
});

// Al cargar la página, aplicar la imagen si existe
window.addEventListener('load', () => {
  const savedImage = localStorage.getItem('bgImage');
  if (savedImage) {
    document.body.style.backgroundImage = `url(${savedImage})`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundRepeat = 'no-repeat';
  }
});
