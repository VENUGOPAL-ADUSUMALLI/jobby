import { action, makeAutoObservable } from "mobx";
import { apiEndpoints } from "~/config";

interface LoginApiResponseCCBP { jwt_token: string }
interface LoginApiResponseLocal {
    data?: { access_token?: string; refresh_token?: string };
    access_token?: string;
    refresh_token?: string;
}

class LoginStore {
    // @observable
    username: string = ""; // kept for backward-compat if needed
    email: string = "";
    // @observable
    password: string = "";
    // @observable
    isLoading: boolean = false;
    // @observable
    error: string | null = null;
    // @observable
    jwtToken: string | null = null;

    constructor() {
        makeAutoObservable(this);
    }

    // @action.bound
    setUsername(username: string) {
        this.username = username;
    }

    setEmail(email: string) {
        this.email = email;
    }

    // @action.bound
    setPassword(password: string) {
        this.password = password;
    }

    // @action.bound
    setLoading(loading: boolean) {
        this.isLoading = loading;
    }

    // @action.bound
    setError(error: string | null) {
        this.error = error;
    }

    async performLogin(): Promise<void> {
        this.setLoading(true);
        this.setError(null);

        try {
            const res = await fetch(apiEndpoints.login, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: this.email || this.username,
                    password: this.password
                })
            });

            if (!res.ok) {
                throw new Error("Invalid username or password");
            }

            const response: LoginApiResponseCCBP | LoginApiResponseLocal = await res.json();
            // Try multiple shapes: CCBP { jwt_token }, local { data: { access_token } } or flat { access_token }
            const jwtToken =
                (response as LoginApiResponseCCBP)?.jwt_token ||
                (response as LoginApiResponseLocal)?.data?.access_token ||
                (response as LoginApiResponseLocal)?.access_token ||
                null;

            if (!jwtToken) {
                throw new Error("Login response missing token");
            }

            this.jwtToken = jwtToken;

        } catch (error: any) {
            this.setError(error.message || "Something went wrong");
        } finally {
            this.setLoading(false);
        }

    }
}

const loginStore = new LoginStore();
export default loginStore;
