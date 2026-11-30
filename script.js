/* =========================================================
   CampusBites — Simple Vanilla JavaScript
   Easy-to-read code using basic variables, arrays, loops,
   if/else statements, and simple DOM updates.
   ========================================================= */

// 1. REAL LPU PURE-VEG OUTLETS & MENU DATA
var STALLS = [
  {
    id: 's1', name: 'N.K Food Court', location: 'Block 56, Behind BH-6', category: 'North Indian',
    priceForTwo: 170, hours: '9:00 AM - 10:30 PM', status: 'Open', trending: true,
    image: IMAGES.nk,
    description: 'Popular student-budget hub behind BH-6 famous for Veg Thalis, Paneer Lababdar, and Amritsari Kulcha.',
    menu: [
      { id: 'm1', name: 'Paneer Lababdar & Garlic Naan', price: 130 },
      { id: 'm2', name: 'N.K Special Veg Thali', price: 85 },
      { id: 'm3', name: 'Amritsari Naan & Chole', price: 75 },
      { id: 'm4', name: 'Punjabi Samosa & Lassi', price: 50 }
    ]
  },
  {
    id: 's2', name: 'Kitchen Ette', location: 'Food Court, Near Block 41', category: 'Snacks',
    priceForTwo: 120, hours: '9:00 AM - 10:00 PM', status: 'Open', trending: true,
    image: IMAGES.kitchen,
    description: 'Shaded Block 41 food court hangout loved for hot stuffed parathas, sarson da saag, and masala chai.',
    menu: [
      { id: 'm5', name: 'Aloo Onion Paratha Combo', price: 55 },
      { id: 'm6', name: 'Makki Roti & Sarson Saag', price: 90 },
      { id: 'm7', name: 'Kitchen Ette Full Thali', price: 80 },
      { id: 'm8', name: 'Adrak Chai & Samosa', price: 30 }
    ]
  },
  {
    id: 's3', name: 'Momos Villa', location: 'Hostel Food Street (BH-2 to BH-6)', category: 'Chinese',
    priceForTwo: 150, hours: '11:00 AM - 10:30 PM', status: 'Open', trending: false,
    image: IMAGES.momos,
    description: 'Steamed paneer momos with spicy red chutney, smoky hakka noodles, and crispy chilli paneer.',
    menu: [
      { id: 'm9', name: 'Steamed Paneer Momos (8 pcs)', price: 70 },
      { id: 'm10', name: 'Veg Hakka Noodles', price: 80 },
      { id: 'm11', name: 'Honey Chilli Paneer', price: 110 }
    ]
  },
  {
    id: 's4', name: 'Dosa Plaza', location: 'Uni Centre, Block 15', category: 'South Indian',
    priceForTwo: 170, hours: '8:30 AM - 9:30 PM', status: 'Open', trending: false,
    image: IMAGES.dosa,
    description: 'Iconic Uni Centre outlet serving crisp ghee masala dosas, idli-vada combos, and filter coffee.',
    menu: [
      { id: 'm12', name: 'Classic Ghee Masala Dosa', price: 90 },
      { id: 'm13', name: 'Mysore Cheese Paneer Dosa', price: 120 },
      { id: 'm14', name: 'Idli & Medu Vada Set', price: 65 },
      { id: 'm15', name: 'South Indian Filter Coffee', price: 35 }
    ]
  },
  {
    id: 's5', name: 'Oven Express', location: 'Uni Mall, Opp. HDFC Bank', category: 'Fast Food',
    priceForTwo: 260, hours: '10:30 AM - 11:00 PM', status: 'Open', trending: true,
    image: IMAGES.oven,
    description: 'Popular Uni Mall cafe known for Cheese Garlic Bread, Margherita Pizza, Masala Fries, and Cold Coffee.',
    menu: [
      { id: 'm16', name: 'Cheese Garlic Bread', price: 110 },
      { id: 'm17', name: 'Margherita Pizza', price: 170 },
      { id: 'm18', name: 'Masala Fries', price: 90 },
      { id: 'm19', name: 'Cold Coffee Crusher', price: 110 }
    ]
  },
  {
    id: 's6', name: 'Protein House', location: 'Block 41 & BH-1 Market', category: 'Snacks',
    priceForTwo: 200, hours: '7:00 AM - 11:00 PM', status: 'Open', trending: false,
    image: IMAGES.protein,
    description: 'Clean-eating campus kitchen for gym-goers serving high-protein paneer bowls and grilled sandwiches.',
    menu: [
      { id: 'm20', name: 'High-Protein Paneer Bowl', price: 130 },
      { id: 'm21', name: 'Grilled Paneer Toast', price: 80 },
      { id: 'm22', name: 'Fresh Veggie Salad Bowl', price: 110 }
    ]
  },
  {
    id: 's7', name: 'Lovely Bake Studio', location: 'Block 41, Facing Indoor Stadium', category: 'Beverages',
    priceForTwo: 180, hours: '8:30 AM - 9:30 PM', status: 'Open', trending: false,
    image: IMAGES.bake,
    description: 'Campus bakery and coffee bar famous for Irish Frappe, walnut brownies, and warm Badam Jamun.',
    menu: [
      { id: 'm23', name: 'Chilled Irish Frappe', price: 95 },
      { id: 'm24', name: 'Chocolate Walnut Brownie', price: 75 },
      { id: 'm25', name: 'Signature Badam Jamun', price: 45 }
    ]
  },
  {
    id: 's8', name: 'Lovely Sweets', location: 'Uni Mall, Ground Floor', category: 'Desserts',
    priceForTwo: 130, hours: '9:00 AM - 10:00 PM', status: 'Open', trending: false,
    image: IMAGES.sweets,
    description: 'Classic mithai shop inside Uni Mall loved for Kesar Rasmalai, Pyaz Kachori, and hot Gulab Jamun.',
    menu: [
      { id: 'm26', name: 'Kesar Rasmalai (2 pcs)', price: 70 },
      { id: 'm27', name: 'Crispy Pyaz Kachori', price: 35 },
      { id: 'm28', name: 'Hot Gulab Jamun (2 pcs)', price: 50 }
    ]
  },
  {
    id: 's9', name: 'Nand Juice Corner', location: 'BH-2 Playground, Behind BH-2', category: 'Beverages',
    priceForTwo: 90, hours: '7:00 AM - 11:30 PM', status: 'Open', trending: true,
    image: IMAGES.juice,
    description: 'Famous hostel-zone juice bar serving fresh Anar Mix Juice, Mosambi Juice, and chilled Mango Shakes.',
    menu: [
      { id: 'm29', name: 'Fresh Anar Mix Juice', price: 55 },
      { id: 'm30', name: 'Chilled Mango Shake', price: 45 },
      { id: 'm31', name: 'Fresh Mosambi Juice', price: 35 }
    ]
  },
  {
    id: 's10', name: "Domino's Pizza", location: 'Uni Mall, Ground Floor', category: 'Fast Food',
    priceForTwo: 300, hours: '11:00 AM - 11:00 PM', status: 'Open', trending: false,
    image: IMAGES.oven,
    description: '100% pure-veg Domino\'s outlet inside Uni Mall for Margherita, Peppy Paneer, and Garlic Breadsticks.',
    menu: [
      { id: 'm32', name: 'Margherita Pizza (Reg)', price: 109 },
      { id: 'm33', name: 'Peppy Paneer Pizza (Reg)', price: 239 },
      { id: 'm34', name: 'Stuffed Garlic Breadsticks', price: 149 }
    ]
  },
  {
    id: 's11', name: 'Café Coffee Day (CCD)', location: 'Block 15A, Near Bank of India', category: 'Beverages',
    priceForTwo: 240, hours: '8:30 AM - 8:00 PM', status: 'Open', trending: false,
    image: IMAGES.bake,
    description: 'Quiet AC coffee lounge near Block 15A popular for Classic Frappe, Cappuccino, and study sessions.',
    menu: [
      { id: 'm35', name: 'Classic Café Frappe', price: 145 },
      { id: 'm36', name: 'Hot Cappuccino', price: 115 },
      { id: 'm37', name: 'Tandoori Paneer Puff', price: 75 }
    ]
  },
  {
    id: 's12', name: 'The Belgian Waffle Co.', location: 'Uni Mall, First Floor', category: 'Desserts',
    priceForTwo: 250, hours: '11:00 AM - 10:30 PM', status: 'Open', trending: false,
    image: IMAGES.sweets,
    description: 'Crisp freshly baked wafflewiches inside Uni Mall including Triple Chocolate and Naked Nutella.',
    menu: [
      { id: 'm38', name: 'Triple Chocolate Waffle', price: 155 },
      { id: 'm39', name: 'Naked Nutella Waffle', price: 165 },
      { id: 'm40', name: 'Belgian Chocolate Shake', price: 130 }
    ]
  },
  {
    id: 's13', name: 'Kathi Junction', location: 'Uni Mall & Academic Strip', category: 'Snacks',
    priceForTwo: 170, hours: '10:00 AM - 10:30 PM', status: 'Open', trending: false,
    image: IMAGES.nk,
    description: 'Quick grab-and-go lachha paratha rolls stuffed with smoky paneer tikka and mint chutney.',
    menu: [
      { id: 'm41', name: 'Paneer Tikka Kathi Roll', price: 95 },
      { id: 'm42', name: 'Double Paneer Cheese Roll', price: 120 },
      { id: 'm43', name: 'Aloo Masala Kathi Roll', price: 65 }
    ]
  },
  {
    id: 's14', name: 'Chicago Pizza', location: 'Uni Mall, LPU Campus', category: 'Fast Food',
    priceForTwo: 280, hours: '11:00 AM - 10:30 PM', status: 'Open', trending: false,
    image: IMAGES.oven,
    description: 'Famous at Uni Mall for oversized single pizza slices and chilled Green Apple Coolers.',
    menu: [
      { id: 'm44', name: 'Monster Veg Pizza Slice', price: 115 },
      { id: 'm45', name: 'Paneer Lababdar Pizza', price: 199 },
      { id: 'm46', name: 'Green Apple Cooler', price: 95 }
    ]
  },
  {
    id: 's15', name: 'Yummy Kitchen', location: 'BH-2 Food Market, LPU', category: 'Snacks',
    priceForTwo: 130, hours: '10:00 AM - 11:30 PM', status: 'Open', trending: false,
    image: IMAGES.protein,
    description: 'Hostel-zone favorite inside BH-2 Market for ₹55 cheese Maggi, club sandwiches, and tikki burgers.',
    menu: [
      { id: 'm47', name: 'Double Cheese Masala Maggi', price: 55 },
      { id: 'm48', name: 'Veg Grilled Club Sandwich', price: 65 },
      { id: 'm49', name: 'Crispy Aloo Tikki Burger', price: 50 }
    ]
  }
];

