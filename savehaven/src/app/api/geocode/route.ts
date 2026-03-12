// /app/api/geocode/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { street, city, province, postalCode } = await request.json();

    if (!city || !province) {
      return NextResponse.json({ error: 'City and province required' }, { status: 400 });
    }

    const fullAddress = `${street ? `${street}, ` : ''}${city}, ${province}${postalCode ? ` ${postalCode}` : ''}, South Africa`;

    // Step 1: Geocode address to lat/lng (Nominatim)
    const geocodeUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(fullAddress)}&limit=1&addressdetails=1`;
    const geocodeResponse = await fetch(geocodeUrl, {
      headers: {
        'User-Agent': 'SafeHavenSA-App/1.0 (contact@safehaven.sa)', // Replace with your app's details
      },
    });

    if (!geocodeResponse.ok) {
      throw new Error('Geocoding failed');
    }

    const geocodeData = await geocodeResponse.json();
    if (geocodeData.length === 0) {
      return NextResponse.json({ error: 'Invalid address - no location found' }, { status: 400 });
    }

    const userLocation = {
      lat: parseFloat(geocodeData[0].lat),
      lng: parseFloat(geocodeData[0].lon),
    };

    // Step 2: Search for nearby police stations (bias to city/province)
    const searchQuery = `police station SAPS ${city} ${province}`;
    const searchUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=10&countrycodes=za&viewbox=${userLocation.lng - 0.05},${userLocation.lat - 0.05},${userLocation.lng + 0.05},${userLocation.lat + 0.05}&bounded=1`; // ~10km bounding box
    const searchResponse = await fetch(searchUrl, {
      headers: {
        'User-Agent': 'SafeHavenSA-App/1.0 (contact@safehaven.sa)',
      },
    });

    if (!searchResponse.ok) {
      throw new Error('Search failed');
    }

    const searchData = await searchResponse.json();

    // Filter and format top 5 (prioritize "police" in display_name)
    const stations = searchData
      .filter((place: any) => place.display_name.toLowerCase().includes('police') || place.display_name.toLowerCase().includes('saps'))
      .slice(0, 5)
      .map((place: any) => {
        const stationLat = parseFloat(place.lat);
        const stationLng = parseFloat(place.lon);
        const distance = calculateDistance(userLocation, { lat: stationLat, lng: stationLng }).toFixed(1);
        return {
          name: place.display_name.split(',')[0] || 'Unknown Station',
          address: place.display_name || '',
          distance: `${distance} km`,
        };
      });

    if (stations.length === 0) {
      return NextResponse.json({ error: 'No police stations found nearby. Try a broader search.' }, { status: 404 });
    }

    // Sort by distance (ascending)
    stations.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

    return NextResponse.json({ stations });
  } catch (error) {
    console.error('Nominatim error:', error);
    return NextResponse.json({ error: 'Failed to fetch stations. Please check your address and try again.' }, { status: 500 });
  }
}

// Haversine distance helper
function calculateDistance(loc1: { lat: number; lng: number }, loc2: { lat: number; lng: number }): number {
  const R = 6371; // Earth radius in km
  const dLat = (loc2.lat - loc1.lat) * (Math.PI / 180);
  const dLng = (loc2.lng - loc1.lng) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(loc1.lat * (Math.PI / 180)) * Math.cos(loc2.lat * (Math.PI / 180)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}