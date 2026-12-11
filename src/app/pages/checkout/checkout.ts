import { IMAGE_CONFIG, IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PageMeta } from '../../core/page-meta';
import { PRODUCT_IMAGE_WIDTHS, productImageLoader } from '../../core/product-images';
import { Product } from '../../core/products';
import { site } from '../../core/site';

/**
 * Order review before Stripe. The site is static, so this page is prerendered
 * once, empty; the item arrives in the query string (?product=slug&size=M) and
 * is filled in on the client. Payment itself happens on the Stripe-hosted page
 * behind the one emerald button.
 */
@Component({
  selector: 'app-checkout',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './checkout.html',
  providers: [
    { provide: IMAGE_LOADER, useValue: productImageLoader },
    { provide: IMAGE_CONFIG, useValue: { breakpoints: PRODUCT_IMAGE_WIDTHS } },
  ],
})
export class Checkout {
  /** Bound from the route's `catalog` resolver. */
  readonly catalog = input.required<Product[]>();
  /** Bound from the `product` and `size` query parameters. */
  readonly product = input<string>();
  readonly size = input<string>();

  protected readonly site = site;

  /** The line item, or null when the URL doesn't name a product and size we sell. */
  protected readonly item = computed(() => {
    const product = this.catalog().find((p) => p.slug === this.product());
    const size = product?.sizes.find((s) => s === this.size());
    if (!product || !size) return null;
    return { product, size, paymentLink: product.paymentLinks[size] ?? null };
  });

  constructor() {
    inject(PageMeta).set('Checkout', `Check out from ${site.name}.`);
  }
}
