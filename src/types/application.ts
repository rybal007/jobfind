export type ApplicationStatus = "saved" | "applied" | "interview" | "offer" | "rejected";

export type Application = {
  id: string;
  jobId: string;
  status: ApplicationStatus;
};
