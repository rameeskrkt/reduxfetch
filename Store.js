import { configureStore } from "@reduxjs/toolkit";
import UserSlice from "../features/users/UserSlice"

 const store = configureStore({
  reducer :{
    user : UserSlice
  }
})

export default store;