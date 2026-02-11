export function runWorker(pathName, data) {
    return new Promise((resolve, reject) => {
        const worker = new Worker(
            path.resolve(pathName),
        );

        worker.on("message", resolve);
        worker.on("error", reject);
        worker.on("exit", (code) => {
            if (code !== 0)
                reject(new Error(`Worker finalizou com código ${code}`));
        });
    });
}