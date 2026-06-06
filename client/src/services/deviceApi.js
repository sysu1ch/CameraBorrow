import request from './request'

export const getDevices = (params) => request.get('/devices', { params })
export const getDeviceDetail = (id) => request.get(`/devices/${id}`)
