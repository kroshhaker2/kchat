import styles from './Avatar.module.css';

interface AvatarProps {
    size?: number;
}

export default function Avatar(props: AvatarProps) {
    return (
        <img
            style={{
                width: `${props.size ?? 2.5}rem`,
                height: `${props.size ?? 2.5}rem`,
            }}
            class={styles.avatar}
            src="https://i.pinimg.com/1200x/b7/46/f2/b746f2fd5b61e160d5dfa13d0656e2d5.jpg"
            alt="Avatar"
        />
    );
}
