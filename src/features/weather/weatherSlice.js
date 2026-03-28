import {createSlice} from "@reduxjs/toolkit";

const weatherSlice = createSlice({
    name: 'weather',
    initialState: {
        country: "",
        city: "",
        temp: "",
        pressure: "",
        sunset: null
    },
    reducers: {
        setWeather: (state, action) => {
            return action.payload
        }
    }
});

export const {setWeather} = weatherSlice.actions;
export default weatherSlice.reducer;