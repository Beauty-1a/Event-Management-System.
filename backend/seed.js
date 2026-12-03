import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./src/models/User.js";
import Event from "./src/models/Event.js";
dotenv.config();
await mongoose.connect(process.env.MONGO_URI);
const accounts = [
  {
    name: "System Admin",
    email: "admin@eventapp.com",
    password: "Admin@123",
    role: "SUPER_ADMIN",
  },
  {
    name: "Demo Organiser",
    email: "organiser@eventapp.com",
    password: "Organiser@123",
    role: "ORGANISER",
  },
  {
    name: "Demo Participant",
    email: "participant@eventapp.com",
    password: "Participant@123",
    role: "PARTICIPANT",
  },
];
const users = {};
for (const item of accounts) {
  let user = await User.findOne({ email: item.email });
  if (!user) {
    user = await User.create({
      ...item,
      password: await bcrypt.hash(item.password, 12),
    });
  } else {
    user.password = await bcrypt.hash(item.password, 12);
    await user.save();
  }
  users[item.role] = user;
}
if (!(await Event.countDocuments())) {
  await Event.create([
    {
      title: "Tech Innovation Summit",
      description:
        "A day of talks, learning and networking about emerging technology.",
      venue: "Bhopal Convention Centre",
      date: new Date(Date.now() + 7 * 86400000),
      capacity: 100,
      status: "PUBLISHED",
      organiser: users.ORGANISER._id,
    },
    {
      title: "Web Development Workshop",
      description:
        "Hands-on workshop covering modern full-stack web development.",
      venue: "LNCT Campus, Bhopal",
      date: new Date(Date.now() + 14 * 86400000),
      capacity: 40,
      status: "PUBLISHED",
      organiser: users.ORGANISER._id,
    },
  ]);
}
console.log("Seed complete. Demo accounts are listed in README.md.");
await mongoose.disconnect();
