/**
 * Data Storage & State Management for Teacher Bonorng Dashboard
 */

const STORAGE_KEY = 'BONORNG_NGS_DASHBOARD_DATA_V2';
const STUDENT_ROSTER_VERSION = '2026-2027-v1';

const defaultData = {
  rosterVersion: STUDENT_ROSTER_VERSION,
  profile: {
    name: 'នួន បូណង',
    username: 'Bonorng11',
    role: 'គ្រូបង្រៀនគណិតវិទ្យា · វិទ្យាល័យព្រះយុគន្ធរ NGS',
    subject: 'គណិតវិទ្យា',
    schoolName: 'វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី',
    academicYear: '២០២៦-២០២៧',
    phone: '012 345 678',
    email: 'bonorng@ngs.edu.kh',
    avatar: 'teacher-profile.jpg',
    streak: 12
  },

  // Daily Tasks logged
  tasks: [
    {
      id: 1,
      type: 'ប្រជុំ',
      note: 'ប្រជុំបច្ចេកទេសក្រុមគណិតវិទ្យា NGS ប្រចាំខែតុលា',
      date: '2026-10-28',
      time: '02:30 PM',
      done: true
    },
    {
      id: 2,
      type: 'ជួយសិស្ស',
      note: 'បំប៉នសិស្សខ្សោយលើមេរៀនអនុគមន៍ត្រីកោណមាត្រ',
      date: '2026-10-29',
      time: '04:15 PM',
      done: true
    },
    {
      id: 3,
      type: 'ប្រចាំការ',
      note: 'ប្រចាំការពេលព្រឹក ត្រួតពិនិត្យវិន័យ និងអនាម័យសិស្ស',
      date: '2026-10-30',
      time: '07:00 AM',
      done: true
    }
  ],

  // Teaching Schedule (Timetable)
  schedule: [
    { id: 1, day: 'ចន្ទ', period: 'ម៉ោងទី ១ (០៧:០០ - ០៧:៥០)', class: 'ថ្នាក់ទី 10A', subject: 'គណិតវិទ្យា', room: 'បន្ទប់ ២០១' },
    { id: 2, day: 'ចន្ទ', period: 'ម៉ោងទី ២ (០៧:៥០ - ០៨:៤០)', class: 'ថ្នាក់ទី 10A', subject: 'គណិតវិទ្យា', room: 'បន្ទប់ ២០១' },
    { id: 3, day: 'ចន្ទ', period: 'ម៉ោងទី ៤ (០៩:៤០ - ១០:៣០)', class: 'ថ្នាក់ទី 11B', subject: 'គណិតវិទ្យា', room: 'បន្ទប់ ៣០២' },
    { id: 4, day: 'អង្គារ', period: 'ម៉ោងទី ១ (០៧:០០ - ០៧:៥០)', class: 'ថ្នាក់ទី 12A', subject: 'គណិតវិទ្យា', room: 'បន្ទប់ ៤០១' },
    { id: 5, day: 'អង្គារ', period: 'ម៉ោងទី ២ (០៧:៥០ - ០៨:៤០)', class: 'ថ្នាក់ទី 12A', subject: 'គណិតវិទ្យា', room: 'បន្ទប់ ៤០១' },
    { id: 6, day: 'ពុធ', period: 'ម៉ោងទី ៣ (០៨:៥០ - ០៩:៤០)', class: 'ថ្នាក់ទី 10A', subject: 'គណិតវិទ្យា', room: 'បន្ទប់ ២០១' },
    { id: 7, day: 'ព្រហស្បតិ៍', period: 'ម៉ោងទី ២ (០៧:៥០ - ០៨:៤០)', class: 'ថ្នាក់ទី 11B', subject: 'គណិតវិទ្យា', room: 'បន្ទប់ ៣០២' },
    { id: 8, day: 'ព្រហស្បតិ៍', period: 'ម៉ោងទី ៣ (០៨:៥០ - ០៩:៤០)', class: 'ថ្នាក់ទី 11B', subject: 'គណិតវិទ្យា', room: 'បន្ទប់ ៣០២' },
    { id: 9, day: 'សុក្រ', period: 'ម៉ោងទី ១ (០៧:០០ - ០៧:៥០)', class: 'ថ្នាក់ទី 12A', subject: 'គណិតវិទ្យា', room: 'បន្ទប់ ៤០១' },
    { id: 10, day: 'សុក្រ', period: 'ម៉ោងទី ២ (០៧:៥០ - ០៨:៤០)', class: 'ថ្នាក់ទី 12A', subject: 'គណិតវិទ្យា', room: 'បន្ទប់ ៤០១' },
    { id: 11, day: 'សៅរ៍', period: 'ម៉ោងទី ៤ (០៩:៤០ - ១០:៣០)', class: 'PLC & ប្រជុំក្រុម', subject: 'គរុកោសល្យ', room: 'បន្ទប់ប្រជុំ NGS' }
  ],

  // Student Roster (2026-2027 Real Students: 11C2, 11P3, 12B — 102 Students)
  students: [
      {
            "id": "11C2-01",
            "name": "កែវ មុនីសុត្រា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-02",
            "name": "ជា ប្រសិទ្ធិ",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-03",
            "name": "ឈុន សុរក្សា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-04",
            "name": "ធា នីសា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-05",
            "name": "ធឿន ថនច័ន្ទសុណិកា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-06",
            "name": "ប្រាក់ ស៊ីតារ៉ា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-07",
            "name": "ព្រី គីមរ័ត្ន",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-08",
            "name": "មាស ចន្ទវរនាថ",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-09",
            "name": "មួយឡៅ សុវណ្ណរាជ",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-10",
            "name": "យឿន គីមហុង",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-11",
            "name": "យ៉ុក វិសិដ្ឋ",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-12",
            "name": "រិទ្ធ កុសលវិសុទ្ធវង្ស",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-13",
            "name": "រ៉ន ប៉ោហេង",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-14",
            "name": "រ័ត្ន សុចិត្រា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-15",
            "name": "រ័ត្ន សុជាតា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-16",
            "name": "លាង សាដាបុត្រពូន",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-17",
            "name": "លី ធីតាពេជ្រ",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-18",
            "name": "លី មល្លីកា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-19",
            "name": "លីន បូរមីវត្តី",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-20",
            "name": "លីម ឡេងសុង",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-21",
            "name": "វណ្ណដ្ឋាសុត អេលីហ្សេ",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-22",
            "name": "វ៉ាន់ ចាន់លីហុង",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-23",
            "name": "សុខ សំបូររតនៈ",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-24",
            "name": "សុង គីមទី",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-25",
            "name": "សូដាត លីច័ន្ទកិត្យា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-26",
            "name": "សៀក ហុកឡេង",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-27",
            "name": "សៀង ង៉ូវហេង",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-28",
            "name": "ស៊ឹង ម៉េងហួរ",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-29",
            "name": "ស៊ីម សុខរចនា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-30",
            "name": "ហង់ វិសុទ្ធារ៉ា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-31",
            "name": "ហន សុចិនបុត្រា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11C2-32",
            "name": "អាន ពេជ្រសក្កណា",
            "sex": "",
            "class": "11C2",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-01",
            "name": "កុសល ច័ន្ទថុនា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-02",
            "name": "គង់ រ៉ាវណ្ណវិភូ",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-03",
            "name": "គយ រតនវុឌ្ឍីកាន្ត",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-04",
            "name": "គឹម ឧត្តមសុចំណាន",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-05",
            "name": "គួ ចាន់សុបញ្ញា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-06",
            "name": "ឆេង សុវណ្ណនីកា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-07",
            "name": "តាំង ស៊ាវឡេង",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-08",
            "name": "ផែង សុវណ្ណម៉ូលិកា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-09",
            "name": "រិទ្ធី រតនៈមង្គល",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-10",
            "name": "វង្ស អភិរូហ៍",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-11",
            "name": "វឌ្ឍី វណ្ណណែត",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-12",
            "name": "សាន សុខរតនៈ",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-13",
            "name": "សារុន ដាណាហ្សា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-14",
            "name": "សុភ័ក្ត ថេរ៉ាយុ",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-15",
            "name": "សៀ សេរីវុទ្ធ",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-16",
            "name": "សំបូរ រស្មីសុភ័គិត",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-17",
            "name": "សំរេច សិរីពង្ស",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-18",
            "name": "ហុង ស័ក្ករស្សា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-19",
            "name": "ហេង កែវបញ្ញាវិសិទ្ធ",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-20",
            "name": "ហេង វាណេស្សា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-21",
            "name": "ហេង សុធី",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-22",
            "name": "ហេង សំស្រីពេជ្រ",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-23",
            "name": "ហេង ឧត្តម",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-24",
            "name": "ឡាក់ វារីសុធា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-25",
            "name": "ឡុង ស៊ូអ៊ីន",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-26",
            "name": "អាន ណាសុនីតា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-27",
            "name": "អ៊ឹម ផល្លីដ្ឋាណា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-28",
            "name": "អ៊ឹង សុធារ័ត្ន",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-29",
            "name": "អេង វីរៈយុត្ត",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-30",
            "name": "អេង សុធា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-31",
            "name": "អេន សុខមេនា",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-32",
            "name": "អ៊ុង សិរីសុធី",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-33",
            "name": "អ៊ុន សិរីរតនាពេជ្រ",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "11P3-34",
            "name": "អ៊ូច ស៊ារ",
            "sex": "",
            "class": "11P3",
            "grade": "ថ្នាក់ទី 11",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-01",
            "name": "ខូ ទីតា",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-02",
            "name": "ខែម អ៊ីងស៊ូ",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-03",
            "name": "គង់ ឫទ្ធិវង្ស",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-04",
            "name": "គ្រុយ សុវឌ្ឍនា",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-05",
            "name": "ចាន់ វេជ្ជរី",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-06",
            "name": "ចំណាប់ ពុធារិទ្ធ",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-07",
            "name": "ជ្រេនី បវរសីលា",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-08",
            "name": "ឈាង បុញ្ញារាជ្យ",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-09",
            "name": "ឈួ អ៊ិចឈ័ង",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-10",
            "name": "ឈួន បុប្ផាវណ្ណ",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-11",
            "name": "តាំង ធីណា",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-12",
            "name": "ថាវរី លីងម៉ី",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-13",
            "name": "ទឹម អ៊ែនជែលី",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-14",
            "name": "ទូច វិច្ឆិការ",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-15",
            "name": "ធី ឌីណា",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-16",
            "name": "ផន សុខសំណាង",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-17",
            "name": "ផេង ម៉េងលីម",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-18",
            "name": "ពៅ ប៊ុនម៉េងគ័ង",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-19",
            "name": "ពេជ្រ ដេវីដ",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-20",
            "name": "ពៅ ពុទ្ធារ៉ា",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-21",
            "name": "ម៉ាន សុធារ័ត្ន",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-22",
            "name": "រតនា វិជិតា",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-23",
            "name": "រិន មុនីស្កូឡា",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-24",
            "name": "រ៉ាម៉ិច អេប្រ៊ីល",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-25",
            "name": "លី វួចអេង",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-26",
            "name": "សុភា សុគន្ធមីនា",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-27",
            "name": "ស៊ុន បញ្ញាស័ក្តិ",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-28",
            "name": "ស៊ូ ពីផេង",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-29",
            "name": "ហាក់ តៃទី",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-30",
            "name": "ហុក ស៊ីវម៉េង",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-31",
            "name": "ហួន សុដាតសុក្រឹត",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-32",
            "name": "ហេង ភាងសីហរាជ",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-33",
            "name": "ឡូយ ចាន់ណាវីរៈបុត្រ",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-34",
            "name": "អាង ឆាយជឺ",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-35",
            "name": "អេង សុខបញ្ញា",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      },
      {
            "id": "12B-36",
            "name": "អ៊ុយ ស៊ីងអ៊ី",
            "sex": "",
            "class": "12B",
            "grade": "ថ្នាក់ទី 12",
            "q1": 0,
            "q2": 0,
            "midterm": 0,
            "final": 0,
            "note": ""
      }
],

  // Attendance Records
  attendance: {
    // '2026-10-30': { 'NGS-001': 'P', 'NGS-002': 'A', ... }
  },

  // Lesson Plans (កិច្ចតែងការបង្រៀន)
  lessonPlans: [
    {
      id: 1,
      title: 'កិច្ចតែងការទី ០១៖ ត្រីកោណមាត្រ និងអនុវត្តន៍',
      grade: 'ថ្នាក់ទី 10A',
      subject: 'គណិតវិទ្យា',
      week: 'សប្ដាហ៍ទី ០១',
      date: '2026-10-15',
      status: 'បានផ្ទៀងផ្ទាត់',
      stepsCount: 5,
      score: 48,
      driveLink: 'https://drive.google.com/'
    },
    {
      id: 2,
      title: 'កិច្ចតែងការទី ០២៖ ផលគុណស្កាលែក្នុងលំហ',
      grade: 'ថ្នាក់ទី 12A',
      subject: 'គណិតវិទ្យា',
      week: 'សប្ដាហ៍ទី ០២',
      date: '2026-10-22',
      status: 'បានផ្ទៀងផ្ទាត់',
      stepsCount: 5,
      score: 49,
      driveLink: 'https://drive.google.com/'
    },
    {
      id: 3,
      title: 'កិច្ចតែងការទី ០៣៖ លីមីត និងភាពជាប់នៃអនុគមន៍',
      grade: 'ថ្នាក់ទី 12A',
      subject: 'គណិតវិទ្យា',
      week: 'សប្ដាហ៍ទី ០៣',
      date: '2026-10-29',
      status: 'រង់ចាំការពិនិត្យ',
      stepsCount: 5,
      score: 0,
      driveLink: 'https://drive.google.com/'
    }
  ],

  // Teacher Observation & Quality (កម្រិតគុណភាពបង្រៀន NGS ៥០ពិន្ទុ)
  observations: [
    {
      id: 1,
      observer: 'គណៈគ្រប់គ្រង NGS',
      class: 'ថ្នាក់ទី 10A',
      date: '2026-10-12',
      score: 48,
      level: 'ល្អប្រសើរ',
      feedback: 'ការគ្រប់គ្រងថ្នាក់ល្អ សិស្សចូលរួមសកម្ម ៥ជំហានអនុវត្តបានពេញលេញ'
    },
    {
      id: 2,
      observer: 'ប្រធានក្រុមបច្ចេកទេស',
      class: 'ថ្នាក់ទី 12A',
      date: '2026-10-25',
      score: 46,
      level: 'ល្អណាស់',
      feedback: 'វិធីសាស្ត្របង្រៀនទំនើប មានការប្រើប្រាស់បច្ចេកវិទ្យា និងលំហាត់ស៊ីជម្រៅ'
    }
  ],

  // Portfolios & Achievements
  portfolios: [
    {
      id: 1,
      title: 'វិញ្ញាបនបត្របណ្ដុះបណ្ដាលវិធីសាស្ត្របង្រៀនបែបទំនើប (STEM/NGS)',
      year: '២០២៥-២០២៦',
      category: 'វិញ្ញាបនបត្រ',
      description: 'បានបញ្ចប់វគ្គបណ្ដុះបណ្ដាលគរុកោសល្យសតវត្សរ៍ទី២១ ប្រកបដោយជោគជ័យ'
    },
    {
      id: 2,
      title: 'ការបង្កើតកម្រងលំហាត់គណិតវិទ្យាត្រៀមប្រឡងបាក់ឌុបថ្នាក់ជាតិ',
      year: '២០២៥-២០២៦',
      category: 'ស្នាដៃស្រាវជ្រាវ',
      description: 'បានចងក្រង និងចែករំលែកដល់សិស្សានុសិស្សថ្នាក់ទី១២ ទទួលបានលទ្ធផលនិទ្ទេស A ជាច្រើននាក់'
    }
  ],

  // Weekly teaching hours for the bar chart
  weeklyHours: {
    Mon: 5.5,
    Tue: 6.0,
    Wed: 5.0,
    Thu: 5.5,
    Fri: 5.0,
    Sat: 4.0,
    Sun: 0.0
  }
};

