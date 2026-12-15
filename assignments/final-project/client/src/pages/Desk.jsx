import { useState, useEffect } from "react"
import "./Desk.css"
import desk from "../assets/mailRoom-Backdrop.png"
import { DndContext } from "@dnd-kit/core";
import Envelope from "./components/Envelope.jsx";
import Slot from "../components/Slot.jsx";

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

        const res = await fetch(`/api/envelopes/${envelopeId}/sort`, {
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
                <h3>{message}</h3>

                <div className="slots">
                    {countries.map((country) => (
                        <Slot key={country.code} country={country} />
                    ))}
                </div>

                <div className="pile">
                    {envelopes.slice(0, 3).map((envelope) => (
                        <Envelope key={envelope._id} envelope={envelope} />
                    ))}
                </div>
            </div>
        </DndContext>
    </>
    )
}

export default Desk