// All copy and data for the site lives here.
// Image slots: label (also the image prompt heading), two tint colours (top, bottom), ratio.
// Real photos: name each file as in IMAGE-PROMPTS.md and run tools/make-photos.py (see README). Slots without a photo keep their tinted block; view windows, repair steps and the timeline leave them out.

export type Img = { label: string; tint: [string, string]; ratio?: string; src?: string; people?: boolean };

export const shop = {
  name: 'Blumeberg Camera Works',
  short: 'Blumeberg',
  street: '14 Redchurch Street',
  area: 'Shoreditch, London E2 7DJ',
  phone: '020 7946 0381',
  email: 'counter@blumeberg.co.uk',
  since: 2014,
  // Tue-Sun. 0 = Sunday
  hours: [
    { d: 'Monday', open: null, close: null },
    { d: 'Tuesday', open: 10, close: 18.5 },
    { d: 'Wednesday', open: 10, close: 18.5 },
    { d: 'Thursday', open: 10, close: 20 },
    { d: 'Friday', open: 10, close: 18.5 },
    { d: 'Saturday', open: 9.5, close: 18 },
    { d: 'Sunday', open: 11, close: 17 },
  ] as { d: string; open: number | null; close: number | null }[],
  // .glb models: drop files in public/models and set the path here. Empty = built-in stand-in camera.
  heroModel: ((import.meta as any).env?.VITE_HERO_MODEL as string) || 'models/canon-at-1.glb',
};

export const heroBg: Img = { label: 'Shop floor at dusk, counter and glass cabinets', tint: ['#B9BDB8', '#5E625F'], ratio: '16/9' };

export type Product = {
  id: string; name: string; kind: 'Film' | 'Digital' | 'Medium format' | 'Lenses' | 'Instant';
  year: string; price: number; condition: string; note: string; specs: [string, string][]; img: Img; gallery: Img[];
};

