// ==================== SHARED UTILITIES ====================

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Active link highlighting
document.querySelectorAll('.nav-link').forEach(link => {
    if (link.href === window.location.href || link.href === window.location.href.split('?')[0]) {
        link.classList.add('active');
    }
});

// ==================== CARS DATABASE ====================

const carsDatabase = [
    // Sporty & Fun
    {
        id: 1,
        brand: 'MAZDA',
        model: 'MX-5',
        category: 'sporty',
        price: 800000,
        specs: {
            year: 2023,
            engine: '2.0L',
            seats: 2,
            transmission: 'Automatic'
        },
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/2011_Mazda_MX-5_PRHT_--_04-28-2011.jpg'
    },
    {
        id: 2,
        brand: 'TOYOTA',
        model: 'GR86',
        category: 'sporty',
        price: 900000,
        specs: {
            year: 2023,
            engine: '2.4L',
            seats: 2,
            transmission: 'Automatic'
        },
        image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1000&h=800&fit=crop&q=90'
    },
    
    // Executive Class
    {
        id: 3,
        brand: 'BMW',
        model: 'M340i',
        category: 'executive',
        price: 1500000,
        specs: {
            year: 2023,
            engine: '3.0L Turbo',
            seats: 5,
            transmission: 'Automatic'
        },
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl4Fr0ZIADuLEtsw3YrG7EHlqGoqeXMDQ0pA&s'
    },
    {
        id: 4,
        brand: 'MERCEDES',
        model: 'C-Class',
        category: 'executive',
        price: 1600000,
        specs: {
            year: 2023,
            engine: '2.0L Turbo',
            seats: 5,
            transmission: 'Automatic'
        },
        image: 'https://imgd.aeplcdn.com/1920x1080/n/cw/ec/178535/c-class-exterior-left-front-three-quarter-2.jpeg?isig=0&q=80&q=80'
    },

    // Timeless Classics
    {
        id: 5,
        brand: 'MITSUBISHI',
        model: 'Galant VR-4',
        category: 'classic',
        price: 700000,
        specs: {
            year: 1990,
            engine: '2.0L',
            seats: 5,
            transmission: 'Manual'
        },
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-tZYrrRCLtMxXP4suTFSEWp8N_80EotwKbQ&s'
    },
    {
        id: 6,
        brand: 'HONDA',
        model: 'Civic Ferio',
        category: 'classic',
        price: 600000,
        specs: {
            year: 1995,
            engine: '1.6L',
            seats: 5,
            transmission: 'Manual'
        },
        image: 'https://lh7-rt.googleusercontent.com/docsz/AD_4nXdJZghmJKZYBD6Afn_fv2aGj1N8cWFNE2zRQPh0GYEMo-Zwrl6Nk1XdFItfTlpZ64I5zsXBHPDid2Ldq4re8APtR06a0ARXAB0YhGeYWY31VrkD9QCHwziI-Gbh7LuuUVzrkfQvWa_qQPvtax6xSKlpAdMw?key=TGNWUgN2uBQTorDgAXCpaA'
    },
    {
        id: 7,
        brand: 'BMW',
        model: 'M3 E46',
        category: 'classic',
        price: 1200000,
        specs: {
            year: 2000,
            engine: '3.2L',
            seats: 5,
            transmission: 'Manual'
        },
        image: 'https://bavarianoldschool.com/cdn/shop/articles/bmw-m3-gtr-street-bavarian-old-school_cbb13e3e-c4e3-4cc4-b226-805b36e6e4ae.jpg?v=1768248565'
    },
    {
        id: 8,
        brand: 'TOYOTA',
        model: 'GR Yaris',
        category: 'sporty',
        price: 950000,
        specs: {
            year: 2023,
            engine: '1.6L Turbo',
            seats: 5,
            transmission: 'Automatic'
        },
        image: 'https://asset.kompas.com/crops/g_EYtHGsRGjRB5PIPnCrfjX-OIY=/0x58:1280x911/1200x800/data/photo/2022/02/05/61fe3fb6ec4b7.jpeg'
    }
];

// ==================== FORMAT CURRENCY ====================

function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// ==================== DATE UTILITIES ====================

function getTodayDate() {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

function setMinDate() {
    const today = getTodayDate();
    const pickupInput = document.getElementById('pickupDate');
    const returnInput = document.getElementById('returnDate');
    
    if (pickupInput) {
        pickupInput.min = today;
    }
    if (returnInput) {
        returnInput.min = today;
    }
}

// Set minimum date on page load
document.addEventListener('DOMContentLoaded', setMinDate);
