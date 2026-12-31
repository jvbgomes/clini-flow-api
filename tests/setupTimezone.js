// Run the suite in a time zone behind UTC, like the clinic's servers,
// so date bugs show up on any machine (including CI running in UTC).
module.exports = async () => {
    process.env.TZ = 'America/Sao_Paulo';
};
