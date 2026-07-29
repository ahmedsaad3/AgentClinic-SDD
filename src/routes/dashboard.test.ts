import { describe, it, expect } from 'vitest';
import { router } from './dashboard';

function getRoutePaths(): string[] {
  const paths = new Set<string>();
  router.stack
    .filter((layer: any) => layer.route)
    .forEach((layer: any) => paths.add(layer.route.path));
  return Array.from(paths).sort();
}

function getRouteMethods(path: string): string[] {
  const methods = new Set<string>();
  router.stack
    .filter((l: any) => l.route && l.route.path === path)
    .forEach((layer: any) => {
      Object.keys(layer.route.methods).forEach((m: string) => {
        if (layer.route.methods[m]) methods.add(m);
      });
    });
  return Array.from(methods).sort();
}

describe('Dashboard router', () => {
  it('should have 1 route path registered', () => {
    expect(getRoutePaths()).toHaveLength(1);
  });

  it('should have GET / for dashboard', () => {
    expect(getRoutePaths()).toContain('/');
    expect(getRouteMethods('/')).toEqual(['get']);
  });
});
