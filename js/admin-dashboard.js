// Admin Dashboard Functionality

// Sample menu data (same as main site)
let menuData = {
    breakfast: [
        { id: 1, name: "পরোটা", description: "গরম তাজা পরোটা", price: 10, image: "assets/images/food/breakfast/parota.jpg" },
        { id: 2, name: "শাহী পরোটা", description: "বিশেষ শাহী পরোটা", price: 20, image: "assets/images/food/breakfast/shahi-parota.jpg" },
        { id: 3, name: "খিচুড়ি", description: "ডাল ভাত একসাথে রান্না", price: 50, image: "assets/images/food/breakfast/khichuri.jpg" },
        { id: 4, name: "সাদা ভাত", description: "গরম সাদা ভাত", price: 20, image: "assets/images/food/breakfast/sada-bhat.jpg" },
        { id: 5, name: "সিলা/কলিজা", description: "মসলাদার কলিজা ভুনা", price: 60, image: "assets/images/food/breakfast/sila-kolija.jpg" },
        { id: 6, name: "বুটের ডাল", description: "পুষ্টিকর বুটের ডাল", price: 10, image: "assets/images/food/breakfast/boot-dal.jpg" },
        { id: 7, name: "ভাজি", description: "মিশ্র সবজি ভাজি", price: 15, image: "assets/images/food/breakfast/bhaji.jpg" },
        { id: 8, name: "খাসির লটপটি", description: "বিশেষ খাসির লটপটি", price: 160, image: "assets/images/food/breakfast/khasir-lotpoti.jpg" },
        { id: 9, name: "রোল", description: "মজাদার রোল", price: 30, image: "assets/images/food/breakfast/roll.jpg" },
        { id: 10, name: "সেন্ডউইচ", description: "টাটকা সেন্ডউইচ", price: 30, image: "assets/images/food/breakfast/sandwich.jpg" },
        { id: 11, name: "সিংড়া", description: "ক্রিস্পি সিংড়া", price: 10, image: "assets/images/food/breakfast/singara.jpg" },
        { id: 12, name: "সামুচা", description: "মসলাদার সামুচা", price: 10, image: "assets/images/food/breakfast/samucha.jpg" }
    ],
    snacks: [
        { id: 13, name: "শাহী পরোটা", description: "বিশেষ শাহী পরোটা", price: 20, image: "assets/images/food/snacks/shahi-parota.jpg" },
        { id: 14, name: "প্যাচ পরোটা", description: "স্পেশাল প্যাচ পরোটা", price: 30, image: "assets/images/food/snacks/patch-parota.jpg" },
        { id: 15, name: "টিস্যু পরোটা", description: "পাতলা টিস্যু পরোটা", price: 30, image: "assets/images/food/snacks/tissue-parota.jpg" },
        { id: 16, name: "আলু পরোটা", description: "আলু ভর্তি পরোটা", price: 40, image: "assets/images/food/snacks/alu-parota.jpg" },
        { id: 17, name: "ডিম মোগলাই", description: "ডিম মোগলাই কারি", price: 60, image: "assets/images/food/snacks/dim-moglai.jpg" },
        { id: 18, name: "খাসির মোগলাই", description: "খাসির মোগলাই কারি", price: 80, image: "assets/images/food/snacks/khasir-moglai.jpg" },
        { id: 19, name: "বাটার নান", description: "মাখন দিয়ে তৈরি নান", price: 30, image: "assets/images/food/snacks/butter-naan.jpg" },
        { id: 20, name: "গ্রিল চিকেন শেয়ারার", description: "গ্রিল করা চিকেন শেয়ারার", price: 120, image: "assets/images/food/snacks/grill-chicken-shayarer.jpg" },
        { id: 21, name: "ফুল গ্রিল", description: "সম্পূর্ণ গ্রিল খাবার", price: 480, image: "assets/images/food/snacks/full-grill.jpg" },
        { id: 22, name: "চিকেন চাপ", description: "চিকেন চাপ কারি", price: 130, image: "assets/images/food/snacks/chicken-chap.jpg" },
        { id: 23, name: "খাসির হালিম", description: "ঐতিহ্যবাহী খাসির হালিম", price: 60, image: "assets/images/food/snacks/khasir-halim.jpg" }
    ],
    'main-course': [
        { id: 24, name: "সাদা ভাত", description: "গরম সাদা ভাত", price: 20, image: "assets/images/food/main-course/sada-bhat.jpg" },
        { id: 25, name: "চিকেন বিরিয়ানি", description: "বাসমতি চাল দিয়ে তৈরি চিকেন বিরিয়ানি", price: 170, image: "assets/images/food/main-course/chicken-biryani.jpg" },
        { id: 26, name: "ছোট মাছ", description: "ছোট মাছের ঝোল", price: 120, image: "assets/images/food/main-course/choto-mach.jpg" },
        { id: 27, name: "গচি মাছ", description: "গচি মাছের তরকারি", price: 180, image: "assets/images/food/main-course/gochi-mach.jpg" },
        { id: 28, name: "রুই মাছ", description: "রুই মাছের ঝোল", price: 80, image: "assets/images/food/main-course/rui-mach.jpg" },
        { id: 29, name: "চিংড়ি মাছ", description: "চিংড়ি মাছের তরকারি", price: 220, image: "assets/images/food/main-course/chingri-mach.jpg" },
        { id: 30, name: "হাঁসের মাংস", description: "হাঁসের মাংসের কারি", price: 160, image: "assets/images/food/main-course/hanser-mangso.jpg" },
        { id: 31, name: "হাঁসের কালো ভুনা", description: "হাঁসের কালো ভুনা", price: 200, image: "assets/images/food/main-course/hanser-kalo-bhuna.jpg" },
        { id: 32, name: "করলা ভাজি", description: "করলা ভাজি", price: 20, image: "assets/images/food/main-course/korola-bhaji.jpg" },
        { id: 33, name: "বেগুন ভাজি", description: "বেগুন ভাজি", price: 10, image: "assets/images/food/main-course/begun-bhaji.jpg" },
        { id: 34, name: "মিশ্র সবজি", description: "মিশ্র সবজি তরকারি", price: 20, image: "assets/images/food/main-course/mishro-sobji.jpg" },
        { id: 35, name: "ডাল", description: "মসুর ডাল", price: 10, image: "assets/images/food/main-course/dal.jpg" },
        { id: 36, name: "আলু ভর্তা", description: "আলু ভর্তা", price: 10, image: "assets/images/food/main-course/alu-bharta.jpg" },
        { id: 37, name: "মাছ ভাজা", description: "মাছ ভাজা", price: 10, image: "assets/images/food/main-course/mach-bhaja.jpg" },
        { id: 38, name: "বাদাম ভাজা", description: "বাদাম ভাজা", price: 10, image: "assets/images/food/main-course/badam-bhaja.jpg" },
        { id: 39, name: "কালোজিরা", description: "কালোজিরা ভর্তা", price: 10, image: "assets/images/food/main-course/kalojira.jpg" },
        { id: 40, name: "কচু শাখ ভর্তা", description: "কচু শাখ ভর্তা", price: 10, image: "assets/images/food/main-course/kochu-shak-bharta.jpg" },
        { id: 41, name: "শাক ভাজি", description: "শাক ভাজি", price: 10, image: "assets/images/food/main-course/shak-bhaji.jpg" },
        { id: 42, name: "আলু ভাজি", description: "আলু ভাজি", price: 10, image: "assets/images/food/main-course/alu-bhaji.jpg" },
        { id: 43, name: "ডিম ভাজি", description: "ডিম ভাজি", price: 25, image: "assets/images/food/main-course/dim-bhaji.jpg" }
    ],
    beverages: [
        { id: 44, name: "স্পেশাল খেজুর চা", description: "বিশেষ খেজুর চা", price: 20, image: "assets/images/food/beverages/special-khejur-cha.jpg" },
        { id: 45, name: "দুধ চা", description: "দুধ দিয়ে তৈরি চা", price: 10, image: "assets/images/food/beverages/dudh-cha.jpg" },
        { id: 46, name: "লাল চা", description: "সাধারণ লাল চা", price: 10, image: "assets/images/food/beverages/lal-cha.jpg" },
        { id: 47, name: "হ্যান্ড কফি", description: "হাতে তৈরি কফি", price: 50, image: "assets/images/food/beverages/hand-coffee.jpg" }
    ],
    sweets: [
        { id: 48, name: "বিভিন্ন ধরনের মিষ্টি", description: "বিভিন্ন ধরনের ঐতিহ্যবাহী মিষ্টি", price: 450, image: "assets/images/food/sweets/bibhinno-mishti.jpg" },
        { id: 49, name: "খুরমা", description: "মজাদার খুরমা", price: 120, image: "assets/images/food/sweets/khurma.jpg" },
        { id: 50, name: "নিমকি", description: "ক্রিস্পি নিমকি", price: 220, image: "assets/images/food/sweets/nimki.jpg" },
        { id: 51, name: "জিলাপি", description: "মিষ্টি জিলাপি", price: 150, image: "assets/images/food/sweets/jilapi.jpg" }
    ]
};

