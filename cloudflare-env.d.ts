declare interface Fetcher {
  fetch(input: Request): Promise<Response>;
}

declare interface D1Database {
  prepare(query: string): unknown;
}

declare module "cloudflare:workers" {
  export const env: { DB?: D1Database; [binding: string]: unknown };
}
