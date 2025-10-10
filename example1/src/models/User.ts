// User.ts
// Defines the User model and commonly-used helper types for creating
// and updating users. Keep DTO shape here to share types across UI
// and repository layers.
export interface User {
  id: number
  submitter: string
  agency: string
  solicitation: string
}

export type CreateUser = Omit<User, 'id'>
export type UpdateUser = Partial<Omit<User, 'id'>>
