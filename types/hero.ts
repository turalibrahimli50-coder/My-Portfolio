
export interface Stat {
  readonly value: string;
  readonly label: string;
}

export interface HeroConfig {
  readonly email: string;
  readonly emailSubject: string;
  readonly emailBody: string;
  readonly cvPath: string;
  readonly cvDownloadName: string;
}