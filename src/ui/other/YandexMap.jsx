import { useEffect, useRef } from "react";

export function YandexMap({ lat = 55.7558, lng = 37.6173, zoom = 12 }) {
  const mapRef = useRef(null);

  useEffect(() => {
    if (!window.ymaps) return;
    window.ymaps.ready(() => {
      const map = new window.ymaps.Map(mapRef.current, {
        center: [lat, lng],
        zoom,
      });
      map.geoObjects.add(new window.ymaps.Placemark([lat, lng]));
    });
  }, [lat, lng, zoom]);

  return <div ref={mapRef} style={{ width: "100%", height: 350, border: "1px solid #999" }} />;
}