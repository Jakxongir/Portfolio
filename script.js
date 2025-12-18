// =================== DOMContentLoaded ===================
document.addEventListener('DOMContentLoaded', function () {
  // Инициализация загрузчика
  const loader = document.querySelector('.loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1500);

  // Инициализация мобильного меню
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeMenu = document.querySelector('.close-menu');

  burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
  });

  closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });

  // Закрытие меню при клике на ссылку
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      scrollToSection(targetId);
      if (window.innerWidth <= 992) {
        mobileMenu.classList.remove('active');
      }
    });
  });

  // Плавная прокрутка до секции
  function scrollToSection(id) {
    const targetSection = document.querySelector(id);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  }

  // Активация текущего пункта меню при скролле
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;

      if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Scroll Reveal Animation
  const revealElements = document.querySelectorAll('.scroll-reveal, .fade-in');

  const revealOnScroll = () => {
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add('visible');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Initial check

  // Ripple Effect for Buttons
  document.querySelectorAll('.ripple').forEach(button => {
    button.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
      `;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Parallax Effect for Sections
  const parallaxSections = document.querySelectorAll('.parallax-section');

  window.addEventListener('scroll', () => {
    parallaxSections.forEach(section => {
      const bg = section.querySelector('.parallax-bg');
      if (bg) {
        const scrollPos = window.scrollY;
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const relativeScroll = scrollPos - sectionTop;
        const parallaxSpeed = 0.05;

        bg.style.transform = `translateY(${relativeScroll * parallaxSpeed}px)`;
      }
    });
  });

  // Add fade-in staggered animation for portfolio items
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  portfolioItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
  });

  // Add hover effect to buttons and cards
  document.querySelectorAll('.hero-btn, .submit-btn, .portfolio-item, .skill-tag').forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.classList.add('hover-glow');
    });
    el.addEventListener('mouseleave', () => {
      el.classList.remove('hover-glow');
    });
  });

  // Intersection Observer for scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1
  });

  revealElements.forEach(el => {
    observer.observe(el);
  });

  console.log('Портфолио-сайт загружен и готов к работе!');
});