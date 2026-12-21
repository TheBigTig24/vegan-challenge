import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandler } from '@/lib/withErrorHandler';
import { pool } from '@/lib/db';

export const GET = withErrorHandler(async (req: NextRequest) => {
    // url parameters
    const searchParams = req.nextUrl.searchParams;
    const query = searchParams.get('recipe')?.trim();

    // return early if search bar is empty
    if (!query) {
        return NextResponse.json({ results: [] });
    }

    const [rows] = await pool.query(
        'SELECT * FROM recipes WHERE name LIKE ? LIMIT 10',
        [`%${query}%`]
    );

    return NextResponse.json({ results: rows });
});