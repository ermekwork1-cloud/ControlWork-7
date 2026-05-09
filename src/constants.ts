import hamburgerImage from "./assets/Hamburger.jpg";
import friesImage from "./assets/Fries.jpg";
import coffeeImage from "./assets/coffee.jpg";
import teaImage from "./assets/tea.jpg";
import colaImage from "./assets/cola.jpg";
import pancakeImage from "./assets/pancake.jpg";
import type {MenuProps} from "./types";

export const menu: MenuProps[] = [
    {name: 'Hamburger', price: 180, image: hamburgerImage,},
    {name: 'Fries', price: 50, image: friesImage,},
    {name: 'Coffee', price: 80, image: coffeeImage,},
    {name: 'Tea', price: 50, image: teaImage,},
    {name: 'Cola', price: 80, image: colaImage,},
    {name: 'Pancake', price: 40, image: pancakeImage,},
]