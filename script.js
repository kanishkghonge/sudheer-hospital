// Language Toggle Functionality
let currentLang = 'en';

function translatePage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  
  const elements = document.querySelectorAll('[data-translate]');
  elements.forEach(element => {
    const key = element.getAttribute('data-translate');
    if (translations[lang] && translations[lang][key]) {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.placeholder = translations[lang][key];
      } else {
        element.textContent = translations[lang][key];
      }
    }
  });
}

document.getElementById('langToggle').addEventListener('click', () => {
  const newLang = currentLang === 'en' ? 'te' : 'en';
  translatePage(newLang);
});

// Header Scroll Effect
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const nav = document.querySelector('.nav');

mobileMenuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
  mobileMenuToggle.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
    mobileMenuToggle.classList.remove('active');
  });
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = header.offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Intersection Observer for Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Health Info Cards - Expandable Content
document.querySelectorAll('.health-card').forEach(card => {
  const readMoreBtn = card.querySelector('.read-more');
  
  readMoreBtn.addEventListener('click', () => {
    const isExpanded = card.getAttribute('data-expanded') === 'true';
    card.setAttribute('data-expanded', !isExpanded);
    readMoreBtn.textContent = !isExpanded ? 
      (currentLang === 'en' ? 'Show Less' : 'తక్కువ చూపించు') : 
      (currentLang === 'en' ? 'Read More' : 'మరింత చదవండి');
  });
});

// Testimonials Slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');
const dotsContainer = document.getElementById('sliderDots');

// Create dots
testimonials.forEach((_, index) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (index === 0) dot.classList.add('active');
  dot.addEventListener('click', () => showTestimonial(index));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
  testimonials.forEach(card => card.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  
  testimonials[index].classList.add('active');
  dots[index].classList.add('active');
  currentTestimonial = index;
}

prevBtn.addEventListener('click', () => {
  currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  showTestimonial(currentTestimonial);
});

nextBtn.addEventListener('click', () => {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
});

// Auto-play testimonials
setInterval(() => {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}, 5000);

// Appointment Form
const appointmentForm = document.getElementById('appointmentForm');
const formSteps = document.querySelectorAll('.form-step');
const progressSteps = document.querySelectorAll('.progress-step');
let currentStep = 1;

const appointmentData = {
  doctor: '',
  date: '',
  time: '',
  name: '',
  phone: '',
  email: '',
  reason: ''
};

// Set minimum date to today
const dateInput = document.getElementById('appointmentDate');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

function showStep(step) {
  formSteps.forEach(s => s.classList.remove('active'));
  progressSteps.forEach(s => s.classList.remove('active'));
  
  formSteps[step - 1].classList.add('active');
  for (let i = 0; i < step; i++) {
    progressSteps[i].classList.add('active');
  }
  
  currentStep = step;
  
  if (step === 5) {
    showSummary();
  }
}

function showSummary() {
  const summary = document.getElementById('appointmentSummary');
  const doctorNames = {
    'dheeraj': currentLang === 'en' ? 'Dr. J. V. V. N. Dheeraj' : 'డాక్టర్ జె. వి. వి. ఎన్. ధీరజ్',
    'nagamanikyam': currentLang === 'en' ? 'Dr. G. Nagamanikyam' : 'డాక్టర్ జి. నాగమణిక్యం',
    'general': currentLang === 'en' ? 'General Consultation' : 'సాధారణ సంప్రదింపు'
  };
  
  summary.innerHTML = `
    <p><strong>${currentLang === 'en' ? 'Doctor' : 'వైద్యుడు'}:</strong> ${doctorNames[appointmentData.doctor]}</p>
    <p><strong>${currentLang === 'en' ? 'Date' : 'తేదీ'}:</strong> ${appointmentData.date}</p>
    <p><strong>${currentLang === 'en' ? 'Time' : 'సమయం'}:</strong> ${appointmentData.time}</p>
    <p><strong>${currentLang === 'en' ? 'Name' : 'పేరు'}:</strong> ${appointmentData.name}</p>
    <p><strong>${currentLang === 'en' ? 'Phone' : 'ఫోన్'}:</strong> ${appointmentData.phone}</p>
    <p><strong>${currentLang === 'en' ? 'Email' : 'ఇమెయిల్'}:</strong> ${appointmentData.email}</p>
    <p><strong>${currentLang === 'en' ? 'Reason' : 'కారణం'}:</strong> ${appointmentData.reason}</p>
  `;
}

// Next button handlers
document.querySelectorAll('.next-step').forEach(btn => {
  btn.addEventListener('click', () => {
    if (validateStep(currentStep)) {
      saveStepData(currentStep);
      showStep(currentStep + 1);
    }
  });
});

// Previous button handlers
document.querySelectorAll('.prev-step').forEach(btn => {
  btn.addEventListener('click', () => {
    showStep(currentStep - 1);
  });
});

function validateStep(step) {
  let isValid = true;
  
  if (step === 1) {
    const selectedDoctor = document.querySelector('input[name="doctor"]:checked');
    if (!selectedDoctor) {
      alert(currentLang === 'en' ? 'Please select a doctor' : 'దయచేసి వైద్యుడిని ఎంచుకోండి');
      isValid = false;
    }
  }
  
  if (step === 2) {
    const date = dateInput.value;
    if (!date) {
      document.getElementById('dateError').textContent = currentLang === 'en' ? 'Please select a date' : 'దయచేసి తేదీని ఎంచుకోండి';
      document.getElementById('dateError').classList.add('show');
      isValid = false;
    } else if (new Date(date) < new Date(today)) {
      document.getElementById('dateError').textContent = currentLang === 'en' ? 'Please select a future date' : 'దయచేసి భవిష్యత్ తేదీని ఎంచుకోండి';
      document.getElementById('dateError').classList.add('show');
      isValid = false;
    } else {
      document.getElementById('dateError').classList.remove('show');
    }
  }
  
  if (step === 3) {
    const selectedTime = document.querySelector('input[name="time"]:checked');
    if (!selectedTime) {
      alert(currentLang === 'en' ? 'Please select a time' : 'దయచేసి సమయాన్ని ఎంచుకోండి');
      isValid = false;
    }
  }
  
  if (step === 4) {
    const name = document.getElementById('patientName').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    const email = document.getElementById('patientEmail').value.trim();
    const reason = document.getElementById('visitReason').value.trim();
    
    if (!name) {
      document.getElementById('nameError').textContent = currentLang === 'en' ? 'Name is required' : 'పేరు అవసరం';
      document.getElementById('nameError').classList.add('show');
      isValid = false;
    } else {
      document.getElementById('nameError').classList.remove('show');
    }
    
    if (!phone || !/^[0-9]{10}$/.test(phone)) {
      document.getElementById('phoneError').textContent = currentLang === 'en' ? 'Valid 10-digit phone number required' : 'చెల్లుబాటు అయ్యే 10-అంకెల ఫోన్ నంబర్ అవసరం';
      document.getElementById('phoneError').classList.add('show');
      isValid = false;
    } else {
      document.getElementById('phoneError').classList.remove('show');
    }
    
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('emailError').textContent = currentLang === 'en' ? 'Valid email required' : 'చెల్లుబాటు అయ్యే ఇమెయిల్ అవసరం';
      document.getElementById('emailError').classList.add('show');
      isValid = false;
    } else {
      document.getElementById('emailError').classList.remove('show');
    }
    
    if (!reason) {
      document.getElementById('reasonError').textContent = currentLang === 'en' ? 'Reason is required' : 'కారణం అవసరం';
      document.getElementById('reasonError').classList.add('show');
      isValid = false;
    } else {
      document.getElementById('reasonError').classList.remove('show');
    }
  }
  
  return isValid;
}

