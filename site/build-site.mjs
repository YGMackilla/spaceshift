// Builds every page except music-duration.html. Run from the repo root: node site/build-site.mjs
// To add a guide: add a post below and its photos as img/day-NN.webp (960px) and img/day-NN-s.webp (420px).
import fs from 'node:fs';
import path from 'node:path';

const siteDir = path.resolve('site');
const guidesDir = path.join(siteDir, 'guides');
fs.mkdirSync(guidesDir, { recursive: true });

const DISCLOSURE = 'As an Amazon Associate, I earn from qualifying purchases.';

const posts = [
  {
    slug: 'day-01-boob-light-fix',
    day: 'Day 1',
    name: 'The ceiling light',
    alt: 'Cream linen drum shade glowing over a flush ceiling light',
    category: 'Lighting',
    time: '2 min',
    title: 'How I Hid My Ugly Rental "Boob Light" in 2 Minutes (Zero Wiring)',
    summary: 'Every apartment I have ever rented came with at least two harsh overhead dome lights. Here is the 2-minute clip-on workaround that changes the entire room.',
    productLabel: 'Shop Clip-On Linen Drum Shades on Amazon',
    productUrl: 'https://www.amazon.com/s?k=clip+on+drum+lampshade+for+ceiling+light&tag=renterglowup-20',
    paragraphs: [
      'If you have ever walked into a rental living room at night, flipped the switch, and felt like you were standing in an interrogation room, you already know the culprit: the standard builder-grade flush-mount dome light. You cannot rewire it without risking your security deposit, and most leases explicitly ban swapping electrical fixtures.',
      'My workaround took two minutes and zero tools. Instead of touching the wiring, I grabbed a lightweight clip-on linen drum shade that attaches directly to the bulb or rim, then swapped the harsh cool bulb for a warm 2700K LED bulb. The fabric diffuses the glare instantly so the whole room feels calm instead of clinical.',
      'When your lease is up, it unclips in five seconds, packs flat in a moving box, and comes with you to your next apartment. No electrician, no landlord email, no drama.'
    ],
    steps: [
      'Turn off the light switch and let the existing bulb cool down.',
      'Swap in a warm 2700K LED bulb (avoid harsh 5000K daylight bulbs in living spaces).',
      'Clip or snap the lightweight linen drum shade onto the bulb/fixture rim and flip the switch.'
    ]
  },
  {
    slug: 'day-02-under-cabinet-kitchen-glow',
    day: 'Day 2',
    name: 'Kitchen glow',
    alt: 'Warm light bar under a kitchen cabinet, shining on a cutting board',
    category: 'Kitchen',
    time: '4 min',
    title: 'The 4-Minute Under-Cabinet Glow That Fixed My Dark Rental Kitchen',
    summary: 'Overhead kitchen lights always cast a shadow right over your cutting board. These rechargeable magnetic LED bars fix it without a single cord or screw.',
    productLabel: 'Shop Rechargeable Magnetic LED Bars on Amazon',
    productUrl: 'https://www.amazon.com/s?k=rechargeable+magnetic+under+cabinet+led+lights&tag=renterglowup-20',
    paragraphs: [
      'Rental kitchens almost always share the same annoying design flaw: one bright ceiling light positioned right behind you, so the second you stand at the counter to chop vegetables, your own shadow blocks everything you are doing.',
      'I did not want messy power cords taped down the backsplash, so I went with slim, rechargeable magnetic LED bars. You wipe the underside of the upper cabinet, press the lightweight adhesive magnet plates into place, and snap the light bars right on. They even have a motion-sensor mode for late-night water runs.',
      'When the battery gets low, you just pull the bar off the magnet, charge it with USB-C, and snap it back up. Turn off the overhead light at night and your tiny rental kitchen suddenly feels warm and intentional.'
    ],
    steps: [
      'Wipe the underside of your upper kitchen cabinets with rubbing alcohol so it is grease-free.',
      'Stick the thin magnetic mounting plates (or pair with renter-safe Command strips) along the front edge.',
      'Snap the rechargeable LED bars onto the magnets and switch them to warm white.'
    ]
  },
  {
    slug: 'day-03-fridge-gap-cart',
    day: 'Day 3',
    name: 'The fridge gap',
    alt: 'Slim white rolling cart of oils and spices beside a fridge',
    category: 'Storage',
    time: '10 min',
    title: 'Stop Wasting the 6-Inch Gap Next to Your Apartment Fridge',
    summary: 'Zero pantry space? Measure that dusty 6-inch strip beside your fridge—a slim rolling cart turns dead space into a 20-bottle spice and oil pantry.',
    productLabel: 'Shop 6-Inch Slim Rolling Gap Carts on Amazon',
    productUrl: 'https://www.amazon.com/s?k=slim+rolling+storage+cart+6+inch&tag=renterglowup-20',
    paragraphs: [
      'Most small apartments treat pantry storage like an afterthought. In my last place, my cooking oils, vinegar, foil, and spices were taking over half of the only usable counter space—until I noticed the dusty six-inch gap sitting completely empty next to the fridge.',
      'One quick tip before you order: measure the gap at the baseboard, not up at the wall. Baseboards steal half an inch that can stop a cart from sliding smoothly. Once you have the real width, a 3-tier slim rolling cart snaps together in under ten minutes with zero tools.',
      'Everything rolls out when you are cooking and disappears cleanly when you are done. On move-out day, you just roll it straight out the door.'
    ],
    steps: [
      'Measure the narrowest point between your fridge and wall/counter (check the baseboard!).',
      'Snap the slim rolling cart shelves together—no screwdriver required.',
      'Load heavy bottles (oils, sauces) on the bottom tier so it glides smoothly without tipping.'
    ]
  },
  {
    slug: 'day-04-no-drill-curtains',
    day: 'Day 4',
    name: 'No-drill curtains',
    alt: 'Sheer white curtains on a tension rod, hung over mini blinds',
    category: 'Windows',
    time: '10 min',
    title: 'How to Hide Ugly Rental Blinds Without Touching a Drill',
    summary: 'You do not have to take down your landlord’s plastic mini blinds—just layer lightweight sheer curtains right over them with a heavy-duty tension rod.',
    productLabel: 'Shop Heavy-Duty No-Drill Tension Rods on Amazon',
    productUrl: 'https://www.amazon.com/s?k=heavy+duty+no+drill+tension+rod&tag=renterglowup-20',
    paragraphs: [
      'Nothing screams "temporary rental" louder than bent plastic mini blinds or clattering vertical blinds. Taking them down usually means storing bulky hardware in your tiny closet and risking broken brackets when you try to reinstall them.',
      'The easiest workaround is leaving the blinds right where they are and hiding them. A heavy-duty twist-lock tension rod sits snugly inside the window frame with rubberized end caps that grip without scuffing paint. Pair it with lightweight sheer linen curtains so the rod never sags.',
      'It softens the daylight, hides the plastic slats, and untwists in ten seconds when you pack up.'
    ],
    steps: [
      'Measure the inside width of your window frame.',
      'Thread lightweight sheer curtain panels onto a heavy-duty rubber-tipped tension rod.',
      'Twist-lock the rod firmly near the top of the inside frame and adjust the folds.'
    ]
  },
  {
    slug: 'day-05-bathroom-counter-reset',
    day: 'Day 5',
    name: 'Bathroom reset',
    alt: 'Two amber pump bottles on a wooden tray by a bathroom sink',
    category: 'Bathroom',
    time: '10 min',
    title: 'The 10-Minute Bathroom Reset That Ends the "Dorm Sink" Look',
    summary: 'Mismatched plastic soap and lotion bottles make a tiny bathroom feel twice as cluttered. One quick swap calms the entire counter.',
    productLabel: 'Shop Shatterproof Amber Soap Dispensers on Amazon',
    productUrl: 'https://www.amazon.com/s?k=amber+soap+dispenser+set+shatterproof&tag=renterglowup-20',
    paragraphs: [
      'Small rental bathrooms rarely have enough counter space, and loud neon plastic soap bottles make a tiny sink feel chaotic the second you walk in. You do not need new tile or a new vanity to fix the mood—you just need to cut the visual noise.',
      'I swapped my mismatched bottles for a pair of shatterproof amber pump dispensers (skip real glass if you have a slippery porcelain sink!) and grouped daily essentials on one slim tray. It took ten minutes and made my morning routine feel noticeably calmer.',
      'Best part: you keep refilling the same bottles for years, and they move right into your next apartment.'
    ],
    steps: [
      'Clear every single item off your bathroom counter and wipe it down.',
      'Decant hand soap and lotion into matching shatterproof amber pump bottles.',
      'Keep only 2–3 daily items on a small tray and tuck the rest under the sink.'
    ]
  },
  {
    slug: 'day-06-mirror-light-bounce',
    day: 'Day 6',
    name: 'The mirror trick',
    alt: 'Full-length mirror leaning on a wall, reflecting a bright window',
    category: 'Illusion',
    time: '2 min',
    title: 'The $0 Mirror Trick That Makes a Dark Rental Look Twice as Bright',
    summary: 'Before buying a single lamp, move your full-length mirror directly across from your nearest window. Instant daylight bounce with zero nails.',
    productLabel: 'Shop Leaning Full-Length Mirrors on Amazon',
    productUrl: 'https://www.amazon.com/s?k=leaning+full+length+mirror&tag=renterglowup-20',
    paragraphs: [
      'Not every apartment upgrade needs a shopping cart. If your hallway or bedroom only gets one small window, chances are a dark corner is eating up all the natural light.',
      'Try leaning a full-length mirror directly opposite—or at a slight angle across from—your brightest window. It acts like a second window, bouncing daylight deeper into the room and tricking your eye into seeing extra square footage.',
      'Zero nails, zero wall anchors, and if you already own a leaning mirror, it costs literally $0.'
    ],
    steps: [
      'Identify the wall that gets direct daylight from your nearest window.',
      'Place a sturdy leaning full-length mirror on the opposite wall (use a non-slip rug pad underneath on slick floors).',
      'Angle it slightly toward the darkest corner of the room to bounce light where you need it.'
    ]
  },
  {
    slug: 'day-07-safe-peel-and-stick-backsplash',
    day: 'Day 7',
    name: 'Safe backsplash',
    alt: "White peel-and-stick tile going up over blue painter's tape",
    category: 'Kitchen',
    time: '25 min',
    title: 'Stop Sticking Peel-and-Stick Tile Directly to Rental Drywall (Do This Instead)',
    summary: 'Peel-and-stick tile can rip landlord paint right off the wall. Put wide painter’s tape down first so it holds strong and peels off clean.',
    productLabel: 'Shop Renter-Friendly Peel & Stick Tile on Amazon',
    productUrl: 'https://www.amazon.com/s?k=peel+and+stick+backsplash+tile+renter+friendly&tag=renterglowup-20',
    paragraphs: [
      'Peel-and-stick backsplash tiles look amazing in videos, but here is the truth most creators skip: many of them have adhesive strong enough to pull cheap apartment paint—and even drywall paper—right off the wall when you move out.',
      'The deposit-safe workaround is simple: lay down a clean, edge-to-edge layer of wide painter’s tape across the backsplash area first, then apply your peel-and-stick tiles directly onto the tape. The tiles grip the tape tightly, while the painter’s tape protects the landlord’s paint underneath.',
      'When your lease ends, you peel from the painter’s tape edge and leave a spotless wall behind.'
    ],
    steps: [
      'Clean and dry the wall thoroughly so dust does not weaken the tape.',
      'Apply wide blue or green painter’s tape smoothly across the entire backsplash zone.',
      'Stick your peel-and-stick tiles directly over the tape, trimming neatly around outlets with scissors.'
    ]
  },
  {
    slug: 'day-08-hide-tv-desk-cords',
    day: 'Day 8',
    name: 'Hidden cords',
    alt: 'TV cords bundled in one black fabric sleeve behind a stand leg',
    category: 'Living Room',
    time: '5 min',
    title: 'Hide Every TV and Desk Cord in 5 Minutes (No Wall Adhesive)',
    summary: 'Nothing kills a cozy living room faster than a tangle of black wires. A fabric cable sleeve bundles everything cleanly without touching the drywall.',
    productLabel: 'Shop Fabric Cable Management Sleeves on Amazon',
    productUrl: 'https://www.amazon.com/s?k=fabric+cable+management+sleeve&tag=renterglowup-20',
    paragraphs: [
      'You can have a great couch, warm lighting, and a clean rug—and a pile of tangled black power cords under the TV or desk will still make the whole corner feel messy. Sticky plastic wall raceways are risky on rental paint because their foam tape often rips drywall when removed.',
      'Instead, zip all of your loose cables into a single flexible fabric or neoprene cable sleeve and tuck the bundle behind the leg of your TV stand or desk. In five minutes, six messy wires become one clean line—zero wall contact, zero residue.'
    ],
    steps: [
      'Unplug and untangle your TV or desk cords so they lie flat together.',
      'Zip or wrap them inside a matching white or black fabric cable sleeve.',
      'Route the single bundled line behind the furniture leg out of sight.'
    ]
  },
  {
    slug: 'day-09-no-nightstand-bedside-tray',
    day: 'Day 9',
    name: 'The bedside tray',
    alt: 'Wooden tray clamped to a bed frame, holding a glass and a phone',
    category: 'Bedroom',
    time: '2 min',
    title: 'No Room for a Nightstand? Try This Clamp-On Bedside Tray',
    summary: 'When your bed barely fits between the wall and the closet door, a clamp-on bedside shelf gives you a sturdy spot for your phone and water with zero floor space.',
    productLabel: 'Shop Clamp-On Bedside Shelf Trays on Amazon',
    productUrl: 'https://www.amazon.com/s?k=clamp+on+bedside+shelf+tray&tag=renterglowup-20',
    paragraphs: [
      'Small city bedrooms love making you choose between opening the closet door or having a nightstand. For months I was setting my phone and water glass on the floor because there were literally four inches of clearance beside my bed.',
      'A padded clamp-on bedside tray solved it in two minutes. It twists tightly onto the side rail of your bed frame (with felt pads so it does not scratch wood or metal) and gives you a sturdy mini-table right at arm’s reach—using zero floor space.'
    ],
    steps: [
      'Check the thickness of your bed frame side rail before ordering.',
      'Slide the padded clamp onto the rail near the head of the bed.',
      'Tighten the hand-screw until snug—no tools needed.'
    ]
  },
  {
    slug: 'day-10-no-nail-gallery-wall',
    day: 'Day 10',
    name: 'No-nail gallery',
    alt: 'Six framed prints in a grid above a sofa',
    category: 'Walls',
    time: '15 min',
    title: 'Build a No-Nail Gallery Wall That Won’t Cost Your Deposit',
    summary: 'Stop living with blank white apartment walls. Velcro-style picture hanging strips hold lightweight frames securely and peel off clean.',
    productLabel: 'Shop Command Picture Hanging Strips on Amazon',
    productUrl: 'https://www.amazon.com/s?k=command+picture+hanging+strips&tag=renterglowup-20',
    paragraphs: [
      'Blank white walls are the fastest way to make an apartment feel like a hotel room you never unpacked in. Most renters skip wall art because they do not want to patch and paint twenty nail holes at the end of the lease.',
      'Velcro-style Command Picture Hanging Strips are the gold standard for lightweight acrylic/plastic frames—as long as you follow the one rule everyone ignores: press the wall strip firmly for 30 seconds and wait one full hour before clicking the frame on. That wait lets the adhesive bond properly so nothing crashes at 3 AM.',
      'When you move out, pull the tab straight down parallel to the wall (never outward!) for a clean, mark-free release.'
    ],
    steps: [
      'Wipe the wall with rubbing alcohol (not household glass cleaner, which leaves residue).',
      'Click the Velcro pairs together, stick them to the frame, press onto the wall for 30 seconds, then gently pull the frame off.',
      'Wait 1 full hour for the wall strips to cure, then click your frame right back on.'
    ]
  },
  {
    slug: 'day-11-hide-ugly-rental-carpet',
    day: 'Day 11',
    name: 'Carpet cover-up',
    alt: 'Large terracotta patterned rug covering beige carpet',
    category: 'Flooring',
    time: '10 min',
    title: 'How to Hide Stained Beige Rental Carpet in 10 Minutes',
    summary: 'You cannot rip out landlord carpet, so cover 70% of it with a flat-weave washable rug anchored under your bed or couch legs.',
    productLabel: 'Shop Washable Flat-Weave Area Rugs on Amazon',
    productUrl: 'https://www.amazon.com/s?k=washable+flat+weave+area+rug&tag=renterglowup-20',
    paragraphs: [
      'Stained, flattened beige apartment carpet is the #1 mood-killer in rentals. You obviously cannot rip it up, and tiny 3x5 accent rugs only draw more attention to the carpet around them.',
      'The real fix is going bigger than you think: unroll a large, low-pile flat-weave washable rug and anchor the front legs of your bed or sofa right on top of it so it never bunches up. Ten minutes later, 70% of the beige disappears—and the whole rug rolls up and moves with you.'
    ],
    steps: [
      'Measure your bed or sofa footprint so the rug extends at least 18–24 inches past the sides.',
      'Vacuum the rental carpet thoroughly before laying the new rug down.',
      'Anchor the front legs of your bed or couch onto the rug to prevent rippling.'
    ]
  },
  {
    slug: 'day-12-behind-the-door-storage',
    day: 'Day 12',
    name: 'Behind the door',
    alt: 'Grey pocket organizer hanging on the back of a white door',
    category: 'Storage',
    time: '5 min',
    title: 'Use the Dead Space Behind Your Bedroom Door',
    summary: 'Closet bursting? A padded over-the-door organizer adds 20+ pounds of hidden storage without scratching landlord paint.',
    productLabel: 'Shop Padded Over-the-Door Organizers on Amazon',
    productUrl: 'https://www.amazon.com/s?k=padded+over+the+door+organizer&tag=renterglowup-20',
    paragraphs: [
      'When your apartment closet barely fits your coats, the back of your bedroom or pantry door is free vertical real estate. Cheap bare-metal hooks can scratch up white rental door paint, so always look for padded brackets (or slip thin felt pads under the hooks).',
      'In five minutes, shoes, cleaning sprays, or extra toiletries are off the floor—and the door still closes smoothly.'
    ],
    steps: [
      'Check the clearance at the top of your door so the bracket does not rub the frame.',
      'Hang the padded over-the-door hooks evenly across the top edge.',
      'Load heavier items into the lower pockets to keep the organizer balanced.'
    ]
  },
  {
    slug: 'day-13-cozy-bedroom-lighting',
    day: 'Day 13',
    name: 'The bedroom lamp',
    alt: 'Mushroom lamp glowing on a stool beside a bed at night',
    category: 'Lighting',
    time: '3 min',
    title: 'Retire the "Big Light" in Your Bedroom in 3 Minutes',
    summary: 'One warm 2700K plug-in lamp in a dark corner + a smart plug changes your entire evening mood—zero rewiring.',
    productLabel: 'Shop Plug-In Rice Paper & Mushroom Lamps on Amazon',
    productUrl: 'https://www.amazon.com/s?k=rice+paper+table+lamp+warm+light&tag=renterglowup-20',
    paragraphs: [
      'Trying to unwind at 10 PM under a blinding overhead ceiling light never works. You do not need hardwired sconces to get hotel-style lighting—just one warm plug-in rice paper or mushroom lamp tucked into a corner with a 2700K bulb.',
      'Plug it into a cheap smart plug so you can turn it off from bed without getting up. Three minutes, zero tools, instant calm.'
    ],
    steps: [
      'Pick one dark corner opposite your bed.',
      'Screw a warm 2700K LED bulb into a plug-in rice paper or mushroom lamp.',
      'Connect it to a smart plug so you can control it from your phone.'
    ]
  },
  {
    slug: 'day-14-renter-entryway-drop-zone',
    day: 'Day 14',
    name: 'The drop zone',
    alt: 'Slim wooden shoe rack by a front door, keys on a wall hook',
    category: 'Entryway',
    time: '15 min',
    title: 'The 15-Minute Renter Entryway Drop Zone',
    summary: 'Stop tripping over shoes the second you walk in. A slim freestanding shoe rack + one Command key hook packs up in 5 minutes on move-out day.',
    productLabel: 'Shop Slim Freestanding Entryway Shoe Racks on Amazon',
    productUrl: 'https://www.amazon.com/s?k=slim+freestanding+entryway+shoe+rack&tag=renterglowup-20',
    paragraphs: [
      'Most apartments drop you straight from the front door into the living room with zero mudroom or coat closet. Within a week, shoes pile up by the door and keys disappear into the couch.',
      'A narrow freestanding shoe cabinet or rack takes up less than 10 inches of depth, gives you a flat top for a small catchall tray, and pairs with one Command hook for keys. Fifteen minutes to set up, zero wall holes, and everything moves with you.'
    ],
    steps: [
      'Measure the narrow wall beside your front door (make sure the door swings completely clear).',
      'Place a slim freestanding shoe rack against the wall.',
      'Add one Command hook at eye level for keys and a small bowl on top for everyday carry.'
    ]
  }
];

