@echo off
chcp 65001 > nul
echo ইমেজ কপি প্রসেস শুরু হচ্ছে...

REM Create all directories first
mkdir "assets\images\food\breakfast" 2>nul
mkdir "assets\images\food\snacks" 2>nul
mkdir "assets\images\food\main-course" 2>nul
mkdir "assets\images\food\beverages" 2>nul
mkdir "assets\images\food\sweets" 2>nul
mkdir "assets\images\logo" 2>nul
mkdir "assets\images\banners" 2>nul

REM Copy all breakfast images
echo সকালের নাস্তা কপি করা হচ্ছে...
for %%f in ("temp_images\সকালের নাস্তা\*.png") do (
    echo Processing: %%~nxf
)

copy "temp_images\সকালের নাস্তা\পরোটা.png" "assets\images\food\breakfast\parota.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\শাহী পরোটা.png" "assets\images\food\breakfast\shahi-parota.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\খিচুড়ি.png" "assets\images\food\breakfast\khichuri.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\সাদা ভাত.png" "assets\images\food\breakfast\sada-bhat.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\সিলাকলিজা.png" "assets\images\food\breakfast\sila-kolija.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\বুটের ডাল.png" "assets\images\food\breakfast\boot-dal.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\ভাজি.png" "assets\images\food\breakfast\bhaji.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\খাসির লটপটি.png" "assets\images\food\breakfast\khasir-lotpoti.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\রোল.png" "assets\images\food\breakfast\roll.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\স্যান্ডউইচ.png" "assets\images\food\breakfast\sandwich.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\সিংড়া.png" "assets\images\food\breakfast\singara.jpg" 2>nul
copy "temp_images\সকালের নাস্তা\সামুচা.png" "assets\images\food\breakfast\samucha.jpg" 2>nul

echo বিকেলের নাস্তা কপি করা হচ্ছে...
copy "temp_images\বিকেলের নাস্তা\শাহী পরোটা.png" "assets\images\food\snacks\shahi-parota.jpg" 2>nul
copy "temp_images\বিকেলের নাস্তা\প্যাচ পরোটা.png" "assets\images\food\snacks\patch-parota.jpg" 2>nul
copy "temp_images\বিকেলের নাস্তা\টিস্যু পরোটা.png" "assets\images\food\snacks\tissue-parota.jpg" 2>nul
copy "temp_images\বিকেলের নাস্তা\আলু পরোটা.png" "assets\images\food\snacks\alu-parota.jpg" 2>nul
copy "temp_images\বিকেলের নাস্তা\ডিম মোগলাই.png" "assets\images\food\snacks\dim-moglai.jpg" 2>nul
copy "temp_images\বিকেলের নাস্তা\খাসির মোগলাই.png" "assets\images\food\snacks\khasir-moglai.jpg" 2>nul
copy "temp_images\বিকেলের নাস্তা\বাটার নান.png" "assets\images\food\snacks\butter-naan.jpg" 2>nul
copy "temp_images\বিকেলের নাস্তা\গ্রিল চিকেন শেয়ারার.png" "assets\images\food\snacks\grill-chicken-shayarer.jpg" 2>nul
copy "temp_images\বিকেলের নাস্তা\ফুল গ্রিল.png" "assets\images\food\snacks\full-grill.jpg" 2>nul
copy "temp_images\বিকেলের নাস্তা\চিকেন চাপ.png" "assets\images\food\snacks\chicken-chap.jpg" 2>nul
copy "temp_images\বিকেলের নাস্তা\খাসির হালিম.png" "assets\images\food\snacks\khasir-halim.jpg" 2>nul

