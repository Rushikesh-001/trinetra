/**
 * TriNetra — Deep AI Fine-Grained Knowledge
 * -----------------------------------------
 * CLIP zero-shot candidate lists per category. This is what lets TriNetra
 * tell a MacBook Pro from a gaming laptop, a German Shepherd from a Pug,
 * or a sedan from an SUV — "every single thing on the planet".
 *
 * Each list is ordered roughly by commonness; CLIP returns softmax scores,
 * so ordering matters only for ties. All labels are written as plain,
 * natural descriptions the vision model understands best.
 */

export interface FineGrainedEntry {
  /** Stable id used in history / deep scan results */
  id: string
  /** Human label shown to the user */
  label: string
  /** A slightly richer natural-language description CLIP matches against */
  prompt: string
}

/** Lookup: COCO class name -> fine-grained candidates */
export const FINE_GRAINED: Record<string, FineGrainedEntry[]> = {
  laptop: [
    { id: 'macbook-pro', label: 'MacBook Pro', prompt: 'Apple MacBook Pro laptop with aluminum body and notch display' },
    { id: 'macbook-air', label: 'MacBook Air', prompt: 'thin Apple MacBook Air laptop' },
    { id: 'dell-xps', label: 'Dell XPS laptop', prompt: 'Dell XPS premium ultrabook laptop' },
    { id: 'thinkpad', label: 'Lenovo ThinkPad', prompt: 'Lenovo ThinkPad business laptop with black keyboard' },
    { id: 'hp-spectre', label: 'HP Spectre', prompt: 'HP Spectre convertible laptop' },
    { id: 'gaming-laptop', label: 'Gaming Laptop', prompt: 'gaming laptop with RGB backlit keyboard and aggressive design' },
    { id: 'chromebook', label: 'Chromebook', prompt: 'budget Chromebook laptop' },
    { id: 'surface', label: 'Microsoft Surface', prompt: 'Microsoft Surface tablet-laptop hybrid with kickstand' },
    { id: 'alienware', label: 'Alienware Gaming Laptop', prompt: 'Alienware gaming laptop with glowing logo' },
    { id: 'acer', label: 'Acer Laptop', prompt: 'Acer laptop computer' },
    { id: 'asus', label: 'Asus Laptop', prompt: 'Asus laptop computer' },
  ],
  dog: [
    { id: 'german-shepherd', label: 'German Shepherd', prompt: 'German Shepherd dog' },
    { id: 'labrador', label: 'Labrador Retriever', prompt: 'Labrador Retriever dog' },
    { id: 'golden-retriever', label: 'Golden Retriever', prompt: 'Golden Retriever dog' },
    { id: 'pug', label: 'Pug', prompt: 'Pug dog with wrinkled face' },
    { id: 'bulldog', label: 'Bulldog', prompt: 'Bulldog with flat face and stocky body' },
    { id: 'beagle', label: 'Beagle', prompt: 'Beagle dog with floppy ears' },
    { id: 'husky', label: 'Siberian Husky', prompt: 'Siberian Husky dog with thick fur and blue eyes' },
    { id: 'poodle', label: 'Poodle', prompt: 'Poodle dog with curly fur' },
    { id: 'chihuahua', label: 'Chihuahua', prompt: 'small Chihuahua dog' },
    { id: 'rottweiler', label: 'Rottweiler', prompt: 'Rottweiler dog with black and tan coat' },
    { id: 'dachshund', label: 'Dachshund', prompt: 'Dachshund wiener dog with long body' },
    { id: 'shih-tzu', label: 'Shih Tzu', prompt: 'Shih Tzu dog with long silky hair' },
    { id: 'dalmatian', label: 'Dalmatian', prompt: 'Dalmatian dog with white coat and black spots' },
    { id: 'boxer', label: 'Boxer', prompt: 'Boxer dog' },
    { id: 'corgi', label: 'Corgi', prompt: 'Corgi dog with short legs' },
    { id: 'pomeranian', label: 'Pomeranian', prompt: 'fluffy Pomeranian dog' },
  ],
  cat: [
    { id: 'persian', label: 'Persian Cat', prompt: 'Persian cat with flat face and long fur' },
    { id: 'siamese', label: 'Siamese Cat', prompt: 'Siamese cat with cream body and dark face' },
    { id: 'maine-coon', label: 'Maine Coon', prompt: 'large Maine Coon cat with tufted ears' },
    { id: 'bengal', label: 'Bengal Cat', prompt: 'Bengal cat with spotted leopard-like coat' },
    { id: 'ragdoll', label: 'Ragdoll Cat', prompt: 'Ragdoll cat with blue eyes and soft fur' },
    { id: 'sphynx', label: 'Sphynx Cat', prompt: 'hairless Sphynx cat' },
    { id: 'tabby', label: 'Tabby Cat', prompt: 'tabby cat with striped coat' },
    { id: 'black-cat', label: 'Black Cat', prompt: 'black domestic cat' },
    { id: 'orange-cat', label: 'Orange Cat', prompt: 'orange ginger domestic cat' },
    { id: 'kitten', label: 'Kitten', prompt: 'small baby kitten' },
  ],
  'cell phone': [
    { id: 'iphone', label: 'iPhone', prompt: 'Apple iPhone smartphone' },
    { id: 'samsung-galaxy', label: 'Samsung Galaxy', prompt: 'Samsung Galaxy Android smartphone' },
    { id: 'google-pixel', label: 'Google Pixel', prompt: 'Google Pixel Android smartphone' },
    { id: 'oneplus', label: 'OnePlus', prompt: 'OnePlus Android smartphone' },
    { id: 'xiaomi', label: 'Xiaomi', prompt: 'Xiaomi Android smartphone' },
    { id: 'old-keypad-phone', label: 'Old Keypad Phone', prompt: 'old-fashioned mobile phone with physical keypad buttons' },
    { id: 'flip-phone', label: 'Flip Phone', prompt: 'foldable flip phone' },
  ],
  chair: [
    { id: 'office-chair', label: 'Office Chair', prompt: 'office swivel chair on wheels' },
    { id: 'gaming-chair', label: 'Gaming Chair', prompt: 'gaming chair with high backrest and racing stripes' },
    { id: 'wooden-chair', label: 'Wooden Chair', prompt: 'simple wooden chair' },
    { id: 'armchair', label: 'Armchair', prompt: 'comfortable armchair with armrests' },
    { id: 'rocking-chair', label: 'Rocking Chair', prompt: 'rocking chair on curved rockers' },
    { id: 'folding-chair', label: 'Folding Chair', prompt: 'folding chair' },
    { id: 'dining-chair', label: 'Dining Chair', prompt: 'dining room chair' },
    { id: 'stool', label: 'Stool', prompt: 'stool without backrest' },
    { id: 'throne', label: 'Throne Chair', prompt: 'royal throne chair' },
    { id: 'bean-bag', label: 'Bean Bag', prompt: 'bean bag chair' },
  ],
  bottle: [
    { id: 'water-bottle', label: 'Water Bottle', prompt: 'plastic water bottle' },
    { id: 'glass-bottle', label: 'Glass Bottle', prompt: 'glass bottle' },
    { id: 'wine-bottle', label: 'Wine Bottle', prompt: 'wine bottle with dark glass' },
    { id: 'beer-bottle', label: 'Beer Bottle', prompt: 'beer bottle with cap' },
    { id: 'perfume-bottle', label: 'Perfume Bottle', prompt: 'small elegant perfume bottle' },
    { id: 'milk-bottle', label: 'Milk Bottle', prompt: 'milk bottle' },
    { id: 'thermos', label: 'Thermos Flask', prompt: 'insulated thermos flask bottle' },
    { id: 'shampoo-bottle', label: 'Shampoo Bottle', prompt: 'shampoo bottle with pump' },
  ],
  tv: [
    { id: 'smart-tv', label: 'Smart TV', prompt: 'modern flat screen smart television' },
    { id: 'wall-tv', label: 'Wall-Mounted TV', prompt: 'flat screen television mounted on a wall' },
    { id: 'crt-tv', label: 'Old CRT TV', prompt: 'old boxy CRT television with screen' },
    { id: 'projector-tv', label: 'Projector Screen', prompt: 'home theater projector screen' },
    { id: 'monitor', label: 'Computer Monitor', prompt: 'computer monitor' },
    { id: 'oled-tv', label: 'OLED TV', prompt: 'thin OLED television' },
  ],
  car: [
    { id: 'sedan', label: 'Sedan', prompt: 'sedan car with four doors and trunk' },
    { id: 'suv', label: 'SUV', prompt: 'sport utility vehicle SUV car' },
    { id: 'hatchback', label: 'Hatchback', prompt: 'small hatchback car' },
    { id: 'sports-car', label: 'Sports Car', prompt: 'low sleek sports car' },
    { id: 'pickup-truck', label: 'Pickup Truck', prompt: 'pickup truck with open cargo bed' },
    { id: 'sports-van', label: 'Van', prompt: 'van vehicle' },
    { id: 'electric-car', label: 'Electric Car', prompt: 'electric car with charging port' },
    { id: 'taxi', label: 'Taxi', prompt: 'taxi car with roof sign' },
  ],
  cup: [
    { id: 'coffee-mug', label: 'Coffee Mug', prompt: 'coffee mug with handle' },
    { id: 'tea-cup', label: 'Tea Cup', prompt: 'tea cup' },
    { id: 'glass-cup', label: 'Glass Cup', prompt: 'drinking glass cup' },
    { id: 'paper-cup', label: 'Paper Cup', prompt: 'disposable paper coffee cup with lid' },
    { id: 'wine-glass', label: 'Wine Glass', prompt: 'wine glass with stem' },
    { id: 'tumbler', label: 'Tumbler', prompt: 'tumbler cup' },
  ],
  book: [
    { id: 'hardcover', label: 'Hardcover Book', prompt: 'hardcover book' },
    { id: 'paperback', label: 'Paperback Book', prompt: 'paperback book' },
    { id: 'textbook', label: 'Textbook', prompt: 'textbook' },
    { id: 'notebook', label: 'Notebook', prompt: 'lined notebook for writing' },
    { id: 'dictionary', label: 'Dictionary', prompt: 'thick dictionary book' },
    { id: 'comic', label: 'Comic Book', prompt: 'comic book' },
  ],
  banana: [
    { id: 'cavendish', label: 'Cavendish Banana', prompt: 'yellow banana' },
    { id: 'green-banana', label: 'Unripe Green Banana', prompt: 'green unripe banana' },
    { id: 'plantain', label: 'Plantain', prompt: 'large plantain banana' },
    { id: 'ripe-banana', label: 'Ripe Banana with spots', prompt: 'ripe banana with brown spots' },
  ],
  apple: [
    { id: 'red-apple', label: 'Red Apple', prompt: 'red apple' },
    { id: 'green-apple', label: 'Green Apple', prompt: 'green Granny Smith apple' },
    { id: 'golden-apple', label: 'Golden Apple', prompt: 'yellow golden apple' },
    { id: 'crab-apple', label: 'Crab Apple', prompt: 'small crab apple' },
  ],
  orange: [
    { id: 'navel-orange', label: 'Navel Orange', prompt: 'navel orange' },
    { id: 'mandarin', label: 'Mandarin', prompt: 'small mandarin orange' },
    { id: 'blood-orange', label: 'Blood Orange', prompt: 'blood orange with red flesh' },
    { id: 'tangerine', label: 'Tangerine', prompt: 'tangerine' },
  ],
  scissors: [
    { id: 'kitchen-scissors', label: 'Kitchen Scissors', prompt: 'kitchen scissors' },
    { id: 'hair-scissors', label: 'Hair Scissors', prompt: 'hair cutting scissors' },
    { id: 'office-scissors', label: 'Office Scissors', prompt: 'office scissors' },
    { id: 'fabric-scissors', label: 'Fabric Scissors', prompt: 'tailor fabric scissors' },
  ],
  remote: [
    { id: 'tv-remote', label: 'TV Remote', prompt: 'television remote control' },
    { id: 'ac-remote', label: 'AC Remote', prompt: 'air conditioner remote control' },
    { id: 'universal-remote', label: 'Universal Remote', prompt: 'universal remote control' },
    { id: 'media-remote', label: 'Streaming Remote', prompt: 'streaming device remote control' },
  ],
  person: [
    { id: 'adult', label: 'Adult', prompt: 'adult person' },
    { id: 'child', label: 'Child', prompt: 'child' },
    { id: 'elderly', label: 'Elderly Person', prompt: 'elderly senior person' },
    { id: 'athlete', label: 'Athlete', prompt: 'athlete person in sportswear' },
    { id: 'student', label: 'Student', prompt: 'student with backpack' },
  ],
  couch: [
    { id: 'sofa', label: 'Sofa', prompt: 'sofa couch' },
    { id: 'loveseat', label: 'Loveseat', prompt: 'small loveseat couch' },
    { id: 'sectional', label: 'Sectional Sofa', prompt: 'large L-shaped sectional sofa' },
    { id: 'couch-recliner', label: 'Recliner Sofa', prompt: 'recliner sofa with footrest' },
  ],
  clock: [
    { id: 'wall-clock', label: 'Wall Clock', prompt: 'wall clock with hands' },
    { id: 'alarm-clock', label: 'Alarm Clock', prompt: 'alarm clock' },
    { id: 'digital-clock', label: 'Digital Clock', prompt: 'digital clock with LED numbers' },
    { id: 'grandfather-clock', label: 'Grandfather Clock', prompt: 'tall grandfather clock' },
    { id: 'smart-watch', label: 'Smartwatch', prompt: 'smartwatch on wrist' },
  ],
  bowl: [
    { id: 'mixing-bowl', label: 'Mixing Bowl', prompt: 'mixing bowl' },
    { id: 'soup-bowl', label: 'Soup Bowl', prompt: 'soup bowl' },
    { id: 'cereal-bowl', label: 'Cereal Bowl', prompt: 'cereal bowl' },
    { id: 'fruit-bowl', label: 'Fruit Bowl', prompt: 'fruit bowl with fruit' },
    { id: 'pet-bowl', label: 'Pet Bowl', prompt: 'pet food bowl' },
  ],
  umbrella: [
    { id: 'rain-umbrella', label: 'Rain Umbrella', prompt: 'rain umbrella' },
    { id: 'beach-umbrella', label: 'Beach Umbrella', prompt: 'large beach umbrella' },
    { id: 'folding-umbrella', label: 'Folding Umbrella', prompt: 'small folding umbrella' },
  ],
  backpack: [
    { id: 'school-backpack', label: 'School Backpack', prompt: 'school backpack' },
    { id: 'hiking-pack', label: 'Hiking Backpack', prompt: 'hiking backpack with straps' },
    { id: 'laptop-backpack', label: 'Laptop Backpack', prompt: 'laptop backpack' },
  ],
  bicycle: [
    { id: 'mountain-bike', label: 'Mountain Bike', prompt: 'mountain bike' },
    { id: 'road-bike', label: 'Road Bike', prompt: 'road racing bicycle' },
    { id: 'city-bike', label: 'City Bike', prompt: 'city commuter bicycle' },
    { id: 'kids-bike', label: 'Kids Bike', prompt: 'small children bicycle' },
    { id: 'electric-bike', label: 'Electric Bike', prompt: 'electric bicycle with battery' },
  ],
  keyboard: [
    { id: 'mechanical-keyboard', label: 'Mechanical Keyboard', prompt: 'mechanical keyboard with visible key switches' },
    { id: 'membrane-keyboard', label: 'Membrane Keyboard', prompt: 'flat membrane keyboard' },
    { id: 'gaming-keyboard', label: 'RGB Gaming Keyboard', prompt: 'gaming keyboard with RGB backlight' },
    { id: 'wireless-keyboard', label: 'Wireless Keyboard', prompt: 'wireless keyboard' },
    { id: 'laptop-keyboard', label: 'Laptop Keyboard', prompt: 'laptop built-in keyboard' },
  ],
  mouse: [
    { id: 'gaming-mouse', label: 'Gaming Mouse', prompt: 'gaming mouse with buttons and RGB' },
    { id: 'wireless-mouse', label: 'Wireless Mouse', prompt: 'wireless computer mouse' },
    { id: 'trackball', label: 'Trackball', prompt: 'trackball mouse' },
    { id: 'apple-mouse', label: 'Apple Mouse', prompt: 'white Apple Magic Mouse' },
  ],
  'potted plant': [
    { id: 'monstera', label: 'Monstera', prompt: 'monstera plant with split leaves' },
    { id: 'cactus', label: 'Cactus', prompt: 'cactus plant in pot' },
    { id: 'succulent', label: 'Succulent', prompt: 'small succulent plant' },
    { id: 'fern', label: 'Fern', prompt: 'fern plant' },
    { id: 'snake-plant', label: 'Snake Plant', prompt: 'tall snake plant' },
    { id: 'bonsai', label: 'Bonsai', prompt: 'bonsai tree in pot' },
    { id: 'rose', label: 'Rose Plant', prompt: 'rose plant with flowers' },
  ],
  vase: [
    { id: 'flower-vase', label: 'Flower Vase', prompt: 'vase with flowers' },
    { id: 'ceramic-vase', label: 'Ceramic Vase', prompt: 'ceramic vase' },
    { id: 'glass-vase', label: 'Glass Vase', prompt: 'clear glass vase' },
  ],
  'sports ball': [
    { id: 'football', label: 'Football', prompt: 'football soccer ball with black pentagon panels' },
    { id: 'basketball', label: 'Basketball', prompt: 'orange basketball' },
    { id: 'tennis-ball', label: 'Tennis Ball', prompt: 'yellow-green tennis ball' },
    { id: 'cricket-ball', label: 'Cricket Ball', prompt: 'red cricket ball' },
    { id: 'volleyball', label: 'Volleyball', prompt: 'white volleyball with blue and yellow panels' },
    { id: 'baseball', label: 'Baseball', prompt: 'white baseball with red stitching' },
  ],
  kite: [
    { id: 'diamond-kite', label: 'Diamond Kite', prompt: 'diamond shaped kite' },
    { id: 'delta-kite', label: 'Delta Kite', prompt: 'delta wing kite' },
    { id: 'box-kite', label: 'Box Kite', prompt: 'box kite' },
  ],
  bed: [
    { id: 'single-bed', label: 'Single Bed', prompt: 'single bed' },
    { id: 'double-bed', label: 'Double Bed', prompt: 'double bed with two pillows' },
    { id: 'bunk-bed', label: 'Bunk Bed', prompt: 'bunk bed with two levels' },
    { id: 'kids-bed', label: 'Kids Bed', prompt: 'children bed' },
  ],
  'dining table': [
    { id: 'round-table', label: 'Round Table', prompt: 'round dining table' },
    { id: 'rectangular-table', label: 'Rectangular Table', prompt: 'rectangular dining table' },
    { id: 'folding-table', label: 'Folding Table', prompt: 'folding table' },
    { id: 'glass-table', label: 'Glass Table', prompt: 'dining table with glass top' },
  ],
}

// Fallback when a category has no curated list — generic but still useful
export const GENERIC_CANDIDATES: FineGrainedEntry[] = [
  { id: 'brand-new', label: 'Brand New', prompt: 'brand new item' },
  { id: 'used-item', label: 'Used Item', prompt: 'used worn item' },
  { id: 'premium', label: 'Premium Quality', prompt: 'premium high quality item' },
  { id: 'budget', label: 'Budget Quality', prompt: 'budget inexpensive item' },
]

/** Get fine-grained candidates for a COCO class name (case-insensitive). */
export function candidatesFor(className: string): FineGrainedEntry[] {
  const key = className.toLowerCase()
  if (key === 'cell phone') return FINE_GRAINED['cell phone'] ?? GENERIC_CANDIDATES
  const list = FINE_GRAINED[key]
  if (list && Array.isArray(list)) return list
  return GENERIC_CANDIDATES
}

/** True if a curated (non-generic) list exists for this class. */
export function hasCuratedCandidates(className: string): boolean {
  return candidatesFor(className) !== GENERIC_CANDIDATES
}
