const stores = [
    "Walmart",
    "Target",
    "Costco",
    "Kroger",
    "Safeway",
    "Whole Foods",
    "Trader Joe's",
    "ALDI",
    "Best Buy",
    "7-Eleven",
    "Walgreens",
    "CVS",
    "IKEA",
    "Home Depot",
    "Lidl"
  ];

  const items = [
    { name: "Whole Milk (1L)", price: 2.49 },
    { name: "Bread (loaf)", price: 1.99 },
    { name: "Large Eggs (dozen)", price: 3.29 },
    { name: "Butter (salted, 1 lb)", price: 4.59 },
    { name: "Cheddar Cheese (8 oz)", price: 3.99 },
    { name: "Chicken Breast (1 lb)", price: 5.49 },
    { name: "Ground Beef (1 lb)", price: 4.99 },
    { name: "Salmon Fillet (per lb)", price: 9.99 },
    { name: "White Rice (2 lb)", price: 2.89 },
    { name: "Pasta (16 oz)", price: 1.29 },
    { name: "Olive Oil (500ml)", price: 6.49 },
    { name: "Tomato Sauce (24 oz)", price: 1.79 },
    { name: "Cereal (box)", price: 3.59 },
    { name: "Greek Yogurt (single)", price: 1.19 },
    { name: "Apples (per lb)", price: 1.49 },
    { name: "Bananas (per lb)", price: 0.59 },
    { name: "Oranges (per lb)", price: 1.29 },
    { name: "Grapes (per lb)", price: 2.19 },
    { name: "Strawberries (pint)", price: 2.99 },
    { name: "Romaine Lettuce", price: 1.39 },
    { name: "Baby Spinach (bag)", price: 2.49 },
    { name: "Russet Potatoes (5 lb)", price: 3.99 },
    { name: "Carrots (1 lb)", price: 0.99 },
    { name: "Yellow Onions (per lb)", price: 0.89 },
    { name: "Garlic (head)", price: 0.49 },
    { name: "Ground Coffee (12 oz)", price: 7.49 },
    { name: "Black Tea (box)", price: 3.29 },
    { name: "Granulated Sugar (4 lb)", price: 2.79 },
    { name: "All-purpose Flour (5 lb)", price: 2.99 },
    { name: "Kosher Salt (box)", price: 1.59 },
    { name: "Black Pepper (ground)", price: 3.19 },
    { name: "Chocolate Bar", price: 1.49 },
    { name: "Cookies (pack)", price: 2.99 },
    { name: "Ice Cream (pint)", price: 4.49 },
    { name: "Frozen Pizza", price: 5.29 },
    { name: "Tofu (14 oz)", price: 2.29 },
    { name: "Canned Beans", price: 0.99 },
    { name: "Canned Tuna", price: 1.19 },
    { name: "Granola Bars (box)", price: 3.49 },
    { name: "Peanut Butter (16 oz)", price: 2.79 },
    { name: "Jam / Jelly (16 oz)", price: 2.49 },
    { name: "Tortillas (pack)", price: 2.29 },
    { name: "Tortilla Chips", price: 2.99 },
    { name: "Salsa (jar)", price: 2.79 },
    { name: "Soda (12-pack)", price: 5.99 },
    { name: "Bottled Water (6-pack)", price: 2.49 },
    { name: "Beer (6-pack)", price: 8.99 },
    { name: "Red Wine (bottle)", price: 12.99 },
    { name: "AA Batteries (4-pack)", price: 4.99 },
    { name: "Toilet Paper (12-roll)", price: 9.49 },
    { name: "Paper Towels (roll)", price: 2.99 },
    { name: "Dish Soap", price: 2.49 },
    { name: "Laundry Detergent", price: 10.99 },
    { name: "Shampoo", price: 4.99 },
    { name: "Toothpaste", price: 2.99 },
    { name: "Razor Blades (pack)", price: 7.99 }
  ];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatCurrency(n) {
    return "$" + n.toFixed(2);
  }

  function generate() {
    const store = stores[randInt(0, stores.length - 1)];
    const maxItems = Math.min(12, items.length);
    const count = randInt(1, maxItems);
    const picked = shuffleArray(items).slice(0, count);

    const itemsBought = picked.map(i => ({ name: i.name, price: i.price }));
    const total = itemsBought.reduce((s, it) => s + it.price, 0);

    const receipt = {
      store,
      items: itemsBought,
      total: Math.round((total + Number.EPSILON) * 100) / 100
    };

    // render to #output if present
    const out = document.getElementById("output");
    if (out) {
      const lines = [
        `Store: ${receipt.store}`,
        "",
        "Items:"
      ].concat(
        receipt.items.map(it => `• ${it.name} — ${formatCurrency(it.price)}`)
      ).concat([
        "",
        `Total: ${formatCurrency(receipt.total)}`
      ]);
      out.textContent = lines.join("\n");
    }

    return receipt;
  }