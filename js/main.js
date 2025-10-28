var currentPage = window.location.pathname.split("/").pop();

if (currentPage === "register.html") {
  var signUpBtn = document.getElementById("signUpBtn");

  signUpBtn.addEventListener("click", function () {
    var name = document.getElementById("regName").value.trim();
    var email = document.getElementById("regEmail").value.trim();
    var password = document.getElementById("regPassword").value.trim();

    if (name === "" || email === "" || password === "") {
      alert("⚠️ Please fill in all fields");
      return;
    }

    var users = JSON.parse(localStorage.getItem("users")) || [];

    var existingUser = users.find(function (u) {
      return u.email === email;
    });

    if (existingUser) {
      alert("❌ This email is already registered. Try another one.");
      return;
    }

    var newUser = { name: name, email: email, password: password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("✅ Registration successful! Redirecting to login...");
    window.location.href = "index.html";
  });
}

if (currentPage === "index.html") {
  var loginBtn = document.getElementById("loginBtn");

  loginBtn.addEventListener("click", function () {
    var email = document.getElementById("loginEmail").value.trim();
    var password = document.getElementById("loginPassword").value.trim();

    if (email === "" || password === "") {
      alert("⚠️ Please fill in all fields");
      return;
    }

    var users = JSON.parse(localStorage.getItem("users")) || [];

    var user = users.find(function (u) {
      return u.email === email && u.password === password;
    });

    if (user) {
      localStorage.setItem("currentUser", user.name);
      alert("✅ Login successful! Redirecting...");
      window.location.href = "home.html";
    } else {
      alert("❌ Incorrect email or password");
    }
  });
}

if (currentPage === "home.html") {
  var usernameDisplay = document.getElementById("username");
  var logoutBtn = document.getElementById("logoutBtn");

  var currentUser = localStorage.getItem("currentUser");

  if (!currentUser) {
    alert("⚠️ You must log in first!");
    window.location.href = "index.html";
  } else {
    usernameDisplay.textContent = currentUser;
  }

  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("currentUser");
    alert("👋 Logged out successfully!");
    window.location.href = "index.html";
  });
}
