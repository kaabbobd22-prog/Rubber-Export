import axios from 'axios';

const API = axios.create({
    // Render-e deploy korar por je URL pabe sheta ekhane bosaobe
    baseURL: 'https://rubber-export.onrender.com/api' 
});

export default API;