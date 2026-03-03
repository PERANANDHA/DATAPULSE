// Temporary permissive shims to reduce TypeScript noise when node_modules/@types are not installed.
// These are intentionally permissive. Remove or replace with proper @types packages when available.

declare namespace React {
  type ReactNode = any;
  type FC<P = {}> = (props: P & { children?: ReactNode }) => any;
  type ChangeEvent<T = any> = any;
}

declare module 'react' {
  export function useState<T = any>(initialState?: T | (() => T)):
    [T, (value: T | ((prev: T) => T)) => void];
  export function useRef<T = any>(initialValue?: T | null): { current: T | null };
  export function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  export function useMemo<T = any>(factory: () => T, deps?: any[]): T;
  export function useCallback<T extends (...args: any[]) => any>(cb: T, deps?: any[]): T;
  export function useContext<T = any>(context: any): T;
  export function useReducer<R extends (...args: any[]) => any, I = any>(reducer: R, initialState: I): [any, (action: any) => void];
  export function useLayoutEffect(effect: () => void | (() => void), deps?: any[]): void;
  export function useImperativeHandle(ref: any, init: () => any, deps?: any[]): void;
  export function useDebugValue(value: any): void;
  export function memo<T = any>(component: T): T;
  export type ChangeEvent<T = any> = React.ChangeEvent<T>;
  export type FC<P = {}> = React.FC<P>;
  const React: any;
  export default React;
}

declare module 'framer-motion' {
  export const motion: any;
  const _default: any;
  export default _default;
}

declare module 'react/jsx-runtime' {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

declare module 'lucide-react' {
  export const FileSpreadsheet: any;
  export const Trash2: any;
  export const Upload: any;
  export const Loader: any;
  const _default: any;
  export default _default;
}

declare module 'react-dom/client' {
  // Minimal typing for createRoot to satisfy compile-time checks in this project.
  export function createRoot(el: any): { render: (node: any) => void };
}

// Allow importing stylesheets directly in TS/TSX files
declare module '*.css';
declare module '*.scss';
declare module '*.less';

// Minimal shims for react-router-dom and Vite import.meta.env used in this project.
declare module 'react-router-dom' {
  export const BrowserRouter: any;
  export const Routes: any;
  export const Route: any;
  export const Link: any;
  export const NavLink: any;
  export const useNavigate: any;
  export const useLocation: any;
  export const useParams: any;
  export const useSearchParams: any;
  export default {} as any;
}

interface ImportMetaEnv {
  readonly BASE_URL?: string;
  // Add other env vars here as needed
  [key: string]: any;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Expand core React shims to include commonly-used types and helpers
declare module 'react' {
  export function forwardRef<T = any, P = any>(
    render: (props: P, ref: any) => any
  ): any;
  export type ComponentProps<T = any> = any;
  export type ComponentPropsWithoutRef<T = any> = any;
  export type ButtonHTMLAttributes<T = any> = any;
  export type HTMLAttributes<T = any> = any;
  export type ReactNode = any;
  export type ComponentType<P = any> = any;
  export type RefAttributes<T = any> = any;
  export type Ref<T = any> = any;
}

// Modules with missing or complex typings — provide permissive shims below.
declare module '@tanstack/react-query' {
  export const QueryClient: any;
  export const QueryClientProvider: any;
  export default {} as any;
}

declare module 'framer-motion' {
  export const motion: any;
  export const AnimatePresence: any;
  export default {} as any;
}

declare module 'lucide-react' {
  export const ArrowRight: any;
  export const BarChart4: any;
  export const LineChart: any;
  export const FileSpreadsheet: any;
  export const Users: any;
  export const ArrowLeft: any;
  export const Eye: any;
  export const EyeOff: any;
  export const Check: any;
  export const X: any;
  export const AlertTriangle: any;
  export const ChevronLeft: any;
  export const ChevronRight: any;
  export const MoreHorizontal: any;
  export const Upload: any;
  export const Loader: any;
  export const Calculator: any;
  export const ChevronDown: any;
  export const ChevronUp: any;
  export const BadgeCheck: any;
  export const Building: any;
  export const Mail: any;
  export const IdCard: any;
  export const GraduationCap: any;
  export const Briefcase: any;
  export const PanelLeft: any;
  const _default: any;
  export default _default;
}

declare module 'zod';
declare module 'react-hook-form';
declare module '@hookform/resolvers/zod';

declare module 'tailwind-merge';
declare module '@radix-ui/react-slot' {
  export const Slot: any;
}
declare module '@radix-ui/react-toast' {
  export const Provider: any;
  export const Viewport: any;
  export const Root: any;
  export const Title: any;
  export const Description: any;
  export const Close: any;
}
declare module 'class-variance-authority';
declare module 'react-day-picker';
declare module 'sonner';
declare module '@hookform/resolvers';
declare module 'react-resizable-panels';
declare module 'react-router-dom';
declare module 'date-fns';

declare module 'xlsx';

declare module 'docx';

declare module 'jspdf';

declare module 'jspdf-autotable';

declare module 'input-otp';

declare module 'embla-carousel-react';

declare module 'recharts';

declare module '@radix-ui/react-accordion';

declare module '@radix-ui/react-alert-dialog';

declare module '@radix-ui/react-aspect-ratio';

declare module '@radix-ui/react-avatar';

declare module '@radix-ui/react-checkbox';

declare module '@radix-ui/react-collapsible';

declare module '@radix-ui/react-context-menu';

declare module '@radix-ui/react-dialog';

declare module '@radix-ui/react-dropdown-menu';

declare module '@radix-ui/react-hover-card';

declare module '@radix-ui/react-label';

declare module '@radix-ui/react-menubar';

declare module '@radix-ui/react-navigation-menu';

declare module '@radix-ui/react-popover';

declare module '@radix-ui/react-progress';

declare module '@radix-ui/react-radio-group';

declare module '@radix-ui/react-scroll-area';

declare module '@radix-ui/react-select';

declare module '@radix-ui/react-separator';

declare module '@radix-ui/react-slider';

declare module '@radix-ui/react-switch';

declare module '@radix-ui/react-tabs';

declare module '@radix-ui/react-toggle';

declare module '@radix-ui/react-toggle-group';

declare module '@radix-ui/react-tooltip';

// Additional React typings and module shims to cover commonly-used DOM/Component types
declare module 'react' {
  export function createContext<T = any>(value: T): any;
  export function useId(): string;
  export type ElementRef<T = any> = any;
  export type ReactElement<P = any> = any;
  export type CSSProperties = any;
  export type TextareaHTMLAttributes<T = any> = any;
  export type TextareaProps = any;
}

declare module 'class-variance-authority' {
  export type VariantProps<T = any> = any;
  export function cva(...args: any[]): any;
}

declare module 'clsx' {
  export type ClassValue = any;
  export function clsx(...args: any[]): string;
  const _default: any;
  export default _default;
}

declare module 'recharts' {
  export const ResponsiveContainer: any;
  export const Tooltip: any;
  export const Legend: any;
  export type LegendProps = any;
  const _default: any;
  export default _default;
}

declare module 'react-hook-form' {
  export type FieldValues = any;
  export type SubmitHandler<T> = any;
  export function useForm<T = any>(options?: any): any;
}

declare module 'zod' {
  // Minimal type helper for `z.infer<T>` usage in this project
  export type infer<T> = any;
  const _default: any;
  export default _default;
}

// Radix toast action shim
declare module '@radix-ui/react-toast' {
  export const Provider: any;
  export const Viewport: any;
  export const Root: any;
  export const Title: any;
  export const Description: any;
  export const Close: any;
  export const Action: any;
}

