import { createSlice } from "@reduxjs/toolkit"
const initialState = {
    cartCount: 0,
    shoppingCart: []
}
 
const ShoppingSlice = createSlice(
    {
        name: "cart",
        initialState,
        reducers:{
            addToCart:(state,action)=>{
                state.cartCount+=1;
                state.shoppingCart.push(action.payload);
            }
         
 
        }
    }
)
 
export const {addToCart}=ShoppingSlice.actions;
 
export default ShoppingSlice.reducer;