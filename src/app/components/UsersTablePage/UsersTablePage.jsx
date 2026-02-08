import { useState } from "react";
import { mockData } from "../../mockData/mockData";
import { buildTree } from "../../utils/buildTree";
import { buildArray } from "../../utils/buildArray";
import { collectDescendantIds } from "../../utils/collectDescendantIds";
import { indexTreeById } from "../../utils/indexTreeById";
import UsersTable from "../UsersTable/UsersTable";
import StatusFilter from "../StatusFilter/StatusFilter";
import styles from "./UsersTablePage.module.css";
import { filterUsersByStatus } from "../../utils/filterUsersByStatus";
import { sortTree } from "../../utils/sortTree";

const UsersTablePage = () => {
    const [expandedIds, setExpandedIds] = useState(new Set());
    const [sortBy, setSortBy] = useState({
        path: null,
        order: null,
    });
    const [filterStatus, setFilterStatus] = useState(null);
    const tree = buildTree(mockData);
    const treeIndex = indexTreeById(tree);
    const filteredTree = filterUsersByStatus(tree, filterStatus);
    const sortedTree = sortTree(filteredTree, sortBy);

    const flatData = buildArray(sortedTree, expandedIds);

    const handleToggleExpand = (id) => {
        setExpandedIds((prev) => {
            const next = new Set(prev);

            if (!next.has(id)) {
                next.add(id);
                return next;
            }

            const node = treeIndex.get(id);
            if (!node) return next;
            next.delete(id);

            const descendants = collectDescendantIds(node);
            descendants.forEach((childId) => next.delete(childId));

            return next;
        });
    };
    const handleSort = (item) => {
        setSortBy(item);
    };
    return (
        <div className={styles.layout}>
            <div className={styles.sidebar}>
                <StatusFilter
                    selected={filterStatus}
                    onSelect={setFilterStatus}
                    onClear={() => setFilterStatus(null)}
                />
            </div>

            <main className={styles.content}>
                <UsersTable
                    data={flatData}
                    expandedIds={expandedIds}
                    onToggleExpand={handleToggleExpand}
                    sortBy={sortBy}
                    onSort={handleSort}
                />
            </main>
        </div>
    );
};

export default UsersTablePage;
