import "server-only"
import bcrypt from "bcryptjs"
import { findUserByEmail, createUser } from "@/app/features/auth/user.repository"

export async function registerUser(data: {email: string, password: string}){
    const user = await findUserByEmail(data.email);

    if(user){
        return { success: false as const, error: "This user does already exist"};
    }

    const hash = await bcrypt.hash(data.password, 10);
    
    const newUser = await createUser({email: data.email, passwordHash: hash});

    return {success: true as const, userEmail: newUser.email }
}

export async function loginUser(data: {email: string, password: string}){
    const user = await findUserByEmail(data.email);

    if(!user){
        return {success: false as const, error: "Wrong email or password"};
    }

    const loginOK = await bcrypt.compare(data.password, user.passwordHash);

    if(!loginOK){
        return {success: false as const, error: "Wrong email or password"};
    }

    return {success: true as const, userId: user.id};
}