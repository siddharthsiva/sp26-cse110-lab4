let statistics = {
  redCars: 21,
  blueCars: 45,
  greenCars: 12,
  raceCars: 5,
  blackCars: 40,
  rareCars: 2
};

for (const property in statistics) {
  const value = statistics[property];
  if (property.startsWith('r') || (typeof value === 'number' && value % 2 !== 0)) {
    console.log(value);
  }
}
