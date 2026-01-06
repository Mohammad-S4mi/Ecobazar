import { configureStore } from '@reduxjs/toolkit'
import  categorySlice  from '../features/categorySlice'
import  userSlice  from '../features/userSlice'

export default configureStore({
  reducer: {
    category: categorySlice,
    user: userSlice,
  },
})