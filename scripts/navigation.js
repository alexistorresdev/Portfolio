// Navigation management
class NavigationManager {
  constructor() {
    this.nav = document.querySelector(".nav")
    this.mobileMenuToggle = document.getElementById("mobile-menu-toggle")
    this.navMenu = document.getElementById("nav-menu")
    this.body = document.body
    this.init()
  }

  init() {
    this.handleScroll()
    this.bindEvents()
    this.setActiveLink()
    this.handleResize()
  }

  handleScroll() {
    let lastScrollY = window.scrollY

    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY


      // Handle scroll to top button
      const scrollToTopBtn = document.getElementById("scroll-to-top")
      if (scrollToTopBtn) {
        if (currentScrollY > 300) {
          scrollToTopBtn.classList.add("visible")
        } else {
          scrollToTopBtn.classList.remove("visible")
        }
      }

      lastScrollY = currentScrollY
    })
  }

  bindEvents() {
    // Mobile menu toggle
    if (this.mobileMenuToggle) {
      this.mobileMenuToggle.addEventListener("click", (e) => {
        e.stopPropagation()
        this.toggleMobileMenu()
      })
    }

    // Close mobile menu when clicking on links
    const navLinks = document.querySelectorAll(".nav-link")
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        this.closeMobileMenu()
      })
    })

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!this.nav.contains(e.target) && this.navMenu.classList.contains("active")) {
        this.closeMobileMenu()
      }
    })

    // Close mobile menu on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.navMenu.classList.contains("active")) {
        this.closeMobileMenu()
      }
    })

    // Scroll to top button
    const scrollToTopBtn = document.getElementById("scroll-to-top")
    if (scrollToTopBtn) {
      scrollToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      })
    }
  }

  toggleMobileMenu() {
    const isActive = this.mobileMenuToggle.classList.contains("active")

    if (isActive) {
      this.closeMobileMenu()
    } else {
      this.openMobileMenu()
    }
  }

  openMobileMenu() {
    this.mobileMenuToggle.classList.add("active")
    this.navMenu.classList.add("active")
    this.body.style.overflow = "hidden" // Prevent background scrolling

    // Add focus trap
    this.trapFocus()
  }

  closeMobileMenu() {
    this.mobileMenuToggle.classList.remove("active")
    this.navMenu.classList.remove("active")
    this.body.style.overflow = "" // Restore scrolling

    // Remove focus trap
    this.removeFocusTrap()
  }

  trapFocus() {
    const focusableElements = this.navMenu.querySelectorAll(
      'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select',
    )
    const firstFocusableElement = focusableElements[0]
    const lastFocusableElement = focusableElements[focusableElements.length - 1]

    // Focus first element
    if (firstFocusableElement) {
      firstFocusableElement.focus()
    }

    this.focusTrapHandler = (e) => {
      if (e.key === "Tab") {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusableElement) {
            lastFocusableElement.focus()
            e.preventDefault()
          }
        } else {
          if (document.activeElement === lastFocusableElement) {
            firstFocusableElement.focus()
            e.preventDefault()
          }
        }
      }
    }

    document.addEventListener("keydown", this.focusTrapHandler)
  }

  removeFocusTrap() {
    if (this.focusTrapHandler) {
      document.removeEventListener("keydown", this.focusTrapHandler)
      this.focusTrapHandler = null
    }
  }

  handleResize() {
    window.addEventListener("resize", () => {
      // Close mobile menu on resize to desktop
      if (window.innerWidth > 768 && this.navMenu.classList.contains("active")) {
        this.closeMobileMenu()
      }
    })
  }

  setActiveLink() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html"
    const navLinks = document.querySelectorAll(".nav-link")

    navLinks.forEach((link) => {
      link.classList.remove("active")
      const href = link.getAttribute("href")

      if (
        href === currentPage ||
        (currentPage === "" && href === "index.html") ||
        (currentPage === "index.html" && href === "#home")
      ) {
        link.classList.add("active")
      }
    })
  }
}

// Initialize navigation manager
document.addEventListener("DOMContentLoaded", () => {
  new NavigationManager()
})