export const products: Product[] = [
  { id: 'leica-m6', name: 'Leica M6', kind: 'Film', year: '1988', price: 2950, condition: 'Excellent',
    note: '**Serviced on our bench in October.** New rangefinder alignment, meter checked against our reference, light seals replaced. Brassing on the top plate edges, nothing on the glass.',
    specs: [['Format', '35mm'], ['Shutter', '1s - 1/1000'], ['Meter', 'Centre weighted, checked'], ['Warranty', '12 months']],
    img: { label: 'Leica M6, chrome, three quarter view', tint: ['#C9CBC7', '#4B4E50'] },
    gallery: [{ label: 'M6 top plate, shutter dial', tint: ['#D4D5D1', '#6A6D6E'], ratio: '4/3' }, { label: 'M6 in hand on Redchurch Street', tint: ['#A9AFAE', '#3C4143'], ratio: '4/5', people: true }] },
  { id: 'contax-t2', name: 'Contax T2', kind: 'Film', year: '1991', price: 1180, condition: 'Very good',
    note: 'Titanium body with the Sonnar 38mm. Flash, focus and film advance all **tested on three rolls** of Portra. Small mark by the viewfinder.',
    specs: [['Format', '35mm'], ['Lens', 'Sonnar 38mm f/2.8'], ['Battery', 'CR2'], ['Warranty', '6 months']],
    img: { label: 'Contax T2, titanium, front', tint: ['#D2C9B8', '#5D5548'] },
    gallery: [{ label: 'T2 lens extended', tint: ['#CFC6B3', '#4A4337'], ratio: '4/3' }, { label: 'Contax T2 from behind, with three test rolls', tint: ['#D2C9B8', '#5D5548'], ratio: '4/3' }] },
  { id: 'hasselblad-500cm', name: 'Hasselblad 500C/M', kind: 'Medium format', year: '1979', price: 2400, condition: 'Excellent',
    note: 'With Planar 80mm f/2.8 C, A12 back and waist level finder. **Leaf shutter timed at every speed.** Back and body numbers match.',
    specs: [['Format', '6x6 on 120'], ['Lens', 'Planar 80mm f/2.8 C'], ['Back', 'A12'], ['Warranty', '12 months']],
    img: { label: 'Hasselblad 500C/M with waist level finder', tint: ['#C4C6C4', '#2F3234'] },
    gallery: [{ label: 'Hasselblad, finder open from above', tint: ['#BFC2C0', '#383B3D'], ratio: '1/1' }, { label: 'Hasselblad with the film back taken off', tint: ['#C4C6C4', '#3A3D3F'], ratio: '4/3' }] },
  { id: 'pentax-67', name: 'Pentax 67 II', kind: 'Medium format', year: '1999', price: 1890, condition: 'Very good',
    note: 'AE prism finder and 105mm f/2.4. Mirror lock up works, foam replaced. ==Heavy and honest.==',
    specs: [['Format', '6x7 on 120'], ['Lens', 'SMC 105mm f/2.4'], ['Finder', 'AE prism'], ['Warranty', '12 months']],
    img: { label: 'Pentax 67 II on a wooden bench', tint: ['#B8B1A6', '#3E3934'] }, gallery: [{ label: 'Pentax 67 II with the lens off, mirror visible', tint: ['#B8B1A6', '#3E3934'], ratio: '4/3' }, { label: 'Pentax 67 II from above, prism and controls', tint: ['#B8B1A6', '#3E3934'], ratio: '4/3' }] },
  { id: 'nikon-fm2', name: 'Nikon FM2n', kind: 'Film', year: '1986', price: 420, condition: 'Good',
    note: 'Fully mechanical, so it **fires without a battery**. The meter LEDs are bright, the prism is clean. A good first manual camera.',
    specs: [['Format', '35mm'], ['Shutter', '1s - 1/4000'], ['Mount', 'Nikon F'], ['Warranty', '6 months']],
    img: { label: 'Nikon FM2n, black, with 50mm', tint: ['#ABAEAF', '#26292B'] }, gallery: [{ label: 'Nikon FM2n top plate, shutter dial and advance lever', tint: ['#C4C6C4', '#3A3D3F'], ratio: '4/3' }, { label: 'Nikon FM2n in hand, winding on the film', tint: ['#A9AFAE', '#3C4143'], ratio: '4/5', people: true }] },
  { id: 'rolleiflex-28f', name: 'Rolleiflex 2.8F', kind: 'Medium format', year: '1962', price: 2650, condition: 'Excellent',
    note: 'Planar 80mm taking lens, bright Maxwell screen fitted. **Rebuilt shutter**, new leatherette in black.',
    specs: [['Format', '6x6 on 120'], ['Lens', 'Planar 80mm f/2.8'], ['Screen', 'Maxwell'], ['Warranty', '12 months']],
    img: { label: 'Rolleiflex 2.8F, twin lenses, front', tint: ['#CDC8BD', '#3C3833'] }, gallery: [{ label: 'Rolleiflex from above, focusing screen glowing', tint: ['#CDC8BD', '#3C3833'], ratio: '1/1' }, { label: 'Rolleiflex side view, crank and new leatherette', tint: ['#CDC8BD', '#3C3833'], ratio: '4/3' }] },
  { id: 'fuji-x100v', name: 'Fujifilm X100V', kind: 'Digital', year: '2021', price: 1150, condition: 'Excellent',
    note: '**6,900 shutter actuations.** Boxed with two batteries and the lens hood. Sensor cleaned and firmware updated.',
    specs: [['Sensor', 'APS-C, 26MP'], ['Lens', '23mm f/2'], ['Shutter count', '6,900'], ['Warranty', '12 months']],
    img: { label: 'Fujifilm X100V, silver, on grey card', tint: ['#D0D2D0', '#55595B'] }, gallery: [{ label: 'X100V from behind, screen and dials', tint: ['#D0D2D0', '#55595B'], ratio: '4/3' }, { label: 'X100V with its box, two batteries and lens hood', tint: ['#D0D2D0', '#55595B'], ratio: '4/3' }] },
  { id: 'sony-a7iii', name: 'Sony A7 III', kind: 'Digital', year: '2020', price: 980, condition: 'Very good',
    note: '**31,200 actuations.** Light wear to the grip. Comes with a spare battery and a fresh screen protector.',
    specs: [['Sensor', 'Full frame, 24MP'], ['Video', '4K 30p'], ['Shutter count', '31,200'], ['Warranty', '12 months']],
    img: { label: 'Sony A7 III, body only, rear screen lit', tint: ['#A6AAAD', '#202326'] }, gallery: [{ label: 'Sony A7 III from the front, sensor showing', tint: ['#A6AAAD', '#202326'], ratio: '4/3' }, { label: 'Sony A7 III grip, light wear close up', tint: ['#A6AAAD', '#202326'], ratio: '4/3' }] },
  { id: 'canon-ae1p', name: 'Canon AE-1 Program', kind: 'Film', year: '1983', price: 290, condition: 'Good',
    note: 'Shutter squeal fixed, seals and mirror foam replaced. FD 50mm f/1.8 included. ==Our most borrowed starter camera.==',
    specs: [['Format', '35mm'], ['Modes', 'Program, shutter priority'], ['Mount', 'Canon FD'], ['Warranty', '6 months']],
    img: { label: 'Canon AE-1 Program on a shelf of film', tint: ['#C3C0BA', '#3A3835'] }, gallery: [{ label: 'Canon AE-1 Program with the back open, new seals', tint: ['#C3C0BA', '#3A3835'], ratio: '4/3' }, { label: 'Canon AE-1 Program from above, dials and 50mm lens', tint: ['#C3C0BA', '#3A3835'], ratio: '4/3' }] },
  { id: 'polaroid-sx70', name: 'Polaroid SX-70', kind: 'Instant', year: '1974', price: 360, condition: 'Very good',
    note: 'Folding instant camera with fresh bellows. **Tested with two packs.** Takes SX-70 film or 600 film with an ND filter.',
    specs: [['Format', 'Instant, integral'], ['Focus', 'Manual, split image'], ['Film', 'SX-70'], ['Warranty', '3 months']],
    img: { label: 'Polaroid SX-70 folded open, side', tint: ['#D9D0C3', '#5B4F44'] }, gallery: [{ label: 'Polaroid SX-70 folded flat', tint: ['#D9D0C3', '#5B4F44'], ratio: '4/3' }, { label: 'Polaroid SX-70 lens and bellows close up', tint: ['#D9D0C3', '#5B4F44'], ratio: '4/3' }] },
  { id: 'zeiss-planar-50', name: 'Zeiss Planar 50mm f/1.4', kind: 'Lenses', year: '1985', price: 340, condition: 'Excellent',
    note: 'Contax/Yashica mount. **Clean glass, no haze, smooth focus.** Adapts well to mirrorless bodies.',
    specs: [['Mount', 'C/Y'], ['Aperture', 'f/1.4 - f/16'], ['Filter', '55mm'], ['Warranty', '6 months']],
    img: { label: 'Zeiss Planar 50mm, front element catching light', tint: ['#BCC3C6', '#2A3236'] }, gallery: [{ label: 'Planar 50mm from the side, focus ring', tint: ['#BCC3C6', '#2A3236'], ratio: '4/3' }, { label: 'Planar 50mm rear mount and clean glass', tint: ['#BCC3C6', '#2A3236'], ratio: '4/3' }] },
  { id: 'helios-44', name: 'Helios 44-2 58mm', kind: 'Lenses', year: '1979', price: 65, condition: 'Good',
    note: '==The swirl lens.== Cleaned and regreased, aperture blades dry. M42 mount with a free adapter for your system.',
    specs: [['Mount', 'M42'], ['Aperture', 'f/2 - f/16'], ['Blades', '8'], ['Warranty', '3 months']],
    img: { label: 'Helios 44-2, aperture blades visible', tint: ['#BDB7AC', '#322E2A'] }, gallery: [{ label: 'Helios 44-2 from the side, worn focus ring', tint: ['#BDB7AC', '#322E2A'], ratio: '4/3' }, { label: 'Helios 44-2 with its mount adapter', tint: ['#BDB7AC', '#322E2A'], ratio: '4/3' }] },
];

