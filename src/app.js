export default function orderByProps(obj, order) {
  const result = [];
  const sortedKeys = [];

  order.forEach((key) => {
    if (key in obj) {
      result.push({ key, value: obj[key] });
    }
  });

  Object.keys(obj).forEach((key) => {
    if (!order.includes(key)) {
      sortedKeys.push(key);
    }
  });

  sortedKeys.sort();

  sortedKeys.forEach((key) => {
    result.push({ key, value: obj[key] });
  });

  return result;
}