echo দুপুর/রাতের খাবার কপি করা হচ্ছে...
copy "temp_images\দুপুররাতের খাবার\সাদা ভাত.png" "assets\images\food\main-course\sada-bhat.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\চিকেন বিরিয়ানি.png" "assets\images\food\main-course\chicken-biryani.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\ছোট মাছ.png" "assets\images\food\main-course\choto-mach.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\গচি মাছ.png" "assets\images\food\main-course\gochi-mach.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\রুই মাছ.png" "assets\images\food\main-course\rui-mach.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\চিংড়ি মাছ.png" "assets\images\food\main-course\chingri-mach.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\হাঁসের মাংস.png" "assets\images\food\main-course\hanser-mangso.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\হাঁসের কালো ভুনা.png" "assets\images\food\main-course\hanser-kalo-bhuna.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\করলা ভাজি.png" "assets\images\food\main-course\korola-bhaji.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\বেগুন ভাজি.png" "assets\images\food\main-course\begun-bhaji.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\মিশ্র সবজি.png" "assets\images\food\main-course\mishro-sobji.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\ডাল.png" "assets\images\food\main-course\dal.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\আলু ভর্তা.png" "assets\images\food\main-course\alu-bharta.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\মাছ ভাজা.png" "assets\images\food\main-course\mach-bhaja.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\বাদাম ভাজা.png" "assets\images\food\main-course\badam-bhaja.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\কালোজিরা.png" "assets\images\food\main-course\kalojira.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\কচু শাক ভর্তা.png" "assets\images\food\main-course\kochu-shak-bharta.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\শাক ভাজি.png" "assets\images\food\main-course\shak-bhaji.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\আলু ভাজি.png" "assets\images\food\main-course\alu-bhaji.jpg" 2>nul
copy "temp_images\দুপুররাতের খাবার\ডিম ভাজি.png" "assets\images\food\main-course\dim-bhaji.jpg" 2>nul

echo চা/কফি কপি করা হচ্ছে...
copy "temp_images\চা  কফি\স্পেশাল খেজুর চা.png" "assets\images\food\beverages\special-khejur-cha.jpg" 2>nul
copy "temp_images\চা  কফি\দুধ চা.png" "assets\images\food\beverages\dudh-cha.jpg" 2>nul
copy "temp_images\চা  কফি\লাল চা.png" "assets\images\food\beverages\lal-cha.jpg" 2>nul
copy "temp_images\চা  কফি\হ্যান্ড কফি.png" "assets\images\food\beverages\hand-coffee.jpg" 2>nul

echo মিষ্টি কপি করা হচ্ছে...
copy "temp_images\বিভিন্ন ধরনের মিষ্টি\বিভিন্ন ধরনের মিষ্টি.png" "assets\images\food\sweets\bibhinno-mishti.jpg" 2>nul
copy "temp_images\বিভিন্ন ধরনের মিষ্টি\খুরমা.png" "assets\images\food\sweets\khurma.jpg" 2>nul
copy "temp_images\বিভিন্ন ধরনের মিষ্টি\নিমকি.png" "assets\images\food\sweets\nimki.jpg" 2>nul
copy "temp_images\বিভিন্ন ধরনের মিষ্টি\জিলাপি.png" "assets\images\food\sweets\jilapi.jpg" 2>nul

echo লোগো ও ব্যানার কপি করা হচ্ছে...
copy "temp_images\Logo\logo.png" "assets\images\logo\logo.png" 2>nul
copy "temp_images\Logo\logo.png" "assets\images\logo\logo-white.png" 2>nul
copy "temp_images\bannar\bannar.png" "assets\images\banners\hero-banner.jpg" 2>nul

echo ক্যাটাগরি ইমেজ তৈরি করা হচ্ছে...
copy "assets\images\food\breakfast\parota.jpg" "assets\images\food\breakfast\category-breakfast.jpg" 2>nul
copy "assets\images\food\snacks\shahi-parota.jpg" "assets\images\food\snacks\category-snacks.jpg" 2>nul
copy "assets\images\food\main-course\chicken-biryani.jpg" "assets\images\food\main-course\category-main-course.jpg" 2>nul
copy "assets\images\food\beverages\special-khejur-cha.jpg" "assets\images\food\beverages\category-beverages.jpg" 2>nul
copy "assets\images\food\sweets\bibhinno-mishti.jpg" "assets\images\food\sweets\category-sweets.jpg" 2>nul

echo.
echo ✅ সব ইমেজ সফলভাবে কপি হয়েছে!
echo 🎉 ওয়েবসাইট এখন সম্পূর্ণ প্রস্তুত!
echo 🌐 index.html ফাইল খুলে দেখুন!

pause
