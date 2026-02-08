export const parseBalance = (balance) => {
    return Number(balance.replace(/[$,]/g, ""));
};
