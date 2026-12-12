import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Product, getProducts } from '../../core/products';
import { Checkout } from './checkout';

describe('Checkout', () => {
  async function render(params: { product?: string; size?: string }, catalog?: Product[]) {
    TestBed.configureTestingModule({
      imports: [Checkout],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(Checkout);
    fixture.componentRef.setInput('catalog', catalog ?? (await getProducts()));
    fixture.componentRef.setInput('product', params.product);
    fixture.componentRef.setInput('size', params.size);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows an empty state without a product in the URL', async () => {
    const el = await render({});
    expect(el.textContent).toContain('Nothing here yet');
    expect(el.querySelector('a[href="/products"]')).not.toBeNull();
  });

  it('ignores a size the product does not come in', async () => {
    const [product] = await getProducts();
    const el = await render({ product: product.slug, size: 'XXXL' });
    expect(el.textContent).toContain('Nothing here yet');
  });

  it('summarises the item and links the one checkout button to its Stripe link', async () => {
    const [product] = await getProducts();
    const link = 'https://buy.stripe.com/test_123';
    const el = await render({ product: product.slug, size: 'L' }, [
      { ...product, paymentLinks: { L: link } },
    ]);
    expect(el.textContent).toContain(product.name);
    expect(el.textContent).toContain('Size L');
    const pay = el.querySelectorAll('.btn-pay');
    expect(pay.length).toBe(1);
    expect(pay[0].getAttribute('href')).toBe(link);
  });

  it('disables checkout for a size with no Stripe link', async () => {
    const [product] = await getProducts();
    const el = await render({ product: product.slug, size: 'M' }, [
      { ...product, paymentLinks: {} },
    ]);
    expect(el.querySelector<HTMLButtonElement>('button.btn-pay')?.disabled).toBe(true);
  });
});
