import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import styles from "./Table.module.css";

const Table = ({ columns, data, onSort, selectedSort }) => {
    const columnKeys = Object.keys(columns);
    return (
        <table className={styles.thead}>
            <colgroup>
                {columnKeys.map((key) => (
                    <col key={key} className={styles[`col_${key}`]} />
                ))}
            </colgroup>
            <TableHeader
                columns={columns}
                onSort={onSort}
                selectedSort={selectedSort}
            />
            <TableBody columns={columns} data={data} />
        </table>
    );
};

export default Table;
