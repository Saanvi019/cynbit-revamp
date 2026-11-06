export interface StudentDiary {
  id: string;
  name: string;
  image: string;
  designation: string; // e.g. Course or Designation
  description: string;
  additionalInfo?: string;
  quote?: string;
}

