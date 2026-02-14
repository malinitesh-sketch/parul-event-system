console.log("REGISTER JS LOADED");

const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // 🔥 MOST IMPORTANT

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (password !== confirm) {
    alert("Password mismatch");
    return;
  }

  fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: name,
      email: email,
      password: password
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        alert("Registration Successful");
        window.location.href = "login.html";
      } else {
        alert(data.message);
      }
    })
    .catch(err => {
      alert("Server error");
      console.log(err);
    });
});
