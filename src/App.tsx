import './App.css'
import {useState} from "react";
import type {OrderState} from "./types";
import {menu} from "./constants.ts";
import Total from "./components/Total/Total.tsx";
import Order from "./components/Order/Order.tsx";

const App = () => {
    const [orders, setOrders] = useState<OrderState[]>([
        {name: 'Hamburger', amount: 0},
        {name: 'Fries', amount: 0},
        {name: 'Coffee', amount: 0},
        {name: 'Tea', amount: 0},
        {name: 'Cola', amount: 0},
        {name: 'Pancake', amount: 0},
    ]);

    const hasOrders = orders.some(order => order.amount > 0);

    const addOrders = (name: string) => {
        setOrders(prevState =>
            prevState.map(food => {
                if (food.name === name) {
                    return {
                        ...food,
                        amount: food.amount + 1,
                    };
                }
                return food;
            })
        );
    };

    const removeOrders = (name: string) => {
        setOrders(prevState =>
            prevState.map(food => {
                if (food.name === name && food.amount > 0) {
                    return {
                        ...food,
                        amount: food.amount - 1,
                    }
                }
                return food;
            })
        )
    };

    const removeAllOrders = (name: string) => {
        setOrders(prevState =>
            prevState.map(food => {
                if (food.name === name) {
                    return {
                        ...food,
                        amount: 0,
                    }
                }
                return food;
            })
        )
    }
    return (
        <div className={'Container'}>
            <div className={'Order'}>
                {hasOrders ? (
                    <>
                        <Order orders={orders} removeOrders={removeOrders} removeAllOrders={removeAllOrders}/>
                        <Total orders={orders}/>
                    </>
                ) : <p>Order is Empty! <br/> Please add some items</p>
                }
            </div>
            <div className={'MenuForOrder'}>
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
                        <p>{foodPosition.name}: {foodPosition.price}KGZ</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default App
