export const countFormatter = (num) => {
  return num < 1000 ? num : Math.trunc(num / 1000) + "k";
};
