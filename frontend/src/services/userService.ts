import { User } from "@/models/user.model";

const API_URL = import.meta.env.VITE_API_URL;

export const getUserById = async (id: string) => {
    try {
        const response = await fetch(`${API_URL}/users/${id}`, {
            credentials: "include",
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch user: ${response.statusText}`);
        }
        const data = await response.json();
        const user: User = {
            _id: data.user._id,
            username: data.user.username,
            role: data.user.role,
            created_at: new Date(data.user.created_at),
        };
        return user;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(`${error.message}`);
        } else {
            throw new Error("Unexpected error");
        }
    }
}