/* eslint-disable @typescript-eslint/no-explicit-any */
import connectDb from "@/lib/connectDb";
import User from "@/lib/models/user";
import { createErrorResponse } from "@/lib/utils";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const cookie = await cookies();
        const userId = cookie.get(process.env.NEXT_PUBLIC_COOKIES + "user");

        let user = null;

        if (userId) {
            await connectDb();
            user = await User.findOne({ _id: userId.value });
        } else {
            cookie.delete(process.env.NEXT_PUBLIC_COOKIES + "user");
        }

        return new NextResponse(JSON.stringify({ status: "success", data: user }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error: any) {
        return createErrorResponse(error.message, 500);
    }
}
