const products = [
  {
    id: 1,
    name: "Refined Palm Oil (2L)",
    price: 16.50,
    category: "Food",
    icon: "🫙",
    tag: "Family favourite",
    image: "./images/palm-oil.webp"
  },
  {
    id: 2,
    name: "Ankara Fabric (6 yards)",
    price: 35.00,
    category: "Fabric",
    icon: "🧵",
    tag: "Made to brighten",
    image: "./images/ankara-fabric.webp"
  },
  {
    id: 3,
    name: "Shea Butter (500g)",
    price: 15.50,
    category: "Beauty",
    icon: "🧴",
    tag: "A little self-care",
    image: "./images/shea-butter.webp"
  },
  {
    id: 4,
    name: "Egusi Seeds (1lb)",
    price: 9.99,
    category: "Food",
    icon: "🌰",
    tag: "From our roots",
    image: "./images/egusi-seeds.jpg"
  },
  {
    id: 5,
    name: "McCormick Curry Powder (1.75 oz)",
    price: 7.99,
    category: "Food",
    icon: "🌶️",
    tag: "Kitchen classic",
    image: "./images/curry-powder.png"
  }
];

// Product name -> picture. Photos named p-*.jpg/png come from Wikimedia Commons;
// see credits.html for each photo's author and license.
const productImages = {
  "White garri": "./images/ijebu-garri.jpg",
  "Yellow garri": "./images/yellow-garri.jpg",
  "Fufu flour": "./images/fufu-flour.png",
  "Pounded yam flour": "./images/pounded-yam-flour.png",
  "Amala flour (yam)": "./images/amala-flour-yam.png",
  "Amala flour (cassava)": "./images/amala-flour-cassava.png",
  "Amala flour (plantain)": "./images/amala-flour-plantain.png",
  "Semolina": "./images/semolina-flour.png",
  "Cornmeal": "./images/cornmeal.avif",
  "Pap/ogi": "./images/pap-ogi.png",
  "Suya spice (yaji)": "./images/suya-spice-yaji.png",
  "Coconut oil": "./images/coconut-oil.png",
  "Pepper sauce": "./images/pepper-sauce.png",
  "Tomato paste": "./images/tomato-paste.png",
  "Yam": "./images/yam.png",
  "Snails": "./images/snails.png",
  "Plantain": "./images/plantain.png",
  "Onions": "./images/onions.png",
  "Thyme": "./images/thyme.jpg",
  "Crayfish (ground and whole)": "./images/crayfish.jpg",
  "Smoked fish": "./images/smoked-fish.jpg",
  "Curry powder": "./images/curry-powder.png",
  "Red palm oil": "./images/palm-oil.webp",
  "Cooking-grade shea butter": "./images/shea-butter.webp",
  "Raw shea butter": "./images/shea-butter.webp",
  "Egusi (melon seeds)": "./images/egusi-seeds.jpg",
  "Ankara/wax print": "./images/ankara-fabric.webp",
  "Millet": "./images/p-millet.jpg",
  "Sorghum": "./images/p-sorghum.jpg",
  "Ofada rice": "./images/p-ofada-rice.jpg",
  "Parboiled rice": "./images/p-parboiled-rice.jpg",
  "Black-eyed peas": "./images/p-black-eyed-peas.jpg",
  "Brown beans": "./images/p-brown-beans.jpg",
  "Cowpeas": "./images/p-cowpeas.jpg",
  "Dried cassava": "./images/p-dried-cassava.jpg",
  "Tapioca": "./images/p-tapioca.jpg",
  "Cassava leaves": "./images/p-cassava-leaves.jpg",
  "Plantain chips": "./images/p-plantain-chips.jpg",
  "Plantain flour": "./images/p-plantain-flour.jpg",
  "Groundnut oil": "./images/p-groundnut-oil.jpg",
  "Shito": "./images/p-shito.jpg",
  "Harissa": "./images/p-harissa.jpg",
  "Dawadawa/iru (locust beans)": "./images/p-dawadawa-iru-locust-beans.jpg",
  "Ogiri": "./images/p-ogiri.jpg",
  "Ogbono": "./images/p-ogbono.jpg",
  "Ogbono (wild mango seeds)": "./images/p-ogbono-wild-mango-seeds.jpg",
  "Okra (fresh, dried, frozen)": "./images/p-okra-fresh-dried-frozen.jpg",
  "Ugu (pumpkin leaves)": "./images/p-ugu-pumpkin-leaves.jpg",
  "Bitter leaf": "./images/p-bitter-leaf.jpg",
  "Spinach (efo)": "./images/p-spinach-efo.jpg",
  "Moringa": "./images/p-moringa.jpg",
  "Scent leaf": "./images/p-scent-leaf.jpg",
  "Dried fish": "./images/p-dried-fish.jpg",
  "Palm nut cream": "./images/p-palm-nut-cream.jpg",
  "Banga concentrate": "./images/p-banga-concentrate.jpg",
  "Goat meat": "./images/p-goat-meat.jpg",
  "Oxtail": "./images/p-oxtail.jpg",
  "Tripe (shaki)": "./images/p-tripe-shaki.jpg",
  "Cow skin (ponmo)": "./images/p-cow-skin-ponmo.jpg",
  "Turkey": "./images/p-turkey.jpg",
  "Smoked turkey": "./images/p-smoked-turkey.jpg",
  "Tilapia": "./images/p-tilapia.jpg",
  "Croaker": "./images/p-croaker.jpg",
  "Catfish": "./images/p-catfish.jpg",
  "Mackerel (titus)": "./images/p-mackerel-titus.jpg",
  "Frozen yam": "./images/p-frozen-yam.jpg",
  "Cassava": "./images/p-cassava.jpg",
  "Okra": "./images/p-okra.jpg",
  "Jollof mixes": "./images/p-jollof-mixes.jpg",
  "Cocoyam": "./images/p-cocoyam.jpg",
  "Sweet potato": "./images/p-sweet-potato.jpg",
  "Scotch bonnet peppers": "./images/p-scotch-bonnet-peppers.jpg",
  "Habanero peppers": "./images/p-habanero-peppers.jpg",
  "Ginger": "./images/p-ginger.jpg",
  "Garlic": "./images/p-garlic.jpg",
  "Garden eggs": "./images/p-garden-eggs.jpg",
  "Bitter kola": "./images/p-bitter-kola.jpg",
  "Kola nut": "./images/p-kola-nut.jpg",
  "African pear (ube)": "./images/p-african-pear-ube.jpg",
  "African star apple (agbalumo)": "./images/p-african-star-apple-agbalumo.jpg",
  "Uziza": "./images/p-uziza.jpg",
  "Uda": "./images/p-uda.jpg",
  "Ehuru (calabash nutmeg)": "./images/p-ehuru-calabash-nutmeg.jpg",
  "Cloves": "./images/p-cloves.jpg",
  "Cinnamon": "./images/p-cinnamon.jpg",
  "Dried hibiscus (zobo/sobolo)": "./images/p-dried-hibiscus-zobo-sobolo.jpg",
  "Ginger powder": "./images/p-ginger-powder.jpg",
  "Berbere": "./images/p-berbere.jpg",
  "Ras el hanout": "./images/p-ras-el-hanout.jpg",
  "Other regional blends": "./images/p-other-regional-blends.jpg",
  "Chin chin": "./images/p-chin-chin.jpg",
  "Puff puff mix": "./images/p-puff-puff-mix.jpg",
  "Kuli-kuli": "./images/p-kuli-kuli.jpg",
  "Groundnut (peanut) brittle": "./images/p-groundnut-peanut-brittle.jpg",
  "Biscuits": "./images/p-biscuits.jpg",
  "Cookies": "./images/p-cookies.jpg",
  "Gala sausage rolls": "./images/p-gala-sausage-rolls.jpg",
  "Meat pies": "./images/p-meat-pies.jpg",
  "Tiger nuts": "./images/p-tiger-nuts.jpg",
  "Coconut candy": "./images/p-coconut-candy.jpg",
  "Bonbon": "./images/p-bonbon.jpg",
  "Roses": "./images/p-roses.jpg",
  "Malta Guinness": "./images/p-malta-guinness.jpg",
  "Ribena": "./images/p-ribena.jpg",
  "Fanta": "./images/p-fanta.jpg",
  "Zobo (hibiscus) drink": "./images/p-zobo-hibiscus-drink.jpg",
  "Tiger nut milk (kunu, kunun aya)": "./images/p-tiger-nut-milk-kunu-kunun-aya.jpg",
  "Non-alcoholic palm wine": "./images/p-non-alcoholic-palm-wine.jpg",
  "Milo": "./images/p-milo.jpg",
  "Ovaltine": "./images/p-ovaltine.jpg",
  "Bournvita": "./images/p-bournvita.jpg",
  "Nescafé": "./images/p-nescaf.jpg",
  "Lipton": "./images/p-lipton.jpg",
  "Ghana teas": "./images/p-ghana-teas.jpg",
  "Evaporated milk (Peak, Carnation)": "./images/p-evaporated-milk-peak-carnation.jpg",
  "Powdered milk": "./images/p-powdered-milk.jpg",
  "African black soap": "./images/p-african-black-soap.jpg",
  "Cocoa butter": "./images/p-cocoa-butter.jpg",
  "Relaxers": "./images/p-relaxers.jpg",
  "Braiding hair": "./images/p-braiding-hair.jpg",
  "Hair extensions": "./images/p-hair-extensions.jpg",
  "Wigs": "./images/p-wigs.jpg",
  "Gele": "./images/p-gele.jpg",
  "Lux": "./images/p-lux.jpg",
  "Dudu-Osun": "./images/p-dudu-osun.jpg",
  "Nubian Heritage": "./images/p-nubian-heritage.jpg",
  "Other regional skin-care brands": "./images/p-other-regional-skin-care-brands.jpg",
  "Fragrance oils": "./images/p-fragrance-oils.jpg",
  "Incense (e.g., attar, ọdẹ)": "./images/p-incense-e-g-attar-d.jpg",
  "Kente": "./images/p-kente.jpg",
  "Aso-oke": "./images/p-aso-oke.jpg",
  "Adire": "./images/p-adire.jpg",
  "Dashiki fabric": "./images/p-dashiki-fabric.jpg",
  "Agbada": "./images/p-agbada.jpg",
  "Kaftans": "./images/p-kaftans.jpg",
  "Boubous": "./images/p-boubous.jpg",
  "Dresses": "./images/p-dresses.jpg",
  "Men’s shirts": "./images/p-mens-shirts.jpg",
  "Headwraps (gele)": "./images/p-headwraps-gele.jpg",
  "Beaded jewelry": "./images/p-beaded-jewelry.jpg",
  "Mortar": "./images/p-mortar.jpg",
  "Pestle": "./images/p-pestle.jpg",
  "Wooden spoons": "./images/p-wooden-spoons.jpg",
  "Calabash bowls": "./images/p-calabash-bowls.jpg",
  "Hand-carved wooden items": "./images/p-hand-carved-wooden-items.jpg",
  "Fufu pots": "./images/p-fufu-pots.jpg",
  "Woven baskets": "./images/p-woven-baskets.jpg",
  "Mats": "./images/p-mats.jpg",
  "Brooms": "./images/p-brooms.jpg",
  "Cooking stones": "./images/p-cooking-stones.jpg",
  "Herbal teas": "./images/p-herbal-teas.jpg",
  "Moringa powder": "./images/p-moringa-powder.jpg",
  "Ginger teas": "./images/p-ginger-teas.jpg",
  "Traditional remedies": "./images/p-traditional-remedies.jpg",
  "Natural supplements": "./images/p-natural-supplements.jpg",
  "Art": "./images/p-art.jpg",
  "Masks": "./images/p-masks.jpg",
  "Carvings": "./images/p-carvings.jpg",
  "Drums": "./images/p-drums.jpg",
  "Books": "./images/p-books.jpg",
  "Music": "./images/p-music.jpg",
  "Nollywood movies": "./images/p-nollywood-movies.jpg",
  "Greeting cards": "./images/p-greeting-cards.jpg",
  "Gifts for weddings": "./images/p-gifts-for-weddings.jpg",
  "Naming ceremonies": "./images/p-naming-ceremonies.jpg",
  "Holidays": "./images/p-holidays.jpg",
  "Stockfish": "./images/p-stockfish.jpg",
  "Grains of paradise (alligator pepper)": "./images/p-grains-of-paradise-alligator-pepper.jpg",
  "Edge control": "./images/p-edge-control.jpg",
  "Head ties": "./images/p-head-ties.jpg",
  "Bags": "./images/p-bags.jpg",
  "Leather goods": "./images/p-leather-goods.jpg",
  "Aluminum pots": "./images/p-aluminum-pots.jpg",
  "George fabric": "./images/p-george-fabric.jpg",
  "Mortar for pounding yam": "./images/p-mortar.jpg",
};

