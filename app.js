// ===== Sample Data =====
const properties = [
    {
        id: 1,
        title: "Modern 2-Bedroom Apartment",
        type: "apartment",
        price: 3500,
        location: "East Legon, Accra",
        address: "14 Shiashie Road, East Legon, Accra",
        bedrooms: 2,
        bathrooms: 2,
        area: 850,
        verified: true,
        featured: true,
        images: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
            "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Laundry", "Security"],
        description: "Beautiful modern apartment in the heart of East Legon. Recently renovated with high-end finishes, modern appliances, and tiled floors throughout. Located close to A&C Mall, restaurants, and main roads for easy access to the city.",
        rules: "No smoking, No pets over 10kg, Quiet hours after 10 PM",
        landlord: {
            name: "Kwame Asante",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
            verified: true,
            phone: "+233 24 456 7890"
        }
    },
    {
        id: 2,
        title: "Cozy Studio in Osu",
        type: "studio",
        price: 1800,
        location: "Osu, Accra",
        address: "Oxford Street, Osu, Accra",
        bedrooms: 1,
        bathrooms: 1,
        area: 450,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
            "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800"
        ],
        amenities: ["WiFi", "AC", "Laundry"],
        description: "Charming studio apartment perfect for young professionals. Features modern finishes, large windows with natural light, and compact kitchen. Walking distance to Oxford Street, cafes, and nightlife spots.",
        rules: "No smoking, Pets allowed with deposit",
        landlord: {
            name: "Ama Serwaa",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
            verified: true,
            phone: "+233 20 789 0123"
        }
    },
    {
        id: 3,
        title: "Spacious Family House",
        type: "house",
        price: 6500,
        location: "Trasacco Valley, Accra",
        address: "Block 5, Trasacco Valley Estate, East Legon",
        bedrooms: 4,
        bathrooms: 3,
        area: 2200,
        verified: true,
        featured: true,
        images: [
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Laundry", "Gym", "Pool", "Security"],
        description: "Beautiful family home in the prestigious Trasacco Valley Estate. Features a large compound, modern kitchen, spacious living areas, and attached garage. Gated community with 24/7 security. Close to international schools.",
        rules: "Long-term lease preferred, Pets negotiable",
        landlord: {
            name: "Dr. Kofi Mensah",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
            verified: true,
            phone: "+233 55 234 5678"
        }
    },
    {
        id: 4,
        title: "Luxury Duplex Penthouse",
        type: "duplex",
        price: 8500,
        location: "Airport Residential, Accra",
        address: "15 Independence Avenue, Airport Residential Area",
        bedrooms: 3,
        bathrooms: 2,
        area: 1800,
        verified: true,
        featured: true,
        images: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Pool", "Security", "Gym"],
        description: "Stunning duplex penthouse with panoramic city views. Features floor-to-ceiling windows, private balcony, modern kitchen, and spa-like bathrooms. Building amenities include concierge, pool, and fitness center.",
        rules: "No smoking, Professional references required",
        landlord: {
            name: "Efua Darko",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
            verified: true,
            phone: "+233 27 345 6789"
        }
    },
    {
        id: 5,
        title: "Charming 1-Bedroom Apartment",
        type: "apartment",
        price: 2200,
        location: "Cantonments, Accra",
        address: "7th Avenue, Cantonments, Accra",
        bedrooms: 1,
        bathrooms: 1,
        area: 650,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800",
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Laundry"],
        description: "Cozy 1-bedroom apartment in the serene Cantonments area. Updated kitchen and bathroom, tiled floors, and plenty of storage space. Great location near embassies, restaurants, and the Accra Mall.",
        rules: "No smoking, Small pets allowed",
        landlord: {
            name: "Nana Yaw Boateng",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
            verified: true,
            phone: "+233 54 567 8901"
        }
    },
    {
        id: 6,
        title: "Modern Townhouse",
        type: "house",
        price: 4500,
        location: "Labone, Accra",
        address: "La Tebu Street, Labone, Accra",
        bedrooms: 3,
        bathrooms: 2,
        area: 1500,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
            "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Laundry", "Security"],
        description: "Contemporary townhouse with open floor plan. Features high ceilings, modern finishes, private courtyard, and garage. Located in a quiet neighbourhood with easy access to Labone Coffee and the beach.",
        rules: "No smoking, Pets allowed",
        landlord: {
            name: "Akosua Manu",
            image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100",
            verified: true,
            phone: "+233 26 678 9012"
        }
    }
];

