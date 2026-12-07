// src/engine/places.js
// Searchable directory of 85+ major Indian and global cities with coordinates and timezones

export const citiesDirectory = [
  // Madhya Pradesh / Central India
  { name: 'Indore', state: 'Madhya Pradesh', country: 'India', lat: 22.7196, lon: 75.8577, tz: 5.5 },
  { name: 'Bhopal', state: 'Madhya Pradesh', country: 'India', lat: 23.2599, lon: 77.4126, tz: 5.5 },
  { name: 'Vidisha', state: 'Madhya Pradesh', country: 'India', lat: 23.5251, lon: 77.8081, tz: 5.5 },
  { name: 'Ganj Basoda', state: 'Madhya Pradesh', country: 'India', lat: 23.8543, lon: 77.9347, tz: 5.5 },
  { name: 'Sironj', state: 'Madhya Pradesh', country: 'India', lat: 24.1032, lon: 77.6908, tz: 5.5 },
  { name: 'Raisen', state: 'Madhya Pradesh', country: 'India', lat: 23.3315, lon: 77.7824, tz: 5.5 },
  { name: 'Sehore', state: 'Madhya Pradesh', country: 'India', lat: 23.2032, lon: 77.0844, tz: 5.5 },
  { name: 'Ujjain', state: 'Madhya Pradesh', country: 'India', lat: 23.1765, lon: 75.7885, tz: 5.5 },
  { name: 'Dewas', state: 'Madhya Pradesh', country: 'India', lat: 22.9676, lon: 76.0534, tz: 5.5 },
  { name: 'Ratlam', state: 'Madhya Pradesh', country: 'India', lat: 23.3315, lon: 75.0367, tz: 5.5 },
  { name: 'Khandwa', state: 'Madhya Pradesh', country: 'India', lat: 21.8314, lon: 76.3498, tz: 5.5 },
  { name: 'Khargone', state: 'Madhya Pradesh', country: 'India', lat: 21.8235, lon: 75.6102, tz: 5.5 },
  { name: 'Burhanpur', state: 'Madhya Pradesh', country: 'India', lat: 21.3104, lon: 76.2280, tz: 5.5 },
  { name: 'Mandsaur', state: 'Madhya Pradesh', country: 'India', lat: 24.0768, lon: 75.0693, tz: 5.5 },
  { name: 'Neemuch', state: 'Madhya Pradesh', country: 'India', lat: 24.4764, lon: 74.8624, tz: 5.5 },
  { name: 'Dhar', state: 'Madhya Pradesh', country: 'India', lat: 22.6013, lon: 75.3025, tz: 5.5 },
  { name: 'Jabalpur', state: 'Madhya Pradesh', country: 'India', lat: 23.1815, lon: 79.9864, tz: 5.5 },
  { name: 'Gwalior', state: 'Madhya Pradesh', country: 'India', lat: 26.2183, lon: 78.1828, tz: 5.5 },
  { name: 'Sagar', state: 'Madhya Pradesh', country: 'India', lat: 23.8388, lon: 78.7378, tz: 5.5 },
  { name: 'Damoh', state: 'Madhya Pradesh', country: 'India', lat: 23.8323, lon: 79.4422, tz: 5.5 },
  { name: 'Katni', state: 'Madhya Pradesh', country: 'India', lat: 23.8343, lon: 80.3894, tz: 5.5 },
  { name: 'Satna', state: 'Madhya Pradesh', country: 'India', lat: 24.5824, lon: 80.8286, tz: 5.5 },
  { name: 'Rewa', state: 'Madhya Pradesh', country: 'India', lat: 24.5362, lon: 81.3037, tz: 5.5 },
  { name: 'Narmadapuram (Hoshangabad)', state: 'Madhya Pradesh', country: 'India', lat: 22.7519, lon: 77.7289, tz: 5.5 },
  { name: 'Itarsi', state: 'Madhya Pradesh', country: 'India', lat: 22.6143, lon: 77.7667, tz: 5.5 },
  { name: 'Betul', state: 'Madhya Pradesh', country: 'India', lat: 21.9010, lon: 77.8961, tz: 5.5 },
  { name: 'Chhindwara', state: 'Madhya Pradesh', country: 'India', lat: 22.0574, lon: 78.9382, tz: 5.5 },
  { name: 'Shivpuri', state: 'Madhya Pradesh', country: 'India', lat: 25.4235, lon: 77.6611, tz: 5.5 },
  { name: 'Guna', state: 'Madhya Pradesh', country: 'India', lat: 24.6471, lon: 77.3112, tz: 5.5 },
  { name: 'Ashoknagar', state: 'Madhya Pradesh', country: 'India', lat: 24.5761, lon: 77.7280, tz: 5.5 },
  { name: 'Morena', state: 'Madhya Pradesh', country: 'India', lat: 26.4998, lon: 77.9912, tz: 5.5 },
  { name: 'Chhatarpur', state: 'Madhya Pradesh', country: 'India', lat: 24.9178, lon: 79.5887, tz: 5.5 },
  { name: 'Singrauli', state: 'Madhya Pradesh', country: 'India', lat: 24.1992, lon: 82.6645, tz: 5.5 },
  { name: 'Shahdol', state: 'Madhya Pradesh', country: 'India', lat: 23.2981, lon: 81.3612, tz: 5.5 },

  // Major Indian Metros and Capitals
  { name: 'Delhi / New Delhi', state: 'Delhi', country: 'India', lat: 28.6139, lon: 77.2090, tz: 5.5 },
  { name: 'Mumbai', state: 'Maharashtra', country: 'India', lat: 19.0760, lon: 72.8777, tz: 5.5 },
  { name: 'Bengaluru / Bangalore', state: 'Karnataka', country: 'India', lat: 12.9716, lon: 77.5946, tz: 5.5 },
  { name: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5726, lon: 88.3639, tz: 5.5 },
  { name: 'Chennai', state: 'Tamil Nadu', country: 'India', lat: 13.0827, lon: 80.2707, tz: 5.5 },
  { name: 'Hyderabad', state: 'Telangana', country: 'India', lat: 17.3850, lon: 78.4867, tz: 5.5 },
  { name: 'Ahmedabad', state: 'Gujarat', country: 'India', lat: 23.0225, lon: 72.5714, tz: 5.5 },
  { name: 'Pune', state: 'Maharashtra', country: 'India', lat: 18.5204, lon: 73.8567, tz: 5.5 },
  { name: 'Jaipur', state: 'Rajasthan', country: 'India', lat: 26.9124, lon: 75.7873, tz: 5.5 },
  { name: 'Lucknow', state: 'Uttar Pradesh', country: 'India', lat: 26.8467, lon: 80.9462, tz: 5.5 },
  { name: 'Varanasi / Kashi', state: 'Uttar Pradesh', country: 'India', lat: 25.3176, lon: 82.9739, tz: 5.5 },
  { name: 'Prayagraj / Allahabad', state: 'Uttar Pradesh', country: 'India', lat: 25.4358, lon: 81.8463, tz: 5.5 },
  { name: 'Ayodhya', state: 'Uttar Pradesh', country: 'India', lat: 26.7922, lon: 82.1998, tz: 5.5 },
  { name: 'Kanpur', state: 'Uttar Pradesh', country: 'India', lat: 26.4499, lon: 80.3319, tz: 5.5 },
  { name: 'Agra', state: 'Uttar Pradesh', country: 'India', lat: 27.1767, lon: 78.0081, tz: 5.5 },
  { name: 'Mathura', state: 'Uttar Pradesh', country: 'India', lat: 27.4924, lon: 77.6737, tz: 5.5 },
  { name: 'Haridwar', state: 'Uttarakhand', country: 'India', lat: 29.9457, lon: 78.1642, tz: 5.5 },
  { name: 'Dehradun', state: 'Uttarakhand', country: 'India', lat: 30.3165, lon: 78.0322, tz: 5.5 },
  { name: 'Rishikesh', state: 'Uttarakhand', country: 'India', lat: 30.0869, lon: 78.2676, tz: 5.5 },
  { name: 'Chandigarh', state: 'Chandigarh', country: 'India', lat: 30.7333, lon: 76.7794, tz: 5.5 },
  { name: 'Amritsar', state: 'Punjab', country: 'India', lat: 31.6340, lon: 74.8723, tz: 5.5 },
  { name: 'Ludhiana', state: 'Punjab', country: 'India', lat: 30.9010, lon: 75.8573, tz: 5.5 },
  { name: 'Shimla', state: 'Himachal Pradesh', country: 'India', lat: 31.1048, lon: 77.1734, tz: 5.5 },
  { name: 'Jammu', state: 'Jammu and Kashmir', country: 'India', lat: 32.7266, lon: 74.8570, tz: 5.5 },
  { name: 'Srinagar', state: 'Jammu and Kashmir', country: 'India', lat: 34.0837, lon: 74.7973, tz: 5.5 },
  { name: 'Patna', state: 'Bihar', country: 'India', lat: 25.5941, lon: 85.1376, tz: 5.5 },
  { name: 'Gaya', state: 'Bihar', country: 'India', lat: 24.7914, lon: 85.0002, tz: 5.5 },
  { name: 'Ranchi', state: 'Jharkhand', country: 'India', lat: 23.3441, lon: 85.3096, tz: 5.5 },
  { name: 'Jamshedpur', state: 'Jharkhand', country: 'India', lat: 22.8046, lon: 86.2029, tz: 5.5 },
  { name: 'Bhubaneswar', state: 'Odisha', country: 'India', lat: 20.2961, lon: 85.8245, tz: 5.5 },
  { name: 'Puri', state: 'Odisha', country: 'India', lat: 19.8135, lon: 85.8312, tz: 5.5 },
  { name: 'Raipur', state: 'Chhattisgarh', country: 'India', lat: 21.2514, lon: 81.6296, tz: 5.5 },
  { name: 'Bilaspur', state: 'Chhattisgarh', country: 'India', lat: 22.0797, lon: 82.1409, tz: 5.5 },
  { name: 'Nagpur', state: 'Maharashtra', country: 'India', lat: 21.1458, lon: 79.0882, tz: 5.5 },
  { name: 'Nashik', state: 'Maharashtra', country: 'India', lat: 19.9975, lon: 73.7898, tz: 5.5 },
  { name: 'Shirdi', state: 'Maharashtra', country: 'India', lat: 19.7667, lon: 74.4766, tz: 5.5 },
  { name: 'Kolhapur', state: 'Maharashtra', country: 'India', lat: 16.7050, lon: 74.2433, tz: 5.5 },
  { name: 'Surat', state: 'Gujarat', country: 'India', lat: 21.1702, lon: 72.8311, tz: 5.5 },
  { name: 'Vadodara', state: 'Gujarat', country: 'India', lat: 22.3072, lon: 73.1812, tz: 5.5 },
  { name: 'Rajkot', state: 'Gujarat', country: 'India', lat: 22.3039, lon: 70.8022, tz: 5.5 },
  { name: 'Jodhpur', state: 'Rajasthan', country: 'India', lat: 26.2389, lon: 73.0243, tz: 5.5 },
  { name: 'Udaipur', state: 'Rajasthan', country: 'India', lat: 24.5854, lon: 73.7125, tz: 5.5 },
  { name: 'Kota', state: 'Rajasthan', country: 'India', lat: 25.2138, lon: 75.8648, tz: 5.5 },
  { name: 'Ajmer', state: 'Rajasthan', country: 'India', lat: 26.4499, lon: 74.6399, tz: 5.5 },
  { name: 'Guwahati', state: 'Assam', country: 'India', lat: 26.1445, lon: 91.7362, tz: 5.5 },
  { name: 'Kochi / Cochin', state: 'Kerala', country: 'India', lat: 9.9312, lon: 76.2673, tz: 5.5 },
  { name: 'Thiruvananthapuram', state: 'Kerala', country: 'India', lat: 8.5241, lon: 76.9366, tz: 5.5 },
  { name: 'Kozhikode', state: 'Kerala', country: 'India', lat: 11.2588, lon: 75.7804, tz: 5.5 },
  { name: 'Madurai', state: 'Tamil Nadu', country: 'India', lat: 9.9252, lon: 78.1198, tz: 5.5 },
  { name: 'Coimbatore', state: 'Tamil Nadu', country: 'India', lat: 11.0168, lon: 76.9558, tz: 5.5 },
  { name: 'Tirupati', state: 'Andhra Pradesh', country: 'India', lat: 13.6288, lon: 79.4192, tz: 5.5 },
  { name: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'India', lat: 17.6868, lon: 83.2185, tz: 5.5 },
  { name: 'Vijayawada', state: 'Andhra Pradesh', country: 'India', lat: 16.5062, lon: 80.6480, tz: 5.5 },
  { name: 'Panaji / Goa', state: 'Goa', country: 'India', lat: 15.4909, lon: 73.8278, tz: 5.5 },

  // International Cities
  { name: 'London', state: 'England', country: 'United Kingdom', lat: 51.5074, lon: -0.1278, tz: 0 },
  { name: 'New York', state: 'NY', country: 'United States', lat: 40.7128, lon: -74.0060, tz: -5 },
  { name: 'San Francisco', state: 'CA', country: 'United States', lat: 37.7749, lon: -122.4194, tz: -8 },
  { name: 'Chicago', state: 'IL', country: 'United States', lat: 41.8781, lon: -87.6298, tz: -6 },
  { name: 'Toronto', state: 'Ontario', country: 'Canada', lat: 43.6532, lon: -79.3832, tz: -5 },
  { name: 'Vancouver', state: 'BC', country: 'Canada', lat: 49.2827, lon: -123.1207, tz: -8 },
  { name: 'Dubai', state: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lon: 55.2708, tz: 4 },
  { name: 'Abu Dhabi', state: 'Abu Dhabi', country: 'United Arab Emirates', lat: 24.4539, lon: 54.3773, tz: 4 },
  { name: 'Singapore', state: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198, tz: 8 },
  { name: 'Kuala Lumpur', state: 'Federal Territory', country: 'Malaysia', lat: 3.1390, lon: 101.6869, tz: 8 },
  { name: 'Bangkok', state: 'Bangkok', country: 'Thailand', lat: 13.7563, lon: 100.5018, tz: 7 },
  { name: 'Sydney', state: 'NSW', country: 'Australia', lat: -33.8688, lon: 151.2093, tz: 10 },
  { name: 'Melbourne', state: 'Victoria', country: 'Australia', lat: -37.8136, lon: 144.9631, tz: 10 },
  { name: 'Auckland', state: 'Auckland', country: 'New Zealand', lat: -36.8485, lon: 174.7633, tz: 12 },
  { name: 'Tokyo', state: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503, tz: 9 },
  { name: 'Berlin', state: 'Berlin', country: 'Germany', lat: 52.5200, lon: 13.4050, tz: 1 },
  { name: 'Paris', state: 'Île-de-France', country: 'France', lat: 48.8566, lon: 2.3522, tz: 1 },
  { name: 'Amsterdam', state: 'North Holland', country: 'Netherlands', lat: 52.3676, lon: 4.9041, tz: 1 },
  { name: 'Zurich', state: 'Zurich', country: 'Switzerland', lat: 47.3769, lon: 8.5417, tz: 1 },
  { name: 'Kathmandu', state: 'Bagmati', country: 'Nepal', lat: 27.7172, lon: 85.3240, tz: 5.75 },
  { name: 'Colombo', state: 'Western', country: 'Sri Lanka', lat: 6.9271, lon: 79.8612, tz: 5.5 },
  { name: 'Dhaka', state: 'Dhaka', country: 'Bangladesh', lat: 23.8103, lon: 90.4125, tz: 6 },
  { name: 'Nairobi', state: 'Nairobi', country: 'Kenya', lat: -1.2921, lon: 36.8219, tz: 3 },
  { name: 'Johannesburg', state: 'Gauteng', country: 'South Africa', lat: -26.2041, lon: 28.0473, tz: 2 },
  { name: 'Port Louis', state: 'Port Louis', country: 'Mauritius', lat: -20.1609, lon: 57.5012, tz: 4 },
]

