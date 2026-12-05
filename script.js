/**
 * Sunshine Editorial CV - Vanilla JavaScript
 * Handles mobile navigation, smooth entrance animations, active section tracking,
 * and clean PDF download/export functionality.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNavigation();
  initScrollRevealAnimations();
  initPdfExportActions();
  initSubtleSunlightParallax();
});

/**
 * 1. Mobile Navigation Drawer
 */
function initMobileNavigation() {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (!navToggle || !mainNav) return;

  const toggleMenu = (forceState) => {
    const isOpen = typeof forceState === 'boolean'
      ? forceState
      : !mainNav.classList.contains('open');

    mainNav.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  };

  navToggle.addEventListener('click', () => toggleMenu());

  // إغلاق القائمة تلقائياً عند اختيار أي رابط
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // إغلاق القائمة عند النقر خارجها
  document.addEventListener('click', (event) => {
    if (
      mainNav.classList.contains('open') &&
      !mainNav.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      toggleMenu(false);
    }
  });
}

/**
 * 2. Smooth Entrance Animations via IntersectionObserver
 */
function initScrollRevealAnimations() {
  const revealElements = document.querySelectorAll('.reveal-up');

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px',
    }
  );

  revealElements.forEach((el, index) => {
    // تدرج لطيف للعناصر الأولى في الشاشة
    if (index < 5) {
      el.style.transitionDelay = `${index * 70}ms`;
    }
    observer.observe(el);
  });
}

/**
 * 3. PDF Download / Print-to-PDF Handler
 * Ensures all animated elements are visible before invoking native PDF generation.
 */
function initPdfExportActions() {
  const pdfButtons = [
    document.getElementById('downloadPdfBtnTop'),
    document.getElementById('downloadPdfBtnHero'),
    document.getElementById('downloadPdfBtnFooter'),
  ].filter(Boolean);

  const toast = document.getElementById('pdfToast');
  const originalTitle = document.title;

  const showToast = () => {
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  };

  const triggerPdfDownload = () => {
    // إظهار جميع العناصر المتحركة فوراً حتى لا يظهر أي جزء مخفياً في ملف PDF
    document.querySelectorAll('.reveal-up').forEach((el) => {
      el.classList.add('is-visible');
    });

    showToast();

    // تعيين اسم الملف المقترح عند الحفظ بصيغة PDF
    document.title = 'حنين-محمد-بخيت-محمد-CV';

    setTimeout(() => {
      window.print();
      // استعادة عنوان الصفحة الأصلي بعد إغلاق نافذة الحفظ
      setTimeout(() => {
        document.title = originalTitle;
      }, 500);
    }, 350);
  };

  pdfButtons.forEach((btn) => {
    btn.addEventListener('click', triggerPdfDownload);
  });
}

/**
 * 4. Subtle Sunlight Ray Interaction (Lightweight & GPU-Accelerated)
 */
function initSubtleSunlightParallax() {
  const sunRays = document.querySelector('.sun-rays');
  if (!sunRays || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  let ticking = false;

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY || 0;
          const clampedOffset = Math.min(scrollY * 0.08, 45);
          sunRays.style.transform = `translateX(-50%) translateY(${clampedOffset}px)`;
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
}
