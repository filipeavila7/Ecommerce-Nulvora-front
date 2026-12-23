import { ORDER_STATUSES, type OrderStatus } from "../types/OrderTypes";
import { orderStatusInfo } from "../utils/orderStatus";

type OrderStatusTabsProps = {
    selected: OrderStatus | null; // null = todos
    onSelect: (status: OrderStatus | null) => void;
};

function OrderStatusTabs({ selected, onSelect }: OrderStatusTabsProps) {
    const tabs: { status: OrderStatus | null; label: string }[] = [
        { status: null, label: "Todos" },
        ...ORDER_STATUSES.map((status) => ({ status, label: orderStatusInfo[status].tabLabel }))
    ];

    return (
        <nav className="order-tabs" aria-label="Filtrar pedidos por status">
            {tabs.map((tab) => (
                <button
                    key={tab.label}
                    type="button"
                    className={`order-tabs__tab${selected === tab.status ? " order-tabs__tab--active" : ""}`}
                    aria-current={selected === tab.status ? "page" : undefined}
                    onClick={() => onSelect(tab.status)}
                >
                    {tab.label}
                </button>
            ))}
        </nav>
    );
}

export default OrderStatusTabs;