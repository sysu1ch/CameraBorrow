import request from './request'

export const createBorrowRecord = (data) => request.post('/borrow-records', data)
export const getMyBorrowRecords = () => request.get('/borrow-records/me')
export const createReturnRequest = (data) => request.post('/return-requests', data)
