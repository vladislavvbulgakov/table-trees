import _ from "lodash";
import { parseBalance } from "./parseBalance";
export function sortTree(nodes, sortBy) {
    if (!sortBy?.path || !sortBy?.order) {
        return nodes;
    }

    const sortedNodes = _.orderBy(
        nodes,
        [
            (node) => {
                const value = node[sortBy.path];

                if (sortBy.path === "balance") {
                    return parseBalance(value);
                }

                return typeof value === "string" ? value.toLowerCase() : value;
            },
        ],
        [sortBy.order],
    );

    return sortedNodes.map((node) => ({
        ...node,
        children: node.children?.length ? sortTree(node.children, sortBy) : [],
    }));
}
