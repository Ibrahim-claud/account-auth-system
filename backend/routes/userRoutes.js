import express from 'express'
const router = express.Router()
import { authUser, 
        registerUser, 
        logoutUser, 
        getUserProfile, 
        updateUserProfile  } from '../controllers/useController.js'

import { protect } from '../middleware/authMiddleware.js'


//===== Auth User =====//
router.post('/auth', authUser)

//===== Register User =====//
router.post('/', registerUser)

//===== Logout User =====//
router.post('/logout', logoutUser)

//===== User Profile (get and update) =====//
router.route('/profile')
    .get(protect,getUserProfile)
    .put(protect,updateUserProfile)

export default router

