export type Countdown = {
  id: string;
  name: string;
  color: string;
  icon: string;

  description?: string;
  createdAt: Date;

  startsAt: Date;
  endsAt: Date;
};
