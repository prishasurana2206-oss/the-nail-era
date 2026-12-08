/* ==========================================================================
   THE NAIL ERA — CENTRALIZED STUDIO DATA
   ========================================================================== */

const STUDIO_CONFIG = {
  brandName: "The Nail Era",
  artistName: "Krati",
  motto: "Pouring love into every single set.",
  whatsappNumber: "917000472193",
  displayPhone: "+91 70004 72193",
  instagramHandle: "@thenail_.era",
  instagramUrl: "https://www.instagram.com/thenail_.era/",
  pricing: {
    gelPolishStart: 399,
    tempExtensionsStart: 699,
    customPressOnsStart: 699,
    freeArtFingers: 2,
    extraArtPerFinger: 25
  }
};

const SERVICES_DATA = [
  {
    id: "gel-polish",
    tag: "Natural Nails",
    name: "Gel Polish",
    price: STUDIO_CONFIG.pricing.gelPolishStart,
    unit: "Starting from",
    featured: false,
    description: "Clean cuticle prep and long-lasting glossy gel colour on your natural nail length.",
    perks: [
      "Complimentary nail art on 2 fingers",
      "Additional art starting at ₹25/finger",
      "Available in solids, French tips & cat-eye",
      "Chip-free shine for up to 3 weeks"
    ]
  },
  {
    id: "temp-extensions",
    tag: "Client Favourite",
    name: "Temporary Extensions",
    price: STUDIO_CONFIG.pricing.tempExtensionsStart,
    unit: "Starting from",
    featured: true,
    description: "Custom-shaped extensions tailored to your hand profile—lightweight, neat, and occasion-ready.",
    perks: [
      "Complimentary nail art on 2 fingers",
      "Additional art starting at ₹25/finger",
      "Almond, Soft Square, Coffin & Oval shapes",
      "Gentle removal without damaging natural nails"
    ]
  },
  {
    id: "custom-press-ons",
    tag: "Reusable Sets",
    name: "Custom Press-On Nails",
    price: STUDIO_CONFIG.pricing.customPressOnsStart,
    unit: "Custom orders",
    featured: false,
    description: "Hand-painted press-on sets made to your exact nail sizes—wear, remove, and reuse for multiple events.",
    perks: [
      "Comes in a protective storage case with prep kit",
      "Reusable 4–5 times with proper care",
      "Easy WhatsApp nail-measuring guide",
      "Great for weddings, festivals & last-minute plans"
    ]
  }
];

