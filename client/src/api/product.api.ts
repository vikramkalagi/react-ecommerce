import api from "./axios";
import { ENDPOINTS } from "./endpoints";

export const productApi = {

    getAll() {
        return api.get(ENDPOINTS.PRODUCTS);
    },

    getById(id:number) {
        return api.get(`${ENDPOINTS.PRODUCTS}/${id}`);
    },

    create(data : any) {
        return api.post(ENDPOINTS.PRODUCTS,data);
    },

    update(id:number,data:any) {
        return api.put(`${ENDPOINTS.PRODUCTS}/${id}`,data);
    },

    delete(id: number) {
        return api.delete(`${ENDPOINTS.PRODUCTS}/${id}`);
    }

};