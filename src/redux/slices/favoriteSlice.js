import {createSlice} from '@reduxjs/toolkit'

const loadFavorites = () => {
    try{
        return JSON.parse(localStorage.getItem('FavoriteItems')) || []
    } catch {
        return []
    }
}

const saveFavorites = (items) => {
    try {
        localStorage.setItem('favoriteItems', JSON.stringify(items))
    } catch {
        // Ignore JSON stringify errors
    }
}

const favoriteSlice = createSlice({
    name: 'favorite',
     initialState: { favoriteItems: loadFavorites()},
     reducers:{
        toggleFavorite: (state, action) => {
            const item = action.payload
            const exists = state.favoriteItems.some((i) => i.id === item.id)

            state.favoriteItems = exists
                ? state.favoriteItems.filter((i) => i.id !== item.id)
                : [...state.favoriteItems, item]

                saveFavorites(state.favoriteItems)
        }
     }
})
export const favoriteActions = favoriteSlice.actions
export default favoriteSlice.reducer