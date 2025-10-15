const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');
const navCloseBtn = document.getElementById('navClose');

function openNav() {
  navLinks.classList.add('show');
  hamburger.classList.add('open');
  if (navOverlay) navOverlay.classList.add('show');
  if (navCloseBtn) navCloseBtn.style.display = 'block';
  document.addEventListener('keydown', handleKey);
}

function closeNav() {
  navLinks.classList.remove('show');
  hamburger.classList.remove('open');
  if (navOverlay) navOverlay.classList.remove('show');
  if (navCloseBtn) navCloseBtn.style.display = 'none';
  document.removeEventListener('keydown', handleKey);
}

function handleKey(e) {
  if (e.key === 'Escape') closeNav();
}

hamburger.addEventListener('click', () => {
  if (navLinks.classList.contains('show')) closeNav();
  else openNav();
});

if (navOverlay) navOverlay.addEventListener('click', closeNav);
if (navCloseBtn) navCloseBtn.addEventListener('click', closeNav);


// COUNTER SECTION


 const counters = document.querySelectorAll('.counter-number');
let started = false;

function animateCounters() {
  if (!started) {
    counters.forEach(counter => {
      const update = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText.replace(/\D/g, '');
        const speed = 100;
        const increment = target / speed;

        if (count < target) {
          // Agar 99 hai to % dikhaye
          if (target === 99) {
            counter.innerText = Math.ceil(count + increment) + '%';
          } else {
            counter.innerText = Math.ceil(count + increment) + (target >= 1000 ? 'k+' : '+');
          }
          setTimeout(update, 20);
        } else {
          // Final value fix karna
          if (target === 99) {
            counter.innerText = target + '%';
          } else {
            counter.innerText = (target >= 1000 ? (target / 1000).toFixed(1) + 'k+' : target + '+');
          }
        }
      };
      update();
    });
    started = true;
  }
}

window.addEventListener('scroll', () => {
  const section = document.querySelector('.counter-section');
  const position = section.getBoundingClientRect().top;
  if (position < window.innerHeight) {
    animateCounters();
  }
});







  // testemonial section

  
    const track = document.querySelector('.carousel-track');
    const dots = document.querySelectorAll('.dot');
    const slides = document.querySelectorAll('.testimonial-card');

    function getSlideWidth() {
      return slides[0].getBoundingClientRect().width + 16;
    }

    function moveToSlide(index) {
      const slideWidth = getSlideWidth();
      const offset = slideWidth * index;
      track.style.transform = `translateX(-${offset}px)`;

      dots.forEach(d => d.classList.remove('active'));
      dots[index].classList.add('active');
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'));
        moveToSlide(index);
      });
    });

    window.addEventListener('resize', () => {
      const activeDot = document.querySelector('.dot.active');
      const index = parseInt(activeDot.getAttribute('data-index'));
      moveToSlide(index);
    });

    let startX = 0;
    let isDragging = false;

    track.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.pageX;
    });

    track.addEventListener('mouseup', (e) => {
      isDragging = false;
      const endX = e.pageX;
      const threshold = 50;
      if (endX - startX > threshold) {
        const active = document.querySelector('.dot.active');
        let index = parseInt(active.getAttribute('data-index'));
        if (index > 0) index--;
        moveToSlide(index);
      } else if (startX - endX > threshold) {
        const active = document.querySelector('.dot.active');
        let index = parseInt(active.getAttribute('data-index'));
        if (index < slides.length - 1) index++;
        moveToSlide(index);
      }
    });




    
    // faq section


     document.querySelectorAll(".faq-question").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = btn.parentElement;
          item.classList.toggle("active");
        });
      });
 