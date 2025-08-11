// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger?.classList.remove('active');
    navMenu?.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Sample menu data
const menuData = {
    breakfast: [
        {
            id: 1,
            name: "পরোটা",
            description: "গরম তাজা পরোটা",
            price: 10,
            image: "assets/images/food/breakfast/parota.jpg"
        },
        {
            id: 2,
            name: "শাহী পরোটা",
            description: "বিশেষ শাহী পরোটা",
            price: 20,
            image: "assets/images/food/breakfast/shahi-parota.jpg"
        },
        {
            id: 3,
            name: "খিচুড়ি",
            description: "ডাল ভাত একসাথে রান্না",
            price: 50,
            image: "assets/images/food/breakfast/khichuri.jpg"
        },
        {
            id: 4,
            name: "সাদা ভাত",
            description: "গরম সাদা ভাত",
            price: 20,
            image: "assets/images/food/breakfast/sada-bhat.jpg"
        },
        {
            id: 5,
            name: "সিলা/কলিজা",
            description: "মসলাদার কলিজা ভুনা",
            price: 60,
            image: "assets/images/food/breakfast/sila-kolija.jpg"
        },
        {
            id: 6,
            name: "বুটের ডাল",
            description: "পুষ্টিকর বুটের ডাল",
            price: 10,
            image: "assets/images/food/breakfast/boot-dal.jpg"
        },
        {
            id: 7,
            name: "ভাজি",
            description: "মিশ্র সবজি ভাজি",
            price: 15,
            image: "assets/images/food/breakfast/bhaji.jpg"
        },
        {
            id: 8,
            name: "খাসির লটপটি",
            description: "বিশেষ খাসির লটপটি",
            price: 160,
            image: "assets/images/food/breakfast/khasir-lotpoti.jpg"
        },
        {
            id: 9,
            name: "রোল",
            description: "মজাদার রোল",
            price: 30,
            image: "assets/images/food/breakfast/roll.jpg"
        },
        {
            id: 10,
            name: "সেন্ডউইচ",
            description: "টাটকা সেন্ডউইচ",
            price: 30,
            image: "assets/images/food/breakfast/sandwich.jpg"
        },
        {
            id: 11,
            name: "সিংড়া",
            description: "ক্রিস্পি সিংড়া",
            price: 10,
            image: "assets/images/food/breakfast/singara.jpg"
        },
        {
            id: 12,
            name: "সামুচা",
            description: "মসলাদার সামুচা",
            price: 10,
            image: "assets/images/food/breakfast/samucha.jpg"
        }
    ],
    snacks: [
        {
            id: 13,
            name: "শাহী পরোটা",
            description: "বিশেষ শাহী পরোটা",
            price: 20,
            image: "assets/images/food/snacks/shahi-parota.jpg"
        },
        {
            id: 14,
            name: "প্যাচ পরোটা",
            description: "স্পেশাল প্যাচ পরোটা",
            price: 30,
            image: "assets/images/food/snacks/patch-parota.jpg"
        },
        {
            id: 15,
            name: "টিস্যু পরোটা",
            description: "পাতলা টিস্যু পরোটা",
            price: 30,
            image: "assets/images/food/snacks/tissue-parota.jpg"
        },
        {
            id: 16,
            name: "আলু পরোটা",
            description: "আলু ভর্তি পরোটা",
            price: 40,
            image: "assets/images/food/snacks/alu-parota.jpg"
        },
        {
            id: 17,
            name: "ডিম মোগলাই",
            description: "ডিম মোগলাই কারি",
            price: 60,
            image: "assets/images/food/snacks/dim-moglai.jpg"
        },
        {
            id: 18,
            name: "খাসির মোগলাই",
            description: "খাসির মোগলাই কারি",
            price: 80,
            image: "assets/images/food/snacks/khasir-moglai.jpg"
        },
        {
            id: 19,
            name: "বাটার নান",
            description: "মাখন দিয়ে তৈরি নান",
            price: 30,
            image: "assets/images/food/snacks/butter-naan.jpg"
        },
        {
            id: 20,
            name: "গ্রিল চিকেন শেয়ারার",
            description: "গ্রিল করা চিকেন শেয়ারার",
            price: 120,
            image: "assets/images/food/snacks/grill-chicken-shayarer.jpg"
        },
        {
            id: 21,
            name: "ফুল গ্রিল",
            description: "সম্পূর্ণ গ্রিল খাবার",
            price: 480,
            image: "assets/images/food/snacks/full-grill.jpg"
        },
        {
            id: 22,
            name: "চিকেন চাপ",
            description: "চিকেন চাপ কারি",
            price: 130,
            image: "assets/images/food/snacks/chicken-chap.jpg"
        },
        {
            id: 23,
            name: "খাসির হালিম",
            description: "ঐতিহ্যবাহী খাসির হালিম",
            price: 60,
            image: "assets/images/food/snacks/khasir-halim.jpg"
        }
    ],
    'main-course': [
        {
            id: 24,
            name: "সাদা ভাত",
            description: "গরম সাদা ভাত",
            price: 20,
            image: "assets/images/food/main-course/sada-bhat.jpg"
        },
        {
            id: 25,
            name: "চিকেন বিরিয়ানি",
            description: "বাসমতি চাল দিয়ে তৈরি চিকেন বিরিয়ানি",
            price: 170,
            image: "assets/images/food/main-course/chicken-biryani.jpg"
        },
        {
            id: 26,
            name: "ছোট মাছ",
            description: "ছোট মাছের ঝোল",
            price: 120,
            image: "assets/images/food/main-course/choto-mach.jpg"
        },
        {
            id: 27,
            name: "গচি মাছ",
            description: "গচি মাছের তরকারি",
            price: 180,
            image: "assets/images/food/main-course/gochi-mach.jpg"
        },
        {
            id: 28,
            name: "রুই মাছ",
            description: "রুই মাছের ঝোল",
            price: 80,
            image: "assets/images/food/main-course/rui-mach.jpg"
        },
        {
            id: 29,
            name: "চিংড়ি মাছ",
            description: "চিংড়ি মাছের তরকারি",
            price: 220,
            image: "assets/images/food/main-course/chingri-mach.jpg"
        },
        {
            id: 30,
            name: "হাঁসের মাংস",
            description: "হাঁসের মাংসের কারি",
            price: 160,
            image: "assets/images/food/main-course/hanser-mangso.jpg"
        },
        {
            id: 31,
            name: "হাঁসের কালো ভুনা",
            description: "হাঁসের কালো ভুনা",
            price: 200,
            image: "assets/images/food/main-course/hanser-kalo-bhuna.jpg"
        },
        {
            id: 32,
            name: "করলা ভাজি",
            description: "করলা ভাজি",
            price: 20,
            image: "assets/images/food/main-course/korola-bhaji.jpg"
        },
        {
            id: 33,
            name: "বেগুন ভাজি",
            description: "বেগুন ভাজি",
            price: 10,
            image: "assets/images/food/main-course/begun-bhaji.jpg"
        },
        {
            id: 34,
            name: "মিশ্র সবজি",
            description: "মিশ্র সবজি তরকারি",
            price: 20,
            image: "assets/images/food/main-course/mishro-sobji.jpg"
        },
        {
            id: 35,
            name: "ডাল",
            description: "মসুর ডাল",
            price: 10,
            image: "assets/images/food/main-course/dal.jpg"
        },
        {
            id: 36,
            name: "আলু ভর্তা",
            description: "আলু ভর্তা",
            price: 10,
            image: "assets/images/food/main-course/alu-bharta.jpg"
        },
        {
            id: 37,
            name: "মাছ ভাজা",
            description: "মাছ ভাজা",
            price: 10,
            image: "assets/images/food/main-course/mach-bhaja.jpg"
        },
        {
            id: 38,
            name: "বাদাম ভাজা",
            description: "বাদাম ভাজা",
            price: 10,
            image: "assets/images/food/main-course/badam-bhaja.jpg"
        },
        {
            id: 39,
            name: "কালোজিরা",
            description: "কালোজিরা ভর্তা",
            price: 10,
            image: "assets/images/food/main-course/kalojira.jpg"
        },
        {
            id: 40,
            name: "কচু শাখ ভর্তা",
            description: "কচু শাখ ভর্তা",
            price: 10,
            image: "assets/images/food/main-course/kochu-shak-bharta.jpg"
        },
        {
            id: 41,
            name: "শাক ভাজি",
            description: "শাক ভাজি",
            price: 10,
            image: "assets/images/food/main-course/shak-bhaji.jpg"
        },
        {
            id: 42,
            name: "আলু ভাজি",
            description: "আলু ভাজি",
            price: 10,
            image: "assets/images/food/main-course/alu-bhaji.jpg"
        },
        {
            id: 43,
            name: "ডিম ভাজি",
            description: "ডিম ভাজি",
            price: 25,
            image: "assets/images/food/main-course/dim-bhaji.jpg"
        }
    ],
    beverages: [
        {
            id: 44,
            name: "স্পেশাল খেজুর চা",
            description: "বিশেষ খেজুর চা",
            price: 20,
            image: "assets/images/food/beverages/special-khejur-cha.jpg"
        },
        {
            id: 45,
            name: "দুধ চা",
            description: "দুধ দিয়ে তৈরি চা",
            price: 10,
            image: "assets/images/food/beverages/dudh-cha.jpg"
        },
        {
            id: 46,
            name: "লাল চা",
            description: "সাধারণ লাল চা",
            price: 10,
            image: "assets/images/food/beverages/lal-cha.jpg"
        },
        {
            id: 47,
            name: "হ্যান্ড কফি",
            description: "হাতে তৈরি কফি",
            price: 50,
            image: "assets/images/food/beverages/hand-coffee.jpg"
        }
    ],
    sweets: [
        {
            id: 48,
            name: "বিভিন্ন ধরনের মিষ্টি",
            description: "বিভিন্ন ধরনের ঐতিহ্যবাহী মিষ্টি",
            price: 450,
            image: "assets/images/food/sweets/bibhinno-mishti.jpg"
        },
        {
            id: 49,
            name: "খুরমা",
            description: "মজাদার খুরমা",
            price: 120,
            image: "assets/images/food/sweets/khurma.jpg"
        },
        {
            id: 50,
            name: "নিমকি",
            description: "ক্রিস্পি নিমকি",
            price: 220,
            image: "assets/images/food/sweets/nimki.jpg"
        },
        {
            id: 51,
            name: "জিলাপি",
            description: "মিষ্টি জিলাপি",
            price: 150,
            image: "assets/images/food/sweets/jilapi.jpg"
        }
    ]
};

