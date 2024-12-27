import axios from "axios";

export default axios.create({
    baseURL: "https://api.hufsbus.klr.kr",
    // baseURL: "http://localhost:8080",
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true
})