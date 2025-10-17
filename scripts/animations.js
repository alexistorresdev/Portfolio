// Animation management
class AnimationManager {
  constructor() {
    this.init()
  }

  init() {
    this.initIntersectionObserver()
    this.initTypewriter()
    this.initSkillBars()
  }

  initIntersectionObserver() {
    const options = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
        }
      })
    }, options)

    // Observe sections for fade-in animations
    const sections = document.querySelectorAll("section")
    sections.forEach((section) => {
      section.classList.add("fade-in-section")
      observer.observe(section)
    })

    // Observe cards and other elements
    const cards = document.querySelectorAll(".project-card, .contact-method, .timeline-item")
    cards.forEach((card) => {
      card.classList.add("fade-in-section")
      observer.observe(card)
    })
  }

  initTypewriter() {
    const typewriterElement = document.getElementById("typewriter")
    if (!typewriterElement) return

    const texts = ["Front-End Developer", "UI/UX Enthusiast", "Problem Solver"]

    let textIndex = 0
    let charIndex = 0
    let isDeleting = false
    let typeSpeed = 100

    const type = () => {
      const currentText = texts[textIndex]

      if (isDeleting) {
        typewriterElement.textContent = currentText.substring(0, charIndex - 1)
        charIndex--
        typeSpeed = 50
      } else {
        typewriterElement.textContent = currentText.substring(0, charIndex + 1)
        charIndex++
        typeSpeed = 100
      }

      if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000
        isDeleting = true
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false
        textIndex = (textIndex + 1) % texts.length
        typeSpeed = 500
      }

      setTimeout(type, typeSpeed)
    }

    type()
  }

  initSkillBars() {
    const skillBars = document.querySelectorAll(".skill-progress")

    const animateSkillBars = () => {
      skillBars.forEach((bar) => {
        const width = bar.getAttribute("data-width")
        if (width) {
          setTimeout(() => {
            bar.style.width = width + "%"
          }, 500)
        }
      })
    }

    // Animate skill bars when they come into view
    const skillsSection = document.querySelector(".skills-section, .skills-preview")
    if (skillsSection) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateSkillBars()
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.5 },
      )

      observer.observe(skillsSection)
    }
  }
}

// Initialize animation manager
document.addEventListener("DOMContentLoaded", () => {
  new AnimationManager()
})
