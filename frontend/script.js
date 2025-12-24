let token = "";

async function registerUser() {
  try {
    const username = document.getElementById("regUser").value;
    const password = document.getElementById("regPass").value;

    await axios.post("http://localhost:5000/auth/register", {
      username,
      password
    });

    alert("Registered successfully! Now login.");
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Registration failed");
  }
}

async function loginUser() {
  try {
    const username = document.getElementById("logUser").value;
    const password = document.getElementById("logPass").value;

    const res = await axios.post("http://localhost:5000/auth/login", {
      username,
      password
    });

    token = res.data.token;
    alert("Login successful!");
    loadFiles();
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Login failed");
  }
}

async function uploadFile() {
  try {
    if (!token) {
      alert("Please login first");
      return;
    }

    const fileInput = document.getElementById("fileInput");
    if (fileInput.files.length === 0) {
      alert("Select a file first");
      return;
    }

    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append("file", file);

    await axios.post("http://localhost:5000/file/upload", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data"
      }
    });

    alert("File uploaded!");
    fileInput.value = "";
    loadFiles();
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Upload failed");
  }
}

async function loadFiles() {
  try {
    if (!token) return;

    const res = await axios.get("http://localhost:5000/file/list", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const fileList = document.getElementById("fileList");
    fileList.innerHTML = "";

    res.data.forEach((file) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.textContent = file.originalName + " (" + new Date(file.uploadDate).toLocaleString() + ")";
      link.href = "#";
      link.onclick = () => downloadFile(file.filename);
      li.appendChild(link);
      fileList.appendChild(li);
    });
  } catch (err) {
    console.error(err);
    alert("Failed to load files");
  }
}

async function downloadFile(filename) {
  try {
    const res = await axios.get(`http://localhost:5000/file/download/${filename}`, {
      headers: {
        Authorization: `Bearer ${token}`
      },
      responseType: "blob"
    });

    const blob = new Blob([res.data]);
    const url = window.URL.createObjectURL(blob);

    // Ask backend for original filename
    const fileInfo = await axios.get("http://localhost:5000/file/list", {
      headers: { Authorization: `Bearer ${token}` }
    });

    const fileData = fileInfo.data.find(f => f.filename === filename);

    // Correct filename
    const originalName = fileData ? fileData.originalName : filename;

    const a = document.createElement("a");
    a.href = url;
    a.download = originalName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);

  } catch (err) {
    console.error(err);
    alert("Download failed");
  }
}

