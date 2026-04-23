export {};

// This matches the "Custom Session Claims" JSON you set in the Clerk Dashboard
export type Roles = 'admin' | 'moderator';

declare global {
  interface CustomJwtSessionClaims {
    metadata: {
      role?: Roles;
    };
  }
}