function getPosition(item) {
  const value = String(item.pos ?? "").trim();
  const position = Number(value);
  return value && Number.isFinite(position)
    ? position
    : Number.POSITIVE_INFINITY;
}

export default function sortFaqByPosition(faqs) {
  return [...faqs].sort((a, b) => {
    const first = getPosition(a);
    const second = getPosition(b);

    if (first === second) return 0;
    return first < second ? -1 : 1;
  });
}
