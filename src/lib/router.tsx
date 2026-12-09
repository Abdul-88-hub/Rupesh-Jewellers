import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

function isHashHost(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hostname.endsWith('.github.io') ||
    window.location.protocol === 'file:' ||
    window.location.hash.startsWith('#/')
  );
}

function readCurrentRoute(): string {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash.startsWith('#/')) {
    return window.location.hash.replace(/^#/, '') || '/';
  }
  if (isHashHost()) {
    const rawHash = window.location.hash.replace(/^#/, '');
    if (!rawHash || rawHash === '/') return '/';
    return rawHash.startsWith('/') ? rawHash : `/${rawHash}`;
  }
  const path = window.location.pathname || '/';
  if (path === '/index.html') return '/';
  return path;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() => readCurrentRoute());

  useEffect(() => {
    const syncRoute = () => {
      setPathname(readCurrentRoute());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, hash] = to.split('#');
    const targetPath = rawPath || '/';

    if (isHashHost()) {
      const nextHash = `#${targetPath}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setPathname(targetPath);
    } else if (targetPath !== window.location.pathname) {
      window.history.pushState({}, '', to);
      setPathname(targetPath);
    }

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const href = isHashHost() ? `#${to}` : to;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(to);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
