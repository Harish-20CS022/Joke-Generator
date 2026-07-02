import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

// Fetch a random joke, optionally scoped to a category
const fetchJoke = createAsyncThunk("jokes/fetchJoke",
    async (category, { rejectWithValue }) => {
        try {
            const url = category
                ? `https://api.chucknorris.io/jokes/random?category=${category}`
                : `https://api.chucknorris.io/jokes/random`
            const result = await axios.get(url)
            return result.data.value
        } catch (err) {
            return rejectWithValue(category)
        }
    }
)

const fetchCategories = createAsyncThunk(
    "jokes/fetchCategories",
    async () => {
        const result = await axios.get("https://api.chucknorris.io/jokes/categories")
        return result.data
    }
)

const initialState = {
    joke: "Click the button to get a joke",
    loading: false,
    error: null,
    categories: []
}

const jokeSlice = createSlice({
    name: "joke",
    initialState,
    reducers: {},
    extraReducers: (build) => {
        build
            .addCase(fetchJoke.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchJoke.fulfilled, (state, action) => {
                state.loading = false
                state.joke = action.payload
            })
            .addCase(fetchJoke.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload // the invalid category name
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload
            })
    }
})

export default jokeSlice

export { fetchJoke, fetchCategories }