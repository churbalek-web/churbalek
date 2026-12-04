// ---------- 1. Переключение светлой и тёмной темы ----------
var themeToggle = document.getElementById('themeToggle');
var root = document.documentElement;

function setTheme(theme) {
  root.setAttribute('data-bs-theme', theme);
  if (themeToggle) {
    themeToggle.innerHTML = theme === 'dark'
      ? '<i class="bi bi-sun"></i>'
      : '<i class="bi bi-moon-stars"></i>';
  }
  try {
    localStorage.setItem('theme', theme);   // запоминаем выбор
  } catch (e) {}
}

// при загрузке страницы берём сохранённую тему
var savedTheme = 'light';
try {
  savedTheme = localStorage.getItem('theme') || 'light';
} catch (e) {}
setTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', function () {
    var current = root.getAttribute('data-bs-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}

// ---------- 2. Фильтр мероприятий (страница events.html) ----------
var filterButtons = document.querySelectorAll('.js-filter');
var eventItems = document.querySelectorAll('.event-item');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    var filter = button.dataset.filter;

    filterButtons.forEach(function (b) {
      b.classList.remove('active');
    });
    button.classList.add('active');

    eventItems.forEach(function (item) {
      var show = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('d-none', !show);
    });
  });
});

// ---------- 3. Кнопка «Записаться» показывает уведомление ----------
function showToast(text) {
  var container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    document.body.appendChild(container);
  }

  var toast = document.createElement('div');
  toast.className = 'toast align-items-center text-bg-success border-0';
  toast.setAttribute('role', 'alert');
  toast.innerHTML =
    '<div class="d-flex">' +
    '<div class="toast-body"></div>' +
    '<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Закрыть"></button>' +
    '</div>';
  toast.querySelector('.toast-body').textContent = text;
  container.appendChild(toast);

  new bootstrap.Toast(toast, { delay: 3000 }).show();
  toast.addEventListener('hidden.bs.toast', function () {
    toast.remove();
  });
}

document.querySelectorAll('.js-register').forEach(function (button) {
  button.addEventListener('click', function () {
    showToast('Вы записаны: ' + button.dataset.title);
    button.textContent = 'Вы записаны';
    button.classList.remove('btn-primary');
    button.classList.add('btn-success');
    button.disabled = true;
  });
});

// ---------- 4. Проверка формы обратной связи (contacts.html) ----------
var contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();   // страница не перезагружается
    var success = document.getElementById('formSuccess');

    if (!contactForm.checkValidity()) {
      contactForm.classList.add('was-validated');   // показываем ошибки
      success.classList.add('d-none');
      return;
    }

    success.classList.remove('d-none');
    contactForm.reset();
    contactForm.classList.remove('was-validated');
  });
}
