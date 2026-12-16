import { useDroppable } from "@dnd-kit/core" //allow for use of useDroppable()

const Slot = ({ country }) => {
    const { setNodeRef, isOver } = useDroppable({ id: country.code }); //needed for useDroppable(), country code is the slot

    let className = "slot";
    if (isOver) {
        className = "slot over";
    }

    return (
        <div className={className} ref={setNodeRef}>
            <img src={country.flag} width="60" /> {/*flag is shown*/}
        </div>
    );
}

export default Slot