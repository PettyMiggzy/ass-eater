// Placeholder until Auth.js lands: the navbar renders the logged-out state.
// Replace the body with `const session = await auth()` + a User lookup.
export type Viewer = { id: string; displayName: string; role: 'VIEWER' | 'CREATOR' | 'MODERATOR' | 'ADMIN'; creditBalance: number }

export async function getViewer(): Promise<Viewer | null> {
  return null
}