export const kinds = ['All', 'Film', 'Digital', 'Medium format', 'Lenses', 'Instant'] as const;

export const brandsServiced = ['Leica', 'Hasselblad', 'Nikon', 'Canon', 'Pentax', 'Mamiya', 'Contax', 'Olympus', 'Rollei', 'Fujifilm', 'Sony', 'Bronica'];

export const statement = 'We buy cameras people have ==stopped== ==using,== [p0] **fix** what is wrong with them on the bench downstairs, [p1] and send them back out for sale or for hire. Most of what we stock has already been through our hands **twice.** [p2]';
export const statementPills: Img[] = [
  { label: 'Trade-in box on the counter', tint: ['#C6C2BA', '#4F4A43'] },
  { label: 'Repair bench, loupe and screwdrivers', tint: ['#B4B8B6', '#373B3B'] },
  { label: 'Rental shelves, labelled cases', tint: ['#A9AEB1', '#2E3236'] },
];

export const services = [
  { key: 'Buy', title: 'Buy a camera', price: 'From £65', body: 'Every body and lens is **tested, cleaned and test-rolled** before it reaches the cabinet. Film cameras carry up to twelve months of warranty from our own bench.', link: '#/shop', cta: 'See what is in stock', img: { label: 'Glass cabinet of film bodies', tint: ['#C8C9C5', '#3D403F'] } as Img },
  { key: 'Rent', title: 'Rent kit by the day', price: 'From £18 / day', body: 'Stills and cinema packages, lights and grip. Collect from 9 am, return by 11 am the next working day. **Weekends count as one day.**', link: '#/rent', cta: 'Browse rental kit', img: { label: 'Cinema kit laid out on a grey blanket', tint: ['#AFB4B7', '#262A2E'] } as Img },
  { key: 'Repair', title: 'Repair and service', price: 'From £35', body: 'Shutters, seals, meters, fungus, sensor cleans. Free assessment at the counter, a written quote within two working days, and **nothing starts without your yes**.', link: '#/repairs', cta: 'Get a repair quote', img: { label: 'Open shutter assembly under a lamp', tint: ['#C2BDB3', '#3B362F'] } as Img },
  { key: 'Sell', title: 'Sell or trade in', price: 'Paid same day', body: 'Bring it in or send photos. We offer cash or **15% more as store credit**, and we tell you what it is worth even if you decide to keep it.', link: '#/shop/sell', cta: 'Ask for a valuation', img: { label: 'Hands passing a camera over the counter', tint: ['#BEB9B0', '#46413A'] } as Img },
];

