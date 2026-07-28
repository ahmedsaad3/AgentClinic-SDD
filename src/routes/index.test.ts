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
  it('should register the home route', () => {
    const paths = getRoutePaths();
    expect(paths).toHaveLength(1);
  });

  it('should have a landing route at /', () => {
    expect(getRoutePaths()).toContain('/');
    expect(getRouteMethods('/')).toEqual(['get']);
  });
});
