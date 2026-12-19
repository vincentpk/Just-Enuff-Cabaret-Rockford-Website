// ============================================================
// SITE DATA - edit this file to update content across the site
// ============================================================

export const business = {
  name: 'Just Enuff Cabaret',
  tagline: 'Where the Night Comes Alive',
  description:
    "Rockford's premier gentlemen's club and adult nightlife destination, minutes from I-90/I-39.",
  address: {
    street: '1609 S Alpine Rd',
    city: 'Rockford',
    state: 'IL',
    zip: '61108'
  },
  phone: '(815) 399-4600',
  phoneHref: 'tel:+18153994600',
  email: 'info@justenuffcabaret.com',
  hours: 'Open 7 Nights a Week · 4 PM – 2 AM',
  hoursShort: 'Mon–Sun 4 PM – 2 AM',
  geo: { lat: 42.251742, lng: -89.029279 },
  // Google Business Profile link (shows reviews, photos, hours)
  mapsUrl: 'https://maps.app.goo.gl/5UzjVGqgUzbCU1H76',
  // Launches turn-by-turn navigation directly
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Just+Enuff+Cabaret%2C+1609+S+Alpine+Rd%2C+Rockford%2C+IL+61108',
  mapsEmbed:
    'https://www.google.com/maps?q=Just+Enuff+Cabaret+1609+S+Alpine+Rd+Rockford+IL+61108&output=embed',
  // 2026 ED Award nomination. Update the category/label if we win, or delete this
  // whole block when the awards wrap to remove the homepage callout and schema.
  award: {
    label: '2026 ED Award Nominee',
    category: 'Small Club of the Year (Central Region)',
    // voteUrl: voting closed Aug 2026. Restore this line to bring back the
    // "Vote for Us" button for a future awards cycle.
    // voteUrl: 'https://theedawards.com/',
    announcementUrl: 'https://exoticdancer.com/the-2026-ed-award-club-nominations-are-announced/'
  },
  // Used in footer links and SEO structured data (sameAs)
  socialLinks: [
    { label: 'Instagram', url: 'https://www.instagram.com/justenuffrockford/' },
    { label: 'Facebook', url: 'https://www.facebook.com/share/1CXcczV9Qs/' },
    { label: 'Snapchat', url: 'https://snapchat.com/t/1hTkMjS7' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@justenuff1609' },
    { label: 'X', url: 'https://x.com/justenuff1609' }
  ],
  get socials() {
    return this.socialLinks.map((s) => s.url);
  }
};

// Monday to Wednesday all-evening deal. Runs alongside (and longer than) the
// happy hour below, so both bands show. Set to null to remove it everywhere.
export const weeknightSpecial = {
  eyebrow: 'Monday to Wednesday',
  days: 'Free Cover',
  time: '4 PM to 11 PM',
  items: [
    { name: 'Cover Charge', price: 'FREE' },
    { name: 'Every Beer', price: '$4' }
  ]
};

// Weekday happy hour specials (shown as a homepage band + on the menu page).
// Edit prices/items here, or delete this block to remove the banner everywhere.
export const happyHour = {
  days: 'Monday to Friday',
  time: '4 PM to 6 PM',
  items: [
    { name: 'Whole Pizza', price: '$1' },
    { name: 'Domestic Beers', price: '$4' },
    { name: 'Select Shots', price: '$5' },
    { name: 'Imported Beers', price: '$5' }
  ]
};

// Nearby cities we want to rank for (used in copy + directions)
export const serviceAreas = [
  { city: 'Chicago, IL', drive: '~90 min via I-90 W', desc: 'Take I-90 West toward Rockford, exit at US-20 W / S Alpine Rd.' },
  { city: 'Elgin, IL', drive: '~55 min via I-90 W', desc: 'Straight shot up I-90 West. An easy night out from the Fox Valley.' },
  { city: 'Aurora / Naperville, IL', drive: '~75 min via I-88 & I-39', desc: 'I-88 West to I-39 North into Rockford.' },
  { city: 'Lake Geneva, WI', drive: '~45 min via US-12 & IL-173', desc: 'US-12 South to IL-173 West, then south on I-90 / Alpine Rd.' },
  { city: 'Madison, WI', drive: '~70 min via I-39/90 S', desc: 'I-39/90 South straight into Rockford.' },
  { city: 'Milwaukee, WI', drive: '~85 min via I-43 & I-90', desc: 'I-43 South to I-90 West toward Rockford.' },
  { city: 'Beloit / Janesville, WI', drive: '~30 min via I-39/90 S', desc: 'The closest club to southern Wisconsin. Straight down I-39/90, almost all interstate.' },
  { city: 'DeKalb, IL', drive: '~45 min via IL-23 & I-39', desc: 'North on I-39 to US-20 W / Alpine Rd.' },
  { city: 'Dixon / Sterling, IL', drive: '~50 min via IL-2 & I-88', desc: 'North on IL-2 along the Rock River, or I-88 East to I-39 North.' }
];

// Dancers - add a photo (1080 × 1440 px, portrait) to /public/images/dancers/
// and set `image` to its path. Leave image: null to show a "coming soon" slot.
// Order here does not matter: the roster is sorted alphabetically automatically
// (see `dancers` below). Just add new entertainers anywhere in this list.
const dancerRoster = [
  { name: 'Layla', image: '/images/dancers/layla.jpg' },
  { name: 'Mama Daisey', image: '/images/dancers/mama-daisey.jpg' },
  { name: 'April', image: '/images/dancers/april.jpg' },
  { name: 'Chanel', image: '/images/dancers/chanel.jpg' },
  { name: 'Lacey', image: '/images/dancers/lacey.jpg' },
  { name: 'Kimberly', image: '/images/dancers/kimberly.jpg' },
  { name: 'Ivy', image: '/images/dancers/ivy.jpg' },
  { name: 'Paris', image: '/images/dancers/paris.jpg' },
  { name: 'Coco', image: '/images/dancers/coco.jpg' },
  { name: 'Alexa', image: '/images/dancers/alexa.jpg' },
  { name: 'Nikki', image: '/images/dancers/nikki.jpg' },
  { name: 'Nina', image: '/images/dancers/nina.jpg' },
  { name: 'Vanilla', image: '/images/dancers/vanilla.jpg' },
  { name: 'Marie', image: '/images/dancers/marie.jpg' },
  { name: 'Bri Rain', image: '/images/dancers/bri-rain.jpg' },
  { name: 'Willow', image: '/images/dancers/willow.jpg' },
  { name: 'Rosé', image: '/images/dancers/rose.jpg' },
  { name: 'Juliet', image: '/images/dancers/juliet.jpg' },
  { name: 'Niya', image: '/images/dancers/niya.jpg' },
  { name: 'Gianna', image: '/images/dancers/gianna.jpg' },
  { name: 'Jasmine', image: '/images/dancers/jasmine.jpg' },
  { name: 'Esme', image: '/images/dancers/esme.jpg' },
  { name: 'Kali', image: '/images/dancers/kali.jpg' },
  { name: 'Giselle', image: '/images/dancers/giselle.jpg' }
];

// Full roster, sorted A-Z (accent-aware, so Rosé sorts under R).
export const dancers = [...dancerRoster].sort((a, b) =>
  a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })
);

