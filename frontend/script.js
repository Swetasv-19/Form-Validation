const backendURL = "http://localhost:5000/api/auth";

// Redirect to signup page
function goToSignup() {
  window.location.href = "signup.html";
}

// Utility: show message inside page
function showMessage(elementId, text, type) {
  const msg = document.getElementById(elementId);
  if (!msg) return;

  msg.textContent = text;
  msg.className = "message " + (type === "success" ? "success" : "error");
}

// ---------------- LOGIN ----------------
async function login() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  showMessage("loginMsg", "", "");

  if (!username || !password) {
    showMessage("loginMsg", "Please give access to all controls to enter cosmos🌌", "error");
    return;
  }

  try {
    const res = await fetch(`${backendURL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
      showMessage("loginMsg", data.msg || "⚠️ Mission aborted. Check your login data.", "error");
      return;
    }

    showMessage("loginMsg", data.msg, "success");

  } catch (err) {
    showMessage("loginMsg", "📡Mission control not responding", "error");
  }
}

// ---------------- SIGNUP ----------------
async function signup() {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

  const user = {
    name: document.getElementById("name").value,
    username: document.getElementById("username").value,
    email: document.getElementById("email").value,
    dob: document.getElementById("dob").value,
    phone: document.getElementById("phone").value,
    gender: document.getElementById("gender").value,
    password: document.getElementById("password").value,
    confirmPassword: document.getElementById("confirmPassword").value
  };

  showMessage("signupMsg", "", "");

  // Basic empty check
  for (let key in user) {
    if (!user[key]) {
      showMessage("signupMsg", "Please give access to all controls to enter cosmos🌌", "error");
      return;
    }
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(user.email)) {
  showMessage(
    "signupMsg",
    "📧 Invalid email format. Check mission contact address.",
    "error"
  );
  return;
}


  // Password validation
  if (!passwordRegex.test(user.password)) {
    showMessage(
      "signupMsg",
      "Password must have 8 chars, uppercase, lowercase, number & special character",
      "error"
    );
    return;
  }

  if (user.password !== user.confirmPassword) {
    showMessage("signupMsg", "⚠️ Passwords do not match", "error");
    return;
  }

  try {
    const res = await fetch(`${backendURL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    });

    const data = await res.json();

    if (!res.ok) {
      showMessage("signupMsg", data.msg || "🛑 Security breach prevented. Try again.", "error");
      return;
    }

    showMessage("signupMsg", data.msg, "success");

    // Redirect after short delay
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);

  } catch (err) {
    showMessage("signupMsg", "📡Mission control not responding", "error");
  }
}
