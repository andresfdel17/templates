export interface IConnectionParameters {
    host?: string;
    port?: number;
    user?: string;
    password?: string;
    database?: string;
    max?: number;
    idleTimeoutMillis?: number;
    query_timeout?: number;
    connect_timeout?: number;
}
