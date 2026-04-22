const obj = {
  red: 'stop',
  green: 'go',
  blue: 7,
  raining: 'umbrella',
  orange: 5,
  yellow: 3,
};

for (const property in obj) {
  const value = obj[property];
  if (property.startsWith('r') || (typeof value === 'number' && value % 2 !== 0)) {
    console.log(value);
  }
}