export const stats = [
  { n: 4812, label: 'Cameras repaired since 2014' },
  { n: 9.2, dec: 1, label: 'Average working days for a full service' },
  { n: 640, label: 'Items in the rental room' },
  { n: 97, suffix: '%', label: 'Repairs that pass our test roll first time' },
];

// Median repair turnaround in working days, Jan-Nov 2026
export const turnaround = [12.5, 11.8, 12.1, 10.9, 10.2, 9.8, 9.1, 9.6, 8.7, 8.4, 8.1];
export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];

export const repairMix = [
  { label: 'Light seals and foam', n: 1240 },
  { label: 'Full service (CLA)', n: 1105 },
  { label: 'Shutter repair', n: 890 },
  { label: 'Lens haze and fungus', n: 702 },
  { label: 'Meter and electronics', n: 515 },
  { label: 'Sensor cleaning', n: 360 },
];

export const rentalSteps = [
  { t: 'Reserve online or by phone', b: 'Pick your dates and kit. We hold it for you with a card, and **only charge when you collect**.', img: { label: 'Booking calendar on the counter screen', tint: ['#C9CCCB', '#4A4E50'] } as Img },
  { t: 'Bring two forms of ID', b: 'First time only. **One photo ID and a proof of address** dated in the last three months.', img: { label: 'ID check at the counter, hands only', tint: ['#C2BFB8', '#47433D'] } as Img },
  { t: 'Check it with us', b: 'We power everything on in front of you, count the batteries and cards, and **you sign the sheet**.', img: { label: 'Kit check, case open on the bench', tint: ['#B5B9BB', '#2C3033'] } as Img },
  { t: 'Shoot, then return by 11 am', b: 'Return the next working day. Running late? ==Call us before 10 am== and we extend at the day rate.', img: { label: 'Returned cases stacked by the door', tint: ['#BDBAB2', '#3B3933'] } as Img },
];