const GALLERY_DATA = [
  { id: 1, file: "images/nail-1.jpg", title: "Pearl Glazed Chrome Micro-French", category: "chrome", tag: "Chrome & Cat-Eye", vibe: "Soft pearl chrome finish with subtle metallic micro-tips." },
  { id: 2, file: "images/nail-2.jpg", title: "3D Floral & Gold Chrome Almond", category: "celestial", tag: "3D & Celestial", vibe: "Hand-sculpted 3D petals framed with raised gold chrome outlines." },
  { id: 3, file: "images/nail-3.jpg", title: "Pastel Polka Dots & Pin-Stripes", category: "pastel", tag: "Playful & Pastel", vibe: "Butter yellow, powder blue & soft pink with dainty dots and stripes." },
  { id: 4, file: "images/nail-4.jpg", title: "Soft Pastel French & Gold Studs", category: "pastel", tag: "Playful & Pastel", vibe: "Sheer nude base with pastel French tips and tiny gold beads." },
  { id: 5, file: "images/nail-5.jpg", title: "Burgundy Starburst & Ribbon Set", category: "celestial", tag: "3D & Celestial", vibe: "Deep wine velvet paired with four-point stars and delicate bow art." },
  { id: 6, file: "images/nail-6.jpg", title: "Midnight Navy & Silver Chrome Swirls", category: "chrome", tag: "Chrome & Cat-Eye", vibe: "Deep navy waves outlined in liquid silver chrome." },
  { id: 7, file: "images/nail-7.jpg", title: "Espresso Polka French & Gold Cuffs", category: "french", tag: "French & Minimal", vibe: "Chocolate polka-dot tips paired with 3D gold ring accents." },
  { id: 8, file: "images/nail-8.jpg", title: "Berry, Cream & Butter Yellow Mix", category: "pastel", tag: "Playful & Pastel", vibe: "Mix-and-match stripes and polka dots in berry, pink, and yellow." },
  { id: 9, file: "images/nail-9.jpg", title: "Mocha & Vanilla Striped French", category: "french", tag: "French & Minimal", vibe: "Layered brown and cream French tips on medium almond nails." },
  { id: 10, file: "images/nail-10.jpg", title: "Midnight Cobalt Cat-Eye Abstract", category: "chrome", tag: "Chrome & Cat-Eye", vibe: "Magnetic navy cat-eye glow with sleek black geometric lines." },
  { id: 11, file: "images/nail-11.jpg", title: "Star, Plaid & Mini Gem Mix", category: "pastel", tag: "Playful & Pastel", vibe: "Hand-painted grid plaid, dotted stars, and miniature crystal charms." },
  { id: 12, file: "images/nail-12.jpg", title: "Blush Velvet Cat-Eye & White Stars", category: "chrome", tag: "Chrome & Cat-Eye", vibe: "Soft pink magnetic cat-eye base topped with crisp white stars." },
  { id: 13, file: "images/nail-13.jpg", title: "Crimson & Gold Glitter Celestial", category: "celestial", tag: "3D & Celestial", vibe: "Deep cherry French tips lined with sparkling gold starbursts." },
  { id: 14, file: "images/nail-14.jpg", title: "Champagne Velvet & Chrome Halo", category: "chrome", tag: "Chrome & Cat-Eye", vibe: "Warm champagne cat-eye framed in raised gold chrome." },
  { id: 15, file: "images/nail-15.jpg", title: "Classic Glazed Almond French", category: "french", tag: "French & Minimal", vibe: "Crisp white French tips over a sheer pearl-shimmer base." },
  { id: 16, file: "images/nail-16.jpg", title: "Double-Lined Gold & White French", category: "french", tag: "French & Minimal", vibe: "Clean white French smile lines accented with a thin gold border." },
  { id: 17, file: "images/nail-17.jpg", title: "Rose-Silk Cat-Eye & 3D Gold Band", category: "french", tag: "French & Minimal", vibe: "Soft rose magnetic shimmer with white tips and sculptural gold bands." }
];

/* ALL 9 REVIEWS FROM YOUR SCREENSHOTS */
const REVIEWS_DATA = [
  {
    handle: "@ropranjal_",
    source: "Instagram DM",
    quote: "Okay but THESE NAILS! I'm literally obsessed! The prettiest set, the sweetest artist, and the most wholesome vibe ever. Krati, you're not just amazing at what you do, but you're such a warm and lovely person too! Already in love with this place!",
    setTag: "Custom Nail Art Set"
  },
  {
    handle: "@dr.dishaa",
    source: "Story Shoutout",
    quote: "Hands down, my favourite accessory & You understood the assignment perfectly!",
    setTag: "Classic Almond French"
  },
  {
    handle: "Verified Studio Client",
    source: "WhatsApp Review",
    quote: "Tbh Absolutely loved my nails! I'm very much satisfied with your hardwork.. so neat, beautiful, and exactly what I wanted. Our vibes matched instantly, which made the whole experience even better. Highly recommended!",
    setTag: "Bespoke Gel Set"
  },
  {
    handle: "@tejasveedaporkar",
    source: "Story Shoutout",
    quote: "@thenail_.era always understood the assignment.",
    setTag: "Midnight Velvet Cat-Eye"
  },
  {
    handle: "@__yashika08__",
    source: "Reel Comment",
    quote: "Perfect Diwali nails! Custom rose-chrome & pearl press-ons came in the cutest storage box.",
    setTag: "Custom Press-On Box"
  },
  {
    handle: "@kinjal_.21",
    source: "Reel Comment",
    quote: "Loved it! The pastel and orange swirl almond set came out so clean.",
    setTag: "Pastel & Orange Swirls"
  },
  {
    handle: "@insi_ya10",
    source: "Reel Comment",
    quote: "Love it! Super glossy champagne glazed chrome finish.",
    setTag: "Champagne Glazed Set"
  },
  {
    handle: "WhatsApp Client",
    source: "Client Photo DM",
    quote: "I am in love with my nailsss! Thank youu!",
    setTag: "Blush Polka Dot & Nude Set"
  },
  {
    handle: "Press-On Client",
    source: "WhatsApp Delivery DM",
    quote: "Received it di, Thankyouu! Thankyou for such pretty nails.",
    setTag: "Pearl Chrome Custom Press-Ons"
  }
];

