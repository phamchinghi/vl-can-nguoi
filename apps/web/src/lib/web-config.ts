// Nơi duy nhất đọc biến môi trường của web.
const DEFAULT_API_URL = 'http://localhost:3333/api';
const DEFAULT_WEB_URL = 'http://localhost:3000';

export const API_URL = process.env.API_URL ?? DEFAULT_API_URL;
export const PUBLIC_WEB_URL = process.env.PUBLIC_WEB_URL ?? DEFAULT_WEB_URL;
