dynamo.page('#app', `
    {% include header %}
    
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">{{ pageTitle }}</h2>
        <p class="text-lg text-gray-600 mb-8">{{ description }}</p>
        
        <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">Team Members</h3>
            <ul class="space-y-2">
                {% for member in team %}
                <li class="flex items-center text-gray-700">
                    <span class="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    {{ member }}
                </li>
                {% endfor %}
            </ul>
        </div>
    </main>
    
    {% include footer %}
`, {
    siteName: 'My Dynamic Site',
    year: new Date().getFullYear(),
    pageTitle: 'About Us',
    description: 'We build amazing things with simple tools.',
    team: ['Alice', 'Bob', 'Charlie'],
    cities: [
        { name: 'New York', slug: 'new-york' },
        { name: 'Los Angeles', slug: 'los-angeles' },
        { name: 'Chicago', slug: 'chicago' },
        { name: 'Houston', slug: 'houston' },
        { name: 'Miami', slug: 'miami' }
    ]
});
