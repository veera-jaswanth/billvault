import { useState, useEffect } from 'react';
import { getCurrentLocation, checkIfInShoppingLocation } from '../utils/location';

export const useLocationTracking = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [currentShoppingLocation, setCurrentShoppingLocation] = useState(null);

  const requestPermission = () => {
    setLoading(true);
    setError(null);

    getCurrentLocation()
      .then((loc) => {
        setLocation(loc);
        setPermissionGranted(true);

        // Check if user is in shopping location
        const shopping = checkIfInShoppingLocation(loc.latitude, loc.longitude);
        setCurrentShoppingLocation(shopping);

        // Continue tracking
        startTracking();
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  const startTracking = () => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const loc = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        };
        setLocation(loc);
        setLoading(false);

        // Check if user entered shopping location
        const shopping = checkIfInShoppingLocation(loc.latitude, loc.longitude);
        setCurrentShoppingLocation(shopping);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  };

  return {
    location,
    loading,
    error,
    permissionGranted,
    currentShoppingLocation,
    requestPermission,
  };
};
