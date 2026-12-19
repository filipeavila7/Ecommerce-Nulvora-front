import { useState } from "react";
import { FiShoppingBag } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";
import { getApiErrorMessage } from "../../../lib/apiError";
import type { CheckoutLocationState } from "../../checkout/services/CheckoutService";
import CartItemRow from "../components/CartItemRow";
import CartSummary from "../components/CartSummary";

import type { CartItemResponse } from "../services/CartService";

import "../styles/cart.css";
import { useCartItems } from "../hooks/useCartItems";

function CartSkeleton() {
    return (
        <div className="cart" aria-busy="true">
            <div className="cart__layout">
                <div className="cart__list">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="cart-skeleton cart-skeleton--item" />
                    ))}
                </div>
                <div className="cart-skeleton cart-skeleton--summary" />
            </div>
        </div>
    );
}

function CartPage() {
    const navigate = useNavigate();
    const { data: items, isPending, isError, error, refetch } = useCartItems();

    // Tudo que está disponível começa selecionado: guardamos só o que o usuário desmarcou
    const [deselectedIds, setDeselectedIds] = useState<Set<number>>(new Set());

    if (isPending) {
        return <CartSkeleton />;
    }

    if (isError) {
        return (
            <div className="cart">
                <FeedbackBlock message={getApiErrorMessage(error)} onRetry={() => refetch()} />
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="cart cart--empty">
                <FiShoppingBag size={40} aria-hidden="true" />
                <h1 className="cart__empty-title">Seu carrinho está vazio</h1>
                <p className="cart__empty-text">Que tal explorar o universo Nulvora?</p>
                <Link to="/" className="cart__empty-button">
                    Explorar produtos
                </Link>
            </div>
        );
    }

    const isSelected = (item: CartItemResponse) => item.available && !deselectedIds.has(item.id);

    const availableItems = items.filter((item) => item.available);
    const selectedItems = items.filter(isSelected);
    const allSelected = availableItems.length > 0 && selectedItems.length === availableItems.length;

    const selectedUnits = selectedItems.reduce((total, item) => total + item.quantity, 0);
    const subtotal = selectedItems.reduce((total, item) => total + item.subtotal, 0);
    const orginalSubtotal = selectedItems.reduce((total, item) => total + item.originalSubtotal, 0);

    function toggleItem(id: number) {
        setDeselectedIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    }

    function toggleAll() {
        setDeselectedIds(allSelected ? new Set(availableItems.map((item) => item.id)) : new Set());
    }

    // Monta o checkout com as variantes selecionadas e suas quantidades
    function handleCheckout() {
        const state: CheckoutLocationState = {
            items: selectedItems.map((item) => ({
                productVariantId: item.productVariant.id,
                quantity: item.quantity
            })),
            display: Object.fromEntries(
                selectedItems.map((item) => [
                    item.productVariant.id,
                    {
                        name: `${item.productVariant.productName} · ${item.productVariant.variantName}`,
                        imageUrl: item.productVariant.variantImgPrimary ?? null
                    }
                ])
            )
        };

        navigate("/checkout", { state });
    }

    return (
        <div className="cart">
            <header className="cart__header">
                <p className="cart__eyebrow">Carrinho</p>
                <h1 className="cart__title">Meu carrinho</h1>
            </header>

            <div className="cart__layout">
                <div>
                    <label className="cart__select-all">
                        <input
                            type="checkbox"
                            checked={allSelected}
                            disabled={availableItems.length === 0}
                            onChange={toggleAll}
                        />
                        Selecionar todos ({availableItems.length})
                    </label>

                    <ul className="cart__list" aria-label="Itens do carrinho">
                        {items.map((item) => (
                            <CartItemRow
                                key={item.id}
                                item={item}
                                selected={isSelected(item)}
                                onToggle={() => toggleItem(item.id)}
                            />
                        ))}
                    </ul>
                </div>

                <CartSummary
                    selectedUnits={selectedUnits}
                    subtotal={subtotal}
                    hasUnavailable={availableItems.length < items.length}
                    onCheckout={handleCheckout} 
                    originalSubtotal={orginalSubtotal}                
                    />
            </div>
        </div>
    );
}

export default CartPage;