// The three shown on the homepage. Edit these names to change who is featured.
const featuredNames = ['April', 'Chanel', 'Lacey'];
export const featuredDancers = featuredNames
  .map((n) => dancerRoster.find((d) => d.name === n))
  .filter(Boolean);

// Events - drop flyers (1080 × 1440 px, portrait) into /public/images/events/
// and add them here.
//   date: ISO format 'YYYY-MM-DD'. Events automatically disappear from the
//         site the day after their date passes. No need to delete old ones,
//         but feel free to clean up this list occasionally.
//   desc: shown under the flyer and used for SEO event listings.
// Optional per-event fields:
//   price: 10      -> shows "$10 admission" in Google event listings (use 0 for free entry)
//   (leave price off if cover is undecided; Google will simply omit pricing)
//   fbUrl: '...'   -> adds an "RSVP on Facebook" link to the event card + links the
//                     Facebook event in Google's event data
//   endDate: '2026-11-15' -> for anything running over multiple days (a drive,
//                     a week-long promo). The card then reads "October 16 to
//                     November 15" and the event stays listed until the END
//                     date passes rather than the start date.
export const events = [
  {
    title: 'Amateur Dance Contest',
    date: '2026-08-12',
    price: 10,
    fbUrl: 'https://www.facebook.com/share/1LnWC2uTNv/',
    desc: 'Think you have what it takes? Compete for cash prizes: $250 for 1st place, $150 for 2nd, and $100 for 3rd. DM us on Instagram or Facebook @justenuffrockford to enter. 21+, full bar, please drink responsibly.',
    image: '/images/events/amateur-dance-contest.jpg'
  },
  {
    title: 'Mexican Independence Day',
    date: '2026-09-16',
    desc: 'Celebrate Dia de la Independencia with us. $1 pizza all night and $5 micheladas from 4 to 7 PM. Wednesday September 16th at Just Enuff Cabaret. 21+, full bar, please drink responsibly.',
    image: '/images/events/mexican-independence-day.jpg'
  },
  {
    title: 'Body Paint Night',
    date: '2026-09-19',
    fbUrl: 'https://www.facebook.com/share/1BXwdoGmNK/',
    desc: 'Come see your favorite entertainers covered in paint. One night only, Saturday September 19th at Just Enuff Cabaret. 21+, full bar, please drink responsibly.',
    image: '/images/events/body-paint-night.jpg'
  },
  {
    title: 'Thanksgiving Food Drive',
    date: '2026-10-19',
    endDate: '2026-11-12',
    fbUrl: 'https://www.facebook.com/share/19utLxRYSY/',
    desc: 'Running Mondays through Thursdays, October 19th to November 12th. Bring in 3 or more non-perishable food items and your cover is free any Monday through Thursday you donate. For every can or box dropped off, Just Enuff donates $1 to a local Rockford food pantry, and all the food collected goes there too. Most needed: canned goods, soup, pasta, rice, stuffing, and peanut butter. 21+, full bar, please drink responsibly.',
    image: '/images/events/thanksgiving-food-drive.jpg'
  },
  {
    // Prepaid package. `ticketUrl` renders a Buy button on the event card and
    // becomes the offer URL in the Event schema. Paste the Shift4 payment link
    // here once it is created, and set a second link if you publish a
    // two-guest option.
    title: "New Year's Eve Package",
    date: '2026-12-31',
    price: 75,
    ticketUrl: 'https://pay.shift4.com/link_H5AXnJO32lPrFeoFFyAtmVcV',
    ticketLabel: 'Buy Package - $75',
    desc: "Ring in 2027 with the all-inclusive package: steak dinner, a bottle of champagne, a VIP dance, cover waived, and a Just Enuff t-shirt. $75 per person in advance or $100 at the door. Thursday December 31st, doors at 4 PM until 2 AM. Bring your emailed receipt and photo ID to redeem. Limited and non-refundable, so book ahead. 21+, full bar, please drink responsibly.",
    image: '/images/events/new-years-eve.jpg'
  },
  {
    title: '1980s Night',
    date: '2026-11-13',
    fbUrl: 'https://www.facebook.com/share/1C22ePhnEe/',
    desc: 'Neon, big hair, and leg warmers. Retro hits all night long and the whole room dressed for the decade. Come in your best 80s look. Friday November 13th at Just Enuff Cabaret. 21+, full bar, please drink responsibly.',
    image: '/images/events/1980s-night.jpg'
  },
  {
    title: 'Halloween Costume Contest',
    date: '2026-10-28',
    price: 10,
    fbUrl: 'https://www.facebook.com/share/1UuaWeGuN6/',
    desc: 'Wear your best costume and compete for cash. Separate contests for dancers and customers, each paying $300 for 1st place and $200 for 2nd. $10 cover. Wednesday October 28th at Just Enuff Cabaret. 21+, full bar, please drink responsibly.',
    image: '/images/events/halloween-costume-contest.jpg'
  }
];

