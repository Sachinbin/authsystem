import dotenv from 'dotenv';
dotenv.config();

import { z } from 'zod';

const envSchema = z.object({
    PORT : z.string().default('3000'),
    MONGO_URI : z.string(),
    JWT_ACCESS_SECRET : z.string(),
    JWT_REFRESH_SECRET : z.string(),
    JWT_ACCESS_EXPIRY : z.string(),
    REFRESH_TOKEN_EXPIRY_DAYS : z.string(),
    CLIENT_URL : z.string().url()
})

const env = envSchema.safeParse(process.env);

if(!env.success){
     console.error(
        "Invalid environment variables:",
        env.error.issues.map(({ path, message }) => ({
            path,
            message
        }))
    );
    process.exit(1);
}

export default env.data;