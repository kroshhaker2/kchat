import { SearchIcon } from 'lucide-solid';

import styles from './SearchInput.module.css';

interface SearchInputProps {
    value: string;
    onInput: (value: string) => void;
}

export default function SearchInput(props: SearchInputProps) {
    return (
        <div class={styles.search}>
            <SearchIcon />
            <input
                value={props.value}
                onInput={(e) => props.onInput(e.currentTarget.value)}
                class={styles.input}
                type="text"
                placeholder="Поиск"
            />
        </div>
    );
}
