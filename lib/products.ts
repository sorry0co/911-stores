export type ProductVariant = 'PV' | 'Fan';
export type ProductCategory = 'Jersey' | 'Shorts' | 'Trousers' | 'Shoes' | 'Watches' | 'Shirts' | 'Slides';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  team: string;
  images: string[];
  variants?: Record<ProductVariant, VariantInfo>;
  basePrice?: number;
  description: string;
  inStock: boolean;
}

export interface VariantInfo {
  price: number;
  originalPrice?: number;
  inStock: boolean;
}

export interface CartItem {
  productId: string;
  variant?: ProductVariant;
  quantity: number;
  selectedSize?: string;
}

export const WHATSAPP_NUMBERS = ['08101454524', '0912535978'] as const;

export const BANK_ACCOUNTS = [
  { accountNumber: '5300185126', bank: 'Moniepoint', name: 'IMRAN AMINU' },
] as const;

export const DELIVERY_CITIES = ['Kaduna', 'Abuja'] as const;

export const FREE_DELIVERY_THRESHOLD = 100000;

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;
export const SHOE_SIZES = ['39', '40', '41', '42', '43', '44', '45'] as const;

function cleanName(filename: string): string {
  return filename
    .replace(/\.[^/.]+$/, '')
    .replace(/_/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Manual category assignment for each product (accurate categorization)
function getCategoryFromFilename(filename: string): ProductCategory | 'Jersey' {
  const lower = filename.toLowerCase();

  // JERSEYS - Football kits (home, away, third, special editions, retro, etc.)
  // Check FIRST before shoes/shirts
  if (lower.includes('kit') && !lower.includes('kids_kit') && !lower.includes('kid')) {
    // Has year pattern or special edition indicators
    if (lower.match(/\d{4}-\d{2}/) ||           // 2026-27 style
        lower.match(/\b\d{4}\b/) ||              // standalone year like 2022, 2026
        lower.includes('world_cup') ||
        lower.includes('champions') ||
        lower.includes('final_edition') ||
        lower.includes('final edition') ||
        lower.includes('edition') ||
        lower.includes('anniversary') ||
        lower.includes('euforia') ||
        lower.includes('mamba') ||
        lower.includes('claret') ||
        lower.includes('scudetto') ||
        lower.includes('dragon') ||
        lower.includes('year_of') ||
        lower.includes('trefoil') ||
        lower.includes('pink') ||
        lower.includes('cream') ||
        lower.includes('mamba') ||
        lower.includes('retro') ||
        lower.includes('centenary') ||
        lower.includes('third') ||
        lower.includes('away') ||
        lower.includes('home') ||
        lower.includes('pre_match') ||
        lower.includes('pre match') ||
        lower.includes('long_sleeve') ||
        lower.includes('long sleeve') ||
        lower.includes('ucl') ||
        // Team name + kit pattern
        lower.match(/(arsenal|chelsea|liverpool|man_city|man_united|barcelona|real_madrid|juventus|inter_milan|ac_milan|bayern|psg|napoli|tottenham|aston_villa|atletico|porto|benfica|ajax|dortmund|leipzig|leverkusen|milan|napoli)\w*_kit/)) {
      return 'Jersey';
    }
  }

  // Specific jersey items
  if (lower.includes('jersey')) return 'Jersey';
  if (lower.includes('bodysuit')) return 'Jersey';
  if (lower.includes('white_trefoil_kit') || lower.includes('trefoil_kit')) return 'Jersey';
  if (lower.includes('pink_home_kit') || lower.includes('home_kit') || lower.includes('away_kit') || lower.includes('third_kit')) return 'Jersey';

  // Additional specific jersey items (handle edge cases) - check BEFORE fashion polos
  if (lower.includes('al_ittihad_white_kit') ||
      lower.includes('barcelona_centenary_1899_1999_retro_black_shirt') ||
      lower.includes('germany_1990_retro_style_home_shirt') ||
      lower.includes('inter_miami_pink_home_shirt') ||
      lower.includes('man_city_white_blue_stripe_kit') ||
      lower.includes('real_madrid_pre_match_shirt') ||
      lower.includes('real_madrid_white_trefoil_polo_shirt') ||
      lower.includes('portugal_black_kit') ||
      lower.includes('real_madrid_1998_99_home_kit')) {
    return 'Jersey';
  }

  // Barcelona Centenary Retro Black Shirt is a jersey
  if (lower.includes('barcelona_centenary') && lower.includes('retro') && lower.includes('shirt')) {
    return 'Jersey';
  }

  // Real Madrid Pre-Match is a jersey
  if (lower.includes('pre_match_shirt') || lower.includes('pre_match') || lower.includes('pre-match')) {
    return 'Jersey';
  }

  // Real Madrid White Trefoil Polo Shirt is a jersey (trefoil = kit)
  if (lower.includes('white_trefoil_polo') || lower.includes('real_madrid_white_trefoil_polo')) {
    return 'Jersey';
  }

  // FASHION POLOS - these are Shirts, not jerseys (check before shoe detection)
  if (lower.includes('zip_polo') || lower.includes('zip polo') ||
      lower.includes('polo_shirt') || lower.includes('polo shirt') ||
      (lower.includes('polo') && !lower.includes('trefoil') && !lower.includes('kit'))) {
    return 'Shirts';
  }

  // Team polo shirts (trefoil polo) - these ARE jerseys
  if (lower.includes('polo') && (lower.includes('trefoil') || lower.includes('white_trefoil'))) {
    return 'Jersey';
  }

  // Additional jersey items currently in Shirts - move to Jersey category
  if (lower.includes('barcelona_cream_special_edition_shirt') ||
      lower.includes('barcelona_pink_special_edition_shirt') ||
      lower.includes('barcelona_retro_style_shirt_claret_navy') ||
      lower.includes('psg_special_edition_shirt_claret_navy') ||
      lower.includes('real_madrid_dragon_special_shirt_black_pink') ||
      lower.includes('man_city_year_of_the_dragon_special_shirt') ||
      lower.includes('germany_1990_retro_style_home_shirt') ||
      lower.includes('inter_milan_yellow_navy_shirt')) {
    return 'Jersey';
  }

  // SHOES - Football boots, trainers, sneakers, boots (specific patterns only)
  const shoeKeywords = [
    'fg_boots', 'turf_boots', 'air_zoom', 'mercurial', 'f50_laceless',
    'future_style', 'predator', 'x_speedflow', 'copa_', 'nike_mercurial',
    'adidas_f50', 'puma_future', 'puma_ultra', 'timberland_6_inch',
    'skechers_slip', 'skechers_glide', 'skechers_max_run', 'skechers_edgeride',
    'hyper_burst', 'max_cushion', 'glide-step', 'goodyear_', 'slip_on_sneakers',
    '6_inch_premium', 'premium_boots_', 'wheat_brown', 'nubuck_'
  ];

  if (shoeKeywords.some(kw => lower.includes(kw))) return 'Shoes';

  // SLIDES/FLIP FLOPS
  if (lower.includes('flip') || lower.includes('slide') || lower.includes('cozy') || lower.includes('hermes')) return 'Slides';

  // WATCHES
  if (lower.includes('watch') || lower.includes('chronograph') || lower.includes('bangle') || lower.includes('curren') || lower.includes('ieke') || lower.includes('poedagar')) return 'Watches';

  // SHORTS - woven shorts, cargo shorts, neon zip tech shorts
  if (lower.includes('woven_shorts') || lower.includes('cargo_shorts') ||
      lower.includes('neon_zip') || lower.includes('zip_tech_shorts') ||
      (lower.includes('short') && !lower.includes('shirt_and_shorts') && !lower.includes('shirt and shorts') && !lower.includes('home_and_away_kits') && !lower.includes('home and away kits') && !lower.includes('kit'))) return 'Shorts';

  // TROUSERS - joggers, track pants, cargo pants, trousers
  if (lower.includes('trouser') || lower.includes('jogger') || lower.includes('cargo_joggers') ||
      lower.includes('track_pants') || lower.includes('diesel_style') || lower.includes('alo_style') ||
      lower.includes('fvnv_cargo')) return 'Trousers';

  // SHIRTS - Knit shirts, hoodies, fashion polos, special edition shirts
  if (lower.includes('knit') || lower.includes('mock_neck') || lower.includes('waffle') ||
      lower.includes('striped') || lower.includes('plain') || lower.includes('burnt') ||
      lower.includes('lemon') || lower.includes('olive') || lower.includes('sage') ||
      lower.includes('hoodie') || lower.includes('polo') ||
      lower.includes('special_edition_shirt') || lower.includes('retro_style_shirt') ||
      lower.includes('cream_special') || lower.includes('pink_special') ||
      lower.includes('dragon_special') || lower.includes('pre_match_shirt') ||
      lower.includes('white_shirt_yellow') || lower.includes('yellow_navy_shirt') ||
      lower.includes('black_kit') && !lower.includes('jersey')) {
    return 'Shirts';
  }

  // Default fallback
  return 'Shoes';
}

// Comprehensive team detection
function getTeamFromFilename(filename: string): string {
  const name = cleanName(filename);
  const teams = [
    'AC Milan', 'Ajax', 'Al Hilal', 'Al Ittihad', 'Al Nassr', 'Argentina',
    'Arsenal', 'Aston Villa', 'Atletico Mineiro', 'Barcelona', 'Bayern Munich',
    'Brazil', 'Chelsea', 'England', 'France', 'Inter Miami', 'Inter Milan',
    'Juventus', 'Liverpool', 'Man City', 'Man United', 'Marseille', 'Napoli',
    'Newcastle', 'Nigeria', 'Porto', 'Portugal', 'PSG', 'Real Madrid',
    'Tottenham', 'Borussia Dortmund', 'Germany', 'Italy', 'Spain', 'Netherlands',
    'Universal', 'FVNV', 'Puma', 'Nike', 'Adidas', 'Skechers', 'Timberland',
    'Hermes', 'Will Cozy', 'Curren', 'IEKE', 'Poedagar', 'SKX', 'Alo Style',
    'Diesel Style', 'Hvelay'
  ];

  for (const team of teams) {
    if (name.toLowerCase().includes(team.toLowerCase())) {
      return team;
    }
  }
  return 'Universal';
}

// Price calculation based on category
function getPriceForCategory(cat: ProductCategory, filename: string): number {
  const lower = filename.toLowerCase();

  // Shorts pricing
  if (cat === 'Shorts') {
    // Cargo shorts & Neon Zip Tech = 14k
    if (lower.includes('cargo') || lower.includes('khaki') || lower.includes('olive') ||
        lower.includes('neon zip') || lower.includes('zip tech')) return 14000;
    // Other shorts = 7k
    return 7000;
  }

  // Trousers = 18k
  if (cat === 'Trousers') return 18000;

  // Shirts = 17k
  if (cat === 'Shirts') return 17000;

  // Slides = 22k (Will Cozy) / 25k (Hermes)
  if (cat === 'Slides') {
    if (lower.includes('will_cozy') || lower.includes('will cozy')) return 22000;
    return 25000;
  }
  if (cat === 'Watches') { return 32000; }
  // Shoes/Boots - researched base prices + ₦4k profit
  if (cat === 'Shoes') {
    // Timberland
    if (lower.includes('timberland')) return 70000; // 66k base + 4k
    // Skechers
    if (lower.includes('skechers') || lower.includes('skx')) {
      if (lower.includes('hyper burst') || lower.includes('max cushion') ||
          lower.includes('trail') || lower.includes('goodyear')) return 26000; // 22k base + 4k
      return 24000; // 20k base + 4k
    }
    // Nike Air Zoom
    if (lower.includes('nike_air_zoom') || lower.includes('nike air zoom')) return 56000; // 52k base + 4k
    // Nike Mercurial FG
    if (lower.includes('nike_mercurial_fg') || lower.includes('nike mercurial fg')) {
      if (lower.includes('tiger') || lower.includes('gold') || lower.includes('orange')) return 52000; // 48k base + 4k
      if (lower.includes('volt') || lower.includes('pink')) return 51000; // 47k base + 4k
      return 49000; // 45k base + 4k
    }
    // Nike Mercurial Turf
    if (lower.includes('nike_mercurial_turf') || lower.includes('nike mercurial turf')) {
      if (lower.includes('volt') || lower.includes('light_blue') || lower.includes('light blue')) return 44000; // 40-41k base + 4k
      return 43000; // 38-39k base + 4k
    }
    // Adidas F50 Laceless
    if (lower.includes('adidas_f50') || lower.includes('adidas f50')) {
      if (lower.includes('laceless') && (lower.includes('pink') || lower.includes('white_red') || lower.includes('white red') || lower.includes('gold'))) return 57000; // 53k base + 4k
      if (lower.includes('laceless')) return 55000; // 51-52k base + 4k
      if (lower.includes('turf')) return 42000; // 38k base + 4k
      return 55000;
    }
    // Puma Future
    if (lower.includes('puma_future') || lower.includes('puma future')) return 53000; // 49k base + 4k
    // Elite tiers
    if (lower.includes('nike_elite') || lower.includes('nike elite')) return 59000; // 55k base + 4k
    if (lower.includes('adidas_elite') || lower.includes('adidas elite')) return 58000; // 54k base + 4k
    if (lower.includes('puma_elite') || lower.includes('puma elite')) return 57000; // 53k base + 4k
    // Pro tiers
    if (lower.includes('nike_pro') || lower.includes('nike pro')) return 42000; // 38k base + 4k
    if (lower.includes('adidas_pro') || lower.includes('adidas pro')) return 41000; // 37k base + 4k
    if (lower.includes('puma_pro') || lower.includes('puma pro')) return 40000; // 36k base + 4k
    // Academy tiers
    if (lower.includes('nike_academy') || lower.includes('nike academy')) return 32000; // 28k base + 4k
    if (lower.includes('adidas_academy') || lower.includes('adidas academy')) return 31000; // 27k base + 4k
    if (lower.includes('puma_academy') || lower.includes('puma academy')) return 30000; // 26k base + 4k
    // Match tiers
    if (lower.includes('nike_match') || lower.includes('nike match')) return 52000; // 48k base + 4k
    if (lower.includes('adidas_match') || lower.includes('adidas match')) return 51000; // 47k base + 4k
    if (lower.includes('puma_match') || lower.includes('puma match')) return 50000; // 46k base + 4k
    // Indoor
    if (lower.includes('indoor')) return 36000; // 32k base + 4k
    // Artificial Grass
    if (lower.includes('artificial') || lower.includes('ag')) return 44000; // 40k base + 4k
    // Turf / Training
    if (lower.includes('turf') || lower.includes('training')) return 39000; // 35k base + 4k
    // Lifestyle / Sneaker / Slip-on
    if (lower.includes('lifestyle') || lower.includes('sneaker') || lower.includes('slip')) return 29000; // 25k base + 4k
    // Generic football/boot
    if (lower.includes('football') || lower.includes('boot')) return 47000; // 43-45k base + 4k
  }

  return 35000;
}

const allImageFiles = [
  '1 Black Neon Zip Tech Shorts.jpg',
  '2 Khaki Cargo Shorts.jpg',
    '3 Olive Neon Zip Tech Shorts.jpg',
  '4 Grey Cargo Shorts.jpg',
  'AC_Milan_2006-07_Away_Kit_UCL_Final_Athens.jpg',
  'AC_Milan_2025-26_Home_Kit.jpg',
  'AC_Milan_Home_Shirt_and_Shorts_Set.jpg',
  'Adidas_F50_Laceless_FG_Boots_Black_Blue.jpg',
  'Adidas_F50_Laceless_FG_Boots_Black_White_Pink.jpg',
  'Adidas_F50_Laceless_FG_Boots_Mint_Green.jpg',
  'Adidas_F50_Laceless_FG_Boots_Pink_Gold.jpg',
  'Adidas_F50_Laceless_FG_Boots_Sky_Blue_White.jpg',
  'Adidas_F50_Laceless_FG_Boots_White_Red_Blue.jpg',
  'Adidas_F50_Turf_Boots_Pink_Red.jpg',
  'Ajax_2025-26_Third_Kit.jpg',
  'Al_Hilal_Away_Kit_White.jpg',
  'Al_Ittihad_White_Kit.jpg',
  'Al_Nassr_Away_Kids_Kit.jpg',
  'Al_Nassr_Away_Kit_Navy.jpg',
  'Al_Nassr_Home_Kids_Kit_Yellow.jpg',
  'Alo_Style_Track_Pants_Black_White_Stripes.jpg',
  'Alo_Style_Track_Pants_Y3005_5_Colours.jpg',
  'Argentina_2022_World_Cup_Champions_Home_Kit.jpg',
  'Argentina_2026_World_Cup_Home_Kit.jpg',
  'Arsenal_2026-27_Away_Kit.jpg',
  'Arsenal_2026-27_Third_Kit.jpg',
  'Arsenal_Black_Pinstripe_Zip_Polo_Shirt.jpg',
  'Arsenal_White_Trefoil_Kit.jpg',
  'Arsenal_Yellow_Shirt_and_Shorts_Set.jpg',
  'Aston_Villa_2026-27_Home_Kit.jpg',
  'Aston_Villa_2026-27_Home_Kit_Long_Sleeve.jpg',
  'Atletico_Mineiro_Home_Kit.jpg',
  'Baby_Football_Bodysuits_2020-21_6_Clubs.jpg',
  'Barcelona_1999-2000_Centenary_Home_Kit.jpg',
  'Barcelona_2024-25_Third_Kit.jpg',
  'Barcelona_2026-27_Away_Kit_Mamba.jpg',
  'Barcelona_2026-27_Home_Kit.jpg',
  'Barcelona_2026-27_Third_Kit.jpg',
  'Barcelona_Centenary_1899-1999_Retro_Black_Shirt.jpg',
  'Barcelona_Cream_Special_Edition_Shirt.jpg',
  'Barcelona_Pink_Special_Edition_Shirt.jpg',
  'Barcelona_Retro_Style_Shirt_Claret_Navy.jpg',
  'Barcelona_White_Shirt_Yellow_Spotify.jpg',
  'Bayern_Munich_2023-24_Home_Kit.jpg',
  'Bayern_Munich_2026-27_Away_Kit.jpg',
  'Bayern_Munich_Cream_Shirt_and_Shorts_Set.jpg',
  'Brazil_1998_Away_Kit_10.jpg',
  'Brazil_1998_Home_Kit.jpg',
  'Brazil_2004_Home_Kit.jpg',
  'Cargo_Joggers_Cream_and_Charcoal.jpg',
  'Chelsea_2024-25_Away_Kids_Kit.jpg',
  'Chelsea_2026-27_Away_Kit.jpg',
  'Chelsea_2026-27_Home_Kit.jpg',
  'Chelsea_2026-27_Home_and_Away_Kits_USDC.jpg',
  'Chelsea_2026-27_Third_Kit.jpg',
  'Chelsea_Home_Shirt_and_Shorts_Set.jpg',
  'Curren_Square_Chronograph_Watch_Black_Blue_Dial.jpg',
  'Curren_Square_Chronograph_Watch_Gold_Black_Dial.jpg',
  'Curren_Square_Chronograph_Watch_Silver_Black_Dial.jpg',
  'Curren_Square_Chronograph_Watch_Silver_Gold_Green_Dial.jpg',
  'Curren_Square_Chronograph_Watch_Silver_Gold_White_Dial.jpg',
  'Diesel_Style_Track_Pants_Red.jpg',
  'Dortmund_Neon_Grey_Kids_Kit.jpg',
  'England_Black_Zip_Polo_Shirt_7.jpg',
  'England_Euro_2024_Home_Kit.jpg',
  'FVNV_Cargo_Joggers_Green_and_Khaki.jpg',
  'FVNV_Cargo_Joggers_Khaki.jpg',
  'France_2022_World_Cup_Home_Kit_Final_Edition_10.jpg',
  'Germany_1990_Retro_Style_Home_Shirt.jpg',
  'Germany_Black_Zip_Polo_Shirt.jpg',
  'Germany_Euro_2024_Home_Kids_Kit.jpg',
  'Hermes_Style_Slides_HE-2_Mixed_Colours.jpg',
  'Hvelay_Hoodie_Navy_Grey_Raglan.jpg',
  'IEKE_Bangle_Watch_Gold_Black_Dial.jpg',
  'IEKE_Bangle_Watch_Gold_Gold_Dial.jpg',
  'IEKE_Bangle_Watch_Gold_Green_Dial.jpg',
  'IEKE_Bangle_Watch_Gold_Orange_Dial.jpg',
  'IEKE_Bangle_Watch_Gold_White_Dial.jpg',
  'IEKE_Bangle_Watch_Silver_Black_Dial.jpg',
  'IEKE_Bangle_Watch_Silver_Red_Dial.jpg',
  'Inter_Miami_2025-26_Home_Kit_Euforia.jpg',
  'Inter_Miami_Pink_Home_Shirt.jpg',
  'Inter_Miami_White_Trefoil_Kit.jpg',
  'Inter_Milan_1997-98_Third_Kit.jpg',
  'Inter_Milan_Home_Kit_Blue_Black.jpg',
  'Inter_Milan_White_Away_Kit.jpg',
  'Inter_Milan_Yellow_Navy_Shirt.jpg',
  'Juventus_2026-27_Away_Kit.jpg',
  'Knit_T-Shirt_Mock_Neck_White_Black_Trim.jpg',
  'Knit_T-Shirt_Plain_Burnt_Orange.jpg',
  'Knit_T-Shirt_Plain_Lemon_Yellow.jpg',
  'Knit_T-Shirt_Plain_Olive_Green.jpg',
  'Knit_T-Shirt_Striped_Black_White.jpg',
  'Knit_T-Shirt_Striped_Navy_White.jpg',
  'Knit_T-Shirt_Waffle_Grid_Brown.jpg',
  'Knit_T-Shirt_Waffle_Grid_Sage_Green.jpg',
  'Liverpool_1993-95_Away_Kit.jpg',
  'Liverpool_2025-26_Home_Kit.jpg',
  'Liverpool_2025-26_Home_Kit_Long_Sleeve_UCL.jpg',
  'Liverpool_White_Away_Kit.jpg',
  'Man_City_2025-26_Away_Kit.jpg',
  'Man_City_Black_Gold_Shirt_and_Shorts_Set.jpg',
  'Man_City_Home_Kit_Sky_Blue.jpg',
  'Man_City_Home_Kit_Sky_Blue_Gradient.jpg',
  'Man_City_Home_Shirt_and_Shorts_Set.jpg',
  'Man_City_White_Blue_Stripe_Kit.jpg',
  'Man_City_Year_of_the_Dragon_Special_Shirt.jpg',
  'Man_United_1997-99_Away_Kit_Black.jpg',
  'Man_United_1997-99_Third_Kit_White.jpg',
  'Man_United_Home_Shirt_and_Shorts_Set.jpg',
  'Man_United_White_Polo_Shirt.jpg',
  'Marseille_Home_Kids_Kit.jpg',
  'Napoli_Black_Kit_Scudetto.jpg',
  'Napoli_Home_Kit.jpg',
  'Newcastle_Home_Shirt_and_Shorts_Set.jpg',
  'Nigeria_1994_Retro_Style_Shirt_and_Shorts_Set.jpg',
  'Nigeria_2026_Home_and_Away_Kits.webp',
  'Nike_Air_Zoom_FG_Boots_Black_Orange.jpg',
  'Nike_Air_Zoom_FG_Boots_Teal_Orange.jpg',
  'Nike_Mercurial_FG_Boots_Black_Green.jpg',
  'Nike_Mercurial_FG_Boots_Black_Grey_Orange.jpg',
  'Nike_Mercurial_FG_Boots_Blue_White_Pink.jpg',
  'Nike_Mercurial_FG_Boots_Orange_Black_Tiger.jpg',
  'Nike_Mercurial_FG_Boots_Orange_Gold.jpg',
  'Nike_Mercurial_FG_Boots_Pink_White.jpg',
  'Nike_Mercurial_FG_Boots_Volt_White.jpg',
  'Nike_Mercurial_Turf_Boots_Black_Green.jpg',
  'Nike_Mercurial_Turf_Boots_Light_Blue.jpg',
  'Nike_Mercurial_Turf_Boots_Pink_Orange_White.jpg',
  'Nike_Mercurial_Turf_Boots_Pink_White.jpg',
  'Nike_Mercurial_Turf_Boots_Volt_Silver.jpg',
  'Nike_Woven_Shorts_Teal.jpg',
  'PSG_2023-24_Third_Kit_Jordan.jpg',
  'PSG_2024-25_Third_Kit_Jordan.jpg',
  'PSG_Cream_Shirt_and_Shorts_Set.jpg',
  'PSG_Special_Edition_Shirt_Claret_Navy.jpg',
  'Poedagar_Chronograph_Watch_Gold_Green_Dial.jpg',
  'Poedagar_Chronograph_Watch_Gold_Navy_Dial.jpg',
  'Poedagar_Chronograph_Watch_Silver_Blue_Dial.jpg',
  'Poedagar_Watch_Gold_Gold_Dial.jpg',
  'Poedagar_Watch_Silver_Black_Dial.jpg',
  'Poedagar_Watch_Silver_Green_Dial.jpg',
  'Poedagar_Watch_Silver_Mint_Green_Dial.jpg',
  'Porto_Anniversary_Home_Kids_Kit.jpg',
  'Portugal_Away_Kids_Kit.jpg',
  'Portugal_Black_Kit.jpg',
  'Puma_Future_Style_Boots_Orange_FG_and_Turf.jpg',
  'Puma_Woven_Shorts_Dark_Grey.jpg',
  'Puma_Woven_Shorts_Navy.jpg',
  'Real_Madrid_1998-99_Home_Kit.jpg',
  'Real_Madrid_Dragon_Special_Shirt_Black_Pink.jpg',
  'Real_Madrid_Home_Kit_White_Pink_Green_Trim.jpg',
  'Real_Madrid_Home_Shirt_and_Shorts_Set.jpg',
  'Real_Madrid_Maroon_Shirt_and_Shorts_Set.jpg',
  'Real_Madrid_Navy_Teal_Shirt_and_Shorts_Set.jpg',
  'Real_Madrid_Pre-Match_Shirt_Blue_Flames.jpg',
  'Real_Madrid_White_Trefoil_Polo_Shirt.jpg',
  'SKX_Max_Cushion_Slip-On_Sneakers_2508_4_Colours.jpg',
  'Skechers_Edgeride_Slip-On_Beige.jpg',
  'Skechers_Max_Run_Slip-On_Light_Grey.jpg',
  'Skechers_Slip-Ins_Glide-Step_Grey.jpg',
  'Skechers_Slip-Ins_Goodyear_Black_White.jpg',
  'Skechers_Slip-Ins_Goodyear_Olive_Brown.jpg',
  'Skechers_Slip-Ins_Hyper_Burst_Ice_Carbon_Olive.jpg',
  'Skechers_Slip-Ins_Hyper_Burst_Taupe.jpg',
  'Skechers_Slip-Ins_Max_Cushion_Grey.jpg',
  'Skechers_Slip-Ins_Max_Cushion_Trail_Goodyear_Black_Grey.jpg',
  'Skechers_Slip-On_Dark_Grey.jpg',
  'Timberland_6_Inch_Premium_Boots_Black_Nubuck.jpg',
  'Timberland_6_Inch_Premium_Boots_Olive_Green_Nubuck.jpg',
  'Timberland_6_Inch_Premium_Boots_Wheat_Brown_Black.jpg',
  'Timberland_6_Inch_Premium_Boots_White.jpg',
  'Tottenham_Home_Kit.jpg',
  'Track_Pants_Y3013_5_Colours.jpg',
  'Track_Pants_Y3015_5_Colours.jpg',
  'Will_Cozy_Flip_Flops_4_Colours.jpg',
  'Will_Cozy_Flip_Flops_Beige.jpg',
  'Will_Cozy_Flip_Flops_Brown.jpg',
  'Will_Cozy_Flip_Flops_Grey_Black.jpg',
];

const productEntries = allImageFiles
  .map<Product | null>((file, index) => {
    const category = getCategoryFromFilename(file);
    const name = cleanName(file);
    const team = getTeamFromFilename(file);
    const basePrice = category === 'Jersey' ? 0 : getPriceForCategory(category as ProductCategory, file);

    // Skip combo/kids items (they're not individual products)
    const lower = file.toLowerCase();
    if (lower.includes('shirt_and_shorts') || lower.includes('shirt and shorts') ||
        lower.includes('home_and_away_kits') || lower.includes('home and away kits') ||
        lower.includes('kit_usdc') || lower.includes('kids_kit') || lower.includes('bodysuits')) {
      return null;
    }

    if (category === 'Jersey') {
      const isHome = index % 2 === 0;
      const variant = isHome ? 'Home' : 'Away';

      // Check if retro jersey - only Fan version for retro
      const isRetro = lower.includes('retro') || lower.includes('centenary') ||
                      lower.includes('1998-99') || lower.includes('1997-98') ||
                      lower.includes('1999-2000') || lower.includes('1993-95') ||
                      lower.includes('1994');

      const variants: Record<'PV' | 'Fan', VariantInfo> = isRetro
        ? { Fan: { price: 14000, originalPrice: 17000, inStock: true }, PV: { price: 0, inStock: false } }
        : { PV: { price: 20000, originalPrice: 25000, inStock: true }, Fan: { price: 14000, originalPrice: 17000, inStock: true } };

      const description = isRetro
        ? `${name}. Available in Fan Version ₦14,000.`
        : `${name}. Available in Player Version (PV) ₦20,000 and Fan Version ₦14,000.`;

      return {
        id: `jersey-${index + 1}`,
        name: `${name}`,
        category: 'Jersey' as ProductCategory,
        team,
        images: [`/jerseys/${file}`],
        variants,
        inStock: true,
        description,
      };
    }

    return {
      id: `${category.toLowerCase().replace(' ', '-')}-${index + 1}`,
      name,
      category,
      team,
      images: [`/jerseys/${file}`],
      basePrice,
      inStock: true,
      description: `${name} - Premium quality. Contact WhatsApp for delivery.`,
    };
  });

export const allProducts = productEntries.filter((p): p is Product => p !== null) as Product[];

export function getProductById(id: string): Product | undefined {
  return allProducts.find(p => p.id === id);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return allProducts.filter(p => p.category === category);
}

export function searchProducts(query: string): Product[] {
  const lower = query.toLowerCase();
  return allProducts.filter(p =>
    p.name.toLowerCase().includes(lower) ||
    p.team.toLowerCase().includes(lower)
  );
}

export function getJerseyProducts(): Product[] {
  return allProducts.filter(p => p.category === 'Jersey');
}

export function getVariantPrice(product: Product, variant: ProductVariant): number {
  if (product.variants?.[variant] && product.variants[variant].inStock) {
    return product.variants[variant].price;
  }
  return product.basePrice || 0;
}

export function getVariantOriginalPrice(product: Product, variant: ProductVariant): number | undefined {
  return product.variants?.[variant]?.originalPrice;
}

export function hasDiscount(product: Product, variant: ProductVariant): boolean {
  const original = getVariantOriginalPrice(product, variant);
  const current = getVariantPrice(product, variant);
  return original !== undefined && original > current;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString()}`;
}