// The Christmas touches show from 1 December to 6 January, every year, in the visitor's own time
const today = new Date();
export const isChristmas = today.getMonth() === 11 || (today.getMonth() === 0 && today.getDate() <= 6);
