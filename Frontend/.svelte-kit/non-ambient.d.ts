
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/api" | "/api/v1" | "/api/v1/config" | "/api/v1/config/[sgbd]" | "/api/v1/evaluate" | "/api/v1/health" | "/api/v1/parse" | "/api/v1/rules";
		RouteParams(): {
			"/api/v1/config/[sgbd]": { sgbd: string }
		};
		LayoutParams(): {
			"/": { sgbd?: string | undefined };
			"/api": { sgbd?: string | undefined };
			"/api/v1": { sgbd?: string | undefined };
			"/api/v1/config": { sgbd?: string | undefined };
			"/api/v1/config/[sgbd]": { sgbd: string };
			"/api/v1/evaluate": Record<string, never>;
			"/api/v1/health": Record<string, never>;
			"/api/v1/parse": Record<string, never>;
			"/api/v1/rules": Record<string, never>
		};
		Pathname(): "/" | `/api/v1/config/${string}` & {} | "/api/v1/evaluate" | "/api/v1/health" | "/api/v1/parse" | "/api/v1/rules";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/robots.txt" | string & {};
	}
}