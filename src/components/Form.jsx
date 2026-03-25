import {fetchWeather} from "../actions/weatherAction.js";
import {useDispatch} from "react-redux";

const Form = () => {
    const dispatch = useDispatch();

    const handleSubmit = e => {
        e.preventDefault();
        const city = e.currentTarget.city.value.trim();
        dispatch(fetchWeather(city))
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name={'city'}/>
            <button type="submit">Get weather</button>
        </form>
    );
};

export default Form;