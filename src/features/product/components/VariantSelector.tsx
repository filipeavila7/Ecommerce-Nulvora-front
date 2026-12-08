import type { OptionStatus, Selection } from "../hooks/useVariantSelection";
import type { ProductAttribute } from "../services/ProductService";

type VariantSelectorProps = {
    attributes: ProductAttribute[];
    selection: Selection;
    getOptionStatus: (attributeName: string, optionName: string) => OptionStatus;
    onSelect: (attributeName: string, optionName: string) => void;
};

const statusTitle: Record<OptionStatus, string | undefined> = {
    available: undefined,
    "out-of-stock": "Sem estoque",
    unavailable: "Combinação indisponível"
};

// Gera os seletores a partir dos atributos recebidos: nada aqui conhece "tamanho", "cor" etc.
function VariantSelector({ attributes, selection, getOptionStatus, onSelect }: VariantSelectorProps) {
    if (attributes.length === 0) return null;

    return (
        <div className="variants">
            {attributes.map((attribute) => {
                const labelId = `variant-attribute-${attribute.id}`;

                return (
                    <div key={attribute.id} className="variant-group" role="group" aria-labelledby={labelId}>
                        <p id={labelId} className="variant-group__label">
                            {attribute.name}
                            {selection[attribute.name] && (
                                <span className="variant-group__value">{selection[attribute.name]}</span>
                            )}
                        </p>

                        <div className="variant-group__options">
                            {attribute.options.map((option) => {
                                const isSelected = selection[attribute.name] === option.value;
                                const status = getOptionStatus(attribute.name, option.value);
                                const isUnavailable = status !== "available" && !isSelected;

                                return (
                                    <button
                                        key={option.id}
                                        type="button"
                                        className={
                                            "variant-option" +
                                            (isSelected ? " variant-option--selected" : "") +
                                            (isUnavailable ? " variant-option--unavailable" : "")
                                        }
                                        aria-pressed={isSelected}
                                        disabled={isUnavailable}
                                        title={isUnavailable ? statusTitle[status] : undefined}
                                        onClick={() => onSelect(attribute.name, option.value)}
                                    >
                                        {option.value}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default VariantSelector;