dynamo.page('#app', `
    {% include header %}
    
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">{{ title }}</h2>
        <p class="text-lg text-gray-600 mb-8">Welcome, {{ user.name }}!</p>
        
        <div class="bg-white rounded-lg shadow p-6 mb-8">
            <input type="text" dy-model="username" placeholder="Type your name" 
                   class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <p class="mt-4 text-gray-700">Hello, <span dy-bind="username" class="font-semibold text-blue-600">Guest</span>!</p>
        </div>
        
        <button dy-get="api/items.json" dy-target="#items" dy-swap="innerHTML"
                class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition shadow-sm">
            Load Items
        </button>
        
        <div id="items" class="mt-6">
            <ul class="bg-white rounded-lg shadow divide-y divide-gray-200">
                {% for item in items %}
                <li class="px-6 py-4 text-gray-700">{{ item }}</li>
                {% endfor %}
            </ul>
        </div>
        
        {% if showMessage %}
        <p class="message mt-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">{{ message }}</p>
        {% endif %}
    </main>
    
    {% include footer %}
`, {
    siteName: 'My Dynamic Site',
    year: new Date().getFullYear(),
    title: 'Welcome Home',
    user: { name: 'Developer' },
    items: ['First item', 'Second item', 'Third item'],
    showMessage: true,
    message: 'This is dynamically rendered!',
    cities: [
        { name: 'New York', slug: 'new-york' },
        { name: 'Los Angeles', slug: 'los-angeles' },
        { name: 'Chicago', slug: 'chicago' },
        { name: 'Houston', slug: 'houston' },
        { name: 'Miami', slug: 'miami' }
    ]
});
