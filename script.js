const toggle = document.getElementById("darkToggle");
const body = document.body;


if (localStorage.getItem("theme") === "light") {
  body.classList.add("light-mode");
  toggle.textContent = "🌞";
}


toggle.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  const isLight = body.classList.contains("light-mode");
  toggle.textContent = isLight ? "🌞" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});


const telInput = document.getElementById('telefone');
telInput.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\D/g, ''); 
  if (value.length > 13) value = value.slice(0, 13);
  if (value.length === 0) {
    e.target.value = '';
    return;
  }
  let formatted = '';
  if (value.length <= 2) {
    formatted = '+' + value;
} else if (value.length <= 4) {
    formatted = '+' + value.substring(0, 2) + ' (' + value.substring(2);
  } else if (value.length <= 9) {
    formatted = '+' + value.substring(0, 2) + ' (' + value.substring(2, 4) + ') ' + value.substring(4);
  } else if (value.length <= 13) {
    formatted = '+' + value.substring(0, 2) + ' (' + value.substring(2, 4) + ') ' + value.substring(4, 9) + '-' + value.substring(9);
  }
  e.target.value = formatted;
});


document.addEventListener("DOMContentLoaded", function() {

  AOS.init({
    duration: 1500,
    once: true,
    offset: 120
  });

  const typed = new Typed("#typed", {
    strings: [
      "Desenvolvedor Full Stack",
      "Criador de Soluções Digitais",
      "Apaixonado por Tecnologia"
    ],
    typeSpeed: 100,    
    backSpeed: 60,    
    backDelay: 1000, 
    loop: true         
  });
});