var REVIEWS = [
  { id: 'r1', stallId: 's1', student: 'Riya Verma', rating: 5, date: '2026-11-18', text: 'N.K Food Court behind BH-6 is unbeatable. The ₹85 veg thali is super filling.' },
  { id: 'r2', stallId: 's5', student: 'Kabir Mehta', rating: 5, date: '2026-11-17', text: 'Oven Express Cheese Garlic Bread and Cold Coffee Crusher are our Uni Mall favorite.' },
  { id: 'r3', stallId: 's9', student: 'Pranav Sharma', rating: 5, date: '2026-11-19', text: 'Nand Juice Corner near BH-2 Playground makes the freshest Anar Mix Juice on campus.' },
  { id: 'r4', stallId: 's4', student: 'Siddharth Rao', rating: 5, date: '2026-11-15', text: 'Dosa Plaza in Uni Centre nails the crisp ghee masala dosa and coconut chutney.' },
  { id: 'r5', stallId: 's2', student: 'Meera Kapoor', rating: 5, date: '2026-11-14', text: 'Kitchen Ette near Block 41 has hot aloo parathas that taste just like home.' },
  { id: 'r6', stallId: 's12', student: 'Sneha Choudhary', rating: 5, date: '2026-11-23', text: 'Triple Chocolate Waffle at The Belgian Waffle Co. is warm, crisp, and delicious.' },
  { id: 'r7', stallId: 's15', student: 'Varun Deshmukh', rating: 5, date: '2026-11-23', text: 'Yummy Kitchen in BH-2 Market has ₹55 cheese Maggi and ₹65 grilled sandwiches.' }
];

