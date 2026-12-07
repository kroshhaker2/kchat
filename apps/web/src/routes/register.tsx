import { createSignal } from 'solid-js';
import { auth } from '~/lib/api/auth.api';

export default function Register() {
    const [loading, setLoading] = createSignal(false);
    const [error, setError] = createSignal('');

    const [username, setUsername] = createSignal('');
    const [nickname, setNickname] = createSignal('');
    const [password, setPassword] = createSignal('');
    const [confirmPassword, setConfirmPassword] = createSignal('');

    async function register() {
        try {
            if (loading()) return;

            setLoading(true);
            setError('');

            await auth.register(username(), nickname(), password());
            window.location.href = '/chat';
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Unknown error');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main class="min-h-screen flex items-center justify-center">
            <h1 class="text-2xl font-semibold">Register</h1>

            <input
                type="username"
                placeholder="Username"
                value={username()}
                onInput={(e) => setUsername(e.currentTarget.value)}
            />

            <input
                type="nickname"
                placeholder="Nickname"
                value={nickname()}
                onInput={(e) => setNickname(e.currentTarget.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password()}
                onInput={(e) => setPassword(e.currentTarget.value)}
            />

            <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword()}
                onInput={(e) => setConfirmPassword(e.currentTarget.value)}
            />

            {error() && <p class="text-red-500">{error()}</p>}

            <button onClick={register} disabled={loading()}>
                {loading() ? 'Signing in...' : 'Sign in'}
            </button>
        </main>
    );
}
