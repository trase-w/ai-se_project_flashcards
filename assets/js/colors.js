const colorMap = {
  green: "#64d583",
  blue: "#91a8f9",
  orange: "#ee955e",
  pink: "#ee92d7",
  purple: "#aa8ef0",
  yellow: "#f5d770",
  default: "#64d583",
};

/**
 * Returns the hex color for a color name. If the name isn't found in
 * colorMap, colorMap.default is returned.
 *
 * @param {string} colorName - A color name like "green".
 * @returns {string} A hex color string like "#64d583".
 */
function stringToHex(colorName) {
  const color = colorMap[colorName];

  return color || colorMap.default;
}

/**
 * Returns the color name for a hex color, if it's found in colorMap.
 * If no match is found, null is returned.
 *
 * @param {string} hexValue - A hex color string like "#64d583".
 * @returns {string|null} A color name like "green", or null.
 */
function hexToString(hexValue) {
  const colorString = Object.keys(colorMap).find((key) => {
    return colorMap[key] === hexValue;
  });

  return colorString || null;
}

/**
 * Removes all BEM "_color_" modifier classes from an element.
 *
 * @param {HTMLElement} element - The element to clean up.
 * @returns {void}
 */
function removeColorClasses(element) {
  [...element.classList].forEach((cls) => {
    if (cls.includes("_color_")) {
      element.classList.remove(cls);
    }
  });
}

export { stringToHex, hexToString, removeColorClasses };
