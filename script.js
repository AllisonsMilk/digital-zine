var title = document.querySelector("h1");
var scrolltext = document.getElementById("scrolltext");
var navs = document.querySelectorAll(".sidebox");
var boxes = document.querySelectorAll(".box");
var links = document.querySelectorAll("#rightnav a");

window.addEventListener("scroll", function () {
  var moved = window.scrollY > 150;
  if (title) title.classList.toggle("small", moved);
  if (scrolltext) scrolltext.classList.toggle("hide", moved);

  var pasttop = window.scrollY > window.innerHeight * 0.75;
  for (var i = 0; i < navs.length; i++) {
    navs[i].classList.toggle("show", pasttop);
  }
});

if (boxes.length > 0) {
  var watcher = new IntersectionObserver(
    function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        entry.target.classList.toggle("big", entry.isIntersecting);

        if (entry.isIntersecting) {
          var id = entry.target.parentElement.id;
          for (var j = 0; j < links.length; j++) {
            links[j].classList.toggle("active", links[j].getAttribute("href") === "#" + id);
          }
        }
      }
    },
    { rootMargin: "-30% 0px -30% 0px" }
  );

  for (var i = 0; i < boxes.length; i++) {
    watcher.observe(boxes[i]);
  }
}