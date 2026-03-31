import type {User} from "@/app";

export const mockUsers: User[] = [
    {
        $id: "1",
        name: "Alice Chen",
        email: "alice@example.com",
        role: "admin",
        joinedAt: "2024-01-15"
    },
    {
        $id: "2",
        name: "Bob Wilson",
        email: "bob@example.com",
        role: "user",
        joinedAt: "2024-02-20"
    },
    {
        $id: "3",
        name: "Carol Smith",
        email: "carol@example.com",
        role: "user",
        joinedAt: "2024-03-10"
    },
    {
        $id: "4",
        name: "David Lee",
        email: "david@example.com",
        role: "user",
        joinedAt: "2024-01-05"
    },
    {
        $id: "5",
        name: "Emma Davis",
        email: "emma@example.com",
        role: "user",
        joinedAt: "2024-03-25"
    },

]

export function getFilteredUsers(searchTerm: string): User[] {
    return mockUsers.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesSearch
    })
}
