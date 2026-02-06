/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { BringDataService } from './bring-data.service';

describe('Service: BringData', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [BringDataService]
    });
  });

  it('should ...', inject([BringDataService], (service: BringDataService) => {
    expect(service).toBeTruthy();
  }));
});
