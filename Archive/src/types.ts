export interface Pokemon {
    count: number;
    next: string;
    results: Result;
}

export interface Result {
    name: string;
    url: string;
}