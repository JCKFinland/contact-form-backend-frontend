const form = document.getElementById("contactForm");
const status = document.getElementById("status");


const button = form.querySelector('button');

button.disabled = true;
button.textContent = "Sending...";

button.disabled = false;
button.textContent = "Send Message";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  status.textContent = "Sending...";

  try {
    const res = await fetch("http://localhost:5000/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    const data = await res.json();

    if (data.success) {
      status.textContent = "Message sent successfully!";
      form.reset();
    } else {
      status.textContent = data.error;
    }
  } catch (err) {
    status.textContent = "Server error. Please try again.";
  }
});
