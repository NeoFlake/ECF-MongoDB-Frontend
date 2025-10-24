import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000"
});

api.interceptors.request.use(req => {
    if (req.url.includes()) {
        const isAuthenticated = localStorage.getItem("isAuthenticated");
        const token = btoa(`${isAuthenticated}`);
        req.headers["Authorization"] = `Basic ${token}`;
    }
    return req;
});

export default api;