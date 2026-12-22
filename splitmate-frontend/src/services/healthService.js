import api from "./api";
export async function getHealthStatus() {
    const responce = await api.get('/health')
    return responce.data;
}