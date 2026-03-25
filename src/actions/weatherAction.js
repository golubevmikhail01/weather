import {api_key, base_url} from "../utils/constants.js";
import {setMessage} from "./messageAction.js";

export const SET_WEATHER = 'SET_WEATHER';

export const setWeather = (weather) => ({
    type: SET_WEATHER,
    payload: weather
});

export const fetchWeather = (city) => {
    return dispatch => {
        dispatch(setMessage('Loading...'))
        fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
            .then(res => {
                if (res.ok) {
                    return res.json()
                } else {
                    throw new Error('City not found')
                }
            })
            .then(data => {
                dispatch(setWeather({
                    country: data.sys.country,
                    city: data.name,
                    temp: data.main.temp,
                    pressure: data.main.pressure,
                    sunset: new Date(data.sys.sunset * 1000)
                }))
                dispatch(setMessage(''))
            })
            .catch(e => {
                console.log(e)
                dispatch(setMessage(e.message === 'City not found' ? 'Enter correct city name' : 'Error fetching weather'))
            });
    }
};