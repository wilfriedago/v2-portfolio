export const getURL = (baseUrl: string, path: string) => {
  const url = new URL(baseUrl);
  url.pathname = path;
  return url.toString();
};
