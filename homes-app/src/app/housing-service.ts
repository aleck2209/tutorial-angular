import { Service } from '@angular/core';
import { HousingLocationInfo } from './type';

@Service()
export class HousingService {
  readonly url = 'http://localhost:3000/locations';

    async getAllHousing(): Promise<HousingLocationInfo[]> {
        const data = await fetch(this.url);
        return (await data.json() ?? [])
    }
}
