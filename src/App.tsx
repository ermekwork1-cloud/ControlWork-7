import './App.css'
import hamburgerImage from "./assets/Hamburger.jpg";
import friesImage from "./assets/Fries.jpg";
import coffeeImage from "./assets/coffee.jpg";
import teaImage from "./assets/tea.jpg";
import colaImage from "./assets/cola.jpg";
import pancakeImage from "./assets/pancake.jpg";
import {useState} from "react";

interface MenuProps {
    name: string,
    price: number,
    image: string,
}

interface OrderState {
    name: string,
    amount: number,
}

const menu: MenuProps[] = [
    {name: 'Hamburger', price: 180, image: hamburgerImage,},
    {name: 'Fries', price: 50, image: friesImage,},
    {name: 'Coffee', price: 80, image: coffeeImage,},
    {name: 'Tea', price: 50, image: teaImage,},
    {name: 'Cola', price: 80, image: colaImage,},
    {name: 'Pancake', price: 40, image: pancakeImage,},
]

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

    const totalPrice = orders.reduce((acc, orderFood) => {

        const foodMenu = menu.find(food => food.name === orderFood.name);

        if (foodMenu === undefined) {
            return acc
        }

        return acc + foodMenu.price * orderFood.amount;

    }, 0);

    return (
        <div className={'Container'}>
            <div className={'Order'}>
                {hasOrders ? (
                    <>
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
                                    <span>{orderFood.name} x {orderFood.amount} <b
                                        className={'Price'}>{price}KGZ</b></span>
                                    <div>
                                        <button className={'RemoveOrdersButton'}
                                                onClick={() => removeOrders(orderFood.name)}>Удалить
                                        </button>
                                        <button className={'RemoveAllOrdersButton'}
                                                onClick={() => removeAllOrders(orderFood.name)}>Удалить всё
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                       <h3>Total price {totalPrice}</h3>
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
