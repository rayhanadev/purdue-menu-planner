export const PURDUE_DINING_API_URL_MENU_ITEMS =
  "https://api.hfs.purdue.edu/menus/v2/items/";
export const PURDUE_DINING_API_URL_DINING_COURTS =
  "https://api.hfs.purdue.edu/menus/v2/locations/";

export enum Locations {
  Earhart = "Earhart",
  Ford = "Ford",
  Hillenbrand = "Hillenbrand",
  Wiley = "Wiley",
  Windsor = "Windsor",
  OneBowl = "1Bowl",
  PetesZa = "Pete's Za",
  TheGatheringPlace = "The Gathering Place",
  EarhartOnTheGo = "Earhart On-the-GO!",
  FordOnTheGo = "Ford On-the-GO!",
  LawsonOnTheGo = "Lawson On-the-GO!",
  WindsorOnTheGo = "Windsor On-the-GO!",
}

export enum LocationType {
  DINING_COURTS = "Dining Courts",
  ON_THE_GO = "On-the-GO!",
  QUICK_BITES = "Quick Bites",
}

export type Meal = {
  name: string;
  start: string;
  end: string;
};

export type Hours = {
  id: number;
  day: string;
  meals: Meal[];
};

export type Location = {
  id: string;
  name: Locations;
  loc: {
    latitude: number;
    longitude: number;
  };
  type: LocationType;
  hours: Hours[];
};

export const days = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

export async function getLocations(): Promise<Location[]> {
  const response = await fetch(PURDUE_DINING_API_URL_DINING_COURTS);
  const data = (await response.json()) as { Location: Location[] };

  return data.Location.map((location: any) => ({
    id: location.LocationId,
    name: location.Name,
    loc: {
      latitude: location.Latitude,
      longitude: location.Longitude,
    },
    type: location.Type,
    hours: location.NormalHours[0].Days.map(
      (day: { Name: keyof typeof days; Meals: any[] }) => ({
        id: days[day.Name],
        day: day.Name,
        meals: day.Meals.map((meal) => ({
          name: meal.Name,
          start: meal.Hours.StartTime,
          end: meal.Hours.EndTime,
        })),
      }),
    ).sort((a: Hours, b: Hours) => a.id - b.id),
  }));
}

export async function getMenuItems(
  location: Locations,
  date: Date,
  period: string,
) {
  const path = `${location}/${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  const response = await fetch(`${PURDUE_DINING_API_URL_DINING_COURTS}${path}`);

  const data = (await response.json()) as {
    Meals: { Name: string; Stations: { Name: string; Items: any[] }[] }[];
  };

  const meal = data.Meals.find((m) => m.Name === period);

  if (!meal) {
    throw new Error(`No meal found for ${period}`);
  }

  const items = meal.Stations.map((s) => ({
    name: s.Name,
    items: s.Items.map((item) => ({
      id: item.ID,
      name: item.Name,
    })),
  }));

  return items;
}

export async function getMenuItemInfo(id: string) {
  const response = await fetch(`${PURDUE_DINING_API_URL_MENU_ITEMS}/${id}`);
  const data = (await response.json()) as {
    Nutrition: Array<{
      Name: string;
      LabelValue: string;
      DailyValue: string;
    }>;
    Ingredients: string;
  };

  return `
${data.Nutrition.map((n) => `${n.Name}: ${n.LabelValue} ${n.DailyValue ? `(DV ${n.DailyValue})` : ""}`).join("\n")}

${data.Ingredients}
`;
}
