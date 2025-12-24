let token = localStorage.getItem("token");

async function registerUser() {
  const username = regUser.value;
  const password = regPass.value;

  if (!username || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    await axios.post("http://localhost:5000/auth/register", {
      username,
      password
    });

    alert("Registered successfully! Now login.");
    regUser.value = "";
    regPass.value = "";

  } catch (error) {
    alert(error.response?.data?.message || "Registration failed");
  }
}

async function loginUser() {
  const username = logUser.value;
  const password = logPass.value;

  if (!username || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await axios.post("http://localhost:5000/auth/login", {
      username,
      password
    });

    localStorage.setItem("token", res.data.token);
    alert("Login successful");

    window.location.href = "dashboard.html";

  } catch (error) {
    alert(error.response?.data?.message || "Invalid username or password");
  }
}
