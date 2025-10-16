// Vercel Serverless Function to proxy WindBorne API
// This bypasses CORS restrictions by fetching server-side

export default async function handler(req, res) {
  const { hour } = req.query;
  
  // Validate hour parameter
  if (!hour || !hour.match(/^\d{2}\.json$/)) {
    return res.status(400).json({ error: 'Invalid hour parameter' });
  }
  
  try {
    const apiUrl = `https://a.windbornesystems.com/treasure/${hour}`;
    
    // Fetch from WindBorne API server-side (no CORS issues)
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      return res.status(response.status).json({ error: 'Failed to fetch from WindBorne API' });
    }
    
    const data = await response.json();
    
    // Return data with CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');
    res.setHeader('Cache-Control', 's-maxage=300'); // Cache for 5 minutes
    
    return res.status(200).json(data);
    
  } catch (error) {
    console.error('Error proxying WindBorne API:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

