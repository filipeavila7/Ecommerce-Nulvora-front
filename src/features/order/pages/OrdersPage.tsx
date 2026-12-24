import { FiPackage } from "react-icons/fi";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";
import { getApiErrorMessage } from "../../../lib/apiError";


import "../styles/orders.css";
import { ORDER_STATUSES, type OrderStatus } from "../types/OrderTypes";
import { useOrders } from "../hooks/useOrders";
import OrderStatusTabs from "../components/OrderStatusTabs";
import OrderCard from "../components/OrderCard";

function OrdersPage() {
    const navigate = useNavigate();

    // A aba fica na URL (?status=PAID): voltar dos detalhes mantém o filtro
    const [searchParams, setSearchParams] = useSearchParams();
    const param = searchParams.get("status");
    const status = ORDER_STATUSES.find((value) => value === param) ?? null;

    const {
        data,
        isPending,
        isError,
        error,
        refetch,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage
    } = useOrders(status);

    const orders = data?.pages.flatMap((page) => page.content) ?? [];

    function handleSelect(newStatus: OrderStatus | null) {
        setSearchParams(newStatus ? { status: newStatus } : {}, { replace: true });
    }

    return (
        <div className="orders">
            <header className="orders__header">
                <p className="orders__eyebrow">Minha conta</p>
                <h1 className="orders__title">Meus pedidos</h1>
            </header>

            <OrderStatusTabs selected={status} onSelect={handleSelect} />

            {isPending && (
                <div className="orders__list" aria-busy="true">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="orders__skeleton" />
                    ))}
                </div>
            )}

            {isError && (
                <FeedbackBlock message={getApiErrorMessage(error)} onRetry={() => refetch()} />
            )}

            {!isPending && !isError && orders.length === 0 && (
                <div className="orders__empty">
                    <FiPackage size={36} aria-hidden="true" />
                    <p>
                        {status
                            ? "Nenhum pedido com esse status."
                            : "Você ainda não fez nenhum pedido."}
                    </p>
                    <Link to="/" className="orders__empty-button">
                        Explorar produtos
                    </Link>
                </div>
            )}

            {orders.length > 0 && (
                <ul className="orders__list">
                    {orders.map((order) => (
                        <li key={order.id}>
                            {/* rota da futura página de detalhes: /pedidos/:orderId */}
                            <OrderCard order={order} onClick={(o) => navigate(`/pedidos/${o.orderId}`)} />
                        </li>
                    ))}
                </ul>
            )}

            {hasNextPage && (
                <div className="orders__more">
                    <button
                        type="button"
                        className="orders__button"
                        onClick={() => fetchNextPage()}
                        disabled={isFetchingNextPage}
                    >
                        {isFetchingNextPage ? "Carregando..." : "Carregar mais"}
                    </button>
                </div>
            )}
        </div>
    );
}

export default OrdersPage;