// Additional properties for "Load More"
const moreProperties = [
    {
        id: 7,
        title: "Executive 3-Bedroom Flat",
        type: "apartment",
        price: 4000,
        location: "Dzorwulu, Accra",
        address: "Dzorwulu Road, Near Total Filling Station",
        bedrooms: 3,
        bathrooms: 2,
        area: 1200,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Security"],
        description: "Executive 3-bedroom apartment in prime Dzorwulu location. Spacious living room, modern kitchen, and ample parking. Close to Shoprite, banks, and major roads.",
        rules: "No smoking, Professional tenants preferred",
        landlord: {
            name: "Yaw Amponsah",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100",
            verified: true,
            phone: "+233 24 111 2222"
        }
    },
    {
        id: 8,
        title: "Affordable Single Room S/C",
        type: "studio",
        price: 800,
        location: "Madina, Accra",
        address: "Zongo Junction, Madina",
        bedrooms: 1,
        bathrooms: 1,
        area: 300,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1598928506311-c55ez4wz021c?w=800",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"
        ],
        amenities: ["WiFi"],
        description: "Clean and affordable single room self-contained in Madina. Perfect for students and young workers. Tiled floor, good ventilation, and water supply.",
        rules: "No loud music after 9 PM",
        landlord: {
            name: "Auntie Grace",
            image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100",
            verified: true,
            phone: "+233 20 333 4444"
        }
    },
    {
        id: 9,
        title: "Beachfront Villa",
        type: "house",
        price: 12000,
        location: "La, Accra",
        address: "Beach Road, La Pleasure Beach",
        bedrooms: 5,
        bathrooms: 4,
        area: 3500,
        verified: true,
        featured: true,
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Pool", "Security", "Gym", "Laundry"],
        description: "Luxurious beachfront villa with stunning ocean views. Private pool, landscaped garden, staff quarters, and direct beach access. Perfect for diplomats and executives.",
        rules: "Long-term lease only, References required",
        landlord: {
            name: "Chief Nii Armah",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100",
            verified: true,
            phone: "+233 55 555 6666"
        }
    },
    {
        id: 10,
        title: "Chamber and Hall",
        type: "apartment",
        price: 1200,
        location: "Tema Community 25",
        address: "Site 5, Community 25, Tema",
        bedrooms: 1,
        bathrooms: 1,
        area: 400,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800",
            "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800"
        ],
        amenities: ["Parking", "Security"],
        description: "Neat chamber and hall self-contained in a gated compound. Tiled, with kitchen and bathroom. Regular water supply and safe neighbourhood.",
        rules: "No pets, Working professionals only",
        landlord: {
            name: "Mr. Emmanuel Tetteh",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
            verified: true,
            phone: "+233 24 777 8888"
        }
    },
    {
        id: 11,
        title: "2-Bedroom at Spintex",
        type: "apartment",
        price: 2800,
        location: "Spintex Road, Accra",
        address: "Shell Signboard Area, Spintex",
        bedrooms: 2,
        bathrooms: 2,
        area: 750,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
            "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Security"],
        description: "Modern 2-bedroom apartment on Spintex Road. Close to Palace Mall and Papaye. Secure compound with ample parking. Great for families.",
        rules: "2 years advance, Pets allowed",
        landlord: {
            name: "Abena Osei",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
            verified: true,
            phone: "+233 26 999 0000"
        }
    },
    {
        id: 12,
        title: "Executive Duplex",
        type: "duplex",
        price: 5500,
        location: "Tema Community 6",
        address: "Executive Homes, Community 6, Tema",
        bedrooms: 4,
        bathrooms: 3,
        area: 2000,
        verified: true,
        featured: true,
        images: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Laundry", "Security"],
        description: "Stunning executive duplex in a serene estate. 4 spacious bedrooms, fitted kitchen, large living area, and boys quarters. 24/7 security and water supply.",
        rules: "Minimum 2 years lease, Family preferred",
        landlord: {
            name: "Ing. Samuel Addo",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
            verified: true,
            phone: "+233 55 111 2233"
        }
    },
    {
        id: 13,
        title: "Student Hostel Room",
        type: "studio",
        price: 600,
        location: "Ayeduase, Kumasi",
        address: "Near KNUST Gate, Ayeduase",
        bedrooms: 1,
        bathrooms: 1,
        area: 200,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"
        ],
        amenities: ["WiFi", "Security"],
        description: "Affordable student hostel room near KNUST campus. Furnished with bed and study table. Shared kitchen available. Walking distance to campus.",
        rules: "Students only, Quiet hours enforced",
        landlord: {
            name: "Maame Akua",
            image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100",
            verified: true,
            phone: "+233 20 444 5555"
        }
    },
    {
        id: 14,
        title: "3-Bedroom Bungalow",
        type: "house",
        price: 3000,
        location: "Ahodwo, Kumasi",
        address: "Ahodwo Roundabout Area, Kumasi",
        bedrooms: 3,
        bathrooms: 2,
        area: 1400,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
            "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800"
        ],
        amenities: ["Parking", "AC", "Laundry", "Security"],
        description: "Beautiful 3-bedroom bungalow in Ahodwo. Large compound, boys quarters, and fruit trees. Close to Kumasi City Mall and major hospitals.",
        rules: "Long-term tenants preferred",
        landlord: {
            name: "Nana Kwabena Asare",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
            verified: true,
            phone: "+233 27 666 7777"
        }
    },
    {
        id: 15,
        title: "Luxury Apartment with Pool",
        type: "apartment",
        price: 7000,
        location: "Ridge, Accra",
        address: "Castle Road, Ridge",
        bedrooms: 3,
        bathrooms: 3,
        area: 1600,
        verified: true,
        featured: true,
        images: [
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Pool", "Gym", "Security", "Laundry"],
        description: "Ultra-modern 3-bedroom apartment in prestigious Ridge. Fully fitted kitchen, smart home features, rooftop pool, and gym. 24/7 concierge and security.",
        rules: "No smoking, Corporate tenants preferred",
        landlord: {
            name: "Mrs. Cynthia Armah",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
            verified: true,
            phone: "+233 54 888 9999"
        }
    },
    {
        id: 16,
        title: "Cozy Single Room",
        type: "studio",
        price: 500,
        location: "Kasoa, Central Region",
        address: "Kasoa Nyanyano Road",
        bedrooms: 1,
        bathrooms: 1,
        area: 250,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
            "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800"
        ],
        amenities: ["Security"],
        description: "Affordable single room in Kasoa. Self-contained with toilet and bath. Water tank available. Good for single occupants or couples.",
        rules: "No loud music, 1 year advance",
        landlord: {
            name: "Mr. Isaac Mensah",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
            verified: true,
            phone: "+233 20 123 4567"
        }
    },
    {
        id: 17,
        title: "4-Bedroom House with Pool",
        type: "house",
        price: 9000,
        location: "Trassacco Phase 2, Accra",
        address: "Block 12, Trassacco Phase 2, East Legon",
        bedrooms: 4,
        bathrooms: 4,
        area: 2800,
        verified: true,
        featured: true,
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800"
        ],
        amenities: ["WiFi", "Parking", "AC", "Pool", "Gym", "Security", "Laundry"],
        description: "Executive 4-bedroom house with private swimming pool. Fully furnished, staff quarters, and 3-car garage. Premium finishes throughout. 24/7 estate security.",
        rules: "Diplomatic and corporate tenants only",
        landlord: {
            name: "Ambassador Frimpong",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100",
            verified: true,
            phone: "+233 55 777 8888"
        }
    },
    {
        id: 18,
        title: "2-Bedroom at Achimota",
        type: "apartment",
        price: 1800,
        location: "Achimota, Accra",
        address: "Near Achimota Golf Park",
        bedrooms: 2,
        bathrooms: 1,
        area: 650,
        verified: true,
        featured: false,
        images: [
            "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800"
        ],
        amenities: ["Parking", "Security"],
        description: "Neat 2-bedroom apartment near Achimota Golf Park. Quiet area with good ventilation. Close to Achimota Mall and major transport routes.",
        rules: "No pets, Family preferred",
        landlord: {
            name: "Papa Kojo",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
            verified: true,
            phone: "+233 24 555 6666"
        }
    }
];

