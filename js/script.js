const form = document.getElementById('shoe-form');
const shoe = document.getElementById('shoe');
const shop = document.getElementById('shop');
const bigName = document.getElementById('big-name');
const colorName = document.getElementById('color-name');
const status = document.getElementById('status');
const bagCount = document.getElementById('bag-count');
let itemsInBag = 0;

// Read the chosen style and color, for example "Red Old Skool"
function getShoeName() {
  const style = form.querySelector('[name="style"]:checked');
  const color = form.querySelector('[name="color"]:checked');
  return `${color.dataset.label} ${style.nextElementSibling.textContent}`;
}

// Redraw the shoe. The shapes and colors themselves are in css/style.css.
function updateShoe() {
  const color = form.querySelector('[name="color"]:checked');
  shoe.dataset.style = form.querySelector('[name="style"]:checked').value;
  shoe.dataset.color = color.value;
  shop.dataset.color = color.value;
  bigName.textContent = form.querySelector('[name="style"]:checked').nextElementSibling.textContent;
  shoe.setAttribute('aria-label', getShoeName());
  colorName.textContent = color.dataset.label;
  status.textContent = '';
}

// A small hop when the shoe changes
function hop() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  shoe.animate(
    [{ transform: 'none' }, { transform: 'translateY(-22px) rotate(-3deg)' }, { transform: 'none' }],
    { duration: 320, easing: 'ease-out' }
  );
}

// Reuse the shoe drawing for the two shoes at the top of the page
function addHeroShoe(side, style, color) {
  const copy = shoe.cloneNode(true);
  copy.removeAttribute('id');
  copy.removeAttribute('role');
  copy.removeAttribute('aria-label');
  copy.setAttribute('aria-hidden', 'true');
  copy.querySelector('defs').remove();
  copy.classList.add('hero-shoe', side);
  copy.dataset.style = style;
  copy.dataset.color = color;
  document.querySelector('.hero').append(copy);
}

addHeroShoe('left', 'sk8-hi', 'black');
addHeroShoe('right', 'slip-on', 'checker');

form.addEventListener('change', (event) => {
  updateShoe();
  if (event.target.name !== 'size') hop();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  itemsInBag += 1;
  bagCount.textContent = itemsInBag;
  status.textContent = `${getShoeName()}, size ${form.elements.size.value}, is in your bag.`;
});

// Photos and "Start With White" choose a shoe, then the link scrolls to the shop
document.querySelectorAll('[data-pick-color]').forEach((link) => {
  link.addEventListener('click', () => {
    const { pickStyle, pickColor } = link.dataset;
    if (pickStyle) form.querySelector(`[name="style"][value="${pickStyle}"]`).checked = true;
    form.querySelector(`[name="color"][value="${pickColor}"]`).checked = true;
    updateShoe();
  });
});

updateShoe();