const aislesSection = document.getElementById("aisles");
const inStoreOnlyItems = [];
let aisleProductId = 0;

function splitListedItems(text) {
  const cleanText = text.split(";")[0].trim()
    .replace(/^scotch bonnet and habanero peppers/i, "Scotch bonnet peppers, Habanero peppers")
    .replace(/plantain chips and flour/i, "Plantain chips, Plantain flour");

  if (/^garri \(white and yellow\)$/i.test(cleanText)) {
    return ["White garri", "Yellow garri"];
  }
  if (/^fufu flour, pounded yam flour, amala \(yam, cassava, and plantain flour\)$/i.test(cleanText)) {
    return ["Fufu flour", "Pounded yam flour", "Amala flour (yam)", "Amala flour (cassava)", "Amala flour (plantain)"];
  }
  if (/^rice \(ofada, parboiled\), beans \(black-eyed peas, brown beans\), cowpeas$/i.test(cleanText)) {
    return ["Ofada rice", "Parboiled rice", "Black-eyed peas", "Brown beans", "Cowpeas"];
  }

  const items = [];
  let start = 0;
  let parentheses = 0;

  for (let index = 0; index < cleanText.length; index += 1) {
    if (cleanText[index] === "(") parentheses += 1;
    if (cleanText[index] === ")") parentheses -= 1;
    if (parentheses > 0) continue;

    const conjunction = cleanText.slice(index).match(/^\s+and\s+/i);
    if (cleanText[index] === "," || conjunction) {
      const item = cleanText.slice(start, index).trim();
      if (item) items.push(item);
      index += conjunction ? conjunction[0].length - 1 : 0;
      start = index + 1;
    }
  }

  const lastItem = cleanText.slice(start).trim();
  if (lastItem) items.push(lastItem);
  return items.map(function (item) {
    return item.charAt(0).toUpperCase() + item.slice(1);
  });
}

