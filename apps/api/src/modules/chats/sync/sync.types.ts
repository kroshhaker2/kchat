export type EntitiesIds = {
    messages: Array<string>;
};

export const EntitiesIds = {
    create(): EntitiesIds {
        return {
            messages: [],
        };
    },
};
