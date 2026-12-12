import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { getProducts } from '../../core/products';
import { newsletter } from '../../core/site';
import { Home } from './home';

describe('Home', () => {
  async function render() {
    TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(Home);
    fixture.componentRef.setInput('products', await getProducts());
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('has the #story section that the Story links point to', async () => {
    const el = await render();
    expect(el.querySelector('#story')?.getAttribute('tabindex')).toBe('-1');
  });

  it('lists every product, linked to its page', async () => {
    const el = await render();
    const links = [...el.querySelectorAll('app-product-list a')];
    const products = await getProducts();
    expect(links.map((a) => a.getAttribute('href'))).toEqual(
      products.map((p) => `/products/${p.slug}`),
    );
  });

  it('loads the hero photo first', async () => {
    const el = await render();
    const img = el.querySelector('app-home-hero img')!;
    expect(img.getAttribute('fetchpriority')).toBe('high');
    expect(img.getAttribute('alt')).toBeTruthy();
  });

  it('renders a native newsletter form that stays disabled until a provider is set', async () => {
    const el = await render();
    const input = el.querySelector<HTMLInputElement>('input[type="email"]')!;
    expect(input.name).toBe(newsletter.emailField);
    expect(input.required).toBe(true);
    expect(el.querySelector(`label[for="${input.id}"]`)).not.toBeNull();
    expect(el.querySelector('form')?.getAttribute('method')).toBe('post');
    expect(el.querySelector('fieldset')?.disabled).toBe(newsletter.action === null);
  });
});
