import type { AppType } from '@template/api';
import { hc } from 'hono/client';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:8787';

export const apiClient = hc<AppType>(API_BASE_URL);
export { API_BASE_URL };