export type Kit = { id: string; name: string; group: 'Cinema' | 'Stills' | 'Lenses' | 'Light'; day: number; week: number; items: string; img: Img };
export const kit: Kit[] = [
  { id: 'fx3', name: 'Sony FX3 kit', group: 'Cinema', day: 85, week: 340, items: 'Body, 3 batteries, 2 x 160GB CFexpress A, cage, top handle', img: { label: 'Sony FX3 rigged in a cage', tint: ['#A8ACAF', '#1F2225'] } },
  { id: 'c70', name: 'Canon C70 kit', group: 'Cinema', day: 120, week: 480, items: 'Body, shoulder rig, 2 BP-A60, 2 x 128GB SD, RF to EF adapter', img: { label: 'Canon C70 on a shoulder rig', tint: ['#AEB0B1', '#232629'] } },
  { id: 'bmpcc6k', name: 'Blackmagic Pocket 6K Pro', group: 'Cinema', day: 70, week: 280, items: 'Body, 4 NP-F570, 1TB SSD, small rig', img: { label: 'Pocket 6K with SSD attached', tint: ['#B1B3B4', '#2A2C2F'] } },
  { id: 'r5', name: 'Canon EOS R5', group: 'Stills', day: 65, week: 260, items: 'Body, battery grip, 2 batteries, 128GB CFexpress B', img: { label: 'EOS R5 with grip', tint: ['#ABAFB1', '#25282A'] } },
  { id: 'gfx100s', name: 'Fujifilm GFX100S', group: 'Stills', day: 140, week: 560, items: 'Body, GF 63mm f/2.8, 3 batteries', img: { label: 'GFX100S on a tripod head', tint: ['#BBBDBD', '#2F3233'] } },
  { id: 'm6-rent', name: 'Leica M6 + 35mm', group: 'Stills', day: 45, week: 180, items: 'Body, Summicron 35mm, strap, 2 rolls of HP5', img: { label: 'Rental Leica with film rolls', tint: ['#C4C4BF', '#3E3F3D'] } },
  { id: 'cooke', name: 'Cooke Panchro/i Classic set', group: 'Lenses', day: 390, week: 1560, items: '25, 32, 50, 75mm, PL mount, case', img: { label: 'Four cinema primes in a foam case', tint: ['#B7B4AD', '#2E2C29'] } },
  { id: 'sigma-art', name: 'Sigma Cine FF set', group: 'Lenses', day: 160, week: 640, items: '24, 35, 50, 85mm, EF or PL', img: { label: 'Sigma cine primes lined up', tint: ['#ADB0B2', '#222528'] } },
  { id: 'aputure600', name: 'Aputure 600d Pro', group: 'Light', day: 55, week: 220, items: 'Head, ballast, reflector, light dome II', img: { label: 'Aputure 600d with softbox open', tint: ['#C9C7C1', '#484640'] } },
  { id: 'tubes', name: 'Nanlite PavoTube x4', group: 'Light', day: 48, week: 192, items: 'Four 2ft tubes, chargers, clamps', img: { label: 'Four colour tubes leaning on a wall', tint: ['#B9B3BA', '#2F2B33'] } },
];

// Lens comparison for the rental page: 0-100 scores from our own chart tests
export const lensCompare = [
  { name: 'Cooke Panchro/i', sharp: 78, flare: 92, weight: 35, breathing: 70 },
  { name: 'Sigma Cine FF', sharp: 94, flare: 55, weight: 48, breathing: 62 },
  { name: 'Canon CN-E', sharp: 84, flare: 66, weight: 58, breathing: 74 },
];
export const lensMetrics: [keyof (typeof lensCompare)[0], string][] = [['sharp', 'Sharpness at f/2.8'], ['flare', 'Flare character'], ['weight', 'Lightness'], ['breathing', 'Low focus breathing']];

export const repairSteps = [
  { t: 'Free assessment', d: 'Day 1', b: 'Bring it to the counter. A technician looks at it with you and **logs every fault** on a ticket.', img: { label: 'An Olympus on the counter for a free assessment', tint: ['#C4C6C4', '#3A3D3F'], ratio: '4/3', people: true } as Img },
  { t: 'Written quote', d: 'Day 1-2', b: 'Parts, labour and a date. **Nothing is opened further until you reply yes.**', img: { label: 'The Olympus with its repair ticket tied on', tint: ['#C4C6C4', '#3A3D3F'], ratio: '4/3' } as Img },
  { t: 'On the bench', d: 'Day 3-8', b: 'Stripped, cleaned, repaired and reassembled. **Shutter speeds timed** on our tester.', img: { label: 'The Olympus opened on the bench, top plate off', tint: ['#B8B1A6', '#3E3934'], ratio: '4/3' } as Img },
  { t: 'Test roll', d: 'Day 9', b: 'A roll of film through every film camera, developed here. ==You get the scans.==', img: { label: 'A test roll drying in the darkroom', tint: ['#8F8A80', '#2A2824'], ratio: '4/3' } as Img },
  { t: 'Collect', d: 'Day 10', b: 'We text you. Pay at collection. **Warranty starts that day.**', img: { label: 'The Olympus handed back in a paper bag', tint: ['#C4C6C4', '#3A3D3F'], ratio: '4/3', people: true } as Img },
];

