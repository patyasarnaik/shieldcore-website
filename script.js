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