// ===== State Management =====
let currentUser = null;
let favorites = [];
let currentFilter = 'all';
let allPropertiesLoaded = false;
let displayedProperties = [...properties];

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderListings(displayedProperties);
    setupEventListeners();
    setupNavbarScroll();
    setupFilterButtons();
    setupTabs();
}

// ===== Render Listings =====
function renderListings(listingsToRender) {
    const grid = document.getElementById('listingsGrid');
    if (!grid) return;
    
    grid.innerHTML = listingsToRender.map(property => `
        <div class="property-card" data-type="${property.type}">
            <div class="property-image">
                <img src="${property.images[0]}" alt="${property.title}">
                ${property.verified ? '<span class="property-badge"><i class="fas fa-check"></i> Verified</span>' : ''}
                <div class="property-favorite ${favorites.includes(property.id) ? 'active' : ''}" onclick="toggleFavorite(${property.id}, event)">
                    <i class="${favorites.includes(property.id) ? 'fas' : 'far'} fa-heart"></i>
                </div>
            </div>
            <div class="property-content">
                <div class="property-price">
                    <span class="amount">GH₵${property.price.toLocaleString()}</span>
                    <span class="period">/month</span>
                </div>
                <h3 class="property-title">${property.title}</h3>
                <p class="property-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${property.location}
                </p>
                <div class="property-features">
                    <span class="feature"><i class="fas fa-bed"></i> ${property.bedrooms} Beds</span>
                    <span class="feature"><i class="fas fa-bath"></i> ${property.bathrooms} Baths</span>
                    <span class="feature"><i class="fas fa-ruler-combined"></i> ${property.area} sqft</span>
                </div>
            </div>
            <div class="property-footer">
                <button class="btn btn-outline" onclick="openPropertyDetail(${property.id})">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-primary" onclick="openBookingModal(${property.id})">
                    <i class="fas fa-calendar"></i> Book
                </button>
            </div>
        </div>
    `).join('');
}

