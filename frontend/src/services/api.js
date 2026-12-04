import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",
  timeout: 180000, // 3 minutes for multi-batch embedding
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.detail ||
      (err.code === "ECONNABORTED"
        ? "Request timed out. Longer videos may take extra time on first processing."
        : "Unable to reach the server. If deployed on free hosting, it may be waking up—please retry in 30–60 seconds.");
    return Promise.reject(new Error(message));
  }
);

export const checkHealth = () => api.get("/api/health").then((r) => r.data);

export const processVideo = (url) =>
  api.post("/api/videos/process", { url }).then((r) => r.data);

export const askQuestion = (video_id, question, chat_history) =>
  api.post("/api/chat", { video_id, question, chat_history }).then((r) => r.data);

export const listVideos = () => api.get("/api/videos").then((r) => r.data);

export const getVideo = (videoId) =>
  api.get(`/api/videos/${videoId}`).then((r) => r.data);
