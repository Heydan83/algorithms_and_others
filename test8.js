function pageCount(n, p) {
    const total = Math.floor(n / 2);
    const right = Math.floor(p / 2);
    const left = total - right;
    return Math.min(left, right);
}

pageCount(6, 2); // 1
pageCount(5, 4); // 0