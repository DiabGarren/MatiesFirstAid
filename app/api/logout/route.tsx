/* eslint-disable @typescript-eslint/no-explicit-any */
import { createErrorResponse } from "@/lib/utils";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const cookie = await cookies();
        cookie.delete(process.env.NEXT_PUBLIC_COOKIES + "user");

        return new NextResponse(JSON.stringify({ status: "success" }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error: any) {
        return createErrorResponse(error.message, 500);
    }
}
