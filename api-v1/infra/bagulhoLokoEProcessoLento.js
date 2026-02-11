function delay(ms) {
    const end = Date.now() + ms;
    while (Date.now() < end) {
        // trava a thread
    }
}
export const process = () => {
    const ms = Math.floor(Math.random() * (5000 - 2000 + 1)) + 2000;
    delay(ms);
    console.log('delay', ms);
};
