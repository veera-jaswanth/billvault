import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useDeviceId = () => {
  const [deviceId, setDeviceId] = useState(null);

  useEffect(() => {
    let id = localStorage.getItem('billvault_device_id');

    if (!id) {
      id = uuidv4();
      localStorage.setItem('billvault_device_id', id);
    }

    setDeviceId(id);
  }, []);

  return deviceId;
};