<!-- Memanggil komponen layout admin -->
<x-admin-layout>
    <div class="mb-6">
        <h2 class="font-semibold text-2xl text-gray-800 leading-tight">
            {{ $title ?? 'Daftar Produk' }}
        </h2>
    </div>

    <div class="shadow px-6 py-4 bg-white rounded-lg">
        <!-- Tombol Aksi -->
        <div class="grid grid-cols-12 mb-4">
            <div class="col-span-6 flex gap-2">
                <!-- Tombol Tambah -->
                <a href="{{ route('product.create') }}">
                    <button class="px-4 py-3 text-sm rounded-md text-purple-600 font-semibold border border-purple-300 hover:text-white hover:bg-purple-600 transition">
                        Tambah
                    </button>
                </a>

                <!-- Tombol Publish (contoh placeholder) -->
                <form id="bulkPublishForm" action="{{ route('product.bulkPublish') }}" method="POST">
                    @csrf
                    <input type="hidden" name="ids" id="publish_ids">
                    <button type="submit" class="px-4 py-2 border border-green-500 text-green-600 rounded-lg hover:bg-green-500 hover:text-white">
                        Publish
                    </button>
                </form>

                <!-- Tombol Unpublish -->
                <form id="bulkUnpublishForm" action="{{ route('product.bulkUnpublish') }}" method="POST">
                    @csrf
                    <input type="hidden" name="ids" id="unpublish_ids">
                    <button type="submit"
                        class="px-4 py-2 border border-yellow-500 text-yellow-600 rounded-lg hover:bg-yellow-500 hover:text-white">
                        Unpublish
                    </button>
                </form>

                <!-- Tombol Delete (contoh placeholder) -->
                <form id="bulk-delete-form" action="{{ route('product.bulkDelete') }}" method="POST">
                    @csrf
                    @method('DELETE')

                    <button type="submit" class="px-4 py-3 text-sm rounded text-red-600 font-semibold border border-red-200
        hover:text-white hover:bg-red-600 hover:border-transparent focus:outline-none">
                        Delete
                    </button>
                </form>
            </div>

            <!-- Pencarian -->
            <div class="col-span-6 flex justify-end">
                <form action="{{ route('product.index') }}" method="GET" id="filterForm">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <div>
                            <select id="category_id" name="category_id"
                                class="block w-full py-2 px-4 border border-gray-300 bg-white rounded-l-2xl shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                                <option value="">Pilih Kategori</option>
                                @foreach ($categories as $item)
                                <option value="{{ $item->category_id }}"
                                    {{ request('category_id') == $item->category_id ? 'selected' : '' }}>
                                    {{ $item->category }}
                                </option>
                                @endforeach
                            </select>
                        </div>

                        <div class="flex">
                            <input type="text" name="s" value="{{ request('s') }}"
                                placeholder="Cari produk..."
                                class="px-4 py-2 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-l-md">
                            <button type="submit"
                                class="rounded-r-md border border-l-0 px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700">
                                Cari
                            </button>
                        </div>
                    </div>
                </form>
                <script>
                    // Submit otomatis ketika kategori berubah
                    document.getElementById('category_id').addEventListener('change', function() {
                        document.getElementById('filterForm').submit();
                    });
                </script>
            </div>
        </div>

        <!-- Tabel Produk -->
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 text-sm">
                <thead class="bg-gray-100">
                    <tr>
                        <th class="px-6 py-3 text-left font-medium text-gray-600 uppercase">Nama</th>
                        <th class="px-6 py-3 text-left font-medium text-gray-600 uppercase">Harga</th>
                        <th class="px-6 py-3 text-left font-medium text-gray-600 uppercase">Stok</th>
                        <th class="px-6 py-3 text-left font-medium text-gray-600 uppercase">Kategori</th>
                        <th class="px-6 py-3 text-left font-medium text-gray-600 uppercase">Status</th>
                        <th class="px-6 py-3 text-right font-medium text-gray-600 uppercase">Aksi</th>
                    </tr>
                </thead>

                <tbody class="bg-white divide-y divide-gray-200">
                    @forelse ($products as $item)
                    <tr class="hover:bg-gray-50 transition">
                        <!-- Kolom Nama + Foto -->
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex items-center">
                                <!-- Checkbox untuk delete massal -->
                                <input type="checkbox" name="ids[]" value="{{ $item->product_id }}" class="product-checkbox mr-3 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">

                                <!-- Foto Produk -->
                                <div class="flex-shrink-0 h-12 w-12">
                                    <img src="{{ asset($item->img) }}" alt="{{ $item->name }}" class="h-12 w-12 rounded-md object-cover shadow-sm border">
                                </div>

                                <!-- Nama Produk -->
                                <div class="ml-4">
                                    <div class="text-sm font-semibold text-gray-900">{{ $item->name }}</div>
                                </div>
                            </div>
                        </td>

                        <!-- Kolom Harga -->
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            <div class="text-gray-900 font-semibold">Rp {{ number_format($item->price, 0, ',', '.') }}</div>
                        </td>

                        <!-- Kolom Stok -->
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-center">
                            {{ $item->stock }}
                        </td>

                        <!-- Kolom Kategori -->
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                            {{ $item->category->category ?? 'Tanpa Kategori' }}
                        </td>

                        <td class="px-6 py-4 whitespace-nowrap text-sm">
                            @if($item->is_published)
                            <span class="text-green-600 font-semibold">Published</span>
                            @else
                            <span class="text-gray-400 italic">Draft</span>
                            @endif
                        </td>

                        <!-- Kolom Aksi -->
                        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <a href="{{ route('product.edit', $item->product_id) }}"
                                class="text-indigo-600 hover:text-indigo-900 font-medium mr-3">
                                Edit
                            </a>

                            <form action="{{ route('product.destroy', $item->product_id) }}"
                                method="POST"
                                class="inline">
                                @csrf
                                @method('DELETE')
                                <button type="submit"
                                    onclick="return confirm('Yakin ingin menghapus produk ini?')"
                                    class="text-red-600 hover:text-red-800 font-medium">
                                    Del
                                </button>
                            </form>
                        </td>
                    </tr>
                    @empty
                    <tr>
                        <td colspan="5" class="px-6 py-4 text-center text-gray-500">
                            Tidak ada produk ditemukan.
                        </td>
                    </tr>
                    @endforelse
                </tbody>

            </table>
            <script>
                document.addEventListener('DOMContentLoaded', function() {
                    // Fungsi umum untuk menangani semua aksi bulk (publish, unpublish, delete)
                    function handleBulkAction(formId, actionType) {
                        const form = document.getElementById(formId);
                        if (!form) return;

                        form.addEventListener('submit', function(e) {
                            e.preventDefault();

                            // Ambil semua checkbox yang dicentang di halaman saat ini
                            const ids = Array.from(document.querySelectorAll('.product-checkbox:checked'))
                                .map(cb => cb.value);

                            if (ids.length === 0) {
                                alert(`Pilih minimal satu produk untuk di${actionType}.`);
                                return;
                            }

                            // Pesan konfirmasi berbeda untuk setiap aksi
                            let confirmMessage = '';
                            switch (actionType) {
                                case 'publish':
                                    confirmMessage = 'Yakin ingin mempublish produk yang dipilih?';
                                    break;
                                case 'unpublish':
                                    confirmMessage = 'Yakin ingin mengubah produk yang dipilih menjadi draft (unpublish)?';
                                    break;
                                case 'delete':
                                    confirmMessage = 'Yakin ingin menghapus produk yang dipilih?';
                                    break;
                            }

                            if (!confirm(confirmMessage)) return;
                            form.querySelectorAll('input[name="ids[]"], input[name="ids"]').forEach(el => el.remove());

                            // Tambahkan input hidden baru untuk setiap ID yang dipilih
                            ids.forEach(id => {
                                const input = document.createElement('input');
                                input.type = 'hidden';
                                input.name = 'ids[]';
                                input.value = id;
                                form.appendChild(input);
                            });
                            form.submit();
                        });
                    }
                    // Jalankan fungsi untuk semua form
                    handleBulkAction('bulkPublishForm', 'publish');
                    handleBulkAction('bulkUnpublishForm', 'unpublish');
                    handleBulkAction('bulk-delete-form', 'delete');
                });
            </script>

        </div>

        <!-- Pagination -->
        <div class="mt-4">
            {{ $products->links() }}
        </div>

    </div>
</x-admin-layout>