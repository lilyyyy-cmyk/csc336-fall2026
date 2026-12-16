import { useState, useEffect } from "react" //react imports
import "./Desk.css"
import desk from "../assets/mailRoom-Backdrop.png" //imports mail room drawing
import { DndContext } from "@dnd-kit/core"; //dnd library import
import Envelope from "../components/envelope.jsx"; //exported envelope function
import Slot from "../components/Slot.jsx"; //exported slot function

function Desk() {
    const [countries, setCountries] = useState([]);
    const [envelopes, setEnvelopes] = useState([]);
    const [message, setMessage] = useState(""); //values and their corresponding functions

    useEffect(() => { //uses called functions
        getCountries();
        getEnvelopes();
    }, []);

    const getCountries = async () => {
        let response = await fetch("/api/countries");
        let countries = await response.json();
        setCountries(countries); //sets countries with fetched data
    }

    const getEnvelopes = async () => {
        let response = await fetch("/api/envelopes");
        let envelopes = await response.json();
        setEnvelopes(envelopes); //sets envelopes with fetched data
    }

    const handleDragEnd = async (event) => {
        if (!event.over) return;

        const envelopeId = event.active.id; 
        const countryCode = event.over.id;

        const res = await fetch(`/api/envelopes/${envelopeId}/sort`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ countryCode: countryCode}), //records chosen country
        });
        const result = await res.json(); //result from guess

        if (result.correct) {
        setMessage("Correct!");
        setEnvelopes(envelopes.filter((e) => e._id !== envelopeId)); //set envelopes to equal ones that haven't been sorted
        } else {
            setMessage("Wrong country, try again");
        }
    }



    return (
    <>
        <DndContext onDragEnd={handleDragEnd}> {/*drag ends*/}
            <div className="scene" style={{ backgroundImage: `url(${desk})` }}> {/*creates background from drawing*/}
                <h3>{message}</h3> {/*shows setMessage() message*/}


                <div className="slots">
                    {countries.map((country) => ( //iterates through countries, maps to slots with code
                        <Slot key={country.code} country={country} />
                    ))}
                </div>

                <div className="pile">
                    {envelopes.slice(0, 3).map((envelope) => ( //iterates through envelopes, shows three
                        <Envelope key={envelope._id} envelope={envelope} /> 
                    ))} {/*maps to envelope with an id*/}
                </div>
            </div>
        </DndContext>
    </>
    )
}

export default Desk