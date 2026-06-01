tailwind.config = {
  theme: {
    extend: {
      colors: {
        "primary": "#0ea5e9",
        "primary-dark": "#0284c7",
        "accent-gold": "#D97706",
        "accent-emerald": "#0ea5e9",
        "accent-soft": "#ecfdf5",
        "background-light": "#f8fafb",
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
        "2xl": "1.5rem",
        "full": "9999px",
      },
    },
  },
};

document.addEventListener("DOMContentLoaded", function () {
  var page = location.pathname.split("/").pop() || "Explorer.html";

  var destPages = ["Destination.html", "Wakhan.html", "Murghab.html"];
  var tourPages = ["Pamirhighway.html", "WakhanTour.html"];

  document.querySelectorAll("[data-page]").forEach(function (a) {
    var match = a.dataset.page === page;
    if (!match && a.dataset.page === "Destination.html" && destPages.indexOf(page) !== -1) match = true;
    if (!match && a.dataset.page === "Pamirhighway.html" && tourPages.indexOf(page) !== -1) match = true;
    if (match) {
      a.classList.remove("text-slate-600");
      a.classList.add("text-primary", "font-bold");
    }
  });

  var toggle = document.getElementById("menu-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      menu.classList.toggle("hidden");
    });
  }

  function showToast(message) {
    var existing = document.getElementById("site-toast");
    if (existing) existing.remove();
    var toast = document.createElement("div");
    toast.id = "site-toast";
    toast.className =
      "fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white text-sm px-4 py-2 rounded-xl shadow-2xl";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 2200);
  }

  function getLocationQuery(el) {
    var card = el.closest("[data-location]");
    if (card) return card.getAttribute("data-location");
    var anyMap = document.querySelector("[data-location]");
    return anyMap ? anyMap.getAttribute("data-location") : "Pamir, Tajikistan";
  }

  function toEmbedUrl(location) {
    var q = encodeURIComponent(location || "Pamir, Tajikistan");
    return "https://maps.google.com/maps?q=" + q + "&t=&z=7&ie=UTF8&iwloc=&output=embed";
  }

  // Replace placeholder map blocks with embedded maps.
  document.querySelectorAll("[data-location]").forEach(function (mapEl) {
    var location = mapEl.getAttribute("data-location");
    if (mapEl.querySelector("iframe")) return;
    mapEl.innerHTML =
      '<iframe title="Map: ' +
      location +
      '" src="' +
      toEmbedUrl(location) +
      '" class="h-full w-full border-0 rounded-lg" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
  });

  document.querySelectorAll("button").forEach(function (btn) {
    var text = (btn.textContent || "").trim().replace(/\s+/g, " ");

    if (text === "Get Directions") {
      btn.addEventListener("click", function () {
        var q = encodeURIComponent(getLocationQuery(btn));
        window.open("https://www.google.com/maps/search/?api=1&query=" + q, "_blank");
      });
      return;
    }

    if (text.indexOf("View Route Map") !== -1 || text.indexOf("Launch Map Explorer") !== -1) {
      btn.addEventListener("click", function () {
        var nearMap = btn.closest("section,div")?.querySelector("[data-location]") || document.querySelector("[data-location]");
        if (nearMap) nearMap.scrollIntoView({ behavior: "smooth", block: "center" });
        var q = encodeURIComponent(getLocationQuery(btn));
        window.open("https://www.google.com/maps/search/?api=1&query=" + q, "_blank");
      });
      return;
    }

    if (text === "Watch Video") {
      btn.addEventListener("click", function () {
        window.open("https://www.youtube.com/results?search_query=pamir+highway+travel+guide", "_blank");
      });
      return;
    }

    if (text.indexOf("Download Brochure") !== -1 || text.indexOf("Download Full List") !== -1) {
      btn.addEventListener("click", function () {
        var content = "Tagho Tourism\n\nWebsite brochure placeholder.\nContact: info@taghotourism.tj\nPhone: +992 93 123 4567";
        var blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "tagho-tourism-info.txt";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
      return;
    }

    if (text.indexOf("Schedule a Call") !== -1 || text.indexOf("Contact Network") !== -1 || text.indexOf("Message") !== -1) {
      btn.addEventListener("click", function () {
        window.location.href =
          "mailto:info@taghotourism.tj?subject=" +
          encodeURIComponent("Travel inquiry from website") +
          "&body=" +
          encodeURIComponent("Hello Tagho Tourism,\n\nI would like to discuss itinerary options.");
      });
      return;
    }

    if (text.indexOf("Get Full Itinerary Details") !== -1) {
      btn.addEventListener("click", function () {
        window.location.href = "Pamirhighway.html#itinerary";
      });
      return;
    }
  });

  // Booking forms: prevent empty action and provide visible feedback.
  document.querySelectorAll("form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      showToast("Thanks. Your request was captured. We will contact you shortly.");
    });
  });

  // Traveler +/- controls in tour cards.
  document.querySelectorAll("form").forEach(function (form) {
    var minus = form.querySelector('button[type="button"] .material-symbols-outlined');
    var plus = form.querySelectorAll('button[type="button"] .material-symbols-outlined');
    if (!minus || plus.length < 2) return;
    var minusBtn = minus.closest("button");
    var plusBtn = plus[1].closest("button");
    var label = form.querySelector(".font-bold.text-slate-800.text-sm");
    if (!minusBtn || !plusBtn || !label) return;

    var count = 2;
    function renderCount() {
      label.textContent = count + (count === 1 ? " Person" : " Persons");
    }
    minusBtn.addEventListener("click", function () {
      count = Math.max(1, count - 1);
      renderCount();
    });
    plusBtn.addEventListener("click", function () {
      count = Math.min(12, count + 1);
      renderCount();
    });
  });

  // Expandable itinerary rows.
  document.querySelectorAll("#itinerary .bg-white.rounded-2xl button.w-full").forEach(function (btn) {
    var panel = btn.parentElement.querySelector(".px-6.pb-8");
    if (!panel) return;
    if (!btn.dataset.boundAccordion) {
      btn.dataset.boundAccordion = "1";
      btn.addEventListener("click", function () {
        var isHidden = panel.classList.contains("hidden");
        panel.classList.toggle("hidden", !isHidden);
        var icon = btn.querySelector(".material-symbols-outlined");
        if (icon) icon.textContent = isHidden ? "expand_less" : "add";
      });
    }
  });

  // Trip planner calendar and controls.
  if (page === "TripPlanner.html") {
    var monthLabel = document.querySelector("p.text-slate-900.text-lg.font-bold");
    var calGrid = monthLabel?.parentElement?.nextElementSibling;
    var prevBtn = monthLabel?.parentElement?.querySelectorAll("button")[0];
    var nextBtn = monthLabel?.parentElement?.querySelectorAll("button")[1];
    if (monthLabel && calGrid && prevBtn && nextBtn) {
      var viewDate = new Date(2026, 7, 1); // August 2026
      var selectedDate = new Date(2026, 7, 5);
      var dayHeaders = ["S", "M", "T", "W", "T", "F", "S"];

      function renderCalendar() {
        monthLabel.textContent = viewDate.toLocaleString("en-US", { month: "long", year: "numeric" });
        calGrid.innerHTML = "";
        dayHeaders.forEach(function (d) {
          var h = document.createElement("p");
          h.className = "text-slate-400 text-xs font-bold py-2 text-center";
          h.textContent = d;
          calGrid.appendChild(h);
        });
        var firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();
        var daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
        for (var i = 0; i < firstDay; i++) {
          var spacer = document.createElement("div");
          calGrid.appendChild(spacer);
        }
        for (var d = 1; d <= daysInMonth; d++) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "h-10 w-10 mx-auto flex items-center justify-center text-sm font-medium rounded-full hover:bg-slate-100";
          b.textContent = String(d);
          var thisDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), d);
          if (
            selectedDate &&
            thisDate.getFullYear() === selectedDate.getFullYear() &&
            thisDate.getMonth() === selectedDate.getMonth() &&
            thisDate.getDate() === selectedDate.getDate()
          ) {
            b.className = "h-10 w-10 mx-auto flex items-center justify-center text-sm font-medium rounded-full bg-primary text-white";
          }
          b.addEventListener("click", function (ev) {
            selectedDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), Number(ev.currentTarget.textContent));
            renderCalendar();
          });
          calGrid.appendChild(b);
        }
      }

      prevBtn.addEventListener("click", function () {
        viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
        renderCalendar();
      });
      nextBtn.addEventListener("click", function () {
        viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
        renderCalendar();
      });
      renderCalendar();
    }

    // Group size selector cards.
    document.querySelectorAll("label .grid.grid-cols-4 button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("label .grid.grid-cols-4 button").forEach(function (other) {
          other.className = "px-4 py-3 rounded-lg border-2 border-slate-100 hover:border-primary/50 transition-colors";
        });
        btn.className = "px-4 py-3 rounded-lg border-2 border-primary bg-primary/5 text-primary font-bold";
      });
    });
  }
});
