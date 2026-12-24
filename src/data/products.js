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

// Prices in RWF. Adjust to your real price list.
export const PRODUCTS = [
  { id: "p01", name: "A4 Printing Paper (500 sheets)", category: "Printing paper", price: 7500, stock: 40, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT9aAJ7DECro5R87_vY6TWuA1qq3LLZhtIuZ3RnZ7dpw&s", description: "Bright white 80gsm A4 paper for printing, copies and office use." },
  { id: "p02", name: " NKUNDAMAHORO Book 200 pages", category: "Exercise books", price: 700, stock: 60, image:"https://isokko.com/m/media/upload/photos/2026/12/Nkunda-Mahoro-Notebooks-200-Pages-6-Book-20261203-071237_bc0577760a.jpg", description: " book for records and class work." },
  { id: "p03", name: "MANUSCIPT BOOK A4", category: "Exercise books", price: 4000, stock: 50,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZlnjsrOi0teRg-IWQLIA6vIjxk7IyeL7hmDLtHwga2Q&s=10", description: "Standard ruled exercise books, ideal for primary and secondary students." },
  { id: "p04", name: "Book Cover A4", category: "Notebooks", price: 500, stock: 35, image:"https://papeteri.com/cdn/shop/products/5ab9019385cb5a42a78ddd18-readable_1000x.jpg?v=1560844510", description: "A5 lined notebook with strong binding for daily notes." },
  { id: "p05", name: "Bic Pens (Box of 50)", category: "Pens & Pencils", price: 9500, stock: 30,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmziJfrS38KEdPf-wXte43rfTRlxA9oDpSQeo_hnNGbA&s=10", description: "Smooth-writing blue ballpoint pens, box of 50." },
  { id: "p06", name: "Dolphine Pencils (Pack of 12)", category: "Pens & Pencils", price: 1000, stock: 80, image: "https://murukali.com/cdn/shop/files/1000_512x640.jpg?v=1779097889", description: "HB pencils with erasers, good for school and sketching." },
  { id: "p07", name: "Eraseres", category: "School supplies", price: 200, stock: 70,  image: "https://m.media-amazon.com/images/I/716YBLPCc7L.jpg", description: "Dust-free erasers plus 30cm transparent rulers." },
  { id: "p08", name: "Box Files (A4)", category: "Files & Folders", price: 500, stock: 25, image: "https://cdn11.bigcommerce.com/s-wtulnkmvw7/images/stencil/1280x1280/products/14574/57040/Recycled-Two-Pocket-Paper-Portfolios-Assorted-Set-of-100-Folders-211318_20537__96515.1716603943.jpg?c=1", description: "Sturdy A4 box files for archiving office documents." },
  { id: "p09", name: "Envelopes A4 (Pack of 25)", category: "Files & Folders", price: 4500, stock: 45, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXeDJuVdnX7EhIgWkrM1tTksd2oeUOTVo2oOZzGiLu8A&s=10", description: "Brown A4 envelopes for documents and applications." },
  { id: "p10", name: "Stapler + Staples Set", category: "Office supplies", price: 5000, stock: 20,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWeNG7SahRWg7G4KFgRjoQ8atGM5D2J5Ex2ykpS2RMcseAOaXbb_KjYEY&s=10", description: "Medium-duty stapler with two boxes of staples." },
  { id: "p11", name: "Printer Ink Refill", category: "Printing materials", price: 15000, stock: 15, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6lOW4DbQ23-0TkD-owT2IIJcfE5tbgSRJuDCIP0-H-jX7ZzPEAeYmbpxx&s=10", description: "Quality black refill ink. Confirm your printer model before ordering." },
  { id: "p12", name: "Geometry Set (8 pcs)", category: "School supplies", price: 3000, stock: 55, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoW8FkFZC7hVG_SyRCPepCAd-mNh65okqimSYgvpEeepF7-FL4HSDD5ods&s=10", description: "Complete maths set in a reusable case." },
  { id: "p13", name: "Sticky Notes (6 pads)", category: "Office supplies", price: 3500, stock: 48, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWgUxn1JJKqGqX7i49ApfAfDsLtsG1deM-aWsxUdHtIA&s=10", description: "Assorted sticky notes for office and study reminders." },
  { id: "p14", name: "Manila Paper ", category: "Files & Folders", price: 500, stock: 38, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJnXITbfYpk_997zY5rKoSNff4ZdWMRtJ-1-T7zt2bGRTWZ53JCyfDDRs&s=10", description: "Classic manila folders for filing and applications." },
  { id: "p15", name: "Whiteboard Markers ", category: "Office supplies", price: 1000, stock: 32,  image: "https://www.soniofficemate.com/cdn/shop/files/01._Fine_Tip_Whiteboard_Marker_-_Pack_of_4_-_Mix_SOM.webp?v=1791798421&width=1946", description: "Low-odour markers in black, blue, red and green." },
  {
    id: "p16",
    name: "Printing Services",
    category: "Printing materials",
    price: 100,
    stock: 999,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIpPnVicNRty5g7ytQcVwnCF2M4dWVwv6GrJ7i8UOuZhW1RrsXUUMUwqk&s=10",
    description: "Choose from paper, T-shirt, and mug printing services.",
    variants: [
      {
        id: "p16-paper",
        name: "Paper Printing (per page)",
        price: 100,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIpPnVicNRty5g7ytQcVwnCF2M4dWVwv6GrJ7i8UOuZhW1RrsXUUMUwqk&s=10",
        stock: 999,
        description: "In-shop printing and photocopy service. Bring files on phone or USB.",
      },
      {
        id: "p16-tshirt",
        name: "T-shirt Printing",
        price: 2000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtgr945JKsOAmcwggXfqGrGXYhaIpHclTqF5EaYcBaL5AT_UjVcanDrjc&s=10",
        stock: 999,
        description: "Custom printing on T-shirts.",
      },
      {
        id: "p16-mug",
        name: "Mug Printing",
        price: 3000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIOnPgIHoVks4YKpTMjJik5RZCd1PlCR2J9vkMY_maTR9Br94fmBB2HBJP&s=10",
        stock: 999,
        description: "Custom printing on mugs.",
      },
    ],
  },
];

export const formatRwf = (n) =>
  `${Number(n || 0).toLocaleString("en-RW")} RWF`;
