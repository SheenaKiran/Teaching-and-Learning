const grid = document.getElementById("grid");
const search = document.getElementById("search");
const none = document.getElementById("none");
const navButtons = document.querySelectorAll("nav button[data-view]");
const courseTypes = ["theory", "lab"];

const courseCounts = {
  theory: COURSES.filter(course => course.type === "theory").length,
  lab: COURSES.filter(course => course.type === "lab").length
};

document.getElementById("theoryCount").textContent = courseCounts.theory;
document.getElementById("labCount").textContent = courseCounts.lab;
document.getElementById("sCount").textContent = COURSES.length;
document.getElementById("sLabCount").textContent = courseCounts.lab;
document.getElementById("sTheoryCount").textContent = courseCounts.theory;

function createCourseCard(course) {
  const article = document.createElement("article");
  article.className = "card";

  const cover = document.createElement("div");
  cover.className = "cover";
  cover.style.backgroundColor = course.color;
  cover.textContent = course.code;

  const body = document.createElement("div");
  body.className = "card-b";

  const title = document.createElement("h3");
  title.textContent = course.title;

  const description = document.createElement("p");
  description.textContent = course.desc;

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = course.type === "lab" ? "Lab course" : "Theory course";

  const actions = document.createElement("div");
  actions.className = "actions";
  const link = document.createElement("a");
  link.className = "btn";
  link.href = course.url;
  link.textContent = "Open course";
  actions.append(link);

  body.append(title, description, tag, actions);
  article.append(cover, body);
  return article;
}

for (const type of courseTypes) {
  const group = document.createElement("section");
  group.className = "group";
  group.dataset.type = type;

  const heading = document.createElement("div");
  heading.className = "group-h";
  const title = document.createElement("h2");
  title.textContent = type === "lab" ? "Lab courses" : "Theory courses";
  heading.append(title);

  const cards = document.createElement("div");
  cards.className = "grid";
  for (const course of COURSES.filter(item => item.type === type)) {
    cards.append(createCourseCard(course));
  }

  group.append(heading, cards);
  grid.append(group);
}

function updateCourses() {
  const selectedType = document.querySelector('nav button[aria-current="page"]')?.dataset.view || "courses";
  const query = search.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  for (const group of grid.querySelectorAll(".group")) {
    const type = group.dataset.type;
    let groupCount = 0;
    for (const card of group.querySelectorAll(".card")) {
      const matchesSearch = card.textContent.toLocaleLowerCase().includes(query);
      const visible = (selectedType === "courses" || selectedType === type) && matchesSearch;
      card.hidden = !visible;
      if (visible) groupCount++;
    }
    group.hidden = groupCount === 0;
    visibleCount += groupCount;
  }

  none.hidden = visibleCount > 0;
  none.textContent = query ? "No course matches your search." : "No courses available.";
}

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    navButtons.forEach(item => item.removeAttribute("aria-current"));
    button.setAttribute("aria-current", "page");
    updateCourses();
  });
});
search.addEventListener("input", updateCourses);
updateCourses();
