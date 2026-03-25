import {SET_WEATHER} from "../actions/weatherAction.js";

const initialState = {
    country: "",
    city: "",
    temp: "",
    pressure: "",
    sunset: null
};

export const weatherReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_WEATHER:
            return action.payload;
        default:
            return state;
    }
};