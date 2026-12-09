import { usersApi } from '../api/users.api';
import { db, User } from '../db';

export const usersService = {
    async getById(userId: string): Promise<User> {
        const cached = await db.users.get(userId);

        if (cached) {
            return cached;
        }

        const { user } = await usersApi.getById(userId);

        await db.users.put(user);

        return user;
    },
    async search(query: string): Promise<User[]> {
        const { users } = await usersApi.search(query);

        await db.users.bulkPut(users);

        return users;
    },
};
