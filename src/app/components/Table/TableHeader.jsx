import { useState } from "react";
import SortIcon from "./SortIcon";
import styles from "./Table.module.css";

const TableHeader = ({ onSort, selectedSort, columns }) => {
    const [columnSortState, setColumnSortState] = useState({});

    const handleSort = (path) => {
        setColumnSortState((prev) => {
            const currentOrder = prev[path] || "asc";
            return {
                ...prev,
                [path]: currentOrder === "asc" ? "desc" : "asc",
            };
        });

        onSort((prev) => {
            if (!prev.path) {
                return {
                    path,
                    order: "asc",
                };
            }

            if (prev.path === path) {
                return {
                    ...prev,
                    order: prev.order === "asc" ? "desc" : "asc",
                };
            }

            return {
                path,
                order: "asc",
            };
        });
    };

    const renderSortIcon = (path) => {
        if (!path) return null;

        const order = columnSortState[path] || "asc";
        const isActive = selectedSort.path === path;

        return <SortIcon order={order} active={isActive} />;
    };

    return (
        <thead>
            <tr>
                {Object.keys(columns).map((key) => {
                    const { name, path } = columns[key];

                    return (
                        <th
                            key={key}
                            scope="col"
                            onClick={path ? () => handleSort(path) : undefined}
                            role={path ? "button" : undefined}
                            className={`${styles.th} ${
                                path ? styles.sortable : ""
                            }`}
                        >
                            <span className={styles.headerCell}>
                                {name}
                                {renderSortIcon(path)}
                            </span>
                        </th>
                    );
                })}
            </tr>
        </thead>
    );
};

export default TableHeader;