// ===== Event Listeners =====
function setupEventListeners() {
    // Close modals on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
            });
        }
    });

    // Chat input enter key
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Upload area click
    const uploadArea = document.getElementById('uploadArea');
    if (uploadArea) {
        uploadArea.addEventListener('click', function() {
            this.querySelector('input[type="file"]').click();
        });
    }
}

// ===== Navbar Scroll Effect =====
function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== Filter Buttons =====
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            currentFilter = filter;
            
            if (filter === 'all') {
                renderListings(displayedProperties);
            } else {
                const filtered = displayedProperties.filter(p => p.type === filter);
                renderListings(filtered);
            }
        });
    });
}

// ===== Tabs =====
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const tabId = this.dataset.tab;
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

// ===== Modal Functions =====
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function switchModal(fromModalId, toModalId) {
    closeModal(fromModalId);
    setTimeout(() => openModal(toModalId), 200);
}

// ===== Mobile Menu =====
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    const navButtons = document.querySelector('.nav-buttons');
    
    navLinks.classList.toggle('active');
    
    if (navButtons) {
        navButtons.classList.toggle('active');
    }
    
    // Toggle hamburger icon
    const menuBtn = document.querySelector('.mobile-menu-btn i');
    if (menuBtn) {
        if (navLinks.classList.contains('active')) {
            menuBtn.classList.remove('fa-bars');
            menuBtn.classList.add('fa-times');
        } else {
            menuBtn.classList.remove('fa-times');
            menuBtn.classList.add('fa-bars');
        }
    }
}