const aisleProducts = Array.from(aislesSection.querySelectorAll(".aisle-card")).flatMap(function (card) {
  const aisleCategory = card.querySelector("h3").textContent.trim();
  const illustration = card.querySelector(".aisle-illustration");
  const aisleId = Array.from(illustration.classList).find(function (className) {
    return className !== "aisle-illustration";
  });
  const icon = illustration.querySelector("span").textContent;
  const category = /fabric/i.test(aisleCategory)
    ? "Fabric"
    : /beauty/i.test(aisleCategory)
      ? "Beauty"
      : /food|oil|soup|meat|produce|spice|snack|beverage/i.test(aisleCategory)
        ? "Food"
        : "More";

  return Array.from(card.querySelectorAll("li")).reduce(function (items, item) {
    const text = item.textContent.trim();
    const match = text.match(/\s+—\s+(from \$[\d.]+(?:\/[a-z]+)?|service rates vary)\s*$/i);
    if (!match) {
      inStoreOnlyItems.push(text);
      return items;
    }
    if (match[1].toLowerCase() === "service rates vary") {
      inStoreOnlyItems.push(text);
      return items;
    }

    const priceMatch = match[1].match(/\$([\d.]+)/);
    const priceUnit = match[1].match(/(\/[a-z]+)$/i);
    splitListedItems(text.slice(0, match.index)).forEach(function (name, index) {
      items.push({
        id: `aisle-${aisleProductId++}`,
        name,
        price: priceMatch ? Number((Number(priceMatch[1]) + index * 0.5).toFixed(2)) : 0,
        priceUnit: priceUnit ? priceUnit[1] : "",
        category,
        aisleCategory,
        aisleId,
        icon,
        image: productImages[name]
      });
    });
    return items;
  }, []);
});
products.push(...aisleProducts);
aislesSection.remove();

