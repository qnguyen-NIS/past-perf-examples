// BaseRepository.ts
// Generic repository that implements common CRUD operations using the
// provided `HttpClient`. Domain-specific repositories should extend
// this class and provide the resource name.
import { HttpClient } from '@core/HttpClient'

export abstract class BaseRepository<TEntity extends { id: string | number }, TCreate, TUpdate> {
  protected constructor(protected readonly http: HttpClient, private readonly resource: string) {}

  list(signal?: AbortSignal): Promise<TEntity[]> {
    return this.http.get<TEntity[]>(`/${this.resource}`, { signal })
  }

  getById(id: TEntity['id'], signal?: AbortSignal): Promise<TEntity> {
    return this.http.get<TEntity>(`/${this.resource}/${id}`, { signal })
  }

  create(payload: TCreate): Promise<TEntity> {
    return this.http.post<TEntity, TCreate>(`/${this.resource}`, payload)
  }

  update(id: TEntity['id'], payload: TUpdate): Promise<TEntity> {
    return this.http.put<TEntity, TUpdate>(`/${this.resource}/${id}`, payload)
  }

  delete(id: TEntity['id']): Promise<void> {
    return this.http.delete<void>(`/${this.resource}/${id}`)
  }
}
