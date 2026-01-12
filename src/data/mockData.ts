export const universities = [
  { id: 1, name: 'SIMAD University', city: 'Mogadishu' },
  { id: 2, name: 'University of Somalia', city: 'Mogadishu' },
  { id: 3, name: 'Benadir University', city: 'Mogadishu' },
];

export const faculties = [
  { id: 1, universityId: 1, name: 'Faculty of Computer Science' },
  { id: 2, universityId: 1, name: 'Faculty of Engineering' },
  { id: 3, universityId: 2, name: 'Faculty of Medicine' },
  { id: 4, universityId: 2, name: 'Faculty of Business' },
  { id: 5, universityId: 3, name: 'Faculty of Law' },
];

export const courses = [
  { id: 1, facultyId: 1, code: 'CS101', name: 'Introduction to Programming', semester: 'Semester 1' },
  { id: 2, facultyId: 1, code: 'CS201', name: 'Data Structures', semester: 'Semester 2' },
  { id: 3, facultyId: 2, code: 'ENG101', name: 'Engineering Mathematics', semester: 'Semester 1' },
  { id: 4, facultyId: 3, code: 'MED101', name: 'Human Anatomy', semester: 'Year 1' },
  { id: 5, facultyId: 4, code: 'BUS201', name: 'Financial Accounting', semester: 'Semester 2' },
];

export const documentTypes = [
  { id: 1, name: 'Past Paper' },
  { id: 2, name: 'Lecture Notes' },
  { id: 3, name: 'Tutorial' },
  { id: 4, name: 'Assignment' },
];
