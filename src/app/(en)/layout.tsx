import type { ReactNode } from 'react';

import { SiteRoot, siteMetadata } from '@/components/Site';

import '../globals.css';

export const metadata = siteMetadata('en');

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteRoot lang="en">{children}</SiteRoot>;
}
