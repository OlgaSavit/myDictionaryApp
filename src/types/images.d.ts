// React Native resolves static image imports to a numeric resource ID.
declare module '*.png' {
  const value: number;
  export default value;
}
