// North Star Bakery | Touchstone 4
'use strict';

const products = [
  { id: 'breads', name: 'Breads', price: '$5–$10' },
  { id: 'pastries', name: 'Pastries', price: '$3–$6 each' },
  { id: 'cakes', name: 'Cakes', price: '$25–$65 and up' }
];
const storageKey = 'northStarBakeryFavorites';

// Store only product IDs, not names, email addresses, or allergy notes.
function readFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(stored)) return [];
    return products.filter(product => stored.includes(product.id)).map(product => product.id);
  } catch {
    return [];
  }
}
function saveFavorites(favorites) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(favorites));
    return true;
  } catch {
    return false;
  }
}
function renderFavorites(favorites, message) {
  document.querySelectorAll('.favorite-toggle').forEach(button => {
    const product = products.find(item => item.id === button.dataset.productId);
    const selected = favorites.includes(product.id);
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = (selected ? 'Remove ' : 'Save ') + product.name;
  });
  const list = document.getElementById('favorite-list');
  list.replaceChildren();
  products.filter(product => favorites.includes(product.id)).forEach(product => {
    const item = document.createElement('li');
    item.textContent = product.name + ' — ' + product.price;
    list.append(item);
  });
  document.getElementById('favorite-count').textContent =
    'Saved favorites (' + favorites.length + ')';
  document.getElementById('favorite-status').textContent = message;
}
function initFavorites() {
  const panel = document.getElementById('favorites');
  if (!panel) return;
  let favorites = readFavorites();
  const options = document.getElementById('favorite-options');
  products.forEach(product => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'favorite-toggle';
    button.dataset.productId = product.id;
    button.addEventListener('click', () => {
      const removing = favorites.includes(product.id);
      favorites = removing ? favorites.filter(id => id !== product.id) : [...favorites, product.id];
      const saved = saveFavorites(favorites);
      renderFavorites(favorites, product.name + (removing ? ' removed.' : ' added.') +
        (saved ? ' Your updated list is saved on this browser.' : ' Browser storage is unavailable; this list will not persist.'));
    });
    options.append(button);
  });
  renderFavorites(favorites, favorites.length ?
    'Your saved favorites were restored from this browser.' : 'Choose a product to start your list.');
  panel.hidden = false;
}

// Field-specific rules and messages keep validation separate from rendering.
const validators = {
  name: value => value.trim() ? '' : 'Enter your name.',
  email: (value, field) => !value.trim() ? 'Enter your email address.' :
    (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) ?
    'Enter a valid email address, such as name@example.com.' : '',
  request: value => ['preorder', 'question'].includes(value) ? '' : 'Choose a request type.',
  details: value => value.trim().length >= 10 ? '' : 'Enter at least 10 characters describing your request.'
};
function validateField(field) {
  const error = validators[field.id](field.value, field);
  const feedback = document.getElementById(field.id + '-error');
  feedback.textContent = error;
  feedback.hidden = !error;
  if (error) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return !error;
}
function initForm() {
  const form = document.getElementById('bakery-request');
  if (!form) return;
  const status = document.getElementById('form-note');
  const fields = Object.keys(validators).map(id => document.getElementById(id));
  let submitted = false;
  // Keep HTML validation as fallback; use local feedback when JS is active.
  form.noValidate = true;
  fields.forEach(field => {
    const update = () => {
      if (submitted) {
        validateField(field);
        status.textContent = 'Review your entries and select Send bakery request when ready.';
        delete status.dataset.validation;
      }
    };
    field.addEventListener('input', update);
    field.addEventListener('change', update);
  });
  form.addEventListener('submit', event => {
    event.preventDefault(); // This classroom prototype has no backend.
    submitted = true;
    const invalidFields = fields.filter(field => !validateField(field));
    if (invalidFields.length) {
      status.dataset.validation = 'error';
      status.textContent = 'Please correct the highlighted fields. Your entries have been kept.';
      invalidFields[0].focus();
    } else {
      status.dataset.validation = 'success';
      status.textContent = 'Your request is valid. This is a demonstration; no request was sent.';
    }
  });
}
initFavorites();
initForm();
