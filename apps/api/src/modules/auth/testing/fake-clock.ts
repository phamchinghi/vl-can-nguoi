import { Clock } from '../../../common/clock/clock';

export class FakeClock extends Clock {
  constructor(private current: Date) {
    super();
  }

  now(): Date {
    return this.current;
  }

  advanceMillis(millis: number): void {
    this.current = new Date(this.current.getTime() + millis);
  }
}
