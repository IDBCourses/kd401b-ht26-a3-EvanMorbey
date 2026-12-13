//color change start//
const palette = document.querySelector("#palette");
const themebutton = document.querySelector("#themebutton");

themebutton.addEventListener("click", function () {
  const dark = palette.getAttribute("href") === "3Dark.css";
  palette.setAttribute("href", dark ? "3Light.css" : "3Dark.css");
});
//color change end//

//type change start//
const typography = document.querySelector("#typography");
const readingbutton = document.querySelector("#reading");

readingbutton.addEventListener("click", function () {
  const standard = typography.getAttribute("href") === "3standardtype.css";
  typography.setAttribute(
    "href",
    standard ? "3reading mode.css" : "3standardtype.css",
  );
});
//type change end//

//contact form start//
const filter = document.querySelector(".filter");
const projects = document.querySelectorAll("[data-category]");
filter.addEventListener("change", function () {
  const chosen = [];
  filter.querySelectorAll("input:checked").forEach(function (box) {
    chosen.push(box.value);
  });
  projects.forEach(function (project) {
    const show =
      chosen.length === 0 || chosen.includes(project.dataset.category);
    project.hidden = !show;
  });
});
