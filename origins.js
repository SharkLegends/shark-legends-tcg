// SHARK LEGENDS TCG - ORIGINS
// Collection de 60 cartes

const origins = Array.from({ length: 60 }, (_, i) => {
  const numero = i + 1;
  const reference = String(numero).padStart(3, '0');

  let rarity;

  if (numero <= 20) {
    rarity = 'Commune';
  } else if (numero <= 35) {
    rarity = 'Peu commune';
  } else if (numero <= 45) {
    rarity = 'Rare';
  } else if (numero <= 53) {
    rarity = 'Épique';
  } else if (numero <= 58) {
    rarity = 'Légendaire';
  } else {
    rarity = 'Secrète';
  }

  return {
    id: `ORI-${reference}`,
    collection: 'ORIGINS',
    rarity: rarity,
    image: `images/origins/ori-${reference}.webp`,
    fullArt: numero >= 59
  };
});

// Configuration des boosters ORIGINS

const originsBoosterConfig = {
  cardsPerBooster: 10,
  guaranteed: {
    'Commune': 5,
    'Peu commune': 3,
    'Rare': 1
  },
  bonusProbabilities: {
    'Rare': 65,
    'Épique': 25,
    'Légendaire': 9,
    'Secrète': 1
  }
};