// Categories mapping
const categoryNames = {
    breakfast: 'সকালের নাস্তা',
    snacks: 'বিকেলের নাস্তা',
    'main-course': 'দুপুর/রাতের খাবার',
    beverages: 'চা / কফি',
    sweets: 'বিভিন্ন ধরনের মিষ্টি'
};

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (localStorage.getItem('adminLoggedIn') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Initialize all sections
    initializeDashboard();
    loadDashboardStats();
    loadOrders();
    loadMenuItems();
    loadCategories();
    
    // Set up event listeners
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Sidebar toggle for mobile
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Status filter
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
        statusFilter.addEventListener('change', filterOrders);
    }

    // Form submissions
    const addMenuForm = document.getElementById('addMenuForm');
    if (addMenuForm) {
        addMenuForm.addEventListener('submit', handleAddMenuItem);
    }

    const editMenuForm = document.getElementById('editMenuForm');
    if (editMenuForm) {
        editMenuForm.addEventListener('submit', handleEditMenuItem);
    }

    const restaurantInfoForm = document.getElementById('restaurantInfoForm');
    if (restaurantInfoForm) {
        restaurantInfoForm.addEventListener('submit', handleRestaurantInfo);
    }
}

// Show specific section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to corresponding nav link
    document.querySelector(`[onclick="showSection('${sectionId}')"]`).classList.add('active');
    
    // Update page title
    const titles = {
        dashboard: 'ড্যাশবোর্ড',
        orders: 'অর্ডার লিস্ট',
        menu: 'মেনু ম্যানেজমেন্ট',
        categories: 'ক্যাটাগরি',
        settings: 'সেটিংস'
    };
    
    document.getElementById('pageTitle').textContent = titles[sectionId] || 'ড্যাশবোর্ড';
}

