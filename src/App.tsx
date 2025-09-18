import { useState, useEffect } from 'react';
import './App.css';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import type { Result } from './types';
import { fetchPokemon } from './api/pokemonApi';

export function useDebounce<T>(value: T, delay: number = 500): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]);

    console.log(debouncedValue);

    return debouncedValue;
}

export const SearchPokemon: React.FC = () => {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 500);

    const { data, error, isLoading } = useQuery({
        queryKey: ['pokemon'],
        queryFn: fetchPokemon,
    });

    const [results, setResults] = useState<string[]>([]);
    
    useEffect(() => {
        if (!debouncedQuery) {
            setResults([]);
            return;
        }

        if (data) {
            console.log(data)
            const filtered = data
              .map((p: Result) => p.name)
              .filter((name: string) =>
                  name.includes(debouncedQuery.toLowerCase())
              );
                
            setResults(filtered);
        }
    }, [debouncedQuery, data]);


    return (
        <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
            <h2>Search Pokémon</h2>
            <input
                type="text"
                placeholder="Type a Pokémon name..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ width: '100%', padding: 8, fontSize: 16 }}
            />
            {isLoading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>{error.message}</p>}
            <ul>
                {results.map((name) => (
                    <li key={name}>{name}</li>
                ))}
            </ul>
        </div>
    );
};

const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SearchPokemon />
        </QueryClientProvider>
    );
}

export default App;