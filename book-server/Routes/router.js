const express = require('express')
const userController = require('../controller/userController')
const bookController = require('../controller/bookController')
const jwtMiddleware = require('../Middleware/jwtMiddleware')
const multerMiddleware = require('../Middleware/multerMiddleware')
const adminMiddileware = require('../Middleware/adminMiddleware')
const router = new express.Router()

// register
router.post('/register', userController.registerController)

// login
router.post('/login', userController.loginController)


// google-login
router.post('/google-login', userController.googleLoginController)

// addBook
router.post('/user/add-book', jwtMiddleware, multerMiddleware.array('uploadImg', 3), bookController.addBookController)

// homeBooks
router.get('/home-books', bookController.getHomeBookController)

//getAllUserBook
router.get('/all-books', jwtMiddleware, bookController.getAllUserBookController)

//getUserProfileBooks
router.get('/user-books', jwtMiddleware, bookController.getUserProfileBookController)

//getUserPurchasedBooks
router.get('/user-books/buy', jwtMiddleware, bookController.getPurchaseBookController)

//viewBook
router.get('/view/:id', jwtMiddleware, bookController.viewBookController)

//updateUser
router.put('/user/:id/edit', jwtMiddleware, multerMiddleware.single('picture'), userController.editUserController)

router.get('/admin/all-books', adminMiddileware, bookController.getAllUserBookController)

//getAllUsers
router.get('/admin/all-users', adminMiddileware, userController.getAllUserController)

//updateStatus
router.put('/admin/:id/update', adminMiddileware, bookController.updateBookStatusController)

//removeBook
router.delete('/user/:id/delete', jwtMiddleware, bookController.removeBooksController)

//makePayment
router.put('/user/:id/buy', jwtMiddleware, bookController.bookPaymentController)

module.exports = router