// Initialize dashboard
function initializeDashboard() {
    // Show dashboard by default
    showSection('dashboard');
}

// Load dashboard statistics
function loadDashboardStats() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    
    // Calculate stats
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(order => order.status === 'pending').length;
    const totalMenuItems = Object.values(menuData).flat().length;
    
    // Calculate today's revenue
    const today = new Date().toDateString();
    const todayOrders = orders.filter(order => {
        const orderDate = new Date(order.orderDate).toDateString();
        return orderDate === today && order.status === 'completed';
    });
    
    const todayRevenue = todayOrders.reduce((total, order) => {
        const priceText = order.totalPrice.replace('৳', '');
        return total + parseInt(priceText);
    }, 0);

    // Update DOM
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('pendingOrders').textContent = pendingOrders;
    document.getElementById('totalMenuItems').textContent = totalMenuItems;
    document.getElementById('todayRevenue').textContent = `৳${todayRevenue}`;

    // Load recent orders
    loadRecentOrders();
}

// Load recent orders for dashboard
function loadRecentOrders() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const recentOrders = orders.slice(-5).reverse(); // Last 5 orders
    
    const recentOrdersList = document.getElementById('recentOrdersList');
    
    if (recentOrders.length === 0) {
        recentOrdersList.innerHTML = '<p>কোন অর্ডার নেই</p>';
        return;
    }

    recentOrdersList.innerHTML = recentOrders.map(order => `
        <div class="order-item">
            <h4>অর্ডার #${order.id}</h4>
            <p><strong>গ্রাহক:</strong> ${order.customerName}</p>
            <p><strong>খাবার:</strong> ${order.itemName} (${order.quantity}টি)</p>
            <p><strong>মোট:</strong> ${order.totalPrice}</p>
            <p><strong>স্ট্যাটাস:</strong> <span class="status-badge status-${order.status}">${getStatusText(order.status)}</span></p>
        </div>
    `).join('');
}

