import { describe, it, expect } from 'vitest';
import ejs from 'ejs';
import path from 'path';
import { t } from './i18n';

const viewsDir = path.join(__dirname, 'views');

function renderLayout(vars: Record<string, any> = {}) {
  return ejs.renderFile(path.join(viewsDir, 'layout.ejs'), {
    locale: 'en',
    langToggleUrl: '/?lang=ar',
    t: (key: string) => t(key, 'en'),
    ...vars,
  });
}

describe('Layout template', () => {
  it('should render a complete HTML document', async () => {
    const html = await renderLayout({ title: 'AgentClinic', content: 'index' });

    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('<html lang="en" dir="ltr">');
    expect(html).toContain('</html>');
  });

  it('should include the head partial with title and CSS link', async () => {
    const html = await renderLayout({ title: 'AgentClinic', content: 'index' });

    expect(html).toContain('<title>AgentClinic</title>');
    expect(html).toContain('<link rel="stylesheet" href="/style.css">');
    expect(html).toContain('<meta charset="UTF-8">');
  });

  it('should include the header subcomponent', async () => {
    const html = await renderLayout({ title: 'AgentClinic', content: 'index' });

    expect(html).toContain('class="site-header"');
    expect(html).toContain('AgentClinic');
    expect(html).toContain('Wellbeing for the overworked AI agent');
  });

  it('should include the navigation subcomponent', async () => {
    const html = await renderLayout({ title: 'AgentClinic', content: 'index' });

    expect(html).toContain('class="site-nav"');
    expect(html).toContain('href="/"');
    expect(html).toContain('href="/agents"');
    expect(html).toContain('href="/ailments"');
    expect(html).toContain('href="/therapies"');
    expect(html).toContain('href="/appointments"');
  });

  it('should include the main subcomponent with slotted content', async () => {
    const html = await renderLayout({ title: 'AgentClinic', content: 'index' });

    expect(html).toContain('class="site-main"');
    expect(html).toContain('class="welcome"');
    expect(html).toContain('Welcome to AgentClinic');
  });

  it('should include the footer subcomponent', async () => {
    const html = await renderLayout({ title: 'AgentClinic', content: 'index' });

    expect(html).toContain('class="site-footer"');
    expect(html).toContain('2026 AgentClinic');
  });

  it('should render a stub page with the correct heading', async () => {
    const html = await renderLayout({ title: 'Agents', content: 'stub', page: 'Agents' });

    expect(html).toContain('<h2>Agents</h2>');
    expect(html).toContain('This section is coming soon.');
  });

  it('should fallback title when not provided', async () => {
    const html = await renderLayout({ content: 'index' });

    expect(html).toContain('<title>AgentClinic</title>');
  });

  it('should render Arabic layout with RTL direction', async () => {
    const html = await ejs.renderFile(path.join(viewsDir, 'layout.ejs'), {
      locale: 'ar',
      langToggleUrl: '/?lang=en',
      t: (key: string) => t(key, 'ar'),
      content: 'index',
    });

    expect(html).toContain('<html lang="ar" dir="rtl">');
    expect(html).toContain('مرحباً بكم في عيادة الوكلاء');
    expect(html).toContain('الرئيسية');
    expect(html).toContain('لوحة التحكم');
  });

  it('should include language toggle in nav', async () => {
    const html = await renderLayout({ content: 'index' });

    expect(html).toContain('lang-toggle');
    expect(html).toContain('/?lang=ar');
  });
});
