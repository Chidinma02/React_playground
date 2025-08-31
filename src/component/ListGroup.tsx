// import { MouseEvent } from "react";
import { useState } from "react";
interface Props {
    items: string[];
    heading: string;
    onSelectedItem: (item: string) => void;
}
function ListGroup({ items, heading, onSelectedItem }: Props) {


    // let items = ['An item', 'A second item', 'A third item', 'A fourth item', 'And a fifth one'];

    // items = [];

    // if (items.length === 0) return (<>
    //     <h1>List</h1>
    //     <p>No items found</p>
    // </>)

    // const handleEvent = (event: MouseEvent) => {
    //     console.log(event);
    // }
    // items.map(item => <li>{item}</li>)
    // const selectedIndex = 0;
    // Hook
    const [selectedIndex, setselectedIndex] = useState(-1);
    return (
        <>
            <h1>{heading}</h1>
            {/* {items.length === 0 && <p>No items found</p>} */}
            <ul className="list-group">
                {items.map((item, index) => <li className={selectedIndex === index ? "list-group-item active" : "list-group-item"} key={item}
                    onClick={() => { setselectedIndex(index); onSelectedItem(item); }
                    }>{item}</li>)}
                {/* <li className="list-group-item">An item</li>
                <li className="list-group-item">A second item</li>
                <li className="list-group-item">A third item</li>
                <li className="list-group-item">A fourth item</li>
                <li className="list-group-item">And a fifth one</li> */}
            </ul >
        </>);
}

export default ListGroup;