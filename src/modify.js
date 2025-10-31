const filterVipUsers = (users, vipUserIdsSet) => {
  return users.filter(user => vipUserIdsSet.has(user.id));
};

const multiplicativeAverage = (nums) => {
  return nums.length ? nums.reduce((a, b) => a * b) / nums.length : 0;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
