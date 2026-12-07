const photos = ids =>
  ids.map((id, index) => ({
    image: `https://picsum.photos/id/${id}/600/400`,
    title: `Photo ${index + 1}`,
  }))

// Replace with my own photos in public/gallery/year1 ... year4, e.g. { image: '/gallery/year1/1.jpg', title: 'Orientation day' }. Use 9 to 12 landscape (3:2) photos per year.
export const years = [
  {
    slug: 'first-year',
    title: 'First Year',
    tagline: 'Back to school, new to code.',
    prev: '/',
    next: '/second-year',
    sections: [
      {
        label: '01 — the beginning',
        text: 'Starting college was both exciting and overwhelming as I entered a new environment and met different people. I was eager to learn about computers and programming, even though I had little experience with coding at the time.',
      },
      {
        label: '02 — what i learned',
        text: 'I started learning programming fundamentals, basic computer concepts, and the importance of logical thinking in solving problems. These lessons helped me understand the foundations of Computer Science and prepared me for more advanced topics.',
      },
      {
        label: '03 — challenges',
        text: 'One of my biggest challenges was understanding programming logic and adapting to the demands of college subjects. Through practice, patience, and determination, I gradually became more confident in my ability to learn and solve problems.',
      },
      {
        label: '04 — looking back',
        text: 'My first year taught me that learning Computer Science takes time, effort, and curiosity. It became the foundation of my journey and motivated me to keep improving in the years ahead.',
      },
    ],
    gallery: photos([1015, 1025, 1039, 1043, 1044, 1050, 1062, 1069, 1074, 1080, 1084, 106]),
  },
  {
    slug: 'second-year',
    title: 'Second Year',
    tagline: 'Code gets real.',
    prev: '/first-year',
    next: '/third-year',
    sections: [
      {
        label: '01 — moving forward',
        text: 'Second year felt more serious, with programming lessons that went beyond the basics. I was more comfortable on campus and started to see how each subject connected to real software.',
      },
      {
        label: '02 — what i learned',
        text: 'I learned object-oriented programming, data structures, and how to work with databases. Building small projects taught me that writing code is only half the job, and that planning and testing matter just as much.',
      },
      {
        label: '03 — challenges',
        text: 'Heavier workloads and group projects tested my time management and teamwork. Long hours of debugging taught me to stay patient and to ask for help instead of struggling alone.',
      },
      {
        label: '04 — looking back',
        text: 'Second year turned my curiosity into real skills. It showed me that consistent practice, even in small amounts, leads to steady progress.',
      },
    ],
    gallery: photos([110, 133, 164, 177, 180, 188, 200, 201, 211, 219, 237, 244]),
  },
  {
    slug: 'third-year',
    title: 'Third Year',
    tagline: 'Harder problems, bigger growth.',
    prev: '/second-year',
    next: '/fourth-year',
    sections: [
      {
        label: '01 — leveling up',
        text: 'Third year brought advanced Computer Science subjects that pushed me to think more deeply. The lessons felt harder, but they also felt more connected to the work of a real developer.',
      },
      {
        label: '02 — what i learned',
        text: 'I studied software engineering, web development, and system design. I learned how to work in teams, follow a development process, and build projects that other people could actually use.',
      },
      {
        label: '03 — challenges',
        text: 'Balancing demanding subjects, deadlines, and personal time was not easy. There were moments of doubt, but finishing difficult projects proved that I could handle more than I expected.',
      },
      {
        label: '04 — looking back',
        text: 'This year helped me grow from a student who follows instructions into one who solves problems on his own. It gave me the confidence to take on a thesis and, later, real work experience.',
      },
    ],
    gallery: photos([250, 256, 260, 274, 287, 292, 301, 306, 310, 318, 325, 334]),
  },
  {
    slug: 'fourth-year',
    title: 'Fourth Year',
    tagline: 'Thesis, research and the road to OJT.',
    prev: '/third-year',
    next: '/ojt-1',
    sections: [
      {
        label: '01 — the thesis',
        text: 'Fourth year was centered on our thesis, where my team and I turned an idea into a working system. Choosing a topic, researching, and defending our proposal showed me how much effort goes into a real project.',
      },
      {
        label: '02 — what i learned',
        text: 'I learned how to do research, write technical documents, and present my work with confidence. I also strengthened my skills in teamwork, time management, and communication.',
      },
      {
        label: '03 — challenges',
        text: 'Meeting deadlines, fixing last-minute bugs, and handling panel feedback were the hardest parts. Every setback pushed us to improve the project and to stay calm under pressure.',
      },
      {
        label: '04 — heading to ojt',
        text: 'As the year ended, I felt ready to move from the classroom to a real workplace. My thesis and everything before it prepared me for the internship ahead.',
      },
    ],
    gallery: photos([338, 342, 349, 355, 360, 367, 373, 380, 389, 395, 399, 401]),
  },
]
