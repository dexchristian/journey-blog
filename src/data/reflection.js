import { reflectionPhotos } from './gallery.js'

export const reflection = {
  slug: 'reflection',
  chapter: 8,
  title: 'Final Reflection',
  tagline: 'Looking back, moving forward.',
  prev: '/ojt/ojt-story-03',
  next: '/contact',
  nextLabel: 'Contact me',
  sections: [
    { label: '01 — looking back', text: 'Looking back, my college journey was full of growth, from a nervous first-year student to someone ready for real work. Every subject, project, and late night taught me something that I carry with me today.' },
    { label: '02 — lessons learned', text: 'I learned that Computer Science is about thinking clearly, solving problems step by step, and never being afraid to ask for help. My thesis and internship showed me that teamwork and communication matter as much as technical skills.' },
    { label: '03 — challenges overcome', text: 'Difficult subjects, tight deadlines, and moments of self-doubt tested me many times. Facing them with patience and determination made me stronger and more confident in my abilities.' },
    { label: '04 — what\'s next', text: 'My goal is to keep growing as a developer, build useful projects, and begin my career in the IT industry. I am grateful to my family, friends, teachers, and everyone I met during my training who supported me along the way.' }
  ],
  gallery: reflectionPhotos
}
