import {fetchWeather} from "../features/api/weatherFetch.js";
import {useDispatch} from "react-redux";
import {useState} from "react";

const Form = () => {
    const [city, setCity] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = e => {
        e.preventDefault();
        dispatch(fetchWeather(city))
        setCity('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={city} onChange={e => setCity(e.target.value)}/>
            <button type="submit">Get weather</button>
        </form>
    );
};

export default Form;