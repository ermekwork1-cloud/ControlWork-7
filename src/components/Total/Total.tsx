import {menu} from "../../constants.ts"
import type {OrderState} from "../../types";

interface Props {
    orders: OrderState[]
}


const Total = ({orders}: Props) => {
    const totalPrice = orders.reduce((acc, orderFood) => {

        const foodMenu = menu.find(food => food.name === orderFood.name);

        if (foodMenu === undefined) {
            return acc
        }

        return acc + foodMenu.price * orderFood.amount;

    }, 0);
    return (
        <>
            <h3> Total price{<b>{totalPrice}</b>}</h3>
        </>
    );
};

export default Total;