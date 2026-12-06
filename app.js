// --- СЛАЙДЕР ---
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;

prevButton.addEventListener('click', showPreviousSlide);
nextButton.addEventListener('click', showNextSlide);

function showPreviousSlide() {
  if (slideIndex > 0) {
    slideIndex--;
    updateSlider();
  }
}

function showNextSlide() {
  if (slideIndex < slideCount - 1) {
    slideIndex++;
    updateSlider();
  }
}

function updateSlider() {
  // Показываем только текущий слайд
  slides.forEach((slide, index) => {
    slide.style.display = index === slideIndex ? 'block' : 'none';
  });

  // Скрываем кнопку "Назад", если это первый слайд
  prevButton.style.display = slideIndex === 0 ? 'none' : 'block';

  // Скрываем кнопку "Вперед", если это последний слайд
  nextButton.style.display = slideIndex === slideCount - 1 ? 'none' : 'block';
}

// Показываем первый слайд при загрузке
updateSlider();

// --- ПОЛНОЭКРАННЫЙ ПРОСМОТР ФОТО ---
function openFullscreenImage(element) {
  const fullscreenContainer = document.getElementById('fullscreen-container');
  const fullscreenImage = document.getElementById('fullscreen-image');
  fullscreenImage.src = element.src;
  fullscreenContainer.style.display = 'block';
}

function closeFullscreenImage() {
  document.getElementById('fullscreen-container').style.display = 'none';
}

// --- ВЫБОР ТАРИФА ИЗ КАРТОЧКИ ---
function selectPlan(planName) {
  const messageInput = document.getElementById('userMessage');
  messageInput.value = 'Хочу оформить: ' + planName;
  document.getElementById('section3').scrollIntoView({ behavior: 'smooth' });
  messageInput.focus();
}

// --- МАТЕМАТИЧЕСКАЯ КАПЧА И ОТПРАВКА ФОРМЫ ---
let num1 = Math.floor(Math.random() * 10) + 1;
let num2 = Math.floor(Math.random() * 10) + 1;
let correctAnswer = num1 + num2;
document.getElementById('captchaTask').textContent = `${num1} + ${num2}`;

document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Отменяем перезагрузку страницы

  const name = document.getElementById('userName').value.trim();
  const userCaptcha = parseInt(document.getElementById('userCaptcha').value, 10);
  const statusBox = document.getElementById('formStatus');

  if (userCaptcha !== correctAnswer) {
    statusBox.style.color = '#ff4d4d';
    statusBox.textContent = 'Ошибка! Неверный ответ в примере.';
    return;
  }

  statusBox.style.color = '#4dff88';
  statusBox.textContent = `Спасибо, ${name}! Ваша заявка принята. Мы перезвоним вам в течение 10 минут.`;
  
  // Очищаем форму и обновляем пример капчи
  this.reset();
  num1 = Math.floor(Math.random() * 10) + 1;
  num2 = Math.floor(Math.random() * 10) + 1;
  correctAnswer = num1 + num2;
  document.getElementById('captchaTask').textContent = `${num1} + ${num2}`;
});

// --- КНОПКА НАВЕРХ ---
const scrollBtn = document.getElementById('scrollToTopButton');

window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }
};

scrollBtn.addEventListener('click', function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
