// Image Organization Script for Jom Jom Hotel
// এই স্ক্রিপ্ট দিয়ে ইমেজ অর্গানাইজ করা হবে

const fs = require('fs');
const path = require('path');

const imageMapping = {
    // Food categories mapping
    breakfast: {
        folder: 'assets/images/food/breakfast/',
        items: [
            { search: ['পরোটা', 'parota', 'plain'], target: 'parota.jpg' },
            { search: ['শাহী', 'shahi', 'special'], target: 'shahi-parota.jpg' },
            { search: ['খিচুড়ি', 'khichuri'], target: 'khichuri.jpg' },
            { search: ['সাদা ভাত', 'white rice', 'rice'], target: 'sada-bhat.jpg' },
            { search: ['কলিজা', 'সিলা', 'liver'], target: 'sila-kolija.jpg' },
            { search: ['বুটের ডাল', 'boot dal'], target: 'boot-dal.jpg' },
            { search: ['ভাজি', 'bhaji', 'vegetable'], target: 'bhaji.jpg' },
            { search: ['লটপটি', 'lotpoti'], target: 'khasir-lotpoti.jpg' },
            { search: ['রোল', 'roll'], target: 'roll.jpg' },
            { search: ['সেন্ডউইচ', 'sandwich'], target: 'sandwich.jpg' },
            { search: ['সিংড়া', 'singara'], target: 'singara.jpg' },
            { search: ['সামুচা', 'samucha'], target: 'samucha.jpg' }
        ]
    },
    snacks: {
        folder: 'assets/images/food/snacks/',
        items: [
            { search: ['প্যাচ পরোটা', 'patch'], target: 'patch-parota.jpg' },
            { search: ['টিস্যু পরোটা', 'tissue'], target: 'tissue-parota.jpg' },
            { search: ['আলু পরোটা', 'potato'], target: 'alu-parota.jpg' },
            { search: ['ডিম মোগলাই', 'egg moglai'], target: 'dim-moglai.jpg' },
            { search: ['খাসির মোগলাই', 'mutton moglai'], target: 'khasir-moglai.jpg' },
            { search: ['বাটার নান', 'butter naan'], target: 'butter-naan.jpg' },
            { search: ['গ্রিল চিকেন', 'grill chicken'], target: 'grill-chicken-shayarer.jpg' },
            { search: ['ফুল গ্রিল', 'full grill'], target: 'full-grill.jpg' },
            { search: ['চিকেন চাপ', 'chicken chap'], target: 'chicken-chap.jpg' },
            { search: ['হালিম', 'halim'], target: 'khasir-halim.jpg' }
        ]
    },
    'main-course': {
        folder: 'assets/images/food/main-course/',
        items: [
            { search: ['বিরিয়ানি', 'biryani'], target: 'chicken-biryani.jpg' },
            { search: ['ছোট মাছ', 'small fish'], target: 'choto-mach.jpg' },
            { search: ['গচি মাছ', 'gochi'], target: 'gochi-mach.jpg' },
            { search: ['রুই মাছ', 'rui'], target: 'rui-mach.jpg' },
            { search: ['চিংড়ি', 'prawn', 'shrimp'], target: 'chingri-mach.jpg' },
            { search: ['হাঁসের মাংস', 'duck'], target: 'hanser-mangso.jpg' },
            { search: ['কালো ভুনা', 'bhuna'], target: 'hanser-kalo-bhuna.jpg' },
            { search: ['করলা', 'bitter gourd'], target: 'korola-bhaji.jpg' },
            { search: ['বেগুন', 'eggplant'], target: 'begun-bhaji.jpg' },
            { search: ['মিশ্র সবজি', 'mixed vegetable'], target: 'mishro-sobji.jpg' },
            { search: ['ডাল', 'dal', 'lentil'], target: 'dal.jpg' },
            { search: ['আলু ভর্তা', 'mashed potato'], target: 'alu-bharta.jpg' },
            { search: ['মাছ ভাজা', 'fried fish'], target: 'mach-bhaja.jpg' },
            { search: ['বাদাম ভাজা', 'fried peanut'], target: 'badam-bhaja.jpg' },
            { search: ['কালোজিরা'], target: 'kalojira.jpg' },
            { search: ['কচু শাখ', 'taro stem'], target: 'kochu-shak-bharta.jpg' },
            { search: ['শাক ভাজি', 'leafy vegetable'], target: 'shak-bhaji.jpg' },
            { search: ['আলু ভাজি', 'potato fry'], target: 'alu-bhaji.jpg' },
            { search: ['ডিম ভাজি', 'egg fry'], target: 'dim-bhaji.jpg' }
        ]
    },
    beverages: {
        folder: 'assets/images/food/beverages/',
        items: [
            { search: ['খেজুর চা', 'date tea'], target: 'special-khejur-cha.jpg' },
            { search: ['দুধ চা', 'milk tea'], target: 'dudh-cha.jpg' },
            { search: ['লাল চা', 'red tea', 'black tea'], target: 'lal-cha.jpg' },
            { search: ['কফি', 'coffee'], target: 'hand-coffee.jpg' }
        ]
    },
    sweets: {
        folder: 'assets/images/food/sweets/',
        items: [
            { search: ['মিষ্টি', 'sweets', 'variety'], target: 'bibhinno-mishti.jpg' },
            { search: ['খুরমা', 'khurma'], target: 'khurma.jpg' },
            { search: ['নিমকি', 'nimki'], target: 'nimki.jpg' },
            { search: ['জিলাপি', 'jilapi', 'jalebi'], target: 'jilapi.jpg' }
        ]
    }
};

const bannerMapping = [
    { search: ['banner', 'ব্যানার', 'hero'], target: 'assets/images/banners/hero-banner.jpg' },
    { search: ['restaurant', 'রেস্টুরেন্ট'], target: 'assets/images/banners/restaurant-banner.jpg' },
    { search: ['offer', 'অফার'], target: 'assets/images/banners/offer-banner-1.jpg' }
];

const logoMapping = [
    { search: ['logo', 'লোগো'], target: 'assets/images/logo/logo.png' },
    { search: ['white logo'], target: 'assets/images/logo/logo-white.png' },
    { search: ['favicon', 'icon'], target: 'assets/images/logo/favicon.ico' }
];

console.log('🚀 Image Organization Script Ready!');
console.log('📁 Ready to organize images from temp_images folder');
console.log('✅ Run this script after copying images to temp_images folder');

module.exports = { imageMapping, bannerMapping, logoMapping };
