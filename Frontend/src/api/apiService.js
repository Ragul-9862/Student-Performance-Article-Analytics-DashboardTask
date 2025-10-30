// src/api/apiService.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",

});

export const API_BASE_URL = "http://localhost:5000"; // or your backend domain
export const STORAGE_URL = `${API_BASE_URL}/uploads`; // where images are served

API.interceptors.request.use((req) => {
  let token = localStorage.getItem("token");

  // Remove unwanted text or null tokens
  if (token && token !== "null" && token !== "undefined") {
    // if token already includes "Bearer", don’t add again
    if (!token.startsWith("Bearer ")) {
      token = `Bearer ${token}`;
    }
    req.headers.Authorization = token;
  } else {
    delete req.headers.Authorization;
  }

  return req;
});

// ✅ Handle 401 errors gracefully
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      console.warn("⚠️ 401 Unauthorized — token invalid or expired");
     
    }
    return Promise.reject(err);
  }
);

// ====================== ANALYTICS ======================
export const getTeacherDashboard = () => API.get("/analytics/teacher-dashboard");
export const getViewsPerArticle = () => API.get("/analytics/views-per-article");
export const getMostViewedCategories = () => API.get("/analytics/categories");
export const getStudentProgress = () => API.get("/analytics/student-progress");

// ====================== ARTICLES CRUD ======================
export const createArticle = (formData) =>
  API.post("/articles", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateArticle = (id, formData) =>
  API.put(`/articles/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteArticle = (id) => API.delete(`/articles/${id}`);
export const listArticles = (params = {}) => API.get("/articles", { params });

// ====================== STUDENT HIGHLIGHTS ======================
export const listArticlesstudents = (params = {}) =>
  API.get("/articles", { params });

export const getArticle = (id) => API.get(`/articles/${id}`);
export const track = (payload) => API.post("/tracking", payload);
export const createHighlight = (payload) =>
  API.post("/student/highlights", payload);
export const getHighlightsForArticle = (articleId) =>
  API.get(`/student/highlights/${articleId}`);
export const getAllHighlights = () => API.get("/student/highlights");
export const getStudentProgressstudents = () =>
  API.get("/analytics/student-progress");



// ====================== CATEGORIES ======================
export const getCategoriesList = () => API.get("/categories");
export const createCategory = (payload) => API.post("/categories", payload);


export default API;
