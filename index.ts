
function minimumCost(
    nums: number[],
    cost: number[],
    k: number
): number {
    const n = nums.length;

    const prefixNums = Array(n + 1).fill(0);
    const prefixCost = Array(n + 1).fill(0);

    for (let i = 1; i <= n; i++) {
        prefixNums[i] = prefixNums[i - 1] + nums[i - 1];
        prefixCost[i] = prefixCost[i - 1] + cost[i - 1];
    }

    const INF = Infinity;

    type Line = {
        m: number;
        b: number;
    };

    let prev = Array(n + 1).fill(INF);
    prev[0] = 0;

    let answer = INF;

    for (let parts = 1; parts <= n; parts++) {
        const curr = Array(n + 1).fill(INF);
        const hull: Line[] = [];
        let head = 0;

        function addLine(line: Line): void {
            while (hull.length - head >= 2) {
                const a = hull[hull.length - 2];
                const b = hull[hull.length - 1];

                const left =
                    BigInt(b.b - a.b) * BigInt(b.m - line.m);

                const right =
                    BigInt(line.b - b.b) * BigInt(a.m - b.m);

                if (left >= right) {
                    hull.pop();
                } else {
                    break;
                }
            }

            hull.push(line);
        }

        function query(x: number): number {
            while (
                hull.length - head >= 2 &&
                hull[head + 1].m * x + hull[head + 1].b <=
                hull[head].m * x + hull[head].b
            ) {
                head++;
            }

            return hull[head].m * x + hull[head].b;
        }

        for (let j = 1; j <= n; j++) {
            const i = j - 1;

            if (prev[i] !== INF) {
                addLine({
                    m: -prefixCost[i],
                    b: prev[i]
                });
            }

            if (hull.length === head) continue;

            const x = prefixNums[j] + k;

            curr[j] =
                prefixNums[j] * prefixCost[j] + query(x);
        }

        if (curr[n] !== INF) {
            answer = Math.min(
                answer,
                curr[n] + k * parts * prefixCost[n]
            );
        }

        prev = curr;
    }

    return answer;
}
