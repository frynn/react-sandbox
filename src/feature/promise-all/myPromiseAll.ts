export default function myPromiseAll(promises: any[]): Promise<any[]> {
  let completedCount: number = 0;
  const results: any[] = [];
  return new Promise((resolve, reject) => {
    if (promises.length === 0) return resolve([]);

    promises.forEach((item, index) => {
      Promise.resolve(item)
        .then((value) => {
          results[index] = value;
          completedCount++;
          if (completedCount === promises.length) resolve(results);
        })
        .catch((err) => reject(err));
    });
  });
}
