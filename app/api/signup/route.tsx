/* eslint-disable @typescript-eslint/no-explicit-any */
import connectDb from "@/lib/connectDb";
import User from "@/lib/models/user";
import { createErrorResponse } from "@/lib/utils";
import { hash } from "bcrypt";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        await connectDb();
        const body = await request.json();
        const cookie = await cookies();

        let user = null;
        user = await User.findOne({ studentNumber: body.studentNumber.toLowerCase() });
        if (user) return createErrorResponse("Student Number already has an account", 406);

        const password = await hash(body.password, 10);

        user = await User.create({
            firstName: body.firstName,
            lastName: body.lastName,
            studentNumber: body.studentNumber,
            email: body.email,
            password: password,
            level: 1,
            work: [],
        });

        if (user) cookie.set(process.env.NEXT_PUBLIC_COOKIES + "user", user._id);

        return new NextResponse(JSON.stringify({ status: "success", data: user }), {
            status: 201,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error: any) {
        return createErrorResponse(error.message, 500);
    }
}
