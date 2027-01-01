/* eslint-disable @typescript-eslint/no-explicit-any */
import connectDb from "@/lib/connectDb";
import User from "@/lib/models/user";
import { User as U, Work } from "@/lib/interfaces";
import { createErrorResponse } from "@/lib/utils";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function PUT(request: Request) {
    try {
        await connectDb();
        const body = await request.json();
        const cookie = await cookies();

        let user: U | null = null;
        console.log("here");

        const userId = cookie.get(process.env.NEXT_PUBLIC_COOKIES + "user")?.value;
        user = await User.findOne({ _id: userId });
        if (user) {
            const work: Work[] | null = user.work;
            work.push(body.data);

            await User.updateOne({ _id: userId }, { work: work });
        }

        return new NextResponse(JSON.stringify({ status: "success" }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error: any) {
        return createErrorResponse(error.message, 500);
    }
}
