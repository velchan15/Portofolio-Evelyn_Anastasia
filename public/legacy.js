// Legacy fallback for browsers that do not support ES modules.
(function() {
  if (!window.show) {
    window.show = function(id, btn) {
      var pages = document.querySelectorAll('.page');
      for (var i = 0; i < pages.length; i++) {
        pages[i].className = pages[i].className.replace(/\bactive\b/g, '').trim();
      }
      var buttons = document.querySelectorAll('nav button');
      for (var j = 0; j < buttons.length; j++) {
        buttons[j].className = buttons[j].className.replace(/\bactive\b/g, '').trim();
      }
      var targetPage = document.getElementById('page-' + id);
      if (targetPage) {
        targetPage.className = (targetPage.className + ' active').replace(/\s+/g, ' ').trim();
      }
      if (btn && btn.className.indexOf('active') === -1) {
        btn.className = (btn.className + ' active').trim();
      }
      var content = document.querySelector('.content-wrap');
      if (content) {
        content.scrollTop = 0;
      }
    };
  }

  if (!window.moveSlide) {
    window.slideIndex = window.slideIndex || 0;
    window.moveSlide = function(n) {
      var wrapper = document.getElementById('about-carousel');
      var slides = wrapper ? wrapper.getElementsByClassName('carousel-item') : [];
      if (!slides.length || !wrapper) return;
      window.slideIndex += n;
      if (window.slideIndex >= slides.length) { window.slideIndex = 0; }
      if (window.slideIndex < 0) { window.slideIndex = slides.length - 1; }
      wrapper.style.transform = 'translateX(' + (-window.slideIndex * 100) + '%)';
    };
  }

  if (!window.openLightbox) {
    window.openLightbox = function(src) {
      if (src) {
        window.open(src, '_blank');
      }
    };
  }

  if (!window.closeLightbox) {
    window.closeLightbox = function() {};
  }

  if (!window.sendMsg) {
    window.sendMsg = function() {
      var status = document.getElementById('c-status');
      if (status) {
        status.className = 'form-status err';
        status.textContent = 'Browser ini tidak mendukung kirim pesan melalui formulir. Silakan gunakan browser lain.';
      } else {
        window.alert('Browser ini tidak mendukung kirim pesan melalui formulir. Silakan gunakan browser lain.');
      }
    };
  }

  if (!window._loadBlog) {
    window._loadBlog = function() {
      var grid = document.getElementById('blog-grid');
      if (grid) {
        grid.innerHTML = '<div class="loading-line">Blog tidak tersedia pada browser ini.</div>';
      }
    };
  }

  if (!window.closeBlog) {
    window.closeBlog = function() {
      var list = document.getElementById('blog-list-view');
      var detail = document.getElementById('blog-detail-view');
      if (list) list.style.display = 'block';
      if (detail) detail.style.display = 'none';
    };
  }
})();
