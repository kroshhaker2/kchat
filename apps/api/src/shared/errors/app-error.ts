export class AppError extends Error {
    readonly statusCode: number;
    readonly code: string;

    constructor(error: { message: string; statusCode: number; code: string }) {
        super(error.message);
        this.name = new.target.name;
        this.statusCode = error.statusCode;
        this.code = error.code;
    }
}
