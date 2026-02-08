export const indexTreeById = (nodes, map = new Map()) => {
    nodes.forEach((node) => {
        map.set(node.id, node);
        if (node.children.length) {
            indexTreeById(node.children, map);
        }
    });
    return map;
};
