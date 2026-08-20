
const headers = document.querySelectorAll('.accordion-header');

headers.forEach(function(header) {
  header.addEventListener('click', function() {
    
    
    const content = header.nextElementSibling;

    document.querySelectorAll('.accordion-content').forEach(function(item) {
      if (item !== content) {
        item.classList.remove('active');
      }
    });

    /
    content.classList.toggle('active');
    
  });
});