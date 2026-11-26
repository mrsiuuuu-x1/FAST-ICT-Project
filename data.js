const TIME_SLOTS = [
  { id: 1, label: "8:00-8:50" },
  { id: 2, label: "8:55-9:45" },
  { id: 3, label: "9:50-10:40" },
  { id: 4, label: "10:45-11:35" },
  { id: 5, label: "11:40-12:30" },
  { id: 6, label: "12:35-1:25" },
  { id: 7, label: "1:30-2:20" },
  { id: 8, label: "2:25-3:15" },
  { id: 9, label: "3:20-4:05" }
];

const CAMPUS_ROOMS = [
  { room: "AB2RoomC 21", block: "AB2", capacity: 50 },
  { room: "AB2RoomB 11", block: "AB2", capacity: 50 },
  { room: "AB2RoomB 9", block: "AB2", capacity: 50 },
  { room: "AB2RoomE 30", block: "AB2", capacity: 50 },
  { room: "AB2RoomE 33", block: "AB2", capacity: 50 },
  { room: "AB2RoomC 20", block: "AB2", capacity: 50 },
  { room: "AB2RoomD 27", block: "AB2", capacity: 50 },
  { room: "AB2RoomC 18", block: "AB2", capacity: 50 },
  { room: "AB1Lab3", block: "AB1 Labs", capacity: 40 },
  { room: "AB2Lab9", block: "AB2 Labs", capacity: 40 },
  { room: "AB2RoomE 30", block: "AB2", capacity: 50 },
  { room: "AB1RoomR 12", block: "AB1", capacity: 50 },
  { room: "AB1RoomE 5", block: "AB1", capacity: 50 },
  { room: "AB1RoomE 3", block: "AB1", capacity: 50 }
];

const SCHEDULE_DATA = [
  // Monday
  {
    id: "bcs1d-mon-2",
    day: "Monday",
    slotId: 2,
    time: "8:55-9:45",
    code: "MT1003",
    course: "Calculus and Analytical Geometry",
    section: "BCS-1D",
    instructor: "Nadeem Khan",
    room: "AB2RoomC 21",
    block: "AB2"
  },
  {
    id: "bcs1d-mon-3",
    day: "Monday",
    slotId: 3,
    time: "9:50-10:40",
    code: "SS1014",
    course: "Ideology and Constitution of Pakistan",
    section: "BCS-1D",
    instructor: "Malik Munazza Khan",
    room: "AB2RoomB 11",
    block: "AB2"
  },
  {
    id: "bcs1d-mon-4",
    day: "Monday",
    slotId: 4,
    time: "10:45-11:35",
    code: "SS1012",
    course: "Functional English",
    section: "BCS-1D",
    instructor: "Faiza Mumtaz",
    room: "AB2RoomB 9",
    block: "AB2"
  },
  {
    id: "bcs1d-mon-7",
    day: "Monday",
    slotId: 7,
    time: "1:30-2:20",
    code: "CS1002",
    course: "Programming Fundamentals",
    section: "BCS-1D",
    instructor: "Javeria Farooq",
    room: "AB2RoomB 11",
    block: "AB2"
  },
  {
    id: "bcs1d-mon-8",
    day: "Monday",
    slotId: 8,
    time: "2:25-3:15",
    code: "SS1014",
    course: "Ideology and Constitution of Pakistan",
    section: "BCS-1D",
    instructor: "Malik Munazza Khan",
    room: "AB2RoomE 30",
    block: "AB2"
  },

  // Tuesday
  {
    id: "bcs1d-tue-1",
    day: "Tuesday",
    slotId: 1,
    time: "8:00-8:50",
    code: "MT1003",
    course: "Calculus and Analytical Geometry",
    section: "BCS-1D",
    instructor: "Nadeem Khan",
    room: "AB2RoomE 33",
    block: "AB2"
  },
  {
    id: "bcs1d-tue-2",
    day: "Tuesday",
    slotId: 2,
    time: "8:55-9:45",
    code: "MT1003",
    course: "Calculus and Analytical Geometry",
    section: "BCS-1D",
    instructor: "Nadeem Khan",
    room: "AB2RoomE 33",
    block: "AB2"
  },
  {
    id: "bcs1d-tue-4",
    day: "Tuesday",
    slotId: 4,
    time: "10:45-11:35",
    code: "CL1004",
    course: "Functional English - Lab",
    section: "BCS-1D",
    instructor: "Reema Qadir",
    room: "AB2RoomC 20",
    block: "AB2"
  },
  {
    id: "bcs1d-tue-7",
    day: "Tuesday",
    slotId: 7,
    time: "1:30-2:20",
    code: "CS1002",
    course: "Programming Fundamentals",
    section: "BCS-1D",
    instructor: "Javeria Farooq",
    room: "AB2RoomD 27",
    block: "AB2"
  },
  {
    id: "bcs1d-tue-8",
    day: "Tuesday",
    slotId: 8,
    time: "2:25-3:15",
    code: "SS1012",
    course: "Functional English",
    section: "BCS-1D",
    instructor: "Faiza Mumtaz",
    room: "AB2RoomC 18",
    block: "AB2"
  },

  // Thursday
  {
    id: "bcs1d-thu-1",
    day: "Thursday",
    slotId: 1,
    time: "8:00-8:50",
    code: "CL1002",
    course: "Programming Fundamentals - Lab",
    section: "BCS-1D",
    instructor: "Izzah",
    room: "AB1Lab3",
    block: "AB1 Labs"
  },
  {
    id: "bcs1d-thu-4",
    day: "Thursday",
    slotId: 4,
    time: "10:45-11:35",
    code: "SS1008",
    course: "Understanding Sirat-Un-Nabi (PBUH)",
    section: "BCS-1D",
    instructor: "Farhan Ali Memon",
    room: "AB2RoomE 30",
    block: "AB2"
  },
  {
    id: "bcs1d-thu-6",
    day: "Thursday",
    slotId: 6,
    time: "12:35-1:25",
    code: "SS1007",
    course: "Islamic Studies/Ethics",
    section: "BCS-1D",
    instructor: "Farhan Ali Memon",
    room: "AB1RoomR 12",
    block: "AB1"
  },

  // Friday
  {
    id: "bcs1d-fri-2",
    day: "Friday",
    slotId: 2,
    time: "8:55-9:45",
    code: "SS1007",
    course: "Islamic Studies/Ethics",
    section: "BCS-1D",
    instructor: "Farhan Ali Memon",
    room: "AB1RoomE 5",
    block: "AB1"
  },
  {
    id: "bcs1d-fri-3",
    day: "Friday",
    slotId: 3,
    time: "9:50-10:40",
    code: "CS1002",
    course: "Programming Fundamentals",
    section: "BCS-1D",
    instructor: "Javeria Farooq",
    room: "AB1RoomE 3",
    block: "AB1"
  },
  {
    id: "bcs1d-fri-4",
    day: "Friday",
    slotId: 4,
    time: "10:45-11:35",
    code: "CL1000",
    course: "Introduction to Information and Communication Technology",
    section: "BCS-1D",
    instructor: "Bushra Sattar",
    room: "AB2Lab9",
    block: "AB2 Labs"
  }
];