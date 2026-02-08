export const buildArray = (nodes, ids, level = 0, result = []) => {
    nodes.forEach((node) => {
        result.push({
            ...node,
            level,
            hasChildren: node.children.length > 0,
        });

        if (node.children.length > 0 && ids.has(node.id)) {
            buildArray(node.children, ids, level + 1, result);
        }
    });

    return result;
};
