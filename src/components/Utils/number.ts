export const formatNumber = (num: number | null | undefined, precision: number = 2): string => {
    if (num === null || num === undefined) {
        num = 0;
    }
    const format = (n: number) => n.toFixed(precision).replace(/\.?0+$/, '');
    if (num >= 1_000_000_000) {
        return format(num / 1_000_000_000) + 'b';
    } else if (num >= 1_000_000) {
        return format(num / 1_000_000) + 'm';
    } else if (num >= 1_000) {
        return format(num / 1_000) + 'k';
    } else {
        return format(num);
    }
};

export const toCurrency = (num: number, digits: number = 2): string => {
    return num.toLocaleString('en-US', { style: "decimal", minimumFractionDigits: digits, maximumFractionDigits: digits });
};