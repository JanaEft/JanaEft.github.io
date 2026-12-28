// Click a gallery photo to open it large. Arrows / Esc work on the keyboard.
document.addEventListener("DOMContentLoaded", function () {
    var images = Array.prototype.slice.call(document.querySelectorAll(".gallery img"));
    if (!images.length) return;

    var box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML =
        '<button class="lb-close" aria-label="Close">&times;</button>' +
        '<button class="lb-prev" aria-label="Previous">&#8249;</button>' +
        '<img alt="">' +
        '<p></p>' +
        '<button class="lb-next" aria-label="Next">&#8250;</button>';
    document.body.appendChild(box);

    var big = box.querySelector("img");
    var caption = box.querySelector("p");
    var current = 0;

    function show(i) {
        current = (i + images.length) % images.length;
        var img = images[current];
        big.src = img.src;
        big.alt = img.alt;
        var fig = img.closest("figure");
        var cap = fig && fig.querySelector("figcaption");
        caption.textContent = cap
            ? Array.prototype.map.call(cap.children, function (el) { return el.textContent.trim(); }).join(" · ")
            : "";
        box.classList.add("open");
    }

    function close() { box.classList.remove("open"); }

    images.forEach(function (img, i) {
        img.addEventListener("click", function () { show(i); });
    });

    box.querySelector(".lb-close").addEventListener("click", close);
    box.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(current - 1); });
    box.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(current + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });

    document.addEventListener("keydown", function (e) {
        if (!box.classList.contains("open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") show(current - 1);
        if (e.key === "ArrowRight") show(current + 1);
    });
});