export const repairPrices = [
  { t: 'Light seal and mirror foam', p: '£35', time: '3 working days', b: 'Every seal removed, channels cleaned, new foam cut to size.' },
  { t: 'Full service, 35mm SLR', p: '£95', time: '10 working days', b: 'Clean, lubricate and adjust. Shutter timed, meter calibrated, viewfinder cleaned, test roll.' },
  { t: 'Full service, rangefinder', p: '£140', time: '12 working days', b: 'As above plus rangefinder alignment at infinity and close focus.' },
  { t: 'Full service, medium format', p: '£165', time: '14 working days', b: 'Body, back and lens shutter serviced as a set.' },
  { t: 'Lens haze or fungus clean', p: '£70', time: '7 working days', b: 'Elements separated, cleaned and recentred. Etched coatings cannot be saved; we tell you before we start.' },
  { t: 'Digital sensor clean', p: '£45', time: 'While you wait', b: 'Wet clean and inspection under magnification, about 40 minutes.' },
];

// Wide photos between sections, one on each of these pages (tools/photo-list.json has their prompts)
export const pagePhotos = {
  drawer: { label: 'Drawer of old cameras on the counter', tint: ['#9C9A94', '#2E2C29'] } as Img,
  collection: { label: 'Kit case leaving through the door, from behind', tint: ['#C4C2BC', '#4A4743'] } as Img,
  repairRoom: { label: 'Repair room downstairs, bench lamp on', tint: ['#8F8A80', '#2A2824'] } as Img,
  walk: { label: 'Side street walk from the station, morning', tint: ['#C7C9C6', '#4F5254'] } as Img,
};

export const beforeAfter = {
  before: { label: 'Lens with fungus, before cleaning', tint: ['#8E8B7E', '#2B2A25'] } as Img,
  after: { label: 'Same lens after cleaning', tint: ['#C3C8CB', '#30363A'] } as Img,
};

export const timeline = [
  { y: 2014, t: 'A table at Brick Lane market', b: 'Nadia Okafor sells her **first twenty cameras** from a folding table on Sundays.', img: { label: '2014, twenty cameras on a market table', tint: ['#C7C9C6', '#4F5254'], ratio: '4/3', people: true } as Img },
  { y: 2016, t: 'Redchurch Street', b: 'A narrow shop with a basement. **The basement becomes the repair bench.**', img: { label: '2016, the empty shop with keys on the counter', tint: ['#C9CCCB', '#4A4E50'], ratio: '4/3' } as Img },
  { y: 2019, t: 'The rental room', b: 'Cinema kit starts in two cupboards. **Film schools in east London** become our regulars.', img: { label: '2019, two cupboards of cinema kit', tint: ['#A9AEB1', '#2E3236'], ratio: '4/3' } as Img },
  { y: 2022, t: 'Darkroom and test lab', b: 'We develop every test roll ourselves, so a repair is only done ==when the negatives say so==.', img: { label: '2022, the new darkroom with the light on', tint: ['#B8B3A8', '#3A3733'], ratio: '4/3' } as Img },
  { y: 2026, t: 'Three benches, seven people', b: '**Over 4,800 cameras repaired**, and a waiting list we are trying hard to shorten.', img: { label: '2026, three repair benches after hours', tint: ['#B8B1A6', '#3E3934'], ratio: '4/3' } as Img },
];

export const team = [
  { n: 'Nadia Okafor', r: 'Founder, buying', img: { label: 'Nadia at the counter, back to camera', tint: ['#BFBAB1', '#433E37'], ratio: '3/4' } as Img },
  { n: 'Tomasz Wrona', r: 'Head technician', img: { label: 'Tomasz at the bench, head down over a shutter', tint: ['#B3B6B5', '#2E3231'], ratio: '3/4' } as Img },
  { n: 'Priya Lal', r: 'Rental room', img: { label: 'Priya packing a case, hands and shoulders', tint: ['#B8B3B8', '#332F35'], ratio: '3/4' } as Img },
  { n: 'Callum Reid', r: 'Darkroom and scans', img: { label: 'Callum under red safelight, from behind', tint: ['#B68E86', '#3A2522'], ratio: '3/4' } as Img },
];

export const quotes = [
  { q: 'They found a **pinhole in my bellows that two other shops missed**, and sent me the test roll ==to prove the fix==.', n: 'Ama Boateng', r: 'Portrait photographer, Hackney' },
  { q: 'We rent our **whole graduation shoot** from Blumeberg. The kit check takes ten minutes and ==nothing has ever been missing==.', n: 'Joe Hartley', r: 'Lecturer, London Film School' },
  { q: 'I traded in a box of my late dad\'s cameras. **They explained every price** and ==kept his Rollei for me to buy back later==.', n: 'Sofia Marchetti', r: 'Customer since 2019' },
];

export const heatWeeks = 8; // rental calendar weeks shown
