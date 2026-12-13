const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project-card");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    const category = filter.dataset.filter;

    projects.forEach((project) => {
      const visible = category === "all" || project.dataset.category === category;
      project.hidden = !visible;
    });
  });
});
