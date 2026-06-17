/* ===== Механик 64 — interactions ===== */
(function () {
  'use strict';

  /* ---- Current year in footer ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Header shadow on scroll ---- */
  var header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 10) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function closeMenu() {
    nav.classList.remove('open');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  /* ---- Reveal on scroll ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Car brands & models ---- */
  var CARS = {
    'Lada (ВАЗ)': ['Granta', 'Vesta', 'Largus', 'XRAY', 'Niva', '2107', '2110', '2114', 'Priora', 'Kalina'],
    'Kia': ['Rio', 'Cerato', 'Sportage', 'Ceed', 'Optima', 'Sorento', 'Soul', 'Picanto'],
    'Hyundai': ['Solaris', 'Creta', 'Elantra', 'Tucson', 'Santa Fe', 'Accent', 'i30', 'Getz'],
    'Toyota': ['Camry', 'Corolla', 'RAV4', 'Land Cruiser', 'Highlander', 'Avensis', 'Yaris', 'Prado'],
    'Volkswagen': ['Polo', 'Passat', 'Tiguan', 'Golf', 'Jetta', 'Touareg', 'Caddy', 'Transporter'],
    'Renault': ['Logan', 'Sandero', 'Duster', 'Kaptur', 'Megane', 'Fluence', 'Arkana', 'Laguna'],
    'Nissan': ['Almera', 'Qashqai', 'X-Trail', 'Juke', 'Note', 'Teana', 'Murano', 'Terrano'],
    'Skoda': ['Octavia', 'Rapid', 'Kodiaq', 'Fabia', 'Superb', 'Yeti', 'Karoq'],
    'Ford': ['Focus', 'Mondeo', 'Kuga', 'Fiesta', 'Explorer', 'EcoSport', 'Transit'],
    'Chevrolet': ['Cruze', 'Aveo', 'Lacetti', 'Niva', 'Captiva', 'Cobalt', 'Lanos'],
    'Mercedes-Benz': ['C-Class', 'E-Class', 'S-Class', 'GLC', 'GLE', 'A-Class', 'Vito', 'Sprinter'],
    'BMW': ['3 series', '5 series', 'X5', 'X3', '7 series', 'X1', '1 series', 'X6'],
    'Audi': ['A4', 'A6', 'Q5', 'Q7', 'A3', 'A5', 'Q3', 'A8'],
    'Mazda': ['3', '6', 'CX-5', 'CX-7', 'CX-9', '2', 'MX-5'],
    'Mitsubishi': ['Lancer', 'Outlander', 'ASX', 'Pajero', 'Eclipse Cross', 'L200'],
    'Honda': ['Civic', 'CR-V', 'Accord', 'Pilot', 'Fit', 'HR-V'],
    'Opel': ['Astra', 'Insignia', 'Corsa', 'Zafira', 'Mokka', 'Vectra'],
    'Geely': ['Coolray', 'Atlas', 'Tugella', 'Emgrand', 'Monjaro'],
    'Chery': ['Tiggo 4', 'Tiggo 7 Pro', 'Tiggo 8', 'Arrizo 8'],
    'Haval': ['Jolion', 'F7', 'F7x', 'Dargo', 'H9'],
    'Daewoo': ['Nexia', 'Matiz', 'Gentra'],
    'Другая марка': []
  };

  var brandInput = document.getElementById('brand');
  var brandList = document.getElementById('brandList');
  var modelInput = document.getElementById('model');
  var modelList = document.getElementById('modelList');

  /* fill brands */
  Object.keys(CARS).forEach(function (brand) {
    var opt = document.createElement('option');
    opt.value = brand;
    brandList.appendChild(opt);
  });

  /* update models when brand changes */
  function updateModels() {
    var brand = brandInput.value.trim();
    var models = CARS[brand];
    modelList.innerHTML = '';
    if (models && models.length) {
      models.forEach(function (m) {
        var opt = document.createElement('option');
        opt.value = m;
        modelList.appendChild(opt);
      });
      modelInput.placeholder = 'Выберите или введите модель';
    } else {
      modelInput.placeholder = 'Введите модель';
    }
  }
  brandInput.addEventListener('input', updateModels);
  brandInput.addEventListener('change', updateModels);

  /* ---- Prefill service from cards ---- */
  var serviceSelect = document.getElementById('service');
  document.querySelectorAll('.service__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-service');
      if (!name) return;
      for (var i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value === name || serviceSelect.options[i].text === name) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    });
  });

  /* ---- Phone mask (lightweight) ---- */
  var phone = document.getElementById('phone');
  phone.addEventListener('input', function () {
    var d = phone.value.replace(/\D/g, '');
    if (d.startsWith('8')) d = '7' + d.slice(1);
    if (!d.startsWith('7')) d = '7' + d;
    d = d.slice(0, 11);
    var out = '+7';
    if (d.length > 1) out += ' (' + d.slice(1, 4);
    if (d.length >= 4) out += ') ' + d.slice(4, 7);
    if (d.length >= 7) out += '-' + d.slice(7, 9);
    if (d.length >= 9) out += '-' + d.slice(9, 11);
    phone.value = out;
  });

  /* ---- Form submit (stub) ---- */
  var form = document.getElementById('bookingForm');
  var success = document.getElementById('formSuccess');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('name');
    var valid = true;

    [name, phone].forEach(function (field) {
      if (!field.value.trim()) {
        field.classList.add('invalid');
        valid = false;
      } else {
        field.classList.remove('invalid');
      }
    });
    if (phone.value.replace(/\D/g, '').length < 11) {
      phone.classList.add('invalid');
      valid = false;
    }
    if (!valid) return;

    /* --- stub: collect data, no real sending --- */
    var data = {
      name: name.value.trim(),
      phone: phone.value.trim(),
      email: document.getElementById('email').value.trim(),
      brand: brandInput.value.trim(),
      model: modelInput.value.trim(),
      service: serviceSelect.value,
      comment: document.getElementById('comment').value.trim()
    };
    console.log('Заявка (заглушка):', data);

    form.querySelectorAll('.form__row, .form__field, .btn--block, .form__note').forEach(function (el) {
      el.style.display = 'none';
    });
    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* clear invalid state on input */
  form.querySelectorAll('input').forEach(function (input) {
    input.addEventListener('input', function () { input.classList.remove('invalid'); });
  });
})();
