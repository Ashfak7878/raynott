import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import User from './models/User.js';

dotenv.config();

const DEMO_USERS = [
  {
    name: 'Demo Parent',
    email: 'parent@raynottinfo.com',
    password: 'Parent@123',
    role: 'parent',
  },
  {
    name: 'Demo Student',
    email: 'student@raynottinfo.com',
    password: 'Student@123',
    role: 'student',
  },
  {
    name: 'Demo Staff',
    email: 'staff@raynottinfo.com',
    password: 'Staff@123',
    role: 'staff',
  },
];

async function seedUsers() {
  await connectDB();

  for (const item of DEMO_USERS) {
    const existing = await User.findOne({ email: item.email });
    if (existing) {
      console.log(`Already exists: ${item.email} (${item.role})`);
      continue;
    }

    const passwordHash = await bcrypt.hash(item.password, 10);
    await User.create({
      name: item.name,
      email: item.email,
      passwordHash,
      role: item.role,
    });
    console.log(`Created: ${item.email} (${item.role})`);
  }

  await mongoose.disconnect();
  console.log('Demo accounts ready!');
}

seedUsers().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});
