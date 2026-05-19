import commonApi from "./commonApi"
import { server_url } from "./server_url"


// register 
export const registerAPI = async (reqBody) => {
    return await commonApi("POST", `${server_url}/register`, reqBody)
}

// login
export const loginAPI = async (reqBody) => {
    return await commonApi("POST", `${server_url}/login`, reqBody)
}

// google login API
export const googleLoginAPI = async (reqBody) => {
    return await commonApi("POST", `${server_url}/google-login`, reqBody)
}

// addBookAPI
export const addBookAPI = async (reqBody, reqHeader) => {
    return await commonApi("POST", `${server_url}/user/add-book`, reqBody, reqHeader)
}

// getHomeBooks
export const getHomeBooksAPI = async () => {
    return await commonApi("GET", `${server_url}/home-books`, {})
}

//getAllBooksAPI
export const getAllBooksAPI = async (reqHeader, searchKey) => {
    return await commonApi('GET', `${server_url}/all-books?search=${searchKey}`, {}, reqHeader)
}

//getUserProfileBooksAPI
export const getUserProfileBooksAPI = async (reqHeader) => {
    return await commonApi('GET', `${server_url}/user-books`, {}, reqHeader)
}

//getUserPurchasedAPI
export const getUserPurchasedAPI = async (reqHeader) => {
    return await commonApi('GET', `${server_url}/user-books/buy`, {}, reqHeader)
}

//viewBook
export const viewBookAPI = async (id, reqHeader) => {
    return await commonApi('GET', `${server_url}/view/${id}`, {}, reqHeader)
}

//editUserAPI
export const editUserAPI = async (id, reqBody, reqHeader) => {
    return await commonApi('PUT', `${server_url}/user/${id}/edit`, reqBody, reqHeader)
}

// getAllAdminBooksAPI
export const getAllAdminBooksAPI = async (reqHeader) => {
    return await commonApi("GET", `${server_url}/admin/all-books`, {}, reqHeader)
}

//admin-getAllAdminUsersAPI
export const getAllAdminUsersAPI = async (reqHeader) => {
    return await commonApi("GET", `${server_url}/admin/all-users`, {}, reqHeader)
}

// getUpdateBookStatusAPI
export const getUpdateBookStatusAPI = async (id, reqHeader) => {
    return await commonApi("PUT", `${server_url}/admin/${id}/update`, {}, reqHeader)
}

// removeBooksAPI
export const removeBooksAPI = async (id, reqHeader) => {
    return await commonApi("DELETE", `${server_url}/user/${id}/delete`, {}, reqHeader)
}

// makePayment
export const makePaymentAPI = async (id, reqHeader) => {
    return await commonApi("PUT", `${server_url}/user/${id}/buy`, {}, reqHeader)
}
