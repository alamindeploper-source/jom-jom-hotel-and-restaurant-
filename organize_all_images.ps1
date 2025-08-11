# PowerShell Script to organize all images
Write-Host "Starting image organization process..." -ForegroundColor Green

# Function to copy and rename images
function Copy-FoodImage {
    param(
        [string]$SourcePath,
        [string]$DestPath
    )
    
    if (Test-Path $SourcePath) {
        Copy-Item $SourcePath $DestPath -Force
        Write-Host "Copied: $SourcePath -> $DestPath" -ForegroundColor Yellow
    } else {
        Write-Host "Not found: $SourcePath" -ForegroundColor Red
    }
}

# Create directories
$directories = @(
    "assets\images\food\breakfast",
    "assets\images\food\snacks", 
    "assets\images\food\main-course",
    "assets\images\food\beverages",
    "assets\images\food\sweets",
    "assets\images\logo",
    "assets\images\banners"
)

foreach ($dir in $directories) {
    if (!(Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force
        Write-Host "Created directory: $dir" -ForegroundColor Green
    }
}

# Copy breakfast images
Write-Host "`nCopying breakfast images..." -ForegroundColor Cyan
Copy-FoodImage "temp_images\সকালের নাস্তা\পরোটা.png" "assets\images\food\breakfast\parota.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\শাহী পরোটা.png" "assets\images\food\breakfast\shahi-parota.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\খিচুড়ি.png" "assets\images\food\breakfast\khichuri.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\সাদা ভাত.png" "assets\images\food\breakfast\sada-bhat.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\সিলাকলিজা.png" "assets\images\food\breakfast\sila-kolija.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\বুটের ডাল.png" "assets\images\food\breakfast\boot-dal.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\ভাজি.png" "assets\images\food\breakfast\bhaji.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\খাসির লটপটি.png" "assets\images\food\breakfast\khasir-lotpoti.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\রোল.png" "assets\images\food\breakfast\roll.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\স্যান্ডউইচ.png" "assets\images\food\breakfast\sandwich.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\সিংড়া.png" "assets\images\food\breakfast\singara.jpg"
Copy-FoodImage "temp_images\সকালের নাস্তা\সামুচা.png" "assets\images\food\breakfast\samucha.jpg"

# Copy snacks images
Write-Host "`nCopying snacks images..." -ForegroundColor Cyan
Copy-FoodImage "temp_images\বিকেলের নাস্তা\শাহী পরোটা.png" "assets\images\food\snacks\shahi-parota.jpg"
Copy-FoodImage "temp_images\বিকেলের নাস্তা\প্যাচ পরোটা.png" "assets\images\food\snacks\patch-parota.jpg"
Copy-FoodImage "temp_images\বিকেলের নাস্তা\টিস্যু পরোটা.png" "assets\images\food\snacks\tissue-parota.jpg"
Copy-FoodImage "temp_images\বিকেলের নাস্তা\আলু পরোটা.png" "assets\images\food\snacks\alu-parota.jpg"
Copy-FoodImage "temp_images\বিকেলের নাস্তা\ডিম মোগলাই.png" "assets\images\food\snacks\dim-moglai.jpg"
Copy-FoodImage "temp_images\বিকেলের নাস্তা\খাসির মোগলাই.png" "assets\images\food\snacks\khasir-moglai.jpg"
Copy-FoodImage "temp_images\বিকেলের নাস্তা\বাটার নান.png" "assets\images\food\snacks\butter-naan.jpg"
Copy-FoodImage "temp_images\বিকেলের নাস্তা\গ্রিল চিকেন শেয়ারার.png" "assets\images\food\snacks\grill-chicken-shayarer.jpg"
Copy-FoodImage "temp_images\বিকেলের নাস্তা\ফুল গ্রিল.png" "assets\images\food\snacks\full-grill.jpg"
Copy-FoodImage "temp_images\বিকেলের নাস্তা\চিকেন চাপ.png" "assets\images\food\snacks\chicken-chap.jpg"
Copy-FoodImage "temp_images\বিকেলের নাস্তা\খাসির হালিম.png" "assets\images\food\snacks\khasir-halim.jpg"

# Copy main course images
Write-Host "`nCopying main course images..." -ForegroundColor Cyan
Copy-FoodImage "temp_images\দুপুররাতের খাবার\সাদা ভাত.png" "assets\images\food\main-course\sada-bhat.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\চিকেন বিরিয়ানি.png" "assets\images\food\main-course\chicken-biryani.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\ছোট মাছ.png" "assets\images\food\main-course\choto-mach.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\গচি মাছ.png" "assets\images\food\main-course\gochi-mach.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\রুই মাছ.png" "assets\images\food\main-course\rui-mach.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\চিংড়ি মাছ.png" "assets\images\food\main-course\chingri-mach.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\হাঁসের মাংস.png" "assets\images\food\main-course\hanser-mangso.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\হাঁসের কালো ভুনা.png" "assets\images\food\main-course\hanser-kalo-bhuna.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\করলা ভাজি.png" "assets\images\food\main-course\korola-bhaji.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\বেগুন ভাজি.png" "assets\images\food\main-course\begun-bhaji.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\মিশ্র সবজি.png" "assets\images\food\main-course\mishro-sobji.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\ডাল.png" "assets\images\food\main-course\dal.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\আলু ভর্তা.png" "assets\images\food\main-course\alu-bharta.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\মাছ ভাজা.png" "assets\images\food\main-course\mach-bhaja.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\বাদাম ভাজা.png" "assets\images\food\main-course\badam-bhaja.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\কালোজিরা.png" "assets\images\food\main-course\kalojira.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\কচু শাক ভর্তা.png" "assets\images\food\main-course\kochu-shak-bharta.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\শাক ভাজি.png" "assets\images\food\main-course\shak-bhaji.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\আলু ভাজি.png" "assets\images\food\main-course\alu-bhaji.jpg"
Copy-FoodImage "temp_images\দুপুররাতের খাবার\ডিম ভাজি.png" "assets\images\food\main-course\dim-bhaji.jpg"

# Copy beverages images
Write-Host "`nCopying beverages images..." -ForegroundColor Cyan
Copy-FoodImage "temp_images\চা  কফি\স্পেশাল খেজুর চা.png" "assets\images\food\beverages\special-khejur-cha.jpg"
Copy-FoodImage "temp_images\চা  কফি\দুধ চা.png" "assets\images\food\beverages\dudh-cha.jpg"
Copy-FoodImage "temp_images\চা  কফি\লাল চা.png" "assets\images\food\beverages\lal-cha.jpg"
Copy-FoodImage "temp_images\চা  কফি\হ্যান্ড কফি.png" "assets\images\food\beverages\hand-coffee.jpg"

# Copy sweets images
Write-Host "`nCopying sweets images..." -ForegroundColor Cyan
Copy-FoodImage "temp_images\বিভিন্ন ধরনের মিষ্টি\বিভিন্ন ধরনের মিষ্টি.png" "assets\images\food\sweets\bibhinno-mishti.jpg"
Copy-FoodImage "temp_images\বিভিন্ন ধরনের মিষ্টি\খুরমা.png" "assets\images\food\sweets\khurma.jpg"
Copy-FoodImage "temp_images\বিভিন্ন ধরনের মিষ্টি\নিমকি.png" "assets\images\food\sweets\nimki.jpg"
Copy-FoodImage "temp_images\বিভিন্ন ধরনের মিষ্টি\জিলাপি.png" "assets\images\food\sweets\jilapi.jpg"

# Copy logo and banner
Write-Host "`nCopying logo and banner..." -ForegroundColor Cyan
Copy-FoodImage "temp_images\Logo\logo.png" "assets\images\logo\logo.png"
Copy-FoodImage "temp_images\Logo\logo.png" "assets\images\logo\logo-white.png"
Copy-FoodImage "temp_images\bannar\bannar.png" "assets\images\banners\hero-banner.jpg"

# Create category images
Write-Host "`nCreating category images..." -ForegroundColor Cyan
Copy-FoodImage "assets\images\food\breakfast\parota.jpg" "assets\images\food\breakfast\category-breakfast.jpg"
Copy-FoodImage "assets\images\food\snacks\shahi-parota.jpg" "assets\images\food\snacks\category-snacks.jpg"
Copy-FoodImage "assets\images\food\main-course\chicken-biryani.jpg" "assets\images\food\main-course\category-main-course.jpg"
Copy-FoodImage "assets\images\food\beverages\special-khejur-cha.jpg" "assets\images\food\beverages\category-beverages.jpg"
Copy-FoodImage "assets\images\food\sweets\bibhinno-mishti.jpg" "assets\images\food\sweets\category-sweets.jpg"

Write-Host "`nImage organization completed successfully!" -ForegroundColor Green
Write-Host "Website is now ready with all images!" -ForegroundColor Yellow
Write-Host "You can now open index.html to see your restaurant website!" -ForegroundColor Magenta
