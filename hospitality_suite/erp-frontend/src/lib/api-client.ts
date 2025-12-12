
export interface Venue {
  id: string;
  name: string;
  type: 'bowling' | 'arcade' | 'vr' | 'dining' | 'cinema';
  rating: number;
  priceRange: '$$' | '$$$' | '$$$$';
  distance: string;
  nextAvailable: string;
  imageUrl: string;
  features: string[];
  immersiveUrl?: string; // Optional URL for 3D/Video preview
}

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000/api/v1';

export async function fetchVenues(type?: string): Promise<Venue[]> {
  console.log(`[Real API] Fetching venues of type: ${type || 'all'} from ${BACKEND_URL}`);
  
  try {
    // Check health first
    const health = await fetch(`${BACKEND_URL.replace('/api/v1', '')}/health`, { next: { revalidate: 0 } });
    if (!health.ok) {
        throw new Error('Backend service is unhealthy');
    }

    // Real API Call
    const response = await fetch(`${BACKEND_URL}/settings/property`, { 
        cache: 'no-store',
        headers: {
            'Content-Type': 'application/json',
            // Add auth token if needed
        }
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Transform Backend Data to Agent Venue Interface
    // Assuming backend returns a different shape, we map it here.
    // If backend returns nothing or empty, we return empty array.
    
    if (!data || !data.properties) {
        return [];
    }

    return data.properties.map((prop: any) => ({
        id: prop.id,
        name: prop.name,
        type: prop.type?.toLowerCase() || 'entertainment',
        rating: prop.rating || 4.5, // Default if missing in DB
        priceRange: prop.price_level || '$$',
        distance: '0.5 mi', // Needs geolocation logic
        nextAvailable: 'Tonight', // Needs real availability logic
        imageUrl: prop.images?.[0] || '/images/placeholder-venue.jpg',
        features: prop.amenities || [],
        immersiveUrl: prop.virtual_tour_url
    }));

  } catch (error) {
    console.error('[Critical] Backend Connection Failed:', error);
    // Enterprise Grade: Throw the error up so the UI handles it. Do NOT return mock data.
    throw new Error('Service Temporarily Unavailable: Could not connect to venue database.');
  }
}

export async function createBooking(bookingData: any) {
    try {
        const response = await fetch(`${BACKEND_URL}/reservations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData),
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Booking failed');
        }
        
        return await response.json();
    } catch (error) {
        console.error('[Critical] Booking API Error:', error);
        throw error;
    }
}