function saveStepData(step) {
  if (step === 1) {
    appointmentData.doctor = document.querySelector('input[name="doctor"]:checked').value;
  }
  if (step === 2) {
    appointmentData.date = dateInput.value;
  }
  if (step === 3) {
    appointmentData.time = document.querySelector('input[name="time"]:checked').value;
  }
  if (step === 4) {
    appointmentData.name = document.getElementById('patientName').value.trim();
    appointmentData.phone = document.getElementById('patientPhone').value.trim();
    appointmentData.email = document.getElementById('patientEmail').value.trim();
    appointmentData.reason = document.getElementById('visitReason').value.trim();
  }
}

// Form submission
appointmentForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Show loading
  appointmentForm.style.display = 'none';
  document.querySelector('.progress-indicator').style.display = 'none';
  document.getElementById('formLoading').classList.add('show');
  
  // Simulate API call
  setTimeout(() => {
    document.getElementById('formLoading').classList.remove('show');
    document.getElementById('formSuccess').classList.add('show');
    
    // Log appointment data (in real app, send to backend)
    console.log('Appointment booked:', appointmentData);
  }, 2000);
});

// Book another appointment
document.getElementById('bookAnother').addEventListener('click', () => {
  document.getElementById('formSuccess').classList.remove('show');
  appointmentForm.style.display = 'block';
  document.querySelector('.progress-indicator').style.display = 'flex';
  appointmentForm.reset();
  showStep(1);
});

// Retry booking
document.getElementById('retryBooking').addEventListener('click', () => {
  document.getElementById('formError').classList.remove('show');
  appointmentForm.style.display = 'block';
  document.querySelector('.progress-indicator').style.display = 'flex';
});

// WhatsApp Integration
const whatsappBtn = document.getElementById('whatsappBtn');
const whatsappChat = document.getElementById('whatsappChat');
const closeChat = document.getElementById('closeChat');
const sendWhatsapp = document.getElementById('sendWhatsapp');
const whatsappMessage = document.getElementById('whatsappMessage');

whatsappBtn.addEventListener('click', () => {
  whatsappChat.classList.toggle('show');
});

closeChat.addEventListener('click', () => {
  whatsappChat.classList.remove('show');
});

sendWhatsapp.addEventListener('click', () => {
  const message = whatsappMessage.value.trim();
  if (message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918571832920?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    whatsappChat.classList.remove('show');
  }
});

// Close WhatsApp chat when clicking outside
document.addEventListener('click', (e) => {
  if (!whatsappChat.contains(e.target) && !whatsappBtn.contains(e.target)) {
    whatsappChat.classList.remove('show');
  }
});

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  // Set initial language
  translatePage('en');
  
  // Show first section immediately
  document.querySelector('.hero').classList.add('visible');
});
