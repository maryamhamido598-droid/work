import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
//  Setup the adapter
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
//  Initialize Prisma with the adapter
const prisma = new PrismaClient({ adapter });
//  export glopal prisma api
export default prisma;