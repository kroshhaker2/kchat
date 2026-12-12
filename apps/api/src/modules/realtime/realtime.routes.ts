import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';
import { clientPayloadSchema } from '@site/shared';
import { handlePayload } from './realtime.handlers.js';

export const realtimeRoutes: FastifyPluginCallbackZod = (app, _options, done) => {
    app.get(
        '/',
        {
            websocket: true,
        },
        async (socket, request) => {
            await app.authenticate(request);

            const userId = request.user!.id;

            const connection = app.connections.add(userId, socket);

            socket.on('close', () => {
                app.connections.remove(connection.id);
            });

            socket.on('error', (error) => {
                app.log.error(error);
                socket.terminate();
            });

            socket.on('message', async (raw) => {
                try {
                    const json: unknown = JSON.parse(raw.toString());
                    const payload = clientPayloadSchema.parse(json);

                    await handlePayload(app.connections, socket, connection.id, payload);
                } catch (error) {
                    app.log.error(error);

                    if (socket.readyState === socket.OPEN) {
                        socket.send(
                            JSON.stringify({
                                type: 'error',
                                data: {
                                    code: 'REQUEST_FAILED',
                                },
                            }),
                        );
                    }
                }
            });
        },
    );

    done();
};
