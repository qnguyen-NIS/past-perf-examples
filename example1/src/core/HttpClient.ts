// HttpClient.ts
// Small wrapper around axios to centralize HTTP configuration,
// interceptors and normalized error handling. Use this class for all
// network requests to keep request/response behavior consistent.
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'

export interface RequestOptions extends AxiosRequestConfig {}

export class HttpClient {
  private instance: AxiosInstance

  constructor(baseURL: string) {
    this.instance = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    // Request interceptor (e.g., attach token)
    this.instance.interceptors.request.use((config) => {
      // Example: read token from localStorage
      const token = localStorage.getItem('token')
      if (token) {
        config.headers = config.headers ?? {}
        config.headers['Authorization'] = `Bearer ${token}`
      }
      return config
    })

    // Response interceptor (error normalization)
    this.instance.interceptors.response.use(
      (res) => res,
      (error) => {
        const status = error?.response?.status ?? 0
        const message = error?.response?.data?.message || error.message || 'Request error'
        return Promise.reject(new HttpError(status, message))
      }
    )
  }

  public async get<T>(url: string, options?: RequestOptions): Promise<T> {
    const res: AxiosResponse<T> = await this.instance.get(url, options)
    return res.data
  }

  public async post<T, B = unknown>(url: string, body?: B, options?: RequestOptions): Promise<T> {
    const res: AxiosResponse<T> = await this.instance.post(url, body, options)
    return res.data
  }

  public async put<T, B = unknown>(url: string, body?: B, options?: RequestOptions): Promise<T> {
    const res: AxiosResponse<T> = await this.instance.put(url, body, options)
    return res.data
  }

  public async delete<T>(url: string, options?: RequestOptions): Promise<T> {
    const res: AxiosResponse<T> = await this.instance.delete(url, options)
    return res.data
  }
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message)
    this.name = 'HttpError'
  }
}