function renderServices(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = SERVICES_DATA.map(service => `
    <div class="service-card ${service.featured ? 'featured' : ''}">
      <div>
        <span class="card-tag">${service.tag}</span>
        <h3 class="service-name">${service.name}</h3>
        <div class="service-price">
          <small>${service.unit}</small><br>₹${service.price}/-
        </div>
        <p class="service-desc">${service.description}</p>
        <ul class="service-list">
          ${service.perks.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>
      <a href="booking.html?service=${encodeURIComponent(service.name)}" class="btn ${service.featured ? 'btn-glow' : 'btn-dark'}">
        Book ${service.name} →
      </a>
    </div>
  `).join('');
}

function renderGallery(containerId, limit = null, filter = "all") {
  const container = document.getElementById(containerId);
  if (!container) return;

  let items = filter === "all"
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === filter);

  if (limit) items = items.slice(0, limit);

  container.innerHTML = items.map(item => `
    <div class="gallery-card" onclick="openLightbox(${item.id})">
      <div class="gallery-img-wrap">
        <span class="gallery-badge">${item.tag}</span>
        <img src="${item.file}" alt="${item.title}" loading="lazy" onerror="this.onerror=null;this.src=this.src.replace('.jpg','.jpeg');">
      </div>
      <div class="gallery-info">
        <h4>${item.title}</h4>
        <p>${item.vibe}</p>
      </div>
    </div>
  `).join('');
}

function renderReviews(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = REVIEWS_DATA.map(rev => `
    <div class="review-card">
      <div>
        <div class="review-top">
          <span class="reviewer-handle">${rev.handle}</span>
          <span class="review-source">${rev.source}</span>
        </div>
        <p class="review-text" style="margin-top: 12px;">“${rev.quote}”</p>
      </div>
      <div class="review-tag">${rev.setTag}</div>
    </div>
  `).join('');
}

function openLightbox(id) {
  const item = GALLERY_DATA.find(g => g.id === id);
  const modal = document.getElementById("nailLightbox");
  if (!item || !modal) return;

  document.getElementById("lbImg").src = item.file;
  document.getElementById("lbTag").textContent = item.tag;
  document.getElementById("lbTitle").textContent = item.title;
  document.getElementById("lbVibe").textContent = item.vibe;
  document.getElementById("lbBookBtn").href = `booking.html?design=${encodeURIComponent(item.title)}`;
  modal.classList.add("open");
}

function closeLightbox() {
  const modal = document.getElementById("nailLightbox");
  if (modal) modal.classList.remove("open");
}

function calculateEstimate() {
  const serviceSelect = document.getElementById("calcService");
  const artFingersInput = document.getElementById("calcArtFingers");
  const totalDisplay = document.getElementById("calcTotal");
  const breakdownDisplay = document.getElementById("calcBreakdown");

  if (!serviceSelect || !artFingersInput || !totalDisplay) return;

  const basePrice = parseInt(serviceSelect.value, 10);
  const totalArtFingers = Math.max(0, Math.min(10, parseInt(artFingersInput.value || 0, 10)));
  const chargeableFingers = Math.max(0, totalArtFingers - STUDIO_CONFIG.pricing.freeArtFingers);
  const artCost = chargeableFingers * STUDIO_CONFIG.pricing.extraArtPerFinger;
  const finalEstimate = basePrice + artCost;

  totalDisplay.textContent = `₹${finalEstimate}/-`;
  breakdownDisplay.textContent = totalArtFingers <= 2
    ? `Includes complimentary art on ${totalArtFingers} finger(s)!`
    : `Base ₹${basePrice} + ${chargeableFingers} extra art finger(s) @ ₹25 each (2 fingers free!)`;
}

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".mobile-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("show"));
  }
});