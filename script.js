/**
 * De WAVE Family Massage & Beauty Salon Karawang
 * Interactive App Logic - Vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // Global DOM Elements & State
  // ==========================================
  const state = {
    booking: {
      currentStep: 1,
      serviceId: 'massage1',
      serviceName: 'Wave Massage',
      servicePrice: 180000,
      therapistPref: 'any',
      roomType: 'vip',
      date: '',
      timeSlot: '',
      fullName: '',
      phone: '',
      notes: ''
    },
    reviews: [
      {
        name: 'Maya MSD',
        type: 'Local Guide',
        reviewsCount: 694,
        rating: 5,
        text: 'Pertama kali massage dan totok wajah di de Wave dan langsung cocok. Kayanya bakal langganan nih. Thanks yaa..'
      },
      {
        name: 'Novi septi rahadian',
        type: 'Pengunjung Setia',
        reviewsCount: 3,
        rating: 5,
        text: 'Tempat cozy nyaman banget wangii rapih, terapist super ramah pijatannya enak banget 🥹💆🏻 , pokoknya rating 100000/100 💕'
      },
      {
        name: 'Atika Nur Ayu',
        type: 'Pelanggan Baru',
        reviewsCount: 4,
        rating: 5,
        text: 'Ramah powl pelayanannya, tempat nyaman + bersih, pelayanan Oke bgt✨ jujur bakal balik lagi kesini.'
      }
    ],
    activeReviewIndex: 0,
    reviewSlideInterval: null
  };

  // ==========================================
  // Header Scroll & Active Links
  // ==========================================
  const header = document.getElementById('mainHeader');
  const sections = document.querySelectorAll('section, main > section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Scroll header background shrink
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll active nav highlight
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // Mobile Menu Navigation Toggle
  // ==========================================
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // ==========================================
  // Services Tabs Switcher
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');
      
      // Toggle tab active button
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Toggle tab content panel
      tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === `${tabId}TabContent`) {
          content.classList.add('active');
        }
      });
    });
  });

  // ==========================================
  // Multi-Step Booking Form Logic
  // ==========================================
  const appointmentForm = document.getElementById('appointmentForm');
  const stepContents = document.querySelectorAll('.booking-step-content');
  const stepIndicators = document.querySelectorAll('.step-indicator');
  const progressBar = document.getElementById('bookingProgressBar');
  
  const prevBtn = document.getElementById('prevStepBtn');
  const nextBtn = document.getElementById('nextStepBtn');

  // Step 1: Select Service Option Cards
  const serviceOptions = document.querySelectorAll('.booking-service-opt');
  serviceOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      serviceOptions.forEach(card => card.classList.remove('selected'));
      opt.classList.add('selected');
      
      // Update state
      state.booking.serviceId = opt.getAttribute('data-id');
      state.booking.serviceName = opt.getAttribute('data-name');
      state.booking.servicePrice = parseInt(opt.getAttribute('data-price'), 10);
    });
  });

  // Step 2: Date Setup (Default to tomorrow, min today, max +30 days)
  const bookingDateInput = document.getElementById('bookingDate');
  if (bookingDateInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formatDate = (d) => {
      const year = d.getFullYear();
      let month = '' + (d.getMonth() + 1);
      let day = '' + d.getDate();

      if (month.length < 2) month = '0' + month;
      if (day.length < 2) day = '0' + day;

      return [year, month, day].join('-');
    };

    bookingDateInput.min = formatDate(today);
    
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    bookingDateInput.max = formatDate(maxDate);
    
    // Default select tomorrow
    bookingDateInput.value = formatDate(tomorrow);
    state.booking.date = formatDate(tomorrow);

    bookingDateInput.addEventListener('change', (e) => {
      state.booking.date = e.target.value;
      // Re-enable and reset slots based on dates if dynamic, here we just refresh selection
      resetTimeSlots();
    });
  }

  // Time Slots selection
  const timeSlots = document.querySelectorAll('.time-slot');
  timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      timeSlots.forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      state.booking.timeSlot = slot.getAttribute('data-time');
    });
  });

  function resetTimeSlots() {
    timeSlots.forEach(s => s.classList.remove('selected'));
    state.booking.timeSlot = '';
  }

  // Handle Step changes
  function updateBookingSteps() {
    // Show/hide step contents
    stepContents.forEach(content => {
      content.classList.remove('active');
      if (parseInt(content.getAttribute('data-step'), 10) === state.booking.currentStep) {
        content.classList.add('active');
      }
    });

    // Update Progress indicators
    stepIndicators.forEach(indicator => {
      const step = parseInt(indicator.getAttribute('data-step'), 10);
      indicator.classList.remove('active', 'completed');
      
      if (step === state.booking.currentStep) {
        indicator.classList.add('active');
      } else if (step < state.booking.currentStep) {
        indicator.classList.add('completed');
      }
    });

    // Update Progress bar percentage
    const progressPercent = ((state.booking.currentStep - 1) / (stepIndicators.length - 1)) * 90;
    progressBar.style.width = `${progressPercent}%`;

    // Button states
    if (state.booking.currentStep === 1) {
      prevBtn.style.visibility = 'hidden';
      nextBtn.innerHTML = 'Lanjutkan <i class="fa-solid fa-arrow-right"></i>';
    } else if (state.booking.currentStep === 3) {
      prevBtn.style.visibility = 'visible';
      nextBtn.innerHTML = 'Konfirmasi Reservasi <i class="fa-solid fa-square-check"></i>';
      generateSummary();
    } else {
      prevBtn.style.visibility = 'visible';
      nextBtn.innerHTML = 'Lanjutkan <i class="fa-solid fa-arrow-right"></i>';
    }
  }

  // Generate Reservation Summary Card
  function generateSummary() {
    state.booking.therapistPref = document.getElementById('therapistGender').value;
    state.booking.roomType = document.getElementById('roomType').value;
    
    // Service details
    document.getElementById('summaryService').textContent = state.booking.serviceName;
    
    // Date & Time formatting
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateObj = new Date(state.booking.date);
    const dateFormatted = dateObj.toLocaleDateString('id-ID', options);
    document.getElementById('summarySchedule').textContent = `${dateFormatted} pada pukul ${state.booking.timeSlot || '-'}`;
    
    // Room & Therapist pref
    const roomTxt = state.booking.roomType === 'vip' ? 'VIP Room (Upgrade)' : 'Regular Room';
    const thMap = { any: 'Terapis Mana Saja', male: 'Terapis Pria', female: 'Terapis Wanita' };
    document.getElementById('summaryPreferences').textContent = `${roomTxt} / ${thMap[state.booking.therapistPref]}`;
    
    // Pricing
    const priceFormatted = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(state.booking.servicePrice);
    document.getElementById('summaryTotal').textContent = priceFormatted;
  }

  // Step Validation checks
  function validateStep(step) {
    if (step === 1) {
      if (!state.booking.serviceId) {
        alert('Silakan pilih salah satu layanan perawatan terlebih dahulu.');
        return false;
      }
      return true;
    }
    
    if (step === 2) {
      if (!state.booking.date) {
        alert('Silakan pilih tanggal kunjungan.');
        return false;
      }
      if (!state.booking.timeSlot) {
        alert('Silakan tentukan jam kunjungan yang tersedia.');
        return false;
      }
      return true;
    }
    
    if (step === 3) {
      const nameInput = document.getElementById('fullName');
      const phoneInput = document.getElementById('phoneNumber');
      
      if (!nameInput.value.trim()) {
        nameInput.classList.add('error');
        alert('Nama Lengkap harus diisi.');
        return false;
      }
      nameInput.classList.remove('error');

      if (!phoneInput.value.trim() || phoneInput.value.length < 9) {
        phoneInput.classList.add('error');
        alert('Nomor HP/WhatsApp yang valid harus diisi.');
        return false;
      }
      phoneInput.classList.remove('error');

      // Bind input values to state
      state.booking.fullName = nameInput.value.trim();
      state.booking.phone = phoneInput.value.trim();
      state.booking.notes = document.getElementById('notes').value.trim();
      return true;
    }
    return true;
  }

  nextBtn.addEventListener('click', () => {
    if (!validateStep(state.booking.currentStep)) return;

    if (state.booking.currentStep < 3) {
      state.booking.currentStep++;
      updateBookingSteps();
    } else {
      // Final confirmation
      handleBookingSubmit();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (state.booking.currentStep > 1) {
      state.booking.currentStep--;
      updateBookingSteps();
    }
  });

  // Final Confirmation Submit
  const bookingSuccessModal = document.getElementById('bookingSuccessModal');
  const closeBookingSuccessBtn = document.getElementById('closeBookingSuccessBtn');

  function handleBookingSubmit() {
    // Simulate booking save
    const ticketCode = 'DW-' + Math.floor(10000 + Math.random() * 90000);
    const bookingRecord = {
      code: ticketCode,
      ...state.booking,
      createdAt: new Date().toISOString()
    };

    // Save to LocalStorage
    const existingBookings = JSON.parse(localStorage.getItem('dewave_bookings') || '[]');
    existingBookings.push(bookingRecord);
    localStorage.setItem('dewave_bookings', JSON.stringify(existingBookings));

    // Populate Success Ticket DOM Elements
    document.getElementById('ticketCode').textContent = ticketCode;
    document.getElementById('ticketCustomerName').textContent = state.booking.fullName;
    document.getElementById('ticketServiceName').textContent = state.booking.serviceName;

    const dateObj = new Date(state.booking.date);
    const dateFormatted = dateObj.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    document.getElementById('ticketDateTime').textContent = `${dateFormatted} - ${state.booking.timeSlot}`;

    const roomTxt = state.booking.roomType === 'vip' ? 'VIP Room' : 'Regular Room';
    const thMap = { any: 'Siapa Saja', male: 'Pria', female: 'Wanita' };
    document.getElementById('ticketPreferences').textContent = `${roomTxt} / Terapis ${thMap[state.booking.therapistPref]}`;
    
    const priceFormatted = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(state.booking.servicePrice);
    document.getElementById('ticketTotalAmount').textContent = priceFormatted;

    // Show Success Modal
    bookingSuccessModal.classList.add('active');

    // Reset state & form
    appointmentForm.reset();
    state.booking.currentStep = 1;
    state.booking.fullName = '';
    state.booking.phone = '';
    state.booking.notes = '';
    resetTimeSlots();
    
    // Reset service selection card in step 1 back to default
    serviceOptions.forEach(card => card.classList.remove('selected'));
    const defaultCard = document.querySelector('.booking-service-opt[data-id="massage1"]');
    if (defaultCard) {
      defaultCard.classList.add('selected');
      state.booking.serviceId = 'massage1';
      state.booking.serviceName = 'Wave Massage (90m)';
      state.booking.servicePrice = 180000;
    }
    
    updateBookingSteps();
  }

  // Close modals
  if (closeBookingSuccessBtn) {
    closeBookingSuccessBtn.addEventListener('click', () => {
      bookingSuccessModal.classList.remove('active');
    });
  }

  // Ticket PDF / Print simulation
  const printTicketBtn = document.getElementById('printTicketBtn');
  if (printTicketBtn) {
    printTicketBtn.addEventListener('click', () => {
      const ticketContent = document.getElementById('ticketWrapper').outerHTML;
      const printWindow = window.open('', '_blank');
      
      printWindow.document.write(`
        <html>
        <head>
          <title>Tiket Reservasi De WAVE Karawang</title>
          <style>
            body { font-family: 'Outfit', sans-serif; padding: 40px; background-color: #f6f6f9; color: #121216; display: flex; justify-content: center; }
            .ticket-wrapper { background: #fff; width: 100%; max-width: 400px; padding: 30px; border-radius: 12px; border: 1px solid #e1e1e6; }
            .ticket-header { border-bottom: 1px dashed #d1d1d6; padding-bottom: 20px; margin-bottom: 20px; text-align: center; }
            .ticket-logo { font-size: 1.5rem; font-weight: 700; }
            .ticket-logo span { color: #9e815a; }
            .ticket-tag { font-size: 0.75rem; color: #636366; text-transform: uppercase; margin-top: 5px; }
            .ticket-code { font-size: 1.6rem; font-weight: 700; letter-spacing: 2px; color: #121216; margin-top: 10px; font-family: monospace; }
            .ticket-row { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 0.9rem; }
            .ticket-row.total { border-top: 1px dashed #d1d1d6; padding-top: 12px; margin-top: 12px; font-weight: 700; font-size: 1.05rem; }
            .ticket-label { color: #636366; }
            .ticket-val { color: #121216; font-weight: 600; }
            .ticket-footer-text { font-size: 0.75rem; color: #8e8e93; text-align: center; margin-top: 25px; border-top: 1px solid #f2f2f7; padding-top: 15px; }
          </style>
        </head>
        <body>
          ${ticketContent}
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
        </html>
      `);
      printWindow.document.close();
    });
  }

  // ==========================================
  // Testimonials & Reviews Slider
  // ==========================================
  const track = document.getElementById('testimonialsTrack');
  const prevReviewBtn = document.getElementById('prevSlideBtn');
  const nextReviewBtn = document.getElementById('nextSlideBtn');
  const sliderDotsContainer = document.getElementById('sliderDots');

  // Load reviews from local storage or set defaults
  function initReviews() {
    const storedReviews = localStorage.getItem('dewave_reviews');
    if (storedReviews) {
      state.reviews = JSON.parse(storedReviews);
    } else {
      localStorage.setItem('dewave_reviews', JSON.stringify(state.reviews));
    }
    
    renderReviews();
    setupSlider();
  }

  function renderReviews() {
    track.innerHTML = '';
    state.reviews.forEach((review, index) => {
      const slide = document.createElement('div');
      slide.className = 'testimonial-slide';
      slide.id = `testimonialSlide${index + 1}`;
      
      const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
      
      slide.innerHTML = `
        <div class="quote-icon"><i class="fa-solid fa-quote-left"></i></div>
        <div class="slide-stars">${stars}</div>
        <p class="slide-text">${review.text}</p>
        <div class="author-info">
          <div class="author-avatar">${review.name.charAt(0).toUpperCase()}</div>
          <div class="author-details">
            <h4>${review.name}</h4>
            <span>${review.type || 'Pengunjung'} · ${review.reviewsCount || 1} Reviews</span>
          </div>
        </div>
      `;
      track.appendChild(slide);
    });

    // Render dot indicators
    sliderDotsContainer.innerHTML = '';
    state.reviews.forEach((_, index) => {
      const dot = document.createElement('span');
      dot.className = index === 0 ? 'dot active' : 'dot';
      dot.setAttribute('data-index', index);
      
      dot.addEventListener('click', () => {
        state.activeReviewIndex = index;
        moveToReview(index);
        resetReviewTimer();
      });
      sliderDotsContainer.appendChild(dot);
    });
  }

  function moveToReview(index) {
    track.style.transform = `translateX(-${index * 100}%)`;
    
    // Update active dot
    const dots = sliderDotsContainer.querySelectorAll('.dot');
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[index]) {
      dots[index].classList.add('active');
    }
  }

  function nextReview() {
    state.activeReviewIndex = (state.activeReviewIndex + 1) % state.reviews.length;
    moveToReview(state.activeReviewIndex);
  }

  function prevReview() {
    state.activeReviewIndex = (state.activeReviewIndex - 1 + state.reviews.length) % state.reviews.length;
    moveToReview(state.activeReviewIndex);
  }

  function setupSlider() {
    if (nextReviewBtn) {
      nextReviewBtn.addEventListener('click', () => {
        nextReview();
        resetReviewTimer();
      });
    }

    if (prevReviewBtn) {
      prevReviewBtn.addEventListener('click', () => {
        prevReview();
        resetReviewTimer();
      });
    }

    // Auto autoplay
    startReviewTimer();
  }

  function startReviewTimer() {
    state.reviewSlideInterval = setInterval(nextReview, 6000);
  }

  function resetReviewTimer() {
    clearInterval(state.reviewSlideInterval);
    startReviewTimer();
  }

  // Review Form Submit Handler
  const reviewForm = document.getElementById('reviewForm');
  let selectedRating = 0;
  const starInputs = document.querySelectorAll('.star-input');

  starInputs.forEach(star => {
    star.addEventListener('click', () => {
      selectedRating = parseInt(star.getAttribute('data-rating'), 10);
      
      // Update star coloring classes
      starInputs.forEach(s => {
        const rating = parseInt(s.getAttribute('data-rating'), 10);
        if (rating <= selectedRating) {
          s.className = 'fa-solid fa-star star-input active';
        } else {
          s.className = 'fa-regular fa-star star-input';
        }
      });
    });
  });

  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const reviewerName = document.getElementById('reviewerName').value.trim();
      const reviewText = document.getElementById('reviewText').value.trim();

      if (selectedRating === 0) {
        alert('Silakan pilih rating bintang Anda.');
        return;
      }
      
      if (!reviewerName) {
        alert('Silakan masukkan nama Anda.');
        return;
      }

      if (!reviewText) {
        alert('Silakan masukkan isi ulasan Anda.');
        return;
      }

      const newReview = {
        name: reviewerName,
        type: 'Pelanggan Baru',
        reviewsCount: 1,
        rating: selectedRating,
        text: reviewText
      };

      // Add to state and LocalStorage
      state.reviews.unshift(newReview); // add to top
      localStorage.setItem('dewave_reviews', JSON.stringify(state.reviews));

      // Re-initialize slider
      renderReviews();
      state.activeReviewIndex = 0;
      moveToReview(0);
      resetReviewTimer();

      // Reset form
      reviewForm.reset();
      selectedRating = 0;
      starInputs.forEach(s => s.className = 'fa-regular fa-star star-input');
      
      alert('Terima kasih banyak atas ulasan Anda! Review Anda telah terbit di website kami.');
    });
  }

  // ==========================================
  // Image Lightbox Gallery
  // ==========================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-src');
      const caption = item.getAttribute('data-caption');

      if (src) {
        lightboxImage.src = src;
        lightboxCaption.textContent = caption || '';
        lightboxModal.classList.add('active');
      }
    });
  });

  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });
  }

  // Close modals when clicking outside
  window.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove('active');
    }
    if (e.target === bookingSuccessModal) {
      bookingSuccessModal.classList.remove('active');
    }
  });

  // Close modal on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxModal) lightboxModal.classList.remove('active');
      if (bookingSuccessModal) bookingSuccessModal.classList.remove('active');
    }
  });

  // ==========================================
  // Initialize
  // ==========================================
  initReviews();

});
