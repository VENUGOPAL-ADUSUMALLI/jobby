import { makeAutoObservable } from "mobx";

class JwtStore {
    jwtToken: string | null = null;
    initialized: boolean = false;

    constructor() {
        makeAutoObservable(this);
        // Initialize from localStorage
    }

    get isAuthenticated(): boolean | null {
        if (!this.initialized) return null;
        return this.jwtToken ? true : false;
    }

    initStore() {
        if (typeof window !== "undefined") {
            const accessToken = window.localStorage.getItem("at");
            this.jwtToken = accessToken ? JSON.parse(accessToken) : null;
            this.initialized = true;
        }
    }

    setJwtToken(token: string | null) {
        this.jwtToken = token;
        this.initialized = true;
        if (typeof window !== "undefined") {
            if (token) {
                window.localStorage.setItem("at", JSON.stringify(token));
            } else {
                window.localStorage.removeItem("at");
            }
        }
    }

    clearJwtToken() {
        this.jwtToken = null;
        this.initialized = true;
        if (typeof window !== "undefined") {
            window.localStorage.removeItem("at");
        }
    }

}

const jwtStore = new JwtStore();
export default jwtStore;