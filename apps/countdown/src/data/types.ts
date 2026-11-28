export type Countdown = {
  id: string;
  name: string;

  description?: string;
  createdAt: Date;

  startsAt: Date;
  endsAt: Date;
};
