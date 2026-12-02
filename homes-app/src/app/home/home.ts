import { Component, inject } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { HousingService } from '../housing-service';
import { HousingLocationInfo } from '../type';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  imports: [HousingLocation],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  housingInfo :HousingLocationInfo[] = [];
  housingService = inject(HousingService);
  changeDetectorRef = inject(ChangeDetectorRef)

  constructor() {
    this.housingService.getAllHousing().then((housingInfo) => {
      this.housingInfo = housingInfo
      this.changeDetectorRef.markForCheck()
    })
  }
}
