export const pages = ["home", "about", "events", "contact"];

export function resolveRoute(hash = "") {
  const route = hash.replace(/^#/, "").toLowerCase();
  return pages.includes(route) ? route : "home";
}

export function wrapIndex(index, length) {
  if (!Number.isInteger(length) || length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function filterEvents(events, category = "All") {
  return events.filter(event => category === "All" || event.type === category);
}

export function filterBoard(board, query = "", group = "All") {
  const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return board.filter(member => {
    const text = (member.name + " " + member.role).toLowerCase();
    return (group === "All" || member.group === group) && tokens.every(token => text.includes(token));
  });
}

export function initials(name) {
  return name.trim().split(/\s+/).filter(Boolean).map(word => word[0]).slice(0, 2).join("").toUpperCase();
}
