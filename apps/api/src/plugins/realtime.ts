import fp from 'fastify-plugin';
import websocket from '@fastify/websocket';
import type { FastifyPluginAsync } from 'fastify';
import { ConnectionManager } from '#modules/realtime/realtime.connections.js';

const plugin: FastifyPluginAsync = async (app) => {
    await app.register(websocket);

    app.decorate('connections', new ConnectionManager());
};

export const realtimePlugin = fp(plugin, { name: 'realtime' });