const list = document.getElementById("product-list");
const search = document.getElementById("product-search");
const filters = document.querySelectorAll("[data-filter]");
const resultCount = document.getElementById("result-count");
const emptyState = document.getElementById("empty-state");
const catalogNote = document.getElementById("catalog-note");
const basketCount = document.getElementById("basket-count");
const basketLink = document.querySelector(".basket-link");
const basketMessage = document.getElementById("basket-message");
let activeCategory = "All";
let basketItems = 0;
let messageTimeout;

function renderProducts() {
  const query = search.value.trim().toLowerCase();
  const visibleProducts = products.filter(function (product) {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category} ${product.aisleCategory || ""}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  list.replaceChildren();
  visibleProducts.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";

    const visual = document.createElement("div");
    visual.className = `product-visual ${product.category.toLowerCase()}`;
    if (product.aisleId) {
      visual.classList.add("illustrated-product", product.aisleId);
    }

    if (product.tag) {
      const tag = document.createElement("span");
      tag.className = "product-tag";
      tag.textContent = product.tag;
      visual.append(tag);
    }

    if (product.image) {
      const image = document.createElement("img");
      image.className = "product-image";
      image.src = product.image;
      image.alt = `${product.name} product image`;
      image.loading = "lazy";
      visual.append(image);
    }
    if (product.icon && !product.image) {
      const icon = document.createElement("span");
      icon.className = "product-icon";
      icon.textContent = product.icon;
      icon.setAttribute("aria-hidden", "true");
      visual.append(icon);
    }

    const details = document.createElement("div");
    details.className = "product-details";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.aisleCategory || (product.category === "Food" ? "Pantry goods" : product.category);

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = `$${product.price.toFixed(2)}${product.priceUnit || ""}`;

    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.type = "button";
    addButton.textContent = "Add to basket +";
    addButton.setAttribute("aria-label", `Add ${product.name} to basket`);
    addButton.addEventListener("click", function () {
      basketItems += 1;
      basketCount.textContent = basketItems;
      basketLink.setAttribute("aria-label", `Basket, ${basketItems} ${basketItems === 1 ? "item" : "items"}`);
      basketMessage.textContent = `${product.name} added to your basket`;
      basketMessage.classList.add("is-visible");
      window.clearTimeout(messageTimeout);
      messageTimeout = window.setTimeout(function () {
        basketMessage.classList.remove("is-visible");
      }, 2200);
    });

    bottom.append(price, addButton);
    details.append(category, name, bottom);
    card.append(visual, details);
    list.append(card);
  });

  resultCount.textContent = `Showing ${visibleProducts.length} ${visibleProducts.length === 1 ? "little treasure" : "little treasures"}`;
  emptyState.hidden = visibleProducts.length > 0;
  list.hidden = visibleProducts.length === 0;
}