// Open category page
function openCategory(category) {
    // Create category page HTML
    const categoryItems = menuData[category] || [];
    const categoryNames = {
        breakfast: 'সকালের নাস্তা',
        snacks: 'বিকালের নাস্তা',
        'main-course': 'দুপুর/রাতের খাবার',
        beverages: 'চা / কফি',
        sweets: 'বিভিন্ন ধরনের মিষ্টি'
    };

    const categoryPageHTML = `
        <div class="category-page" style="background:linear-gradient(135deg,#fffbe6 0%,#f8fafc 100%);min-height:100vh;">
            <div class="container">
                <a href="index.html" class="back-btn">
                    <i class="fas fa-arrow-left"></i> ফিরে যান
                </a>
                <div class="category-header" style="text-align:center;margin-bottom:2.2rem;max-width:520px;margin-left:auto;margin-right:auto;padding:2.2rem 1.2rem 1.2rem 1.2rem;border-radius:28px;border:3px solid #FFD700;box-shadow:0 8px 32px #d4af3733,0 1px 8px #fffbe6;position:relative;background:rgba(255,255,255,0.98);">
                    <div style="display:flex;justify-content:center;align-items:center;margin-top:0.7rem;">
                        <span style="display:inline-block;padding:0.45em 1.5em;font-size:1.25rem;font-family:'Noto Serif Bengali',serif;font-weight:700;color:#fff;background:linear-gradient(90deg,#FFD700,#d4af37,#8B5A05);border-radius:18px;box-shadow:0 2px 12px #d4af37;letter-spacing:1.5px;text-shadow:0 1px 8px #d4af3722;">${categoryNames[category]}</span>
                    </div>
                    <div style="font-family:'Merriweather',serif;font-size:1.22rem;color:#8B5A05;font-weight:600;margin-top:1.1rem;letter-spacing:0.7px;text-shadow:0 1px 8px #d4af3722;">আমাদের বিশেষ খাবার সমূহ</div>
                    <div style="position:absolute;top:-18px;right:-18px;width:48px;height:48px;background:radial-gradient(circle,#FFD700 60%,#fffbe6 100%);border-radius:50%;box-shadow:0 2px 12px #d4af37;display:flex;align-items:center;justify-content:center;">
                        <i class="fas fa-crown" style="color:#8B5A05;font-size:2rem;text-shadow:0 2px 8px #d4af37;"></i>
                    </div>
                </div>
                <div class="items-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:2rem;justify-content:center;">
                    ${categoryItems.map(item => `
                        <div class="item-card" style="background:rgba(255,255,255,0.98);border-radius:18px;box-shadow:0 6px 24px #d4af3722,0 1px 8px #fffbe6;padding:1.5rem 1rem;display:flex;flex-direction:column;align-items:center;transition:transform 0.2s,box-shadow 0.2s;cursor:pointer;animation:fadeInCard 0.7s;position:relative;">
                            <div class="item-image" style="width:110px;height:110px;overflow:hidden;border-radius:14px;box-shadow:0 4px 16px #d4af3733,0 0px 0px #fff; margin-bottom:1.1rem; border:2px solid #d4af3733; background:linear-gradient(135deg,#fffbe6 0%,#f8fafc 100%);">
                                <img src="${item.image}" alt="${item.name}" onerror="this.src='assets/images/placeholder.svg'" style="width:100%;height:100%;object-fit:cover;">
                            </div>
                            <div class="item-details" style="text-align:center;">
                                <h3 style="font-family:'Noto Serif Bengali',serif;font-size:1.25rem;color:#d4af37;font-weight:700;margin-bottom:0.4rem;letter-spacing:1px;text-shadow:0 1px 8px #d4af3722;">${item.name}</h3>
                                <p style="font-family:'Merriweather',serif;font-size:1.05rem;color:#8B5A05;margin-bottom:0.3rem;">${item.description}</p>
                                <div style="font-family:'Poppins',sans-serif;font-size:1.08rem;color:#388e3c;font-weight:600;">৳${item.price}</div>
                                <button class="order-btn" onclick="openOrderModal('${item.name}', ${item.price})" style="margin-top:0.7rem;padding:0.5em 1.2em;font-size:1rem;font-family:'Poppins',sans-serif;font-weight:600;color:#fff;background:linear-gradient(90deg,#FFD700,#d4af37,#8B5A05);border:none;border-radius:12px;box-shadow:0 2px 8px #d4af37;cursor:pointer;transition:background 0.2s;">অর্ডার করুন</button>
                            </div>
                            <div style="position:absolute;top:12px;right:12px;width:32px;height:32px;background:radial-gradient(circle,#FFD700 60%,#fffbe6 100%);border-radius:50%;box-shadow:0 2px 8px #d4af37;display:flex;align-items:center;justify-content:center;">
                                <i class="fas fa-star" style="color:#8B5A05;font-size:1.2rem;text-shadow:0 2px 8px #d4af37;"></i>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    // Store current page content
    if (!document.body.dataset.originalContent) {
        document.body.dataset.originalContent = document.body.innerHTML;
    }

    // Replace page content
    document.body.innerHTML = categoryPageHTML;
    
    // Re-attach event listeners
    attachEventListeners();
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Order Modal Functions
function openOrderModal(itemName, price) {
    const modal = document.getElementById('orderModal');
    const itemNameInput = document.getElementById('itemName');
    const quantityInput = document.getElementById('quantity');
    const totalPriceInput = document.getElementById('totalPrice');

    itemNameInput.value = itemName;
    quantityInput.value = 1;
    totalPriceInput.value = `৳${price}`;
    
    // Store price for calculation
    quantityInput.dataset.price = price;
    
    modal.style.display = 'block';
    
    // Add quantity change event listener
    quantityInput.addEventListener('input', updateTotalPrice);
}

function updateTotalPrice() {
    const quantityInput = document.getElementById('quantity');
    const totalPriceInput = document.getElementById('totalPrice');
    const price = parseInt(quantityInput.dataset.price);
    const quantity = parseInt(quantityInput.value) || 1;
    
    totalPriceInput.value = `৳${price * quantity}`;
}

function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    modal.style.display = 'none';
    
    // Reset form
    document.getElementById('orderForm').reset();
}

