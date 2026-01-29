import { useState, useEffect } from 'react';

export const useLocationTracking = () => {
  const [location, setLocation] = useState(null);
  const [permission, setPermission] = useState('prompt');
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if geolocation is supported
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    // Request permission status
    if (navigator.permissions) {
      navigator.permissions.query({ name: 'geolocation' }).then(result => {
        setPermission(result.state);
        result.addEventListener('change', () => {
          setPermission(result.state);
        });
      });
    }
  }, []);

  const requestLocation = () => {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
          };
          setLocation(coords);
          setPermission('granted');
          resolve(coords);
        },
        (err) => {
          setError(err.message);
          setPermission('denied');
          reject(err);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  };

  const watchLocation = (callback) => {
    if (!navigator.geolocation) return null;

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        };
        setLocation(coords);
        callback(coords);
      },
      (err) => {
        setError(err.message);
        callback(null, err);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000 // 1 minute
      }
    );

    return watchId;
  };

  const clearWatch = (watchId) => {
    if (watchId) {
      navigator.geolocation.clearWatch(watchId);
    }
  };

  return {
    location,
    permission,
    error,
    requestLocation,
    watchLocation,
    clearWatch
  };
};