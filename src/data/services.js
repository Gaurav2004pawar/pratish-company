import {
  BookOpen, BrainCircuit, BriefcaseBusiness, Code2, FileCheck2, FileSpreadsheet,
  FileText, GraduationCap, Laptop, Layers3, Presentation, ScrollText, Search,
  Sparkles, Table2, Users, Workflow, ClipboardList, Award, MonitorCog,
} from 'lucide-react'

export const categories = ['All services', 'Projects', 'Academic', 'Documents', 'Career']

export const services = [
  { title: 'College Project Development', category: 'Projects', icon: GraduationCap, price: 'From ₹999', description: 'A complete, well-presented college project tailored to your course requirements.' },
  { title: 'Final Year Projects', category: 'Projects', icon: Award, price: 'From ₹1,999', description: 'End-to-end final year project guidance, development and documentation.' },
  { title: 'MERN Stack Projects', category: 'Projects', icon: Layers3, price: 'From ₹1,499', description: 'Modern full-stack web applications built with MongoDB, Express, React and Node.' },
  { title: 'Python Projects', category: 'Projects', icon: Code2, price: 'From ₹799', description: 'Clean, practical Python projects with source code and an easy-to-follow walkthrough.' },
  { title: 'Java Projects', category: 'Projects', icon: Laptop, price: 'From ₹899', description: 'Course-ready Java applications with clear code structure and setup notes.' },
  { title: 'PHP Projects', category: 'Projects', icon: MonitorCog, price: 'From ₹899', description: 'Responsive, database-ready PHP website projects for academic submissions.' },
  { title: 'AI & Machine Learning Projects', category: 'Projects', icon: BrainCircuit, price: 'From ₹1,499', description: 'Thoughtful AI and ML projects with documented methods and understandable results.' },
  { title: 'PowerPoint Presentation (PPT)', category: 'Academic', icon: Presentation, price: 'From ₹199', description: 'Polished, engaging slides designed around your topic and presentation time.' },
  { title: 'Black Book Preparation', category: 'Documents', icon: BookOpen, price: 'From ₹499', description: 'A neatly structured black book aligned with your college format and project.' },
  { title: 'Project Reports', category: 'Documents', icon: FileText, price: 'From ₹299', description: 'Clear, well-organized reports that explain your project from start to finish.' },
  { title: 'Project Documentation', category: 'Documents', icon: FileCheck2, price: 'From ₹299', description: 'Detailed technical and academic documentation made easier to present.' },
  { title: 'College Assignments', category: 'Academic', icon: ClipboardList, price: 'From ₹149', description: 'Thoughtfully prepared assignment support for your subject and instructions.' },
  { title: 'Practical Files', category: 'Academic', icon: ScrollText, price: 'Contact for price', description: 'Organized practical write-ups formatted to match your subject requirements.' },
  { title: 'Viva Questions & Answers', category: 'Academic', icon: Users, price: 'From ₹199', description: 'Project-specific viva preparation to help you explain your work with confidence.' },
  { title: 'Resume Creation', category: 'Career', icon: BriefcaseBusiness, price: 'From ₹299', description: 'A clean, professional resume that puts your skills and experience first.' },
  { title: 'Seminar Reports', category: 'Documents', icon: FileText, price: 'From ₹249', description: 'Research-backed seminar reports with a clear, submission-ready structure.' },
  { title: 'Research Papers', category: 'Documents', icon: Search, price: 'Contact for price', description: 'Structured academic writing support tailored to your topic and guidelines.' },
  { title: 'Excel Work', category: 'Academic', icon: FileSpreadsheet, price: 'From ₹199', description: 'Spreadsheets, formulas and data presentation prepared for your task.' },
  { title: 'Attendance Sheets', category: 'Academic', icon: Table2, price: 'From ₹149', description: 'Simple, organized attendance sheets formatted to your specifications.' },
  { title: 'Website Development', category: 'Projects', icon: Workflow, price: 'From ₹999', description: 'Responsive websites designed around your project brief and audience.' },
]

export const galleryItems = [
  { title: 'Campus Connect', type: 'React Projects', image: 'photo-1461749280684-dccba630e2f6', color: 'lavender' },
  { title: 'Study Space', type: 'MERN Stack Projects', image: 'photo-1516321318423-f06f85e504b3', color: 'blue' },
  { title: 'Data Insights', type: 'Python Projects', image: 'photo-1551288049-bebda4e38f71', color: 'mint' },
  { title: 'Smart Vision', type: 'AI Projects', image: 'photo-1677442136019-21780ecad995', color: 'peach' },
  { title: 'Design Systems', type: 'PPT Samples', image: 'photo-1455390582262-044cdead277a', color: 'yellow' },
  { title: 'Project Archive', type: 'Black Book Samples', image: 'photo-1455885666463-6c8f19a60d76', color: 'blue' },
  { title: 'Research Notes', type: 'Project Reports', image: 'photo-1453738773917-9c3eff1db985', color: 'lavender' },
]
