import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api/",
  withCredentials: true, // WAJIB untuk mengirim cookie session
  withXSRFToken: true,   // Menambahkan ini agar axios otomatis mengirim token dari cookie XSRF-TOKEN
  headers: {
    "X-Requested-With": "XMLHttpRequest",
    "Accept": "application/json",
  },
});

export default api;