// Close mobile menu when clicking on a link
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navLinksContainer = document.getElementById('navLinks');
            const navButtons = document.querySelector('.nav-buttons');
            const menuBtn = document.querySelector('.mobile-menu-btn i');
            
            if (navLinksContainer) navLinksContainer.classList.remove('active');
            if (navButtons) navButtons.classList.remove('active');
            if (menuBtn) {
                menuBtn.classList.remove('fa-times');
                menuBtn.classList.add('fa-bars');
            }
        });
    });
});

// ===== Search Function =====
function searchListings() {
    const location = document.getElementById('searchLocation').value.toLowerCase();
    const propertyType = document.getElementById('propertyType').value;
    const priceRange = document.getElementById('priceRange').value;
    
    let filtered = displayedProperties;
    
    if (location) {
        filtered = filtered.filter(p => 
            p.location.toLowerCase().includes(location) || 
            p.address.toLowerCase().includes(location)
        );
    }
    
    if (propertyType) {
        filtered = filtered.filter(p => p.type === propertyType);
    }
    
    if (priceRange) {
        const [min, max] = priceRange.split('-').map(v => v === '+' ? Infinity : parseInt(v));
        filtered = filtered.filter(p => {
            if (max === undefined) return p.price >= min;
            return p.price >= min && p.price <= max;
        });
    }
    
    renderListings(filtered);
    
    // Scroll to listings
    document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
    
    if (filtered.length === 0) {
        showToast('No properties found matching your criteria');
    } else {
        showToast(`Found ${filtered.length} properties`);
    }
}

// ===== Load More Listings =====
function loadMoreListings() {
    if (allPropertiesLoaded) {
        showToast('All properties have been loaded!');
        return;
    }
    
    showToast('Loading more properties...');
    
    // Simulate loading delay
    setTimeout(() => {
        // Add more properties to displayed list
        displayedProperties = [...displayedProperties, ...moreProperties];
        allPropertiesLoaded = true;
        
        // Re-render based on current filter
        if (currentFilter === 'all') {
            renderListings(displayedProperties);
        } else {
            const filtered = displayedProperties.filter(p => p.type === currentFilter);
            renderListings(filtered);
        }
        
        showToast(`Loaded ${moreProperties.length} more properties!`);
        
        // Update button text
        const loadMoreBtn = document.querySelector('.load-more .btn');
        if (loadMoreBtn) {
            loadMoreBtn.innerHTML = '<i class="fas fa-check"></i> All Properties Loaded';
            loadMoreBtn.disabled = true;
            loadMoreBtn.style.opacity = '0.6';
        }
    }, 1000);
}

// ===== Toggle Favorite =====
function toggleFavorite(propertyId, event) {
    event.stopPropagation();
    
    const index = favorites.indexOf(propertyId);
    if (index > -1) {
        favorites.splice(index, 1);
        showToast('Removed from favorites');
    } else {
        favorites.push(propertyId);
        showToast('Added to favorites!');
    }
    
    // Re-render to update heart icon
    if (currentFilter === 'all') {
        renderListings(displayedProperties);
    } else {
        const filtered = displayedProperties.filter(p => p.type === currentFilter);
        renderListings(filtered);
    }
}

