import axios from "axios";

const TOKEN =
  "Bearer de68ea1444f493d60b73b7feac38f56143c88602d6143d1e3fbb5bd8aa16f850";
const api = axios.create({
  baseURL: "https://gorest.co.in/public/v2",
  headers: {
    Authorization: TOKEN,
    "Content-Type": "application/json",
  },
});

export default api;
