import { Schema, model, models } from "mongoose";

const userSchema = new Schema(
    {
        firstName: String,
        lastName: String,
        studentNumber: String,
        email: String,
        password: String,
        level: Number,
        work: [{ date: String, sport: String, startTime: String, endTime: String }],
    },
    { collection: "users" }
);

const User = models.User || model("User", userSchema);
export default User;
