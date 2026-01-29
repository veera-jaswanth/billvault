import { v4 as uuidv4 } from 'uuid';

export const generateDeviceId = () => {
  return uuidv4();
};

export const getDeviceId = () => {
  return localStorage.getItem('billvault_device_id');
};

export const setDeviceId = (id) => {
  localStorage.setItem('billvault_device_id', id);
};

export const isValidDeviceId = (id) => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
};