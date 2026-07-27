(function () {
  document.addEventListener("DOMContentLoaded", function () {
    // 依目前頁面路徑，將對應的導覽連結標記為 active
    var path = window.location.pathname.replace(/\/index\.html$/, "/");
    document.querySelectorAll("[data-nav-link]").forEach(function (link) {
      var linkPath = new URL(link.href, window.location.origin).pathname.replace(
        /\/index\.html$/,
        "/"
      );
      if (linkPath === path) {
        link.classList.add("active");
      }
    });

    // 手機版側邊欄收合
    var sidebarToggle = document.getElementById("sidebar-toggle");
    var sidebar = document.getElementById("notes-sidebar");
    if (sidebarToggle && sidebar) {
      sidebarToggle.addEventListener("click", function () {
        sidebar.classList.toggle("d-none");
      });
    }
  });
})();
