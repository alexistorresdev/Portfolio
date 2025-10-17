// Projects page functionality
class ProjectsManager {
  constructor() {
    this.init()
  }

  init() {
    this.bindFilterEvents()
  }

  bindFilterEvents() {
    const filterButtons = document.querySelectorAll(".filter-btn")
    const projectCards = document.querySelectorAll(".project-card-detailed")

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.getAttribute("data-filter")

        // Update active button
        filterButtons.forEach((btn) => btn.classList.remove("active"))
        button.classList.add("active")

        // Filter projects
        projectCards.forEach((card) => {
          const categories = card.getAttribute("data-category")

          if (filter === "all" || categories.includes(filter)) {
            card.style.display = "block"
            card.classList.add("animate-fade-in-up")
          } else {
            card.style.display = "none"
          }
        })
      })
    })
  }
}

// Initialize projects manager
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".projects-grid-detailed")) {
    new ProjectsManager()
  }
})
