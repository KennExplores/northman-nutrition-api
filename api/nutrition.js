// Vercel Serverless Function - USDA FoodData Central API Proxy
// This keeps your API key secure and never exposed in public code

export default async function handler(req, res) {
  // Enable CORS so your GitHub Pages app can call this
  res.setHeader('Access-Control-Allow-Origin', 'https://kennexplores.github.io');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Credentials', 'true');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ error: 'Missing query parameter' });
  }

  try {
    // Your USDA API key stored securely in Vercel environment variable
    const apiKey = process.env.USDA_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: 'API key not configured' });
    }

    // Search USDA FoodData Central
    const searchUrl = `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${apiKey}&query=${encodeURIComponent(query)}&pageSize=10&dataType=Foundation,SR Legacy,Survey (FNDDS)`;

    console.log('Searching USDA for:', query);

    const response = await fetch(searchUrl);
    
    if (!response.ok) {
      throw new Error(`USDA API error: ${response.status}`);
    }

    const data = await response.json();

    // Return the results
    return res.status(200).json({
      success: true,
      totalHits: data.totalHits,
      foods: data.foods || []
    });

  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ 
      error: 'Failed to search nutrition database',
      details: error.message 
    });
  }
}
