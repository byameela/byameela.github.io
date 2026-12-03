// ─────────────────────────────────────────────────────────────
// By Ameela · everything about the salon lives in this one file.
// The page, the reception calendar and the database seed all read it.
// SAMPLE DATA until the salon sends its real services, prices,
// specialists and hours. Fields marked TODO wait for their reply.
// ─────────────────────────────────────────────────────────────
window.SALON = {
  sample: true,                         // shows the "test data" ribbon; set false at launch
  calendar: 'ameela-test',              // 'ameela-live' at launch (separate calendar)
  refPrefix: 'AM',
  tz: 'Asia/Kuwait',
  slotStep: 30, minNotice: 30, maxDays: 21,

  name: { ar: 'باي أميلا', en: 'By Ameela' },        // spelling confirmed by owner 3 Dec
  tagline: { ar: 'صالون شعر وتجميل', en: 'Premium hair & beauty salon' },
  area: { ar: 'بنيد القار، الكويت', en: 'Bneid Al-Gar, Kuwait' },
  address: { ar: 'بنيد القار، قطعة 1، شارع 80، بناية أمان، الدور الأول، رقم 2',
             en: 'Bneid Al-Gar, Block 1, Street 80, Aman Building, 1st floor, No. 2' },
  map: 'https://maps.app.goo.gl/aHpE49qtYHQTtUtZ9',
  rating: { value: 4.8, count: 212 },
  instagram: 'https://www.instagram.com/byameelabs',  // @byameelabs
  tiktok: 'https://www.tiktok.com/@byameelas',
  email: 'byameelas@gmail.com',
  licence: '2025/5182',                                // رقم الترخيص (from their Instagram bio)
  whatsapp: '96556548998',                             // "Book your visit – 5654-8998" (Instagram bio)
  logo: 'logo.png',                                    // from their Instagram profile
  colors: { ground: '#F4ECE2', paper: '#FEF8F3', ink: '#3B2E22', soft: '#86786A',
            line: '#E6D8C6', accent: '#8A6E45', deep: '#3B2E22', gold: '#A48A64',
            hero1: '#EADDCB', hero2: '#DDCBB3' },  // taken from their logo and posts

  // 0 = Sunday … 6 = Saturday. From Google Maps: Mon–Sat 10am–8pm, Sunday closed.
  hours: { 1: ['10:00', '20:00'], 2: ['10:00', '20:00'], 3: ['10:00', '20:00'],
           4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '20:00'] },

  categories: [
    { id: 'hair',   ar: 'الشعر',   en: 'Hair' },
    { id: 'nails',  ar: 'الأظافر', en: 'Nails' },
    { id: 'skin',   ar: 'البشرة',  en: 'Skin' },
    { id: 'makeup', ar: 'المكياج', en: 'Make-up' }
  ],

  services: [
    { id: 'cut',    cat: 'hair',   min: 60, price: 12, ar: 'قص وسشوار',     en: 'Cut and blow-dry',  by: ['sara', 'haya'] },
    { id: 'roots',  cat: 'hair',   min: 90, price: 18, ar: 'صبغة جذور',     en: 'Root colour',       by: ['sara', 'haya'] },
    { id: 'blow',   cat: 'hair',   min: 45, price: 7,  ar: 'سشوار',         en: 'Blow-dry',          by: ['sara', 'haya', 'noor'] },
    { id: 'gel',    cat: 'nails',  min: 60, price: 10, ar: 'مناكير جل',     en: 'Gel manicure',      by: ['noor', 'maha'] },
    { id: 'pedi',   cat: 'nails',  min: 50, price: 9,  ar: 'باديكير',       en: 'Pedicure',          by: ['noor', 'maha'] },
    { id: 'facial', cat: 'skin',   min: 60, price: 18, ar: 'تنظيف بشرة',    en: 'Facial',            by: ['maha'] },
    { id: 'event',  cat: 'makeup', min: 90, price: 45, ar: 'مكياج مناسبات', en: 'Occasion make-up',  by: ['maha'] }
  ],

  specialists: [
    { id: 'sara', ar: 'سارة', en: 'Sara', shifts: { 1: ['10:00', '20:00'], 2: ['10:00', '20:00'], 3: ['10:00', '20:00'], 4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '20:00'] } },
    { id: 'haya', ar: 'هيا',  en: 'Haya', shifts: { 1: ['12:00', '20:00'], 2: ['12:00', '20:00'], 3: ['12:00', '20:00'], 4: ['12:00', '20:00'], 5: ['12:00', '20:00'], 6: ['12:00', '20:00'] } },
    { id: 'noor', ar: 'نور',  en: 'Noor', shifts: { 1: ['10:00', '20:00'], 2: ['10:00', '20:00'], 3: ['10:00', '20:00'], 4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '20:00'] } },
    { id: 'maha', ar: 'مها',  en: 'Maha', shifts: { 1: ['12:00', '20:00'], 2: ['12:00', '20:00'], 3: ['12:00', '20:00'], 4: ['12:00', '20:00'], 5: ['12:00', '20:00'], 6: ['12:00', '20:00'] } }
  ],

  // Daily breaks. specialist null = everyone.
  breaks: [
    { specialist: 'noor', days: [1, 2, 3, 4, 5, 6], from: '15:00', to: '16:00' }
  ],

  // Online backend (Supabase). Filled in at deploy time.
  backend: { url: 'https://gluksloyqpfysiqpvpjo.supabase.co', anonKey: 'sb_publishable_FHHcsCi29QQWX_y8z4zuGw_CLYJFpHY' }
};
