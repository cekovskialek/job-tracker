export type ApplicationStatus = 'Applied' | 'Interview' | 'Offer' | 'Rejected';

export type ApplicationCV = {
  uri: string;      // e.g. content://... or file://...
  name: string;     // e.g. "Alek_CV.pdf"
  type?: string;    // e.g. "application/pdf"
};

export type Application = {
  id: string;

  company: string;
  position: string;
  status: ApplicationStatus;

  deadlineDate?: string;

  contactName?: string;
  contactLink?: string;

  notes?: string;

  cv?: ApplicationCV; // ✅ NEW: attached CV
};
