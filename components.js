// Define global components
dynamo.component('header', `
    <header class="bg-white shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div class="flex justify-between items-center">
                <h1 class="text-2xl font-bold text-gray-900">{{ siteName }}</h1>
                <nav class="flex gap-6">
                    <a href="/" class="text-gray-600 hover:text-gray-900 transition">Home</a>
                    <a href="/about" class="text-gray-600 hover:text-gray-900 transition">About</a>
                </nav>
            </div>
        </div>
    </header>
`);

dynamo.component('footer', `
    <footer class="bg-gray-800 text-white mt-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div class="cities mb-6">
                <h3 class="text-lg font-semibold mb-4">Explore Cities</h3>
                <ul class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {% for city in cities %}
                    <li>
                        <a href="/city/{{ city.slug }}" class="text-blue-400 hover:text-blue-300 transition">
                            {{ city.name }}
                        </a>
                    </li>
                    {% endfor %}
                </ul>
            </div>
            <div class="border-t border-gray-700 pt-6">
                <p class="text-gray-400 text-sm">&copy; {{ year }} {{ siteName }}. All rights reserved.</p>
            </div>
        </div>
    </footer>
`);
