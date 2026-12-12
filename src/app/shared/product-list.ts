import { IMAGE_CONFIG, IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PRODUCT_IMAGE_WIDTHS, productImageLoader } from '../core/product-images';
import { Product } from '../core/products';

/** The numbered product rows on the home and products pages. */
@Component({
  selector: 'app-product-list',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './product-list.html',
  providers: [
    { provide: IMAGE_LOADER, useValue: productImageLoader },
    { provide: IMAGE_CONFIG, useValue: { breakpoints: PRODUCT_IMAGE_WIDTHS } },
  ],
})
export class ProductList {
  readonly products = input.required<Product[]>();
}