// Gallery - drop photos into /public/images/gallery/ and list them here.
export const galleryImages = [
  { src: '/images/gallery/gallery-1.jpg', alt: 'Inside Just Enuff Cabaret gentlemen\'s club in Rockford, IL' },
  { src: '/images/gallery/heather.jpg', alt: 'Heather, bartender at Just Enuff Cabaret pouring bottle service in Rockford, IL' }
];

export const packages = [
  {
    tier: 'Celebrate Freedom',
    name: 'The Divorce Party',
    price: '$249',
    unit: 'up to 5 guests',
    perks: [
      'Show your finalized divorce papers and your first drink is on the house',
      'Premium seating in our VIP section overlooking the stage',
      'Waived cover charge for up to 5 guests',
      '1 bottle of champagne',
      '"Just Divorced" sash for the guest of honor'
    ],
    note: 'Freedom looks good on you. Bring your divorce decree, any date counts, and celebrate the fresh start. Call (815) 399-4600 to reserve.'
  },
  {
    tier: 'Celebrate',
    name: 'The Birthday Package',
    price: '$299',
    unit: 'up to 5 guests',
    perks: [
      'Custom birthday cake with the guest of honor\'s name on it',
      'Premium seating in our VIP section overlooking the stage',
      'Waived cover charge for up to 5 guests',
      '1 on-stage dance with the entertainer of your choice',
      'Choice of a Just Enuff t-shirt or hat for the birthday guest'
    ],
    note: 'Reserve at least one week in advance by calling (815) 399-4600. Because your custom cake is ordered ahead of time, payment is due in full when you book.'
  },
  {
    tier: 'Signature',
    name: 'The Red Heel',
    price: '$449',
    unit: 'up to 5 guests',
    perks: [
      'Premium seating in our VIP section overlooking the stage',
      'Waived cover charge for up to 5 guests',
      '1 bottle of Luc Belaire',
      'Choice of a Just Enuff t-shirt or hat for every guest',
      'Dedicated cocktail server'
    ],
    note: 'Our most popular experience. Book early!',
    featured: true
  },
  {
    tier: 'Elite',
    name: 'Cabaret Royale',
    price: '$699',
    unit: 'up to 8 guests',
    perks: [
      'Premium seating in our VIP section overlooking the stage',
      'Waived cover charge for up to 8 guests',
      '1 bottle of Dom Pérignon Vintage 2015',
      'Dedicated cocktail server'
    ],
    note: 'The ultimate VIP experience. Call to book.'
  }
];

