




    const fabToggle = document.getElementById("fab-toggle");
    const fabDropdown = document.getElementById("fab-dropdown");

    fabToggle.addEventListener("click", () => {
      if (fabDropdown.style.display === "flex") {
        fabDropdown.style.display = "none";
      } else {
        fabDropdown.style.display = "flex";
      }
    });

    document.addEventListener("click", (e) => {
      if (!fabToggle.contains(e.target) && !fabDropdown.contains(e.target)) {
        fabDropdown.style.display = "none";
      }
    });


    // ===========================
        const scrollBtn = document.getElementById("scrollTopBtn");

    // Show button after scrolling 200px
    window.onscroll = function () {
      if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollBtn.style.display = "block";
      } else {
        scrollBtn.style.display = "none";
      }
    };

    // Scroll to top on click
    scrollBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });

    $(document).ready(function(){
      $('a.nav-link').on('click', function(e) {
        if (this.hash !== '') {
          e.preventDefault();
          const hash = this.hash;
          $('html, body').animate({
            scrollTop: $(hash).offset().top - 70 // adjust offset for fixed navbar
          }, 800);
        }
      });
    });




    function isInViewport(el) {
      const elementTop = $(el).offset().top;
      const elementBottom = elementTop + $(el).outerHeight();
      const viewportTop = $(window).scrollTop();
      const viewportBottom = viewportTop + $(window).height();
      return elementBottom > viewportTop && elementTop < viewportBottom;
    }

    function revealOnScroll() {
      $('.reveal-left, .reveal-right, .reveal-bottom').each(function () {
        if (isInViewport(this)) {
          $(this).addClass('visible');
        }
      });
    }

    $(document).ready(function () {
      revealOnScroll(); // On page load
      $(window).on('scroll resize', function () {
        revealOnScroll(); // On scroll/resize
      });
    });

