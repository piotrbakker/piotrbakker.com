document.addEventListener('DOMContentLoaded', function() {

  // Initialize all modal groups on the page
  const modalGroups = {};

  // Find all modals with data-modal-group
  document.querySelectorAll('[data-modal-group]').forEach(modal => {
    const group = modal.dataset.modalGroup;

    // Load data for this group
    const dataElement = document.querySelector(`[data-modal-content="${group}"]`);
    if (!dataElement) return;

    const data = JSON.parse(dataElement.textContent);

    // Store modal info
    modalGroups[group] = {
      modal: modal,
      data: data,
      currentIndex: -1,
      bsModal: null
    };

    // Set up triggers for this modal
    const triggers = document.querySelectorAll(`[data-modal-trigger="${modal.id}"]`);
    triggers.forEach(trigger => {
      trigger.addEventListener('click', function() {
        const index = parseInt(this.dataset.contentIndex);
        openModal(group, index);
      });
    });

    // Set up previous and next buttons
    modal.querySelectorAll('[data-modal-nav]').forEach(button => {
      button.addEventListener('click', function() {
        navigate(group, parseInt(this.dataset.modalNav));
      });
    });

    // Navigate on a horizontal swipe; ignore mostly vertical and multi-finger gestures
    const swipeArea = modal.querySelector('.modal-body');
    let swipeStart = null;

    swipeArea.addEventListener('touchstart', function(e) {
      swipeStart = e.touches.length === 1
        ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
        : null;
    }, { passive: true });

    swipeArea.addEventListener('touchend', function(e) {
      if (!swipeStart) return;

      const dx = e.changedTouches[0].clientX - swipeStart.x;
      const dy = e.changedTouches[0].clientY - swipeStart.y;
      swipeStart = null;

      if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;
      navigate(group, dx < 0 ? 1 : -1);
    }, { passive: true });

    // Reset index when modal closes
    modal.addEventListener('hidden.bs.modal', function() {
      modalGroups[group].currentIndex = -1;
    });
  });

  // Open and populate a modal
  function openModal(group, index) {
    const modalGroup = modalGroups[group];
    if (!modalGroup || index < 0 || index >= modalGroup.data.length) return;

    updateModalContent(group, index);

    if (!modalGroup.bsModal) {
      modalGroup.bsModal = new bootstrap.Modal(modalGroup.modal);
    }
    modalGroup.bsModal.show();
  }

  // Update modal content
  function updateModalContent(group, index) {
    const modalGroup = modalGroups[group];
    if (!modalGroup) return;

    const item = modalGroup.data[index];
    const modal = modalGroup.modal;

    // Update all elements with data-modal-content attributes
    modal.querySelectorAll('[data-modal-content]').forEach(element => {
      const contentType = element.dataset.modalContent;

      if (contentType === 'image') {
        element.src = item.src || '';
        element.alt = item.alt || '';
      } else if (contentType === 'description' || contentType === 'title' || contentType === 'subtitle') {
        element.textContent = item[contentType] || '';
      } else if (contentType === 'body') {
        element.innerHTML = item[contentType] || '';
      }
    });

    // Hide previous and next buttons that would move past either end
    modal.querySelectorAll('[data-modal-nav]').forEach(button => {
      const target = index + parseInt(button.dataset.modalNav);
      button.classList.toggle('invisible', target < 0 || target >= modalGroup.data.length);
    });

    modalGroup.currentIndex = index;
  }

  // Move to the previous (-1) or next (+1) item, stopping at either end
  function navigate(group, step) {
    const modalGroup = modalGroups[group];
    if (!modalGroup) return;

    const index = modalGroup.currentIndex + step;
    if (index < 0 || index >= modalGroup.data.length) return;

    updateModalContent(group, index);
  }

  // Handle keyboard navigation
  document.addEventListener('keydown', function(e) {
    // Find which modal group is currently active
    let activeGroup = null;
    for (const [group, modalGroup] of Object.entries(modalGroups)) {
      if (modalGroup.currentIndex !== -1) {
        activeGroup = group;
        break;
      }
    }

    if (!activeGroup) return;

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      navigate(activeGroup, -1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      navigate(activeGroup, 1);
    }
  });

});
