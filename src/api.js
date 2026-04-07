import axios from "axios";

const API = axios.create({
    baseURL: "http://192.168.198.1:8080",
});

export default API;