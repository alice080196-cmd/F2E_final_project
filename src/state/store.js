// Redux 管理可跨頁保留的圖鑑搜尋與季節；不把雲端資料混進前端 store。
import { configureStore, createSlice } from '@reduxjs/toolkit';
const atlasSlice=createSlice({name:'atlas',initialState:{season:'all',term:''},reducers:{
  setSeason:(state,action)=>{state.season=action.payload;},
  setTerm:(state,action)=>{state.term=action.payload;}
}});
export const {setSeason,setTerm}=atlasSlice.actions;
export const store=configureStore({reducer:{atlas:atlasSlice.reducer}});
