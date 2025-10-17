// Main application functionality for Alex's Portfolio
class App {
  constructor() {
    this.init()
  }

  init() {
    this.initScrollToTop()
    this.initSmoothScrolling()
    this.initLazyLoading()
    this.initTypewriter()
    this.initSkillBars()
  }

  initScrollToTop() {
    const scrollToTopButton = document.getElementById("scroll-to-top")

    if (scrollToTopButton) {
      // Show/hide button based on scroll position
      window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
          scrollToTopButton.classList.add("visible")
        } else {
          scrollToTopButton.classList.remove("visible")
        }
      })

      // Scroll to top when clicked
      scrollToTopButton.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      })
    }
  }

  initSmoothScrolling() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute("href"))

        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }
      })
    })
  }

  initLazyLoading() {
    // Lazy loading for images
    const images = document.querySelectorAll("img[data-src]")

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target
          img.src = img.dataset.src
          img.classList.remove("lazy")
          observer.unobserve(img)
        }
      })
    })

    images.forEach((img) => imageObserver.observe(img))
  }

  initTypewriter() {
    // Typewriter effect for hero section
    const typewriterElement = document.getElementById("typewriter")

    if (typewriterElement) {
      const phrases = [
        "Entry-Level Web Developer",
        "HTML, CSS & JavaScript Enthusiast",
        "Passionate",
        "Eager to Learn and Grow",
        "Ready for My First Role",
      ]

      let currentPhrase = 0
      let currentChar = 0
      let isDeleting = false

      const typeSpeed = 100
      const deleteSpeed = 50
      const pauseTime = 2000

      function type() {
        const current = phrases[currentPhrase]

        if (isDeleting) {
          typewriterElement.textContent = current.substring(0, currentChar - 1)
          currentChar--
        } else {
          typewriterElement.textContent = current.substring(0, currentChar + 1)
          currentChar++
        }

        let speed = isDeleting ? deleteSpeed : typeSpeed

        if (!isDeleting && currentChar === current.length) {
          speed = pauseTime
          isDeleting = true
        } else if (isDeleting && currentChar === 0) {
          isDeleting = false
          currentPhrase = (currentPhrase + 1) % phrases.length
        }

        setTimeout(type, speed)
      }

      // Start typewriter effect
      setTimeout(type, 1000)
    }
  }

  initSkillBars() {
    // Animate skill bars when they come into view
    const skillBars = document.querySelectorAll(".skill-progress")

    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillBar = entry.target
            const width = skillBar.dataset.width

            // Animate the skill bar
            setTimeout(() => {
              skillBar.style.width = width + "%"
            }, 200)

            skillObserver.unobserve(skillBar)
          }
        })
      },
      {
        threshold: 0.5,
      },
    )

    skillBars.forEach((bar) => {
      skillObserver.observe(bar)
    })
  }
}

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  new App()
})

// Handle page visibility changes
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    // Page is visible, resume animations if needed
    document.body.classList.remove("page-hidden")
  } else {
    // Page is hidden, pause animations if needed
    document.body.classList.add("page-hidden")
  }
})

// Handle resize events
let resizeTimeout
window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout)
  resizeTimeout = setTimeout(() => {
    // Handle resize logic here
    window.dispatchEvent(new Event("resizeEnd"))
  }, 250)
})

// Add some encouraging console messages for fellow developers
console.log("👋 Hey there! Thanks for checking out my portfolio!")
console.log("🚀 I'm Alexis Torres, an entry-level developer looking for my first opportunity.")
console.log("💻 This site is built with vanilla HTML, CSS, and JavaScript.")
console.log("📧 Feel free to reach out: alexistorres061898@gmail.com")
