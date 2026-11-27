export type Countdown = {
  id: string;
  title: string;

  description?: string;
  createdAt: Date;

  startsAt: Date;
  endsAt: Date;
};
