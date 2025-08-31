import { useState } from "react";

interface Props {
    items: string[];
    heading: string;
    onSelectedItem: (item: string) => void;
}
const Listy = ({ items, heading, onSelectedItem }: Props) => {
    const [selectedIndex, setselectedIndex] = useState(-1);

    return (
        <>
            <div>{heading}</div>
            <ul className="list-group">
                {items.map((item, index) => <li className={selectedIndex === index ? "list-group-item active " : "list-group-item"} onClick={() => { setselectedIndex(index); onSelectedItem(item) }}>{item}</li>)}
            </ul>
        </>

    )
}

export default Listy