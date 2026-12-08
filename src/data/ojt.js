import { ojtByStory } from './gallery.js'

export const ojtStories = [
  {
    slug: 'ojt-story-01',
    chapter: 5,
    title: 'OJT Story 1: The Beginning',
    tagline: 'My first days at the company.',
    period: 'Weeks 1–2',
    prev: '/fourth-year',
    next: '/ojt/ojt-story-02',
    sections: [
      { label: '01 — orientation', text: 'My on-the-job training began with a company orientation that introduced the people, rules, and goals of the workplace. I felt nervous at first, but the warm welcome helped me settle in quickly.' },
      { label: '02 — meeting the it department', text: 'I was introduced to the IT department and the team I would be working with. Seeing how they handled daily requests gave me a first look at what IT work is really like.' },
      { label: '03 — the dtr system', text: 'One of my first tasks was learning the daily time record (DTR) system used to track attendance. It taught me the value of accuracy and being on time in a professional environment.' },
      { label: '04 — looking back', text: 'My first weeks showed me the difference between classroom learning and real workplace expectations. They gave me the confidence to take on the bigger tasks ahead.' }
    ],
    gallery: ojtByStory[0]
  },
  {
    slug: 'ojt-story-02',
    chapter: 6,
    title: 'OJT Story 2: Learning Through Experience',
    tagline: 'Real problems, real fixes.',
    period: 'Weeks 3–8',
    prev: '/ojt/ojt-story-01',
    next: '/ojt/ojt-story-03',
    sections: [
      { label: '01 — technical support', text: 'I began helping with technical support, assisting staff with computer, software, and network issues. Each request taught me to listen carefully and explain solutions in simple words.' },
      { label: '02 — databases and inventory', text: 'I worked on database activities and helped with the inventory system used to track equipment. This showed me how organized data keeps a whole office running smoothly.' },
      { label: '03 — troubleshooting and development', text: 'I practiced troubleshooting step by step and started taking on small development tasks. Finding the cause of a problem became as satisfying as fixing it.' },
      { label: '04 — looking back', text: 'Learning by doing taught me more than I expected. I realized that patience, curiosity, and asking questions are real technical skills.' }
    ],
    gallery: ojtByStory[1]
  },
  {
    slug: 'ojt-story-03',
    chapter: 7,
    title: 'OJT Story 3: Applying What I Learned',
    tagline: 'Bringing school and work together.',
    period: 'Final weeks',
    prev: '/ojt/ojt-story-02',
    next: '/reflection',
    sections: [
      { label: '01 — it operations', text: 'In the final weeks I took part in everyday IT operations, from maintaining equipment to keeping systems running. I began to handle tasks with more confidence and less supervision.' },
      { label: '02 — project support', text: 'I supported ongoing projects by helping with testing, documentation, and updates. Working with the team showed me how each role contributes to a shared goal.' },
      { label: '03 — website improvements', text: 'I contributed to website improvements, applying the programming and design skills I learned in school. Seeing my work used by real people made the effort feel worthwhile.' },
      { label: '04 — internship takeaways', text: 'My internship showed me that what I learned in college truly matters in the workplace. I leave with new skills, good habits, and a clearer view of my future career.' }
    ],
    gallery: ojtByStory[2]
  }
]
