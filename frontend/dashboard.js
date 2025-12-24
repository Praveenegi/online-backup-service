let token = localStorage.getItem("token");

function checkAuth() {
  if (!token) window.location.href = "login.html";
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

async function uploadFile() {
  const file = document.getElementById("fileInput").files[0];
  if (!file) return alert("Select file!");

  const formData = new FormData();
  formData.append("file", file);

  await axios.post("http://localhost:5000/file/upload", formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data"
    }
  });

  loadFiles();
}

async function loadFiles() {
  const res = await axios.get("http://localhost:5000/file/list", {
    headers: { Authorization: `Bearer ${token}` }
  });
  
  const fileList = document.getElementById("fileList");
  fileList.innerHTML = "";

  res.data.forEach(file => {
    fileList.innerHTML += `
      <li>
        ${file.originalName}
        <button onclick="downloadFile('${file.filename}')">Download</button>
        <button onclick="deleteFileFunc('${file.filename}')">Delete</button>
      </li>
    `;
  });
}

async function downloadFile(filename) {
  const res = await axios.get(`http://localhost:5000/file/download/${filename}`, {
    headers: { Authorization: `Bearer ${token}` },
    responseType: "blob"
  });

  const blob = new Blob([res.data]);
  const url = window.URL.createObjectURL(blob);

  const temp = document.createElement("a");
  temp.href = url;
  temp.download = filename;
  temp.click();

  temp.remove();
  window.URL.revokeObjectURL(url);
}

async function deleteFileFunc(filename) {
  await axios.delete(`http://localhost:5000/file/delete/${filename}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  loadFiles();
}
