export const clients = [
  { name: "SMA Negeri 1 Jakarta", organization: "SMA Negeri 1 Jakarta", type: "Sekolah", city: "Jakarta", contact: "osn@sman1jkt.sch.id", projects: 2 },
  { name: "Universitas Indonesia", organization: "UI", type: "Universitas", city: "Depok", contact: "events@ui.ac.id", projects: 1 },
  { name: "Dinas Pendidikan DKI", organization: "Disdik DKI", type: "Pemerintah", city: "Jakarta", contact: "olimpiade@disdik.jakarta.go.id", projects: 3 },
  { name: "PT EduTech Indonesia", organization: "EduTech", type: "Korporasi", city: "Bandung", contact: "hello@edutech.id", projects: 1 },
];

export const schedule = [
  { date: "28 Des 2026", time: "09:00", title: "Review layout venue OSN", project: "EVT-2026-001", owner: "Siti Nurhaliza", status: "Terjadwal" },
  { date: "30 Des 2026", time: "13:00", title: "Meeting proposal UI Science Fair", project: "EVT-2026-002", owner: "Ahmad Rizki", status: "Terjadwal" },
  { date: "15 Jan 2027", time: "10:00", title: "Technical meeting vendor", project: "EVT-2026-001", owner: "Dewi Lestari", status: "Menunggu" },
];

export const inventory = [
  { item: "Kursi lipat", category: "Furniture", stock: 1800, minimum: 2000, condition: "Perlu tambahan" },
  { item: "Meja registrasi", category: "Furniture", stock: 36, minimum: 20, condition: "Baik" },
  { item: "LED panel 3x2m", category: "Production", stock: 4, minimum: 2, condition: "Baik" },
  { item: "Tenda 10x20m", category: "Logistics", stock: 8, minimum: 10, condition: "Perlu tambahan" },
];

export const vendors = [
  { name: "PT Kreasi Panggung", category: "Production", contact: "Rudi Hartono", phone: "0812-3456-7890", rating: "4.8", status: "Aktif" },
  { name: "Jakarta Event Rental", category: "Equipment", contact: "Maya Sari", phone: "0813-2222-4455", rating: "4.6", status: "Aktif" },
  { name: "Catering Nusantara", category: "Catering", contact: "Andi Wijaya", phone: "0821-8899-0011", rating: "4.7", status: "Review" },
];

export const invoices = [
  { number: "INV-2026-001", client: "Dinas Pendidikan DKI", amount: "Rp 750.000.000", due: "05 Jan 2027", status: "Menunggu Pembayaran" },
  { number: "INV-2026-002", client: "Universitas Indonesia", amount: "Rp 425.000.000", due: "10 Jan 2027", status: "Draft" },
  { number: "INV-2025-018", client: "Kemendikbud", amount: "Rp 1.800.000.000", due: "Lunas", status: "Lunas" },
];

export const documents = [
  { name: "Proposal OSN Nasional 2026.pdf", type: "Proposal", owner: "Ahmad Rizki", updated: "27 Des 2026" },
  { name: "Layout Venue JCC v3.pdf", type: "Desain", owner: "Raka Pratama", updated: "26 Des 2026" },
  { name: "Kontrak Vendor Panggung.pdf", type: "Kontrak", owner: "Siti Nurhaliza", updated: "22 Des 2026" },
];
