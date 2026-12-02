export interface PageResponse<T> {
    content: T[];
    number: number; // página atual (começa em 0)
    size: number;
    totalElements: number;
    totalPages: number;
    first: boolean;
    last: boolean;
    empty: boolean;
}