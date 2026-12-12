import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { getProducts } from '../../core/products';
import { ProductDetail } from './product-detail';

describe('ProductDetail', () => {
  async function render() {
    TestBed.configureTestingModule({
      imports: [ProductDetail],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(ProductDetail);
    const [product] = await getProducts();
    fixture.componentRef.setInput('product', product);
    await fixture.whenStable();
    return { fixture, product, el: fixture.nativeElement as HTMLElement };
  }

  const buyHref = (el: HTMLElement) =>
    el.querySelector('a[href^="/checkout"]')?.getAttribute('href');

  it('starts on size M and carries it to checkout', async () => {
    const { el, product } = await render();
    expect(el.querySelector<HTMLInputElement>('input[value="M"]')?.checked).toBe(true);
    expect(buyHref(el)).toBe(`/checkout?product=${product.slug}&size=M`);
  });

  it('updates the checkout link when another size is picked', async () => {
    const { el, fixture, product } = await render();
    el.querySelector<HTMLInputElement>('input[value="XL"]')!.click();
    await fixture.whenStable();
    expect(buyHref(el)).toBe(`/checkout?product=${product.slug}&size=XL`);
  });

  it('labels the size radios as one group', async () => {
    const { el, product } = await render();
    const fieldset = el.querySelector('fieldset')!;
    expect(fieldset.firstElementChild?.tagName).toBe('LEGEND');
    expect(fieldset.querySelectorAll('input[type="radio"][name="size"]').length).toBe(
      product.sizes.length,
    );
  });

  it('has a gallery control per image', async () => {
    const { el, product } = await render();
    expect(el.querySelectorAll('button[aria-label^="Show image"]').length).toBe(
      product.images.length,
    );
  });
});