// ===== Property Detail =====
function openPropertyDetail(propertyId) {
    const property = displayedProperties.find(p => p.id === propertyId);
    if (!property) return;
    
    const content = document.getElementById('propertyDetailContent');
    content.innerHTML = `
        <div class="property-detail">
            <div class="property-detail-main">
                <div class="property-gallery">
                    ${property.images.map(img => `<img src="${img}" alt="${property.title}">`).join('')}
                </div>
                <div class="property-detail-content">
                    <h2>${property.title}</h2>
                    <p class="property-detail-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${property.address}
                    </p>
                    
                    <div class="property-detail-features">
                        <div class="detail-feature">
                            <i class="fas fa-bed"></i>
                            <span class="value">${property.bedrooms}</span>
                            <span class="label">Bedrooms</span>
                        </div>
                        <div class="detail-feature">
                            <i class="fas fa-bath"></i>
                            <span class="value">${property.bathrooms}</span>
                            <span class="label">Bathrooms</span>
                        </div>
                        <div class="detail-feature">
                            <i class="fas fa-ruler-combined"></i>
                            <span class="value">${property.area}</span>
                            <span class="label">Sq Ft</span>
                        </div>
                        <div class="detail-feature">
                            <i class="fas fa-home"></i>
                            <span class="value">${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</span>
                            <span class="label">Type</span>
                        </div>
                    </div>
                    
                    <div class="property-description">
                        <h3>Description</h3>
                        <p>${property.description}</p>
                        
                        <h3>Amenities</h3>
                        <div class="property-amenities">
                            ${property.amenities.map(amenity => `
                                <span class="amenity-tag">
                                    <i class="fas fa-${getAmenityIcon(amenity)}"></i>
                                    ${amenity}
                                </span>
                            `).join('')}
                        </div>
                        
                        <h3 style="margin-top: 1.5rem;">House Rules</h3>
                        <p>${property.rules}</p>
                    </div>
                </div>
            </div>
            <div class="property-sidebar">
                <div class="sidebar-card">
                    <p class="price">GH₵${property.price.toLocaleString()} <span>/month</span></p>
                    
                    <div class="landlord-info">
                        <img src="${property.landlord.image}" alt="${property.landlord.name}">
                        <div>
                            <div class="name">${property.landlord.name}</div>
                            <div class="verified">
                                <i class="fas fa-check-circle"></i>
                                Verified Landlord
                            </div>
                        </div>
                    </div>
                    
                    <button class="btn btn-primary btn-block" onclick="openChatModal(${property.id})">
                        <i class="fas fa-comments"></i>
                        Chat with Landlord
                    </button>
                    <button class="btn btn-outline btn-block" onclick="openBookingModal(${property.id})">
                        <i class="fas fa-calendar-check"></i>
                        Book Inspection
                    </button>
                    <button class="btn btn-outline btn-block" onclick="applyForRent(${property.id})">
                        <i class="fas fa-file-alt"></i>
                        Apply to Rent
                    </button>
                </div>
                
                <div class="sidebar-card">
                    <h4 style="margin-bottom: 1rem;">
                        <i class="fas fa-shield-alt" style="color: var(--success);"></i>
                        Safety Tips
                    </h4>
                    <ul style="font-size: 0.875rem; color: var(--gray-600); padding-left: 1.25rem;">
                        <li style="margin-bottom: 0.5rem;">Always inspect the property before any payment</li>
                        <li style="margin-bottom: 0.5rem;">Verify landlord identity through our system</li>
                        <li style="margin-bottom: 0.5rem;">Keep all communications on the platform</li>
                        <li>Report suspicious activity immediately</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    openModal('propertyModal');
}

function getAmenityIcon(amenity) {
    const icons = {
        'WiFi': 'wifi',
        'Parking': 'car',
        'AC': 'snowflake',
        'Laundry': 'tshirt',
        'Gym': 'dumbbell',
        'Pool': 'swimming-pool',
        'Pet Friendly': 'paw',
        'Security': 'shield-alt'
    };
    return icons[amenity] || 'check';
}

// ===== Booking Modal =====
function openBookingModal(propertyId) {
    const property = displayedProperties.find(p => p.id === propertyId);
    if (!property) return;
    
    // Set minimum date to today
    const dateInput = document.querySelector('#bookingModal input[type="date"]');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
    
    openModal('bookingModal');
}

// ===== Chat Modal =====
function openChatModal(propertyId) {
    openModal('chatModal');
}

// ===== Send Message =====
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    const messagesContainer = document.getElementById('chatMessages');
    const newMessage = document.createElement('div');
    newMessage.className = 'message sent';
    newMessage.innerHTML = `
        <p>${message}</p>
        <span class="time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
    `;
    messagesContainer.appendChild(newMessage);
    
    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate landlord response
    setTimeout(() => {
        const response = document.createElement('div');
        response.className = 'message received';
        response.innerHTML = `
            <p>Thank you for your message! I'll get back to you shortly. You can also call me on my number if urgent.</p>
            <span class="time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        `;
        messagesContainer.appendChild(response);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1500);
}

