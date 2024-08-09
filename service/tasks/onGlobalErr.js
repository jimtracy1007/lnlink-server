const onGlobalUnhandledRejection = () => {
    process.on('unhandledRejection', (reason, promise) => {
        console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    });
}
const onGlobalErr = () => {
    onGlobalUnhandledRejection();
}
module.exports = onGlobalErr