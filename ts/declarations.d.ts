declare module '*.scss'; 
declare module '*.css';
declare module '*.json' {
	const value: unknown;
	export default value;
}