// Load all orders
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const ordersTableBody = document.getElementById('ordersTableBody');
    
    if (orders.length === 0) {
        ordersTableBody.innerHTML = '<tr><td colspan="10" style="text-align: center;">কোন অর্ডার নেই</td></tr>';
        return;
    }

    ordersTableBody.innerHTML = orders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.customerName}</td>
            <td>${order.itemName}</td>
            <td>${order.quantity}</td>
            <td>${order.totalPrice}</td>
            <td>${order.phone}</td>
            <td>${order.location}</td>
            <td><span class="status-badge status-${order.status}">${getStatusText(order.status)}</span></td>
            <td>${formatDate(order.orderDate)}</td>
            <td>
                <button class="action-btn btn-status" onclick="changeOrderStatus(${order.id})">স্ট্যাটাস</button>
                <button class="action-btn btn-delete" onclick="deleteOrder(${order.id})">ডিলিট</button>
            </td>
        </tr>
    `).join('');
}

// Filter orders by status
function filterOrders() {
    const filterValue = document.getElementById('statusFilter').value;
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    
    let filteredOrders = orders;
    if (filterValue !== 'all') {
        filteredOrders = orders.filter(order => order.status === filterValue);
    }
    
    const ordersTableBody = document.getElementById('ordersTableBody');
    
    if (filteredOrders.length === 0) {
        ordersTableBody.innerHTML = '<tr><td colspan="10" style="text-align: center;">কোন অর্ডার পাওয়া যায়নি</td></tr>';
        return;
    }

    ordersTableBody.innerHTML = filteredOrders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.customerName}</td>
            <td>${order.itemName}</td>
            <td>${order.quantity}</td>
            <td>${order.totalPrice}</td>
            <td>${order.phone}</td>
            <td>${order.location}</td>
            <td><span class="status-badge status-${order.status}">${getStatusText(order.status)}</span></td>
            <td>${formatDate(order.orderDate)}</td>
            <td>
                <button class="action-btn btn-status" onclick="changeOrderStatus(${order.id})">স্ট্যাটাস</button>
                <button class="action-btn btn-delete" onclick="deleteOrder(${order.id})">ডিলিট</button>
            </td>
        </tr>
    `).join('');
}

