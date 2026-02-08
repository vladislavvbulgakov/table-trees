export const collectDescendantIds = (node) => {
    const result = [];

    const traverse = (current) => {
        current.children.forEach((child) => {
            result.push(child.id);
            traverse(child);
        });
    };

    traverse(node);
    return result;
};
