function numberOfPowerfulInt(start, finish, limit, s) {
  const MOD = 1e9 + 7;
  const suffix = s;
  const suffixLen = s.length;

  function countUpTo(numStr) {
    const n = numStr.length;
    const memo = new Array(n + 1).fill(0).map(() => [undefined, undefined]);

    function dfs(pos, tight) {
      if (pos === n - suffixLen) {
        // Must now match suffix exactly.
        if (tight) {
          return numStr.slice(pos) >= suffix ? 1n : 0n;
        }
        return 1n;
      }
      if (memo[pos][tight ? 1 : 0] != null) return memo[pos][tight ? 1 : 0];

      const up = tight ? Number(numStr[pos]) : 9;
      const limitUp = Math.min(up, limit);
      let total = 0n;
      for (let d = 0; d <= limitUp; d++) {
        const nextTight = tight && (d === up);
        total += dfs(pos + 1, nextTight);
      }
      memo[pos][tight ? 1 : 0] = total;
      return total;
    }

    return dfs(0, true);
  }

  const cntF = (finish >= parseInt(s)) ? countUpTo(finish.toString()) : 0n;
  const cntS = (start > parseInt(s)) ? countUpTo((start - 1).toString()) : 0n;
  return Number(cntF - cntS);
}