const N = posts.length;
const SITE = 'https://ygmackilla.github.io/spaceshift';
const photo = (p, small) => `img/day-${p.day.replace('Day ', '').padStart(2, '0')}${small ? '-s' : ''}.webp`;
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// One picture cut into strips that sit out of line, the site's signature.
const slices = (src, alt, n, extra = '') =>
  `<div class="slices ${extra}" role="img" aria-label="${attr(alt)}" style="--n:${n}">${Array.from({ length: n }, (_, i) => `<span style="--i:${i}"><img src="${src}" alt="" /></span>`).join('')}</div>`;

// Little extras: a wavy sticker edge and the four-point sparkle.
const burst = (n, a, b) => {
  const at = (k, r) => `${(r * Math.cos((k * Math.PI) / n)).toFixed(1)} ${(r * Math.sin((k * Math.PI) / n)).toFixed(1)}`;
  let d = `M${at(0.5, (a + b) / 2)}`;
  for (let k = 1; k <= 2 * n; k++) d += `Q${at(k, k % 2 ? b - 3 : a + 3)} ${at(k + 0.5, (a + b) / 2)}`;
  return `${d}Z`;
};
const star = '<svg class="star" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0c2 13 7 18 20 20-13 2-18 7-20 20-2-13-7-18-20-20 13-2 18-7 20-20z" /></svg>';
const HERO_ALT = 'A bright rental room with a pink inflatable armchair, a fluffy blue rug, a beaded curtain and a CD boombox';
const BOOK_ALT = 'A pink planner covered in stickers on a fluffy blue rug, with gel pens and CDs';

