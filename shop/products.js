// Primjeri artikala iz Hilarinog cjenika (17.11.2026.). Zamijeniti stvarnim artiklima, slikama i cijenama kad ih Hilari pošalje.
// price = maloprodajna cijena, basePrice = bazna (sidrena) cijena, oboje u EUR.
window.HILARI_PRODUCTS = [
  { id: "buket-s", name: "Cvjetni buket mali", category: "Buketi", price: 18, basePrice: 18, image: "../images/buket2.jpg", description: "Manji buket sezonskog cvijeća." },
  { id: "buket-m", name: "Cvjetni buket srednji", category: "Buketi", price: 31.5, basePrice: 31.5, image: "../images/buket1.jpg", description: "Buket sezonskog cvijeća srednje veličine." },
  { id: "buket-papir", name: "Mješani buket u papiru", category: "Buketi", price: 40, basePrice: 39.5, image: "../images/buket3.jpg", description: "Bogat mješani buket zamotan u dekorativni papir." },
  { id: "buket-l", name: "Cvjetni buket veliki", category: "Buketi", price: 40.5, basePrice: 40.5, image: "../images/buket1.jpg", description: "Veliki buket sezonskog cvijeća." },
  { id: "box-mix-mali", name: "Flower box mix mali", category: "Boxovi", price: 35, basePrice: 35, image: "../images/flowerbox2.jpg", description: "Mješano cvijeće u maloj kutiji." },
  { id: "box-crveni-mali", name: "Flower box mali crveni", category: "Boxovi", price: 40, basePrice: 40.5, image: "../images/flowerbox1.jpg", description: "Crvene ruže u maloj kutiji." },
  { id: "box-crveni-srednji", name: "Flower box srednji crveni", category: "Boxovi", price: 60, basePrice: 58.5, image: "../images/flowerbox1.jpg", description: "Crvene ruže u srednjoj kutiji." },
  { id: "box-mix-veliki", name: "Flower box mix veliki", category: "Boxovi", price: 70, basePrice: 70, image: "../images/flowerbox3.jpg", description: "Mješano cvijeće u velikoj kutiji." },
  { id: "box-crveni-veliki", name: "Flower box veliki crveni", category: "Boxovi", price: 90, basePrice: 85.5, image: "../images/flowerbox1.jpg", description: "Crvene ruže u velikoj kutiji." },
  { id: "vijenac-35", name: "Vijenac mali", category: "Grobni aranžmani", price: 35, basePrice: 35, image: "../images/aranzmani2.jpg", description: "Manji vijenac od svježeg cvijeća." },
  { id: "vijenac-60", name: "Vijenac srednji", category: "Grobni aranžmani", price: 60, basePrice: 60, image: "../images/aranzmani2.jpg", description: "Vijenac srednje veličine." },
  { id: "vijenac-100", name: "Vijenac veliki", category: "Grobni aranžmani", price: 100, basePrice: 100, image: "../images/aranzmani3.jpg", description: "Veliki vijenac od svježeg cvijeća." },
  { id: "vijenac-150", name: "Vijenac XL", category: "Grobni aranžmani", price: 150, basePrice: 150, image: "../images/aranzmani3.jpg", description: "Najveći vijenac iz ponude." },
  { id: "hortenzija", name: "Hortenzija u tegli", category: "Cvijeće u teglama", price: 20, basePrice: 20, image: "", description: "Hortenzija u tegli." },
  { id: "orhideja", name: "Orhideja (Phalaenopsis)", category: "Cvijeće u teglama", price: 20, basePrice: 20, image: "", description: "Orhideja u tegli." },
  { id: "anthurium", name: "Anthurium", category: "Cvijeće u teglama", price: 20, basePrice: 20, image: "", description: "Anthurium u tegli, srednji." },
  { id: "ciklama", name: "Ciklama", category: "Cvijeće u teglama", price: 6, basePrice: 6, image: "", description: "Ciklama u tegli." }
];
window.HILARI_CATEGORIES = ["Buketi", "Boxovi", "Grobni aranžmani", "Cvijeće u teglama"];
window.HILARI_DELIVERY = {
  zones: [
    { id: "zagreb", label: "Grad Zagreb (uključujući Sesvete)", fee: 10 },
    { id: "dugo-selo", label: "Dugo Selo", fee: 15 }
  ],
  freeFrom: 50,
  sameDayCutoffHour: 10,
  // Neradni dani: nedjelje + državni praznici RH (2026.–2027.)
  holidays: ["2026-12-25","2026-12-26","2027-01-01","2027-01-06","2027-03-28","2027-03-29","2027-05-01","2027-05-27","2027-05-30","2027-06-22","2027-08-05","2027-08-15","2027-11-01","2027-11-18","2027-12-25","2027-12-26"]
};
