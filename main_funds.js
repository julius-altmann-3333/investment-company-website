document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.category-item');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle('active', item === button));
    cards.forEach(card => { card.hidden = selected !== 'all' && card.dataset.category !== selected; });
  }));

  document.querySelectorAll('.category-link').forEach(link => link.addEventListener('click', () => {
    const category = link.dataset.interest;
    const select = document.getElementById('category');
    if (select) select.value = category;
  }));

  document.getElementById('year').textContent = new Date().getFullYear();
  const form = document.getElementById('enquiryForm');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const category = document.getElementById('category').value || 'General enquiry';
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent('Website enquiry — ' + category);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCategory: ${category}\n\n${message}`);
    document.getElementById('formHint').textContent = 'Your email application will open with the enquiry prepared. Configure the recipient address in assets/js/main.js before publishing.';
    window.location.href = `mailto:contact@example.com?subject=${subject}&body=${body}`;
  });
});
