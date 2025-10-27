import { CollegeData } from '../types';

export const collegeData: CollegeData = {
  courses: [
    {
      courseCode: 'CSE101',
      title: 'B.Tech in Computer Science Engineering',
      instructor: 'Dr. Ramesh Kumar',
      schedule: 'Mon/Wed/Fri 10:00 AM - 11:00 AM',
      finalExam: 'Dec 15, 9:00 AM',
    },
    {
      courseCode: 'ME205',
      title: 'B.Tech in Mechanical Engineering',
      instructor: 'Prof. Suresh Singh',
      schedule: 'Tue/Thu 1:00 PM - 2:30 PM',
      finalExam: 'Dec 17, 2:00 PM',
    },
    {
      courseCode: 'MBA300',
      title: 'Master of Business Administration (MBA)',
      instructor: 'Dr. Anjali Verma',
      schedule: 'Mon/Wed 3:00 PM - 4:30 PM',
      finalExam: 'Dec 16, 1:00 PM',
    },
    {
      courseCode: 'BCA201',
      title: 'Bachelor of Computer Applications (BCA)',
      instructor: 'Prof. Deepak Gupta',
      schedule: 'Tue/Thu 9:00 AM - 10:30 AM',
      finalExam: 'Dec 18, 11:00 AM',
    },
  ],
  events: [
    {
      name: 'VIBGYOR-2024 Tech Fest',
      date: 'November 15, 2024',
      location: 'UGI Campus Auditorium',
      description: 'Annual technical festival with coding competitions, project exhibitions, and guest lectures.',
    },
    {
      name: 'Annual Sports Meet',
      date: 'November 28, 2024',
      location: 'UGI Sports Ground',
      description: 'Inter-departmental competitions in cricket, football, volleyball, and athletics.',
    },
    {
        name: 'Campus Placement Drive',
        date: 'December 5, 2024',
        location: 'Placement Cell, Block A',
        description: 'Recruitment drive featuring top companies from the IT and Manufacturing sectors.'
    }
  ],
};