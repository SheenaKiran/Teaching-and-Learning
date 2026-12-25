/* ===== EDIT THIS FILE: one object per course =====
   id      unique short name (no spaces), used to save progress
   type    "lab" or "theory": decides which section the course appears in
   code    course code shown on the card cover
   title   course name
   desc    one-line description
   lessons (optional) number of lessons or experiments
   url     link to the course: a relative path to its index.html
           or a full GitHub Pages link (https://username.github.io/repo/)
   color   cover colour of the card
*/
const COURSES = [
  {
    id: "gxesl208", type: "lab", code: "GXESL208",
    title: "IT Workshop",
    desc: "Hands-on practice with computer hardware, operating systems and essential IT tools.",
    url: "Lab%20Courses/GXESL208%20IT%20Workshop/index.html", color: "#8a4b14"
  },
  {
    id: "gxest203", type: "theory", code: "GXEST203",
    title: "Foundations of Computing From Hardware Essentials to Web Design",
    desc: "Core concepts of computer hardware, software and the web, building up to web design.",
    url: "Theory%20Courses/GXEST203%20Foundations%20of%20Computing%20from%20Harware%20Essentials%20toWeb%20Design/index.html", color: "#0f5c5a"
  }
];
