import { createSlice } from '@reduxjs/toolkit'

export const userSlice = createSlice({
  name: 'user',
  initialState: null,
  reducers: {
    setAuthUser: (state,action)=>{
        state= action.payload;
        return state;
    },
    removeAuthUser: (state,action)=>{
        state = null;
        return state;
    }
  },
})

// Action creators are generated for each case reducer function
export const { setAuthUser, removeAuthUser } = userSlice.actions;   
export default userSlice.reducer