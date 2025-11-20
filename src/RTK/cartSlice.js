import { createSlice } from "@reduxjs/toolkit"
import { showToast } from "../utils/utils";

const initialState = { 
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
 }

const cartSlice = createSlice({
    name: 'cartSystem',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload;
            if (!item || !item?.id || !item?.price) return;
            const existingItem = state?.items?.find(i => i?.id === item?.id)

            if(existingItem){
                existingItem.quantity += 1;
                existingItem.totalPrice += item?.price
                showToast("Added successfully!", "success")
            }
            else{
                state?.items?.push( { ...item,  quantity: 1, totalPrice: item?.price} )
                showToast("Added successfully!", "success")
            }
            state.totalQuantity += 1
            state.totalPrice += item?.price
        },

        removeFromCart: (state, action) => {
            const id = action?.payload;
            if (!id) return;
            const existingItem = state?.items?.find(i => i?.id === id)
            if(existingItem) {
                state.totalQuantity -= existingItem?.quantity
                state.totalPrice -= existingItem?.totalPrice
                state.items = state?.items?.filter(i => i?.id !== id )
                showToast("Item Removed!", "error")
            }
        },

        increaseQty: (state, action) => {
            const id = action.payload;
            if (!id) return;
            const item = state?.items?.find(i => i?.id === id)

            if(item){
                item.quantity += 1;
                item.totalPrice += item.price
                state.totalQuantity += 1;
                state.totalPrice += item.price
            }
        },
        
        decreaseQty: (state, action) => {
            const id = action?.payload;
            if (!id) return;
            const item = state?.items?.find(i => i?.id === id)

            if(item && item?.quantity > 1){
                item.quantity -= 1;
                item.totalPrice -= item.price;
                state.totalQuantity -= 1;
                state.totalPrice -= item.price
            }
            // else remove it
            else if(item && item?.quantity === 1){
                state.items = state?.items?.filter(i => i?.id !== id)
                state.totalQuantity -= 1;
                state.totalPrice -= item?.price
                showToast("Item Removed!", "error")
            }
        },
        clearCart: (state) => {
            // state.items = []
            // state.totalQuantity = 0;
            // state.totalPrice = 0;
            Object.assign(state, initialState);
        }
    }
})

export const {addToCart, removeFromCart, increaseQty, decreaseQty, clearCart} = cartSlice.actions
export const cartReducer = cartSlice.reducer