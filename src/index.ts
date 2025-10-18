import haversine from "haversine-distance";

import {
  days,
  getLocations,
  getMenuItemInfo,
  getMenuItems,
  Locations,
} from "./lib/dining";
import {
  SCHEDULE,
  TZ_ADJUSTMENT,
  TZ_ADJUSTMENT_MILLISECONDS,
} from "./lib/consts";

export default {
  async scheduled(event, env, ctx) {
    const currentTime = event.scheduledTime + 7 * 60 * 60 * 1000;

    const today = new Date();
    const day =
      today.getDay() === 0
        ? "Sunday"
        : today.getDay() === 1
          ? "Monday"
          : today.getDay() === 2
            ? "Tuesday"
            : today.getDay() === 3
              ? "Wednesday"
              : today.getDay() === 4
                ? "Thursday"
                : today.getDay() === 5
                  ? "Friday"
                  : "Saturday";

    const myLocations = SCHEDULE[day];

    const locations = await getLocations();
    const openLocations = locations
      .map((location) => {
        const hours = location.hours.find((h) => h.id === today.getDay());

        if (!hours) {
          return {
            name: location.name,
            meal: "Closed",
            loc: location.loc,
          };
        }

        const meal = hours.meals.find((m) => {
          const [sHours, sMinutes, sSeconds] = m.start.split(":");
          const [eHours, eMinutes, eSeconds] = m.end.split(":");

          const start = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate(),
            parseInt(sHours) + TZ_ADJUSTMENT,
            parseInt(sMinutes),
            parseInt(sSeconds),
          );
          const end = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate(),
            parseInt(eHours) + TZ_ADJUSTMENT,
            parseInt(eMinutes),
            parseInt(eSeconds),
          );

          const now = new Date(currentTime + TZ_ADJUSTMENT_MILLISECONDS);

          return start <= now && now <= end;
        });

        return {
          name: location.name,
          meal: meal ? meal.name : "Closed",
          loc: location.loc,
        };
      })
      .filter((location) => {
        return location.meal !== "Closed";
      })
      .sort((a, b) => {
        const relative =
          myLocations[a.meal as keyof (typeof SCHEDULE)["Monday"]];

        return haversine(relative, a.loc) - haversine(relative, b.loc);
      });

    console.log("Open Locations:");
    console.log(
      openLocations
        .map((location) => `${location.name} (${location.meal})\n`)
        .join(""),
    );

    const stations = await getMenuItems(
      openLocations[0].name,
      today,
      openLocations[0].meal,
    );

    console.log("\n");

    for (const station of stations) {
      console.log(`# Station: ${station.name}\n`);
      for (const item of station.items) {
        console.log(`${item.id}: ${item.name}\n\n`);
        const info = await getMenuItemInfo(item.id);
        console.log(info);
      }

      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  },
} satisfies ExportedHandler<Env>;
