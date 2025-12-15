export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface AuditResult {
  analysis: string;
  scores: Array<{
    subject: string;
    A: number;
    fullMark: number;
  }>;
}

export enum BookingType {
  WEBSITE = 'Website Build',
  SOCIAL = 'Social Media Management',
  AUDIT = 'Digital Audit Review',
  OTHER = 'Other'
}