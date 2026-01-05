declare module 'dotenv' {
  const dotenv: { config: (opts?: { path?: string } ) => { parsed?: Record<string, string> | undefined } };
  export default dotenv;
}
