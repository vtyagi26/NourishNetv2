import { useState, useEffect } from "react";

const Time = () => {
    const [dateTime, setDateTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setDateTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const currDay = days[dateTime.getDay()];
    const currDate = dateTime.toLocaleDateString();
    const currTime = `${dateTime.getHours()}:${dateTime.getMinutes().toString().padStart(2, '0')}h`;

    return (
        <p>
            {currDay}, {currDate} {currTime}
        </p>
    );
};

export default Time;