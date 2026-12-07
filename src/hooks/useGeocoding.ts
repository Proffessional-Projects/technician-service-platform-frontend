import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { GeocodingResponse, ICoordinates } from '@/@types';
import { ICountryStateCity } from '@/@types/booking';
import { GEO_CODE_STATUS } from '@/constants';
import { showToast } from '@/lib/utils';
import { strings } from '@/locales';

export const useGeocoding = () => {
  const { t } = useTranslation();
  const staticText = strings.errors.createRequest;
  const [location, setLocation] = useState<ICoordinates | null>(null);

  /**
   * A helper function to call the Geocoding API.
   * @param latlng - A string formatted as "latitude,longitude".
   * @returns The GeocodingResponse or undefined on error.
   */
  const callGeocodeApi = async (
    latlng: string,
  ): Promise<GeocodingResponse | undefined> => {
    const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      showToast.error(t(staticText.missingApiKey));
      return;
    }
    const baseUrl = process.env.REACT_APP_GOOGLE_MAPS_BASE_URL;
    const geocodeUrl = `${baseUrl}/geocode/json?latlng=${latlng}&key=${apiKey}`;
    try {
      const response = await fetch(geocodeUrl);
      const data: GeocodingResponse = await response.json();

      if (data.status === GEO_CODE_STATUS.OK && data.results.length > 0) {
        // Update the location state using the first result's geometry.
        const { lat, lng } = data.results?.[0]?.geometry
          .location as ICoordinates;
        setLocation({ lat, lng });
      }
      return data;
    } catch (error: unknown) {
      showToast.error(t(staticText.error));
    }
    return;
  };

  /**
   * Calls the API and extracts city, state, and country.
   * @param latlng - A string formatted as "latitude,longitude".
   * @returns An object containing city, state, and country or undefined on error.
   */
  const fetchLocationDetails = async (
    latlng: string,
  ): Promise<ICountryStateCity | undefined> => {
    const data = await callGeocodeApi(latlng);
    if (
      !data ||
      data.status !== GEO_CODE_STATUS.OK ||
      data.results.length === 0
    ) {
      showToast.error(t(staticText.notFound));
      return;
    }

    const components = data.results?.[0]?.address_components || [];
    let city = '';
    let state = '';
    let country = '';

    components.forEach((component) => {
      if (component.types.includes('locality')) {
        city = component.long_name;
      }
      if (component.types.includes('administrative_area_level_1')) {
        state = component.long_name;
      }
      if (component.types.includes('country')) {
        country = component.long_name;
      }
    });

    return { city, state, country };
  };

  /**
   * Calls the API and returns the formatted address.
   * @param latlng - A string formatted as "latitude,longitude".
   * @returns The formatted address string or undefined on error.
   */
  const fetchFormattedAddress = async (latlng: string): Promise<string> => {
    const data = await callGeocodeApi(latlng);
    if (
      !data ||
      data.status !== GEO_CODE_STATUS.OK ||
      data.results.length === 0
    ) {
      showToast.error(t(staticText.notFound));
      return '';
    }

    // Return the formatted address from the first result.
    return data.results?.[0]?.formatted_address ?? '';
  };

  return { location, fetchLocationDetails, fetchFormattedAddress };
};
