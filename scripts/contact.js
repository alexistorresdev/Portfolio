// Contact form functionality
class ContactManager {
  constructor() {
    this.form = document.getElementById("contact-form")
    this.successMessage = document.getElementById("form-success")
    this.init()
  }

  init() {
    if (this.form) {
      this.bindFormEvents()
    }
  }

  bindFormEvents() {
    this.form.addEventListener("submit", (e) => {
      e.preventDefault()
      this.handleFormSubmit()
    })
  }

  async handleFormSubmit() {
    const formData = new FormData(this.form)
    const data = Object.fromEntries(formData.entries())

    // Add loading state
    const submitButton = this.form.querySelector('button[type="submit"]')
    const originalText = submitButton.textContent
    submitButton.textContent = "Sending..."
    submitButton.disabled = true

    try {
      // Simulate form submission (replace with actual endpoint)
      await this.simulateFormSubmission(data)

      // Show success message
      this.showSuccessMessage()

      // Reset form
      this.form.reset()
    } catch (error) {
      console.error("Form submission error:", error)
      alert("There was an error sending your message. Please try again.")
    } finally {
      // Reset button
      submitButton.textContent = originalText
      submitButton.disabled = false
    }
  }

  async simulateFormSubmission(data) {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Form data:", data)
        resolve()
      }, 1000)
    })
  }

  showSuccessMessage() {
    this.form.style.display = "none"
    this.successMessage.style.display = "block"
    this.successMessage.scrollIntoView({ behavior: "smooth" })
  }
}

// Initialize contact manager
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("contact-form")) {
    new ContactManager()
  }
})
