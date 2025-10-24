import React, { useEffect, useRef, useState } from 'react';
import Globe from 'react-globe.gl';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

const AnimatedGlobe = ({ origin = 'Mumbai, India', destination = 'Paris, France' }) => {
  const globeEl = useRef();
  const [arcsData, setArcsData] = useState([]);
  const [pointsData, setPointsData] = useState([]);

  // Coordinates database for common cities
  const cityCoordinates = {
    'Mumbai, India': { lat: 19.0760, lng: 72.8777 },
    'Delhi, India': { lat: 28.7041, lng: 77.1025 },
    'Bangalore, India': { lat: 12.9716, lng: 77.5946 },
    'Paris, France': { lat: 48.8566, lng: 2.3522 },
    'London, UK': { lat: 51.5074, lng: -0.1278 },
    'New York, USA': { lat: 40.7128, lng: -74.0060 },
    'Tokyo, Japan': { lat: 35.6762, lng: 139.6503 },
    'Dubai, UAE': { lat: 25.2048, lng: 55.2708 },
    'Singapore': { lat: 1.3521, lng: 103.8198 },
    'Sydney, Australia': { lat: -33.8688, lng: 151.2093 },
    'Rome, Italy': { lat: 41.9028, lng: 12.4964 },
    'Barcelona, Spain': { lat: 41.3851, lng: 2.1734 },
    'Istanbul, Turkey': { lat: 41.0082, lng: 28.9784 },
    'Bangkok, Thailand': { lat: 13.7563, lng: 100.5018 },
    'Bali, Indonesia': { lat: -8.3405, lng: 115.0920 },
    'Maldives': { lat: 3.2028, lng: 73.2207 },
    'Switzerland': { lat: 46.8182, lng: 8.2275 },
    'Amsterdam, Netherlands': { lat: 52.3676, lng: 4.9041 },
    'Prague, Czech Republic': { lat: 50.0755, lng: 14.4378 },
    'Vienna, Austria': { lat: 48.2082, lng: 16.3738 },
  };

  const getCoordinates = (location) => {
    // Try exact match first
    if (cityCoordinates[location]) {
      return cityCoordinates[location];
    }
    
    // Try partial match
    const matchingKey = Object.keys(cityCoordinates).find(key => 
      key.toLowerCase().includes(location.toLowerCase()) || 
      location.toLowerCase().includes(key.toLowerCase())
    );
    
    if (matchingKey) {
      return cityCoordinates[matchingKey];
    }
    
    // Default fallback
    return { lat: 20, lng: 0 };
  };

  useEffect(() => {
    if (!globeEl.current) return;

    const startCoords = getCoordinates(origin);
    const endCoords = getCoordinates(destination);

    // Set points data
    setPointsData([
      { 
        lat: startCoords.lat, 
        lng: startCoords.lng, 
        size: 0.8, 
        color: '#9FD3C7', 
        label: origin,
        type: 'origin'
      },
      { 
        lat: endCoords.lat, 
        lng: endCoords.lng, 
        size: 0.8, 
        color: '#F6C667', 
        label: destination,
        type: 'destination'
      }
    ]);

    // Set arcs data with animation
    setArcsData([{
      startLat: startCoords.lat,
      startLng: startCoords.lng,
      endLat: endCoords.lat,
      endLng: endCoords.lng,
      color: ['#9FD3C7', '#F6C667']
    }]);

    // Auto-rotate globe
    globeEl.current.controls().autoRotate = true;
    globeEl.current.controls().autoRotateSpeed = 0.5;

    // Point camera at the arc
    const midLat = (startCoords.lat + endCoords.lat) / 2;
    const midLng = (startCoords.lng + endCoords.lng) / 2;
    
    globeEl.current.pointOfView({ 
      lat: midLat, 
      lng: midLng, 
      altitude: 2.5 
    }, 2000);

  }, [origin, destination]);

  return (
    <div className="relative w-full h-full">
      {/* Legend */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-[#9FD3C7]"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#9FD3C7]"></div>
            <span className="text-sm font-semibold text-[#333333]">Your Location</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#F6C667]"></div>
            <span className="text-sm font-semibold text-[#333333]">Destination</span>
          </div>
          <div className="flex items-center gap-2">
            <Navigation className="w-3 h-3 text-[#E4BAD4]" />
            <span className="text-sm font-semibold text-[#333333]">Flight Path</span>
          </div>
        </div>
      </motion.div>

      {/* Location Labels */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute bottom-4 left-4 z-10 space-y-2"
      >
        <div className="bg-[#9FD3C7] text-[#333333] px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span className="font-bold text-sm">{origin}</span>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute bottom-4 right-4 z-10"
      >
        <div className="bg-[#F6C667] text-[#333333] px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span className="font-bold text-sm">{destination}</span>
        </div>
      </motion.div>

      {/* Globe */}
      <Globe
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
        
        // Arcs
        arcsData={arcsData}
        arcColor={'color'}
        arcDashLength={0.4}
        arcDashGap={0.2}
        arcDashAnimateTime={2000}
        arcStroke={0.5}
        
        // Points
        pointsData={pointsData}
        pointAltitude={0.01}
        pointRadius={'size'}
        pointColor={'color'}
        pointLabel={'label'}
        
        // Atmosphere
        atmosphereColor="rgba(100, 149, 237, 0.3)"
        atmosphereAltitude={0.2}
        
        // Animation
        animateIn={true}
        
        // Performance
        width={window.innerWidth > 768 ? 600 : 400}
        height={window.innerHeight > 768 ? 600 : 400}
      />
    </div>
  );
};

export default AnimatedGlobe;
