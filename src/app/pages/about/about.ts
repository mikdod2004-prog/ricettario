import { Component, inject } from '@angular/core';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
})
export class About {
  private readonly translation = inject(TranslationService);

  protected t(key: string): string {
    return this.translation.t(key);
  }
}

