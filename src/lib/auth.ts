
'use server'

export interface User {
    id: string;
    name: string;
    username: string;
    role: 'admin' | 'sales';
}

export async function getUser(): Promise<User | null> {
    // Return a default admin user since authentication is removed
    return { id: '1', name: 'Admin', username: 'admin', role: 'admin' };
}
