export function scrollPageTop(behavior = 'smooth') {
  window.scrollTo({ top: 0, behavior });
}

export function scrollPageToId(id, behavior = 'smooth') {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior, block: 'start' });
}
