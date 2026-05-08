// ==================== CATALOG PAGE ====================

// Initialize catalog on page load
document.addEventListener('DOMContentLoaded', () => {
    displayCars(carsDatabase);
});

function displayCars(cars) {
    const carsGrid = document.getElementById('carsGrid');
    carsGrid.innerHTML = '';

    if (cars.length === 0) {
        carsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <p style="font-size: 1.2rem; color: var(--neutral-gray);">Tidak ada kendaraan yang sesuai dengan filter Anda.</p>
                <button onclick="resetFilter()" class="btn btn-primary" style="margin-top: 1rem;">Hapus Filter</button>
            </div>
        `;
        return;
    }

    cars.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <img src="${car.image}" alt="${car.model}" class="car-image">
            <div class="car-details">
                <div class="car-brand">${car.brand}</div>
                <div class="car-model">${car.model}</div>
                <div class="car-specs">
                    <span>📅 ${car.specs.year}</span>
                    <span>⚙️ ${car.specs.engine}</span>
                    <span>👥 ${car.specs.seats}</span>
                </div>
                <div class="car-price">${formatCurrency(car.price)}/hari</div>
                <a href="booking.html?car=${car.id}" class="btn btn-primary">Pesan Sekarang</a>
            </div>
        `;
        carsGrid.appendChild(carCard);
    });
}

function filterCars() {
    const category = document.getElementById('categoryFilter').value;
    const maxPrice = parseInt(document.getElementById('maxPrice').value) || Infinity;

    let filteredCars = carsDatabase.filter(car => {
        const categoryMatch = !category || car.category === category;
        const priceMatch = car.price <= maxPrice;
        return categoryMatch && priceMatch;
    });

    displayCars(filteredCars);
}

function resetFilter() {
    document.getElementById('categoryFilter').value = '';
    document.getElementById('maxPrice').value = '';
    displayCars(carsDatabase);
}

// Update return date minimum when pickup date changes
const pickupInput = document.getElementById('pickupDate');
const returnInput = document.getElementById('returnDate');

if (pickupInput) {
    pickupInput.addEventListener('change', () => {
        if (returnInput) {
            returnInput.min = pickupInput.value;
        }
    });
}
