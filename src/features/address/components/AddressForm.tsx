import { useState } from "react";
import type { FormEvent, InputHTMLAttributes } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";
import { getApiErrorMessage } from "../../../lib/apiError";
import { useAddress, useSaveAddress, useZipCode } from "../hooks/useAddresses";
import "../styles/address.css";
import type { AddressResponse } from "../types/AddressTypes";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string };

function Field({ label, className = "", ...props }: FieldProps) {
    return (
        <label className={`address-field ${className}`}>
            <span>{label}</span>
            <input {...props} />
        </label>
    );
}

const maskZip = (value: string) => value.replace(/\D/g, "").slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2");

function AddressForm({ address }: { address?: AddressResponse }) {
    const navigate = useNavigate();
    const location = useLocation();
    const save = useSaveAddress();

    const [form, setForm] = useState({
        zipCode: maskZip(address?.zipCode ?? ""),
        street: address?.street ?? "",
        number: address?.number ?? "",
        complement: address?.complement ?? "",
        neighborhood: address?.neighborhood ?? ""
    });

    const digits = form.zipCode.replace(/\D/g, "");
    const zip = useZipCode(digits);
    const found = digits.length === 8 && zip.data && !zip.data.erro ? zip.data : null;

    // o que o CEP informa vale e fica travado; CEP geral (sem rua/bairro) libera esses campos
    const street = found?.logradouro || form.street;
    const neighborhood = found?.bairro || form.neighborhood;
    const city = found?.localidade ?? "";
    const state = found?.uf ?? "";

    const change = (field: keyof typeof form) => (event: { target: { value: string } }) =>
        setForm((prev) => ({ ...prev, [field]: event.target.value }));

    function changeZip(value: string) {
        const zipCode = maskZip(value);
        if (zipCode === form.zipCode) return;
        // outro CEP: rua, número e bairro antigos deixam de fazer sentido
        setForm({ zipCode, street: "", number: "", complement: "", neighborhood: "" });
    }

    function goBack() {
        if (location.key !== "default") navigate(-1);
        else navigate("/enderecos");
    }

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        if (!found) return;
        const body = {
            zipCode: form.zipCode,
            street: street.trim(),
            number: form.number.trim(),
            complement: form.complement.trim(),
            neighborhood: neighborhood.trim(),
            city,
            state
        };
        save.mutate(address ? { addressId: address.id, body } : { addressId: null, body }, { onSuccess: goBack });
    }

    let hint = "Digite o CEP para liberar os campos.";
    if (zip.isFetching) hint = "Buscando CEP...";
    else if (zip.isError) hint = getApiErrorMessage(zip.error);
    else if (zip.data?.erro) hint = "CEP não encontrado.";
    else if (found) hint = "Cidade e estado vêm do CEP.";

    return (
        <form className="address-form" onSubmit={handleSubmit}>
            <Field label="CEP" value={form.zipCode} onChange={(e) => changeZip(e.target.value)} inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" required />
            <p className="address-form__hint address__muted" aria-live="polite">{hint}</p>

            <Field className="address-field--full" label="Rua" value={street} onChange={change("street")} disabled={!found} readOnly={Boolean(found?.logradouro)} maxLength={150} required />
            <Field label="Número" value={form.number} onChange={change("number")} disabled={!found} maxLength={20} required />
            <Field label="Complemento" value={form.complement} onChange={change("complement")} disabled={!found} maxLength={100} />
            <Field className="address-field--full" label="Bairro" value={neighborhood} onChange={change("neighborhood")} disabled={!found} readOnly={Boolean(found?.bairro)} maxLength={100} required />
            <Field label="Cidade" value={city} disabled={!found} readOnly />
            <Field label="Estado" value={state} disabled={!found} readOnly />

            <div className="address-form__actions">
                <button type="button" className="address__secondary" onClick={goBack}>Cancelar</button>
                <button type="submit" className="address__primary" disabled={!found || save.isPending}>
                    {save.isPending ? "Salvando..." : "Salvar endereço"}
                </button>
            </div>
        </form>
    );
}

// /enderecos/novo (sem parâmetro) ou /enderecos/:addressId
function AddressFormPage() {
    const { addressId } = useParams();
    const id = addressId ? Number(addressId) : null;
    const { data, isPending, isError, error, refetch } = useAddress(id);

    return (
        <div className="address">
            <header className="address__header">
                <h1 className="address__title">{id === null ? "Novo endereço" : "Editar endereço"}</h1>
            </header>

            {id === null && <AddressForm />}
            {id !== null && isPending && <div className="address__skeleton" aria-busy="true" />}
            {id !== null && isError && <FeedbackBlock message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
            {id !== null && data && <AddressForm key={id} address={{ ...data, id }} />}
        </div>
    );
}

export default AddressFormPage;