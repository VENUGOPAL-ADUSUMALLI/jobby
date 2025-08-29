
export const baseUrl = "https://apis.ccbp.in";
export const localHostUrl = "http://127.0.0.1:8000"

export const apiEndpoints = {
  login: `${localHostUrl}/user/login/`,
  profile: `${baseUrl}/profile`,
  jobs: `${localHostUrl}/jobs/get/all_jobs`,
  signup : `${localHostUrl}/user/signup/`
};