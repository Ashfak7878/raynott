/* =========================================================
   Navigation & School Contact Data (Placeholder Details)
   Update contact details here once official info is verified.
   ========================================================= */

export const SCHOOL_INFO = {
  name: 'Raynott International School',
  tagline: 'Inspiring Young Minds. Building Global Leaders.',
  phone: '8087659654',
  phoneNote: 'Raynott International School Enquiry Number',
  email: 'raynottinfo@gmail.com',
  whatsappLink: 'https://wa.me/8087659654',
  address: 'Campus Address Placeholder, City, State — PIN Code',
};

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Academics', path: '/academics' },
  {
    label: 'Admissions',
    path: '/admissions',
    children: [
      { label: 'Admission Open', path: '/admissions' },
      { label: 'Apply for Admission', path: '/admissions#apply' },
      { label: 'Fee Structure', path: '/admissions#fees' },
      { label: 'Book a Campus Visit', path: '/admissions#visit' },
    ],
  },
  {
    label: 'Campus',
    path: '/infrastructure',
    children: [
      { label: 'Infrastructure', path: '/infrastructure' },
      { label: 'Facilities', path: '/facilities' },
      { label: 'Gallery', path: '/gallery' },
    ],
  },
  {
    label: 'Student Life',
    path: '/student-life',
    children: [
      { label: 'Student Life', path: '/student-life' },
      { label: 'Activities & Events', path: '/activities' },
      { label: 'News & Updates', path: '/news' },
    ],
  },
  {
    label: 'Community',
    path: '/parent-corner',
    children: [
      { label: 'Parent Corner', path: '/parent-corner' },
      { label: 'Student Corner', path: '/student-corner' },
      { label: 'Careers', path: '/careers' },
    ],
  },
  { label: 'Contact', path: '/contact' },
];

export const LOGIN_LINKS = [
  { label: 'Parent Login', path: '/login/parent' },
  { label: 'Student Login', path: '/login/student' },
  { label: 'Staff Login', path: '/login/staff' },
];

export const SEARCHABLE_PAGES = [
  { title: 'Home', path: '/', description: 'Welcome to Raynott International School' },
  { title: 'About Us', path: '/about', description: 'Vision, mission, core values, and leadership messages' },
  { title: 'Academics', path: '/academics', description: 'Pre-primary to senior secondary curriculum and programmes' },
  { title: 'Admissions', path: '/admissions', description: 'Admission procedure, eligibility, fees, and online form' },
  { title: 'Infrastructure', path: '/infrastructure', description: 'Campus, smart classrooms, library, and laboratories' },
  { title: 'Facilities', path: '/facilities', description: 'Transport, medical support, safety, and digital learning' },
  { title: 'Student Life', path: '/student-life', description: 'Clubs, houses, leadership, arts, and sports' },
  { title: 'Activities & Events', path: '/activities', description: 'Annual day, sports day, science exhibition, and trips' },
  { title: 'Gallery', path: '/gallery', description: 'Campus, classroom, sports, and cultural photographs' },
  { title: 'News & Updates', path: '/news', description: 'Announcements, notices, and upcoming events' },
  { title: 'Parent Corner', path: '/parent-corner', description: 'Fee payment, circulars, PTMs, and parent resources' },
  { title: 'Student Corner', path: '/student-corner', description: 'Homework, study materials, timetable, and results' },
  { title: 'Careers', path: '/careers', description: 'Teaching and administrative openings at Raynott' },
  { title: 'Contact Us', path: '/contact', description: 'Address, phone, email, office hours, and enquiry form' },
  { title: 'Parent Login', path: '/login/parent', description: 'Parent portal sign-in page' },
  { title: 'Student Login', path: '/login/student', description: 'Student portal sign-in page' },
  { title: 'Staff Login', path: '/login/staff', description: 'Staff portal sign-in page' },
];

export const LANGUAGES = [
  { code: 'EN', label: 'English' },
  { code: 'HI', label: 'Hindi' },
  { code: 'FR', label: 'French' },
];
