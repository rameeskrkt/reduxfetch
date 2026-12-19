import {createSlice , createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"




export const fetchUser = createAsyncThunk(

 async () =>{
  const res = await axios.get("https://api.postalpincode.in/pincode/110001")
  return res.PostOffice.data[0]
 })



 const UserSlice = createSlice({
  name : "user",

  initialState :{
    users : [] ,
    loading : false,
    error : "somthing went wrong"

  },
   
  reducers : {},
  extraReducers :((builder) => {

    builder

    addcase(fetchUser.pending,(state) =>{
      state.loading = true;
    }),

    addCase(fetchUser.fulfilled,(state,action) =>{
      state.loading = false;
      state.users = action.payload;
    }),

    addCase(fetchUser.rejected,(state) =>{
      state.loading = false;
      state.error = "somthing went wrong"
    })
  })

 })

 export default UserSlice.reducer;


 