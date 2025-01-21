import { User } from "./user.model";

export interface Schedule {
  _id: string;
  participants: (string | User)[]; 
  title: string; 
  description: string; 
  start_time: Date; 
  end_time: Date;
  location: string; 
  created_at: Date; 
  created_by: string | User;
}
