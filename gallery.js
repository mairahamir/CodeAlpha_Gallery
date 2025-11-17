// script.js

const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentIndex = 0;
let itemsArray = Array.from(galleryItems);  // tamaman gallery items array ke andar cahle gaye hian...

// Open lightbox on image click


galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    currentIndex = index;
    showLightbox();
  });
});



function showLightbox() {
  lightbox.style.display = 'flex';
  lightboxImg.src = itemsArray[currentIndex].querySelector('img').src;
}

// Close lightbox
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// Next Image
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % itemsArray.length;
  showLightbox();
});

// Prev Image
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + itemsArray.length) % itemsArray.length;
  showLightbox();
});

// Filter functionality
filterBtns.forEach(btn => {

  btn.addEventListener('click', () => {

    const category = btn.getAttribute('data-category');
    galleryItems.forEach(item => {

      if(category === 'all' || item.getAttribute('data-category') === category) {
        item.style.display = 'block';

      } else {
        item.style.display = 'none';
      }
    });
    // Update itemsArray for lightbox
    itemsArray = Array.from(document.querySelectorAll('.gallery-item:not([style*="display: none"])'));
  });
});

 itemsArray =  Array.from(document.querySelectorAll('.gallery-item:not([style*="display:none"])'));
// is ke andar sare gallery irems hain



