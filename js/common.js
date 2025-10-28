// common.js - Load header and footer dynamically

// Function to load external HTML
function loadHTML(elementId, filePath) {
  fetch(filePath)
    .then(response => response.text())
    .then(data => {
      document.getElementById(elementId).innerHTML = data;
      
      // Set active page after header loads
      if (elementId === 'header-placeholder') {
        setActivePage();
      }
    })
    .catch(error => console.error('Error loading:', error));
}

// Set active page based on current URL
function setActivePage() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    
    // Check if link matches current page
    if (href === currentPage || 
        (currentPage === '' && href === 'index.html') ||
        (currentPage === 'index.html' && link.getAttribute('data-page') === 'home') ||
        (currentPage === 'journals.html' && href === 'journals.html')) {
      link.classList.add('active');
    }
  });
}

// Load header and footer when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  loadHTML('header-placeholder', 'header.html');
  loadHTML('footer-placeholder', 'footer.html');
  
  // Header scroll effect
  window.addEventListener('scroll', function() {
    const header = document.querySelector('.main-header');
    if (header && window.scrollY > 50) {
      header.classList.add('scrolled');
    } else if (header) {
      header.classList.remove('scrolled');
    }
  });
});

// Form validation
function validateSubmitForm() {
  const form = document.getElementById('submitForm');
  if (!form) return false;
  
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const affiliation = document.getElementById('affiliation').value.trim();
  const country = document.getElementById('country').value;
  const journal = document.getElementById('journal').value;
  const manuscriptTitle = document.getElementById('manuscriptTitle').value.trim();
  const abstract = document.getElementById('abstract').value.trim();
  const manuscriptFile = document.getElementById('manuscriptFile').files[0];
  const agreeTerms = document.getElementById('agreeTerms').checked;
  
  // Clear previous errors
  document.querySelectorAll('.error-message').forEach(el => el.remove());
  document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
  
  let isValid = true;
  
  // Validate first name
  if (firstName === '') {
    showError('firstName', 'First name is required');
    isValid = false;
  } else if (firstName.length < 2) {
    showError('firstName', 'First name must be at least 2 characters');
    isValid = false;
  }
  
  // Validate last name
  if (lastName === '') {
    showError('lastName', 'Last name is required');
    isValid = false;
  } else if (lastName.length < 2) {
    showError('lastName', 'Last name must be at least 2 characters');
    isValid = false;
  }
  
  // Validate email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    showError('email', 'Email is required');
    isValid = false;
  } else if (!emailPattern.test(email)) {
    showError('email', 'Please enter a valid email address');
    isValid = false;
  }
  
  // Validate affiliation
  if (affiliation === '') {
    showError('affiliation', 'Affiliation/Institution is required');
    isValid = false;
  }
  
  // Validate country
  if (country === '') {
    showError('country', 'Please select a country');
    isValid = false;
  }
  
  // Validate journal
  if (journal === '') {
    showError('journal', 'Please select a journal');
    isValid = false;
  }
  
  // Validate manuscript title
  if (manuscriptTitle === '') {
    showError('manuscriptTitle', 'Manuscript title is required');
    isValid = false;
  } else if (manuscriptTitle.length < 10) {
    showError('manuscriptTitle', 'Manuscript title must be at least 10 characters');
    isValid = false;
  }
  
  // Validate abstract
  if (abstract === '') {
    showError('abstract', 'Abstract is required');
    isValid = false;
  } else if (abstract.length < 50) {
    showError('abstract', 'Abstract must be at least 50 characters');
    isValid = false;
  }
  
  // Validate file upload
  if (!manuscriptFile) {
    showError('manuscriptFile', 'Please upload your manuscript file');
    isValid = false;
  } else {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(manuscriptFile.type)) {
      showError('manuscriptFile', 'Only PDF, DOC, and DOCX files are allowed');
      isValid = false;
    } else if (manuscriptFile.size > 10 * 1024 * 1024) { // 10MB
      showError('manuscriptFile', 'File size must not exceed 10MB');
      isValid = false;
    }
  }
  
  // Validate terms agreement
  if (!agreeTerms) {
    showError('agreeTerms', 'You must agree to the terms and conditions');
    isValid = false;
  }
  
  return isValid;
}

// Show error message
function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  field.classList.add('is-invalid');
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message text-danger small mt-1';
  errorDiv.textContent = message;
  
  field.parentElement.appendChild(errorDiv);
}

// Smooth scrolling
document.addEventListener('click', function(e) {
  const target = e.target.closest('a[href^="#"]');
  if (target) {
    const href = target.getAttribute('href');
    if (href !== '#' && href !== '#submitModal') {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  }
});



