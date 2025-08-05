function numOfUnplacedFruits(fruits, baskets) {
  const n = fruits.length;
  const used = new Array(n).fill(false);
  let ans = n;

  for (let f of fruits) {
    for (let i = 0; i < n; i++) {
      if (!used[i] && baskets[i] >= f) {
        used[i] = true;
        ans--;
        break;
      }
    }
  }
  return ans;
}
