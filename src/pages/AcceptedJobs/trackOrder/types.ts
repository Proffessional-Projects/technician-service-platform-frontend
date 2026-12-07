export interface Service {
  description: string;
  rate: string;
  tax: string;
  amount: string;
}

export interface InvoiceFormData {
  senderName: string;
  senderAddress: string;
  senderCity: string;
  clientName: string;
  clientAddress: string;
  clientCity: string;
  issueDate: string;
  dueDate: string;
  services: Service[];
}
