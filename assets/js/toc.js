(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var content = document.querySelector(".note-content");
    var tocEl = document.getElementById("toc");
    if (!content || !tocEl) return;

    var headings = content.querySelectorAll("h2, h3");
    if (headings.length === 0) {
      tocEl.closest(".toc-wrapper").classList.add("d-none");
      return;
    }

    var list = document.createElement("div");
    headings.forEach(function (heading, i) {
      if (!heading.id) {
        heading.id = "section-" + i;
      }
      var link = document.createElement("a");
      link.className = "toc-link";
      link.href = "#" + heading.id;
      link.textContent = heading.textContent;
      if (heading.tagName === "H3") {
        link.style.paddingLeft = "0.75rem";
      }
      list.appendChild(link);
    });
    tocEl.appendChild(list);

    var links = tocEl.querySelectorAll(".toc-link");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var link = tocEl.querySelector(
            '.toc-link[href="#' + entry.target.id + '"]'
          );
          if (!link) return;
          if (entry.isIntersecting) {
            links.forEach(function (l) {
              l.classList.remove("active");
            });
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "0px 0px -70% 0px" }
    );
    headings.forEach(function (h) {
      observer.observe(h);
    });
  });
})();
