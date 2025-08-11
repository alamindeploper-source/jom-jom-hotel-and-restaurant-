@echo off
echo Starting image copy process...

REM Create directories if not exist
if not exist "assets\images\food\breakfast" mkdir "assets\images\food\breakfast"
if not exist "assets\images\food\snacks" mkdir "assets\images\food\snacks"
if not exist "assets\images\food\main-course" mkdir "assets\images\food\main-course"
if not exist "assets\images\food\beverages" mkdir "assets\images\food\beverages"
if not exist "assets\images\food\sweets" mkdir "assets\images\food\sweets"
if not exist "assets\images\logo" mkdir "assets\images\logo"
if not exist "assets\images\banners" mkdir "assets\images\banners"

REM Copy breakfast images
echo Copying breakfast images...
copy "temp_images\সকালের নাস্তা\পরোটা.png" "assets\images\food\breakfast\parota.jpg" > nul
copy "temp_images\সকালের নাস্তা\শাহী পরোটা.png" "assets\images\food\breakfast\shahi-parota.jpg" > nul
copy "temp_images\সকালের নাস্তা\খিচুড়ি.png" "assets\images\food\breakfast\khichuri.jpg" > nul
copy "temp_images\সকালের নাস্তা\সাদা ভাত.png" "assets\images\food\breakfast\sada-bhat.jpg" > nul
copy "temp_images\সকালের নাস্তা\সিলাকলিজা.png" "assets\images\food\breakfast\sila-kolija.jpg" > nul
copy "temp_images\সকালের নাস্তা\বুটের ডাল.png" "assets\images\food\breakfast\boot-dal.jpg" > nul
copy "temp_images\সকালের নাস্তা\ভাজি.png" "assets\images\food\breakfast\bhaji.jpg" > nul
copy "temp_images\সকালের নাস্তা\খাসির লটপটি.png" "assets\images\food\breakfast\khasir-lotpoti.jpg" > nul
copy "temp_images\সকালের নাস্তা\রোল.png" "assets\images\food\breakfast\roll.jpg" > nul
copy "temp_images\সকালের নাস্তা\স্যান্ডউইচ.png" "assets\images\food\breakfast\sandwich.jpg" > nul
copy "temp_images\সকালের নাস্তা\সিংড়া.png" "assets\images\food\breakfast\singara.jpg" > nul
copy "temp_images\সকালের নাস্তা\সামুচা.png" "assets\images\food\breakfast\samucha.jpg" > nul

REM Copy snacks images
echo Copying snacks images...
copy "temp_images\বিকেলের নাস্তা\শাহী পরোটা.png" "assets\images\food\snacks\shahi-parota.jpg" > nul
copy "temp_images\বিকেলের নাস্তা\প্যাচ পরোটা.png" "assets\images\food\snacks\patch-parota.jpg" > nul
copy "temp_images\বিকেলের নাস্তা\টিস্যু পরোটা.png" "assets\images\food\snacks\tissue-parota.jpg" > nul
copy "temp_images\বিকেলের নাস্তা\আলু পরোটা.png" "assets\images\food\snacks\alu-parota.jpg" > nul
copy "temp_images\বিকেলের নাস্তা\ডিম মোগলাই.png" "assets\images\food\snacks\dim-moglai.jpg" > nul
copy "temp_images\বিকেলের নাস্তা\খাসির মোগলাই.png" "assets\images\food\snacks\khasir-moglai.jpg" > nul
copy "temp_images\বিকেলের নাস্তা\বাটার নান.png" "assets\images\food\snacks\butter-naan.jpg" > nul
copy "temp_images\বিকেলের নাস্তা\গ্রিল চিকেন শেয়ারার.png" "assets\images\food\snacks\grill-chicken-shayarer.jpg" > nul
copy "temp_images\বিকেলের নাস্তা\ফুল গ্রিল.png" "assets\images\food\snacks\full-grill.jpg" > nul
copy "temp_images\বিকেলের নাস্তা\চিকেন চাপ.png" "assets\images\food\snacks\chicken-chap.jpg" > nul
copy "temp_images\বিকেলের নাস্তা\খাসির হালিম.png" "assets\images\food\snacks\khasir-halim.jpg" > nul

