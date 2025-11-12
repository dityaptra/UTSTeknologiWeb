<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Daftar Produk</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Tailwind CSS -->
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">

    <!-- Google Font (optional) -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">

    <style>
        body {
            font-family: 'Inter', sans-serif;
        }
        .card:hover img {
            transform: scale(1.05);
        }
    </style>
</head>
<body class="bg-gray-50 text-gray-800">

    <!-- Header -->
    <header class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
        <div class="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center">
            <h1 class="text-3xl font-bold mb-2 sm:mb-0">Daftar Produk</h1>
        </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto py-10 px-6">
        <!-- Placeholder saat loading -->
        <div id="loading" class="text-center py-10 text-gray-500">⏳ Memuat data produk...</div>

        <!-- Grid Produk -->
        <div id="product-list" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <!-- Produk akan dimuat lewat JavaScript -->
        </div>

        <!-- Pesan Error -->
        <div id="error" class="text-center py-10 text-red-500 hidden">
            ⚠️ Gagal memuat produk. Silakan coba lagi nanti.
        </div>
    </main>

    <!-- Footer -->
    <footer class="mt-10 bg-gray-800 text-gray-300 py-6 text-center text-sm">
        © {{ date('Y') }} Laravel Product Showcase.
    </footer>

    <!-- Script -->
    <script>
        async function loadProducts() {
            const container = document.getElementById('product-list');
            const loading = document.getElementById('loading');
            const errorBox = document.getElementById('error');

            try {
                const response = await fetch('/api/products');
                const data = await response.json();

                if (!data.data || data.data.length === 0) {
                    loading.textContent = 'Tidak ada produk ditemukan.';
                    return;
                }

                const products = data.data;
                loading.style.display = 'none';
                container.classList.remove('hidden');

                products.forEach(product => {
                    const card = document.createElement('div');
                    card.className = 'card bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transform hover:-translate-y-1 transition duration-300';

                    const imgSrc = product.img && product.img.startsWith('http')
                        ? product.img
                        : `/storage/${product.img ?? 'no-image.jpg'}`;

                    card.innerHTML = `
                        <div class="relative overflow-hidden">
                            <img src="${imgSrc}" alt="${product.name}" 
                                 class="w-full h-48 object-cover transition-transform duration-300">
                        </div>
                        <div class="p-4">
                            <h2 class="text-lg font-semibold mb-1 truncate">${product.name}</h2>
                            <p class="text-gray-500 text-sm line-clamp-2 mb-2">${product.description ?? 'Tidak ada deskripsi.'}</p>
                            <div class="flex justify-between items-center">
                                <span class="text-indigo-600 font-bold">Rp ${Number(product.price).toLocaleString('id-ID')}</span>
                                <span class="text-xs text-gray-400">Stok: ${product.stock ?? 0}</span>
                            </div>
                            <p class="text-xs text-gray-400 mt-1 italic">${product.category?.name ?? 'Tanpa Kategori'}</p>
                        </div>
                    `;

                    container.appendChild(card);
                });
            } catch (error) {
                console.error('Gagal memuat produk:', error);
                loading.style.display = 'none';
                errorBox.classList.remove('hidden');
            }
        }

        loadProducts();
    </script>

</body>
</html>