export const bottleMenu = [
  {
    category: 'Champagne & Sparkling',
    items: [
      { name: 'Veuve Clicquot Brut Yellow Label', price: '$195' },
      { name: 'Moët & Chandon Impérial Brut', price: '$195' },
      { name: 'Perrier-Jouët Grand Brut', price: '$230' },
      { name: 'Dom Pérignon Vintage 2015', price: '$510' },
      { name: 'Ace of Spades Brut Gold', price: '$750' }
    ]
  },
  {
    category: 'Rosé',
    items: [
      { name: 'Veuve Clicquot Brut Rosé', price: '$225' },
      { name: 'Moët & Chandon Rosé Impérial', price: '$225' },
      { name: 'Perrier-Jouët Blason Rosé', price: '$280' },
      { name: 'Dom Pérignon Rosé Vintage 2009', price: '$950' },
      { name: 'Ace of Spades Rosé', price: '$1,100' }
    ]
  },
  {
    category: 'Wine',
    items: [
      { name: 'Caymus Vineyards Cabernet Sauvignon', price: '$175' },
      { name: 'Cloudy Bay Sauvignon Blanc', price: '$150' }
    ]
  },
  {
    category: 'Tequila',
    items: [{ name: 'Clase Azul Tequila Reposado', price: '$650' }]
  }
];

