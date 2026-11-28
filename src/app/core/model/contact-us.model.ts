export interface ContactUs {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  message: string;
  botcheck?: string;
}

export interface PostContactUs {
  status: {
    code: number;
    message: string;
  };
  data: {
    submittedAt: string;
  } | null;
}