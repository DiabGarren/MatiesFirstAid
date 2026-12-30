/* eslint-disable @typescript-eslint/no-explicit-any */
import connectDb from "@/lib/connectDb";
import User from "@/lib/models/user";
import { createErrorResponse } from "@/lib/utils";
import { compare } from "bcrypt";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        await connectDb();
        const body = await request.json();
        const cookie = await cookies();

        let user = null;

        user = await User.findOne({ studentNumber: body.studentNumber });
        if (!user) return createErrorResponse("Student number does not exist, please create an account", 406);

        const password = await compare(body.password, user.password);
        if (!password) return createErrorResponse("Password is incorrect", 406);

        cookie.set(process.env.NEXT_PUBLIC_COOKIES + "user", user._id);

        return new NextResponse(JSON.stringify({ status: "success" }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error: any) {
        return createErrorResponse(error.message, 500);
    }
}