// Attach event listeners
function attachEventListeners() {
    // Modal close button
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeOrderModal);
    }

    // Click outside modal to close
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('orderModal');
        if (event.target === modal) {
            closeOrderModal();
        }
    });

    // Order form submission
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', handleOrderSubmission);
    }
}

// Handle order submission
function handleOrderSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const orderData = {
        itemName: formData.get('itemName'),
        quantity: formData.get('quantity'),
        customerName: formData.get('customerName'),
        location: formData.get('location'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        totalPrice: formData.get('totalPrice'),
        orderDate: new Date().toISOString(),
        status: 'pending'
    };

    // Store order in localStorage (for demo purposes)
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orderData.id = Date.now();
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Show success message
    showSuccessMessage('আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।');
    
    // Close modal
    closeOrderModal();
}

// Show success message
function showSuccessMessage(message) {
    // Create success message element
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.display = 'block';
    successDiv.style.position = 'fixed';
    successDiv.style.top = '100px';
    successDiv.style.left = '50%';
    successDiv.style.transform = 'translateX(-50%)';
    successDiv.style.zIndex = '3000';
    successDiv.style.maxWidth = '400px';
    successDiv.style.width = '90%';
    successDiv.textContent = message;

    document.body.appendChild(successDiv);

    // Remove after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    attachEventListeners();
    
    // Add header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 107, 53, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #ff6b35, #f7931e)';
            header.style.backdropFilter = 'none';
        }
    });
});

// Global function to go back to main page
function goBack() {
    if (document.body.dataset.originalContent) {
        document.body.innerHTML = document.body.dataset.originalContent;
        delete document.body.dataset.originalContent;
        
        // Re-initialize
        document.addEventListener('DOMContentLoaded', function() {
            attachEventListeners();
        });
        
        // Trigger DOMContentLoaded manually
        const event = new Event('DOMContentLoaded');
        document.dispatchEvent(event);
        
        window.scrollTo(0, 0);
    } else {
        window.location.href = 'index.html';
    }
}

// Export functions for global access
window.openCategory = openCategory;
window.openOrderModal = openOrderModal;
window.closeOrderModal = closeOrderModal;
window.goBack = goBack;
