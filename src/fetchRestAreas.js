const apiKey = process.env.ONTARIO_511_API_KEY;

const url = `https://511on.ca/api/v2/get/truckrestareas?key=${encodeURIComponent(apiKey)}`;

const response = await fetch(url);

if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
}

const restAreas = await response.json();

const types = restAreas.map(area => area.Type);

const uniqueTypes = [...new Set(types)];

console.log(uniqueTypes);

const categoryCounts = restAreas.reduce((counts, area) => {
    counts[area.Type] = (counts[area.Type] ?? 0) + 1;
    return counts;
}, {});

console.table(categoryCounts);