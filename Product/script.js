// script.js - Filtering and Search Functionality

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  let activeCategory = 'all';

  // Update active filter button
  const setActiveButton = (category) => {
    filterButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });
  };

  // Main filter function
  const applyFilters = () => {
    const query = searchInput.value.trim().toLowerCase();

    productCards.forEach(card => {
      const categories = card.dataset.category.split(' ');
      const name = card.querySelector('.product-name').textContent.toLowerCase();
      const brand = card.querySelector('.product-brand').textContent.toLowerCase();

      const matchesCategory = activeCategory === 'all' || categories.includes(activeCategory);
      const matchesSearch = query === '' || name.includes(query) || brand.includes(query);

      card.classList.toggle('hidden', !(matchesCategory && matchesSearch));
    });
  };

  // Category button clicks
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      setActiveButton(activeCategory);
      applyFilters();
    });
  });

  // Live search
  searchInput.addEventListener('input', applyFilters);

  // Initial filter (in case of pre-filled search or future enhancements)
  applyFilters();

});
let quantity = 1;

function openProductModal(card) {
  document.getElementById('modal-name').textContent = card.dataset.name || 'Product Name';
  document.getElementById('modal-price').textContent = card.dataset.price || '$0.00';
  document.getElementById('modal-img').src = card.dataset.image || '';
  document.getElementById('modal-reviews-text').textContent = `(${card.dataset.reviews || '0'} Reviews)`;

  quantity = 1;
  document.getElementById('modal-quantity').value = quantity;

  document.getElementById('product-modal').classList.add('active');
}

function closeProductModal() {
  document.getElementById('product-modal').classList.remove('active');
}

function quantityChange(change) {
  quantity += change;
  if (quantity < 1) quantity = 1;
  document.getElementById('modal-quantity').value = quantity;
}
