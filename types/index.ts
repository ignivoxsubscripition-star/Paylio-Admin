// types/index.ts

export interface User {
  id: string;
  name: string;
  email: string;
  
  // Admin fields (from settings)
  role?: string;
  
  // Customer fields (from users page)
  status?: "Active" | "Blocked";
  kyc?: "Completed" | "Pending";
  earned?: string;
  invoice?: number;
  walletBalance?: string;
  phone?: string;
  gstin?: string;
  lifetimeEarning?: string;
  createdDate?: string;
  avatarUrl?: string;
}

export interface Complaint {
  complaintId: string;
  userId: string;
  amount: string;
  method: string;
  date: string;
  status: string;
}

export interface Transaction {
  id: string;
  receiverName: string;
  amount: number;
  type: "Send" | "Receive";
  method: string;
  date: string;
  status: "Completed" | "Pending" | "Failed";
}

export interface Client {
  id: string;
  name: string;
  email: string;
  location: string;
  date: string;
}
