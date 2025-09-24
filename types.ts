export enum ApplicationStatus {
  Applied = 'Applied',
  Interviewing = 'Interviewing',
  Offer = 'Offer',
  Rejected = 'Rejected',
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: ApplicationStatus;
  dateApplied: string;
  link: string;
  notes?: string;
  jobDescription?: string;
}

export enum AIFeature {
  ResumeAnalysis = 'Resume Analysis',
  CoverLetter = 'Cover Letter Generation',
  InterviewPrep = 'Interview Preparation',
}