
import { Game, PaymentMethod } from './types';

export const GAMES: Game[] = [
  {
    id: 'mlbb',
    name: 'Mobile Legends',
    category: 'MOBA',
    publisher: 'Moonton',
    image: 'https://cdn-www.bluestacks.com/bs-images/67c597753236d97f8a97978d_cover.webp',
    slug: 'mobile-legends',
    items: [
      { id: 'ml-1', name: '86 Diamonds', price: 19500, isPopular: true },
      { id: 'ml-2', name: '172 Diamonds', price: 39000 },
      { id: 'ml-3', name: '257 Diamonds', price: 58500, bonus: '26 Bonus' },
      { id: 'ml-4', name: '706 Diamonds', price: 156000, isPopular: true },
      { id: 'ml-5', name: 'Weekly Diamond Pass', price: 28000, bonus: 'Harga Terbaik' },
    ]
  },
  {
    id: 'ff',
    name: 'Free Fire',
    category: 'Battle Royale',
    publisher: 'Garena',
    image: 'https://cdn.antaranews.com/cache/1200x800/2022/06/20/Logo-Baru-Free-Fire.jpg',
    slug: 'free-fire',
    items: [
      { id: 'ff-1', name: '70 Diamond', price: 9000 },
      { id: 'ff-2', name: '140 Diamond', price: 18000, isPopular: true },
      { id: 'ff-3', name: '355 Diamond', price: 45000 },
      { id: 'ff-4', name: '720 Diamond', price: 90000 },
    ]
  },
  {
    id: 'hok',
    name: 'Honor of Kings',
    category: 'MOBA',
    publisher: 'Level Infinite',
    image: 'https://web-xlrvm.s3.ap-southeast-3.amazonaws.com/images/post/545aa85e-8522-400e-8195-73511129f424.jpg',
    slug: 'honor-of-kings',
    items: [
      { id: 'hok-1', name: '80 Token', price: 16000 },
      { id: 'hok-2', name: '240 Token', price: 47000, isPopular: true },
      { id: 'hok-3', name: '400 Token', price: 78000 },
      { id: 'hok-4', name: '800 Token', price: 155000 },
    ]
  },
  {
    id: 'hsr',
    name: 'Honkai: Star Rail',
    category: 'RPG',
    publisher: 'HoYoverse',
    image: 'https://webstatic.hoyoverse.com/upload/op-public/2023/09/14/3c862d085db721a5625b6e12649399bc_3258945178303034803.png',
    slug: 'honkai-star-rail',
    items: [
      { id: 'hsr-1', name: '60 Oneiric Shard', price: 16000 },
      { id: 'hsr-2', name: '300 Oneiric Shard', price: 79000, isPopular: true },
      { id: 'hsr-3', name: 'Express Supply Pass', price: 79000 },
    ]
  },
  {
    id: 'fcm',
    name: 'EA Sports FC Mobile',
    category: 'Sports',
    publisher: 'Electronic Arts',
    image: 'https://help.ea.com/_images/seegk6e7ypwi/3NhHcImjblRlsJpzdfANH0/9127589b050aa520070e5b10073bdbb0/fc-mobile-key-art.webp',
    slug: 'fc-mobile',
    items: [
      { id: 'fcm-1', name: '100 FC Points', price: 16000 },
      { id: 'fcm-2', name: '500 FC Points', price: 79000, isPopular: true },
      { id: 'fcm-3', name: '1050 FC Points', price: 159000 },
    ]
  },
  {
    id: 'pb',
    name: 'Point Blank',
    category: 'Shooter',
    publisher: 'Zepetto',
    image: 'https://i1.wp.com/risetcdn.jatimtimes.com/images/2023/08/30/image4436be6f563de8c5.png?q=100',
    slug: 'point-blank',
    items: [
      { id: 'pb-1', name: '1,200 PB Cash', price: 11000 },
      { id: 'pb-2', name: '2,400 PB Cash', price: 21000, isPopular: true },
      { id: 'pb-3', name: '12,000 PB Cash', price: 105000 },
    ]
  },
  {
    id: 'eggy',
    name: 'Eggy Party',
    category: 'Simulation',
    publisher: 'NetEase Games',
    image: 'https://img.esports.id/img/content/526320240105104807.jpg',
    slug: 'eggy-party',
    items: [
      { id: 'ep-1', name: '60 Egg Coins', price: 15000 },
      { id: 'ep-2', name: '310 Egg Coins', price: 75000, isPopular: true },
    ]
  },
  {
    id: 'msa',
    name: 'Metal Slug: Awakening',
    category: 'Shooter',
    publisher: 'VNGGames',
    image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2963870/capsule_616x353.jpg?t=1737939922',
    slug: 'metal-slug-awakening',
    items: [
      { id: 'msa-1', name: '60 Ruby', price: 15000 },
      { id: 'msa-2', name: '300 Ruby', price: 75000, isPopular: true },
    ]
  },
  {
    id: 'roblox',
    name: 'Roblox',
    category: 'Simulation',
    publisher: 'Roblox Corporation',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoK84SB45M7AhUMTaNLwpTXlo5oGcV6c_-Rx-tW89dSmVeTXlVaKh_o8Y&s=10',
    slug: 'roblox',
    items: [
      { id: 'rb-1', name: '400 Robux', price: 85000 },
      { id: 'rb-2', name: '800 Robux', price: 165000, isPopular: true },
      { id: 'rb-3', name: '1700 Robux', price: 345000 },
    ]
  },
  {
    id: 'zzz',
    name: 'Zenless Zone Zero',
    category: 'RPG',
    publisher: 'HoYoverse',
    image: 'https://store-images.s-microsoft.com/image/apps.20724.13974579424110118.4974d847-ebfc-46a6-9bb2-ec86dabce3d7.1da98bf5-d1db-401f-95bc-da51777669ab',
    slug: 'zenless-zone-zero',
    items: [
      { id: 'zzz-1', name: '60 Monochrome', price: 16000 },
      { id: 'zzz-2', name: '300 Monochrome', price: 79000, isPopular: true },
      { id: 'zzz-4', name: 'Inter-Knot Membership', price: 79000 },
    ]
  },
  {
    id: 'codm',
    name: 'Call of Duty Mobile',
    category: 'Shooter',
    publisher: 'Garena',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyS_nvP5vDOWAl7axcqevDLgDpOUvyKe4H_nL_Y0IaNQ&s=10',
    slug: 'cod-mobile',
    items: [
      { id: 'codm-1', name: '31 CP', price: 5000 },
      { id: 'codm-2', name: '62 CP', price: 10000 },
      { id: 'codm-3', name: '310 CP', price: 50000, isPopular: true },
    ]
  },
  {
    id: 'genshin',
    name: 'Genshin Impact',
    category: 'RPG',
    publisher: 'HoYoverse',
    image: 'https://store-images.s-microsoft.com/image/apps.5497.14057893183113088.fe9aa8d9-0f2f-4ec3-bdf1-9a1e9a2c0e21.dcfaafa0-c52e-4b8d-87ec-a5abbb29aeef?q=90&w=480&h=270',
    slug: 'genshin-impact',
    items: [
      { id: 'gi-1', name: 'Blessing of the Welkin Moon', price: 79000, isPopular: true },
      { id: 'gi-2', name: '60 Genesis Crystal', price: 15500 },
      { id: 'gi-3', name: '300 Genesis Crystal', price: 79000 },
    ]
  },
  {
    id: 'val',
    name: 'Valorant',
    category: 'Shooter',
    publisher: 'Riot Games',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLv_BSnxsWpOJZUmyGfX_TUSQIzCz-TxNkMMD2AOLiTz6nZZQgVposyA&s=10',
    slug: 'valorant',
    items: [
      { id: 'v-1', name: '475 Point', price: 52000 },
      { id: 'v-2', name: '1000 Point', price: 105000, isPopular: true },
    ]
  },
  {
    id: 'pubg',
    name: 'PUBG Mobile',
    category: 'Battle Royale',
    publisher: 'Tencent Games',
    image: 'https://thumb.viva.id/vivadigital/665x374/2025/06/18/6852e972125e8-pubg-mobile_digital.jpg',
    slug: 'pubg-mobile',
    items: [
      { id: 'pubg-1', name: '60 UC', price: 15000 },
      { id: 'pubg-2', name: '325 UC', price: 75000, isPopular: true },
    ]
  }
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'qris',
    name: 'QRIS',
    type: 'QRIS',
    fee: 0,
    icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRop8ZMDAYebdXldqN5E_7fXZBhVnmmwPCvIA0LW8vT5w&s=10'
  },
  {
    id: 'gopay',
    name: 'GoPay',
    type: 'E-WALLET',
    fee: 1000,
    icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv6vSSxxyXWMqmK35AONac3m1A6smSuoBZUPowFGxPvYuTlwYjLb7jRDI&s=10'
  },
  {
    id: 'dana',
    name: 'DANA',
    type: 'E-WALLET',
    fee: 1000,
    icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdTOspmjGq0CQ0HxRzf9g-Um9EaSP-NtynAHfaT1VS4PDtaewJywdJgB4&s=10'
  },
  {
    id: 'bca-va',
    name: 'BCA Virtual Account',
    type: 'VA',
    fee: 4500,
    icon: 'https://dashboard.laznasdewandakwah.or.id/storage/galleries/2022/3/1646109577va%20bca%20kotak..jpg'
  }
];
