// src/infrastructure/repositories/UserRepository.ts
import { IUserRepository } from "../../application/repositories/IUserRepository";
import { pool } from "../../database";
import { User } from "../../domain/entities/User";


export class UserRepository implements IUserRepository {
    async save(user: User): Promise<User> {
        await pool.query(
            "INSERT INTO users(id, name, email, password) VALUES($1,$2,$3,$4)",
            [user.id, user.name, user.email, user.password]
        );
        return user;
    }

    async findByEmail(email: string): Promise<User | null> {
        const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (result.rows.length === 0) return null;
        const row = result.rows[0];
        return new User(row.id, row.name, row.email, row.password);
    }
}
