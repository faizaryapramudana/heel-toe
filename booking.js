// ==================== BOOKING PAGE ====================

// Get URL parameters
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Pre-fill vehicle if coming from catalog
document.addEventListener('DOMContentLoaded', () => {
    const carId = getUrlParam('car');
    if (carId) {
        const car = carsDatabase.find(c => c.id === parseInt(carId));
        if (car) {
            document.getElementById('vehicleCategory').value = car.category;
            updateVehicleOptions();
            setTimeout(() => {
                document.getElementById('vehicleModel').value = car.id;
                updatePrice();
            }, 100);
        }
    }

    // Add event listeners for calculations
    document.getElementById('vehicleModel').addEventListener('change', updatePrice);
    document.getElementById('pickupDate').addEventListener('change', calculateTotal);
    document.getElementById('returnDate').addEventListener('change', calculateTotal);
    document.getElementById('insurance').addEventListener('change', calculateTotal);
    document.getElementById('driver').addEventListener('change', calculateTotal);
    document.getElementById('chauffeur').addEventListener('change', calculateTotal);

    // Set minimum dates
    const today = getTodayDate();
    document.getElementById('pickupDate').min = today;
    document.getElementById('returnDate').min = today;
});

function updateVehicleOptions() {
    const category = document.getElementById('vehicleCategory').value;
    const vehicleModel = document.getElementById('vehicleModel');
    
    vehicleModel.innerHTML = '<option value="">-- Pilih Model --</option>';
    
    const filteredCars = carsDatabase.filter(car => car.category === category);
    
    filteredCars.forEach(car => {
        const option = document.createElement('option');
        option.value = car.id;
        option.textContent = `${car.brand} ${car.model} - ${formatCurrency(car.price)}/hari`;
        vehicleModel.appendChild(option);
    });
}

function updatePrice() {
    const vehicleId = parseInt(document.getElementById('vehicleModel').value);
    const car = carsDatabase.find(c => c.id === vehicleId);
    
    if (car) {
        document.getElementById('priceDisplay').textContent = formatCurrency(car.price);
        calculateTotal();
    }
}

function calculateTotal() {
    const vehicleId = parseInt(document.getElementById('vehicleModel').value);
    const car = carsDatabase.find(c => c.id === vehicleId);
    
    if (!car) {
        resetSummary();
        return;
    }

    const pickupDate = new Date(document.getElementById('pickupDate').value);
    const returnDate = new Date(document.getElementById('returnDate').value);
    
    let days = 0;
    if (pickupDate && returnDate && returnDate > pickupDate) {
        days = Math.ceil((returnDate - pickupDate) / (1000 * 60 * 60 * 24));
    }

    const dailyPrice = car.price;
    const subtotal = dailyPrice * days;
    
    // Calculate additional services
    const insurance = document.getElementById('insurance').checked ? (subtotal * 0.1) : 0;
    const driver = document.getElementById('driver').checked ? (150000 * days) : 0;
    const chauffeur = document.getElementById('chauffeur').checked ? 200000 : 0;
    
    const total = subtotal + insurance + driver + chauffeur;

    // Update summary
    document.getElementById('summaryDaily').textContent = formatCurrency(dailyPrice);
    document.getElementById('summaryDays').textContent = days + ' hari';
    document.getElementById('summarySubtotal').textContent = formatCurrency(subtotal);
    document.getElementById('summaryInsurance').textContent = formatCurrency(insurance);
    document.getElementById('summaryDriver').textContent = formatCurrency(driver);
    document.getElementById('summaryChauffeur').textContent = formatCurrency(chauffeur);
    document.getElementById('totalPrice').textContent = formatCurrency(total);
}

function resetSummary() {
    document.getElementById('summaryDaily').textContent = 'Rp 0';
    document.getElementById('summaryDays').textContent = '0 hari';
    document.getElementById('summarySubtotal').textContent = 'Rp 0';
    document.getElementById('summaryInsurance').textContent = 'Rp 0';
    document.getElementById('summaryDriver').textContent = 'Rp 0';
    document.getElementById('summaryChauffeur').textContent = 'Rp 0';
    document.getElementById('totalPrice').textContent = 'Rp 0';
}

