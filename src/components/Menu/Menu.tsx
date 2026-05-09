import {menu} from "../../constants.ts";
import './Menu.css'

interface Props {
    addOrders: (name: string) => void;
}


const Menu = ({addOrders}:Props) => {
    return (
        <div className={'MenuForOrder'}>
            <h2>Add items:</h2>
            {menu.map(foodPosition => (
                <div
                    className='FoodPosition'
                    key={foodPosition.name}
                    onClick={() => addOrders(foodPosition.name)}>
                    <img
                        src={foodPosition.image}
                        alt={foodPosition.name}
                        className={'FoodImage'}
                    />
                    <p>{foodPosition.name}: {foodPosition.price} KGZ</p>
                </div>
            ))}
        </div>
    );
};

export default Menu;