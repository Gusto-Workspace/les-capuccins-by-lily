function normalizeDate(value) {
  if (!value) {
    return null;
  }

  const parsedDate = new Date(value);

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return parsedDate;
}

export function getVisibleNews(restaurantData) {
  return [...(restaurantData?.news || [])]
    .filter((item) => item?.visible !== false);
}

export function hasVisibleNews(restaurantData) {
  return getVisibleNews(restaurantData).length > 0;
}

export function formatNewsDate(value) {
  const parsedDate = normalizeDate(value);

  if (!parsedDate) {
    return "";
  }

  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}
