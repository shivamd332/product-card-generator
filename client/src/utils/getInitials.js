// "Wireless Headphones" -> "WH". Used as a simple placeholder image on the card.
export function getInitials(name = '') {
  const letters = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');

  return letters || '?';
}
