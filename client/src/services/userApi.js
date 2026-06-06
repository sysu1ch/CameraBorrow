import request from './request'

export const getCurrentUser = () => request.get('/users/me')
export const updateCurrentUser = (data) => request.put('/users/me', data)
