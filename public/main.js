const header = document.querySelector("header");
if (header && "ResizeObserver" in window) {
  function updateSticky() {
    header.classList.toggle(
      "sticky",
      innerWidth > 900 && header.offsetHeight <= innerHeight,
    );
  }
  new ResizeObserver(updateSticky).observe(header);
  window.addEventListener("resize", updateSticky);
  updateSticky();
}

const links = [...document.querySelectorAll("nav a")];
const sections = links.map((a) => document.querySelector(a.hash));
let current = document.querySelector("nav a[aria-current]");
function track() {
  let index = -1;
  let mostVisible = 0;
  for (const [i, section] of sections.entries()) {
    if (!section) continue;
    const { top, bottom } = section.getBoundingClientRect();
    const visible = Math.min(bottom, innerHeight) - Math.max(top, 0);
    if (visible <= 0) continue;
    if (top >= 0 && bottom <= innerHeight) {
      index = i;
      break;
    }
    if (visible > mostVisible) {
      mostVisible = visible;
      index = i;
    }
  }
  if (index === -1 || current === links[index]) return;
  current?.removeAttribute("aria-current");
  current = links[index];
  current?.setAttribute("aria-current", "location");
}

const button = document.querySelector(".mail button");
if (button && navigator.clipboard?.writeText) {
  const address = document.querySelector(".mail a");
  const result = document.querySelector(".mail span");
  button.hidden = false;
  let timer;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address.textContent);
      result.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      result.textContent = "Email selected";
    }
    clearTimeout(timer);
    timer = setTimeout(() => (result.textContent = ""), 2600);
  });
}

// The hex board is also the fallback when a custom image is unavailable.
for (const image of document.querySelectorAll(".thumbnail img")) {
  image.addEventListener("error", () => image.remove(), { once: true });
  if (image.complete && image.naturalWidth === 0) image.remove();
}

const desktopHover = window.matchMedia("(width > 900px) and (hover: hover)");
const highlights = [];

function setupHighlights(container, selector) {
  const items = [...container.querySelectorAll(selector)];
  if (!items.length) return;
  let scrollTarget = items[0];
  let active;
  let hovered;

  function refresh() {
    const visible = items.find((item) => {
      const { top } = item.getBoundingClientRect();
      return top >= 0 && top < innerHeight;
    });
    if (visible) scrollTarget = visible;
    const target = hovered || scrollTarget;
    if (target !== active) {
      active?.classList.remove("target");
      target.classList.add("target");
      active = target;
    }
  }

  function clearHover() {
    hovered = null;
    refresh();
  }
  desktopHover.addEventListener("change", clearHover);
  for (const item of items) {
    item.addEventListener("pointerenter", (event) => {
      if (!desktopHover.matches || event.pointerType === "touch") return;
      hovered = item;
      refresh();
    });
    item.addEventListener("pointerleave", clearHover);
  }
  highlights.push(refresh);
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(refresh);
    for (const item of items) observer.observe(item);
  }
}
document
  .querySelectorAll(".timeline")
  .forEach((list) => setupHighlights(list, ".job"));
document
  .querySelectorAll("#projects")
  .forEach((list) => setupHighlights(list, ".project"));

function updateViewport() {
  track();
  for (const refresh of highlights) refresh();
}
window.addEventListener("scroll", updateViewport, { passive: true });
window.addEventListener("resize", updateViewport);
window.addEventListener("pageshow", updateViewport);
updateViewport();
