import Table from "../Table/Table";
import styles from "./UsersTable.module.css";
const UsersTable = ({ data, expandedIds, onToggleExpand, sortBy, onSort }) => {
    const columns = {
        name: {
            name: "Name",
            component: (user) => (
                <div
                    className={styles.nameCell}
                    style={{ paddingLeft: user.level * 16 }}
                >
                    <button
                        className={`${styles.expandButton} ${
                            !user.hasChildren ? styles.placeholder : ""
                        }`}
                        onClick={() =>
                            user.hasChildren && onToggleExpand(user.id)
                        }
                        disabled={!user.hasChildren}
                    >
                        {user.hasChildren &&
                            (expandedIds.has(user.id) ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    fill="currentColor"
                                    viewBox="0 0 16 16"
                                >
                                    <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z" />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    fill="currentColor"
                                    viewBox="0 0 16 16"
                                >
                                    <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z" />
                                </svg>
                            ))}
                    </button>

                    <span className={styles.nameText}>{user.name}</span>
                </div>
            ),
        },
        balance: { path: "balance", name: "Balance" },
        email: { path: "email", name: "Email" },
        isActive: {
            name: "Active",
            component: (user) => (
                <span
                    className={user.isActive ? styles.active : styles.inactive}
                >
                    {user.isActive ? "Active" : "Inactive"}
                </span>
            ),
        },
    };

    return (
        <Table
            columns={columns}
            data={data}
            onSort={onSort}
            selectedSort={sortBy}
        />
    );
};

export default UsersTable;
