import type { ContactInfo, Service, Certification } from '../types';

export const contactInfo: ContactInfo = {
  name: "Nora Delgado",
  phone: "8136189252",
  phoneFormatted: "(813) 618-9252",
  location: "North Fort Myers & Cape Coral, Florida"
};

export const services: Service[] = [
  {
    icon: "🧩",
    title: "STEM Precursors",
    description: "Focus on puzzles, LEGOs, and building blocks to develop spatial awareness and logic."
  },
  {
    icon: "📚",
    title: "No Screens",
    description: "We focus on books, sensory play, and music for healthy cognitive development."
  },
  {
    icon: "🌳",
    title: "Gross Motor Skills",
    description: "Daily outdoor walks and park visits to build strength and coordination."
  },
  {
    icon: "🥗",
    title: "Nutrition",
    description: "Passionate about cooking nutritious meals. I can prepare healthy solids and meals for your child."
  }
];

export const certifications: Certification[] = [
  { title: "CPR/First Aid Certified", icon: "🏥" },
  { title: "Non-Smoker", icon: "🚭" },
  { title: "Clean Driving Record", icon: "🚗" },
  { title: "Bachelor's Degree in Data Science", icon: "🎓" }
];

export const highlights: Service[] = [
  {
    icon: "👶",
    title: "Experience That Matters",
    description: "Cared for a wonderful boy from 6 months through age 3, building nurturing routines filled with reading, puzzles, LEGO building, and daily park adventures."
  },
  {
    icon: "💝",
    title: "A Mother's Perspective",
    description: "As a mom to a 9-month-old daughter, I bring firsthand understanding of infant care, sleep schedules, feeding routines, and the deep patience children need."
  },
  {
    icon: "🎨",
    title: "Play-Based Learning",
    description: "Every day is an opportunity for growth through play. From sensory activities to creative building, from nature walks to story time."
  },
  {
    icon: "📊",
    title: "Data-Driven Approach",
    description: "As a Data Analytics graduate, I track sleep windows, nutritional intake, and developmental leaps to optimize your child's schedule."
  }
];
