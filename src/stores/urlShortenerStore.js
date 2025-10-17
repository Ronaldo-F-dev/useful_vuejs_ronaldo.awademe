import {defineStore} from "pinia";
import axios from "axios";

export const useLinksStore = defineStore("links", {
    state: () => ({
        user_id: null,
        token: null,
        isAuthenticated: false,


    }),
    getters: {

    },
    actions: {
        async fetchLinks() {
            const token  = localStorage.getItem("token");
            const rep = await axios.get("http://127.0.0.1:8000/api/links",{
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return rep.data;
        },
        async addLink(data) {
            const token  = localStorage.getItem("token");
            const rep = await axios.post("http://127.0.0.1:8000/api/shorten", data,{
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                }
            });
            console.log(data);
            return rep.data;
        }
    }
});