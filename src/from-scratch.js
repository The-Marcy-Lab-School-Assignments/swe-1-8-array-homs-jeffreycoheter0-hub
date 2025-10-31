// find
const getUserById = (arr, num) => {
  return arr.find((arrId) => {
    return arrId.id === num
  })
};

// findIndex
const getIndexOfApple = (arr) => {
  return arr.findIndex((index) => index.name === 'apple')
};

// reduce
const getSquaredTotal = (arr) => {
  return arr.reduce((a, b) => a + (b * b), 0)
};

// every
const hasOnlyEvenNumbers = (arr) => {
  if (arr.length === 0) {
    return false;
  }
  return arr.every((num) => num % 2 === 0);
};

// some
const anyGreaterThan10 = (arr) => {
  return arr.some((num) => num > 10);
};

// Use your judgement to decide which array method to use!
const roundAll = (arr) => {
  return arr.map((nums) => Math.round(nums));
};

const onlyStrings = (arr) => {
  return arr.filter((element) => {
    return typeof element === 'string';
  })
};

const stringsToLength = (arr) => {
  return arr.map((string) => string.length)
};

const totalGreaterThanGiven = (arr, num) => {
  const sum = arr.reduce((a, b) => a + b, 0)
  return sum > num
};

const numberOfLongWords = (arr) => {
  return arr.filter((element) => element.length > 4).length
};

const numberOfCharacters = (str) => {
  return str.split('').reduce((acc, char) => {
    acc[char] = (acc[char] || 0) + 1;
    return acc
  }, {});
};

const removeJerkFromCompany = (arr) => {
  const find = arr.findIndex((person) => person.personality === 'jerk');
  if (find !== -1) {
    arr.splice(find, 1)
  }
};

const chosenCoordinates = (arr, num) => {
  return arr.find((newArr) => {
    return newArr[0] + newArr[1] === num;
  })
};

// Sorting Functions
const sortWords = (arr) => {
  return arr.toSorted()
};

const sortNumbers = (arr) => {
  return arr.toSorted((a, b) => a - b)
};

const sortNumbersBetter = (arr, descending = false) => {
  return arr.toSorted((a, b) => descending ? b - a : a - b);
};

const sortUsersByOrder = (users) => {
  return users.toSorted((a, b) => a.order - b.order);
};

const sortUsersByName = (users) => {
  return users.toSorted((a, b) =>
    a.name < b.name ? -1 : a.name > b.name ? 1 : 0
  );
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
