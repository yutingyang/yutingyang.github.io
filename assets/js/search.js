(function () {
  var indexData = null;
  var indexUrl = document.body.getAttribute("data-search-index") || "/assets/search-index.json";

  function loadIndex() {
    if (indexData) return Promise.resolve(indexData);
    return fetch(indexUrl)
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        indexData = data;
        return data;
      })
      .catch(function () {
        indexData = [];
        return indexData;
      });
  }

  function renderResults(container, items, query) {
    container.innerHTML = "";
    if (items.length === 0) {
      var empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "找不到符合「" + query + "」的內容";
      container.appendChild(empty);
      return;
    }
    items.forEach(function (item) {
      var a = document.createElement("a");
      a.href = item.url;
      a.innerHTML =
        "<strong>" + item.title + "</strong><br><small>" + item.excerpt + "</small>";
      container.appendChild(a);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var input = document.getElementById("search-input");
    var results = document.getElementById("search-results");
    if (!input || !results) return;

    input.addEventListener("focus", loadIndex);

    input.addEventListener("input", function () {
      var query = input.value.trim().toLowerCase();
      if (query.length === 0) {
        results.classList.remove("show");
        return;
      }
      loadIndex().then(function (data) {
        var matched = data.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(query) !== -1 ||
            item.excerpt.toLowerCase().indexOf(query) !== -1 ||
            item.category.toLowerCase().indexOf(query) !== -1
          );
        });
        renderResults(results, matched, input.value.trim());
        results.classList.add("show");
      });
    });

    document.addEventListener("click", function (e) {
      if (!results.contains(e.target) && e.target !== input) {
        results.classList.remove("show");
      }
    });

    // Ctrl K / Cmd K 快速聚焦搜尋框
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.focus();
      }
    });
  });
})();
