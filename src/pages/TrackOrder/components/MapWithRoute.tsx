/* eslint-disable max-lines */
import React, { useEffect, useState } from 'react';

import { BookingStatus } from '@/@types/booking';
import MarkIcon from '@/assets/svgs/markIcon.svg';
import Loader from '@/components/Loader';
import {
  DirectionsRenderer,
  GoogleMap,
  InfoWindow,
  Marker,
  OverlayView,
  useLoadScript,
} from '@react-google-maps/api';

interface MapWithRouteProps {
  startPoint?: { lat: number; lng: number; address: string };
  endPoint?: { lat: number; lng: number; address: string };
  status?: BookingStatus;
}

const MapWithRoute: React.FC<MapWithRouteProps> = ({
  startPoint,
  endPoint,
  status,
}) => {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '',
  });

  const notEndpointCondition =
    status !== BookingStatus.BOOKING_CREATED &&
    status !== BookingStatus.BOOKING_CONFIRMED &&
    !!endPoint?.lat &&
    !!endPoint?.lng;

  const [directionsResponse, setDirectionsResponse] =
    useState<google.maps.DirectionsResult | null>(null);
  const [showStartInfo, setShowStartInfo] = useState(true);

  const mapRef = React.useRef<google.maps.Map | null>(null);

  const isValidLocation = (point?: { lat: number; lng: number }) => {
    return (
      point &&
      typeof point.lat === 'number' &&
      typeof point.lng === 'number' &&
      !isNaN(point.lat) &&
      !isNaN(point.lng)
    );
  };
  const fetchDirections = async () => {
    if (isValidLocation(startPoint) && isValidLocation(endPoint)) {
      const directionsService = new google.maps.DirectionsService();
      const result = await directionsService.route({
        origin: {
          lat: Number(startPoint?.lat ?? 0),
          lng: Number(startPoint?.lng ?? 0),
        },
        destination: {
          lat: Number(endPoint?.lat ?? 0),
          lng: Number(endPoint?.lng ?? 0),
        },
        travelMode: google.maps.TravelMode.DRIVING,
      });
      setDirectionsResponse(result);
    }
  };

  const center = React.useMemo(() => {
    if (
      isValidLocation(startPoint) &&
      isValidLocation(endPoint) &&
      notEndpointCondition
    ) {
      return {
        lat: (Number(startPoint?.lat || 0) + Number(endPoint?.lat || 0)) / 2,
        lng: (Number(startPoint?.lng || 0) + Number(endPoint?.lng || 0)) / 2,
      };
    }
    return isValidLocation(startPoint)
      ? { lat: Number(startPoint!.lat || 0), lng: Number(startPoint!.lng || 0) }
      : { lat: 0, lng: 0 }; // Default center
  }, [startPoint, endPoint]);

  useEffect(() => {
    if (!isLoaded || !isValidLocation(startPoint)) return;
    if (
      isValidLocation(startPoint) &&
      notEndpointCondition &&
      isValidLocation(endPoint)
    ) {
      fetchDirections();
    }
    if (mapRef.current) {
      mapRef.current.panTo(center);
    }
  }, [isLoaded, endPoint, startPoint, status, center]);

  if (!isLoaded) return <Loader />;

  return (
    <div className='router-map-container'>
      <GoogleMap
        key={JSON.stringify({ startPoint, endPoint })}
        mapContainerStyle={{ height: 'calc(100vh - 72px)', width: '100%' }}
        center={center}
        zoom={isValidLocation(startPoint) ? 12 : 2}
        options={{
          disableDefaultUI: true,
          zoomControl: true,
        }}
        onLoad={(map) => {
          mapRef.current = map;
        }}
      >
        {/* Start Point Marker */}
        {isValidLocation(startPoint) && (
          <>
            <OverlayView
              position={{
                lat: parseFloat((startPoint?.lat ?? 0).toString()),
                lng: parseFloat((startPoint?.lng ?? 0).toString()),
              }}
              mapPaneName={OverlayView.FLOAT_PANE} // Changed to FLOAT_PANE
              getPixelPositionOffset={(width, height) => ({
                x: -(width / 2),
                y: -height - 45,
              })}
            >
              <>
                <Marker
                  position={{
                    lat: parseFloat((startPoint?.lat ?? 0).toString()),
                    lng: parseFloat((startPoint?.lng ?? 0).toString()),
                  }}
                  icon={{
                    url: MarkIcon,
                    scaledSize: new window.google.maps.Size(40, 40),
                  }}
                  clickable={true}
                  onClick={() => setShowStartInfo(true)}
                />

                {showStartInfo && (
                  <InfoWindow
                    position={{
                      lat: parseFloat((startPoint?.lat ?? 0).toString()), // Offset to position above marker
                      lng: parseFloat((startPoint?.lng ?? 0).toString()),
                    }}
                    onCloseClick={() => setShowStartInfo(false)} // Handle close click
                    options={{
                      disableAutoPan: true,
                      pixelOffset: new google.maps.Size(0, -40),
                      maxWidth: 250,
                    }}
                  >
                    <div className='info-window-content'>
                      <div className='bg-white rounded-lg shadow-md overflow-hidden'>
                        <div className='px-4 py-3 bg-primary/10'>
                          <h3 className='font-semibold text-primary text-sm'>
                            Destination
                          </h3>
                        </div>
                        <div className='px-4 py-3'>
                          <p className='text-sm text-gray-600 break-words'>
                            {startPoint?.address || 'Loading address...'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </InfoWindow>
                )}
              </>
            </OverlayView>
          </>
        )}

        {/* End Point Marker */}
        {notEndpointCondition && isValidLocation(endPoint) && (
          <OverlayView
            position={{
              lat: parseFloat(endPoint.lat.toString()),
              lng: parseFloat(endPoint.lng.toString()),
            }}
            mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
          >
            <Marker
              position={{
                lat: parseFloat(endPoint.lat.toString()),
                lng: parseFloat(endPoint.lng.toString()),
              }}
              icon={{
                url: MarkIcon,
                scaledSize: new window.google.maps.Size(40, 40),
              }}
              clickable={false}
              zIndex={1} // Added zIndex to keep marker on top
            />
          </OverlayView>
        )}

        {/* Directions Renderer */}
        {directionsResponse && notEndpointCondition && (
          <DirectionsRenderer
            directions={directionsResponse}
            options={{
              suppressMarkers: true,
              polylineOptions: {
                strokeColor: '#3a01fc',
                strokeOpacity: 0.3,
                strokeWeight: 12,
              },
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
};

export default MapWithRoute;
