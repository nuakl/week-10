(function () {
  'use strict';

  var STORAGE_KEYS = {
    cart: 'kala_cart_v1',
    phase: 'kala_circadian_phase_v1',
    burnLogs: 'kala_burn_logs_v1',
    orders: 'kala_orders_v1',
    wishlist: 'kala_wishlist_v1',
    reviews: 'kala_reviews_v1',
  };

  var FREE_SHIPPING_THRESHOLD = 500000;
  var CUSTOM_BASE_PRICE = 295000;
  var GIFT_WRAP_PRICE = 15000;

  var VOUCHERS = {
    KALA10: { code: 'KALA10', type: 'percent', value: 10, minSubtotal: 0, label: 'Diskon 10%' },
    FAJAR25: { code: 'FAJAR25', type: 'flat', value: 25000, minSubtotal: 300000, label: 'Potongan Rp 25.000' },
    GRATISONGKIR: { code: 'GRATISONGKIR', type: 'freeship', value: 0, minSubtotal: 0, label: 'Gratis Ongkir Reguler/Hemat' },
  };

  var COURIERS = [
    { id: 'reguler', name: 'JNE / J&T Reguler', eta: 'Estimasi 2–3 hari kerja', price: 25000, freeEligible: true },
    { id: 'hemat', name: 'SiCepat Halu Hemat', eta: 'Estimasi 3–5 hari kerja', price: 15000, freeEligible: true },
    { id: 'instan', name: 'Kurir Instan (Jabodetabek)', eta: 'Tiba di hari yang sama (3–5 jam)', price: 45000, freeEligible: false },
  ];

  var VA_BANKS = [
    { id: 'bca', name: 'BCA Virtual Account', prefix: '3901' },
    { id: 'mandiri', name: 'Mandiri Virtual Account', prefix: '8950' },
    { id: 'bni', name: 'BNI Virtual Account', prefix: '8241' },
    { id: 'bri', name: 'BRI Virtual Account (BRIVA)', prefix: '8881' },
  ];

  var EWALLETS = [
    { id: 'gopay', name: 'GoPay' },
    { id: 'ovo', name: 'OVO' },
    { id: 'dana', name: 'DANA' },
    { id: 'shopeepay', name: 'ShopeePay' },
  ];

  var TRACK_STAGES = [
    'Pesanan Diterima',
    'Dituang & Dikemas',
    'Dalam Pengiriman',
    'Terkirim',
  ];

  var CIRCADIAN_PHASES = [
    {
      id: 'fajar',
      label: 'Fajar',
      timeRange: '05:30 – 09:30',
      isDark: false,
      headline: 'Menyambut pagi dengan kejernihan botani.',
      lead: 'Cahaya awal yang lembut berpadu dengan ekstrak kulit bergamot, jarum pinus, dan embun tanah basah untuk membangun fokus tanpa kegelisahan.',
      featuredSlug: 'embun-fajar',
      ritualFocus: 'Kejernihan Napas & Awal Hari',
      heroImage: './images/hero-fajar.jpg',
    },
    {
      id: 'siang',
      label: 'Tengah Hari',
      timeRange: '10:00 – 15:30',
      isDark: false,
      headline: 'Struktur tenang di tengah ruang kerja.',
      lead: 'Formulasi kayu kering, batu mineral, dan teh putih menjaga ketenangan konsentrasi selama jam kerja padat tanpa aroma manis yang membebani.',
      featuredSlug: 'kertas-cedar',
      ritualFocus: 'Fokus Kerja & Struktur Ruang',
      heroImage: './images/hero-siang.jpg',
    },
    {
      id: 'senja',
      label: 'Senja',
      timeRange: '16:30 – 19:30',
      isDark: true,
      headline: 'Peralihan hangat saat langit mulai meredup.',
      lead: 'Memperlambat ritme setelah hari yang panjang melalui kapulaga hijau panggang, jeruk darah kering, dan kehangatan kayu teras.',
      featuredSlug: 'bara-senja',
      ritualFocus: 'Transisi Tenang & Pelepas Lelah',
      heroImage: './images/hero-senja.jpg',
    },
    {
      id: 'malam',
      label: 'Malam',
      timeRange: '20:00 – 23:30',
      isDark: true,
      headline: 'Keheningan dalam batu basal dan cahaya api.',
      lead: 'Sumbu kayu cendana berderak pelan melepaskan resin labdanum, garam laut gelap, dan hinoki, menyiapkan suhu emosi menuju istirahat mendalam.',
      featuredSlug: 'hening-malam',
      ritualFocus: 'Pemulihan & Tidur Berkualitas',
      heroImage: './images/hero-malam.jpg',
    },
  ];

  var CANDLE_CATALOG = [
    {
      id: 'kl-01',
      slug: 'embun-fajar',
      name: 'Embun Fajar',
      subtitle: 'Bergamot Hijau · Eucalyptus · Teh Putih',
      circadianPhase: 'fajar',
      phaseLabel: 'Fajar',
      recommendedHours: '05:30 – 09:00',
      scentFamily: 'botani',
      familyLabel: 'Botani',
      price180g: 285000,
      price320g: 445000,
      burnHours180g: 45,
      burnHours320g: 72,
      waxFormula: '70% Kedelai Organik · 30% Lilin Lebah Lokal',
      vesselMaterial: 'Keramik Stoneware Glasir Celadon',
      wickType: 'Kapas Kepang Bebas Timbal',
      editorialTag: 'Edisi Pagi',
      image: './images/candle-embun-fajar.jpg',
      notes: {
        top: 'Bergamot Hijau & Serai Segar',
        heart: 'Daun Teh Putih & Eucalyptus Radiata',
        base: 'Kayu Cedar Putih & Akar Iris',
      },
    },
    {
      id: 'kl-02',
      slug: 'kabut-pinus',
      name: 'Kabut Pinus',
      subtitle: 'Jarum Pinus · Buah Juniper · Lumut Pagi',
      circadianPhase: 'fajar',
      phaseLabel: 'Fajar',
      recommendedHours: '06:00 – 09:30',
      scentFamily: 'kayu',
      familyLabel: 'Kayu',
      price180g: 305000,
      price320g: 470000,
      burnHours180g: 46,
      burnHours320g: 74,
      waxFormula: '75% Kedelai · 25% Lilin Lebah Alami',
      vesselMaterial: 'Keramik Matte Hijau Sage',
      wickType: 'Sumbu Kayu Cendana Tipis',
      image: './images/candle-kabut-pinus.jpg',
      notes: {
        top: 'Buah Juniper & Kulit Jeruk Purut',
        heart: 'Jarum Pinus Pegunungan & Sage Liar',
        base: 'Lumut Ek & Kayu Cemara Kering',
      },
    },
    {
      id: 'kl-03',
      slug: 'hujan-tropis',
      name: 'Hujan Tropis',
      subtitle: 'Vetiver Garut · Pandan Basah · Batu Kali',
      circadianPhase: 'fajar',
      phaseLabel: 'Fajar',
      recommendedHours: '07:00 – 10:30',
      scentFamily: 'mineral',
      familyLabel: 'Mineral',
      price180g: 295000,
      price320g: 460000,
      burnHours180g: 45,
      burnHours320g: 70,
      waxFormula: '75% Lilin Nabati · 25% Beeswax Murni',
      vesselMaterial: 'Kaca Frosted Mineral Abu-abu',
      wickType: 'Kapas Organik Tanpa Inti Logam',
      image: './images/candle-hujan-tropis.jpg',
      notes: {
        top: 'Embun Pandan & Jeruk Nipis Hijau',
        heart: 'Petrichor Mineral & Lumut Hutan',
        base: 'Akar Vetiver Garut & Nilam Aceh',
      },
    },
    {
      id: 'kl-04',
      slug: 'kertas-cedar',
      name: 'Kertas & Cedar',
      subtitle: 'Cedar Atlas · Teh Oolong · Kapas Kering',
      circadianPhase: 'siang',
      phaseLabel: 'Tengah Hari',
      recommendedHours: '10:00 – 15:30',
      scentFamily: 'kayu',
      familyLabel: 'Kayu',
      price180g: 310000,
      price320g: 475000,
      burnHours180g: 48,
      burnHours320g: 75,
      waxFormula: '80% Kedelai Alami · 20% Minyak Kelapa Murni',
      vesselMaterial: 'Keramik Bertekstur Fluted Alabaster',
      wickType: 'Kapas Kepang Halus',
      editorialTag: 'Favorit Studio',
      image: './images/candle-kertas-cedar.jpg',
      notes: {
        top: 'Lada Merah Muda & Daun Violet',
        heart: 'Serutan Cedar Atlas & Kertas Arsip',
        base: 'Cendana Jawa & Amber Kering',
      },
    },
    {
      id: 'kl-05',
      slug: 'teh-putih-bambu',
      name: 'Teh Putih & Bambu',
      subtitle: 'Daun Teh Silver Tip · Bambu Muda · Linen',
      circadianPhase: 'siang',
      phaseLabel: 'Tengah Hari',
      recommendedHours: '11:00 – 15:00',
      scentFamily: 'botani',
      familyLabel: 'Botani',
      price180g: 290000,
      price320g: 450000,
      burnHours180g: 46,
      burnHours320g: 72,
      waxFormula: '75% Kedelai · 25% Beeswax Putih',
      vesselMaterial: 'Porselen Alabaster Tanpa Glasir',
      wickType: 'Kapas Kepang Organik',
      image: './images/candle-teh-subuh.jpg',
      notes: {
        top: 'Tunas Bambu & Kulit Lemon Kering',
        heart: 'Teh Putih Ciwidey & Linen Jemur',
        base: 'Akar Anggrek Putih & Kayu Hinoki Ringan',
      },
    },
    {
      id: 'kl-06',
      slug: 'batu-sunyi',
      name: 'Batu Sunyi',
      subtitle: 'Kapur Mineral · Daun Eucalyptus · Kerikil Kali',
      circadianPhase: 'siang',
      phaseLabel: 'Tengah Hari',
      recommendedHours: '12:00 – 16:00',
      scentFamily: 'mineral',
      familyLabel: 'Mineral',
      price180g: 315000,
      price320g: 485000,
      burnHours180g: 48,
      burnHours320g: 76,
      waxFormula: '70% Kedelai Organik · 30% Rapeseed',
      vesselMaterial: 'Keramik Semen Mineral Abu Muda',
      wickType: 'Kapas Kepang Inti Padat',
      image: './images/candle-batu-sunyi.jpg',
      notes: {
        top: 'Eucalyptus Biru & Udara Pegunungan',
        heart: 'Batu Kapur Basah & Daun Rosemary',
        base: 'Kasturi Mineral & Kayu Driftwood',
      },
    },
    {
      id: 'kl-07',
      slug: 'bara-senja',
      name: 'Bara Senja',
      subtitle: 'Kapulaga Hijau · Amber Asap · Kulit Kayu',
      circadianPhase: 'senja',
      phaseLabel: 'Senja',
      recommendedHours: '16:30 – 19:30',
      scentFamily: 'rempah',
      familyLabel: 'Rempah',
      price180g: 325000,
      price320g: 495000,
      burnHours180g: 50,
      burnHours320g: 78,
      waxFormula: '70% Lilin Lebah · 30% Rapeseed Organik',
      vesselMaterial: 'Kaca Tebal Amber Asap',
      wickType: 'Kapas Anyam Ganda',
      editorialTag: 'Daya Sebar Tinggi',
      image: './images/candle-bara-senja.jpg',
      notes: {
        top: 'Kapulaga Hijau & Kulit Jeruk Darah',
        heart: 'Teh Hitam Panggang & Kayu Manis Ceylon',
        base: 'Amber Asap & Labdanum Emas',
      },
    },
    {
      id: 'kl-08',
      slug: 'kayu-teras',
      name: 'Kayu Teras',
      subtitle: 'Cendana Timor · Amber Hangat · Kopi Panggang Ringan',
      circadianPhase: 'senja',
      phaseLabel: 'Senja',
      recommendedHours: '17:00 – 20:00',
      scentFamily: 'kayu',
      familyLabel: 'Kayu',
      price180g: 335000,
      price320g: 510000,
      burnHours180g: 50,
      burnHours320g: 78,
      waxFormula: '75% Beeswax · 25% Kedelai Organik',
      vesselMaterial: 'Keramik Glasir Umber Asap',
      wickType: 'Kapas Kepang Organik',
      image: './images/candle-kayu-teras.jpg',
      notes: {
        top: 'Biji Ketumbar & Kayu Manis Halus',
        heart: 'Teras Cendana Timor & Daun Tembakau Muda',
        base: 'Resin Benzoin & Kayu Guaiac',
      },
    },
    {
      id: 'kl-09',
      slug: 'jeruk-petang',
      name: 'Jeruk Petang',
      subtitle: 'Jeruk Darah Kering · Cengkeh Maluku · Cendana',
      circadianPhase: 'senja',
      phaseLabel: 'Senja',
      recommendedHours: '16:30 – 19:30',
      scentFamily: 'botani',
      familyLabel: 'Botani',
      price180g: 300000,
      price320g: 465000,
      burnHours180g: 46,
      burnHours320g: 74,
      waxFormula: '75% Kedelai · 25% Minyak Kelapa',
      vesselMaterial: 'Kaca Bergalur Amber',
      wickType: 'Kapas Kepang Halus',
      image: './images/candle-jeruk-petang.jpg',
      notes: {
        top: 'Jeruk Darah Kering & Mandarin Hijau',
        heart: 'Cengkeh Maluku & Bunga Neroli',
        base: 'Cendana Halus & Amber Madu',
      },
    },
    {
      id: 'kl-10',
      slug: 'hening-malam',
      name: 'Hening Malam',
      subtitle: 'Kayu Hinoki · Asap Kemenyan · Arang Hitam',
      circadianPhase: 'malam',
      phaseLabel: 'Malam',
      recommendedHours: '20:30 – 23:30',
      scentFamily: 'mineral',
      familyLabel: 'Mineral',
      price180g: 365000,
      price320g: 545000,
      burnHours180g: 52,
      burnHours320g: 82,
      waxFormula: '65% Kedelai · 35% Lilin Kelapa & Cendana',
      vesselMaterial: 'Batu Basal Pahat Tangan',
      wickType: 'Sumbu Kayu Cendana Berderak',
      editorialTag: 'Sumbu Kayu',
      image: './images/candle-hening-malam.jpg',
      notes: {
        top: 'Daun Cemara & Lada Hitam',
        heart: 'Kayu Hinoki Jepang & Gaharu Muda',
        base: 'Kemenyan Sumatra & Batu Basal Hangat',
      },
    },
    {
      id: 'kl-11',
      slug: 'rempah-pustaka',
      name: 'Rempah Pustaka',
      subtitle: 'Bunga Lawang · Labdanum · Kulit Kayu Tua',
      circadianPhase: 'malam',
      phaseLabel: 'Malam',
      recommendedHours: '19:30 – 23:00',
      scentFamily: 'rempah',
      familyLabel: 'Rempah',
      price180g: 340000,
      price320g: 520000,
      burnHours180g: 50,
      burnHours320g: 80,
      waxFormula: '75% Beeswax Gelap · 25% Minyak Nabati',
      vesselMaterial: 'Keramik Glasir Perunggu Tua',
      wickType: 'Kapas Kepang Inti Padat',
      image: './images/candle-rempah-pustaka.jpg',
      notes: {
        top: 'Bunga Lawang & Pala Banda',
        heart: 'Kulit Kayu Walnut & Tembakau Kering',
        base: 'Resin Labdanum & Benzoin Emas',
      },
    },
    {
      id: 'kl-12',
      slug: 'garam-malam',
      name: 'Garam Malam',
      subtitle: 'Garam Laut Kasar · Kayu Apung · Kemenyan Putih',
      circadianPhase: 'malam',
      phaseLabel: 'Malam',
      recommendedHours: '21:00 – 23:30',
      scentFamily: 'mineral',
      familyLabel: 'Mineral',
      price180g: 330000,
      price320g: 505000,
      burnHours180g: 49,
      burnHours320g: 78,
      waxFormula: '70% Kedelai · 30% Beeswax Alami',
      vesselMaterial: 'Keramik Arang Hitam Matte',
      wickType: 'Kapas Kepang Organik',
      image: './images/candle-garam-malam.jpg',
      notes: {
        top: 'Kristal Garam Laut & Bergamot Gelap',
        heart: 'Kayu Apung & Daun Sage Hitam',
        base: 'Kemenyan Putih & Cendana Gelap',
      },
    },
  ];

  var VESSEL_OPTIONS = [
    { id: 'keramik', name: 'Keramik Tanah Liat', finish: 'Matte Pasir Alabaster', extraPrice: 0, image: './images/vessel-keramik.jpg' },
    { id: 'obsidian', name: 'Kaca Obsidian Tebal', finish: 'Semi-Transparan Gelap', extraPrice: 45000, image: './images/vessel-obsidian.jpg' },
    { id: 'travertine', name: 'Batu Travertine Pahat', finish: 'Batu Alam Berpori', extraPrice: 85000, image: './images/vessel-travertine.jpg' },
  ];

  var WICK_OPTIONS = [
    { id: 'kapas', name: 'Kapas Kepang Organik', detail: 'Nyala tenang tanpa suara, kolam lilin merata.', extraPrice: 0, burnCharacter: 'Pembakaran Hening · 48 Jam (220g)' },
    { id: 'kayu', name: 'Kayu Cendana Retak Halus', detail: 'Menghasilkan suara derak api kayu lembut.', extraPrice: 25000, burnCharacter: 'Derak Akustik · 45 Jam (220g)' },
  ];

  var BOTANICAL_OILS = [
    { id: 'top-bergamot', name: 'Bergamot Hijau', origin: 'Italia Selatan', layer: 'top', image: './images/oil-bergamot.jpg' },
    { id: 'top-serai', name: 'Serai Wangi Jawa', origin: 'Jawa Barat', layer: 'top', image: './images/oil-serai.jpg' },
    { id: 'top-kapulaga', name: 'Kapulaga Hijau', origin: 'Temanggung', layer: 'top', image: './images/oil-kapulaga.jpg' },
    { id: 'heart-teh', name: 'Daun Teh Putih', origin: 'Ciwidey', layer: 'heart', image: './images/oil-teh-putih.jpg' },
    { id: 'heart-melati', name: 'Melati Gambir', origin: 'Pekalongan', layer: 'heart', image: './images/oil-melati.jpg' },
    { id: 'heart-hinoki', name: 'Kayu Hinoki', origin: 'Kiso, Jepang', layer: 'heart', image: './images/oil-hinoki.jpg' },
    { id: 'base-cendana', name: 'Cendana Timor', origin: 'Nusa Tenggara Timur', layer: 'base', image: './images/oil-cendana.jpg' },
    { id: 'base-vetiver', name: 'Vetiver Akar Wangi', origin: 'Garut', layer: 'base', image: './images/oil-vetiver.jpg' },
    { id: 'base-kemenyan', name: 'Resin Kemenyan Emas', origin: 'Sumatra Utara', layer: 'base', image: './images/oil-kemenyan.jpg' },
  ];

  var RITUAL_STEPS = [
    {
      title: '01. Pangkas Sumbu Sebelum Setiap Nyala (5 mm)',
      desc: 'Sumbu yang terlalu panjang membakar minyak esensial lebih cepat dari titik didihnya. Pertahankan panjang 5 mm agar nyala stabil dan bebas jelaga.',
      image: './images/ritual-pangkas.jpg',
    },
    {
      title: '02. Pembakaran Perdana Minimal 2 Jam',
      desc: 'Lilin lebah dan kedelai memiliki memori lelehan. Biarkan kolam cair menyentuh bibir wadah sebelum dipadamkan agar tidak terbentuk terowongan di tengah.',
      image: './images/ritual-kolam.jpg',
    },
    {
      title: '03. Batas Maksimal 4 Jam & Padamkan Tanpa Tiupan',
      desc: 'Setelah jam ke-4, padamkan menggunakan penutup api (snuffer) agar base note kayu dan resin tetap murni tanpa bau asap.',
      image: './images/ritual-snuffer.jpg',
    },
  ];

  var ASSET_CATALOG = [
    { key: 'hero-fajar', category: 'Hero Sirkadian', title: 'Hero Fase Fajar', ratio: '16:9', file: 'images/hero-fajar.jpg', prompt: 'Architectural luxury still life photography of an unglazed pale stoneware aromatherapy candle on a raw travertine stone plinth bathed in crisp morning sunlight, soft botanical eucalyptus shadow on neutral alabaster wall, Leica 50mm, 8k.' },
    { key: 'hero-siang', category: 'Hero Sirkadian', title: 'Hero Fase Tengah Hari', ratio: '16:9', file: 'images/hero-siang.jpg', prompt: 'Architectural luxury still life photography of a fluted white stoneware aromatherapy candle on a sunlit travertine work desk beside linen drapery and architectural glass shadows, crisp bright midday light, Leica 50mm, 8k.' },
    { key: 'hero-senja', category: 'Hero Sirkadian', title: 'Hero Fase Senja', ratio: '16:9', file: 'images/hero-senja.jpg', prompt: 'Atmospheric luxury dusk still life photography of a smoked amber glass aromatherapy candle glowing softly on a warm stone console table, long golden sunset shadows across textured plaster wall, Leica 50mm, 8k.' },
    { key: 'hero-malam', category: 'Hero Sirkadian', title: 'Hero Fase Malam', ratio: '16:9', file: 'images/hero-malam.jpg', prompt: 'Atmospheric luxury nocturnal still life photography of a matte obsidian glass aromatherapy candle lit with a steady golden amber flame on a dark honed basalt stone slab, warm rim light, deep quiet shadows, Leica 50mm, 8k.' },
    { key: 'embun-fajar', category: 'Koleksi Produk', title: 'Embun Fajar', ratio: '4:3', file: 'images/candle-embun-fajar.jpg', prompt: 'Studio product photography of a minimalist pale celadon stoneware aromatherapy candle with cream beeswax on a clean neutral travertine surface, soft diffused morning side lighting, small dried bergamot peel beside the jar, 8k.' },
    { key: 'kabut-pinus', category: 'Koleksi Produk', title: 'Kabut Pinus', ratio: '4:3', file: 'images/candle-kabut-pinus.jpg', prompt: 'Studio product photography of a matte sage-grey stoneware aromatherapy candle on cool travertine stone, soft early morning diffused window light, fresh pine needles and crushed juniper berries beside the jar, 8k.' },
    { key: 'hujan-tropis', category: 'Koleksi Produk', title: 'Hujan Tropis', ratio: '4:3', file: 'images/candle-hujan-tropis.jpg', prompt: 'Studio product photography of a frosted mineral glass aromatherapy candle with ivory wax on a clean neutral grey stone slab, soft cool morning window light, fresh green vetiver blade and water droplets on stone, 8k.' },
    { key: 'kertas-cedar', category: 'Koleksi Produk', title: 'Kertas & Cedar', ratio: '4:3', file: 'images/candle-kertas-cedar.jpg', prompt: 'Studio product photography of an architectural fluted off-white ceramic aromatherapy candle on a smooth limestone surface, crisp daylight studio lighting, subtle cedarwood shaving beside the vessel, 8k.' },
    { key: 'teh-subuh', category: 'Koleksi Produk', title: 'Teh Putih & Bambu', ratio: '4:3', file: 'images/candle-teh-subuh.jpg', prompt: 'Studio product photography of a warm alabaster porcelain aromatherapy candle on woven natural linen and pale limestone, crisp bright midday light, dried white tea leaves beside the vessel, 8k.' },
    { key: 'batu-sunyi', category: 'Koleksi Produk', title: 'Batu Sunyi', ratio: '4:3', file: 'images/candle-batu-sunyi.jpg', prompt: 'Studio product photography of a smooth pale grey concrete-ceramic aromatherapy candle on brushed limestone slab, clean natural studio light, smooth river pebbles and eucalyptus leaf beside it, 8k.' },
    { key: 'bara-senja', category: 'Koleksi Produk', title: 'Bara Senja', ratio: '4:3', file: 'images/candle-bara-senja.jpg', prompt: 'Studio product photography of a smoked amber glass aromatherapy candle gently lit on a warm neutral limestone pedestal, golden late-afternoon side lighting, dried green cardamom pods beside the base, 8k.' },
    { key: 'kayu-teras', category: 'Koleksi Produk', title: 'Kayu Teras', ratio: '4:3', file: 'images/candle-kayu-teras.jpg', prompt: 'Studio product photography of a warm smoked umber ceramic aromatherapy candle lit softly on honed travertine stone, warm late afternoon sunlight, raw sandalwood wood chips beside the jar, 8k.' },
    { key: 'jeruk-petang', category: 'Koleksi Produk', title: 'Jeruk Petang', ratio: '4:3', file: 'images/candle-jeruk-petang.jpg', prompt: 'Studio product photography of a ribbed amber glass aromatherapy candle glowing warmly on warm sandstone surface, golden hour side light, dried blood orange slice and whole cloves beside the base, 8k.' },
    { key: 'hening-malam', category: 'Koleksi Produk', title: 'Hening Malam', ratio: '4:3', file: 'images/candle-hening-malam.jpg', prompt: 'Studio product photography of a matte black basalt stone aromatherapy candle with a wide wooden wick burning softly on dark charcoal slate, moody warm studio rim lighting, small block of hinoki wood beside it, 8k.' },
    { key: 'rempah-pustaka', category: 'Koleksi Produk', title: 'Rempah Pustaka', ratio: '4:3', file: 'images/candle-rempah-pustaka.jpg', prompt: 'Studio product photography of a dark bronze-glazed ceramic aromatherapy candle on dark walnut and slate surface, warm directional candlelight, whole star anise and amber resin crystal beside the vessel, 8k.' },
    { key: 'garam-malam', category: 'Koleksi Produk', title: 'Garam Malam', ratio: '4:3', file: 'images/candle-garam-malam.jpg', prompt: 'Studio product photography of a deep matte charcoal ceramic aromatherapy candle with glowing flame on dark honed slate, quiet nocturnal rim lighting, coarse sea salt crystals and black volcanic pebble beside it, 8k.' },
    { key: 'vessel-keramik', category: 'Wadah Kustom', title: 'Wadah Keramik Tanah Liat', ratio: '4:3', file: 'images/vessel-keramik.jpg', prompt: 'Clean minimalist studio product photo of an empty handcrafted matte alabaster clay candle vessel on travertine stone, soft natural side lighting, architectural ceramic texture detail, 8k.' },
    { key: 'vessel-obsidian', category: 'Wadah Kustom', title: 'Wadah Kaca Obsidian Tebal', ratio: '4:3', file: 'images/vessel-obsidian.jpg', prompt: 'Clean minimalist studio product photo of a heavy smoked matte obsidian black glass candle tumbler on dark basalt stone, subtle studio rim reflection, architectural luxury vessel photography, 8k.' },
    { key: 'vessel-travertine', category: 'Wadah Kustom', title: 'Wadah Batu Travertine Pahat', ratio: '4:3', file: 'images/vessel-travertine.jpg', prompt: 'Clean minimalist studio product photo of a carved natural porous travertine stone candle vessel on neutral limestone plinth, soft morning studio lighting, sculptural stone craft, 8k.' },
    { key: 'oil-bergamot', category: 'Bahan Minyak Botani', title: 'Bergamot Hijau', ratio: '1:1', file: 'images/oil-bergamot.jpg', prompt: 'Macro botanical studio still life of fresh green bergamot citrus peel and small apothecary amber glass oil vial on pale travertine stone, crisp diffused daylight, 8k.' },
    { key: 'oil-serai', category: 'Bahan Minyak Botani', title: 'Serai Wangi Jawa', ratio: '1:1', file: 'images/oil-serai.jpg', prompt: 'Macro botanical studio still life of tied fresh green lemongrass stalks and clear essential oil droplets on smooth grey stone, bright clean morning lighting, 8k.' },
    { key: 'oil-kapulaga', category: 'Bahan Minyak Botani', title: 'Kapulaga Hijau', ratio: '1:1', file: 'images/oil-kapulaga.jpg', prompt: 'Macro botanical studio still life of whole green cardamom pods and crushed aromatic seeds on warm honed limestone, soft golden side lighting, 8k.' },
    { key: 'oil-teh-putih', category: 'Bahan Minyak Botani', title: 'Daun Teh Putih', ratio: '1:1', file: 'images/oil-teh-putih.jpg', prompt: 'Macro botanical studio still life of silver-tipped dried white tea leaves on pale alabaster ceramic dish, soft diffused daylight, 8k.' },
    { key: 'oil-melati', category: 'Bahan Minyak Botani', title: 'Melati Gambir', ratio: '1:1', file: 'images/oil-melati.jpg', prompt: 'Macro botanical studio still life of fresh white night-blooming jasmine blossoms resting on dark basalt slate stone, soft directional studio light, 8k.' },
    { key: 'oil-hinoki', category: 'Bahan Minyak Botani', title: 'Kayu Hinoki', ratio: '1:1', file: 'images/oil-hinoki.jpg', prompt: 'Macro botanical studio still life of smooth planed Japanese hinoki cypress wood blocks and delicate wood curls on pale stone surface, crisp architectural studio light, 8k.' },
    { key: 'oil-cendana', category: 'Bahan Minyak Botani', title: 'Cendana Timor', ratio: '1:1', file: 'images/oil-cendana.jpg', prompt: 'Macro botanical studio still life of aged sandalwood heartwood pieces and fine sandalwood powder on warm travertine stone, warm soft studio light, 8k.' },
    { key: 'oil-vetiver', category: 'Bahan Minyak Botani', title: 'Vetiver Akar Wangi', ratio: '1:1', file: 'images/oil-vetiver.jpg', prompt: 'Macro botanical studio still life of washed earthy vetiver roots tied with natural twine on grey river slate stone, moody diffused studio lighting, 8k.' },
    { key: 'oil-kemenyan', category: 'Bahan Minyak Botani', title: 'Resin Kemenyan Emas', ratio: '1:1', file: 'images/oil-kemenyan.jpg', prompt: 'Macro botanical studio still life of raw golden amber benzoin and frankincense resin tears on dark walnut wood and slate, warm directional light, 8k.' },
    { key: 'ritual-pangkas', category: 'Jurnal Bakar & Atelier', title: 'Pemangkasan Sumbu 5 mm', ratio: '4:3', file: 'images/ritual-pangkas.jpg', prompt: 'Editorial close-up photography of matte brass candle wick trimmer trimming a cotton candle wick to 5mm inside a ceramic vessel on travertine table, soft natural daylight, 8k.' },
    { key: 'ritual-kolam', category: 'Jurnal Bakar & Atelier', title: 'Kolam Lilin Merata 2 Jam', ratio: '4:3', file: 'images/ritual-kolam.jpg', prompt: 'Overhead architectural close-up photography of an even golden liquid soy-beeswax melt pool reaching the edge of a ceramic aromatherapy candle vessel with a steady flame, warm intimate lighting, 8k.' },
    { key: 'ritual-snuffer', category: 'Jurnal Bakar & Atelier', title: 'Pemadaman Tanpa Asap', ratio: '4:3', file: 'images/ritual-snuffer.jpg', prompt: 'Editorial close-up photography of a minimalist brushed bronze bell candle snuffer hovering above an obsidian glass candle flame in warm evening light, 8k.' },
    { key: 'ritual-atelier', category: 'Jurnal Bakar & Atelier', title: 'Proses Tuang Manual Atelier', ratio: '4:3', file: 'images/ritual-atelier.jpg', prompt: 'Documentary editorial photo inside an artisanal fragrance studio showing molten natural beeswax being poured from a brushed steel pitcher into minimalist stoneware candle jars on a stone workbench, natural window light, 8k.' },
  ];

  var DEFAULT_REVIEWS = {
    'kl-01': [
      { author: 'Nadira P.', stars: 5, text: 'Bergamot dan teh putihnya sangat bersih untuk dinyalakan pukul tujuh pagi di ruang kerja.', date: '04 Nov 2026' },
      { author: 'Raka W.', stars: 5, text: 'Tidak ada bau asap sama sekali waktu dipadamkan, wadah keramiknya juga kokoh.', date: '29 Okt 2026' },
    ],
    'kl-04': [
      { author: 'Sinta M.', stars: 5, text: 'Aroma kertas dan cedar bikin ruang belajar terasa sangat tenang tanpa aroma manis.', date: '02 Nov 2026' },
    ],
    'kl-10': [
      { author: 'Dimas H.', stars: 5, text: 'Sumbu kayunya mengeluarkan bunyi retak halus seperti perapian kecil, cocok sebelum tidur.', date: '06 Nov 2026' },
    ],
  };

  var DEFAULT_ORDERS = [
    {
      orderNumber: '#KL-1024',
      createdAt: '10 Nov 2026, 14:20',
      customerName: 'Raka Wijaya',
      email: 'raka.wijaya@contoh.id',
      phone: '0812-8840-1120',
      address: 'Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan',
      postalCode: '12190',
      courierName: 'JNE / J&T Reguler',
      courierEta: 'Estimasi 2–3 hari kerja',
      giftWrap: true,
      giftNote: 'Semoga ruang kerja terasa lebih tenang setiap pagi.',
      paymentMethod: 'qris',
      paymentLabel: 'QRIS Dinamis (QR991024)',
      paymentStatus: 'Lunas',
      stageIndex: 2,
      items: [
        { title: 'Embun Fajar', variantLabel: '180g · Fajar', unitPrice: 285000, quantity: 1 },
        { title: 'Hening Malam', variantLabel: '180g · Malam', unitPrice: 365000, quantity: 1 },
      ],
      subtotal: 650000,
      discount: 65000,
      voucherCode: 'KALA10',
      giftWrapFee: 15000,
      shippingFee: 0,
      total: 600000,
    },
  ];

  // Application State
  var state = {
    activePhase: loadStorage(STORAGE_KEYS.phase, 'fajar'),
    filterPhase: 'all',
    filterFamily: 'all',
    onlyWishlist: false,
    sortBy: 'featured',
    searchQuery: '',
    wishlist: loadStorage(STORAGE_KEYS.wishlist, []),
    reviews: loadStorage(STORAGE_KEYS.reviews, DEFAULT_REVIEWS),
    cart: loadStorage(STORAGE_KEYS.cart, []),
    orders: loadStorage(STORAGE_KEYS.orders, DEFAULT_ORDERS),
    burnLogs: loadStorage(STORAGE_KEYS.burnLogs, [
      {
        id: 'log-seed-1',
        candleName: 'Embun Fajar',
        durationMinutes: 120,
        note: 'Menit ke-90 aroma daun teh putih terasa paling jernih saat ruang kerja terkena cahaya pagi.',
        loggedAt: '08 Nov 2026',
      },
    ]),
    pdpCandleId: null,
    pdpWeight: '180g',
    pdpMinute: 60,
    custom: {
      vesselId: 'keramik',
      wickId: 'kapas',
      topOilId: 'top-bergamot',
      heartOilId: 'heart-teh',
      baseOilId: 'base-cendana',
      concentration: 'seimbang',
      engravingText: 'RUANG TENANG',
    },
    voucherCode: '',
    voucherFeedback: '',
    voucherOk: false,
    cartStep: 'cart', // 'cart' | 'shipping' | 'payment' | 'confirmed'
    shipping: {
      name: '',
      email: '',
      phone: '',
      city: '',
      address: '',
      postalCode: '',
      courierId: 'reguler',
      giftWrap: false,
      giftNote: '',
    },
    payment: {
      method: 'qris', // 'qris' | 'va' | 'ewallet' | 'cod'
      bankId: 'bca',
      ewalletId: 'gopay',
      ewalletPhone: '',
      qrisSecondsLeft: 900,
      qrisRef: '',
    },
    qrisTimerId: null,
    confirmedOrder: null,
    checkoutError: '',
    orderSearch: '',
    assetCategory: 'Semua',
    toastTimer: null,
  };

  if (!CIRCADIAN_PHASES.some(function (p) { return p.id === state.activePhase; })) {
    state.activePhase = 'fajar';
  }

  function loadStorage(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // ignore storage failure
    }
  }

  function formatIDR(amount) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function attachFallbackImages(root) {
    var imgs = (root || document).querySelectorAll('img');
    imgs.forEach(function (img) {
      if (img.dataset.boundFallback) return;
      img.dataset.boundFallback = '1';
      img.addEventListener('error', function () {
        img.style.background = 'linear-gradient(135deg, var(--surface), var(--border))';
        img.alt = img.alt || 'KALA Lilin Aromaterapi';
      });
    });
  }

  function showToast(message) {
    var toast = document.getElementById('toast');
    document.getElementById('toast-text').textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      toast.classList.add('hidden');
    }, 3000);
  }

  function getCandleRating(candleId) {
    var list = state.reviews[candleId] || [];
    if (list.length === 0) return { avg: 4.9, count: 0 };
    var sum = list.reduce(function (s, r) { return s + Number(r.stars || 5); }, 0);
    return { avg: Number((sum / list.length).toFixed(1)), count: list.length };
  }

  function toggleWishlist(candleId) {
    var idx = state.wishlist.indexOf(candleId);
    if (idx === -1) {
      state.wishlist.push(candleId);
      showToast('Varian disimpan ke daftar Favorit.');
    } else {
      state.wishlist.splice(idx, 1);
      showToast('Varian dihapus dari daftar Favorit.');
    }
    saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
    renderCollectionFilters();
    renderCollectionGrid();
    if (state.pdpCandleId === candleId) renderPdpModal();
  }

  // Deterministic SVG QRIS generator (clean scannable-style matrix for display)
  function buildQrisSvg(seedText) {
    var size = 21;
    var hash = 0;
    for (var i = 0; i < seedText.length; i++) {
      hash = ((hash << 5) - hash + seedText.charCodeAt(i)) | 0;
    }

    function isFinder(r, c) {
      return (
        (r < 7 && c < 7) ||
        (r < 7 && c >= size - 7) ||
        (r >= size - 7 && c < 7)
      );
    }

    function finderFilled(r, c) {
      var lr = r >= size - 7 ? r - (size - 7) : r;
      var lc = c >= size - 7 ? c - (size - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    }

    var rects = '';
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        var filled = false;
        if (isFinder(r, c)) {
          filled = finderFilled(r, c);
        } else {
          var v = Math.abs(Math.sin((r + 1) * 12.9898 + (c + 1) * 78.233 + hash) * 43758.5453);
          filled = (v - Math.floor(v)) > 0.48;
        }
        if (filled) {
          rects += '<rect x="' + (c * 8 + 8) + '" y="' + (r * 8 + 8) + '" width="8" height="8" fill="#111210" />';
        }
      }
    }
    var viewSize = size * 8 + 16;
    return '<svg width="176" height="176" viewBox="0 0 ' + viewSize + ' ' + viewSize + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kode QRIS Pembayaran KALA"><rect width="100%" height="100%" fill="#FFFFFF" />' + rects + '</svg>';
  }

  // Totals calculator for Cart & Checkout
  function calculateCartTotals() {
    var subtotal = state.cart.reduce(function (s, i) { return s + i.unitPrice * i.quantity; }, 0);
    var voucher = VOUCHERS[state.voucherCode] || null;
    var discount = 0;
    if (voucher && subtotal >= voucher.minSubtotal) {
      if (voucher.type === 'percent') {
        discount = Math.round((subtotal * voucher.value) / 100);
      } else if (voucher.type === 'flat') {
        discount = voucher.value;
      }
    }

    var courier = COURIERS.find(function (c) { return c.id === state.shipping.courierId; }) || COURIERS[0];
    var qualifiesFree =
      state.cart.length > 0 &&
      courier.freeEligible &&
      (subtotal >= FREE_SHIPPING_THRESHOLD || (voucher && voucher.type === 'freeship'));
    var shippingFee = state.cart.length === 0 ? 0 : qualifiesFree ? 0 : courier.price;
    var giftWrapFee = state.cart.length > 0 && state.shipping.giftWrap ? GIFT_WRAP_PRICE : 0;
    var total = Math.max(0, subtotal - discount + shippingFee + giftWrapFee);

    return {
      subtotal: subtotal,
      discount: discount,
      voucher: voucher,
      courier: courier,
      shippingFee: shippingFee,
      giftWrapFee: giftWrapFee,
      total: total,
    };
  }

  // 1. CIRCADIAN HERO
  function renderHero() {
    var phase = CIRCADIAN_PHASES.find(function (p) { return p.id === state.activePhase; }) || CIRCADIAN_PHASES[0];
    var featured = CANDLE_CATALOG.find(function (c) { return c.slug === phase.featuredSlug; }) || CANDLE_CATALOG[0];

    document.documentElement.classList.toggle('dark', Boolean(phase.isDark));
    saveStorage(STORAGE_KEYS.phase, state.activePhase);

    document.getElementById('phase-icon').textContent = phase.isDark ? '☾' : '☀';
    document.getElementById('phase-time-range').textContent = phase.timeRange;
    document.getElementById('hero-kicker').textContent = phase.ritualFocus + ' · Atelier Jakarta';
    document.getElementById('hero-headline').textContent = phase.headline;
    document.getElementById('hero-lead').textContent = phase.lead;

    var spotlightImg = document.getElementById('spotlight-img');
    spotlightImg.src = featured.image;
    spotlightImg.alt = featured.name;
    document.getElementById('spotlight-meta').textContent = 'Rekomendasi Jam Ini · ' + featured.familyLabel;
    document.getElementById('spotlight-name').textContent = featured.name;
    document.getElementById('spotlight-sub').textContent = featured.subtitle;
    document.getElementById('spotlight-price').textContent = formatIDR(featured.price180g);

    var heroImg = document.getElementById('hero-img');
    heroImg.src = phase.heroImage;
    heroImg.alt = 'Suasana lilin aromaterapi KALA pada fase ' + phase.label;
    document.getElementById('hero-media-phase').textContent =
      'Fase ' + phase.label + ' · Pencahayaan ' + (phase.isDark ? 'Nokturnal' : 'Alami');
    document.getElementById('hero-media-vessel').textContent = featured.vesselMaterial;
    document.getElementById('hero-media-hours').textContent =
      featured.burnHours180g + '–' + featured.burnHours320g + ' Jam Bakar';

    var tablist = document.getElementById('phase-tablist');
    tablist.innerHTML = CIRCADIAN_PHASES.map(function (p) {
      var active = p.id === state.activePhase;
      return (
        '<button type="button" role="tab" aria-selected="' + active + '" class="tab-btn ' + (active ? 'active' : '') + '" data-phase="' + p.id + '">' +
        escapeHtml(p.label) +
        '</button>'
      );
    }).join('');

    tablist.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activePhase = btn.dataset.phase;
        renderHero();
      });
    });

    document.getElementById('spotlight-add-btn').onclick = function () {
      addCatalogToCart(featured.id, '180g');
    };
    document.getElementById('spotlight-detail-btn').onclick = function () {
      openPdpModal(featured.id);
    };
  }

  // 2. COLLECTION GRID, FILTERS & WISHLIST
  function renderCollectionFilters() {
    var phaseFilters = [
      { id: 'all', label: 'Semua Waktu' },
      { id: 'fajar', label: 'Fajar' },
      { id: 'siang', label: 'Tengah Hari' },
      { id: 'senja', label: 'Senja' },
      { id: 'malam', label: 'Malam' },
    ];
    var phaseBox = document.getElementById('collection-phase-filters');
    phaseBox.innerHTML = phaseFilters.map(function (f) {
      var active = state.filterPhase === f.id;
      return (
        '<button type="button" role="tab" aria-selected="' + active + '" class="tab-btn ' + (active ? 'active' : '') + '" data-filter-phase="' + f.id + '">' +
        f.label +
        '</button>'
      );
    }).join('');
    phaseBox.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.filterPhase = btn.dataset.filterPhase;
        renderCollectionFilters();
        renderCollectionGrid();
      });
    });

    var familyFilters = [
      { id: 'all', label: 'Semua Aroma' },
      { id: 'botani', label: 'Botani' },
      { id: 'kayu', label: 'Kayu' },
      { id: 'rempah', label: 'Rempah' },
      { id: 'mineral', label: 'Mineral' },
    ];
    var famBox = document.getElementById('collection-family-filters');
    famBox.innerHTML =
      '<span class="meta-text">Keluarga:</span>' +
      familyFilters.map(function (f) {
        var active = !state.onlyWishlist && state.filterFamily === f.id;
        return (
          '<button type="button" class="chip-btn ' + (active ? 'active' : '') + '" data-filter-family="' + f.id + '">' +
          f.label +
          '</button>'
        );
      }).join('') +
      '<button type="button" class="chip-btn ' + (state.onlyWishlist ? 'active' : '') + '" id="filter-wishlist-btn">Favorit (' + state.wishlist.length + ')</button>';

    famBox.querySelectorAll('[data-filter-family]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.onlyWishlist = false;
        state.filterFamily = btn.dataset.filterFamily;
        renderCollectionFilters();
        renderCollectionGrid();
      });
    });

    document.getElementById('filter-wishlist-btn').addEventListener('click', function () {
      state.onlyWishlist = !state.onlyWishlist;
      renderCollectionFilters();
      renderCollectionGrid();
    });
  }

  function renderCollectionGrid() {
    var q = state.searchQuery.trim().toLowerCase();
    var filtered = CANDLE_CATALOG.filter(function (item) {
      var mPhase = state.filterPhase === 'all' || item.circadianPhase === state.filterPhase;
      var mFam = state.filterFamily === 'all' || item.scentFamily === state.filterFamily;
      var mWish = !state.onlyWishlist || state.wishlist.indexOf(item.id) !== -1;
      var mQuery =
        !q ||
        item.name.toLowerCase().indexOf(q) !== -1 ||
        item.subtitle.toLowerCase().indexOf(q) !== -1 ||
        item.notes.top.toLowerCase().indexOf(q) !== -1 ||
        item.notes.heart.toLowerCase().indexOf(q) !== -1 ||
        item.notes.base.toLowerCase().indexOf(q) !== -1;
      return mPhase && mFam && mWish && mQuery;
    });

    if (state.sortBy === 'price-asc') {
      filtered.sort(function (a, b) { return a.price180g - b.price180g; });
    } else if (state.sortBy === 'price-desc') {
      filtered.sort(function (a, b) { return b.price180g - a.price180g; });
    } else if (state.sortBy === 'rating-desc') {
      filtered.sort(function (a, b) { return getCandleRating(b.id).avg - getCandleRating(a.id).avg; });
    }

    var grid = document.getElementById('collection-grid');
    var empty = document.getElementById('collection-empty');

    if (filtered.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }

    empty.classList.add('hidden');
    grid.innerHTML = filtered.map(function (c) {
      var isSaved = state.wishlist.indexOf(c.id) !== -1;
      var rating = getCandleRating(c.id);
      return (
        '<article class="product-card">' +
          '<div class="product-media-wrap">' +
            '<button type="button" class="product-img-btn" data-open-pdp="' + c.id + '">' +
              '<img src="' + c.image + '" alt="' + escapeHtml(c.name) + '" loading="lazy" referrerpolicy="no-referrer" />' +
            '</button>' +
            '<button type="button" class="wishlist-card-btn ' + (isSaved ? 'saved' : '') + '" data-toggle-wish="' + c.id + '" aria-label="' + (isSaved ? 'Hapus dari favorit' : 'Simpan ke favorit') + '">' +
              (isSaved ? '♥' : '♡') +
            '</button>' +
          '</div>' +
          '<div class="product-card-body">' +
            '<div class="card-meta-row">' +
              '<span>' + escapeHtml(c.phaseLabel) + ' · ' + escapeHtml(c.familyLabel) + ' · <span class="mono-tabular">' + c.burnHours180g + 'j</span> · ★ <span class="mono-tabular">' + rating.avg + '</span></span>' +
              (c.editorialTag ? '<span class="card-tag-text">' + escapeHtml(c.editorialTag) + '</span>' : '') +
            '</div>' +
            '<div class="card-title-row">' +
              '<button type="button" class="card-title-btn" data-open-pdp="' + c.id + '">' + escapeHtml(c.name) + '</button>' +
              '<span class="mono-tabular price-label">' + formatIDR(c.price180g) + '</span>' +
            '</div>' +
            '<p class="card-sub">' + escapeHtml(c.subtitle) + '</p>' +
            '<div class="card-actions">' +
              '<button type="button" class="btn-outline" data-open-pdp="' + c.id + '">Detail & Jurnal Bakar</button>' +
              '<button type="button" class="btn-primary" data-quick-add="' + c.id + '">+ Tambah</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-open-pdp]').forEach(function (el) {
      el.addEventListener('click', function () {
        openPdpModal(el.dataset.openPdp);
      });
    });

    grid.querySelectorAll('[data-quick-add]').forEach(function (el) {
      el.addEventListener('click', function () {
        addCatalogToCart(el.dataset.quickAdd, '180g');
      });
    });

    grid.querySelectorAll('[data-toggle-wish]').forEach(function (el) {
      el.addEventListener('click', function () {
        toggleWishlist(el.dataset.toggleWish);
      });
    });

    attachFallbackImages(grid);
  }

  // 3. PRODUCT DETAIL MODAL, 4-HOUR BURN SCRUBBER & REVIEWS
  function openPdpModal(candleId) {
    state.pdpCandleId = candleId;
    state.pdpWeight = '180g';
    state.pdpMinute = 60;
    renderPdpModal();
    document.getElementById('pdp-modal').classList.remove('hidden');
  }

  function closePdpModal() {
    document.getElementById('pdp-modal').classList.add('hidden');
    state.pdpCandleId = null;
  }

  function renderPdpModal() {
    var c = CANDLE_CATALOG.find(function (item) { return item.id === state.pdpCandleId; });
    if (!c) return;

    var img = document.getElementById('pdp-img');
    img.src = c.image;
    img.alt = c.name;

    document.getElementById('pdp-specs').innerHTML =
      '<div class="spec-row"><span class="meta-text">Formula Lilin</span><span>' + escapeHtml(c.waxFormula) + '</span></div>' +
      '<div class="spec-row"><span class="meta-text">Material Wadah</span><span>' + escapeHtml(c.vesselMaterial) + '</span></div>' +
      '<div class="spec-row"><span class="meta-text">Jenis Sumbu</span><span>' + escapeHtml(c.wickType) + '</span></div>' +
      '<div class="spec-row"><span class="meta-text">Jam Ritual Ideal</span><span class="mono-tabular">' + escapeHtml(c.phaseLabel) + ' (' + escapeHtml(c.recommendedHours) + ')</span></div>';

    var activePrice = state.pdpWeight === '180g' ? c.price180g : c.price320g;
    var activeHours = state.pdpWeight === '180g' ? c.burnHours180g : c.burnHours320g;
    var isSaved = state.wishlist.indexOf(c.id) !== -1;

    document.getElementById('pdp-phase-meta').textContent = c.phaseLabel + ' (' + c.recommendedHours + ') · ' + c.familyLabel;
    document.getElementById('pdp-title').textContent = c.name;
    document.getElementById('pdp-price').textContent = formatIDR(activePrice);
    document.getElementById('pdp-subtitle').textContent = c.subtitle;
    document.getElementById('pdp-stock-label').textContent = 'Tersedia · Siap Kirim (' + activeHours + ' Jam Bakar)';

    var wishBtn = document.getElementById('pdp-wishlist-btn');
    wishBtn.textContent = isSaved ? '♥ Tersimpan' : '♡ Simpan';
    wishBtn.onclick = function () {
      toggleWishlist(c.id);
    };

    var variantsBox = document.getElementById('pdp-variants');
    variantsBox.innerHTML = ['180g', '320g'].map(function (w) {
      var active = state.pdpWeight === w;
      var p = w === '180g' ? c.price180g : c.price320g;
      var h = w === '180g' ? c.burnHours180g : c.burnHours320g;
      return (
        '<button type="button" class="variant-btn ' + (active ? 'active' : '') + '" data-weight="' + w + '">' +
          '<div class="wick-top"><span class="mono-tabular">' + w + '</span><span class="meta-text mono-tabular">' + h + ' Jam</span></div>' +
          '<div class="meta-text mono-tabular mt-1">' + formatIDR(p) + '</div>' +
        '</button>'
      );
    }).join('');

    variantsBox.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.pdpWeight = btn.dataset.weight;
        renderPdpModal();
      });
    });

    document.getElementById('pdp-add-btn').textContent = 'Tambah ' + state.pdpWeight + ' ke Tas';
    document.getElementById('pdp-add-btn').onclick = function () {
      addCatalogToCart(c.id, state.pdpWeight);
      closePdpModal();
    };

    var scrubberInput = document.getElementById('burn-scrubber-range');
    scrubberInput.value = String(state.pdpMinute);
    scrubberInput.oninput = function () {
      state.pdpMinute = Number(scrubberInput.value);
      renderBurnScrubber(c);
    };

    renderBurnScrubber(c);
    renderPdpReviews(c.id);
  }

  function renderPdpReviews(candleId) {
    var list = state.reviews[candleId] || [];
    var rating = getCandleRating(candleId);
    document.getElementById('pdp-rating-summary').textContent =
      '★ ' + rating.avg + ' / 5.0 · ' + (list.length === 0 ? 'Belum ada ulasan tertulis' : list.length + ' Ulasan');

    var listEl = document.getElementById('pdp-reviews-list');
    if (list.length === 0) {
      listEl.innerHTML = '<p class="meta-text">Jadilah yang pertama mengulas ketahanan dan keharuman varian ini.</p>';
    } else {
      listEl.innerHTML = list.map(function (r) {
        var stars = '★★★★★'.slice(0, r.stars) + '☆☆☆☆☆'.slice(0, 5 - r.stars);
        return (
          '<div class="review-item">' +
            '<div style="display:flex;justify-content:space-between;gap:8px;">' +
              '<strong>' + escapeHtml(r.author) + ' · <span style="color:var(--accent)">' + stars + '</span></strong>' +
              '<span class="meta-text mono-tabular">' + escapeHtml(r.date) + '</span>' +
            '</div>' +
            '<p class="mt-1" style="color:var(--text-muted)">' + escapeHtml(r.text) + '</p>' +
          '</div>'
        );
      }).join('');
    }

    document.getElementById('pdp-review-form').onsubmit = function (e) {
      e.preventDefault();
      var author = document.getElementById('review-author').value.trim();
      var stars = Number(document.getElementById('review-stars').value) || 5;
      var text = document.getElementById('review-comment').value.trim();
      if (!author || !text) return;

      var dateStr = new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      if (!state.reviews[candleId]) state.reviews[candleId] = [];
      state.reviews[candleId].unshift({ author: author, stars: stars, text: text, date: dateStr });
      saveStorage(STORAGE_KEYS.reviews, state.reviews);

      document.getElementById('review-author').value = '';
      document.getElementById('review-comment').value = '';
      renderPdpReviews(candleId);
      renderCollectionGrid();
      showToast('Ulasan Anda telah ditambahkan.');
    };
  }

  function renderBurnScrubber(c) {
    var t = state.pdpMinute;
    var topPct = Math.max(12, Math.round(92 * Math.exp(-Math.pow((t - 22) / 52, 2))));
    var heartPct = Math.max(18, Math.round(95 * Math.exp(-Math.pow((t - 115) / 72, 2))));
    var basePct = Math.min(96, Math.max(10, Math.round(14 + (t / 240) * 82)));

    var meltMm = Math.min(78, Math.round(10 + (t / 150) * 68));
    var tempC = Math.min(62, Math.round(28 + (t / 140) * 34));

    var guidance = 'Awal penyalaan: Top note menguap cepat membuka karakter udara ruangan.';
    if (t >= 45 && t < 135) {
      guidance = 'Inti pembakaran: Heart note mendominasi ruang; kolam lilin melebar merata.';
    } else if (t >= 135 && t < 210) {
      guidance = 'Kedalaman penuh: Resin dan kayu dasar menempel hangat pada suhu optimal.';
    } else if (t >= 210) {
      guidance = 'Batas anjuran (3.5–4 jam): Padamkan sumbu dengan snuffer agar aroma tetap bersih.';
    }

    var hrs = String(Math.floor(t / 60)).padStart(2, '0');
    var mins = String(t % 60).padStart(2, '0');
    document.getElementById('scrubber-clock').textContent = 'Jam ke-' + hrs + ':' + mins;

    var rows = [
      { label: 'Lapisan Atas (Top)', ing: c.notes.top, val: topPct },
      { label: 'Lapisan Inti (Heart)', ing: c.notes.heart, val: heartPct },
      { label: 'Lapisan Dasar (Base)', ing: c.notes.base, val: basePct },
    ];

    document.getElementById('scrubber-bars').innerHTML = rows.map(function (r) {
      return (
        '<div>' +
          '<div class="bar-label-row"><span><strong>' + r.label + ':</strong> ' + escapeHtml(r.ing) + '</span><span class="mono-tabular meta-text">' + r.val + '%</span></div>' +
          '<div class="bar-track"><div class="bar-fill" style="width:' + r.val + '%"></div></div>' +
        '</div>'
      );
    }).join('');

    document.getElementById('scrubber-telemetry').innerHTML =
      '<div class="telemetry-box"><span class="meta-text">Diameter Kolam Lilin</span><div class="mono-tabular mt-1"><strong>' + meltMm + ' mm</strong></div></div>' +
      '<div class="telemetry-box"><span class="meta-text">Suhu Permukaan Lilin</span><div class="mono-tabular mt-1"><strong>' + tempC + ' °C</strong></div></div>' +
      '<div class="telemetry-box"><span class="meta-text">Catatan Fase</span><div class="mt-1">' + escapeHtml(guidance) + '</div></div>';
  }

  // 4. CUSTOM CANDLE COMPOSER
  function renderComposer() {
    var vesselBox = document.getElementById('vessel-options');
    vesselBox.innerHTML = VESSEL_OPTIONS.map(function (v) {
      var active = state.custom.vesselId === v.id;
      return (
        '<button type="button" class="option-card ' + (active ? 'active' : '') + '" data-vessel="' + v.id + '">' +
          '<div class="vessel-img-box"><img src="' + v.image + '" alt="' + escapeHtml(v.name) + '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
          '<div class="vessel-card-body">' +
            '<span style="font-size:12px;font-weight:600">' + escapeHtml(v.name) + '</span>' +
            '<span class="meta-text">' + escapeHtml(v.finish) + '</span>' +
            '<span class="mono-tabular eyebrow mt-1">' + (v.extraPrice === 0 ? 'Termasuk' : '+' + formatIDR(v.extraPrice)) + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
    vesselBox.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.custom.vesselId = btn.dataset.vessel;
        renderComposer();
      });
    });

    var wickBox = document.getElementById('wick-options');
    wickBox.innerHTML = WICK_OPTIONS.map(function (w) {
      var active = state.custom.wickId === w.id;
      return (
        '<button type="button" class="option-card wick-card ' + (active ? 'active' : '') + '" data-wick="' + w.id + '">' +
          '<div class="wick-top"><span>' + escapeHtml(w.name) + '</span><span class="mono-tabular">' + (w.extraPrice === 0 ? 'Termasuk' : '+' + formatIDR(w.extraPrice)) + '</span></div>' +
          '<p class="meta-text mt-1">' + escapeHtml(w.detail) + '</p>' +
        '</button>'
      );
    }).join('');
    wickBox.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.custom.wickId = btn.dataset.wick;
        renderComposer();
      });
    });

    var oilGroups = [
      { layer: 'top', title: 'Lapisan Atas (00:00 – 00:45)', key: 'topOilId' },
      { layer: 'heart', title: 'Lapisan Inti (00:45 – 02:30)', key: 'heartOilId' },
      { layer: 'base', title: 'Lapisan Dasar (02:30 – 04:00)', key: 'baseOilId' },
    ];
    var oilContainer = document.getElementById('oil-layers-container');
    oilContainer.innerHTML = oilGroups.map(function (g) {
      var cards = BOTANICAL_OILS.filter(function (o) { return o.layer === g.layer; }).map(function (o) {
        var active = state.custom[g.key] === o.id;
        return (
          '<button type="button" class="option-card oil-card ' + (active ? 'active' : '') + '" data-layer-key="' + g.key + '" data-oil-id="' + o.id + '">' +
            '<div class="oil-thumb"><img src="' + o.image + '" alt="' + escapeHtml(o.name) + '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
            '<div style="min-width:0">' +
              '<div style="font-size:12px;font-weight:600">' + escapeHtml(o.name) + '</div>' +
              '<div class="meta-text">' + escapeHtml(o.origin) + '</div>' +
            '</div>' +
          '</button>'
        );
      }).join('');
      return '<div><span class="control-sublabel">' + g.title + '</span><div class="oil-grid">' + cards + '</div></div>';
    }).join('');

    oilContainer.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.custom[btn.dataset.layerKey] = btn.dataset.oilId;
        renderComposer();
      });
    });

    var concs = [
      { id: 'halus', label: 'Halus (8%)' },
      { id: 'seimbang', label: 'Seimbang (10%)' },
      { id: 'pekat', label: 'Pekat (12%)' },
    ];
    var concBox = document.getElementById('concentration-options');
    concBox.innerHTML = concs.map(function (c) {
      var active = state.custom.concentration === c.id;
      return '<button type="button" class="conc-btn ' + (active ? 'active' : '') + '" data-conc="' + c.id + '">' + c.label + '</button>';
    }).join('');
    concBox.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.custom.concentration = btn.dataset.conc;
        renderComposer();
      });
    });

    var vessel = VESSEL_OPTIONS.find(function (v) { return v.id === state.custom.vesselId; }) || VESSEL_OPTIONS[0];
    var wick = WICK_OPTIONS.find(function (w) { return w.id === state.custom.wickId; }) || WICK_OPTIONS[0];
    var topOil = BOTANICAL_OILS.find(function (o) { return o.id === state.custom.topOilId; }) || BOTANICAL_OILS[0];
    var heartOil = BOTANICAL_OILS.find(function (o) { return o.id === state.custom.heartOilId; }) || BOTANICAL_OILS[3];
    var baseOil = BOTANICAL_OILS.find(function (o) { return o.id === state.custom.baseOilId; }) || BOTANICAL_OILS[6];

    var concExtra = state.custom.concentration === 'pekat' ? 35000 : state.custom.concentration === 'seimbang' ? 15000 : 0;
    var totalPrice = CUSTOM_BASE_PRICE + vessel.extraPrice + wick.extraPrice + concExtra;

    document.getElementById('custom-vessel-img').src = vessel.image;
    document.getElementById('custom-vessel-label').textContent = 'Pratinjau Wadah · ' + vessel.name;
    document.getElementById('custom-engraving-preview').textContent = state.custom.engravingText.trim() || 'TANPA UKIRAN';
    document.getElementById('custom-wick-summary').textContent = wick.name;
    document.getElementById('custom-burn-summary').textContent = wick.burnCharacter;
    document.getElementById('custom-total-price').textContent = formatIDR(totalPrice);

    document.getElementById('custom-selected-oils').innerHTML = [
      { label: 'Atas', oil: topOil },
      { label: 'Inti', oil: heartOil },
      { label: 'Dasar', oil: baseOil },
    ].map(function (s) {
      return (
        '<div class="selected-oil-mini">' +
          '<img src="' + s.oil.image + '" alt="' + escapeHtml(s.oil.name) + '" referrerpolicy="no-referrer" />' +
          '<div class="meta-text">' + s.label + '</div>' +
          '<div style="font-size:11px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + escapeHtml(s.oil.name) + '</div>' +
        '</div>'
      );
    }).join('');

    document.getElementById('add-custom-candle-btn').onclick = function () {
      var engraving = state.custom.engravingText.trim() || 'TANPA UKIRAN';
      var concLabel = state.custom.concentration === 'pekat' ? 'Pekat 12%' : state.custom.concentration === 'seimbang' ? 'Seimbang 10%' : 'Halus 8%';
      var notesLabel = topOil.name + ' · ' + heartOil.name + ' · ' + baseOil.name;
      var cartId = 'custom-' + vessel.id + '-' + wick.id + '-' + topOil.id + '-' + heartOil.id + '-' + baseOil.id + '-' + state.custom.concentration + '-' + engraving;

      var existing = state.cart.find(function (i) { return i.cartId === cartId; });
      if (existing) {
        existing.quantity += 1;
      } else {
        state.cart.push({
          cartId: cartId,
          type: 'custom',
          title: 'Racikan Kustom — ' + engraving,
          variantLabel: '220g · ' + concLabel,
          unitPrice: totalPrice,
          quantity: 1,
          image: vessel.image,
          customSummary: vessel.name + ' · ' + wick.name + ' | ' + notesLabel,
        });
      }
      saveStorage(STORAGE_KEYS.cart, state.cart);
      updateCartBadge();
      state.cartStep = 'cart';
      openCartDrawer();
      showToast('Racikan "' + engraving + '" ditambahkan ke Tas Belanja.');
    };

    attachFallbackImages(document.getElementById('atelier-studio'));
  }

  // 5. RITUAL STEPS & PERSONAL BURN LOG
  function renderJournal() {
    var ritualList = document.getElementById('ritual-steps');
    ritualList.innerHTML = RITUAL_STEPS.map(function (step) {
      return (
        '<div class="ritual-item">' +
          '<div class="ritual-thumb"><img src="' + step.image + '" alt="' + escapeHtml(step.title) + '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
          '<div>' +
            '<h3 class="ritual-title">' + escapeHtml(step.title) + '</h3>' +
            '<p class="meta-text leading-relaxed">' + escapeHtml(step.desc) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var select = document.getElementById('log-candle-select');
    if (select.options.length === 0) {
      CANDLE_CATALOG.forEach(function (c) {
        var opt = document.createElement('option');
        opt.value = c.name;
        opt.textContent = c.name;
        select.appendChild(opt);
      });
      var customOpt = document.createElement('option');
      customOpt.value = 'Racikan Kustom KALA';
      customOpt.textContent = 'Racikan Kustom KALA';
      select.appendChild(customOpt);
    }

    renderBurnLogs();
    attachFallbackImages(ritualList);
  }

  function renderBurnLogs() {
    var list = document.getElementById('burn-log-list');
    if (state.burnLogs.length === 0) {
      list.innerHTML = '<p class="meta-text" style="text-align:center;padding:16px;border:1px dashed var(--border);border-radius:8px;">Belum ada catatan pembakaran tersimpan.</p>';
      return;
    }

    list.innerHTML = state.burnLogs.map(function (entry) {
      return (
        '<div class="burn-log-entry">' +
          '<div>' +
            '<div style="font-size:12px;font-weight:600">' + escapeHtml(entry.candleName) + ' <span class="meta-text mono-tabular" style="font-weight:400">· ' + entry.durationMinutes + ' mnt · ' + escapeHtml(entry.loggedAt) + '</span></div>' +
            '<p class="meta-text mt-1">' + escapeHtml(entry.note) + '</p>' +
          '</div>' +
          '<button type="button" class="icon-trash-btn" data-delete-log="' + escapeHtml(entry.id) + '" aria-label="Hapus catatan">✕</button>' +
        '</div>'
      );
    }).join('');

    list.querySelectorAll('[data-delete-log]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.dataset.deleteLog;
        state.burnLogs = state.burnLogs.filter(function (l) { return l.id !== id; });
        saveStorage(STORAGE_KEYS.burnLogs, state.burnLogs);
        renderBurnLogs();
      });
    });
  }

  // 6. FULL MULTI-STEP CART, VOUCHER, SHIPPING, QRIS/VA/EWALLET/COD & INVOICE
  function addCatalogToCart(candleId, weight) {
    var c = CANDLE_CATALOG.find(function (item) { return item.id === candleId; });
    if (!c) return;
    var unitPrice = weight === '320g' ? c.price320g : c.price180g;
    var cartId = c.id + '-' + weight;

    var existing = state.cart.find(function (i) { return i.cartId === cartId; });
    if (existing) {
      existing.quantity += 1;
    } else {
      state.cart.push({
        cartId: cartId,
        type: 'catalog',
        title: c.name,
        variantLabel: weight + ' · ' + c.phaseLabel,
        unitPrice: unitPrice,
        quantity: 1,
        image: c.image,
      });
    }
    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateCartBadge();
    showToast(c.name + ' (' + weight + ') ditambahkan ke Tas Belanja.');
  }

  function updateCartBadge() {
    var total = state.cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
    document.getElementById('header-cart-count').textContent = '(' + total + ')';
  }

  function stopQrisCountdown() {
    if (state.qrisTimerId) {
      clearInterval(state.qrisTimerId);
      state.qrisTimerId = null;
    }
  }

  function openCartDrawer() {
    if (state.cart.length > 0 && state.cartStep === 'confirmed') {
      state.cartStep = 'cart';
    }
    renderCartDrawer();
    document.getElementById('cart-backdrop').classList.remove('hidden');
  }

  function closeCartDrawer() {
    stopQrisCountdown();
    document.getElementById('cart-backdrop').classList.add('hidden');
  }

  function finalizeOrder(paymentStatus, paymentLabel) {
    stopQrisCountdown();
    var totals = calculateCartTotals();
    var orderNum = '#KL-' + Math.floor(1000 + Math.random() * 9000);
    var nowStr = new Date().toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    var order = {
      orderNumber: orderNum,
      createdAt: nowStr,
      customerName: state.shipping.name,
      email: state.shipping.email,
      phone: state.shipping.phone,
      address: state.shipping.address + (state.shipping.city ? ', ' + state.shipping.city : ''),
      postalCode: state.shipping.postalCode,
      courierName: totals.courier.name,
      courierEta: totals.courier.eta,
      giftWrap: state.shipping.giftWrap,
      giftNote: state.shipping.giftNote,
      paymentMethod: state.payment.method,
      paymentLabel: paymentLabel,
      paymentStatus: paymentStatus,
      stageIndex: 0,
      items: state.cart.slice(),
      subtotal: totals.subtotal,
      discount: totals.discount,
      voucherCode: totals.voucher ? totals.voucher.code : '',
      giftWrapFee: totals.giftWrapFee,
      shippingFee: totals.shippingFee,
      total: totals.total,
    };

    state.orders.unshift(order);
    state.orders = state.orders.slice(0, 15);
    saveStorage(STORAGE_KEYS.orders, state.orders);

    state.confirmedOrder = order;
    state.cart = [];
    state.voucherCode = '';
    state.voucherFeedback = '';
    saveStorage(STORAGE_KEYS.cart, []);
    updateCartBadge();
    state.cartStep = 'confirmed';
    renderCartDrawer();
  }

  function renderCartDrawer() {
    stopQrisCountdown();
    var titleEl = document.getElementById('cart-drawer-title');
    var subEl = document.getElementById('cart-step-subtitle');
    var viewEl = document.getElementById('cart-step-view');
    var totals = calculateCartTotals();

    // STEP 1: CART + VOUCHER
    if (state.cartStep === 'cart') {
      titleEl.textContent = 'Tas Belanja';
      subEl.textContent = state.cart.length > 0 ? 'Langkah 1 dari 3 · Ringkasan & Voucher' : '';

      if (state.cart.length === 0) {
        var latestOrder = state.orders[0] || null;
        viewEl.innerHTML =
          '<div class="cart-items-scroll" style="justify-content:center;align-items:center;text-align:center;">' +
            '<p style="font-family:var(--font-display);font-size:20px;">Tas belanja Anda masih kosong.</p>' +
            '<p class="meta-text" style="max-width:28ch;">Pilih lilin dari koleksi sirkadian atau racik komposisi khusus Anda di Studio Atelier.</p>' +
            (latestOrder ? '<button type="button" id="cart-open-latest-receipt-btn" class="btn-accent mt-4">Lihat Struk Terakhir (' + escapeHtml(latestOrder.orderNumber) + ')</button>' : '') +
            '<button type="button" id="cart-open-orders-btn" class="btn-outline mt-2">Riwayat & Lacak Pesanan (' + state.orders.length + ')</button>' +
          '</div>';
        if (latestOrder) {
          document.getElementById('cart-open-latest-receipt-btn').onclick = function () {
            closeCartDrawer();
            openReceiptModal(latestOrder.orderNumber);
          };
        }
        document.getElementById('cart-open-orders-btn').onclick = function () {
          closeCartDrawer();
          openOrdersModal();
        };
        return;
      }

      var remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);
      var pct = Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100));

      var itemsHtml = state.cart.map(function (item) {
        return (
          '<div class="cart-item-row">' +
            '<div class="cart-thumb">' +
              (item.image ? '<img src="' + item.image + '" alt="' + escapeHtml(item.title) + '" referrerpolicy="no-referrer" />' : '<span>KUSTOM</span>') +
            '</div>' +
            '<div style="flex:1;min-width:0;">' +
              '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">' +
                '<div><div style="font-size:13px;font-weight:600">' + escapeHtml(item.title) + '</div><div class="meta-text">' + escapeHtml(item.variantLabel) + '</div></div>' +
                '<button type="button" class="icon-trash-btn" data-remove-cart="' + escapeHtml(item.cartId) + '" aria-label="Hapus">✕</button>' +
              '</div>' +
              (item.customSummary ? '<p class="meta-text mt-1">' + escapeHtml(item.customSummary) + '</p>' : '') +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">' +
                '<div class="qty-stepper">' +
                  '<button type="button" data-qty-delta="-1" data-qty-id="' + escapeHtml(item.cartId) + '">−</button>' +
                  '<span class="mono-tabular">' + item.quantity + '</span>' +
                  '<button type="button" data-qty-delta="1" data-qty-id="' + escapeHtml(item.cartId) + '">+</button>' +
                '</div>' +
                '<span class="mono-tabular" style="font-size:13px;font-weight:600">' + formatIDR(item.unitPrice * item.quantity) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      viewEl.innerHTML =
        '<div class="free-ship-banner">' +
          '<div>' + (totals.subtotal >= FREE_SHIPPING_THRESHOLD ? 'Anda berhak mendapatkan Gratis Ongkir Reguler/Hemat.' : 'Tambah <strong class="mono-tabular">' + formatIDR(remaining) + '</strong> lagi untuk Gratis Ongkir.') + '</div>' +
          '<div class="bar-track" style="margin-top:8px;"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
        '</div>' +
        '<div class="cart-items-scroll">' + itemsHtml + '</div>' +
        '<div class="drawer-footer">' +
          '<div class="voucher-row">' +
            '<input id="voucher-input" type="text" class="text-input mono-tabular" value="' + escapeHtml(state.voucherCode) + '" placeholder="Kode promo (KALA10 / FAJAR25)" />' +
            '<button type="button" id="apply-voucher-btn" class="btn-outline">' + (state.voucherCode ? 'Ganti' : 'Pakai') + '</button>' +
          '</div>' +
          (state.voucherFeedback
            ? '<div class="voucher-feedback ' + (state.voucherOk ? 'ok' : 'err') + '">' + escapeHtml(state.voucherFeedback) + '</div>'
            : '<div class="voucher-hints">Kode aktif: <code>KALA10</code> (10%), <code>FAJAR25</code> (-Rp25rb), <code>GRATISONGKIR</code></div>') +
          '<div class="summary-line"><span class="meta-text">Subtotal</span><span class="mono-tabular">' + formatIDR(totals.subtotal) + '</span></div>' +
          (totals.discount > 0 ? '<div class="summary-line"><span class="meta-text">Diskon Voucher (' + escapeHtml(totals.voucher.code) + ')</span><span class="mono-tabular" style="color:var(--stock)">−' + formatIDR(totals.discount) + '</span></div>' : '') +
          '<div class="summary-line"><span class="meta-text">Estimasi Pengiriman</span><span class="mono-tabular">' + (totals.shippingFee === 0 ? 'Gratis' : formatIDR(totals.shippingFee)) + '</span></div>' +
          '<div class="summary-total"><span>Estimasi Total</span><span class="mono-tabular">' + formatIDR(totals.total) + '</span></div>' +
          '<button type="button" id="go-shipping-btn" class="btn-accent btn-full">Lanjutkan ke Pengiriman →</button>' +
        '</div>';

      viewEl.querySelectorAll('[data-remove-cart]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.dataset.removeCart;
          state.cart = state.cart.filter(function (i) { return i.cartId !== id; });
          saveStorage(STORAGE_KEYS.cart, state.cart);
          updateCartBadge();
          renderCartDrawer();
        });
      });

      viewEl.querySelectorAll('[data-qty-delta]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.dataset.qtyId;
          var delta = Number(btn.dataset.qtyDelta);
          state.cart = state.cart
            .map(function (i) {
              if (i.cartId === id) {
                return Object.assign({}, i, { quantity: i.quantity + delta });
              }
              return i;
            })
            .filter(function (i) { return i.quantity > 0; });
          saveStorage(STORAGE_KEYS.cart, state.cart);
          updateCartBadge();
          renderCartDrawer();
        });
      });

      document.getElementById('apply-voucher-btn').onclick = function () {
        var code = document.getElementById('voucher-input').value.trim().toUpperCase();
        if (!code) {
          state.voucherCode = '';
          state.voucherFeedback = '';
          renderCartDrawer();
          return;
        }
        var v = VOUCHERS[code];
        if (!v) {
          state.voucherCode = '';
          state.voucherOk = false;
          state.voucherFeedback = 'Kode voucher tidak ditemukan. Coba KALA10, FAJAR25, atau GRATISONGKIR.';
        } else if (totals.subtotal < v.minSubtotal) {
          state.voucherCode = '';
          state.voucherOk = false;
          state.voucherFeedback = 'Minimal belanja untuk ' + code + ' adalah ' + formatIDR(v.minSubtotal) + '.';
        } else {
          state.voucherCode = code;
          state.voucherOk = true;
          state.voucherFeedback = 'Voucher ' + code + ' aktif (' + v.label + ').';
        }
        renderCartDrawer();
      };

      document.getElementById('go-shipping-btn').onclick = function () {
        state.cartStep = 'shipping';
        state.checkoutError = '';
        renderCartDrawer();
      };
      attachFallbackImages(viewEl);
      return;
    }

    // STEP 2: SHIPPING & COURIER & GIFT WRAP
    if (state.cartStep === 'shipping') {
      titleEl.textContent = 'Pengiriman & Kurir';
      subEl.textContent = 'Langkah 2 dari 3 · Alamat & Layanan Pengiriman';

      var courierHtml = COURIERS.map(function (cr) {
        var active = state.shipping.courierId === cr.id;
        var isFree = cr.freeEligible && (totals.subtotal >= FREE_SHIPPING_THRESHOLD || (totals.voucher && totals.voucher.type === 'freeship'));
        return (
          '<button type="button" class="select-row-card ' + (active ? 'active' : '') + '" data-courier="' + cr.id + '">' +
            '<div><div style="font-size:12px;font-weight:600">' + escapeHtml(cr.name) + '</div><div class="meta-text">' + escapeHtml(cr.eta) + '</div></div>' +
            '<span class="mono-tabular" style="font-size:12px;font-weight:600">' + (isFree ? 'Gratis' : formatIDR(cr.price)) + '</span>' +
          '</button>'
        );
      }).join('');

      viewEl.innerHTML =
        '<form id="shipping-form" class="checkout-form">' +
          (state.checkoutError ? '<div style="padding:10px;border-radius:8px;background:#FEE2E2;color:#991B1B;font-size:12px;">' + escapeHtml(state.checkoutError) + '</div>' : '') +
          '<div class="form-2col">' +
            '<div><label class="control-sublabel">Nama Penerima *</label><input required id="co-name" class="text-input" value="' + escapeHtml(state.shipping.name) + '" placeholder="Nadira Pratiwi" /></div>' +
            '<div><label class="control-sublabel">WhatsApp *</label><input required id="co-phone" class="text-input mono-tabular" value="' + escapeHtml(state.shipping.phone) + '" placeholder="0812-xxxx-xxxx" /></div>' +
          '</div>' +
          '<div class="form-2col">' +
            '<div><label class="control-sublabel">Email (Untuk Struk)</label><input type="email" id="co-email" class="text-input" value="' + escapeHtml(state.shipping.email) + '" placeholder="nama@email.com" /></div>' +
            '<div><label class="control-sublabel">Kota / Kecamatan *</label><input required id="co-city" class="text-input" value="' + escapeHtml(state.shipping.city) + '" placeholder="Jakarta Selatan" /></div>' +
          '</div>' +
          '<div><label class="control-sublabel">Alamat Pengiriman Lengkap *</label><textarea required id="co-addr" rows="2" class="text-input" placeholder="Nama jalan, nomor rumah, RT/RW, patokan">' + escapeHtml(state.shipping.address) + '</textarea></div>' +
          '<div><label class="control-sublabel">Kode Pos (5 Digit) *</label><input required id="co-zip" maxlength="5" class="text-input mono-tabular" value="' + escapeHtml(state.shipping.postalCode) + '" placeholder="12190" /></div>' +
          '<div><span class="control-sublabel">Pilih Kurir Pengiriman</span><div class="courier-list">' + courierHtml + '</div></div>' +
          '<div class="payment-box">' +
            '<label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;font-weight:600;cursor:pointer;">' +
              '<span><input type="checkbox" id="co-giftwrap" ' + (state.shipping.giftWrap ? 'checked' : '') + ' /> Kotak Kayu Hadiah & Kartu Ucapan</span>' +
              '<span class="mono-tabular">+' + formatIDR(GIFT_WRAP_PRICE) + '</span>' +
            '</label>' +
            (state.shipping.giftWrap
              ? '<input id="co-giftnote" type="text" class="text-input" value="' + escapeHtml(state.shipping.giftNote) + '" placeholder="Tulis pesan singkat untuk kartu ucapan..." />'
              : '') +
          '</div>' +
          '<div class="drawer-footer" style="margin-top:auto;padding:14px 0 0;background:transparent;">' +
            '<div class="summary-total"><span>Total Sementara</span><span class="mono-tabular">' + formatIDR(totals.total) + '</span></div>' +
            '<div style="display:flex;gap:10px;">' +
              '<button type="button" id="back-to-cart-btn" class="btn-outline">Kembali</button>' +
              '<button type="submit" class="btn-accent" style="flex:1">Pilih Metode Pembayaran →</button>' +
            '</div>' +
          '</div>' +
        '</form>';

      function syncShippingFields() {
        state.shipping.name = document.getElementById('co-name').value;
        state.shipping.phone = document.getElementById('co-phone').value;
        state.shipping.email = document.getElementById('co-email').value;
        state.shipping.city = document.getElementById('co-city').value;
        state.shipping.address = document.getElementById('co-addr').value;
        state.shipping.postalCode = document.getElementById('co-zip').value.replace(/\D/g, '');
        var noteEl = document.getElementById('co-giftnote');
        if (noteEl) state.shipping.giftNote = noteEl.value;
      }

      viewEl.querySelectorAll('[data-courier]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          syncShippingFields();
          state.shipping.courierId = btn.dataset.courier;
          renderCartDrawer();
        });
      });

      document.getElementById('co-giftwrap').addEventListener('change', function (e) {
        syncShippingFields();
        state.shipping.giftWrap = e.target.checked;
        renderCartDrawer();
      });

      document.getElementById('back-to-cart-btn').onclick = function () {
        syncShippingFields();
        state.cartStep = 'cart';
        renderCartDrawer();
      };

      document.getElementById('shipping-form').onsubmit = function (e) {
        e.preventDefault();
        syncShippingFields();
        if (!state.shipping.name.trim() || !state.shipping.phone.trim() || !state.shipping.city.trim() || !state.shipping.address.trim() || state.shipping.postalCode.length < 5) {
          state.checkoutError = 'Mohon lengkapi nama, WhatsApp, kota, alamat lengkap, dan kode pos 5 digit.';
          renderCartDrawer();
          return;
        }
        state.checkoutError = '';
        state.payment.qrisSecondsLeft = 900;
        state.payment.qrisRef = 'QR' + Date.now().toString().slice(-6);
        state.cartStep = 'payment';
        renderCartDrawer();
      };
      return;
    }

    // STEP 3: PAYMENT (QRIS, VIRTUAL ACCOUNT, E-WALLET, COD)
    if (state.cartStep === 'payment') {
      titleEl.textContent = 'Pembayaran';
      subEl.textContent = 'Langkah 3 dari 3 · QRIS, Virtual Account, E-Wallet, atau COD';

      var methodCards = [
        { id: 'qris', title: 'QRIS (Semua E-Wallet & Mobile Banking)', sub: 'GoPay, OVO, DANA, ShopeePay, BCA/Mandiri/BRI' },
        { id: 'va', title: 'Transfer Bank / Virtual Account', sub: 'BCA, Mandiri, BNI, BRI (Verifikasi Otomatis)' },
        { id: 'ewallet', title: 'E-Wallet Instan', sub: 'Kirim permintaan bayar ke nomor HP terdaftar' },
        { id: 'cod', title: 'Bayar di Tempat (COD)', sub: 'Bayar tunai atau QR kurir saat paket tiba' },
      ];

      var methodSelectorHtml = methodCards.map(function (m) {
        var active = state.payment.method === m.id;
        return (
          '<button type="button" class="select-row-card ' + (active ? 'active' : '') + '" data-pay-method="' + m.id + '">' +
            '<div><div style="font-size:12px;font-weight:600">' + m.title + '</div><div class="meta-text">' + m.sub + '</div></div>' +
            '<span class="mono-tabular" style="font-size:12px;">' + (active ? '●' : '○') + '</span>' +
          '</button>'
        );
      }).join('');

      var paymentDetailHtml = '';
      if (state.payment.method === 'qris') {
        var mins = String(Math.floor(state.payment.qrisSecondsLeft / 60)).padStart(2, '0');
        var secs = String(state.payment.qrisSecondsLeft % 60).padStart(2, '0');
        paymentDetailHtml =
          '<div class="payment-box">' +
            '<div class="countdown-bar"><span>Batas Waktu Bayar QRIS</span><strong id="qris-countdown" class="mono-tabular">' + mins + ':' + secs + '</strong></div>' +
            '<div class="qris-card">' +
              '<div class="qris-header-row"><span>QRIS · GPN</span><span>KALA ATELIER JKT</span></div>' +
              '<div style="font-size:11px;color:#57564F;">NMID: <span class="mono-tabular">ID1026098841201</span> · Ref <span class="mono-tabular">' + state.payment.qrisRef + '</span></div>' +
              buildQrisSvg(state.payment.qrisRef + ':' + totals.total) +
              '<div style="font-size:12px;font-weight:600;">Total Tagihan: <span class="mono-tabular">' + formatIDR(totals.total) + '</span></div>' +
              '<div style="font-size:11px;color:#57564F;">Pindai kode di atas melalui BCA Mobile, Livin, GoPay, OVO, DANA, atau ShopeePay.</div>' +
            '</div>' +
            '<button type="button" id="confirm-qris-btn" class="btn-accent btn-full">Konfirmasi Pembayaran QRIS (Simulasi Lunas)</button>' +
          '</div>';
      } else if (state.payment.method === 'va') {
        var bank = VA_BANKS.find(function (b) { return b.id === state.payment.bankId; }) || VA_BANKS[0];
        var phoneDigits = (state.shipping.phone.replace(/\D/g, '') + '0812345678').slice(0, 10);
        var vaNumber = bank.prefix + ' ' + phoneDigits.slice(0, 4) + ' ' + phoneDigits.slice(4, 10);
        var bankTabs = VA_BANKS.map(function (b) {
          return '<button type="button" class="chip-btn ' + (b.id === state.payment.bankId ? 'active' : '') + '" data-va-bank="' + b.id + '">' + b.id.toUpperCase() + '</button>';
        }).join('');

        paymentDetailHtml =
          '<div class="payment-box">' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + bankTabs + '</div>' +
            '<div style="font-size:12px;font-weight:600">' + escapeHtml(bank.name) + '</div>' +
            '<div class="va-number-box">' +
              '<span class="mono-tabular" style="font-size:15px;font-weight:600">' + vaNumber + '</span>' +
              '<button type="button" id="copy-va-btn" class="btn-outline" style="padding:5px 10px;font-size:11px;">Salin VA</button>' +
            '</div>' +
            '<div class="summary-line"><span class="meta-text">Nominal Transfer Tepat</span><strong class="mono-tabular">' + formatIDR(totals.total) + '</strong></div>' +
            '<p class="meta-text">1. Buka Mobile Banking / ATM ' + bank.id.toUpperCase() + '. 2. Pilih menu Virtual Account dan masukkan nomor di atas. 3. Pastikan nama penerima KALA ATELIER.</p>' +
            '<button type="button" id="confirm-va-btn" class="btn-accent btn-full">Saya Sudah Transfer Virtual Account</button>' +
          '</div>';
      } else if (state.payment.method === 'ewallet') {
        var wallet = EWALLETS.find(function (w) { return w.id === state.payment.ewalletId; }) || EWALLETS[0];
        var walletTabs = EWALLETS.map(function (w) {
          return '<button type="button" class="chip-btn ' + (w.id === state.payment.ewalletId ? 'active' : '') + '" data-ewallet="' + w.id + '">' + w.name + '</button>';
        }).join('');

        paymentDetailHtml =
          '<div class="payment-box">' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + walletTabs + '</div>' +
            '<div>' +
              '<label class="control-sublabel">Nomor HP Terdaftar ' + wallet.name + '</label>' +
              '<input id="ewallet-phone-input" type="tel" class="text-input mono-tabular" value="' + escapeHtml(state.payment.ewalletPhone || state.shipping.phone) + '" placeholder="0812-xxxx-xxxx" />' +
            '</div>' +
            '<div class="summary-line"><span class="meta-text">Tagihan ' + wallet.name + '</span><strong class="mono-tabular">' + formatIDR(totals.total) + '</strong></div>' +
            '<button type="button" id="confirm-ewallet-btn" class="btn-accent btn-full">Bayar via ' + wallet.name + '</button>' +
          '</div>';
      } else {
        paymentDetailHtml =
          '<div class="payment-box">' +
            '<div style="font-size:13px;font-weight:600">Bayar di Tempat (Cash / QR Kurir)</div>' +
            '<p class="meta-text leading-relaxed">Siapkan nominal pas sebesar <strong class="mono-tabular">' + formatIDR(totals.total) + '</strong> saat kurir tiba di alamat <strong>' + escapeHtml(state.shipping.address) + '</strong>.</p>' +
            '<button type="button" id="confirm-cod-btn" class="btn-accent btn-full">Konfirmasi Pesanan COD</button>' +
          '</div>';
      }

      viewEl.innerHTML =
        '<div class="checkout-form">' +
          '<div class="pay-method-list">' + methodSelectorHtml + '</div>' +
          paymentDetailHtml +
          '<div class="drawer-footer" style="margin-top:auto;padding:12px 0 0;background:transparent;">' +
            '<div class="summary-line"><span class="meta-text">Subtotal + Kirim + Hadiah</span><span class="mono-tabular">' + formatIDR(totals.total) + '</span></div>' +
            '<button type="button" id="back-to-shipping-btn" class="btn-outline btn-full">← Ubah Alamat atau Kurir</button>' +
          '</div>' +
        '</div>';

      viewEl.querySelectorAll('[data-pay-method]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.payment.method = btn.dataset.payMethod;
          renderCartDrawer();
        });
      });

      document.getElementById('back-to-shipping-btn').onclick = function () {
        state.cartStep = 'shipping';
        renderCartDrawer();
      };

      if (state.payment.method === 'qris') {
        state.qrisTimerId = setInterval(function () {
          if (state.payment.qrisSecondsLeft > 0) {
            state.payment.qrisSecondsLeft -= 1;
            var el = document.getElementById('qris-countdown');
            if (el) {
              var m = String(Math.floor(state.payment.qrisSecondsLeft / 60)).padStart(2, '0');
              var s = String(state.payment.qrisSecondsLeft % 60).padStart(2, '0');
              el.textContent = m + ':' + s;
            }
          }
        }, 1000);

        document.getElementById('confirm-qris-btn').onclick = function () {
          finalizeOrder('Lunas', 'QRIS Dinamis (' + state.payment.qrisRef + ')');
        };
      } else if (state.payment.method === 'va') {
        viewEl.querySelectorAll('[data-va-bank]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.payment.bankId = btn.dataset.vaBank;
            renderCartDrawer();
          });
        });
        document.getElementById('copy-va-btn').onclick = function () {
          var bank = VA_BANKS.find(function (b) { return b.id === state.payment.bankId; }) || VA_BANKS[0];
          var phoneDigits = (state.shipping.phone.replace(/\D/g, '') + '0812345678').slice(0, 10);
          var rawVa = bank.prefix + phoneDigits;
          if (navigator.clipboard) navigator.clipboard.writeText(rawVa);
          showToast('Nomor VA ' + rawVa + ' disalin.');
        };
        document.getElementById('confirm-va-btn').onclick = function () {
          var bank = VA_BANKS.find(function (b) { return b.id === state.payment.bankId; }) || VA_BANKS[0];
          finalizeOrder('Lunas', bank.name);
        };
      } else if (state.payment.method === 'ewallet') {
        viewEl.querySelectorAll('[data-ewallet]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.payment.ewalletId = btn.dataset.ewallet;
            renderCartDrawer();
          });
        });
        document.getElementById('confirm-ewallet-btn').onclick = function () {
          var phoneVal = document.getElementById('ewallet-phone-input').value.trim();
          if (!phoneVal) {
            showToast('Masukkan nomor HP E-Wallet terlebih dahulu.');
            return;
          }
          state.payment.ewalletPhone = phoneVal;
          var w = EWALLETS.find(function (item) { return item.id === state.payment.ewalletId; }) || EWALLETS[0];
          finalizeOrder('Lunas', w.name + ' (' + phoneVal + ')');
        };
      } else {
        document.getElementById('confirm-cod-btn').onclick = function () {
          finalizeOrder('Bayar di Tempat', 'COD (Tunai / QR Kurir)');
        };
      }
      return;
    }

    // STEP 4: INVOICE / CONFIRMED RECEIPT
    if (state.cartStep === 'confirmed' && state.confirmedOrder) {
      var o = state.confirmedOrder;
      titleEl.textContent = 'Struk Pembelian Resmi';
      subEl.textContent = o.orderNumber + ' · ' + o.createdAt;

      viewEl.innerHTML =
        '<div class="cart-items-scroll">' +
          buildReceiptPaperHtml(o) +
          '<div class="receipt-actions-grid no-print">' +
            '<button type="button" id="download-receipt-btn" class="btn-outline">Unduh Struk</button>' +
            '<button type="button" id="copy-receipt-btn" class="btn-outline">Salin Struk</button>' +
            '<button type="button" id="print-receipt-btn" class="btn-outline">Cetak Struk</button>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;" class="no-print">' +
            '<button type="button" id="expand-receipt-btn" class="btn-outline">Perbesar Struk</button>' +
            '<button type="button" id="track-this-order-btn" class="btn-accent">Lacak Pesanan</button>' +
          '</div>' +
          '<button type="button" id="finish-order-btn" class="btn-primary btn-full no-print">Selesai & Kembali ke Toko</button>' +
        '</div>';

      document.getElementById('download-receipt-btn').onclick = function () {
        downloadReceiptText(o);
      };
      document.getElementById('copy-receipt-btn').onclick = function () {
        copyReceiptText(o);
      };
      document.getElementById('print-receipt-btn').onclick = function () {
        window.print();
      };
      document.getElementById('expand-receipt-btn').onclick = function () {
        closeCartDrawer();
        openReceiptModal(o.orderNumber);
      };
      document.getElementById('track-this-order-btn').onclick = function () {
        state.orderSearch = o.orderNumber;
        closeCartDrawer();
        openOrdersModal();
      };
      document.getElementById('finish-order-btn').onclick = function () {
        state.cartStep = 'cart';
        closeCartDrawer();
      };
    }
  }

  function buildReceiptPaperHtml(o) {
    var statusLabel = o.paymentStatus === 'Bayar di Tempat' ? 'COD · BAYAR SAAT TERIMA' : 'LUNAS · TERVERIFIKASI';
    var isCod = o.paymentStatus === 'Bayar di Tempat';
    var itemsRows = o.items.map(function (item) {
      return (
        '<div class="receipt-item-line">' +
          '<div>' +
            '<div style="font-weight:600">' + escapeHtml(item.title) + '</div>' +
            '<div class="meta-text mono-tabular">' + item.quantity + ' × ' + formatIDR(item.unitPrice) + ' · ' + escapeHtml(item.variantLabel) + '</div>' +
            (item.customSummary ? '<div class="meta-text" style="font-size:11px;">' + escapeHtml(item.customSummary) + '</div>' : '') +
          '</div>' +
          '<span class="mono-tabular" style="font-weight:600;white-space:nowrap;">' + formatIDR(item.unitPrice * item.quantity) + '</span>' +
        '</div>'
      );
    }).join('');

    return (
      '<article class="receipt-paper" aria-label="Struk Pembelian ' + escapeHtml(o.orderNumber) + '">' +
        '<div class="receipt-header">' +
          '<div class="receipt-brand">KALA ATELIER</div>' +
          '<div class="meta-text">Studio Lilin Aromaterapi Sirkadian · Jakarta Selatan</div>' +
          '<div class="meta-text mono-tabular">WA Studio: +62 811-9400-2026</div>' +
          '<div class="receipt-status-line mono-tabular ' + (isCod ? 'cod' : '') + '">' + statusLabel + '</div>' +
        '</div>' +
        '<div class="receipt-meta-grid">' +
          '<div><span class="meta-text">No. Struk / Pesanan</span><div class="mono-tabular" style="font-weight:600">' + escapeHtml(o.orderNumber) + '</div></div>' +
          '<div><span class="meta-text">Tanggal Transaksi</span><div class="mono-tabular">' + escapeHtml(o.createdAt) + '</div></div>' +
          '<div><span class="meta-text">Penerima</span><div style="font-weight:600">' + escapeHtml(o.customerName) + '</div><div class="meta-text mono-tabular">' + escapeHtml(o.phone) + '</div></div>' +
          '<div><span class="meta-text">Metode Pembayaran</span><div style="font-weight:600">' + escapeHtml(o.paymentLabel || 'QRIS') + '</div></div>' +
          '<div style="grid-column:1/-1;"><span class="meta-text">Alamat & Kurir (' + escapeHtml(o.courierName || 'Reguler') + ')</span><div>' + escapeHtml(o.address) + (o.postalCode ? ' (' + escapeHtml(o.postalCode) + ')' : '') + '</div></div>' +
        '</div>' +
        '<div class="receipt-items-block">' + itemsRows + '</div>' +
        '<div class="receipt-totals-block">' +
          '<div class="receipt-kv"><span class="meta-text">Subtotal Produk</span><span class="mono-tabular">' + formatIDR(o.subtotal) + '</span></div>' +
          (o.discount > 0 ? '<div class="receipt-kv"><span class="meta-text">Voucher (' + escapeHtml(o.voucherCode) + ')</span><span class="mono-tabular" style="color:#15803D;">−' + formatIDR(o.discount) + '</span></div>' : '') +
          (o.giftWrapFee > 0 ? '<div class="receipt-kv"><span class="meta-text">Kotak Kayu Hadiah</span><span class="mono-tabular">' + formatIDR(o.giftWrapFee) + '</span></div>' : '') +
          '<div class="receipt-kv"><span class="meta-text">Ongkos Kirim</span><span class="mono-tabular">' + (o.shippingFee === 0 ? 'Gratis' : formatIDR(o.shippingFee)) + '</span></div>' +
          (o.giftWrap && o.giftNote ? '<div class="meta-text" style="padding-top:4px;">Kartu Ucapan: "' + escapeHtml(o.giftNote) + '"</div>' : '') +
          '<div class="receipt-grand-total"><span>TOTAL BAYAR</span><span class="mono-tabular">' + formatIDR(o.total) + '</span></div>' +
        '</div>' +
        '<div class="receipt-footer-verify">' +
          '<div>' +
            '<div style="font-weight:600;">Bukti Transaksi Sah</div>' +
            '<p class="meta-text" style="margin-top:2px;">Simpan struk digital ini untuk pelacakan pengiriman & garansi kaca/keramik pecah 100%.</p>' +
          '</div>' +
          '<div class="receipt-qr-mini">' + buildQrisSvg('STRUK-' + o.orderNumber + '-' + o.total) + '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function buildReceiptPlainText(o) {
    var lines = [
      '========================================',
      '              KALA ATELIER              ',
      '    Studio Lilin Aromaterapi Sirkadian  ',
      '========================================',
      'No. Struk   : ' + o.orderNumber,
      'Tanggal     : ' + o.createdAt,
      'Status      : ' + (o.paymentStatus || 'Lunas'),
      'Pembayaran  : ' + (o.paymentLabel || '-'),
      'Penerima    : ' + o.customerName + ' (' + o.phone + ')',
      'Alamat      : ' + o.address + (o.postalCode ? ' ' + o.postalCode : ''),
      'Kurir       : ' + (o.courierName || 'Reguler'),
      '----------------------------------------',
      'RINCIAN ITEM:',
    ];
    o.items.forEach(function (item) {
      lines.push('- ' + item.title + ' (' + item.variantLabel + ')');
      lines.push('  ' + item.quantity + ' x ' + formatIDR(item.unitPrice) + ' = ' + formatIDR(item.unitPrice * item.quantity));
    });
    lines.push('----------------------------------------');
    lines.push('Subtotal    : ' + formatIDR(o.subtotal));
    if (o.discount > 0) lines.push('Voucher     : -' + formatIDR(o.discount) + ' (' + o.voucherCode + ')');
    if (o.giftWrapFee > 0) lines.push('Kemasan Kado: ' + formatIDR(o.giftWrapFee));
    lines.push('Ongkir      : ' + (o.shippingFee === 0 ? 'Gratis' : formatIDR(o.shippingFee)));
    lines.push('TOTAL BAYAR : ' + formatIDR(o.total));
    lines.push('========================================');
    lines.push('Terima kasih telah merawat ritme hari bersama KALA.');
    return lines.join('\n');
  }

  function copyReceiptText(o) {
    var text = buildReceiptPlainText(o);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('Teks struk ' + o.orderNumber + ' berhasil disalin.');
      });
    } else {
      showToast('Gunakan tombol Unduh Struk atau Cetak Struk.');
    }
  }

  function downloadReceiptText(o) {
    var text = buildReceiptPlainText(o);
    var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'Struk-KALA-' + o.orderNumber.replace(/[^a-zA-Z0-9-]/g, '') + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast('Struk ' + o.orderNumber + ' diunduh.');
  }

  function openReceiptModal(orderNumber) {
    var order = state.orders.find(function (o) { return o.orderNumber === orderNumber; }) || state.orders[0];
    if (!order) return;

    var bodyEl = document.getElementById('receipt-modal-body');
    bodyEl.innerHTML =
      buildReceiptPaperHtml(order) +
      '<div class="receipt-actions-grid no-print">' +
        '<button type="button" id="modal-download-receipt-btn" class="btn-outline">Unduh Struk (.txt)</button>' +
        '<button type="button" id="modal-copy-receipt-btn" class="btn-outline">Salin Struk</button>' +
        '<button type="button" id="modal-print-receipt-btn" class="btn-accent">Cetak Struk</button>' +
      '</div>' +
      '<button type="button" id="modal-receipt-to-orders-btn" class="btn-primary btn-full no-print">Lacak Status Pengiriman</button>';

    document.getElementById('modal-download-receipt-btn').onclick = function () {
      downloadReceiptText(order);
    };
    document.getElementById('modal-copy-receipt-btn').onclick = function () {
      copyReceiptText(order);
    };
    document.getElementById('modal-print-receipt-btn').onclick = function () {
      window.print();
    };
    document.getElementById('modal-receipt-to-orders-btn').onclick = function () {
      state.orderSearch = order.orderNumber;
      closeReceiptModal();
      openOrdersModal();
    };

    document.getElementById('receipt-modal').classList.remove('hidden');
  }

  function closeReceiptModal() {
    document.getElementById('receipt-modal').classList.add('hidden');
  }

  // 7. ORDER TRACKING & HISTORY MODAL
  function openOrdersModal() {
    document.getElementById('order-lookup-input').value = state.orderSearch;
    renderOrdersList();
    document.getElementById('orders-modal').classList.remove('hidden');
  }

  function closeOrdersModal() {
    document.getElementById('orders-modal').classList.add('hidden');
  }

  function renderOrdersList() {
    var q = state.orderSearch.trim().toLowerCase();
    var filtered = state.orders.filter(function (o) {
      return !q || o.orderNumber.toLowerCase().indexOf(q) !== -1 || o.customerName.toLowerCase().indexOf(q) !== -1;
    });

    var listEl = document.getElementById('orders-list');
    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-box"><p class="empty-title">Nomor pesanan tidak ditemukan.</p><p class="meta-text">Periksa kembali kode pesanan Anda (contoh: #KL-1024).</p></div>';
      return;
    }

    listEl.innerHTML = filtered.map(function (o) {
      var stageIdx = typeof o.stageIndex === 'number' ? o.stageIndex : 0;
      var stepsHtml = TRACK_STAGES.map(function (label, idx) {
        return '<div class="track-step ' + (idx <= stageIdx ? 'done' : '') + '">' + (idx + 1) + '. ' + label + '</div>';
      }).join('');

      var itemsSummary = o.items.map(function (i) { return i.title + ' × ' + i.quantity; }).join(', ');

      return (
        '<div class="order-track-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">' +
            '<div>' +
              '<div class="mono-tabular" style="font-size:14px;font-weight:600">' + escapeHtml(o.orderNumber) + ' · <span style="color:var(--accent)">' + escapeHtml(o.paymentStatus || 'Lunas') + '</span></div>' +
              '<div class="meta-text mt-1">' + escapeHtml(o.customerName) + ' · ' + escapeHtml(o.createdAt) + ' · ' + escapeHtml(o.courierName || 'Reguler') + '</div>' +
            '</div>' +
            '<span class="mono-tabular" style="font-size:15px;font-weight:600">' + formatIDR(o.total) + '</span>' +
          '</div>' +
          '<div style="font-size:12px;color:var(--text-muted)">' + escapeHtml(itemsSummary) + '</div>' +
          '<div class="track-steps">' + stepsHtml + '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<span class="meta-text">' + escapeHtml(o.paymentLabel || '') + '</span>' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<button type="button" class="btn-primary" style="padding:6px 12px;font-size:11px;" data-view-receipt="' + escapeHtml(o.orderNumber) + '">Lihat Struk</button>' +
              (stageIdx < 3
                ? '<button type="button" class="btn-outline" style="padding:6px 12px;font-size:11px;" data-advance-order="' + escapeHtml(o.orderNumber) + '">Simulasi Tahap Berikutnya →</button>'
                : '<span class="stock-status">Paket Telah Diterima</span>') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    listEl.querySelectorAll('[data-view-receipt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var num = btn.dataset.viewReceipt;
        closeOrdersModal();
        openReceiptModal(num);
      });
    });

    listEl.querySelectorAll('[data-advance-order]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var num = btn.dataset.advanceOrder;
        state.orders = state.orders.map(function (o) {
          if (o.orderNumber === num) {
            return Object.assign({}, o, { stageIndex: Math.min(3, (o.stageIndex || 0) + 1) });
          }
          return o;
        });
        saveStorage(STORAGE_KEYS.orders, state.orders);
        renderOrdersList();
        showToast('Status pengiriman ' + num + ' diperbarui.');
      });
    });
  }

  // 8. ASSET CATALOG MODAL (32 AI IMAGES)
  function openAssetModal() {
    renderAssetModal();
    document.getElementById('asset-modal').classList.remove('hidden');
  }

  function closeAssetModal() {
    document.getElementById('asset-modal').classList.add('hidden');
  }

  function renderAssetModal() {
    var categories = [
      'Semua',
      'Hero Sirkadian',
      'Koleksi Produk',
      'Wadah Kustom',
      'Bahan Minyak Botani',
      'Jurnal Bakar & Atelier',
    ];
    var tabsBox = document.getElementById('asset-filter-tabs');
    tabsBox.innerHTML = categories.map(function (cat) {
      var active = state.assetCategory === cat;
      return '<button type="button" class="chip-btn ' + (active ? 'active' : '') + '" data-asset-cat="' + cat + '">' + cat + '</button>';
    }).join('');
    tabsBox.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.assetCategory = btn.dataset.assetCat;
        renderAssetModal();
      });
    });

    var filtered = state.assetCategory === 'Semua'
      ? ASSET_CATALOG
      : ASSET_CATALOG.filter(function (a) { return a.category === state.assetCategory; });

    var listEl = document.getElementById('asset-list');
    listEl.innerHTML = filtered.map(function (a) {
      return (
        '<div class="asset-row">' +
          '<div class="asset-row-thumb"><img src="./' + a.file + '" alt="' + escapeHtml(a.title) + '" loading="lazy" referrerpolicy="no-referrer" /></div>' +
          '<div style="flex:1;min-width:0;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span style="font-size:12px;font-weight:600">' + escapeHtml(a.title) + ' <span class="meta-text mono-tabular" style="font-weight:400">· ' + a.ratio + ' · ' + a.file + '</span></span>' +
              '<button type="button" class="btn-outline" style="padding:4px 10px;font-size:11px;" data-copy-prompt="' + a.key + '">Salin Prompt</button>' +
            '</div>' +
            '<p class="meta-text mt-1 leading-relaxed">' + escapeHtml(a.prompt) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    listEl.querySelectorAll('[data-copy-prompt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var entry = ASSET_CATALOG.find(function (a) { return a.key === btn.dataset.copyPrompt; });
        if (!entry || !navigator.clipboard) return;
        navigator.clipboard.writeText(entry.prompt).then(function () {
          btn.textContent = 'Disalin ✓';
          setTimeout(function () { btn.textContent = 'Salin Prompt'; }, 1600);
        });
      });
    });

    attachFallbackImages(listEl);
  }

  // INITIALIZE
  function init() {
    renderHero();
    renderCollectionFilters();
    renderCollectionGrid();
    renderComposer();
    renderJournal();
    updateCartBadge();
    attachFallbackImages(document);

    var searchEl = document.getElementById('collection-search');
    searchEl.addEventListener('input', function () {
      state.searchQuery = searchEl.value;
      renderCollectionGrid();
    });

    var sortEl = document.getElementById('collection-sort');
    sortEl.addEventListener('change', function () {
      state.sortBy = sortEl.value;
      renderCollectionGrid();
    });

    document.getElementById('reset-filters-btn').addEventListener('click', function () {
      state.filterPhase = 'all';
      state.filterFamily = 'all';
      state.onlyWishlist = false;
      state.searchQuery = '';
      state.sortBy = 'featured';
      searchEl.value = '';
      sortEl.value = 'featured';
      renderCollectionFilters();
      renderCollectionGrid();
    });

    var engravingEl = document.getElementById('engraving-input');
    engravingEl.addEventListener('input', function () {
      var cleaned = engravingEl.value.replace(/[^a-zA-Z0-9 .&'-]/g, '').slice(0, 24);
      if (engravingEl.value !== cleaned) engravingEl.value = cleaned;
      state.custom.engravingText = cleaned;
      document.getElementById('custom-engraving-preview').textContent = cleaned.trim() || 'TANPA UKIRAN';
    });

    document.getElementById('burn-log-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var noteEl = document.getElementById('log-note-input');
      var noteVal = noteEl.value.trim();
      if (!noteVal) return;

      var candleVal = document.getElementById('log-candle-select').value;
      var durationVal = Number(document.getElementById('log-duration-input').value) || 120;
      var dateLabel = new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

      state.burnLogs.unshift({
        id: 'log-' + Date.now(),
        candleName: candleVal,
        durationMinutes: durationVal,
        note: noteVal,
        loggedAt: dateLabel,
      });
      saveStorage(STORAGE_KEYS.burnLogs, state.burnLogs);
      noteEl.value = '';
      renderBurnLogs();
      showToast('Catatan sesi pembakaran disimpan.');
    });

    var mobileBtn = document.getElementById('mobile-menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    mobileBtn.addEventListener('click', function () {
      var hidden = mobileNav.classList.toggle('hidden');
      mobileBtn.setAttribute('aria-expanded', String(!hidden));
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Orders modal triggers
    document.getElementById('nav-track-order').addEventListener('click', function (e) {
      e.preventDefault();
      openOrdersModal();
    });
    document.getElementById('mobile-track-order').addEventListener('click', function (e) {
      e.preventDefault();
      mobileNav.classList.add('hidden');
      openOrdersModal();
    });
    document.getElementById('footer-orders-btn').addEventListener('click', openOrdersModal);
    document.getElementById('orders-close-btn').addEventListener('click', closeOrdersModal);
    document.getElementById('orders-modal').addEventListener('click', function (e) {
      if (e.target.id === 'orders-modal') closeOrdersModal();
    });
    document.getElementById('order-lookup-form').addEventListener('submit', function (e) {
      e.preventDefault();
      state.orderSearch = document.getElementById('order-lookup-input').value;
      renderOrdersList();
    });

    // Receipt Modal triggers
    document.getElementById('receipt-close-btn').addEventListener('click', closeReceiptModal);
    document.getElementById('receipt-modal').addEventListener('click', function (e) {
      if (e.target.id === 'receipt-modal') closeReceiptModal();
    });

    // Cart triggers
    document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
    document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
    document.getElementById('toast-open-cart').addEventListener('click', function () {
      document.getElementById('toast').classList.add('hidden');
      openCartDrawer();
    });
    document.getElementById('cart-backdrop').addEventListener('click', function (e) {
      if (e.target.id === 'cart-backdrop') closeCartDrawer();
    });

    // PDP Modal triggers
    document.getElementById('pdp-close-btn').addEventListener('click', closePdpModal);
    document.getElementById('pdp-modal').addEventListener('click', function (e) {
      if (e.target.id === 'pdp-modal') closePdpModal();
    });

    // Asset Modal triggers
    document.getElementById('open-asset-catalog-btn').addEventListener('click', openAssetModal);
    document.getElementById('asset-close-btn').addEventListener('click', closeAssetModal);
    document.getElementById('asset-modal').addEventListener('click', function (e) {
      if (e.target.id === 'asset-modal') closeAssetModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closePdpModal();
        closeAssetModal();
        closeOrdersModal();
        closeReceiptModal();
        closeCartDrawer();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
