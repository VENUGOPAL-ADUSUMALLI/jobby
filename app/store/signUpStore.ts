import { action, makeAutoObservable, observable } from "mobx";
import { apiEndpoints } from "~/config";

interface SignUpApiResponse {
    data :{
        access_token: string,
        refresh_token: string;
    }
    
}
class SignUpStore{
    username : string="";
    first_name : string ="";
    last_name : string = "";
    email : string ="" ; 
    password : string ="";
    confirm_password : string = "";
    isLoading: boolean = false;
    error: string | null = null;
    access_token : string ="";
    refresh_token : string ="";
    inputObj : object = {}


    constructor() {
        makeAutoObservable(this);
    }
    setUsername(username: string) {
        this.username = username;
    }
    setFirstname(first_name: string) {
        this.first_name = first_name;
    }
     setLastname(last_name:string){
        this.last_name = last_name
     }
    setEmail(email:string){
        this.email = email;
    }
     setPassword(password: string) {
        this.password = password;
    }
    setConfirmPassword(confirm_password:string){
        this.confirm_password = confirm_password
    }

    setSubmitAllAtOnce(inputObj : any){
         if (inputObj.username) this.setUsername(inputObj.username);
        if (inputObj.first_name) this.setFirstname(inputObj.first_name);
        if (inputObj.last_name) this.setLastname(inputObj.last_name);
        if (inputObj.email) this.setEmail(inputObj.email);
        if (inputObj.password) this.setPassword(inputObj.password);
        if (inputObj.confirm_password) this.setConfirmPassword(inputObj.confirm_password);

    }

    setLoading(loading: boolean) {
        this.isLoading = loading;
    }

    setError(error: string | null) {
        this.error = error;
    }

    async PerformSignUp():Promise<void> {
        this.setLoading(true);
        this.setError(null);

        try {
            const res = await fetch(apiEndpoints.signup ,{
                method : "POST",
                headers :{ "Content-Type": "application/json" },
                body:JSON.stringify({
                    username : this.username,
                    email : this.email,
                    first_name : this.first_name,
                    last_name : this.last_name,
                    password : this.password,
                    confirm_password:this.confirm_password 
                })
            });
            if(!res.ok){
               const errorResponse = await res.json();  
            const errorMessage = errorResponse.message || "An unknown error occurred.";
            throw new Error(errorMessage);
            }
           const response: SignUpApiResponse = await res.json();
           const { access_token, refresh_token } = response.data;
            this.access_token = access_token;
            this.refresh_token = refresh_token;
        }
        catch(error:any){
            this.setError(error.message || "something went wrong")
        }finally{
            this.setLoading(false)
        }
    }

}
const singupStore= new SignUpStore();
export default singupStore