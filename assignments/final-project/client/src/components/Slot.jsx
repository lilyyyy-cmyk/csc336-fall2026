import { useDroppable } from "@dnd-kit/core"

const Slot = ({ country }) => {
    const { setNodeRef, isOver } = useDroppable({ id: country.code });

    let className = "slot";
    if (isOver) {
        className = "slot over";
    }

    return (
        <div className={className} ref={setNodeRef}>
            <img src={country.flag} width="60" />
        </div>
    );
}

export default Slot