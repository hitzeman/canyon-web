import { Component, inject, input } from '@angular/core';

import { PageMeta } from '../../core/page-meta';
import { Product } from '../../core/products';
import { site } from '../../core/site';
import { ProductList } from '../../shared/product-list';

@Component({
  selector: 'app-products',
  imports: [ProductList],
  templateUrl: './products.html',
})
export class Products {
  readonly products = input.required<Product[]>();

  constructor() {
    inject(PageMeta).set('Products', `The full ${site.name} range.`);
  }
}
