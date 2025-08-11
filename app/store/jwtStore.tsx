import { makeAutoObservable } from "mobx";

class JwtStore {
    jwtToken: string | null = null;

    constructor() {
        makeAutoObservable(this);
        // Initialize from localStorage
    }

    get isAuthenticated() {
        return !!this.jwtToken;
    }

    initStore() {
        if (typeof window !== "undefined") {
            this.jwtToken = window.localStorage.getItem("at");
        }
    }

    setJwtToken(token: string | null) {
        this.jwtToken = token;
    }

}

const jwtStore = new JwtStore();
export default jwtStore;