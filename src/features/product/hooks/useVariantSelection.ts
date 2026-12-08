import { useMemo, useState } from "react";
import type { ProductDetails, ProductVariant } from "../services/ProductService";


// attributeName -> optionName. Genérico: nenhum atributo é conhecido de antemão.
export type Selection = Record<string, string>;

export type OptionStatus = "available" | "out-of-stock" | "unavailable";

const hasStock = (variant: ProductVariant) => variant.stockQuantity > 0;

// A variante atende à seleção se possuir TODOS os pares (atributo, opção) escolhidos
function matches(variant: ProductVariant, selection: Selection): boolean {
    return Object.entries(selection).every(([attributeName, optionName]) =>
        variant.attributes.some(
            (attr) => attr.attributeName === attributeName && attr.optionName === optionName
        )
    );
}

function toSelection(variant: ProductVariant): Selection {
    return Object.fromEntries(
        variant.attributes.map((attr) => [attr.attributeName, attr.optionName])
    );
}

export function useVariantSelection(product: ProductDetails) {
    // Só variantes ativas, com a padrão primeiro
    const variants = useMemo(
        () =>
            product.productVariants
                .filter((variant) => variant.active)
                .sort((a, b) => Number(b.isDefault) - Number(a.isDefault)),
        [product.productVariants]
    );

    // Começa na primeira variante com estoque (a padrão, se tiver estoque)
    const [selection, setSelection] = useState<Selection>(() => {
        const initial = variants.find(hasStock) ?? variants[0];
        return initial ? toSelection(initial) : {};
    });

    const isComplete = product.productAttributes.every(
        (attribute) => selection[attribute.name] !== undefined
    );

    const selectedVariant = isComplete
        ? (variants.find((variant) => matches(variant, selection)) ?? null)
        : null;

    // Testa a opção combinada com as escolhas atuais dos OUTROS atributos
    function getOptionStatus(attributeName: string, optionName: string): OptionStatus {
        const candidate: Selection = { ...selection, [attributeName]: optionName };
        const matching = variants.filter((variant) => matches(variant, candidate));

        if (matching.length === 0) return "unavailable"; // combinação não existe
        return matching.some(hasStock) ? "available" : "out-of-stock";
    }

    function select(attributeName: string, optionName: string) {
        if (getOptionStatus(attributeName, optionName) !== "available") return;
        setSelection((prev) => ({ ...prev, [attributeName]: optionName }));
    }

    return { selection, select, selectedVariant, getOptionStatus };
}