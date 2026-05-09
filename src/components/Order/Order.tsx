import {menu} from "../../constants.ts";
import type {OrderState} from "../../types";
import Button from "../Buttons/Button.tsx";
import './Order.css'

interface Props {
    orders: OrderState[];
    removeOrders: (name: string) => void;
    removeAllOrders: (name: string) => void;
}

const Order = ({orders, removeOrders, removeAllOrders}: Props) => {
    return (
        <>
            <h2>Order Details:</h2>
            {orders.map((orderFood) => {
                if (orderFood.amount <= 0) {
                    return;
                }
                const foodMenu = menu.find(food => food.name === orderFood.name);
                if (!foodMenu) {
                    return;
                }

                const price = orderFood.amount * foodMenu.price;
                return (
                    <div key={orderFood.name} className="OrderFood">
                                    <span className={'Food'}>{orderFood.name} x {orderFood.amount} <b
                                        className={'Price'}>{price}KGZ</b></span>
                        <Button name={orderFood.name} removeOrders={removeOrders} removeAllOrders={removeAllOrders}/>
                    </div>
                );
            })}
        </>
    );
};

export default Order;