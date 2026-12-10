import { BookOpen, GraduationCap, Landmark, School } from "lucide-react";

export const EDUCATION_WEBSITES = [
  {
    name: "School websites",
    icon: School,
    description:
      "Give parents one place for admissions, school notices, calendars, and contact information.",
  },
  {
    name: "College websites",
    icon: BookOpen,
    description:
      "Make it easy to compare courses, review admission requirements, and find exam notices.",
  },
  {
    name: "Madrasa websites",
    icon: Landmark,
    description:
      "Share academic programmes, admission details, and announcements in Bangla and English.",
  },
  {
    name: "University websites",
    icon: GraduationCap,
    description:
      "Organise programmes, department pages, faculty profiles, and application information.",
  },
] as const;