/**
 * Compute numeric UTC offset in hours from an IANA timezone string (e.g. "Asia/Kolkata" -> 5.5)
 */
function getUtcOffsetHours(timeZone, fallbackLon = 0, countryCode = '') {
  const cc = (countryCode || '').toLowerCase()
  if (cc === 'in') return 5.5
  if (cc === 'np') return 5.75
  if (timeZone) {
    try {
      const now = new Date()
      const utcDate = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }))
      const tzDate = new Date(now.toLocaleString('en-US', { timeZone }))
      const diffHours = (tzDate.getTime() - utcDate.getTime()) / (3600 * 1000)
      if (!Number.isNaN(diffHours)) return Math.round(diffHours * 4) / 4
    } catch (e) {
      // Fall back to longitude estimate
    }
  }
  return Math.round((fallbackLon / 15) * 2) / 2
}

/**
 * Live worldwide geocoding lookup via Open-Meteo Geocoding API + Photon OSM fallback
 * CORS-friendly, fast, and works for any city, town, or village globally.
 */
export async function searchPlacesWorldwide(query, signal) {
  const q = (query || '').trim()
  if (q.length < 2) return []

  // 1. Primary: Open-Meteo Geocoding API (CORS-enabled, exact IANA timezone)
  try {
    const omUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=en&format=json`
    const omRes = await fetch(omUrl, { signal })
    if (omRes.ok) {
      const omData = await omRes.json()
      if (Array.isArray(omData?.results) && omData.results.length > 0) {
        return omData.results.map((item) => {
          const lat = Number(item.latitude)
          const lon = Number(item.longitude)
          const state = item.admin1 || item.admin2 || ''
          const country = item.country || 'World'
          const tz = getUtcOffsetHours(item.timezone, lon, item.country_code)
          const parts = [item.name, state, country].filter(Boolean)
          return {
            name: item.name,
            state,
            country,
            displayLabel: parts.join(', '),
            lat: Number(lat.toFixed(4)),
            lon: Number(lon.toFixed(4)),
            tz,
            isRemote: true,
          }
        })
      }
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err
  }

  // 2. Fallback: Photon OSM Geocoder (CORS-enabled, great for small villages & towns)
  try {
    const phUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=8`
    const phRes = await fetch(phUrl, { signal })
    if (!phRes.ok) return []
    const phData = await phRes.json()
    if (!Array.isArray(phData?.features)) return []

    return phData.features.map((feat) => {
      const [lon, lat] = feat.geometry?.coordinates || [0, 0]
      const props = feat.properties || {}
      const placeName = props.name || props.city || props.town || props.village || q
      const state = props.state || props.county || ''
      const country = props.country || 'World'
      const tz = getUtcOffsetHours(null, lon, props.countrycode)
      const parts = [placeName, state, country].filter(Boolean)

      return {
        name: placeName,
        state,
        country,
        displayLabel: parts.join(', '),
        lat: Number(Number(lat).toFixed(4)),
        lon: Number(Number(lon).toFixed(4)),
        tz,
        isRemote: true,
      }
    })
  } catch (err) {
    if (err.name === 'AbortError') throw err
    return []
  }
}


