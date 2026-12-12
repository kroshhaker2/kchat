import { RouteSectionProps } from '@solidjs/router';

import styles from './chat.module.css';
import Sidebar from '~/components/chat/Sidebar';
import { RealtimeProvider } from '~/providers/RealtimeProvider';

export default function ChatLayout(props: RouteSectionProps) {
    return (
        <RealtimeProvider>
            <div class={styles.layout}>
                <Sidebar />
                <main>{props.children}</main>
            </div>
        </RealtimeProvider>
    );
}
