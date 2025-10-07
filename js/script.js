document.addEventListener('DOMContentLoaded', () => {
    // === ELEMEN DOM ===
    const addDestinationBtn = document.getElementById('add-destination-btn');
    const modal = document.getElementById('form-modal');
    const closeBtn = document.querySelector('.close-btn');
    const destinationForm = document.getElementById('destination-form');
    const destinationList = document.getElementById('destination-list');
    const modalTitle = document.getElementById('modal-title');
    const destinationIdInput = document.getElementById('destination-id');

    // === STATE APLIKASI (DATABASE LOKAL) ===
    let destinations = JSON.parse(localStorage.getItem('destinations')) || [
        // Data Awal (contoh)
        {
            id: 1,
            name: 'Raja Ampat',
            location: 'Papua Barat, Indonesia',
            image: 'https://images.unsplash.com/photo-1588675646184-f5b0b3b64c75?q=80&w=2070&auto=format&fit=crop',
            description: 'Kepulauan yang menjadi surga bagi para penyelam dengan keindahan bawah lautnya yang memukau.'
        },
        {
            id: 2,
            name: 'Gunung Bromo',
            location: 'Jawa Timur, Indonesia',
            image: 'https://images.unsplash.com/photo-1596203982405-b3e515781a7c?q=80&w=1974&auto=format&fit=crop',
            description: 'Gunung berapi aktif yang terkenal dengan pemandangan matahari terbitnya yang spektakuler.'
        }
    ];

    // === FUNGSI ===

    // Menyimpan data ke localStorage
    const saveDestinations = () => {
        localStorage.setItem('destinations', JSON.stringify(destinations));
    };

    // Merender (menampilkan) semua destinasi ke halaman
    const renderDestinations = () => {
        destinationList.innerHTML = ''; // Kosongkan dulu listnya
        if (destinations.length === 0) {
            destinationList.innerHTML = '<p>Belum ada destinasi. Silakan tambahkan!</p>';
            return;
        }

        destinations.forEach(dest => {
            const card = document.createElement('div');
            card.className = 'destination-card';
            card.innerHTML = `
                <img src="${dest.image}" alt="${dest.name}">
                <div class="card-content">
                    <h3>${dest.name}</h3>
                    <p>${dest.location}</p>
                    <p class="description">${dest.description}</p>
                    <div class="card-actions">
                        <button class="action-btn edit-btn" data-id="${dest.id}">Edit</button>
                        <button class="action-btn delete-btn" data-id="${dest.id}">Hapus</button>
                    </div>
                </div>
            `;
            destinationList.appendChild(card);
        });
    };

    // Menampilkan Modal
    const openModal = (mode = 'add', data = null) => {
        destinationForm.reset();
        if (mode === 'add') {
            modalTitle.textContent = 'Tambah Destinasi Baru';
            destinationIdInput.value = '';
        } else if (mode === 'edit' && data) {
            modalTitle.textContent = 'Edit Destinasi';
            destinationIdInput.value = data.id;
            document.getElementById('name').value = data.name;
            document.getElementById('location').value = data.location;
            document.getElementById('image').value = data.image;
            document.getElementById('description').value = data.description;
        }
        modal.style.display = 'block';
    };

    // Menutup Modal
    const closeModal = () => {
        modal.style.display = 'none';
    };

    // === EVENT LISTENERS ===

    // Tombol "Tambah Destinasi"
    addDestinationBtn.addEventListener('click', () => openModal('add'));

    // Tombol close pada modal
    closeBtn.addEventListener('click', closeModal);

    // Klik di luar modal akan menutupnya
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Submit form (Create & Update)
    destinationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const id = destinationIdInput.value;
        const newDest = {
            name: document.getElementById('name').value,
            location: document.getElementById('location').value,
            image: document.getElementById('image').value,
            description: document.getElementById('description').value,
        };

        if (id) {
            // UPDATE
            destinations = destinations.map(dest => dest.id == id ? { ...dest, ...newDest } : dest);
        } else {
            // CREATE
            newDest.id = Date.now(); // ID unik sederhana
            destinations.push(newDest);
        }

        saveDestinations();
        renderDestinations();
        closeModal();
    });

    // Event listener untuk tombol Edit dan Hapus (menggunakan event delegation)
    destinationList.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        if (e.target.classList.contains('delete-btn')) {
            // DELETE
            if (confirm('Apakah Anda yakin ingin menghapus destinasi ini?')) {
                destinations = destinations.filter(dest => dest.id != id);
                saveDestinations();
                renderDestinations();
            }
        } else if (e.target.classList.contains('edit-btn')) {
            // EDIT
            const destToEdit = destinations.find(dest => dest.id == id);
            openModal('edit', destToEdit);
        }
    });

    // === INISIALISASI APLIKASI ===
    renderDestinations();
});