class DashboardStore {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      let stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        stored = localStorage.getItem('BONORNG_NGS_DASHBOARD_DATA_V1');
      }
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.profile) {
          parsed.profile.schoolName = 'វិទ្យាល័យព្រះយុគន្ធរ សាលារៀនជំនាន់ថ្មី';
          if (!parsed.profile.role || parsed.profile.role === 'គ្រូបង្រៀន') {
            parsed.profile.role = 'គ្រូបង្រៀនគណិតវិទ្យា NGS';
          }
          if (!parsed.profile.avatar || parsed.profile.avatar.includes('dicebear')) {
            parsed.profile.avatar = 'teacher-profile.jpg';
          }
          if (parsed.rosterVersion !== STUDENT_ROSTER_VERSION) {
            parsed.students = JSON.parse(JSON.stringify(defaultData.students));
            parsed.rosterVersion = STUDENT_ROSTER_VERSION;
          }
          this.save(parsed);
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading localStorage', e);
    }
    this.save(defaultData);
    return defaultData;
  }

  save(dataToSave = null) {
    if (dataToSave) this.data = dataToSave;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error('Error saving to localStorage', e);
    }
  }

  reset() {
    this.data = JSON.parse(JSON.stringify(defaultData));
    this.save();
    return this.data;
  }

  exportJSON() {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(this.data, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute('href', dataStr);
    dlAnchorElem.setAttribute('download', `NGS_Teacher_Bonorng_Backup_${new Date().toISOString().slice(0, 10)}.json`);
    dlAnchorElem.click();
  }

  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && parsed.profile) {
        this.data = parsed;
        this.save();
        return true;
      }
    } catch (e) {
      console.error('Invalid JSON', e);
    }
    return false;
  }
}

window.appStore = new DashboardStore();

