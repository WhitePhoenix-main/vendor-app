import { api } from './api';
export const machineApi = api.injectEndpoints({
  endpoints: (b) => ({
    acquire: b.mutation<{ acquired: boolean; reason?: string }, { ownerId: string }>({ query: (body) => ({ url: '/api/machine/acquire', method: 'POST', body }) }),
    heartbeat: b.mutation<void, { ownerId: string }>({ query: (body) => ({ url: '/api/machine/heartbeat', method: 'POST', body }) }),
    release: b.mutation<void, { ownerId: string }>({ query: (body) => ({ url: '/api/machine/release', method: 'POST', body }) })
  })
});
export const { useAcquireMutation, useHeartbeatMutation, useReleaseMutation } = machineApi;
