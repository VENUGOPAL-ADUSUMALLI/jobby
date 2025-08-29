import { makeAutoObservable, runInAction } from "mobx";
import { apiEndpoints } from "~/config";
import { JobModel } from "./models/JobModel";
import jwtStore from "./jwtStore";

export class JobStore {
    loading: boolean = true;
    error: null | string = null;
    empType: string[] = [];
    minPackage: number = 0;
    searchQuery: string = '';
    jobs: Record<string, JobModel> = {};

    constructor() {
        makeAutoObservable(this);
    }

    addEmploymentType(type: string) {
        this.empType = [...this.empType, type];
    }
    removeEmploymentType(type: string) {
        this.empType = this.empType.filter(t => t !== type);
    }

    setMinimumPackage(packageValue: number) {
        this.minPackage = packageValue;
    }

    setLoading(value: boolean) {
        this.loading = value;
    }

    setError(error: string | null) {
        this.error = error;
    }

    setJobs(jobs: Record<string, JobModel>) {
        this.jobs = jobs;
    }

    setSearchQuery(query: string) {
        this.searchQuery = query;
    }

    addJob(job: JobModel) {
        this.jobs[job.id] = job;
    }

    async fetchJobs(jwtToken: string = '') {
        const jwt = jwtToken || jwtStore.jwtToken;
        this.setLoading(true);
        this.setError(null);

        // employment_type=FULLTIME,PARTTIME&minimum_package=1000000&search=

        const params = new URLSearchParams({
            employment_type: this.empType.join(','),
            minimum_package: (this.minPackage * 100000).toString(),
            search: this.searchQuery
        });

        try {
            const res = await fetch(`${apiEndpoints.jobs}?${params.toString()}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${jwt}`
                }
            });

            if (!res.ok) {
                throw new Error("Failed to fetch jobs");
            }

            const raw = await res.json();

            // Accept multiple shapes: { jobs: [] } | { data: { jobs: [] } } | []
            const jobsArray: any[] = Array.isArray(raw)
                ? raw
                : Array.isArray(raw?.jobs)
                    ? raw.jobs
                    : Array.isArray(raw?.data?.jobs)
                        ? raw.data.jobs
                        : [];

            const normalize = (j: any) => ({
                id: j.id ?? j.jobId ?? j._id,
                title: j.title ?? j.job_title,
                rating: j.rating ?? j.avgRating,
                company_logo_url: j.company_logo_url ?? j.companyLogoUrl ?? j.company_logo,
                location: j.location,
                job_description: j.job_description ?? j.description ?? j.jobDescription,
                employment_type: j.employment_type ?? j.employmentType,
                package_per_annum: j.package_per_annum ?? j.packagePerAnnum ?? j.ctc,
            });

            runInAction(() => {
                jobsArray.forEach((job: any) => {
                    const data = normalize(job);
                    if (this.jobs[data.id]) {
                        this.jobs[data.id].updateDetails({ job_details: data }, false);
                    } else {
                        this.jobs[data.id] = new JobModel(data);
                    }
                });
            });

        } catch (error) {
            console.error("Error in fetchJobs:", error);
            runInAction(() => {
                this.setError(error instanceof Error ? error.message : "Unknown error");
            });
        } finally {
            runInAction(() => {
                this.setLoading(false);
            });
        }
    }
}

const jobStore = new JobStore();
export default jobStore;