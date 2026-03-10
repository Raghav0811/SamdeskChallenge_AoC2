const safeReportsCount = (input: string): number =>
  input
    .trim()
    .split("\n")
    .filter((line) => {
      const nums = line.split(" ").map(Number);
      const diffs = nums.slice(1).map((n, i) => n - nums[i]);

      return (
        diffs.every((d) => d > 0 && d <= 3) ||
        diffs.every((d) => d < 0 && d >= -3)
      );
    }).length;
