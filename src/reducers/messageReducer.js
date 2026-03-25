import {SET_MESSAGE} from "../actions/messageAction.js";

const initialState = {
    message: "Enter city name"
};

export const messageReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_MESSAGE:
            return {...state, message: action.payload};
        default:
            return state;
    }
};