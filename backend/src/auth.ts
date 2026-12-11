import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./lib/prisma";

export const auth = betterAuth({
    baseURL: 'http://localhost:3000',

    trustedOrigins: [
        'http://localhost:5173',
    ],
    
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "sqlite", ...etc
    }),

    emailAndPassword: { 
        enabled: true, 
    }, 
    advanced: {
        database: {
            joins: true,
        },
    },
});