import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ServiceId } from '../siteConfig';
import { addBase, normalizePathname, parseServiceFromSearch, stripBase } from '../utils/router';

/** "/" on a domain of its own, "/nitinlohan/" on GitHub Pages. Set by the build. */
const BASE_URL = import.meta.env.BASE_URL;

function readPathname(): string {
  return normalizePathname(stripBase(window.location.pathname, BASE_URL));
}

interface NavigationContextValue {
  pathname: string;
  search: string;
  hash: string;
  selectedService: ServiceId | null;
  setSelectedService: (service: ServiceId | null) => void;
  navigate: (to: string, options?: { selectService?: ServiceId | null }) => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: readPathname(),
    search: window.location.search,
    hash: window.location.hash,
  }));

  const [selectedService, setSelectedService] = useState<ServiceId | null>(() =>
    parseServiceFromSearch(window.location.search),
  );

  useEffect(() => {
    const handlePopState = () => {
      const nextPathname = readPathname();
      const nextSearch = window.location.search;
      const nextHash = window.location.hash;
      setLocationState({ pathname: nextPathname, search: nextSearch, hash: nextHash });
      const fromUrl = parseServiceFromSearch(nextSearch);
      if (fromUrl) {
        setSelectedService(fromUrl);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (locationState.hash) {
      const targetId = locationState.hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, left: 0 });
    }
  }, [locationState.pathname, locationState.hash]);

  const navigate = useCallback(
    (to: string, options?: { selectService?: ServiceId | null }) => {
      const url = new URL(to, window.location.origin);
      const nextPathname = normalizePathname(url.pathname);
      const nextSearch = url.search;
      const nextHash = url.hash;

      if (options && 'selectService' in options) {
        setSelectedService(options.selectService ?? null);
      } else {
        const fromUrl = parseServiceFromSearch(nextSearch);
        if (fromUrl) {
          setSelectedService(fromUrl);
        }
      }

      const fullTarget = `${addBase(nextPathname, BASE_URL)}${nextSearch}${nextHash}`;
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (fullTarget !== currentFull) {
        window.history.pushState({}, '', fullTarget);
      }

      setLocationState({ pathname: nextPathname, search: nextSearch, hash: nextHash });

      if (nextHash) {
        const targetId = nextHash.slice(1);
        requestAnimationFrame(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ block: 'start' });
          }
        });
      } else {
        window.scrollTo({ top: 0, left: 0 });
      }
    },
    [],
  );

  return (
    <NavigationContext.Provider
      value={{
        pathname: locationState.pathname,
        search: locationState.search,
        hash: locationState.hash,
        selectedService,
        setSelectedService,
        navigate,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation(): NavigationContextValue {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error('useNavigation must be used inside NavigationProvider');
  }
  return ctx;
}

interface AppLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  selectService?: ServiceId | null;
}

export function AppLink({ href, selectService, onClick, children, ...rest }: AppLinkProps) {
  const { navigate } = useNavigation();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }

    if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) {
      return;
    }

    event.preventDefault();
    navigate(href, selectService !== undefined ? { selectService } : undefined);
  };

  return (
    <a
      href={href.startsWith('/') ? addBase(href, BASE_URL) : href}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  );
}