// 2. APP STATE (Current page, filters, favorites, bill items)
var currentPage = 'home';
var selectedStallId = 's1';
var searchText = '';
var selectedCategory = 'All';
var maxPriceFilter = 'all';
var selectedMood = 'budget';
var favorites = ['s1', 's5', 's9'];
var compareList = [];
var billCounts = {};
var splitFriends = 2;

// Load saved data from browser localStorage
try {
  var savedFavs = JSON.parse(localStorage.getItem('cb_simple_favs'));
  if (Array.isArray(savedFavs)) favorites = savedFavs;
  var savedRevs = JSON.parse(localStorage.getItem('cb_simple_revs'));
  if (Array.isArray(savedRevs) && savedRevs.length > 0) REVIEWS = savedRevs;
  var savedStalls = JSON.parse(localStorage.getItem('cb_simple_stalls'));
  if (Array.isArray(savedStalls) && savedStalls.length > 0) STALLS = savedStalls;
} catch (e) {}

function saveData() {
  try {
    localStorage.setItem('cb_simple_favs', JSON.stringify(favorites));
    localStorage.setItem('cb_simple_revs', JSON.stringify(REVIEWS));
    localStorage.setItem('cb_simple_stalls', JSON.stringify(STALLS));
  } catch (e) {}
}

// 3. HELPER FUNCTIONS
function findStall(id) {
  for (var i = 0; i < STALLS.length; i++) {
    if (STALLS[i].id === id) return STALLS[i];
  }
  return STALLS[0];
}

function isFavorite(id) {
  for (var i = 0; i < favorites.length; i++) {
    if (favorites[i] === id) return true;
  }
  return false;
}

function isCompared(id) {
  for (var i = 0; i < compareList.length; i++) {
    if (compareList[i] === id) return true;
  }
  return false;
}

function getAverageRating(stallId) {
  var sum = 0;
  var count = 0;
  for (var i = 0; i < REVIEWS.length; i++) {
    if (REVIEWS[i].stallId === stallId) {
      sum = sum + REVIEWS[i].rating;
      count = count + 1;
    }
  }
  if (count === 0) return { avg: 4.5, count: 0 };
  return { avg: Number((sum / count).toFixed(1)), count: count };
}

function escapeText(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  var toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(function() {
    toast.classList.add('hidden');
  }, 2600);
}

