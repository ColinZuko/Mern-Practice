// The vegetables there is a drawing of (assets/vegetables), with the words that mean them in an
// ingredient list. In order of preference: the first ones get the best spots on a pin.
const VEGETABLES = {
  tomato: /tomato/i,
  garlic: /garlic/i,
  onion: /onion|shallot/i,
  aubergine: /aubergine|eggplant/i,
  courgette: /courgette|zucchini/i,
  pumpkin: /pumpkin|squash/i,
  mushroom: /mushroom/i,
  pepper: /(bell|sweet|red|green|yellow) peppers?\b/i, // not the spice
  broccoli: /broccoli/i,
  cauliflower: /cauliflower/i,
  cabbage: /cabbage/i,
  carrot: /carrot/i,
  corn: /\b(sweet)?corn\b(?!\s*(flour|starch|syrup))/i,
  celery: /celery/i,
  chili: /chill?i/i,
  beans: /green beans?/i,
};

// Names of up to `max` drawn vegetables that are in this ingredient list
export function vegetablesIn(ingredients = "", max = 5) {
  return Object.keys(VEGETABLES).filter((name) => VEGETABLES[name].test(ingredients)).slice(0, max);
}
