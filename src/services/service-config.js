import axios from "axios";

let service = axios.create({
  baseURL: "http://localhost:3400"
});

// Isso aqui vai ser usado em todas as requisicoes.
service.interceptors.request.use((config) => {
    config.headers.Authorization = localStorage.getItem("token"); //Aqui pego dinamicamente o token do localstore
    config.headers["Content-Type"] = "application/json"; //Aqui eu defino que o conteudo é JSON

    return config;
});

export default service;