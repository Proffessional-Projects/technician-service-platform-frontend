/* eslint-disable max-lines */
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useRef, useState } from 'react';
import { Control, FieldError } from 'react-hook-form';
import { MdMyLocation } from 'react-icons/md';

import { DEFAULT_CENTER } from '@/constants';
import { useGeocoding } from '@/hooks/useGeocoding';
import { cn, showToast } from '@/lib/utils';
import { strings } from '@/locales';
import { COORDINATES_REGEX } from '@/utils/mapUtils';
import {
  Autocomplete,
  GoogleMap,
  InfoWindowF,
  Marker,
  useLoadScript,
} from '@react-google-maps/api';

import Loader from '../Loader';
import { Typography } from '../Typography';

interface IMapProps {
  error?: FieldError;
  control: Control;
  setValue: any;
  location?: string;
  onLocationChange: (lat: number, lng: number) => void;
  setError: any;
  mapInputClassName?: string;
  locationFieldPath: string;
  isSearchAllow?: boolean;
  onAddressChange: (address: string) => void;
  mapContainerClassName?: string;
}

const Map: React.FC<IMapProps> = ({
  error,
  onLocationChange,
  setError,
  mapInputClassName,
  locationFieldPath,
  isSearchAllow = true,
  onAddressChange,
  mapContainerClassName,
}) => {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const { fetchFormattedAddress } = useGeocoding();
  const [mapOptions, setMapOptions] = useState<google.maps.MapOptions | null>(
    null,
  );
  const [markerPosition, setMarkerPosition] =
    useState<google.maps.LatLngLiteral | null>(null);
  const [markerAddress, setMarkerAddress] = useState<string>('');
  const [infoWindowOpen, setInfoWindowOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const [userLat, setUserLat] = useState<number | null>(null);
  const [userLong, setUserLong] = useState<number | null>(null);
  const staticText = strings.map;
  const errorMessage = strings.errors.createRequest;

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '',
    libraries: ['places'],
  });

  useEffect(() => {
    if (
      markerPosition &&
      markerPosition.lat !== DEFAULT_CENTER.lat &&
      markerPosition.lng !== DEFAULT_CENTER.lng
    ) {
      setError(`${locationFieldPath}`, null);
      setError(`${locationFieldPath}.lat`, null);
      setError(`${locationFieldPath}.lng`, null);
    }
  }, [markerPosition, setError]);

  const handleInputChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const inputValue = event.target.value.trim();
    setSearchValue(event.target.value);

    const matches = inputValue.match(COORDINATES_REGEX);
    if (matches && matches.length >= 3) {
      const lat = parseFloat(matches[1] as string);
      const lng = parseFloat(matches[2] as string);
      if (isFinite(lat) && isFinite(lng)) {
        await fetchAddress(lat, lng);
        setInfoWindowOpen(true);
      }
    }
  };

  const fetchAddress = async (lat: number, lng: number) => {
    // Only fetch if coordinates are different from default
    setMarkerPosition({ lat, lng });
    if (lat !== DEFAULT_CENTER.lat || lng !== DEFAULT_CENTER.lng) {
      const address: string = await fetchFormattedAddress(`${lat},${lng}`);
      onLocationChange(lat, lng);
      if (address) {
        setMarkerAddress(address);
        onAddressChange(address);
      }
    }
  };

  const handleMarkerDragEnd = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      const lat = event.latLng.lat();
      const lng = event.latLng.lng();
      fetchAddress(lat, lng);
    }
  };

  const handleMyLocationClick = () => {
    if (userLat && userLong) {
      fetchAddress(userLat, userLong);
      map?.panTo({ lat: userLat, lng: userLong });
    } else {
      showToast.error('User location not available');
    }
  };

  const handleMarkerClick = () => {
    setInfoWindowOpen(true);
  };

  const handlePlaceSelect = () => {
    if (!autocompleteRef.current) {
      showToast.error(errorMessage.autoCompleteError);
      return;
    }

    const place = autocompleteRef.current.getPlace();
    if (place?.geometry) {
      const formattedAddress = place.formatted_address || '';
      const latitude = place.geometry.location?.lat() || DEFAULT_CENTER.lat;
      const longitude = place.geometry.location?.lng() || DEFAULT_CENTER.lng;

      fetchAddress(latitude, longitude);
      setSearchValue(formattedAddress);
      setInfoWindowOpen(false);
    }
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      setUserLat(position.coords.latitude);
      setUserLong(position.coords.longitude);
    });
  }, []);

  useEffect(() => {
    if (isLoaded && window.google) {
      setMapOptions({
        disableDefaultUI: true,
        zoomControl: true,
        zoomControlOptions: {
          position: window.google.maps.ControlPosition.TOP_RIGHT,
        },
      });
    }
  }, [isLoaded]);

  if (!isLoaded) return <Loader />;

  return (
    <div className='relative w-full h-full'>
      <div className='flex items-center justify-between gap-2'>
        <Typography
          variant='sm'
          className={cn('inline text-black px-1 text-sm mb-2 mt-6')}
        >
          {staticText.location}
          <span className='text-tomatoRed text-sm'>*</span>
        </Typography>
      </div>
      {error && <p className='text-tomatoRed text-xs'>{error.message}</p>}

      <div className={`absolute z-10 mt-3 ${mapInputClassName}`}>
        <Autocomplete
          onLoad={(autocomplete) => (autocompleteRef.current = autocomplete)}
          onPlaceChanged={handlePlaceSelect}
        >
          <input
            type='text'
            value={searchValue}
            onChange={handleInputChange}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
              }
            }}
            placeholder={`${staticText.placeholder}`}
            className={cn(
              'w-full border-2 rounded-md p-2 focus:outline-none focus:border-primary',
              'bg-white shadow-sm',
              {
                hidden: !isSearchAllow,
              },
            )}
          />
        </Autocomplete>
      </div>

      <GoogleMap
        mapContainerClassName={mapContainerClassName}
        center={markerPosition || DEFAULT_CENTER}
        zoom={14}
        options={mapOptions || undefined}
        onLoad={(map) => setMap(map)}
      >
        {markerPosition && (
          <Marker
            position={markerPosition}
            draggable
            onDragEnd={handleMarkerDragEnd}
            onClick={handleMarkerClick}
          />
        )}
        {infoWindowOpen && markerPosition && (
          <InfoWindowF
            position={markerPosition}
            onCloseClick={() => setInfoWindowOpen(false)}
          >
            <div style={{ padding: '8px', fontSize: '14px' }}>
              <div>
                {staticText.latitude}: {markerPosition.lat}
              </div>
              <div>
                {staticText.longitude}: {markerPosition.lng}
              </div>
              <div>{markerAddress || staticText.fetchingLocation}</div>
            </div>
          </InfoWindowF>
        )}
      </GoogleMap>
      <button
        onClick={handleMyLocationClick}
        className='absolute bottom-0 right-0 m-4 p-2 bg-white rounded-full shadow-md'
      >
        <MdMyLocation size={25} />
      </button>
    </div>
  );
};

export default React.memo(Map);
