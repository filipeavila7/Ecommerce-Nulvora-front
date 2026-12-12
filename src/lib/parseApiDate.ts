// Converte "dd/MM/yyyy HH:mm:ss" (formato das datas da API) em Date, no horário local
export function parseApiDate(value: string | null | undefined): Date | null {
    if (!value) return null;

    const match = /^(\d{2})\/(\d{2})\/(\d{4})(?: (\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(value);
    if (!match) return null;

    const [, day, month, year, hour = "0", minute = "0", second = "0"] = match;

    return new Date(
        Number(year),
        Number(month) - 1,
        Number(day),
        Number(hour),
        Number(minute),
        Number(second)
    );
}