import { useDraggable } from "@dnd-kit/core"
import envelope from "../assets/envelope.png"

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
                
                <img className="envelopeArt" src={envelope} draggable="false" />
                
                <div className="envelopeText">
                    <b>{envelope.common}</b>
                    <div>Capital: {JSON.stringify(envelope.capitals)}</div>
                    <div>Region: {envelope.region}</div>
                    <div>Languages: {JSON.stringify(envelope.languages)}</div>
                </div>
            </div>
        </>
    );
}

export default Envelope