const drinks = [
  {
    id: 'matchamo',
    name: 'Matchamo?',
    price: 9,
    notes: 'Cremoso · Avvolgente · Esotico',
    color: '#487fc9',
    wave: '#8ac244',
    ingredients: ['Liquore matcha homemade', 'Rum infuso alla fava tonka', 'Liquore alla pera', 'Latte di cocco', 'Spuma alla vaniglia', 'Spolverata di matcha'],
    allergens: true,
  },
  {
    id: 'lychee',
    name: 'Lychee Spritz',
    price: 8,
    notes: 'Fresco · Aromatico · Effervescente',
    color: '#f4731a',
    wave: '#69bb42',
    ingredients: ['Sciroppo lychee', 'Yuzu', 'Vermouth extra dry', 'Gin', 'Top soda', 'Foglia di menta'],
  },
  {
    id: 'yuzu',
    name: 'Yuzu Highball',
    price: 8,
    notes: 'Essenziale · Agrumato · Rinfrescante',
    color: '#6acdcc',
    wave: '#71bf36',
    ingredients: ['Whisky', 'Yuzu', 'Top ginger ale', 'Peel di limone'],
  },
  {
    id: 'pumpkin',
    name: 'Patron Pumpkin Spice',
    printName: 'Pumpkin Spice-Rita',
    price: 10,
    notes: 'Speziato · Agrumato · Avvolgente',
    color: '#a1d72b',
    wave: '#76bcf2',
    ingredients: ['Tequila blanco', 'Sciroppo pumpkin spice', 'Lime', 'Marmellata di arance', 'Albume', 'Spolverata di cannella'],
    allergens: true,
  },
  {
    id: 'tropicale',
    name: 'Tropic-Ale',
    price: 8,
    notes: 'Tropicale · Fruttato · Dissetante',
    color: '#5dc233',
    wave: '#cfb221',
    ingredients: ['Ginger ale', 'Passion fruit', 'Ananas', 'Yuzu', 'Fetta d’arancia', 'Foglia di menta'],
    zero: true,
  },
];

const cards = document.querySelector('#cards');
const filters = [...document.querySelectorAll('[data-filter]')];
const filterStatus = document.querySelector('#filter-status');
const dialog = document.querySelector('#drink-dialog');
const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
let returnFocus;

function printSeal(drink) {
  if (drink.zero) {
    return '<span class="seal"><img src="assets/print-alcohol-free.svg" width="83" height="83" alt=""><span>Analcolico</span></span>';
  }
  if (drink.allergens) {
    return '<span class="seal"><img src="assets/print-allergens.svg" width="69" height="68" alt=""><span>Contiene uova</span></span>';
  }
  return '';
}

function openDrink(drink, trigger) {
  returnFocus = trigger;
  dialog.innerHTML = `
    <form class="dialog-close" method="dialog"><button class="close" aria-label="Chiudi scheda" autofocus>×</button></form>
    <div class="dialog-scroll">
      <div class="dialog-layout">
        <div class="dialog-image" style="--drink-color: ${drink.color}; --drink-wave: ${drink.wave}">
          <img src="assets/${drink.id}.webp" alt="">
        </div>
        <div class="dialog-info">
          <h2 id="drink-name">${drink.name}</h2>
          <div class="dialog-profile">
            <p class="notes">${drink.notes}</p>
            <span class="price-tag"><span class="visually-hidden">Prezzo </span>${euro.format(drink.price)}</span>
          </div>
          <h3>Ingredienti</h3>
          <ul>${drink.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}</ul>
          ${printSeal(drink)}
          <details class="original">
            <summary>Vedi la scheda originale</summary>
            <img width="714" height="1012" alt="Scheda stampata di ${drink.printName ?? drink.name}">
          </details>
        </div>
      </div>
    </div>`;
  const original = dialog.querySelector('.original');
  const poster = original.querySelector('img');
  original.addEventListener('toggle', () => {
    if (original.open && !poster.hasAttribute('src')) {
      poster.src = `assets/${drink.id}-poster.webp`;
    }
  });
  dialog.showModal();
}

for (const drink of drinks) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'card';
  button.dataset.category = drink.zero ? 'zero' : 'cocktail';
  button.style.setProperty('--drink-color', drink.color);
  button.style.setProperty('--drink-wave', drink.wave);
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-label', `Ingredienti di ${drink.name}`);
  button.setAttribute('aria-describedby', `prezzo-${drink.id} profilo-${drink.id}`);
  button.innerHTML = `
    <span class="card-image">
      <img class="drink-photo" src="assets/${drink.id}-thumb.webp" alt="" loading="lazy" decoding="async">
      <span class="card-ornament" aria-hidden="true"></span>
    </span>
    <span class="card-name">
      <span class="card-name-text">${drink.name}</span>
      <span class="price-tag" id="prezzo-${drink.id}"><span class="visually-hidden">Prezzo </span>${euro.format(drink.price)}</span>
    </span>
    <span class="card-info">
      <span class="card-profile" id="profilo-${drink.id}">
        <span class="card-notes">${drink.notes}</span>
        ${printSeal(drink)}
      </span>
      <span class="card-action" aria-hidden="true">Ingredienti <span class="card-arrow"><span class="arrow up-right"></span></span></span>
    </span>
  `;
  button.addEventListener('click', () => openDrink(drink, button));
  cards.append(button);
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    let visibleDrinks = 0;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
    [...cards.children].forEach(card => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
      if (!card.hidden) visibleDrinks += 1;
    });
    filterStatus.textContent = visibleDrinks === 1 ? '1 drink visualizzato' : `${visibleDrinks} drink visualizzati`;
  });
}
document.querySelector('.filters').hidden = false;

dialog.addEventListener('close', () => returnFocus?.focus());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
