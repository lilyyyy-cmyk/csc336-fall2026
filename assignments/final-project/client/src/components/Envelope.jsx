import { useDraggable } from "@dnd-kit/core"
import envelopeImg from "../assets/envelope.png"

const Envelope = ({ envelope }) => {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: envelope._id,
    });

    let move = {};
    if (transform) {
        move = { transform: `translate(${transform.x}px, ${transform.y}px)` };
    }

    return (
        <>
            <div
                className="envelope"
                ref={setNodeRef}
                style={move}
                {...listeners}
                {...attributes}>
                
                <img className="envelopeArt" src={envelopeImg} draggable="false" />
                
                <div className="envelopeText">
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