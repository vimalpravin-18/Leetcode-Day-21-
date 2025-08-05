var countPaths = function(n, roads) {
    const MOD = 1e9 + 7;

    // Build graph
    const graph = Array.from({ length: n }, () => []);
    for (let [u, v, t] of roads) {
        graph[u].push([v, t]);
        graph[v].push([u, t]);
    }

    // Min heap: [time, node]
    const heap = [[0, 0]];

    const dist = new Array(n).fill(Infinity);
    const ways = new Array(n).fill(0);
    dist[0] = 0;
    ways[0] = 1;

    while (heap.length > 0) {
        heap.sort((a, b) => a[0] - b[0]); // mimic min-heap
        const [time, node] = heap.shift();

        if (time > dist[node]) continue;

        for (let [nei, t] of graph[node]) {
            if (time + t < dist[nei]) {
                dist[nei] = time + t;
                ways[nei] = ways[node];
                heap.push([dist[nei], nei]);
            } else if (time + t === dist[nei]) {
                ways[nei] = (ways[nei] + ways[node]) % MOD;
            }
        }
    }

    return ways[n - 1];
};
