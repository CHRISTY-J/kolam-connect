// Design Data
const designs = [
    { id: 1, title: 'Traditional Wedding Mandala', category: 'Wedding Kolam', price: 1500, image: 'public/elephant.jpg'},
    { id: 2, title: 'Radha & Krishna', category: 'Wedding Kolam', price: 1200, image: 'public/krishna.jpg'},
    { id: 3, title: 'Welcome', category: 'Creative Rangoli', price: 1000, image: 'public/mickey.jpg'},
    { id: 4, title: 'Simple Morning Kolam', category: 'Little Krishna rangoli Collections', price: 500, image: 'public/little.jpg' },
    { id: 5, title: 'Diwali Special', category: 'Festival Special', price: 1800, image: 'public/vibrant Rangoli.jpg' },
    { id: 6, title: 'Bridal Kolam', category: 'Wedding Kolam', price: 2000, image: 'public/mandala.jpeg' },
    { id: 7, title: 'Daily Floral', category: 'Simple Daily', price: 600, image: 'public/little.jpg' },
    { id: 8, title: 'Creative Geometric', category: 'Creative Rangoli', price: 1400, image: 'public/pen.jpg' },
        { id: 18, title: 'Creative Geometric', category: 'Creative Rangoli', price: 1400, image: 'public/little.jpg' },
        { id: 19, title: 'Creative Geometric', category: 'Creative Rangoli', price: 1400, image: 'public/ele.jpg' },
    { id: 9, title: 'Festival Mandala', category: 'Festival Special', price: 1600, image: 'public/rangoli muggulu.jpg' },
    { id: 10, title: 'Wedding Gold', category: 'Wedding Kolam', price: 2200, image: 'public/wed.jpg' },
    { id: 11, title: 'Simple Dots', category: '3D collections', price: 400, image: 'public/vibrant Rangoli.jpg' },
    { id: 12, title: 'Contemporary Mix', category: 'Creative Rangoli', price: 1300, image: 'public/veenai.jpg' },
    { id: 15, title: 'Festival Mandala', category: 'Festival Special', price: 1600, image: 'public/rose.jpg' },
      { id: 13, title: 'Festival Mandala', category: 'Festival Special', price: 1600, image: 'public/yellow.jpg' },
       { id: 14, title: 'Festival Mandala', category: 'Festival Special', price: 1600, image: 'public/3d.jpg' },
        { id: 16, title: 'Festival Mandala', category: 'Festival Special', price: 1600, image: 'public/Colourful Rangoli.jpg' },
      { id: 17, title: 'Contemporary Mix', category: 'Creative Rangoli', price: 1300, image: 'public/Happy Monk Rangoli style.jpg' },
];

// State Management
let state = {
    currentPage: 'home',
    wishlist: JSON.parse(localStorage.getItem('wishlist')) || [],
    displayedItems: 6,
    activeCategory: 'All',
    uploadedPhotos: []
};

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const galleryGrid = document.getElementById('galleryGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistCount = document.getElementById('wishlistCount');
const bookDesignBtn = document.getElementById('bookDesignBtn');
const bookNowBtn = document.getElementById('bookNowBtn');
const joinArtistBtn = document.getElementById('joinArtistBtn');
const mainContent = document.getElementById('mainContent');
const artistFormSection = document.getElementById('artistFormSection');
const wishlistSection = document.getElementById('wishlistSection');
const backToHomeBtn = document.getElementById('backToHomeBtn');
const backToHomeFromWishlist = document.getElementById('backToHomeFromWishlist');
const bookingForm = document.getElementById('bookingForm');
const artistForm = document.getElementById('artistForm');
const artistPhotos = document.getElementById('artistPhotos');
const photoPreview = document.getElementById('photoPreview');
const continueShoppingBtn = document.getElementById('continueShoppingBtn');

// Initialize App
function init() {
    setupEventListeners();
    renderGallery();
    updateWishlistCount();
}

// Event Listeners
function setupEventListeners() {
    // Navigation
    menuToggle.addEventListener('click', toggleMenu);
    document.addEventListener('click', closeMenuOutside);

    // Gallery
    filterButtons.forEach(btn => {
        btn.addEventListener('click', filterGallery);
    });
    loadMoreBtn.addEventListener('click', loadMore);

    // Navigation Buttons
    wishlistBtn.addEventListener('click', showWishlist);
    bookNowBtn.addEventListener('click', scrollToBooking);
    bookDesignBtn.addEventListener('click', scrollToGallery);
    joinArtistBtn.addEventListener('click', showArtistForm);
    backToHomeBtn.addEventListener('click', showHome);
    backToHomeFromWishlist.addEventListener('click', showHome);
    continueShoppingBtn.addEventListener('click', showHome);

    // Forms
    bookingForm.addEventListener('submit', handleBookingSubmit);
    artistForm.addEventListener('submit', handleArtistSubmit);
    artistPhotos.addEventListener('change', handlePhotoUpload);
}

// Menu Toggle
function toggleMenu() {
    navMenu.classList.toggle('active');
}

function closeMenuOutside(e) {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.classList.remove('active');
    }
}

