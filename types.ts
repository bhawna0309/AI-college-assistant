import { GroundingChunk } from "@google/genai";

export type Sender = 'user' | 'bot';

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
  feedback?: 'good' | 'bad' | 'none';
  image?: string;
}

export type Language = 'English' | 'Spanish' | 'French' | 'Mandarin' | 'Hindi' | 'Punjabi';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  major: string;
  year: number;
}

export interface Course {
  courseCode: string;
  title: string;
  instructor: string;
  schedule: string;
  finalExam: string;
}

export interface CollegeEvent {
  name:string;
  date: string;
  location: string;
  description: string;
}

export interface CollegeData {
  courses: Course[];
  events: CollegeEvent[];
}