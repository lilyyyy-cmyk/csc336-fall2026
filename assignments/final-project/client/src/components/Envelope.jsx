import { useDraggable } from "@dnd-kit/core" //dnd library addition
import envelopeImg from "../assets/envelope.png" //use envelope drawing

const Envelope = ({ envelope }) => {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({ //in order to be draggable
        id: envelope._id, //the envelopes 
    });

    let move = {};
    if (transform) {
        move = { transform: `translate(${transform.x}px, ${transform.y}px)` }; //moving x and y
    }

    return (
        <>
            <div
                className="envelope"
                ref={setNodeRef}
                style={move}
                {...listeners}
                {...attributes}> {/*needed for useDraggable()*/}
                
                <img className="envelopeArt" src={envelopeImg} draggable="false" /> {/*adding img source*/}
                
                <div className="envelopeText"> {/*what shows up on the envelope as text*/}
                    <b>{envelope.common}</b>
                    <div>Capital: {envelope.capitals.join(", ")}</div>
                    <div>Region: {envelope.region}</div>
                    <div>Calling Code: +{envelope.calling_codes.join(", +")}</div>
                    <div>Languages: {envelope.languages.join(", ")}</div>
                </div>
            </div>
        </>
    );
}

export default Envelope