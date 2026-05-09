import './Buttons.css'

interface Props {
    name: string;
    removeOrders: (name: string) => void;
    removeAllOrders: (name: string) => void;
}

const Button = ({name, removeAllOrders, removeOrders}: Props) => {
    return (
        <div className={'ContainerBtn'}>
            <button className={'RemoveOrdersButton'}
                    onClick={() => removeOrders(name)}>Удалить
            </button>
            <button className={'RemoveAllOrdersButton'}
                    onClick={() => removeAllOrders(name)}>Удалить всё
            </button>
        </div>
    );
};

export default Button;