
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('Navbar');
    if (window.scrollY > 20) { 
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// sign in overlay
const openModalBtn = document.getElementById('openModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalOverlay = document.getElementById('modalOverlay');

  // Open modal
  openModalBtn.addEventListener('click', () => {
    modalOverlay.style.display = 'flex';
  });

  // Close modal on button click
  closeModalBtn.addEventListener('click', () => {
    modalOverlay.style.display = 'none';
  });

  // Close modal when clicking outside the modal box
  modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
      modalOverlay.style.display = 'none';
    }
  });
  
// Join Modal Functionality
const joinModal = {
    openBtn: document.getElementById('openJoinModalBtn'),
    closeBtn: document.getElementById('closeJoinModalBtn'),
    overlay: document.getElementById('joinModalOverlay')
};

if (joinModal.openBtn && joinModal.closeBtn && joinModal.overlay) {
    // Open modal
    joinModal.openBtn.addEventListener('click', function(e) {
        e.preventDefault();
        joinModal.overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    // Close modal
    joinModal.closeBtn.addEventListener('click', function() {
        joinModal.overlay.style.display = 'none';
        document.body.style.overflow = '';
    });

    // Close when clicking outside
    joinModal.overlay.addEventListener('click', function(e) {
        if (e.target === joinModal.overlay) {
            joinModal.overlay.style.display = 'none';
            document.body.style.overflow = '';
        }
    });

    // Prevent clicks inside modal from closing it
    joinModal.overlay.querySelector('.modal').addEventListener('click', function(e) {
        e.stopPropagation();
    });
} else {
    console.error('Join modal elements not found');
}

  