// Gallery Functions
function renderGallery() {
    const filteredDesigns = state.activeCategory === 'All' 
        ? designs 
        : designs.filter(d => d.category === state.activeCategory);
    
    const displayedDesigns = filteredDesigns.slice(0, state.displayedItems);
    
    galleryGrid.innerHTML = displayedDesigns.map(design => `
        <div class="design-card">
            <img src="${design.image}" alt="${design.title}" class="design-image" onerror="this.src='https://via.placeholder.com/300x250?text=${design.title}'">
            <div class="design-content">
                <div class="design-title">${design.title}</div>
                <div class="design-price">Design Booking Fee: ₹${design.price}</div>
                <div class="design-actions">
                    <button class="heart-btn" onclick="toggleFavorite(${design.id})">
                        ${state.wishlist.includes(design.id) ? '❤️' : '🤍'}
                    </button>
                    <button class="book-btn" onclick="bookDesign(${design.id})">Book Design</button>
                </div>
            </div>
        </div>
    `).join('');

    // Show/hide load more button
    loadMoreBtn.style.display = state.displayedItems >= filteredDesigns.length ? 'none' : 'block';
}

function filterGallery(e) {
    const category = e.target.dataset.category;
    state.activeCategory = category;
    state.displayedItems = 6; // Reset to initial load

    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    renderGallery();
}

function loadMore() {
    state.displayedItems += 6;
    renderGallery();
}

// Wishlist Functions
function toggleFavorite(designId) {
    if (state.wishlist.includes(designId)) {
        state.wishlist = state.wishlist.filter(id => id !== designId);
    } else {
        state.wishlist.push(designId);
    }
    localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    updateWishlistCount();
    renderGallery();
}

function updateWishlistCount() {
    if (state.wishlist.length > 0) {
        wishlistCount.textContent = `(${state.wishlist.length})`;
        wishlistCount.style.display = 'inline';
    } else {
        wishlistCount.style.display = 'none';
    }
}

// Navigation Functions
function bookDesign(designId) {
    const design = designs.find(d => d.id === designId);
    const nameInput = document.getElementById('bookingName');
    nameInput.value = `Booking for: ${design.title}`;
    scrollToBooking();
}

function scrollToBooking() {
    const bookingSection = document.getElementById('booking');
    bookingSection.scrollIntoView({ behavior: 'smooth' });
    navMenu.classList.remove('active');
}

function scrollToGallery() {
    const gallerySection = document.getElementById('gallery');
    gallerySection.scrollIntoView({ behavior: 'smooth' });
    navMenu.classList.remove('active');
}

function showArtistForm() {
    state.currentPage = 'artist';
    mainContent.style.display = 'none';
    artistFormSection.style.display = 'block';
    wishlistSection.style.display = 'none';
    window.scrollTo(0, 0);
    navMenu.classList.remove('active');
}

function showWishlist() {
    state.currentPage = 'wishlist';
    mainContent.style.display = 'none';
    artistFormSection.style.display = 'none';
    wishlistSection.style.display = 'block';
    renderWishlist();
    window.scrollTo(0, 0);
    navMenu.classList.remove('active');
}

function showHome() {
    state.currentPage = 'home';
    mainContent.style.display = 'block';
    artistFormSection.style.display = 'none';
    wishlistSection.style.display = 'none';
    window.scrollTo(0, 0);
    navMenu.classList.remove('active');
    // Reset forms
    bookingForm.reset();
    artistForm.reset();
    photoPreview.innerHTML = '';
    state.uploadedPhotos = [];
}

