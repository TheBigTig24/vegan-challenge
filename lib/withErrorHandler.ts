import { NextRequest, NextResponse } from 'next/server';
import { ApiError } from './errors';

type RouteHandler = (
    req: NextRequest,
    context: { params: Promise<Record<string, string>> }
) => Promise<NextResponse | Response>;

export function withErrorHandler(handler: RouteHandler): RouteHandler {
    return async (req, context) => {
        try {
            return await handler(req, context);
        } catch (error) {
            if (error instanceof ApiError) {
                return NextResponse.json(
                    { error: error.message },
                    { status: error.statusCode }
                );
            }

            console.error('[Unhandled API Error]: ', error);
            return NextResponse.json(
                { error: 'Internal Server Error' },
                { status: 500 }
            );
        }
    };
}