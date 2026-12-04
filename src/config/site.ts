export const SITE_ORIGIN = "https://choice2stayhotels.com";
export const SITE_NAME = "Choice2stayhotels";

export function destinationPath(location: string) {
  return `/destinations/${location}`;
}

export function hotelPath(location: string, hotel: string) {
  return `${destinationPath(location)}/${hotel}`;
}
