import { describe, it, expect } from 'vitest';
import { router } from './index';

function getRoutePaths(): string[] {
  return router.stack
    .filter((layer: any) => layer.route)
    .map((layer: any) => layer.route.path);
}

function getRouteMethods(path: string): string[] {
  const layer = router.stack.find(
    (l: any) => l.route && l.route.path === path
  ) as any;
  if (!layer) return [];
  return Object.keys(layer.route.methods).filter((m) => layer.route.methods[m]);
}

describe('Router', () => {
  it('should register all 5 routes', () => {
    const paths = getRoutePaths();
    expect(paths).toHaveLength(5);
  });

  it('should have a landing route at /', () => {
    expect(getRoutePaths()).toContain('/');
    expect(getRouteMethods('/')).toEqual(['get']);
  });

  it('should have routes for all navigation sections', () => {
    const paths = getRoutePaths();
    expect(paths).toEqual(
      expect.arrayContaining([
        '/',
        '/agents',
        '/ailments',
        '/therapies',
        '/appointments',
      ])
    );
  });

  it('should register only GET methods for all routes', () => {
    const paths = getRoutePaths();
    for (const p of paths) {
      expect(getRouteMethods(p)).toEqual(['get']);
    }
  });
});
