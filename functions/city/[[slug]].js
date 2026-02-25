// Cloudflare Pages Function for dynamic city pages
export async function onRequest(context) {
    const { params, env } = context;
    const citySlug = params.slug?.[0];

    if (!citySlug) {
        return new Response('City slug required', { status: 400 });
    }

    const citiesData = {
        "new-york": {
            "name": "New York",
            "state": "New York",
            "population": "8.3M",
            "nearby": ["brooklyn", "queens", "manhattan", "bronx"]
        },
        "los-angeles": {
            "name": "Los Angeles",
            "state": "California",
            "population": "3.9M",
            "nearby": ["santa-monica", "pasadena", "long-beach", "glendale"]
        },
        "chicago": {
            "name": "Chicago",
            "state": "Illinois",
            "population": "2.7M",
            "nearby": ["evanston", "naperville", "aurora", "joliet"]
        },
        "houston": {
            "name": "Houston",
            "state": "Texas",
            "population": "2.3M",
            "nearby": ["sugar-land", "pearland", "pasadena", "league-city"]
        },
        "miami": {
            "name": "Miami",
            "state": "Florida",
            "population": "470K",
            "nearby": ["miami-beach", "coral-gables", "hialeah", "fort-lauderdale"]
        }
    };

    const cityData = citiesData[citySlug];
    
    if (!cityData) {
        // Return 404 page
        const notFoundHtml = await fetch(new URL('/city-not-found.html', context.request.url));
        return new Response(await notFoundHtml.text(), {
            status: 404,
            headers: { 'Content-Type': 'text/html' }
        });
    }

    const cityPage = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${cityData.name} - Best Services in ${cityData.name}</title>
    <meta name="description" content="Find the best services in ${cityData.name}. We serve ${cityData.name} and surrounding areas with top-quality solutions.">
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-50">
    <div id="app"></div>

    <script src="/dynamo.js"></script>
    <script src="/components.js"></script>
    <script>
        const cityName = '${cityData.name}';
        const cityData = ${JSON.stringify(cityData)};
        
        dynamo.page('#app', '{% include header %} <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"> <h1 class="text-4xl font-bold text-gray-900 mb-4">{{ title }}</h1> <p class="text-lg text-gray-600 mb-8">{{ description }}</p> <section class="bg-white rounded-lg shadow p-6 mb-8"> <h2 class="text-2xl font-semibold text-gray-900 mb-4">Why Choose Us in {{ cityName }}?</h2> <ul class="space-y-3"> {% for reason in reasons %} <li class="flex items-start text-gray-700"><svg class="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg><span>{{ reason }}</span></li> {% endfor %} </ul> </section> <section class="bg-white rounded-lg shadow p-6 mb-8"> <h2 class="text-2xl font-semibold text-gray-900 mb-4">{{ cityName }} Statistics</h2> <div class="grid grid-cols-1 md:grid-cols-2 gap-4"> <div class="bg-blue-50 rounded-lg p-4"><p class="text-sm text-gray-600 mb-1">Population</p><p class="text-2xl font-bold text-blue-600">{{ population }}</p></div> <div class="bg-purple-50 rounded-lg p-4"><p class="text-sm text-gray-600 mb-1">State</p><p class="text-2xl font-bold text-purple-600">{{ state }}</p></div> </div> </section> <section class="bg-white rounded-lg shadow p-6"> <h2 class="text-2xl font-semibold text-gray-900 mb-4">Areas We Serve Near {{ cityName }}</h2> <ul class="grid grid-cols-2 md:grid-cols-4 gap-3"> {% for nearby in nearbyCities %} <li><a href="/city/{{ nearby }}" class="text-blue-600 hover:text-blue-800 hover:underline transition">{{ nearby }}</a></li> {% endfor %} </ul> </section> </main> {% include footer %}', {
            siteName: 'My Dynamic Site',
            year: new Date().getFullYear(),
            cityName: cityName,
            title: 'Best Services in ' + cityName,
            description: 'Looking for quality services in ' + cityName + '? We provide top-rated solutions to residents and businesses in ' + cityName + ' and the surrounding area.',
            reasons: [
                'Local experts serving ' + cityName + ' for over 10 years',
                'Fast response times in the ' + cityName + ' area',
                'Trusted by hundreds of ' + cityName + ' residents',
                'Competitive pricing for ' + cityName + ' customers'
            ],
            population: cityData.population || 'N/A',
            state: cityData.state || 'N/A',
            nearbyCities: cityData.nearby || [],
            cities: [
                { name: 'New York', slug: 'new-york' },
                { name: 'Los Angeles', slug: 'los-angeles' },
                { name: 'Chicago', slug: 'chicago' },
                { name: 'Houston', slug: 'houston' },
                { name: 'Miami', slug: 'miami' }
            ]
        });
    </script>
</body>
</html>`;

    return new Response(cityPage, {
        headers: { 'Content-Type': 'text/html' }
    });
}
