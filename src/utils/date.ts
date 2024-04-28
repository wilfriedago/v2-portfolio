export const getToday = (): Date => new Date();

export const getTodayUTC = (): Date => {
  const date = getToday();
  return new Date(date.getTime() + date.getTimezoneOffset() * 60000);
};

export const getTodayZoned = (timeZone: string): Date => {
  const date = getToday();
  const zonedDateString = date.toLocaleString("en-US", { timeZone });
  return new Date(zonedDateString);
};

export const getCurrentYear = (): number => getTodayUTC().getFullYear();

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString("en-US", { dateStyle: "long" });
};
