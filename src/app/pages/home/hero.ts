import { IMAGE_CONFIG, IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

import { PRODUCT_IMAGE_WIDTHS, productImageLoader } from '../../core/product-images';

/**
 * Type-led hero: the headline does the work, with one close-up of the print
 * beside it. The photo is a 4:3 product shot shown square, so `sizes` asks for
 * a file 4/3 as wide as the box it fills.
 */
@Component({
  selector: 'app-home-hero',
  imports: [NgOptimizedImage],
  templateUrl: './hero.html',
  providers: [
    { provide: IMAGE_LOADER, useValue: productImageLoader },
    { provide: IMAGE_CONFIG, useValue: { breakpoints: PRODUCT_IMAGE_WIDTHS } },
  ],
})
export class Hero {
  /** Enough repeats of the banner line to span a wide screen. */
  protected readonly banner = [1, 2, 3, 4, 5, 6];
}
