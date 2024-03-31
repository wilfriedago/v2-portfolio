const timeFormattingOptions: Intl.DateTimeFormatOptions = {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true
};

const dateFormattingOptions: Intl.DateTimeFormatOptions = {
  month: "long",
  day: "2-digit",
  year: "numeric"
};

export const getToday = (): Date => {
  const date = new Date();
  date.setUTCHours(+1); // Porto-Novo TimeZone (UTC+1)
  return date;
};

export const getDate = (baseDate?: string | Date): Date | null => {
  if (!baseDate) return null;

  if (typeof baseDate === "string") {
    const parsedDate = Date.parse(!baseDate.includes("T") ? `${baseDate}T00:00:00+01:00` : baseDate); // Porto-Novo TimeZone (UTC+1)

    if (!Number.isNaN(parsedDate)) return new Date(parsedDate);

    throw new Error("Invalid date string provided");
  }

  if (baseDate instanceof Date && !Number.isNaN(baseDate.getTime())) {
    return new Date(baseDate.toISOString().split("T")[0] as string);
  }

  throw new Error("Invalid date provided");
};

export const formatDate = (
  baseDate?: string | Date,
  asTime?: boolean,
  options: Intl.DateTimeFormatOptions | undefined | null = {}
): string => {
  try {
    const date = getDate(baseDate);

    if (!date) return "";

    return new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Bogota",
      ...(asTime ? timeFormattingOptions : dateFormattingOptions),
      ...options
    }).format(date);
  } catch (e) {
    return "";
  }
};
