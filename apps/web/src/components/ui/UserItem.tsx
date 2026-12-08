import { User } from '~/lib/db';
import Avatar from './Avatar';

import styles from './UserItem.module.css';

interface UserItemProps {
    user: User;
    onClick?: () => void;
}

export function UserItem(props: UserItemProps) {
    return (
        <button class={styles.item} onClick={props.onClick} type="button">
            <Avatar />

            <span class={styles.username}>@{props.user.username}</span>
        </button>
    );
}
