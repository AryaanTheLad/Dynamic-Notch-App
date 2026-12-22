import { Link, useLocation } from 'react-router-dom';
import type { ComponentProps } from 'react';

type HomeLinkProps = Omit<ComponentProps<typeof Link>, 'to'>;

/**
 * A link to `/` that scrolls back to the hero when you are already on the home page.
 * react-router does not re-navigate to the path you are already on, so the `ScrollToTop`
 * effect in App.tsx never fires and the click appears to do nothing.
 */
export default function HomeLink({ children, onClick, ...props }: HomeLinkProps) {
    const { pathname } = useLocation();

    return (
        <Link
            to="/"
            {...props}
            onClick={(event) => {
                onClick?.(event);
                if (pathname !== '/' || event.defaultPrevented) return;

                event.preventDefault();
                const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
            }}
        >
            {children}
        </Link>
    );
}