// Change order status
function changeOrderStatus(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    
    if (!order) return;
    
    const statuses = ['pending', 'processing', 'completed', 'cancelled'];
    const statusTexts = ['পেন্ডিং', 'প্রসেসিং', 'সম্পন্ন', 'বাতিল'];
    
    const currentIndex = statuses.indexOf(order.status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    
    order.status = statuses[nextIndex];
    localStorage.setItem('orders', JSON.stringify(orders));
    
    showMessage(`অর্ডার স্ট্যাটাস ${statusTexts[nextIndex]} এ পরিবর্তন করা হয়েছে`, 'success');
    loadOrders();
    loadDashboardStats();
}

// Delete order
function deleteOrder(orderId) {
    if (confirm('আপনি কি নিশ্চিত যে এই অর্ডারটি ডিলিট করতে চান?')) {
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const filteredOrders = orders.filter(order => order.id !== orderId);
        localStorage.setItem('orders', JSON.stringify(filteredOrders));
        
        showMessage('অর্ডার ডিলিট করা হয়েছে', 'success');
        loadOrders();
        loadDashboardStats();
    }
}

// Load menu items
function loadMenuItems() {
    const menuItemsGrid = document.getElementById('menuItemsGrid');
    const allItems = Object.entries(menuData).flatMap(([category, items]) => 
        items.map(item => ({ ...item, category }))
    );

    menuItemsGrid.innerHTML = allItems.map(item => `
        <div class="menu-item-card">
            <div class="menu-item-image">
                <img src="../${item.image}" alt="${item.name}" onerror="this.src='../images/placeholder.jpg'">
            </div>
            <div class="menu-item-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-item-price">৳${item.price}</div>
                <div class="menu-item-actions">
                    <button class="action-btn btn-edit" onclick="editMenuItem(${item.id})">এডিট</button>
                    <button class="action-btn btn-delete" onclick="deleteMenuItem(${item.id}, '${item.category}')">ডিলিট</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load categories
function loadCategories() {
    const categoriesList = document.getElementById('categoriesList');
    
    categoriesList.innerHTML = Object.entries(categoryNames).map(([key, name]) => {
        const itemCount = menuData[key] ? menuData[key].length : 0;
        return `
            <div class="category-item">
                <h3>${name}</h3>
                <p>${itemCount} টি আইটেম</p>
                <div class="category-actions">
                    <button class="action-btn btn-edit" onclick="editCategory('${key}')">এডিট</button>
                </div>
            </div>
        `;
    }).join('');
}

// Modal functions
function openAddMenuModal() {
    document.getElementById('addMenuModal').style.display = 'block';
}

function closeAddMenuModal() {
    document.getElementById('addMenuModal').style.display = 'none';
    document.getElementById('addMenuForm').reset();
}

function openEditMenuModal(item) {
    const modal = document.getElementById('editMenuModal');
    const form = document.getElementById('editMenuForm');
    
    form.elements.id.value = item.id;
    form.elements.name.value = item.name;
    form.elements.description.value = item.description;
    form.elements.price.value = item.price;
    form.elements.category.value = item.category;
    form.elements.image.value = item.image;
    
    modal.style.display = 'block';
}

function closeEditMenuModal() {
    document.getElementById('editMenuModal').style.display = 'none';
    document.getElementById('editMenuForm').reset();
}

// Handle add menu item
function handleAddMenuItem(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const newItem = {
        id: Date.now(),
        name: formData.get('name'),
        description: formData.get('description'),
        price: parseInt(formData.get('price')),
        image: formData.get('image') || 'images/placeholder.jpg',
        category: formData.get('category')
    };
    
    const category = newItem.category;
    delete newItem.category;
    
    if (!menuData[category]) {
        menuData[category] = [];
    }
    
    menuData[category].push(newItem);
    
    showMessage('নতুন মেনু আইটেম যোগ করা হয়েছে', 'success');
    closeAddMenuModal();
    loadMenuItems();
    loadDashboardStats();
}

// Handle edit menu item
function handleEditMenuItem(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const itemId = parseInt(formData.get('id'));
    const category = formData.get('category');
    
    const updatedItem = {
        id: itemId,
        name: formData.get('name'),
        description: formData.get('description'),
        price: parseInt(formData.get('price')),
        image: formData.get('image')
    };
    
    // Find and update the item
    for (const [cat, items] of Object.entries(menuData)) {
        const itemIndex = items.findIndex(item => item.id === itemId);
        if (itemIndex !== -1) {
            // Remove from old category if category changed
            if (cat !== category) {
                items.splice(itemIndex, 1);
                if (!menuData[category]) {
                    menuData[category] = [];
                }
                menuData[category].push(updatedItem);
            } else {
                items[itemIndex] = updatedItem;
            }
            break;
        }
    }
    
    showMessage('মেনু আইটেম আপডেট করা হয়েছে', 'success');
    closeEditMenuModal();
    loadMenuItems();
}

// Edit menu item
function editMenuItem(itemId) {
    let item = null;
    let category = null;
    
    for (const [cat, items] of Object.entries(menuData)) {
        const foundItem = items.find(i => i.id === itemId);
        if (foundItem) {
            item = { ...foundItem, category: cat };
            break;
        }
    }
    
    if (item) {
        openEditMenuModal(item);
    }
}

// Delete menu item
function deleteMenuItem(itemId, category) {
    if (confirm('আপনি কি নিশ্চিত যে এই আইটেমটি ডিলিট করতে চান?')) {
        menuData[category] = menuData[category].filter(item => item.id !== itemId);
        showMessage('মেনু আইটেম ডিলিট করা হয়েছে', 'success');
        loadMenuItems();
        loadDashboardStats();
    }
}

// Handle restaurant info form
function handleRestaurantInfo(e) {
    e.preventDefault();
    showMessage('রেস্টুরেন্ট তথ্য সেভ করা হয়েছে', 'success');
}

// Utility functions
function getStatusText(status) {
    const statusMap = {
        pending: 'পেন্ডিং',
        processing: 'প্রসেসিং',
        completed: 'সম্পন্ন',
        cancelled: 'বাতিল'
    };
    return statusMap[status] || status;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('bn-BD') + ' ' + date.toLocaleTimeString('bn-BD', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.alert');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `alert alert-${type}`;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 3000;
        max-width: 400px;
        min-width: 300px;
    `;
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    // Remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Make functions globally available
window.showSection = showSection;
window.openAddMenuModal = openAddMenuModal;
window.closeAddMenuModal = closeAddMenuModal;
window.openEditMenuModal = openEditMenuModal;
window.closeEditMenuModal = closeEditMenuModal;
window.editMenuItem = editMenuItem;
window.deleteMenuItem = deleteMenuItem;
window.changeOrderStatus = changeOrderStatus;
window.deleteOrder = deleteOrder;
