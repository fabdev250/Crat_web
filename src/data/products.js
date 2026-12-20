export const SHOP_CATEGORIES = [
  "All",
  "Printing paper",
  "Exercise books",
  "Notebooks",
  "Pens & Pencils",
  "Files & Folders",
  "Office supplies",
  "School supplies",
  "Printing materials",
];

const img = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

// Prices in RWF. Adjust to your real price list.
export const PRODUCTS = [
  { id: "p01", name: "A4 Printing Paper (500 sheets)", category: "Printing paper", price: 6500, stock: 40, image: img("photo-1586075010923-2dd4570fb338"), description: "Bright white 80gsm A4 paper for printing, copies and office use." },
  { id: "p02", name: "Counter Book 200 pages", category: "Exercise books", price: 3500, stock: 60, image: img("photo-1531346878377-a5be20888e57"), description: "Durable hard-cover counter book for records and class work." },
  { id: "p03", name: "Exercise Books Pack (12 pcs)", category: "Exercise books", price: 6000, stock: 50, image: img("photo-1517971129774-8a2b38fa128e"), description: "Standard ruled exercise books, ideal for primary and secondary students." },
  { id: "p04", name: "Hardcover Notebook A5", category: "Notebooks", price: 4000, stock: 35, image: img("photo-1531346878377-a5be20888e57"), description: "A5 lined notebook with strong binding for daily notes." },
  { id: "p05", name: "Ballpoint Pens (Box of 50)", category: "Pens & Pencils", price: 7500, stock: 30, image: img("photo-1583485088034-697b5bc54ccd"), description: "Smooth-writing blue ballpoint pens, box of 50." },
  { id: "p06", name: "HB Pencils (Pack of 12)", category: "Pens & Pencils", price: 2500, stock: 80, image: img("photo-1452860606245-08befc0ff44b"), description: "HB pencils with erasers, good for school and sketching." },
  { id: "p07", name: "Erasers + Rulers Set", category: "School supplies", price: 2000, stock: 70, image: img("photo-1583485088034-697b5bc54ccd"), description: "Dust-free erasers plus 30cm transparent rulers." },
  { id: "p08", name: "Box Files (A4, Pack of 5)", category: "Files & Folders", price: 12000, stock: 25, image: img("photo-1586075010923-2dd4570fb338"), description: "Sturdy A4 box files for archiving office documents." },
  { id: "p09", name: "Envelopes A4 (Pack of 25)", category: "Files & Folders", price: 5000, stock: 45, image: img("photo-1586075010923-2dd4570fb338"), description: "Brown A4 envelopes for documents and applications." },
  { id: "p10", name: "Stapler + Staples Set", category: "Office supplies", price: 8500, stock: 20, image: img("photo-1583485088034-697b5bc54ccd"), description: "Medium-duty stapler with two boxes of staples." },
  { id: "p11", name: "Printer Ink Refill (Black)", category: "Printing materials", price: 15000, stock: 15, image: img("photo-1612815154858-60aa4c59eaa6"), description: "Quality black refill ink. Confirm your printer model before ordering." },
  { id: "p12", name: "Geometry Set (8 pcs)", category: "School supplies", price: 3000, stock: 55, image: img("photo-1452860606245-08befc0ff44b"), description: "Complete maths set in a reusable case." },
  { id: "p13", name: "Sticky Notes (6 pads)", category: "Office supplies", price: 3500, stock: 48, image: img("photo-1586075010923-2dd4570fb338"), description: "Assorted sticky notes for office and study reminders." },
  { id: "p14", name: "Manila Folders (Pack of 20)", category: "Files & Folders", price: 6000, stock: 38, image: img("photo-1586075010923-2dd4570fb338"), description: "Classic manila folders for filing and applications." },
  { id: "p15", name: "Whiteboard Markers (Pack of 4)", category: "Office supplies", price: 4500, stock: 32, image: img("photo-1583485088034-697b5bc54ccd"), description: "Low-odour markers in black, blue, red and green." },
  { id: "p16", name: "Photocopy / Printing Service (per page)", category: "Printing materials", price: 100, stock: 999, image: img("photo-1612815154858-60aa4c59eaa6"), description: "In-shop printing and photocopy service. Bring files on phone or USB." },
];

export const formatRwf = (n) =>
  `${Number(n || 0).toLocaleString("en-RW")} RWF`;