// ===== Apply for Rent =====
function applyForRent(propertyId) {
    if (!currentUser) {
        showToast('Please login to apply for rent');
        openModal('loginModal');
        return;
    }
    
    showToast('Application submitted successfully!');
    closeModal('propertyModal');
}

// ===== Form Handlers =====
function handleLogin(event) {
    event.preventDefault();
    
    // Simulate login
    currentUser = {
        name: 'Kofi',
        email: 'kofi@example.com',
        role: 'tenant'
    };
    
    closeModal('loginModal');
    showToast('Akwaaba! Login successful.');
    
    // Update UI for logged-in user
    updateNavForLoggedInUser();
}

function handleSignup(event, role) {
    event.preventDefault();
    
    const modalId = role === 'landlord' ? 'landlordSignupModal' : 'signupModal';
    closeModal(modalId);
    
    if (role === 'landlord') {
        showToast('Application submitted! We\'ll verify your account within 24-48 hours.');
    } else {
        showToast('Account created successfully! Akwaaba to RentSafe.');
        currentUser = {
            name: 'New User',
            role: 'tenant'
        };
        updateNavForLoggedInUser();
    }
}

function handleBooking(event) {
    event.preventDefault();
    
    closeModal('bookingModal');
    showToast('Inspection booked! The landlord will confirm shortly.');
}

function handlePostProperty(event) {
    event.preventDefault();
    
    closeModal('postPropertyModal');
    showToast('Property submitted for review! We\'ll approve it within 24 hours.');
}

// ===== Update Nav for Logged In User =====
function updateNavForLoggedInUser() {
    const navButtons = document.querySelector('.nav-buttons');
    if (navButtons && currentUser) {
        navButtons.innerHTML = `
            <button class="btn btn-outline" onclick="showDashboard()">
                <i class="fas fa-th-large"></i>
                Dashboard
            </button>
            <div class="user-avatar" style="cursor: pointer;">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" alt="User" style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--primary);">
            </div>
        `;
    }
}

// ===== Dashboard =====
function showDashboard() {
    // Hide main content, show dashboard
    // In a real app, this would be a separate page
    showToast('Opening dashboard...');
    
    // For demo, just show a toast
    setTimeout(() => {
        showToast('Dashboard feature coming soon!');
    }, 500);
}

function logout() {
    currentUser = null;
    location.reload();
}

// ===== Toast Notification =====
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .step-card, .property-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// ===== Report Property =====
function reportProperty(propertyId) {
    showToast('Thank you for reporting. Our team will review this listing.');
}

// ===== Contact Support =====
function contactSupport() {
    showToast('Our support team will contact you shortly.');
}

// ===== Initialize Notifications =====
function initNotifications() {
    // Check for notification permission
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

// ===== Format Currency =====
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-GH', {
        style: 'currency',
        currency: 'GHS',
        minimumFractionDigits: 0
    }).format(amount);
}

// ===== Validate Form =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    // Ghana phone number validation
    const re = /^(\+233|0)(20|23|24|25|26|27|28|29|50|54|55|59)[0-9]{7}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// ===== Local Storage Helpers =====
function saveToLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromLocalStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// ===== Initialize Favorites from Local Storage =====
const savedFavorites = getFromLocalStorage('favorites');
if (savedFavorites) {
    favorites = savedFavorites;
}

// Save favorites when they change
window.addEventListener('beforeunload', () => {
    saveToLocalStorage('favorites', favorites);
});

console.log('🏠 RentSafe Ghana Initialized');
console.log('📱 Find verified houses for rent—fast, transparent, and stress-free.');
console.log('🇬🇭 Serving tenants and landlords across Ghana');
