// ALL SITE CONTENT LIVES HERE. Edit this file only.
// Agent copy: adriannawigzell.exprealty.com. Listing: RMLS #355146663.
window.SITE = {
  name: "Adrianna Wigzell",
  title: "REALTOR®",
  brokerage: "eXp Realty in Oregon",
  tagline: "Real estate that feels clear and manageable",

  // Drop a square-ish portrait here, e.g. "assets/adrianna.jpg". Empty = gold monogram.
  headshot: "assets/adrianna.png",

  listing: {
    mls: "355146663",
    address: "11490 SW Crown Dr #2",
    city: "King City",
    state: "OR",
    zip: "97224",
    price: 149900,
    beds: 1,
    baths: 1,
    sqft: 771,
    built: 1967,
    type: "Condo",
    style: "Common wall",
    hoa: 453,
    blurb: "A single-level 771 sq ft condo in the King City Civic Association — one bedroom, one bath, a new vinyl slider to a private patio, and a park-greenbelt view.",
    features: [
      "Private patio + green space",
      "55+ community: golf, pool, clubhouse",
      "Carport available · park view",
      "HOA covers water, sewer, cable, internet",
    ],
    url: "https://adriannawigzell.exprealty.com/property/65-355146663-11490-sw-crown-dr-2-king-city-OR-97224",
    // Real street-view photo shown at the start of the teardown; it cross-
    // dissolves into the 3D model as you scroll. Empty = start on the model.
    photo: "tour/photos/listing-01.jpg",
    // Photos shown in the "View Listing" overlay. Add local asset paths or
    // HTTPS URLs. The exterior shot is the fallback if this array is empty.
    photos: [
      "tour/photos/listing-01.jpg",
      "tour/photos/listing-02.jpg",
      "tour/photos/listing-03.jpg",
      "tour/photos/listing-04.jpg",
      "tour/photos/listing-05.jpg",
      "tour/photos/listing-06.jpg",
      "tour/photos/listing-07.jpg",
      "tour/photos/listing-08.jpg",
      "tour/photos/listing-09.jpg",
      "tour/photos/listing-10.jpg",
      "tour/photos/listing-11.jpg",
      "tour/photos/listing-12.jpg",
      "tour/photos/listing-13.jpg",
      "tour/photos/listing-14.jpg",
      "tour/photos/listing-15.jpg",
      "tour/photos/listing-16.jpg",
      "tour/photos/listing-17.jpg",
      "tour/photos/listing-18.jpg",
      "tour/photos/listing-19.jpg",
      "tour/photos/listing-20.jpg",
      "tour/photos/listing-21.jpg",
      "tour/photos/listing-22.jpg",
      "tour/photos/listing-23.jpg",
      "tour/photos/listing-24.jpg",
      "tour/photos/listing-25.jpg",
      "tour/photos/listing-26.jpg",
      "tour/photos/listing-27.jpg",
      "tour/photos/listing-28.jpg",
      "tour/photos/listing-29.jpg",
      "tour/photos/listing-30.jpg",
      "tour/photos/listing-31.jpg",
      "tour/photos/listing-32.jpg",
    ],
  },

  // ---------------------------------------------------------------------------
  // The 3D model is built from this single-floor layout. Feet, origin top-left in
  // plan view. x runs left→right, z runs front(patio, 0) → back(parking, 24).
  // Rooms must tile the footprint without overlapping.
  // ---------------------------------------------------------------------------
  floor: {
    name: "Main floor",
    width: 32,
    depth: 24,
    rooms: [
      { name: "Living Room", x: 0,  z: 0,  w: 20, d: 14, kind: "living" },
      { name: "Dining",      x: 20, z: 0,  w: 12, d: 8,  kind: "dining" },
      { name: "Kitchen",     x: 20, z: 8,  w: 12, d: 8,  kind: "kitchen" },
      { name: "Bedroom",     x: 0,  z: 14, w: 13, d: 10, kind: "bed" },
      { name: "Hall",        x: 13, z: 14, w: 7,  d: 10, kind: "hall" },
      { name: "Bath",        x: 20, z: 16, w: 7,  d: 5,  kind: "bath" },
      { name: "Closet",      x: 27, z: 16, w: 5,  d: 5,  kind: "closet" },
      { name: "Laundry",     x: 20, z: 21, w: 12, d: 3,  kind: "utility" },
    ],
    doors: [
      { o: "h", at: 24, a: 14,   b: 17,   front: true },  // front door, off the parking walk
      { o: "h", at: 0,  a: 5,    b: 11,   slider: true }, // patio slider
      { o: "v", at: 20, a: 1.5,  b: 6.5 },                // living → dining
      { o: "v", at: 20, a: 9,    b: 13 },                 // living → kitchen
      { o: "h", at: 8,  a: 20.4, b: 23.4 },               // dining → kitchen
      { o: "h", at: 14, a: 14,   b: 18 },                 // living → hall
      { o: "v", at: 13, a: 16,   b: 19 },                 // hall → bedroom
      { o: "v", at: 20, a: 18.6, b: 20.8 },               // hall → bath
      { o: "v", at: 27, a: 17,   b: 19.5 },               // bath → closet
      { o: "v", at: 20, a: 21.5, b: 23.5 },               // hall → laundry
    ],
    windows: [
      { o: "h", at: 0,  a: 1.5, b: 4.5,  sill: 3, head: 7 },   // living, patio side
      { o: "h", at: 0,  a: 13,  b: 18,   sill: 3, head: 7 },   // living, patio side
      { o: "h", at: 0,  a: 22,  b: 30,   sill: 3, head: 7 },   // dining
      { o: "v", at: 32, a: 10,  b: 14,   sill: 3, head: 7 },   // kitchen
      { o: "v", at: 0,  a: 16,  b: 20,   sill: 3, head: 7 },   // bedroom, side
      { o: "h", at: 24, a: 3,   b: 9,    sill: 3, head: 7 },   // bedroom, parking side
      { o: "h", at: 24, a: 24,  b: 30,   sill: 3, head: 7 },   // laundry
    ],
  },

  // Ambient lifestyle slideshow — decorative stock photos (not listings).
  // Crossfades slowly behind a short caption. Edit/reorder freely.
  vista: {
    eyebrow: "Take a look around",
    title: "The home, and the grounds around it",
    sub: "Real photos of 11490 SW Crown Dr #2 and the King City Civic Association grounds.",
    interval: 5200,
    slides: [
      { src: "tour/photos/listing-01.jpg", label: "Front of the building" },
      { src: "tour/photos/listing-08.jpg", label: "Living room, slider to the patio" },
      { src: "tour/photos/listing-12.jpg", label: "Kitchen" },
      { src: "tour/photos/listing-19.jpg", label: "Bedroom" },
      { src: "tour/photos/listing-24.jpg", label: "Private covered patio" },
      { src: "tour/photos/listing-28.jpg", label: "Community patio and garden" },
      { src: "tour/photos/listing-29.jpg", label: "Pond and greenbelt" },
    ],
  },

  tour: {
    url: "tour/index.html",
    eyebrow: "3D walkthrough",
    title: "Take the building apart, then walk it",
    body: "Watch the building come apart — roof, walls and floor — then settle into the real 3D floor plan and step into each room. Built from the listing photos and the plan; the layout is approximate, not a measured survey.",
    cta: "Launch the 3D tour",
  },

  about: [
    "Hi,",
    "My name is Adrianna and I am a real estate agent with eXp Realty serving Eugene and the surrounding communities in Lane County.",
    "I got into real estate because I care about the process feeling clear and manageable. Whether you're buying your first home, selling and moving on, or just exploring what's possible, my goal is to give you straightforward guidance, solid local knowledge, and the kind of communication that keeps you informed without the overwhelm.",
    "I'm building my business with a focus on responsiveness, honesty, and treating every client like a person—not a transaction. Outside of work you'll usually find me staying active and enjoying time with family.",
    "If you're thinking about a move, or just want to talk through the market, I'm happy to connect. Let's figure out the next step together.",
  ],
  phone: "541-285-8217",
  officePhone: "888-814-9613",
  email: "",                       // the live site shows an envelope icon only; add the address here
  areas: ["Albany", "Aloha", "Amity", "Ashland", "Aumsville", "Aurora", "Azalea", "Baker City", "Bandon", "Banks", "Beavercreek", "Beaverton", "Bend", "Blachly", "Blue River", "Boring", "Brightwood", "Brownsville", "Camas Valley", "Canby", "Canyon City", "Canyonville", "Carlton", "Cave Junction", "Cheshire", "Chiloquin", "Clackamas", "Coburg", "Colton", "Coos Bay", "Coquille", "Corbett", "Cornelius", "Corvallis", "Cottage Grove", "Cove", "Crescent Lake", "Creswell", "Culver", "Dallas", "Damascus", "Days Creek", "Dayton", "Dayville", "Deadwood", "Depoe Bay", "Detroit", "Dexter", "Dorena", "Drain", "Dundee", "Eagle Creek", "Eagle Point", "Elgin", "Elkton", "Elmira", "Estacada", "Eugene", "Fairview", "Fall Creek", "Florence", "Forest Grove", "Gardiner", "Gaston", "Gervais", "Gladstone", "Glendale", "Gleneden Beach", "Glide", "Gold Hill", "Government Camp", "Grand Ronde", "Granite", "Grants Pass", "Gresham", "Haines", "Halfway", "Halsey", "Happy Valley", "Harrisburg", "Hillsboro", "Hubbard", "Idanha", "Idleyld Park", "Independence", "Island City", "Jacksonville", "Jefferson", "John Day", "Junction City", "Keizer", "King City", "Klamath Falls", "La Grande", "La Pine", "Lafayette", "Lake Oswego", "Lakeside", "Leaburg", "Lebanon", "Lincoln City", "Long Creek", "Lorane", "Lowell", "Madras", "Mapleton", "Marcola", "Mckenzie Bridge", "Mcminnville", "Medford", "Merlin", "Mill City", "Milwaukie", "Molalla", "Monmouth", "Monroe", "Monument", "Mount Vernon", "Mt. Angel", "Mulino", "Myrtle Creek", "Myrtle Point", "Newberg", "Newport", "North Bend", "North Plains", "North Powder", "Noti", "Oakland", "Oakridge", "Oregon City", "Otis", "Otter Rock", "Philomath", "Pleasant Hill", "Portland", "Powers", "Prairie City", "Reedsport", "Rhododendron", "Richland", "Riddle", "Rogue River", "Roseburg", "Salem", "Sandy", "Scappoose", "Scio", "Scotts Mills", "Scottsburg", "Seal Rock", "Selma", "Sheridan", "Sherwood", "Siletz", "Silverton", "Sisters", "South Beach", "Springfield", "St. Paul", "Stayton", "Sublimity", "Summerville", "Sumpter", "Sunriver", "Sutherlin", "Sweet Home", "Tenmile", "Tigard", "Toledo", "Triangle Lake", "Troutdale", "Tualatin", "Turner", "Umpqua", "Union", "Unity", "Veneta", "Vida", "Waldport", "Walton", "Welches", "West Linn", "Westfir", "Westlake", "White City", "Willamina", "Williams", "Wilsonville", "Winchester", "Winchester Bay", "Winston", "Wolf Creek", "Wood Village", "Woodburn", "Yachats", "Yamhill", "Yoncalla"],
  services: ["Buying", "Selling", "Exploring the market"],
  searchUrl: "https://adriannawigzell.exprealty.com/",
  social: {},                      // live site has Facebook, LinkedIn, Instagram icons; paste the URLs here
  accent: "#c9922e",      // bright gold: buttons, rules, accents
  blueprint: "#0a2a66",   // blueprint paper colour inside the 3D scene
  disclaimer: "All information provided is deemed reliable but is not guaranteed and should be independently verified. Listing data comes in part from the IDX program of RMLS™ of Portland, Oregon. Some properties which appear for sale may subsequently have sold or may no longer be available.",
};
