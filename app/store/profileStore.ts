import { makeAutoObservable } from "mobx";
import { apiEndpoints } from "~/config";

interface ProfileApiResponse {
  profile_details: {
    name: string;
    profile_image_url: string;
    short_bio: string;
  };
}

export class ProfileStore {
    isLoading: boolean = true;
    error: null | string = null;
    data: ProfileModel | null = null;

    constructor(){
        makeAutoObservable(this);
    }

    async fetchProfile(jwtToken: string){
        this.isLoading = true;
        this.error = null;

        try {
            const res = await fetch(apiEndpoints.profile, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${jwtToken}`
                }
            });

            if (!res.ok) {
                throw new Error("Failed to fetch profile");
            }
            const apiRes:ProfileApiResponse = await res.json();

            this.data = new ProfileModel(apiRes);

        } catch (error) {
            this.error = error instanceof Error ? error.message : "Unknown error";
        }finally{
            this.isLoading = false;
        }
    }
}

export class ProfileModel {
    name: string;
    avatarUrl: string;
    shortBio: string;

    constructor(data: ProfileApiResponse) {
        const { profile_details } = data;
        this.name = profile_details.name;
        this.avatarUrl = profile_details.profile_image_url;
        this.shortBio = profile_details.short_bio;
    }
}

export const profileStore = new ProfileStore();
export default profileStore;