// Wishlist Page
function renderWishlist() {
    const wishlistDesigns = designs.filter(d => state.wishlist.includes(d.id));
    const wishlistGrid = document.getElementById('wishlistGrid');
    const emptyWishlist = document.getElementById('emptyWishlist');

    if (wishlistDesigns.length === 0) {
        wishlistGrid.innerHTML = '';
        emptyWishlist.style.display = 'block';
        return;
    }

    emptyWishlist.style.display = 'none';
    wishlistGrid.innerHTML = wishlistDesigns.map(design => `
        <div class="design-card">
            <img src="${design.image}" alt="${design.title}" class="design-image" onerror="this.src='https://via.placeholder.com/300x250?text=${design.title}'">
            <div class="design-content">
                <div class="design-title">${design.title}</div>
                <div class="design-price">Design Booking Fee: ₹${design.price}</div>
                <div class="design-actions">
                    <button class="heart-btn" onclick="toggleFavorite(${design.id})">
                        ❤️
                    </button>
                    <button class="book-btn" onclick="bookFromWishlist(${design.id})">Book Design</button>
                </div>
            </div>
        </div>
    `).join('');
}

function bookFromWishlist(designId) {
    const design = designs.find(d => d.id === designId);
    const nameInput = document.getElementById('bookingName');
    nameInput.value = `Booking for: ${design.title}`;
    showHome();
    setTimeout(() => {
        scrollToBooking();
    }, 100);
}

// Form Handlers
function handleBookingSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('bookingName').value;
    const phone = document.getElementById('bookingPhone').value;
    const location = document.getElementById('bookingLocation').value;
    const eventType = document.getElementById('eventType').value;
    const date = document.getElementById('bookingDate').value;
    const message = document.getElementById('bookingMessage').value;

    if (!name || !phone || !location || !eventType || !date) {
        showMessage('bookingMessage', 'Please fill all required fields', 'error');
        return;
    }

    console.log('Booking submitted:', { name, phone, location, eventType, date, message });
    showMessage('bookingMessage', 'Thank you! We will contact you soon to confirm your booking.', 'success');
    bookingForm.reset();
    
    setTimeout(() => {
        document.getElementById('bookingMessage').style.display = 'none';
    }, 5000);
}

function handleArtistSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('artistName').value;
    const phone = document.getElementById('artistPhone').value;
    const location = document.getElementById('artistLocation').value;
    const age = document.getElementById('artistAge').value;
    
    const kolamTypes = Array.from(document.querySelectorAll('input[name="kolam-type"]:checked')).map(el => el.value);
    const availableTimes = Array.from(document.querySelectorAll('input[name="available-time"]:checked')).map(el => el.value);

    if (!name || !phone || !location || !age || kolamTypes.length === 0 || availableTimes.length === 0) {
        showMessage('artistMessage', 'Please fill all required fields', 'error');
        return;
    }

    console.log('Artist submitted:', { 
        name, 
        phone, 
        location, 
        age, 
        kolamTypes, 
        availableTimes,
        photos: state.uploadedPhotos.length 
    });
    
    showMessage('artistMessage', 'Welcome to Kolam Connect! We will contact you soon to verify your profile.', 'success');
    artistForm.reset();
    photoPreview.innerHTML = '';
    state.uploadedPhotos = [];
    
    setTimeout(() => {
        showHome();
    }, 3000);
}

function handlePhotoUpload(e) {
    const files = Array.from(e.target.files);
    
    files.forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            state.uploadedPhotos.push({
                name: file.name,
                data: event.target.result
            });
            renderPhotoPreview();
        };
        reader.readAsDataURL(file);
    });
}

function renderPhotoPreview() {
    photoPreview.innerHTML = state.uploadedPhotos.map((photo, index) => `
        <div class="photo-item">
            <img src="${photo.data}" alt="Uploaded photo">
            <button type="button" class="photo-remove" onclick="removePhoto(${index})">×</button>
        </div>
    `).join('');
}

function removePhoto(index) {
    state.uploadedPhotos.splice(index, 1);
    renderPhotoPreview();
}

function showMessage(elementId, text, type) {
    const msgElement = document.getElementById(elementId);
    msgElement.textContent = text;
    msgElement.className = `form-message ${type}`;
    msgElement.style.display = 'block';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);
