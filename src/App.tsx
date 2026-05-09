import './App.css'
import hamburgerImage from "./assets/Hamburger.jpg";
import friesImage from "./assets/Fries.jpg";
import coffeeImage from "./assets/coffee.jpg";
import teaImage from "./assets/tea.jpg";
import colaImage from "./assets/cola.jpg";
import pancakeImage from "./assets/pancake.jpg";
import {useState} from "react";

interface menuProps {
    name: string,
    price: number,
    image: string,
    id: string,
}

interface IngredientsState {
    name: string,
    amount: number,
}


const menu: menuProps[] = [
    {name: 'Hamburger', price: 180, image: hamburgerImage, id: crypto.randomUUID()},
    {name: 'Fries', price: 50, image: friesImage, id: crypto.randomUUID()},
    {name: 'Coffee', price: 80, image: coffeeImage, id: crypto.randomUUID()},
    {name: 'Tea', price: 50, image: teaImage, id: crypto.randomUUID()},
    {name: 'Cola', price: 80, image: colaImage, id: crypto.randomUUID()},
    {name: 'Pancake', price: 40, image: pancakeImage, id: crypto.randomUUID()},
]
console.log(menu);

const App = () => {
    const [ingredients, setIngredients] = useState<IngredientsState[]>([
        {name: 'Hamburger', amount: 0,},
        {name: 'Fries', amount: 0,},
        {name: 'Coffee', amount: 0,},
        {name: 'Tea', amount: 0,},
        {name: 'Cola', amount: 0,},
        {name: 'Pancake', amount: 0,},
    ]);

    return (
        <div className={'Container'}>
            <div className={'Order'}>
                <p>Write now nothing</p>
            </div>
            <div className={'MenuForOrder'}>
                {menu.map(foodPosition => (
                    <div className='FoodPosition' key={foodPosition.id}>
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
