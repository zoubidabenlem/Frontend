import { TestBed } from '@angular/core/testing';

import { MockCalendarService } from './mock-calendar.service';

describe('MockCalendarService', () => {
  let service: MockCalendarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MockCalendarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
