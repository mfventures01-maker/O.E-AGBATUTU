
export const generateReferenceId = (): string => {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `OEC-${num}`;
};

export const saveToLocalStorage = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getFromLocalStorage = (key: string) => {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : null;
};