REM Copy main course images
echo Copying main course images...
copy "temp_images\দুপুররাতের খাবার\সাদা ভাত.png" "assets\images\food\main-course\sada-bhat.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\চিকেন বিরিয়ানি.png" "assets\images\food\main-course\chicken-biryani.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\ছোট মাছ.png" "assets\images\food\main-course\choto-mach.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\গচি মাছ.png" "assets\images\food\main-course\gochi-mach.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\রুই মাছ.png" "assets\images\food\main-course\rui-mach.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\চিংড়ি মাছ.png" "assets\images\food\main-course\chingri-mach.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\হাঁসের মাংস.png" "assets\images\food\main-course\hanser-mangso.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\হাঁসের কালো ভুনা.png" "assets\images\food\main-course\hanser-kalo-bhuna.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\করলা ভাজি.png" "assets\images\food\main-course\korola-bhaji.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\বেগুন ভাজি.png" "assets\images\food\main-course\begun-bhaji.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\মিশ্র সবজি.png" "assets\images\food\main-course\mishro-sobji.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\ডাল.png" "assets\images\food\main-course\dal.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\আলু ভর্তা.png" "assets\images\food\main-course\alu-bharta.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\মাছ ভাজা.png" "assets\images\food\main-course\mach-bhaja.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\বাদাম ভাজা.png" "assets\images\food\main-course\badam-bhaja.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\কালোজিরা.png" "assets\images\food\main-course\kalojira.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\কচু শাক ভর্তা.png" "assets\images\food\main-course\kochu-shak-bharta.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\শাক ভাজি.png" "assets\images\food\main-course\shak-bhaji.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\আলু ভাজি.png" "assets\images\food\main-course\alu-bhaji.jpg" > nul
copy "temp_images\দুপুররাতের খাবার\ডিম ভাজি.png" "assets\images\food\main-course\dim-bhaji.jpg" > nul

REM Copy beverages images
echo Copying beverages images...
copy "temp_images\চা  কফি\স্পেশাল খেজুর চা.png" "assets\images\food\beverages\special-khejur-cha.jpg" > nul
copy "temp_images\চা  কফি\দুধ চা.png" "assets\images\food\beverages\dudh-cha.jpg" > nul
copy "temp_images\চা  কফি\লাল চা.png" "assets\images\food\beverages\lal-cha.jpg" > nul
copy "temp_images\চা  কফি\হ্যান্ড কফি.png" "assets\images\food\beverages\hand-coffee.jpg" > nul

REM Copy sweets images
echo Copying sweets images...
copy "temp_images\বিভিন্ন ধরনের মিষ্টি\বিভিন্ন ধরনের মিষ্টি.png" "assets\images\food\sweets\bibhinno-mishti.jpg" > nul
copy "temp_images\বিভিন্ন ধরনের মিষ্টি\খুরমা.png" "assets\images\food\sweets\khurma.jpg" > nul
copy "temp_images\বিভিন্ন ধরনের মিষ্টি\নিমকি.png" "assets\images\food\sweets\nimki.jpg" > nul
copy "temp_images\বিভিন্ন ধরনের মিষ্টি\জিলাপি.png" "assets\images\food\sweets\jilapi.jpg" > nul

REM Copy logo and banner
echo Copying logo and banner...
copy "temp_images\Logo\logo.png" "assets\images\logo\logo.png" > nul
copy "temp_images\Logo\logo.png" "assets\images\logo\logo-white.png" > nul
copy "temp_images\bannar\bannar.png" "assets\images\banners\hero-banner.jpg" > nul

REM Create category images from first item of each category
copy "assets\images\food\breakfast\parota.jpg" "assets\images\food\breakfast\category-breakfast.jpg" > nul
copy "assets\images\food\snacks\shahi-parota.jpg" "assets\images\food\snacks\category-snacks.jpg" > nul
copy "assets\images\food\main-course\chicken-biryani.jpg" "assets\images\food\main-course\category-main-course.jpg" > nul
copy "assets\images\food\beverages\special-khejur-cha.jpg" "assets\images\food\beverages\category-beverages.jpg" > nul
copy "assets\images\food\sweets\bibhinno-mishti.jpg" "assets\images\food\sweets\category-sweets.jpg" > nul

echo All images copied successfully!
echo Website is now ready with all images!
pause
