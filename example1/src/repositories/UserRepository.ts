// UserRepository.ts
// Concrete repository for the `users` resource. Inherits generic CRUD
// methods from `BaseRepository` and may include domain-specific
// methods such as `searchByName`.
import { BaseRepository } from '@core/BaseRepository'
import { HttpClient } from '@core/HttpClient'
import { User, CreateUser, UpdateUser } from '@models/User'

export class UserRepository extends BaseRepository<User, CreateUser, UpdateUser> {
  constructor(http: HttpClient) {
    super(http, 'users')
  }

  // Example domain-specific method (search by name)
  searchByName(q: string): Promise<User[]> {
    return this['http'].get<User[]>(`/users`, { params: { q } })
  }
}
