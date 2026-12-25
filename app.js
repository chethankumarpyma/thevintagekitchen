const photos = {
  fries: "1573080496219-bb080dd4f877",
  paneer: "1567188040759-fb8a883dc6d8",
  kebab: "1529042410759-befb1204b468",
  chicken: "1603360946369-dc9bb6258143",
  fish: "1519708227418-c8fd9a32b7a2",
  prawn: "1565680018434-b513d5e5fd47",
  rice: "1512058564366-18510be2db19",
  thali: "1546833999-b9f581a1996d",
  curry: "1603894584373-5ac82b2ae398",
  dal: "1547592180-85f173990554",
  biryani: "1563379091339-03246963d51a",
  sweet: "1605197181476-642e1c41e3e3",
  ice: "1563805042-7684c019e1cb",
  cake: "1578985545062-69928b1d9587",
  brownie: "1606313564200-e75d5e30476c",
  juice: "1600271886742-f049cd451bba",
  lime: "1513558161293-cdaf765edfd7",
  coffee: "1461023058943-07fcbe16d735",
  tea: "1544787219-7f47ccb76574",
  shake: "1572490122747-3968b75cc699",
  bread: "1601050690597-df0568f70950",
};
function photo(name, t) {
  let n = name.toLowerCase(),
    k = "curry";
  if (/fries/.test(n)) k = "fries";
  else if (/paneer|kofta/.test(n)) k = "paneer";
  else if (/kebab|platter/.test(n)) k = "kebab";
  else if (/biryani/.test(n)) k = "biryani";
  else if (/meals|thali/.test(n)) k = "thali";
  else if (/chicken|egg|mutton/.test(n)) k = "chicken";
  else if (/fish/.test(n)) k = "fish";
  else if (/prawn/.test(n)) k = "prawn";
  else if (/rice|pulao/.test(n)) k = "rice";
  else if (/dal/.test(n)) k = "dal";
  else if (t === "Indian Breads" || /papad/.test(n)) k = "bread";
  if (t.includes("Sweets")) k = "sweet";
  if (t.includes("Ice Cream")) k = "ice";
  if (t.includes("Bakery")) k = /brownie/.test(n) ? "brownie" : "cake";
  if (t.includes("Juices")) k = /lime/.test(n) ? "lime" : "juice";
  if (t.includes("Coolers") || t.includes("Mocktails")) k = "lime";
  if (t.includes("Milkshakes")) k = /coffee/.test(n) ? "coffee" : "shake";
  if (t.includes("Hot Beverages"))
    k = /coffee|chocolate|milk/.test(n) ? "coffee" : "tea";
  return (
    "https://images.unsplash.com/photo-" +
    photos[k] +
    "?auto=format&fit=crop&w=600&q=80"
  );
}
const nav = document.querySelector("nav"),
  main = document.querySelector("main");
function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function render(cat) {
  nav.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("on", b.textContent === cat);
    b.setAttribute("aria-pressed", String(b.textContent === cat));
  });
  main.replaceChildren();
  let last = "",
    section;
  for (const [c, t, items] of menu) {
    if (cat !== "All" && cat !== c) continue;
    if (c !== last) {
      section = el("section");
      section.append(el("h2", c));
      main.append(section);
      last = c;
    }
    section.append(el("h3", t));
    const grid = el("div", "", "grid");
    section.append(grid);
    for (const [name, price] of items) {
      const card = el("article"),
        img = el("img");
      img.alt = "Illustrative photo for " + name;
      img.loading = "lazy";
      img.src = photo(name, t);
      img.onerror = () => {
        img.hidden = true;
      };
      const info = el("div", "", "info");
      info.append(
        el("strong", name),
        el("span", "₹" + price.replace(" / ", " / ₹"), "price"),
      );
      card.append(img, info);
      grid.append(card);
    }
  }
}
for (const c of ["All", "Starters", "Meals", "Desserts", "Drinks"]) {
  const b = el("button", c);
  b.onclick = () => render(c);
  nav.append(b);
}
render("All");
