// --- НАСТРОЙКИ TELEGRAM БОТА ---
const BOT_TOKEN = '9213542368:AAEE1H2U4fJe6jPs3lQdSd350sKx2A1Cmhs';
const CHAT_ID = '1393195968';

// --- СЛАЙДЕР С ТОЧКАМИ И АВТОПРОКРУТКОЙ ---
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const dotsContainer = document.querySelector('.slider-dots');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;
let autoSlideTimer;

// Создаем точки по количеству фотографий
slides.forEach((_, index) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  if (index === 0) dot.classList.add('active');
  dot.addEventListener('click', () => {
    slideIndex = index;
    updateSlider();
    resetAutoSlide();
  });
  dotsContainer.appendChild(dot);
});

const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

prevButton.addEventListener('click', () => {
  showPreviousSlide();
  resetAutoSlide();
});

nextButton.addEventListener('click', () => {
  showNextSlide();
  resetAutoSlide();
});

function showPreviousSlide() {
  if (slideIndex > 0) {
    slideIndex--;
    updateSlider();
  }
}

function showNextSlide() {
  if (slideIndex < slideCount - 1) {
    slideIndex++;
  } else {
    slideIndex = 0; // На последнем слайде автопрокрутка вернет на 1-й
  }
  updateSlider();
}

function updateSlider() {
  // Показываем нужный слайд
  slides.forEach((slide, index) => {
    slide.style.display = index === slideIndex ? 'block' : 'none';
  });

  // Подсвечиваем активную точку
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === slideIndex);
  });

  // Скрываем стрелку назад на 1-м слайде и вперед на последнем
  prevButton.style.display = slideIndex === 0 ? 'none' : 'block';
  nextButton.style.display = slideIndex === slideCount - 1 ? 'none' : 'block';
}

// Автоматическое перелистывание каждые 5 секунд
function startAutoSlide() {
  autoSlideTimer = setInterval(showNextSlide, 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}

updateSlider();
startAutoSlide();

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

// --- МАТЕМАТИЧЕСКАЯ КАПЧА И ОТПРАВКА ЗАЯВКИ В TELEGRAM ---
let num1 = Math.floor(Math.random() * 10) + 1;
let num2 = Math.floor(Math.random() * 10) + 1;
let correctAnswer = num1 + num2;
document.getElementById('captchaTask').textContent = `${num1} + ${num2}`;

document.getElementById('contactForm').addEventListener('submit', async function(event) {
  event.preventDefault();

  const name = document.getElementById('userName').value.trim();
  const phone = document.getElementById('userPhone').value.trim();
  const message = document.getElementById('userMessage').value.trim() || 'Не указано';
  const userCaptcha = parseInt(document.getElementById('userCaptcha').value, 10);
  const statusBox = document.getElementById('formStatus');

  if (userCaptcha !== correctAnswer) {
    statusBox.style.color = '#ff4d4d';
    statusBox.textContent = 'Ошибка! Неверный ответ в примере.';
    return;
  }

  statusBox.style.color = '#ffaa00';
  statusBox.textContent = 'Отправка заявки...';

  const text = `🏋️‍♂️ Новая заявка с сайта IRON PULSE!\n\n👤 Имя: ${name}\n📞 Телефон: ${phone}\n📝 Тариф / вопрос: ${message}`;

  const tgApiUrl = 'https://' + 'api.telegram.org/bot' + BOT_TOKEN + '/sendMessage';

  try {
    const response = await fetch(tgApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text
      })
    });

    if (response.ok) {
      statusBox.style.color = '#4dff88';
      statusBox.textContent = `Спасибо, ${name}! Заявка отправлена, мы скоро свяжемся с вами.`;
      this.reset();
    } else {
      statusBox.style.color = '#ff4d4d';
      statusBox.textContent = 'Ошибка отправки в Telegram. Проверьте токен и Chat ID.';
    }
  } catch (error) {
    statusBox.style.color = '#ff4d4d';
    statusBox.textContent = 'Ошибка сети при отправке заявки.';
  }

  // Обновляем капчу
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
