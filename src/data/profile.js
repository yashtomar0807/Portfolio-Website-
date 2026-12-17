// Personal facts and links transcribed from Yash resume.pdf. Edit your portfolio here.
export const profile = {
  name: 'Yash Tomar',
  firstName: 'Yash',
  role: 'Computer Science undergraduate',
  tagline: 'Full-stack development · AI · A little curiosity',
  location: 'India',
  email: 'yashtomar0807@gmail.com',
  phone: '8218443906',
  summary: 'Computer Science undergraduate with strong foundations in Data Structures and Algorithms, Object-Oriented Programming, and Full-Stack Development. I build web applications, real-time collaborative systems, and AI-powered applications.',
  achievement: '400+ DSA problems solved',
  education: [{
    title: 'B. Tech. in Computer Science & Engineering',
    school: 'Meerut Institute of Engineering and Technology',
    period: 'Aug 2023 – Present',
    detail: 'Meerut, India · CGPA: 7.3 / 10'
  }, {
    title: 'High School Diploma',
    school: 'K. L. International School',
    period: 'Apr 2011 – Jun 2022',
    detail: 'Meerut, India · Class XII: 86%'
  }],
  links: [{
    label: 'GitHub',
    url: 'https://github.com/yashthakur19'
  }, {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/yash-tomar-9190392b4/'
  }, {
    label: 'LeetCode',
    url: 'https://leetcode.com/u/Yashthakur18/'
  }],
  site: {
    eyebrow: 'A PORTFOLIO YOU CAN PLAY',
    headline: 'A small world. A lot to discover.',
    description: 'Step inside, say hello, and get to know the developer behind the screen.',
    edition: 'THE PORTFOLIO EDITION',
    title: ['YASH', 'TOMAR'],
    intro: 'Every adventure starts with a hello.',
    titleDescription: 'Explore my world. Discover what I build.',
    footer: 'Built with curiosity. Best explored at your own pace.'
  }
};
export const projects = [{
  name: 'Grubpit',
  category: 'REAL-TIME COLLABORATION',
  period: 'Jun 2026 – Present',
  description: 'A collaborative coding platform with real-time code editing, active rooms, and secure access management.',
  highlights: ['Sub-100ms bidirectional code synchronization with Socket.IO.', 'Google OAuth 2.0, bcrypt, protected access codes, and room capacity controls.', 'Modular MVC architecture with MongoDB, Mongoose, REST APIs, and presence tracking.'],
  tech: ['React 19', 'Vite', 'Express 5', 'Socket.IO 4', 'MongoDB'],
  website: 'https://grubpit.vercel.app/',
  link: 'https://github.com/yashthakur19/Grubpit'
}, {
  name: 'Dhappa',
  category: 'AI PROCTORING',
  period: 'Jul 2026',
  description: 'A browser-based AI proctoring suite that analyzes video and audio on the client to preserve candidate privacy.',
  highlights: ['Combines vision and audio events into a dynamic suspicion index with real-time audit logs.', 'WASM execution and Canvas rendering sustain 30+ FPS stream analysis.', 'Python and ReportLab generate PDF reports of architecture and violation metrics.'],
  tech: ['JavaScript', 'MediaPipe', 'TensorFlow.js', 'COCO-SSD', 'Web Audio API'],
  website: 'https://dhappa-two.vercel.app/',
  link: 'https://github.com/yashthakur19/Dhappa'
}];
export const skills = [{
  name: 'Languages',
  items: ['C++', 'Python', 'JavaScript', 'Java']
}, {
  name: 'Frontend',
  items: ['HTML', 'CSS', 'React.js']
}, {
  name: 'Backend',
  items: ['Node.js', 'Express.js', 'FastAPI']
}, {
  name: 'Databases',
  items: ['MongoDB', 'PostgreSQL', 'MySQL']
}, {
  name: 'Frameworks & tools',
  items: ['Git', 'TensorFlow', 'Docker', 'Postman', 'Vite']
}, {
  name: 'AI',
  items: ['Machine Learning', 'Deep Learning', 'Transformers', 'Neural Networks', 'LLMs', 'Agentic AI', 'Computer Vision']
}, {
  name: 'Architecture & concepts',
  items: ['Microservices', 'MVC', 'RESTful APIs', 'JWT Authentication', 'WebSocket']
}];
export const sections = [{
  id: 'about',
  label: 'About me',
  object: 'Photo frame',
  icon: 'portrait'
}, {
  id: 'projects',
  label: 'Projects',
  object: 'Computer',
  icon: 'computer'
}, {
  id: 'skills',
  label: 'Skills',
  object: 'Bookshelf',
  icon: 'book'
}, {
  id: 'contact',
  label: 'Contact',
  object: 'Mailbox',
  icon: 'mail'
}];
