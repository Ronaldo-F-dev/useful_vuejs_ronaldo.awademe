import {defineStore} from "pinia";
import axios from "axios";

export const useModulesStore = defineStore("modules", {
    state: () => ({
        user_id: null,
        token: null,
        isAuthenticated: false,


    }),
    getters: {

    },
    actions: {
        async getModules() {
            const response = await axios.get("http://127.0.0.1:8000/api/modules");
            return response.data;
        },
        async activate(id) {
            const token  = localStorage.getItem("token");
            return await axios.post(`http://127.0.0.1:8000/api/modules/${id}/activate`, {}, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
        },
        async deactivate(id) {
            const token  = localStorage.getItem("token");
            return await axios.post(`http://127.0.0.1:8000/api/modules/${id}/deactivate`, {}, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
        }
    }
});