document.querySelector('[data-filter="All"] span').textContent = String(products.length).padStart(2, "0");
catalogNote.textContent = [
  "Sample prices are editable placeholders; update them to your actual prices.",
  inStoreOnlyItems.length
    ? `${inStoreOnlyItems.join(" ")} These services are available in store only.`
    : ""
].filter(Boolean).join(" ");
catalogNote.hidden = false;

filters.forEach(function (button) {
  button.addEventListener("click", function () {
    activeCategory = button.dataset.filter;
    filters.forEach(function (filter) {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    renderProducts();
  });
});

document.querySelectorAll("[data-category-link]").forEach(function (link) {
  link.addEventListener("click", function () {
    const category = link.dataset.categoryLink;
    const filter = document.querySelector(`[data-filter="${category}"]`);
    if (filter) filter.click();
  });
});

search.addEventListener("input", renderProducts);
renderProducts();

const tiltEnabled = window.matchMedia("(hover: hover) and (pointer: fine)").matches
  && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (tiltEnabled) {
  list.addEventListener("pointermove", function (event) {
    const card = event.target.closest(".product-card");
    if (!card) return;

    const rect = card.getBoundingClientRect();
    if (rect.width && rect.height) {
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 7;
      const rotateX = (0.5 - y) * 7;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(7px)`;
    }
  });

  list.addEventListener("pointerout", function (event) {
    const card = event.target.closest(".product-card");
    if (card && !card.contains(event.relatedTarget)) {
      card.style.transform = "";
    }
  });

  const hero = document.querySelector(".hero");
  hero.addEventListener("pointermove", function (event) {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    hero.style.transform = `rotateX(${y * -2}deg) rotateY(${x * 2}deg)`;
  });

  hero.addEventListener("pointerleave", function () {
    hero.style.transform = "";
  });
}