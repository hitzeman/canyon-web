import { Component, inject } from '@angular/core';

import { PageMeta } from '../../core/page-meta';
import { site } from '../../core/site';

/**
 * Temporary holding page served on canyonsupply.co until the first drop goes
 * live. Deliberately light in both colour schemes: the artwork is black line
 * work that disappears on a dark background.
 */
@Component({
  selector: 'app-coming-soon',
  templateUrl: './coming-soon.html',
})
export class ComingSoon {
  protected readonly instagram = site.instagram;

  constructor() {
    inject(PageMeta).set(
      'Coming soon',
      'Canyon — shirts built between worlds. The first drop lands soon; follow along on Instagram.',
    );
  }
}