function layout({ title, description, root = '.', body, head = '', scripts = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | SpaceShift</title>
  <meta name="description" content="${attr(description)}" />
  <meta name="theme-color" content="#b9dcff" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Nunito:wght@500..900&family=VT323&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${root}/style.css" />${head}
</head>
<body>
  <nav>
    <a class="brand" href="${root}/index.html"><span>Space</span><span>Shift</span></a>
    <div class="nav-links">
      <a href="${root === '.' && head ? '' : `${root}/index.html`}#guides">Guides</a>
      <a href="${root}/about.html">About</a>
      <a href="${root}/privacy.html">Disclosure</a>
    </div>
  </nav>
${body}
  <footer>
    <p class="foot-mark" aria-hidden="true"><span>Space</span><span>Shift</span></p>
    <div class="foot-row">
      <p>${DISCLOSURE}<br />Photos are AI-generated to show each idea.</p>
      <p><a href="${root}/index.html">Home</a> <a href="${root}/about.html">About</a> <a href="${root}/privacy.html">Privacy &amp; Disclosure</a></p>
    </div>
  </footer>${scripts}
</body>
</html>
`;
}

// 1. Home page. guide-wheel.js builds the wheel from the .card list, so a new post is all it needs.
const cardsHtml = posts.map((p) => `
      <article class="card" data-category="${p.category}" data-time="${p.time}">
        <a class="card-photo" href="guides/${p.slug}.html" tabindex="-1" aria-hidden="true"><img src="${photo(p)}" data-small="${photo(p, true)}" alt="" width="960" height="960" loading="lazy" /></a>
        <h3><a href="guides/${p.slug}.html">${p.name}</a></h3>
        <p class="card-title">${p.title}</p>
        <p class="card-meta">${p.category}, ${p.time}<a href="${p.productUrl}" target="_blank" rel="noopener noreferrer" aria-label="Shop ${attr(p.name)} on Amazon">Shop</a></p>
      </article>`).join('');

const shops = [
  ['Lighting', 'Clip-on shades, magnetic LEDs and warm lamps', 'renter+friendly+warm+lighting+lamps'],
  ['Kitchen', '6-inch gap carts and renter-safe backsplashes', 'small+apartment+kitchen+storage+organizer'],
  ['Storage', 'Tension rods, over-door racks and cord sleeves', 'no+drill+renter+storage+command+strips'],
  ['Bed and bath', 'Washable rugs, clamp trays and spa dispensers', 'washable+area+rug+small+bedroom+reset'],
];

const FILTERS = {
  Lighting: ['Lighting', 'Illusion'],
  Kitchen: ['Kitchen'],
  Storage: ['Storage', 'Entryway'],
  'Bed and bath': ['Bedroom', 'Bathroom'],
  'Walls and floors': ['Walls', 'Windows', 'Flooring', 'Living Room'],
};

fs.writeFileSync(
  path.join(siteDir, 'index.html'),
  layout({
    title: 'Small-Space Upgrades for Renters',
    description: `${N} renter-friendly room upgrades. No drill, no renovation, under 30 minutes each, and they all pack up when you move.`,
    head: `
  <link rel="stylesheet" href="./guide-wheel.css" />
  <meta property="og:title" content="SpaceShift: small space, shifted" />
  <meta property="og:image" content="${SITE}/img/hero-share.jpg" />
  <link rel="preload" as="image" href="img/hero-m.webp" media="(max-width: 860px)" />`,
    body: `
  <header class="hero">
    <div class="hero-text">
      <h1>Small space, shifted.</h1>
      <p>Upgrades for renters. No drill, no renovation, no landlord drama. Each one takes under 30 minutes and moves out when you do.</p>
      <a class="btn" href="#guides">Spin the wheel</a>
    </div>
    <div class="hero-photo">
      ${slices('img/hero.webp', HERO_ALT, 5).replace(/<img src="img\/hero\.webp" alt="" \/>/g, '<picture><source media="(max-width: 860px)" srcset="img/hero-m.webp" /><img src="img/hero.webp" alt="" /></picture>')}
      <p class="sticker"><svg viewBox="-50 -50 100 100" aria-hidden="true"><path d="${burst(14, 49, 41)}" /></svg><span>No drill needed</span></p>
      ${star}${star}
    </div>
  </header>

  <section class="gw" id="guides" aria-labelledby="gw-title">
    <div class="gw-stage">
      <div class="gw-side">
        <h2 id="gw-title">Spin to your next fix</h2>
        <p class="gw-hint">Scroll or drag the wheel, or <a href="#all-guides">see all ${N}</a>.</p>
      </div>
    </div>
  </section>

  <main>
    <section class="book-of" id="all-guides">
      <div class="book-head">
        <h2>The lookbook</h2>
        <div class="filter-bar" role="group" aria-label="Filter guides by room">
          <button class="filter-btn" type="button" aria-pressed="true" data-filter="">All ${N}</button>${Object.entries(FILTERS).map(([k, v]) => `
          <button class="filter-btn" type="button" aria-pressed="false" data-filter="${v.join('|')}">${k}</button>`).join('')}
        </div>
      </div>
      <div class="grid">${cardsHtml}
      </div>
    </section>

    <section class="shop">
      <div class="shop-head">
        <h2>Shop the room</h2>
        <p>${DISCLOSURE}</p>
      </div>
      <ul>${shops.map(([name, text, q]) => `
        <li><a href="https://www.amazon.com/s?k=${q}&tag=renterglowup-20" target="_blank" rel="noopener noreferrer"><strong>${name}</strong><span>${text}</span></a></li>`).join('')}
      </ul>
    </section>

    <section class="soon">
      <img src="img/book.webp" alt="${BOOK_ALT}" width="1800" height="1196" loading="lazy" />
      <div>
        <h2>The book is coming</h2>
        <p>The 30-Minute Renter Glow-Up Book &amp; Planner: deposit-safe room resets, zero-drill hacks, and a printable move-in and move-out checklist.</p>
      </div>
    </section>
  </main>
`,
    scripts: `
  <script>
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn));
      const rooms = btn.dataset.filter ? btn.dataset.filter.split('|') : null;
      document.querySelectorAll('.grid .card').forEach((card) => {
        card.hidden = Boolean(rooms) && !rooms.includes(card.dataset.category);
      });
    }));
  </script>
  <script src="./guide-wheel.js"></script>`,
  })
);

// 2. Guide pages
posts.forEach((p, i) => {
  const near = (q, label) => q ? `
      <a href="${q.slug}.html"><img src="../${photo(q, true)}" alt="" width="420" height="420" loading="lazy" /><span>${label}</span><strong>${q.name}</strong></a>` : '';
  fs.writeFileSync(
    path.join(guidesDir, `${p.slug}.html`),
    layout({
      title: p.title,
      description: p.summary,
      root: '..',
      head: `
  <meta property="og:title" content="${attr(p.title)}" />
  <meta property="og:image" content="${SITE}/${photo(p)}" />`,
      body: `
  <main class="guide">
    <header class="guide-top">
      <div>
        <p class="guide-meta">${p.day}. ${p.category}, install time ${p.time}</p>
        <h1>${p.title}</h1>
        <p class="disclosure">${DISCLOSURE}</p>
      </div>
      ${slices(`../${photo(p)}`, p.alt, 5)}
    </header>
    <div class="guide-text">
      ${p.paragraphs.map((t) => `<p>${t}</p>`).join('\n      ')}
    </div>
    <section class="steps">
      <h2>Three steps</h2>
      <ol>
        ${p.steps.map((s) => `<li>${s}</li>`).join('\n        ')}
      </ol>
      <div class="guide-actions">
        <a class="btn" href="${p.productUrl}" target="_blank" rel="noopener noreferrer">${p.productLabel}</a>
        <a class="link" href="../index.html#${p.slug}">Back to the wheel</a>
      </div>
    </section>
    <nav class="near" aria-label="More guides">${near(posts[i - 1], 'Previous')}${near(posts[i + 1], 'Next')}
    </nav>
  </main>
