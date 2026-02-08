export function filterUsersByStatus(tree, filterStatus) {
    if (!filterStatus) return tree;

    const isActive = filterStatus === "active";

    const filterNode = (node) => {
        if (node.isActive !== isActive) {
            return null;
        }

        return {
            ...node,
            children: node.children
                ? node.children.map(filterNode).filter(Boolean)
                : [],
        };
    };

    return tree.map(filterNode).filter(Boolean);
}
