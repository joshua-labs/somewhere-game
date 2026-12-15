(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.SomewhereUtils = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function shuffle(items, random = Math.random) {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function distanceKm(from, to) {
    const radians = (degrees) => degrees * Math.PI / 180;
    const dLat = radians(to.lat - from.lat);
    const dLon = radians(to.lng - from.lng);
    const lat1 = radians(from.lat);
    const lat2 = radians(to.lat);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function locationScore(distanceKmValue, maxScore = 5000) {
    return Math.round(maxScore * Math.exp(-distanceKmValue / 2000));
  }

  function commonsFileNameFromThumbnailUrl(imageUrl) {
    const url = new URL(imageUrl);
    if (!/(^|\.)wikimedia\.org$/i.test(url.hostname)) {
      throw new Error("Image is not hosted by Wikimedia");
    }

    const path = url.pathname.split("/").filter(Boolean);
    const thumbIndex = path.lastIndexOf("thumb");
    const fileName = thumbIndex >= 0 ? path[thumbIndex + 3] : path[path.length - 1];
    if (!fileName) throw new Error("Could not identify the Commons image");
    return decodeURIComponent(fileName);
  }

  return { shuffle, distanceKm, locationScore, commonsFileNameFromThumbnailUrl };
});