function submitBooking(event) {
    event.preventDefault();

    // Collect form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        identityNumber: document.getElementById('identityNumber').value,
        vehicleId: document.getElementById('vehicleModel').value,
        pickupDate: document.getElementById('pickupDate').value,
        returnDate: document.getElementById('returnDate').value,
        pickupLocation: document.getElementById('pickupLocation').value,
        returnLocation: document.getElementById('returnLocation').value,
        insurance: document.getElementById('insurance').checked,
        driver: document.getElementById('driver').checked,
        chauffeur: document.getElementById('chauffeur').checked,
        notes: document.getElementById('notes').value,
        totalAmount: document.getElementById('totalPrice').textContent
    };

    // Validate critical fields
    if (!formData.fullName || !formData.email || !formData.phone || !formData.identityNumber) {
        alert('Mohon isi semua data pribadi yang diperlukan!');
        return;
    }

    if (!formData.vehicleId) {
        alert('Mohon pilih kendaraan!');
        return;
    }

    if (!formData.pickupDate || !formData.returnDate) {
        alert('Mohon isi tanggal pickup dan pengembalian!');
        return;
    }

    if (!formData.pickupLocation || !formData.returnLocation) {
        alert('Mohon pilih lokasi pickup dan pengembalian!');
        return;
    }

    // Validate date logic
    if (new Date(formData.returnDate) <= new Date(formData.pickupDate)) {
        alert('Tanggal pengembalian harus setelah tanggal pickup!');
        return;
    }

    // Get vehicle details
    const car = carsDatabase.find(c => c.id === parseInt(formData.vehicleId));
    
    // Create booking summary
    const bookingSummary = `
=== RINGKASAN PEMESANAN ===

INFORMASI PELANGGAN:
- Nama: ${formData.fullName}
- Email: ${formData.email}
- Telepon: ${formData.phone}
- No. Identitas: ${formData.identityNumber}

KENDARAAN:
- ${car.brand} ${car.model}
- Harga: ${formatCurrency(car.price)}/hari

PERIODE SEWA:
- Pickup: ${formatDate(formData.pickupDate)} (${formData.pickupLocation})
- Pengembalian: ${formatDate(formData.returnDate)} (${formData.returnLocation})

LAYANAN TAMBAHAN:
${formData.insurance ? '✓ Asuransi Comprehensive' : '✗ Asuransi Comprehensive'}
${formData.driver ? '✓ Supir Profesional' : '✗ Supir Profesional'}
${formData.chauffeur ? '✓ Pickup & Delivery' : '✗ Pickup & Delivery'}

CATATAN: ${formData.notes || 'Tidak ada'}

TOTAL: ${formData.totalAmount}

---
Proses pembayaran akan dilakukan di halaman berikutnya.
Terima kasih telah memilih HEELTON!
    `;

    console.log('Booking Data:', formData);
    alert(bookingSummary);

    // In production, send to server
    // fetch('/api/booking', { method: 'POST', body: JSON.stringify(formData) })
    //     .then(response => response.json())
    //     .then(data => {
    //         if (data.success) {
    //             window.location.href = '/payment.html?bookingId=' + data.bookingId;
    //         }
    //     })
    //     .catch(error => console.error('Error:', error));

    // For demo: simulate success
    setTimeout(() => {
        alert('Pemesanan berhasil dibuat! Silakan lanjutkan ke pembayaran.');
        // Reset form
        document.getElementById('bookingForm').reset();
    }, 500);
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

// Update return date minimum when pickup date changes
const pickupDateInput = document.getElementById('pickupDate');
if (pickupDateInput) {
    pickupDateInput.addEventListener('change', function() {
        document.getElementById('returnDate').min = this.value;
    });
}
