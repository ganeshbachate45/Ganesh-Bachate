// PERSONAL — edit the name, role, introduction and optional résumé here.
export const personalInfo = {
  name: 'Ganesh Bachate', monogram: 'GB.', role: 'Software Developer / Digital Solutions',
  introduction: 'I turn real-world problems into practical digital experiences that simplify everyday tasks and help businesses move forward.',
  location: '', phone: '', resume: '',
}
export const aboutInfo = {
  biography: 'I’m Ganesh Bachate, a Computer Science graduate interested in building technology that solves practical problems.',
  approach: 'My approach starts with understanding the problem, identifying the right solution and developing software that makes everyday work easier.',
  interests: 'I enjoy working on websites, web applications and custom digital solutions that create real value.',
  background: '',
}
export const education = { degree: 'Computer Science', college: '', graduationYear: '', details: '' }
// EXPERIENCE — append another object to add a role.
export const experience = [{
  company: 'Promaxsys Software Solutions', position: 'Backend Developer / UI/UX Design Intern', location: 'Kolhapur, Maharashtra',
  duration: 'To be confirmed', description: 'Worked on hospital EMR-related development involving frontend interfaces, backend functionality, database integration and UI/UX design.', technologies: [],
}]
// SKILLS — add or remove technologies inside any category.
export const skills = { Frontend: ['HTML', 'CSS', 'JavaScript', 'React.js'], Backend: ['Python', 'Django', 'Flask', 'Java'], Database: ['PostgreSQL', 'MongoDB', 'MySQL'], Tools: ['Git', 'GitHub', 'Figma', 'VS Code'] }
export const services = [
  ['Business websites', 'Professional websites that establish an online presence and help businesses reach their customers.'],
  ['Web development', 'Responsive and functional web applications designed around user and business requirements.'],
  ['Application development', 'Applications built to simplify processes and improve the user experience.'],
  ['Custom software development', 'Purpose-built software that solves operational problems and improves business workflows.'],
  ['SEO optimization', 'Technical SEO, website improvements and search visibility optimization.'],
  ['Website maintenance', 'Ongoing updates, improvements, maintenance and technical support.'],
].map(([title, description]) => ({ title, description, enquiryUrl: '' }))
// PROJECTS — add another object with a unique id. Set liveUrl and githubUrl
// to real URLs when available. Place preview files in public/assets/.
export const projects = ['Web Development', 'Application Development', 'Custom Software', 'Digital Solutions'].map((category, index) => ({
  id: `0${index + 1}`, title: 'To be added', category, description: 'To be added', technologies: [], image: '', liveUrl: '', githubUrl: '',
}))
// CONTACT & SOCIAL — empty fields display placeholders, not made-up links.
export const contactInfo = { email: '', whatsapp: '' }
export const socialLinks = { LinkedIn: '', GitHub: '' }
// PHOTO — place the image in public/assets/, set its path, and enable showPhoto.
// Adjust profilePosition to change the crop. Put a résumé PDF in the same
// directory and set personalInfo.resume. Hide optional sections by their id.
export const websiteSettings = { showPhoto: false, profilePhoto: '/assets/profile-photo.jpg', profilePosition: '50% 45%', hiddenSections: [] }
export const process = [
  ['Understand', 'Understand the actual problem, business requirements and user needs.'],
  ['Plan', 'Identify a practical approach and suitable technologies.'],
  ['Build', 'Develop a solution focused on usability, performance and functionality.'],
  ['Improve', 'Test, optimize and continuously improve the solution.'],
]