`,
    })
  );
});

// 3. About page
fs.writeFileSync(
  path.join(siteDir, 'about.html'),
  layout({
    title: 'About',
    description: 'SpaceShift is deposit-safe room upgrades for renters: zero drilling, zero permanent glue, completely reversible.',
    body: `
  <main class="guide">
    <header class="guide-top">
      <div>
        <h1>Room Resets That Actually Stick</h1>
      </div>
      ${slices('img/hero-m.webp', HERO_ALT, 5)}
    </header>
    <div class="guide-text">
      <p>SpaceShift started with a simple frustration: most home makeover advice assumes you own the walls, have a garage full of power tools, and can afford to leave upgrades behind when a lease ends.</p>
      <p>Every guide on <strong>ygmackilla.github.io/spaceshift</strong> follows the same deposit-safe rules: zero drilling, zero permanent glue, under 30 minutes to install, and completely reversible on move-out day.</p>
      <p>Whether you are fixing harsh overhead lighting, rescuing a 6-inch kitchen gap, or hiding ugly rental blinds, our goal is to help your apartment feel like home without risking a dollar of your security deposit.</p>
      <p><a class="btn" href="index.html#guides">Browse the ${N} guides</a></p>
    </div>
  </main>
`,
  })
);

// 4. Privacy and affiliate disclosure page
fs.writeFileSync(
  path.join(siteDir, 'privacy.html'),
  layout({
    title: 'Affiliate Disclosure & Privacy Policy',
    description: 'How SpaceShift earns from Amazon links, and what this site does and does not collect.',
    body: `
  <main class="guide">
    <header class="guide-top plain">
      <h1>Affiliate Disclosure &amp; Privacy Policy</h1>
    </header>
    <div class="guide-text">
      <p><strong>Amazon Associates Disclosure:</strong> ${DISCLOSURE}</p>
      <p>When you click a product link on <strong>ygmackilla.github.io/spaceshift</strong> and make a qualifying purchase on Amazon, we may earn a small commission at no extra cost to you. We only feature renter-safe, reversible products that fit our zero-drill guidelines.</p>
      <p><strong>Privacy:</strong> This static site does not collect, store, or sell personal data. External links to Amazon or Instagram are governed by those platforms' respective privacy policies.</p>
      <p><a class="link" href="index.html">Back to home</a></p>
    </div>
  </main>
`,
  })
);

// 5. Deploy & SEO files (robots.txt, sitemap.xml)
fs.writeFileSync(
  path.join(siteDir, 'robots.txt'),
  'User-agent: *\nAllow: /\nSitemap: https://ygmackilla.github.io/spaceshift/sitemap.xml\n'
);
const urls = [
  'https://ygmackilla.github.io/spaceshift/',
  'https://ygmackilla.github.io/spaceshift/about.html',
  'https://ygmackilla.github.io/spaceshift/privacy.html',
  ...posts.map(p => `https://ygmackilla.github.io/spaceshift/guides/${p.slug}.html`)
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(siteDir, 'sitemap.xml'), sitemap);

console.log(`Built index.html, about.html, privacy.html, robots.txt, sitemap.xml, and ${posts.length} guide pages in site/guides/.`);
