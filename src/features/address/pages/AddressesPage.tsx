import { FiEdit2, FiMapPin, FiPlus } from "react-icons/fi";
import { Link } from "react-router-dom";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";
import { getApiErrorMessage } from "../../../lib/apiError";

import "../styles/address.css";
import { useAddresses, useSaveAddress } from "../hooks/useAddresses";

function AddressesPage() {
    const { data, isPending, isError, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } = useAddresses();
    const save = useSaveAddress();
    const addresses = data?.pages.flatMap((page) => page.content) ?? [];

    return (
        <div className="address">
            <header className="address__header">
                <h1 className="address__title">Meus endereços</h1>
                <Link to="/address/new" className="address__primary">
                    <FiPlus size={16} aria-hidden="true" /> Novo endereço
                </Link>
            </header>

            {isPending && <div className="address__skeleton" aria-busy="true" />}
            {isError && <FeedbackBlock message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
            {!isPending && !isError && addresses.length === 0 && (
                <p className="address__muted">Você ainda não cadastrou nenhum endereço.</p>
            )}

            <ul className="address__list">
                {addresses.map((address) => (
                    <li key={address.id} className={`address-card${address.defaultAddress ? " address-card--default" : ""}`}>
                        <FiMapPin size={18} aria-hidden="true" />
                        <div className="address-card__info">
                            <p>
                                <strong>{address.street}, {address.number}</strong>
                                {address.defaultAddress && <span className="address-card__badge">Padrão</span>}
                            </p>
                            <p className="address__muted">
                                {[address.complement, address.neighborhood].filter(Boolean).join(" · ")}
                            </p>
                            <p className="address__muted">
                                {address.city} - {address.state} · CEP {address.zipCode}
                            </p>
                        </div>
                        <div className="address-card__actions">
                            {!address.defaultAddress && (
                                <button
                                    type="button"
                                    className="address__secondary"
                                    disabled={save.isPending}
                                    onClick={() => save.mutate({ addressId: address.id, body: { defaultAddress: true } })}
                                >
                                    Tornar padrão
                                </button>
                            )}
                            <Link to={`/address/${address.id}`} className="address__secondary">
                                <FiEdit2 size={13} aria-hidden="true" /> Editar
                            </Link>
                        </div>
                    </li>
                ))}
            </ul>

            {hasNextPage && (
                <button type="button" className="address__secondary" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>
                    {isFetchingNextPage ? "Carregando..." : "Carregar mais"}
                </button>
            )}
        </div>
    );
}

export default AddressesPage;