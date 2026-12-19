// Edit content here each semester; rendering and filters live in script.js.
// Event summaries are draft descriptions, not confirmed schedules.
export const events = [
  { id: "bash", title: "Back2School Bash", type: "Community", image: "images/featured/b2sb.jpg", description: "Kick off the semester by meeting fellow students and discovering the ASUB community." },
  { id: "taste", title: "Taste of Asia", type: "Culture", image: "images/featured/tasteofasia.jpg", description: "Celebrate the diversity of Asian cultures through food and shared cultural experiences." },
  { id: "miss-asia", title: "Miss Asia", type: "Culture", image: "images/featured/missasia.jpg", description: "A cultural showcase highlighting the stories, talents, and experiences of Asian and Asian American students." },
  { id: "gala", title: "Inspirasian Gala", type: "Celebration", image: "images/featured/inspirasian.jpg", description: "Come together to celebrate the ASUB community and its shared accomplishments." }
];

// Roster carried over from the existing site. Verify roles and contacts before publishing.
// Duplicate or placeholder personal emails from the original were omitted.
export const board = [
  { name: "Haruki Ohara", role: "Co-President", group: "Presidents", image: "images/board/IMG_7245.jpg", email: "ohara25@purdue.edu" },
  { name: "Ethan Wu", role: "Co-President", group: "Presidents", image: "images/board/ethan.jpg", email: "wu2584@purdue.edu" },
  { name: "Denise Monarca", role: "VP-Internal", group: "Executive board", image: "images/board/IMG_7243.jpg", email: "mmonarca@purdue.edu" },
  { name: "Krish Patel", role: "VP-External", group: "Executive board", image: "images/board/IMG_7302.jpg", email: "pate2429@purdue.edu" },
  { name: "Maggie Chen", role: "Secretary", group: "Executive board", image: "images/board/IMG_7244.jpg", email: "chen4996@purdue.edu" },
  { name: "Dave Ceniza", role: "Treasurer", group: "Executive board", image: "images/board/IMG_7303.jpg" },
  { name: "Tanisha Tonpe", role: "Multimedia Chair", group: "Executive board", image: "images/board/IMG_7301.jpg", email: "ttonpe@purdue.edu" },
  { name: "Aerrielle Condino", role: "Senior Advisor", group: "Advisors", image: "images/board/IMG_7297.jpg" },
  { name: "Lauren Jai", role: "Senior Advisor", group: "Advisors", image: "images/board/IMG_7298.jpg", email: "ljai@purdue.edu" }
];

export const photos = [1, 2, 3, 4, 5].map(n => ({
  src: "images/carousel/photo" + n + ".jpg",
  alt: "ASUB community event, photo " + n + " of 5"
}));

export const greetings = [
  ["en", "Greetings!"], ["zh", "欢迎!"], ["ko", "환영합니다!"], ["ja", "ようこそ!"],
  ["vi", "Chào mừng!"], ["hi", "स्वागत है!"], ["fil", "Maligayang pagdating!"],
  ["th", "ยินดีต้อนรับ!"], ["id", "Selamat datang!"], ["bn", "স্বাগতম!"],
  ["ta", "வரவேற்கிறோம்!"], ["ur", "خوش آمدید!"], ["pa", "ਜੀ ਆਇਆਂ ਨੂੰ!"],
  ["ne", "स्वागत छ!"], ["mn", "Тавтай морил!"], ["my", "ကြိုဆိုပါတယ်!"]
];
