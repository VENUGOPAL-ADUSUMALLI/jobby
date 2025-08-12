export class JobModel {
    id: string;
    title?: string;
    rating?: number;
    companyLogoUrl?: string;
    location?: string;
    jobDescription?: string;
    employmentType?: string;
    packagePerAnnum?: string;
    companyWebsiteUrl?: string;
    skills?: Array<{ imageUrl: string; name: string }>;
    lifeAtCompany?: { description: string; imageUrl: string };
    similarJobs?: Array<JobModel>;
    isDetailed: boolean = false;

    constructor(data: any, isDetailed = false) {
        // Common fields (list & details)
        this.id = data.id;
        this.title = data.title;
        this.rating = data.rating;
        this.companyLogoUrl = data.company_logo_url;
        this.location = data.location;
        this.jobDescription = data.job_description;
        this.employmentType = data.employment_type;
        this.packagePerAnnum = data.package_per_annum;

        // Details fields
        if (data.company_website_url) this.companyWebsiteUrl = data.company_website_url;
        if (data.skills) {
            this.skills = data.skills.map((s: any) => ({
                imageUrl: s.image_url,
                name: s.name,
            }));
        }
        if (data.life_at_company) {
            this.lifeAtCompany = {
                description: data.life_at_company.description,
                imageUrl: data.life_at_company.image_url,
            };
        }
        if (data.similar_jobs) {
            this.similarJobs = data.similar_jobs.map((j: any) => new JobModel(j));
        }
        this.isDetailed = isDetailed;
    }

    updateDetails(data: any) {
        // Update with details data
        this.title = data.title;
        this.rating = data.rating;
        this.companyLogoUrl = data.company_logo_url;
        this.location = data.location;
        this.jobDescription = data.job_description;
        this.employmentType = data.employment_type;
        this.packagePerAnnum = data.package_per_annum;
        this.companyWebsiteUrl = data.company_website_url;
        if (data.skills) {
            this.skills = data.skills.map((s: any) => ({
                imageUrl: s.image_url,
                name: s.name,
            }));
        }
        if (data.life_at_company) {
            this.lifeAtCompany = {
                description: data.life_at_company.description,
                imageUrl: data.life_at_company.image_url,
            };
        }
        if (data.similar_jobs) {
            this.similarJobs = data.similar_jobs.map((j: any) => new JobModel(j));
        }
        this.isDetailed = true;
    }
}