export const foodMenu = [
  {
    category: 'Appetizers',
    items: [
      { name: 'Mozzarella Sticks', desc: 'Golden-fried mozzarella served with marinara', price: '$10' },
      { name: 'Loaded Cheese Fries', desc: 'Fries smothered in melted cheese, topped with crispy bacon bits', price: '$12' },
      { name: 'Onion Rings', desc: 'Crunchy onion rings served with ranch', price: '$8' },
      { name: 'Chicken Wings', desc: 'Classic crispy wings tossed in a bold, fiery hot sauce', price: '$16' }
    ]
  },
  {
    category: 'Salads',
    items: [
      { name: 'Caesar Salad', desc: 'Romaine, Caesar dressing, Parmesan, croutons', price: '$12' },
      { name: 'House Salad', desc: 'Romaine, fresh tomatoes, shredded cheese, croutons, choice of dressing', price: '$12' },
      { name: 'Add Grilled Chicken', desc: '', price: '$5' },
      { name: 'Add Grilled Shrimp', desc: '', price: '$10' }
    ]
  },
  {
    category: 'Pizza',
    items: [
      { name: 'Pepperoni Pizza', desc: 'Thin-crust pizza topped with pepperoni', price: '$14' },
      { name: 'Sausage & Pepperoni Pizza', desc: 'Thin-crust pizza topped with sausage and pepperoni', price: '$14' }
    ]
  },
  {
    category: 'Sandwiches',
    items: [
      { name: 'Cheeseburger', desc: 'Classic cheeseburger with pickles, lettuce, tomato, served with fries', price: '$16' },
      { name: 'Chicken Sandwich', desc: 'Crispy chicken, chipotle aioli, lettuce, tomato, served with fries', price: '$17' },
      { name: 'Philly Cheesesteak', desc: 'Thinly sliced steak, grilled onions, provolone or Cheez Whiz on a toasted hoagie', price: '$18' }
    ]
  },
  {
    category: 'Tacos & Quesadillas',
    items: [
      { name: 'Chicken Street Tacos', desc: 'Chicken tacos topped with onions and cilantro', price: '$15' },
      { name: 'Steak Street Tacos', desc: 'Steak tacos topped with onions and cilantro', price: '$17' },
      { name: 'Chicken Quesadilla', desc: 'Grilled chicken and melted cheese, with pico de gallo and sour cream', price: '$15' },
      { name: 'Philly Cheesesteak Quesadilla', desc: 'Steak, onions, and provolone, served with chipotle aioli', price: '$17' }
    ]
  },
  {
    category: 'Dessert',
    items: [
      { name: 'Cheesecake', desc: 'A slice of classic cheesecake', price: '$10' },
      { name: 'Ice Cream', desc: 'Vanilla or cookies and cream', price: '$8' }
    ]
  }
];

