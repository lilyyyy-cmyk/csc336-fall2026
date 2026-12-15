import { useState, useEffect } from "react"
import "./Desk.css"
import desk from "../assets/mailRoom-Backdrop.png"
import { DndContext } from "@dnd-kit/core";

function Desk() {
    const [countries, setCountries] = useState([]);
    const [envelopes, setEnvelopes] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        getCountries();
        getEnvelopes();
    }, []);

    const getCountries = async () => {
        let response = await fetch("/api/countries");
        let countries = await response.json();
        setCountries(countries);
    }

    const getEnvelopes = async () => {
        let response = await fetch("/api/envelopes");
        let envelopes = await response.json();
        setEnvelopes(envelopes);
    }

    const handleDragEnd = async (event) => {
        if (!event.over) return;

        const envelopeId = event.active.id;
        const countryCode = event.over.id;

        const res = await fetch(`/api/envelope/${envelopeId}/sort`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ countryCode: countryCode}),
        });
        const result = await res.json();

        if (result.correct) {
        setMessage("Correct!");
        setEnvelopes(envelopes.filter((e) => e._id !== envelopeId));
        } else {
            setMessage("Wrong country, try again");
        }
    }

    return (
    <>
        <DndContext onDragEnd={handleDragEnd}>
            <div className="scene" style={{ backgroundImage: `url(${desk})` }}>
                <h1>Desk</h1>
                <p>{message}</p>

                <div className="slots">
                    {countries.map((country) => (
                        <div className="slot" key={country.code}>
                            <img src="{country.flag}" width="60" />
                        </div>
                    ))}
                </div>

                <div className="pile">
                    {envelopes.map((envelope) => (
                        <div className="envelope" key={envelope._id}>
                            <b>{envelope.common}</b>
                            <div>Capital: {JSON.stringify(envelope.capitals)}</div>
                            <div>Region: {envelope.region}</div>
                            <div>Calling Code: {JSON.stringify(envelope.calling_codes)}</div>
                            <div>Languages: {JSON.stringify(envelope.languages)}</div>
                        </div>
                    ))}
                </div>
            </div>
        </DndContext>
    </>
    )
}

export default Desk