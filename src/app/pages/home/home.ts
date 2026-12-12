import { Component, computed, inject, input } from '@angular/core';

import { PageMeta } from '../../core/page-meta';
import { Product } from '../../core/products';
import { site } from '../../core/site';
import { ProductList } from '../../shared/product-list';
import { Features } from './features';
import { Hero } from './hero';
import { Newsletter } from './newsletter';
import { Story } from './story';

@Component({
  selector: 'app-home',
  imports: [Features, Hero, Newsletter, ProductList, Story],
  templateUrl: './home.html',
})
export class Home {
  /** Bound from the route's `products` resolver via `withComponentInputBinding`. */
  readonly products = input.required<Product[]>();

  protected readonly itemCount = computed(() => {
    const n = this.products().length;
    return `${n} ${n === 1 ? 'item' : 'items'}`;
  });

  constructor() {
    inject(PageMeta).set(null, site.description);
  }
}