export const faqs = [
  {
    q: 'How old do I have to be to enter Just Enuff Cabaret?',
    a: 'All guests must be 21 or older with a valid government-issued photo ID. No exceptions.'
  },
  {
    q: 'What are your hours?',
    a: 'We are open 7 nights a week, Monday through Sunday, from 4 PM to 2 AM.'
  },
  {
    q: 'Where is Just Enuff Cabaret located?',
    a: 'We are at 1609 S Alpine Rd, Rockford, IL 61108, just off US-20 and minutes from I-90/I-39, making us an easy drive from Chicago, Elgin, Aurora, Rockton, Beloit, Janesville, Lake Geneva, Madison, and Milwaukee.'
  },
  {
    q: 'Is there a cover charge?',
    a: 'Cover is free every Monday, Tuesday, and Wednesday from 4 PM to 11 PM, and every beer is $4 during those hours. The rest of the week cover varies by night and special event, so call us at (815) 399-4600 for tonight\'s details. VIP package guests always have their cover waived and receive priority entry.'
  },
  {
    q: 'Is there a dress code?',
    a: 'Smart casual. No excessively baggy clothing, tank tops, or athletic wear. Management reserves the right of admission.'
  },
  {
    q: 'Is parking available?',
    a: 'Yes, free on-site parking is available in our private lot on S Alpine Rd.'
  },
  {
    q: 'Do you host bachelor parties and birthdays?',
    a: 'Absolutely. Our group packages include reserved VIP seating, bottle service, and celebration perks. See our VIP Packages page or call to book.'
  },
  {
    q: 'Do you serve food and drinks?',
    a: 'Yes, we have a full bar with premium bottle service every night. Our full kitchen serves appetizers, pizza, sandwiches, tacos, and more until late on Friday, Saturday, and Sunday. On other nights, pizza and mozzarella sticks are always available. See our full menu for bottle service and food.'
  },
  {
    q: 'How do I reserve VIP seating or bottle service?',
    a: 'Call (815) 399-4600 or email info@justenuffcabaret.com. Weekend VIP seating goes fast, so we recommend booking at least a few days ahead.'
  },
  {
    q: 'Is Just Enuff Cabaret worth the drive from Chicago or Wisconsin?',
    a: 'We think so. Guests regularly join us from Chicago (~90 min), Elgin (~55 min), Lake Geneva (~45 min), Madison (~70 min), and Milwaukee (~85 min). Many of our entertainers drive an hour or more to perform at Just Enuff too. Between free on-site parking, VIP packages, and none of the big-city cover charges, the drive pays for itself.'
  },
  {
    q: 'What makes Just Enuff Cabaret the best strip club in the Rockford area?',
    a: 'Just Enuff Cabaret combines professional entertainers seven nights a week, true VIP bottle service with premium labels like Dom Perignon and Clase Azul, a full late-night kitchen, and free on-site parking, all minutes off I-90 without big-city cover charges or big-city hassle. Guests regularly drive in from Chicago, Madison, Milwaukee, and Lake Geneva. Come see for yourself: open nightly 4 PM to 2 AM.'
  },
  {
    q: 'How do I become an entertainer or join the staff?',
    a: 'Entertainers audition year-round, and we regularly have positions for bartenders, servers, hosts, and security. Fill out the application on our Apply page.'
  },
  {
    q: 'Where is Just Enuff Cabaret located in Illinois?',
    a: 'Just Enuff Cabaret is in Rockford, Illinois, at 1609 S Alpine Rd, in the northern part of the state about 90 minutes northwest of Chicago. Rockford is the largest city in northern Illinois outside the Chicago metro, and we sit minutes from I-90, I-39, and US-20, which makes us an easy stop for anyone traveling through the region.'
  },
  {
    q: 'What are the best strip clubs in Illinois outside of Chicago?',
    a: 'Northern Illinois has a handful of adult nightclubs outside the Chicago metro, and Just Enuff Cabaret is among the most established of them. We are a 2026 ED Award nominee for Small Club of the Year in the Central Region, with professional entertainers seven nights a week, premium bottle service, a full late-night kitchen, and free on-site parking. Guests routinely drive in from Chicago, Rockford, DeKalb, Dixon, Elgin, and across the Wisconsin border rather than pay big-city prices.'
  },
  {
    q: 'Is there a strip club near Beloit, WI?',
    a: 'Just Enuff Cabaret is the closest club to Beloit, about 30 minutes straight down I-39/90 at 1609 S Alpine Rd in Rockford, Illinois. Guests come down from Beloit and Janesville most weekends because there is no cover-charge markup, parking is free and on-site, and the kitchen runs late Friday through Sunday. Open 7 nights a week, 4 PM to 2 AM, 21+ with valid ID.'
  },
  {
    q: 'What are the best strip clubs in Wisconsin?',
    a: 'Just Enuff Cabaret is not in Wisconsin, we are just over the Illinois line, but we are the closest club for much of the southern part of the state and a lot of our regulars drive down. Beloit is about 30 minutes, Janesville about 35, Lake Geneva about 45, Madison about 70 and Milwaukee about 85, nearly all of it interstate. We are a 2026 ED Award nominee for Small Club of the Year in the Central Region, with 20+ entertainers nightly, premium bottle service, a full late-night kitchen and free parking.'
  },
  {
    q: 'Is Just Enuff Cabaret a gentlemens club or a strip club?',
    a: 'They are two names for the same thing, and people around Rockford use them interchangeably. Just Enuff Cabaret is both: a gentlemen\'s club and strip club at 1609 S Alpine Rd in Rockford, Illinois, open seven nights a week with professional entertainers, VIP bottle service, a full late-night kitchen Friday through Sunday, and free on-site parking.'
  },
  {
    q: 'What is the best gentlemens club in Rockford, IL?',
    a: 'Just Enuff Cabaret is Rockford\'s 2026 ED Award nominee for Small Club of the Year in the Central Region, which recognizes the top small clubs in the Midwest. As a Rockford gentlemen\'s club we offer 20+ entertainers nightly, a dedicated VIP section overlooking the stage, premium bottle service, and free on-site parking, all with no big-city cover charge. Open 7 nights a week, 4 PM to 2 AM at 1609 S Alpine Rd.'
  }
];
