import { defineStore } from "pinia";
import axios from "axios";
import router from "@/router/index.js";
export const useAuthStore = defineStore("auth", {
    state: () => ({
        user_id: null,
        token: null,
        isAuthenticated: false,
    }),
    getters: {
        user_id: (state) => state.user_id,
        isLoggedIn: (state) => state.isAuthenticated && !!state.token,
    },
    actions: {
        async login(credentials) {
            try {
                const result = await axios.post("http://127.0.0.1:8000/api/login",credentials);
                console.log(result.data);
                if (result.data) {
                    this.token = result.data.token;
                   // this.user_id = result.data.user_id;
                    this.isAuthenticated = true;
                    localStorage.setItem("token", result.data.token);
                    console.log("Connexion réussie!");
                    return { success: true };
                } else {
                    throw new Error("Échec de la connexion");
                }
            } catch (error) {
                console.error("Erreur connexion JWT:", error);
                this.error = error.message;
                this.resetAuth();
                throw error;
            } finally {
                this.loading = false;
            }
        },
        async register(credentials) {
            try {
                const result = await axios.post("http://127.0.0.1:8000/api/register",credentials);
                console.log(result.data);
                if (result.data) {
                    console.log("Inscription réussie!");
                    return { success: true };
                } else {
                    throw new Error("Échec de l'inscription");
                }
            } catch (error) {
                console.error("Erreur Inscription:", error);
                this.error = error.message;
                this.resetAuth();
                throw error;
            } finally {
                this.loading = false;
            }
        },
        logout() {
            console.log("Déconnexion...");
            this.resetAuth();
            router.push("/login");
        },
        getToken() {
            return this.token;
        },
        resetAuth() {
            this.user = null;
            this.token = null;
            this.isAuthenticated = false;

        },
    },
});