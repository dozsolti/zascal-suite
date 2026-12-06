export function jsonToUrlBase64(obj: object): string {
  return btoa(
    Object.entries(obj)
      .filter(([, value]) => value !== undefined)
      .map((x) => x.join(":"))
      .join(","),
  ).replace(/=+$/, "");
}

export function urlBase64ToJson(urlParam: string) {
  const obj = atob(urlParam)
    .split(",")
    .map((x) => x.split(":"))
    .reduce(
      (acc, [key, value]) => {
        acc[key] = value;
        return acc;
      },
      {} as Record<string, string>,
    );

  return obj;
}
