import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './features/cart/cartSlice'
import productReducer from './features/product/productSlice'
import addressReducer from './features/address/addressSlice'
import ratingReducer from './features/rating/ratingSlice'
const LOCAL_KEY = 'gocart_state_v1'

const loadState = () => {
    try {
        if (typeof window === 'undefined') return undefined
        const s = localStorage.getItem(LOCAL_KEY)
        if (!s) return undefined
        return JSON.parse(s)
    } catch (e) {
        return undefined
    }
}

const saveState = (state) => {
    try {
        if (typeof window === 'undefined') return
        const toSave = {
            cart: state.cart,
        }
        localStorage.setItem(LOCAL_KEY, JSON.stringify(toSave))
    } catch (e) {
        // ignore
    }
}

export const makeStore = () => {
    const preloadedState = loadState()
    const store = configureStore({
        reducer: {
            cart: cartReducer,
            product: productReducer,
            address: addressReducer,
            rating: ratingReducer,
        },
        preloadedState,
    })

    store.subscribe(() => {
        saveState(store.getState())
    })

    return store
}