// 4. REUSABLE STALL CARD HTML
function buildStallCard(stall) {
  var info = getAverageRating(stall.id);
  var heart = isFavorite(stall.id) ? '❤️' : '🤍';
  var cmpText = isCompared(stall.id) ? '✓ Added' : 'Compare';

  return `
    <div class="card">
      <div class="card-img-wrap" onclick="openStall('${stall.id}')">
        <img src="${stall.image}" alt="${escapeText(stall.name)}" />
        <span class="status-badge ${stall.status === 'Closed' ? 'closed' : ''}">${stall.status}</span>
        <button type="button" class="fav-btn" onclick="toggleFavorite('${stall.id}', event)">${heart}</button>
      </div>
      <div class="card-body">
        <div class="card-top">
          <h3 onclick="openStall('${stall.id}')">${escapeText(stall.name)}</h3>
          <span class="rating-pill">★ ${info.avg}</span>
        </div>
        <p class="card-loc">📍 ${escapeText(stall.location)}</p>
        <div class="chip-row">
          <span class="chip">${escapeText(stall.category)}</span>
          <span class="chip">Pure Veg</span>
        </div>
        <div class="card-footer">
          <div class="price-text">₹${stall.priceForTwo} <span>for two</span></div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn btn-outline" style="padding:6px 10px; font-size:12px;" onclick="toggleCompare('${stall.id}')">${cmpText}</button>
            <button type="button" class="btn btn-primary" style="padding:6px 12px; font-size:12px;" onclick="openStall('${stall.id}')">Menu →</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 5. PAGE BUILDERS
function renderHomePage() {
  // Pick 4 trending stalls
  var trendingCards = '';
  var tCount = 0;
  for (var i = 0; i < STALLS.length; i++) {
    if (STALLS[i].trending && tCount < 4) {
      trendingCards += buildStallCard(STALLS[i]);
      tCount++;
    }
  }

  // Pick mood recommendation
  var moodStall = STALLS[0];
  for (var j = 0; j < STALLS.length; j++) {
    if (selectedMood === 'budget' && STALLS[j].priceForTwo <= 130) { moodStall = STALLS[j]; break; }
    if (selectedMood === 'pizza' && STALLS[j].category === 'Fast Food') { moodStall = STALLS[j]; break; }
    if (selectedMood === 'juice' && STALLS[j].id === 's9') { moodStall = STALLS[j]; break; }
    if (selectedMood === 'sweet' && STALLS[j].category === 'Desserts') { moodStall = STALLS[j]; break; }
  }

  var quickTags = ['Oven Express', 'N.K Food Court', 'Nand Juice', 'Dosa'];
  var tagsHtml = '';
  for (var t = 0; t < quickTags.length; t++) {
    tagsHtml += '<button type="button" class="tag-btn" onclick="quickSearch(\'' + quickTags[t] + '\')">' + quickTags[t] + '</button>';
  }

  return `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="pill">🌿 100% Pure Veg • LPU Campus Directory</span>
          <h1>Good Food.<br /><span>Great Campus Life.</span></h1>
          <p class="hero-sub">Explore ${STALLS.length} real LPU campus outlets, check vegetarian menus with rupee prices, and read honest student reviews.</p>

          <form class="search-bar" onsubmit="handleHeroSearch(event)">
            <input id="hero-search" type="text" placeholder="Search Nand Juice, Oven Express, Dosa..." />
            <button type="submit" class="btn btn-primary">Find Food</button>
          </form>

          <div class="quick-tags">${tagsHtml}</div>

          <div class="hero-stats">
            <div><strong>${STALLS.length}+</strong><span>LPU Outlets</span></div>
            <div><strong>${REVIEWS.length}+</strong><span>Student Reviews</span></div>
            <div><strong>₹30–₹239</strong><span>Dish Prices</span></div>
          </div>
        </div>

        <div class="hero-photos">
          <img src="${IMAGES.nk}" alt="N.K Food Court" onclick="openStall('s1')" />
          <img src="${IMAGES.oven}" alt="Oven Express" onclick="openStall('s5')" />
          <img src="${IMAGES.dosa}" alt="Dosa Plaza" onclick="openStall('s4')" />
          <img src="${IMAGES.juice}" alt="Nand Juice Corner" onclick="openStall('s9')" />
        </div>
      </div>
    </section>

    <section class="section section-white">
      <div class="container">
        <div class="box" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:20px;">
          <div>
            <p class="kicker">Craving Mood Picker</p>
            <h2 style="margin:4px 0 8px;">Not sure where to eat?</h2>
            <div class="cat-bar">
              <button type="button" class="cat-btn ${selectedMood === 'budget' ? 'active' : ''}" onclick="selectedMood='budget'; render();">Under ₹130</button>
              <button type="button" class="cat-btn ${selectedMood === 'pizza' ? 'active' : ''}" onclick="selectedMood='pizza'; render();">Pizza &amp; Fast Food</button>
              <button type="button" class="cat-btn ${selectedMood === 'juice' ? 'active' : ''}" onclick="selectedMood='juice'; render();">Fresh Juice</button>
              <button type="button" class="cat-btn ${selectedMood === 'sweet' ? 'active' : ''}" onclick="selectedMood='sweet'; render();">Desserts</button>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:14px; background:#FFF9F5; padding:12px 16px; border-radius:14px; border:1px solid #ECE3DC;">
            <img src="${moodStall.image}" alt="${escapeText(moodStall.name)}" style="width:68px; height:68px; border-radius:10px; object-fit:cover;" />
            <div>
              <strong>${escapeText(moodStall.name)}</strong>
              <p class="muted">${escapeText(moodStall.location)} • ₹${moodStall.priceForTwo} for 2</p>
              <button type="button" class="btn btn-primary" style="margin-top:6px; padding:5px 12px; font-size:12px;" onclick="openStall('${moodStall.id}')">View Menu →</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">Popular Across Campus</p>
            <h2>Trending Food Stalls</h2>
          </div>
          <button type="button" class="btn btn-outline" onclick="goToPage('explore')">View All ${STALLS.length} Stalls →</button>
        </div>
        <div class="grid-4">${trendingCards}</div>
      </div>
    </section>
  `;
}

function renderExplorePage() {
  var categories = ['All', 'North Indian', 'South Indian', 'Chinese', 'Fast Food', 'Snacks', 'Beverages', 'Desserts'];
  var catBtns = '';
  for (var c = 0; c < categories.length; c++) {
    var activeCls = (selectedCategory === categories[c]) ? 'active' : '';
    catBtns += '<button type="button" class="cat-btn ' + activeCls + '" onclick="selectedCategory=\'' + categories[c] + '\'; render();">' + categories[c] + '</button>';
  }

  // Filter stalls with simple for loop
  var q = searchText.trim().toLowerCase();
  var cardsHtml = '';
  var matchCount = 0;

  for (var i = 0; i < STALLS.length; i++) {
    var s = STALLS[i];
    if (selectedCategory !== 'All' && s.category !== selectedCategory) continue;
    if (maxPriceFilter === '150' && s.priceForTwo > 150) continue;
    if (maxPriceFilter === '220' && s.priceForTwo > 220) continue;

    if (q !== '') {
      var found = s.name.toLowerCase().indexOf(q) >= 0 || s.location.toLowerCase().indexOf(q) >= 0;
      for (var m = 0; m < s.menu.length; m++) {
        if (s.menu[m].name.toLowerCase().indexOf(q) >= 0) found = true;
      }
      if (!found) continue;
    }

    cardsHtml += buildStallCard(s);
    matchCount++;
  }

  if (matchCount === 0) {
    cardsHtml = '<div class="box" style="grid-column:1/-1; text-align:center; padding:40px;"><h3>No outlets found</h3><p class="muted" style="margin:8px 0 14px;">Try clearing your search or category filter.</p><button type="button" class="btn btn-primary" onclick="resetFilters()">Reset Filters</button></div>';
  }

  var compareBanner = '';
  if (compareList.length > 0) {
    compareBanner = '<div class="box" style="margin-bottom:18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:#17202A; color:#fff;">' +
      '<span><strong>Compare (' + compareList.length + '/3):</strong> Select 2 or 3 outlets to compare side-by-side.</span>' +
      '<div style="display:flex; gap:8px;">' +
        '<button type="button" class="btn btn-outline" onclick="compareList=[]; render();">Clear</button>' +
        '<button type="button" class="btn btn-primary" onclick="openCompareModal()">Compare Now</button>' +
      '</div></div>';
  }

  return `
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">LPU Directory</p>
            <h2>Explore Food Stalls (${matchCount})</h2>
          </div>
        </div>

        <div class="box" style="margin-bottom:22px;">
          <div class="filter-row">
            <input id="explore-search" class="input" type="text" value="${escapeText(searchText)}" oninput="handleExploreSearch(this.value)" placeholder="Search stall, location, or dish..." />
            <select class="input" onchange="maxPriceFilter=this.value; render();">
              <option value="all" ${maxPriceFilter === 'all' ? 'selected' : ''}>Any Budget</option>
              <option value="150" ${maxPriceFilter === '150' ? 'selected' : ''}>Under ₹150 for 2</option>
              <option value="220" ${maxPriceFilter === '220' ? 'selected' : ''}>Under ₹220 for 2</option>
            </select>
            <button type="button" class="btn btn-outline" onclick="resetFilters()">Clear Filters</button>
          </div>
          <div class="cat-bar">${catBtns}</div>
        </div>

        ${compareBanner}
        <div class="grid-3">${cardsHtml}</div>
      </div>
    </section>
  `;
}

function renderDetailsPage() {
  var stall = findStall(selectedStallId);
  var info = getAverageRating(stall.id);

  // Build menu cards with + Add to Bill Estimator
  var menuHtml = '';
  var totalBill = 0;
  var totalItems = 0;
  for (var i = 0; i < stall.menu.length; i++) {
    var item = stall.menu[i];
    var qty = billCounts[stall.id + ':' + item.id] || 0;
    totalBill = totalBill + (item.price * qty);
    totalItems = totalItems + qty;

    menuHtml += `
      <div class="menu-card">
        <img src="${stall.image}" alt="${escapeText(item.name)}" />
        <div style="flex:1;">
          <strong>${escapeText(item.name)}</strong>
          <p style="color:#FF6B35; font-weight:800; margin-top:4px;">₹${item.price}</p>
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          ${qty > 0 ? '<button type="button" class="btn btn-outline" style="padding:4px 10px;" onclick="updateBill(\'' + stall.id + '\',\'' + item.id + '\',-1)">-</button><strong>' + qty + '</strong>' : ''}
          <button type="button" class="btn btn-primary" style="padding:6px 12px; font-size:12px;" onclick="updateBill('${stall.id}','${item.id}',1)">+ Add</button>
        </div>
      </div>
    `;
  }

  var billHtml = '';
  if (totalItems > 0) {
    var perPerson = Math.ceil(totalBill / splitFriends);
    billHtml = `
      <div class="bill-bar">
        <div>
          <div style="font-size:12px; color:#CBD5E1;">Group Order Estimator (${totalItems} items)</div>
          <strong style="font-size:20px;">Total: ₹${totalBill} • ₹${perPerson} / person</strong>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <select class="input" style="width:auto;" onchange="splitFriends=Number(this.value); render();">
            <option value="1" ${splitFriends === 1 ? 'selected' : ''}>1 person</option>
            <option value="2" ${splitFriends === 2 ? 'selected' : ''}>Split by 2</option>
            <option value="3" ${splitFriends === 3 ? 'selected' : ''}>Split by 3</option>
            <option value="4" ${splitFriends === 4 ? 'selected' : ''}>Split by 4</option>
          </select>
          <button type="button" class="btn btn-outline" onclick="billCounts={}; render();">Clear</button>
        </div>
      </div>
    `;
  }

  // Reviews for this stall
  var revHtml = '';
  for (var r = 0; r < REVIEWS.length; r++) {
    if (REVIEWS[r].stallId === stall.id) {
      revHtml += '<div class="review-card"><strong>' + escapeText(REVIEWS[r].student) + '</strong> <span class="rating-pill">★ ' + REVIEWS[r].rating + '</span><p class="muted" style="margin-top:6px;">' + escapeText(REVIEWS[r].text) + '</p></div>';
    }
  }
  if (revHtml === '') revHtml = '<p class="muted">No reviews yet. Be the first to review!</p>';

  return `
    <section class="section">
      <div class="container">
        <button type="button" class="btn btn-outline" style="margin-bottom:18px;" onclick="goToPage('explore')">← Back to Explore</button>

        <div class="details-top">
          <img src="${stall.image}" alt="${escapeText(stall.name)}" class="details-img" />
          <div class="box">
            <span class="chip">${escapeText(stall.category)} • Pure Veg</span>
            <h1 style="font-size:30px; margin:10px 0 6px;">${escapeText(stall.name)}</h1>
            <p class="muted" style="margin-bottom:14px;">${escapeText(stall.description)}</p>
            <p style="margin-bottom:6px;">📍 <strong>Location:</strong> ${escapeText(stall.location)}</p>
            <p style="margin-bottom:6px;">🕒 <strong>Hours:</strong> ${escapeText(stall.hours)}</p>
            <p style="margin-bottom:6px;">💰 <strong>Avg Price:</strong> ₹${stall.priceForTwo} for two</p>
            <p style="margin-bottom:18px;">⭐ <strong>Rating:</strong> ${info.avg} / 5 (${info.count} reviews)</p>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" onclick="openReviewModal('${stall.id}')">Write a Review</button>
              <button type="button" class="btn btn-outline" onclick="toggleFavorite('${stall.id}')">${isFavorite(stall.id) ? '❤️ Saved' : '🤍 Save Favorite'}</button>
            </div>
          </div>
        </div>

        <h2 style="margin-bottom:14px;">Menu &amp; Bill Estimator</h2>
        <div class="grid-2">${menuHtml}</div>
        ${billHtml}

        <h2 style="margin:32px 0 14px;">Student Reviews</h2>
        <div class="grid-2">${revHtml}</div>
      </div>
    </section>
  `;
}

function renderReviewsPage() {
  var listHtml = '';
  for (var i = 0; i < REVIEWS.length; i++) {
    var rev = REVIEWS[i];
    var stall = findStall(rev.stallId);
    listHtml += `
      <div class="review-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>${escapeText(rev.student)}</strong>
          <span class="rating-pill">★ ${rev.rating}</span>
        </div>
        <p class="muted" style="margin:4px 0 8px;">${escapeText(stall.name)} • ${rev.date}</p>
        <p>${escapeText(rev.text)}</p>
      </div>
    `;
  }

  return `
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">Student Feedback</p>
            <h2>Campus Reviews (${REVIEWS.length})</h2>
          </div>
          <button type="button" class="btn btn-primary" onclick="openReviewModal()">+ Write a Review</button>
        </div>
        <div class="grid-2">${listHtml}</div>
      </div>
    </section>
  `;
}

function renderFavoritesPage() {
  var cards = '';
  for (var i = 0; i < STALLS.length; i++) {
    if (isFavorite(STALLS[i].id)) {
      cards += buildStallCard(STALLS[i]);
    }
  }
  if (cards === '') {
    cards = '<div class="box" style="grid-column:1/-1; text-align:center; padding:40px;"><h3>No saved favorites yet</h3><p class="muted" style="margin:8px 0 14px;">Click the heart icon on any food stall to save it here.</p><button type="button" class="btn btn-primary" onclick="goToPage(\'explore\')">Explore Stalls</button></div>';
  }
  return `
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">Saved List</p>
            <h2>Your Favorite Outlets</h2>
          </div>
        </div>
        <div class="grid-3">${cards}</div>
      </div>
    </section>
  `;
}

function renderAdminPage() {
  // Count stalls per category for simple CSS bar chart
  var counts = {};
  for (var i = 0; i < STALLS.length; i++) {
    var cat = STALLS[i].category;
    counts[cat] = (counts[cat] || 0) + 1;
  }

  var chartBars = '';
  var catKeys = Object.keys(counts);
  for (var c = 0; c < catKeys.length; c++) {
    var name = catKeys[c];
    var pct = Math.round((counts[name] / STALLS.length) * 100);
    chartBars += `
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:10px; font-size:13px;">
        <span style="width:105px; font-weight:600;">${name}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        <strong style="width:28px; text-align:right;">${counts[name]}</strong>
      </div>
    `;
  }

  var tableRows = '';
  for (var j = 0; j < STALLS.length; j++) {
    var s = STALLS[j];
    tableRows += `
      <tr>
        <td><strong>${escapeText(s.name)}</strong></td>
        <td>${escapeText(s.location)}</td>
        <td>${escapeText(s.category)}</td>
        <td>₹${s.priceForTwo}</td>
        <td><button type="button" class="btn btn-red" style="padding:4px 10px; font-size:12px;" onclick="deleteStall('${s.id}')">Delete</button></td>
      </tr>
    `;
  }

  return `
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">Admin Console</p>
            <h2>Manage CampusBites</h2>
          </div>
          <button type="button" class="btn btn-primary" onclick="openAddStallModal()">+ Add New Stall</button>
        </div>

        <div class="grid-3" style="margin-bottom:22px;">
          <div class="box"><p class="muted">Total Outlets</p><strong style="font-size:28px;">${STALLS.length}</strong></div>
          <div class="box"><p class="muted">Total Reviews</p><strong style="font-size:28px;">${REVIEWS.length}</strong></div>
          <div class="box"><p class="muted">Saved Favorites</p><strong style="font-size:28px;">${favorites.length}</strong></div>
        </div>

        <div class="box" style="margin-bottom:22px;">
          <h3 style="margin-bottom:14px;">Category Breakdown</h3>
          ${chartBars}
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Outlet Name</th><th>Campus Location</th><th>Category</th><th>Price for 2</th><th>Action</th></tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

// 6. USER ACTIONS & MODALS
function goToPage(page) {
  currentPage = page;
  document.getElementById('nav-links').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

function openStall(id) {
  selectedStallId = id;
  goToPage('details');
}

function toggleMobileMenu() {
  document.getElementById('nav-links').classList.toggle('open');
}

function handleHeroSearch(e) {
  e.preventDefault();
  searchText = document.getElementById('hero-search').value;
  goToPage('explore');
}

function quickSearch(word) {
  searchText = word;
  selectedCategory = 'All';
  goToPage('explore');
}

function handleExploreSearch(val) {
  searchText = val;
  render();
  var box = document.getElementById('explore-search');
  if (box) {
    box.focus();
    box.setSelectionRange(val.length, val.length);
  }
}

function resetFilters() {
  searchText = '';
  selectedCategory = 'All';
  maxPriceFilter = 'all';
  render();
}

function toggleFavorite(id, ev) {
  if (ev) ev.stopPropagation();
  var idx = favorites.indexOf(id);
  if (idx >= 0) {
    favorites.splice(idx, 1);
    showToast('Removed from Favorites');
  } else {
    favorites.push(id);
    showToast('Saved to Favorites!');
  }
  saveData();
  render();
}

function toggleCompare(id) {
  var idx = compareList.indexOf(id);
  if (idx >= 0) {
    compareList.splice(idx, 1);
  } else {
    if (compareList.length >= 3) {
      showToast('Max 3 stalls can be compared');
      return;
    }
    compareList.push(id);
  }
  render();
}

function updateBill(stallId, itemId, change) {
  var key = stallId + ':' + itemId;
  var next = (billCounts[key] || 0) + change;
  if (next <= 0) {
    delete billCounts[key];
  } else {
    billCounts[key] = next;
  }
  render();
}

function deleteStall(id) {
  var updated = [];
  for (var i = 0; i < STALLS.length; i++) {
    if (STALLS[i].id !== id) updated.push(STALLS[i]);
  }
  STALLS = updated;
  saveData();
  showToast('Outlet removed');
  render();
}

// Modals
function openModal(html) {
  document.getElementById('modal-box').innerHTML = html;
  document.getElementById('modal-bg').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-bg').classList.add('hidden');
}

function closeModalOnBg(e) {
  if (e.target.id === 'modal-bg') closeModal();
}

function openReviewModal(preselectId) {
  var opts = '';
  for (var i = 0; i < STALLS.length; i++) {
    var sel = (STALLS[i].id === preselectId) ? 'selected' : '';
    opts += '<option value="' + STALLS[i].id + '" ' + sel + '>' + escapeText(STALLS[i].name) + '</option>';
  }
  openModal(`
    <h2 style="margin-bottom:14px;">Write a Student Review</h2>
    <form onsubmit="submitReview(event)">
      <div class="form-group"><label>Your Name</label><input id="rev-name" class="input" required placeholder="e.g. Aarav Sharma" /></div>
      <div class="form-group"><label>Select Outlet</label><select id="rev-stall" class="input">${opts}</select></div>
      <div class="form-group"><label>Rating (1 to 5)</label><select id="rev-stars" class="input"><option value="5">5 Stars</option><option value="4">4 Stars</option><option value="3">3 Stars</option><option value="2">2 Stars</option><option value="1">1 Star</option></select></div>
      <div class="form-group"><label>Your Review</label><textarea id="rev-msg" class="input" rows="3" required placeholder="How was the food and price?"></textarea></div>
      <div style="display:flex; justify-content:flex-end; gap:8px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Publish Review</button>
      </div>
    </form>
  `);
}

function submitReview(e) {
  e.preventDefault();
  var today = new Date().toISOString().slice(0, 10);
  REVIEWS.unshift({
    id: 'r-' + Date.now(),
    stallId: document.getElementById('rev-stall').value,
    student: document.getElementById('rev-name').value.trim(),
    rating: Number(document.getElementById('rev-stars').value),
    date: today,
    text: document.getElementById('rev-msg').value.trim()
  });
  saveData();
  closeModal();
  showToast('Review published!');
  render();
}

function openAddStallModal() {
  openModal(`
    <h2 style="margin-bottom:14px;">Add New LPU Outlet</h2>
    <form onsubmit="submitNewStall(event)">
      <div class="form-group"><label>Outlet Name</label><input id="new-name" class="input" required placeholder="e.g. Campus Roll Hub" /></div>
      <div class="form-group"><label>Location</label><input id="new-loc" class="input" required placeholder="e.g. Uni Mall, Ground Floor" /></div>
      <div class="form-group"><label>Category</label><select id="new-cat" class="input"><option>North Indian</option><option>South Indian</option><option>Chinese</option><option>Fast Food</option><option>Snacks</option><option>Beverages</option><option>Desserts</option></select></div>
      <div class="form-group"><label>Avg Price for Two (₹)</label><input id="new-price" class="input" type="number" required value="150" /></div>
      <div style="display:flex; justify-content:flex-end; gap:8px;">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">Add Outlet</button>
      </div>
    </form>
  `);
}

function submitNewStall(e) {
  e.preventDefault();
  var name = document.getElementById('new-name').value.trim();
  var price = Number(document.getElementById('new-price').value) || 150;
  STALLS.unshift({
    id: 's-' + Date.now(),
    name: name,
    location: document.getElementById('new-loc').value.trim(),
    category: document.getElementById('new-cat').value,
    priceForTwo: price,
    hours: '9:00 AM - 10:00 PM',
    status: 'Open',
    trending: false,
    image: IMAGES.nk,
    description: 'Pure-veg LPU campus outlet added from Admin Console.',
    menu: [{ id: 'm-' + Date.now(), name: name + ' Special Combo', price: Math.round(price * 0.5) }]
  });
  saveData();
  closeModal();
  showToast('Added ' + name);
  render();
}

function openCompareModal() {
  if (compareList.length < 2) {
    showToast('Select at least 2 stalls to compare');
    return;
  }
  var cols = '';
  for (var i = 0; i < compareList.length; i++) {
    var s = findStall(compareList[i]);
    var info = getAverageRating(s.id);
    cols += '<div class="box"><img src="' + s.image + '" style="height:110px; width:100%; object-fit:cover; border-radius:10px; margin-bottom:10px;" /><strong>' + escapeText(s.name) + '</strong><p class="muted">' + escapeText(s.location) + '</p><p style="margin-top:8px;">⭐ ' + info.avg + ' (' + info.count + ')</p><p>💰 ₹' + s.priceForTwo + ' for two</p><p>🕒 ' + escapeText(s.hours) + '</p></div>';
  }
  openModal('<h2 style="margin-bottom:14px;">Compare Outlets</h2><div class="grid-3">' + cols + '</div><div style="text-align:right; margin-top:16px;"><button type="button" class="btn btn-primary" onclick="closeModal()">Close</button></div>');
}

// 7. MASTER RENDER FUNCTION
function render() {
  document.getElementById('fav-count').textContent = favorites.length;

  var navBtns = document.querySelectorAll('.nav-btn');
  for (var i = 0; i < navBtns.length; i++) {
    navBtns[i].classList.toggle('active', navBtns[i].dataset.page === currentPage);
  }

  var html = '';
  if (currentPage === 'home')           html = renderHomePage();
  else if (currentPage === 'explore')   html = renderExplorePage();
  else if (currentPage === 'details')   html = renderDetailsPage();
  else if (currentPage === 'reviews')   html = renderReviewsPage();
  else if (currentPage === 'favorites') html = renderFavoritesPage();
  else if (currentPage === 'admin')     html = renderAdminPage();

  document.getElementById('app').innerHTML = html;
}

// Start the website
render();
