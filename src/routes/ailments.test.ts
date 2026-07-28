import { describe, it, expect } from 'vitest';
import { router } from './ailments';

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

describe('Ailments router', () => {
  it('should have 4 unique route paths', () => {
    expect(getRoutePaths()).toHaveLength(4);
  });

  it('should have GET and POST on /', () => {
    expect(getRouteMethods('/')).toContain('get');
    expect(getRouteMethods('/')).toContain('post');
  });

  it('should have GET /new', () => {
    expect(getRoutePaths()).toContain('/new');
    expect(getRouteMethods('/new')).toEqual(['get']);
  });

  it('should have GET /:id and POST /:id/therapies', () => {
    expect(getRoutePaths()).toContain('/:id');
    expect(getRouteMethods('/:id')).toEqual(['get']);
    expect(getRoutePaths()).toContain('/:id/therapies');
    expect(getRouteMethods('/:id/therapies')).toEqual(['post']);
  });
});
