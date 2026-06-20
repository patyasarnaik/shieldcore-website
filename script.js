// FAQ accordion logic
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    
    // Close all open sections
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    
    // Toggle current selection
    if (!isOpen) item.classList.add('open');
  });
});

// Contextual Sticky CTA Bar Visibility logic
let lastY = 0;
const stickyBar = document.querySelector('.sticky-bar');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  stickyBar.style.transform = y < 100 ? 'translateY(100%)' : 'translateY(0)';
  stickyBar.style.transition = 'transform 0.3s';
  lastY = y;
});