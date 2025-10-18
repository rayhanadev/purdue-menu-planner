export const KNOWN_LOCATIONS = {
  Dorm: {
    latitude: 40.426781,
    longitude: -86.919617,
  },
  Work: {
    latitude: 40.427197,
    longitude: -86.929031,
  },
};

export const SCHEDULE = {
  Sunday: {
    Breakfast: KNOWN_LOCATIONS.Dorm,
    Lunch: KNOWN_LOCATIONS.Dorm,
    Brunch: KNOWN_LOCATIONS.Dorm,
    "Late Lunch": KNOWN_LOCATIONS.Dorm,
    Dinner: KNOWN_LOCATIONS.Dorm,
  },
  Monday: {
    Breakfast: KNOWN_LOCATIONS.Dorm,
    Lunch: KNOWN_LOCATIONS.Work,
    Brunch: KNOWN_LOCATIONS.Work,
    "Late Lunch": KNOWN_LOCATIONS.Work,
    Dinner: KNOWN_LOCATIONS.Dorm,
  },
  Tuesday: {
    Breakfast: KNOWN_LOCATIONS.Dorm,
    Lunch: KNOWN_LOCATIONS.Dorm,
    Brunch: KNOWN_LOCATIONS.Dorm,
    "Late Lunch": KNOWN_LOCATIONS.Dorm,
    Dinner: KNOWN_LOCATIONS.Work,
  },
  Wednesday: {
    Breakfast: KNOWN_LOCATIONS.Dorm,
    Lunch: KNOWN_LOCATIONS.Dorm,
    Brunch: KNOWN_LOCATIONS.Dorm,
    "Late Lunch": KNOWN_LOCATIONS.Dorm,
    Dinner: KNOWN_LOCATIONS.Work,
  },
  Thursday: {
    Breakfast: KNOWN_LOCATIONS.Dorm,
    Lunch: KNOWN_LOCATIONS.Dorm,
    Brunch: KNOWN_LOCATIONS.Dorm,
    "Late Lunch": KNOWN_LOCATIONS.Dorm,
    Dinner: KNOWN_LOCATIONS.Dorm,
  },
  Friday: {
    Breakfast: KNOWN_LOCATIONS.Dorm,
    Lunch: KNOWN_LOCATIONS.Work,
    Brunch: KNOWN_LOCATIONS.Work,
    "Late Lunch": KNOWN_LOCATIONS.Work,
    Dinner: KNOWN_LOCATIONS.Dorm,
  },
  Saturday: {
    Breakfast: KNOWN_LOCATIONS.Dorm,
    Lunch: KNOWN_LOCATIONS.Dorm,
    Brunch: KNOWN_LOCATIONS.Dorm,
    "Late Lunch": KNOWN_LOCATIONS.Dorm,
    Dinner: KNOWN_LOCATIONS.Dorm,
  },
};

export const TZ_ADJUSTMENT = -5;
export const TZ_ADJUSTMENT_MILLISECONDS = TZ_ADJUSTMENT * 60 * 60 * 1000;
