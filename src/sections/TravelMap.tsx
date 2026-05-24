import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { X, MapPin, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { travelLocations, type TravelLocation } from '@/data/travel';
import L from 'leaflet';

// Custom marker icon
const customIcon = L.divIcon({
  className: 'custom-marker',
  html: `
    <div class="w-8 h-8 rounded-full bg-emerald-500 border-2 border-white shadow-md flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Location Detail Modal
function LocationModal({ 
  location, 
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: { 
  location: TravelLocation; 
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content - Sticky Note Style */}
      <motion.div
        className="relative bg-[#fef9c3] rounded-sm shadow-xl max-w-lg w-full max-h-[85vh] overflow-hidden"
        style={{ 
          boxShadow: '4px 6px 20px rgba(0, 0, 0, 0.15), 0 2px 4px rgba(0, 0, 0, 0.1)',
          transform: 'rotate(-1deg)'
        }}
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Pin */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-400 shadow-sm z-10" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="p-6 pt-8 space-y-4 overflow-y-auto max-h-[calc(85vh-8rem)]">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <MapPin className="w-4 h-4 text-emerald-500" />
              <span>{location.country}</span>
              <span className="text-gray-300">|</span>
              <Calendar className="w-4 h-4 text-emerald-500" />
              <span>{location.date}</span>
            </div>
            <h3 
              className="text-2xl text-gray-800"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              {location.name}
            </h3>
            <p className="text-sm text-emerald-600 mt-1">{location.description}</p>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-300 relative">
            <div className="absolute inset-0 bg-gray-300 transform -rotate-0.5" />
          </div>

          {/* Thoughts */}
          <div>
            <h4 
              className="text-lg text-gray-700 mb-2"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              思考与感悟
            </h4>
            <p className="text-gray-600 leading-relaxed text-sm">
              {location.thoughts}
            </p>
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-white/30">
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className={`flex items-center gap-1 px-3 py-1.5 rounded text-sm transition-all ${
              hasPrev
                ? 'text-emerald-600 hover:bg-white/50'
                : 'text-gray-300 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            上一个
          </button>
          <button
            onClick={onNext}
            disabled={!hasNext}
            className={`flex items-center gap-1 px-3 py-1.5 rounded text-sm transition-all ${
              hasNext
                ? 'text-emerald-600 hover:bg-white/50'
                : 'text-gray-300 cursor-not-allowed'
            }`}
          >
            下一个
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function TravelMap() {
  const [selectedLocation, setSelectedLocation] = useState<TravelLocation | null>(null);

  const handleMarkerClick = (location: TravelLocation) => {
    setSelectedLocation(location);
  };

  const handlePrevLocation = () => {
    if (!selectedLocation) return;
    const currentIndex = travelLocations.findIndex((l) => l.id === selectedLocation.id);
    if (currentIndex > 0) {
      setSelectedLocation(travelLocations[currentIndex - 1]);
    }
  };

  const handleNextLocation = () => {
    if (!selectedLocation) return;
    const currentIndex = travelLocations.findIndex((l) => l.id === selectedLocation.id);
    if (currentIndex < travelLocations.length - 1) {
      setSelectedLocation(travelLocations[currentIndex + 1]);
    }
  };

  return (
    <section id="travel" className="py-16 md:py-20 px-4 md:px-8 bg-[#faf9f7]">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="sticky-note note-pink inline-block transform rotate-1 mb-4">
            <h2 
              className="text-2xl md:text-3xl text-gray-800"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              Travel Map
            </h2>
          </div>
          <p className="text-gray-500 text-sm ml-4">
            I am rooted but I flow. 我与世界，帧帧瞬间。
          </p>
        </motion.div>

        {/* Map Container */}
        <motion.div
          className="relative rounded-lg overflow-hidden border-2 border-gray-200 shadow-soft bg-white"
          style={{ 
            boxShadow: '2px 4px 12px rgba(0, 0, 0, 0.08)',
            transform: 'rotate(-0.5deg)'
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="h-[400px] md:h-[500px]">
            <MapContainer
              center={[35.6762, 20]}
              zoom={2}
              scrollWheelZoom={false}
              style={{ height: '100%', width: '100%' }}
              className="z-0"
            >
              <TileLayer
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              />
              {travelLocations.map((location) => (
                <Marker
                  key={location.id}
                  position={location.coordinates}
                  icon={customIcon}
                  eventHandlers={{
                    click: () => handleMarkerClick(location),
                  }}
                >
                  <Popup className="custom-popup">
                    <div className="p-3">
                      <h4 className="font-medium text-gray-800">{location.name}</h4>
                      <p className="text-xs text-gray-500">{location.country}</p>
                      <p className="text-xs text-emerald-600 mt-1">{location.description}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Location List */}
          <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-64 bg-white/95 backdrop-blur rounded-lg shadow-lg border border-gray-100 p-3 max-h-40 overflow-y-auto">
            <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
              足迹列表
            </h4>
            <div className="space-y-1">
              {travelLocations.map((location) => (
                <button
                  key={location.id}
                  onClick={() => handleMarkerClick(location)}
                  className={`w-full text-left px-2 py-1.5 rounded text-sm transition-all ${
                    selectedLocation?.id === location.id
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'hover:bg-gray-50 text-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3" />
                    <span>{location.name}</span>
                    <span className="text-gray-300 text-xs">{location.date}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-6 flex justify-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {[
            { value: travelLocations.length, label: '城市' },
            { value: '5', label: '国家' },
            { value: '3', label: '大洲' },
            { value: '∞', label: '故事' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div 
                className="text-2xl text-emerald-500"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Location Detail Modal */}
      <AnimatePresence>
        {selectedLocation && (
          <LocationModal
            location={selectedLocation}
            onClose={() => setSelectedLocation(null)}
            onPrev={handlePrevLocation}
            onNext={handleNextLocation}
            hasPrev={travelLocations.findIndex((l) => l.id === selectedLocation.id) > 0}
            hasNext={
              travelLocations.findIndex((l) => l.id === selectedLocation.id) <
              travelLocations.length - 1
            }
          />
        )}
      </AnimatePresence>
    </section>
  );
}
