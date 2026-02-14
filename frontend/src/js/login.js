console.log("LOGIN JS LOADED");

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // 🔥 MUST

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  })
    .then(res => res.json())
    .then(data => {
      console.log("LOGIN RESPONSE:", data); // DEBUG

      if (!data.success) {
        alert("❌ Invalid email or password");
        return;
      }

      // ✅ SAVE USER
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("✅ Login Successful");

      // ✅ REDIRECT
      window.location.href = "dashboard.html";
    })
    .catch(err => {
      alert("❌ Server error");
      console.log(err);
    });
});
