
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? 'Close' : 'Menu';
  });
}
const larger = document.querySelector('#text-larger');
const smaller = document.querySelector('#text-smaller');
if (larger) larger.addEventListener('click', () => document.body.classList.add('large-text'));
if (smaller) smaller.addEventListener('click', () => document.body.classList.remove('large-text'));
const contrast = document.querySelector('#contrast-toggle');
if (contrast) contrast.addEventListener('click', () => document.body.classList.toggle('high-contrast'));

const enquiryForm = document.querySelector('#enquiry-form');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = document.querySelector('#form-message');
    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }
    message.textContent = 'Thank you! Your enquiry has been prepared. Please contact us by phone or email to confirm receipt.';
    enquiryForm.reset();
  });
}
