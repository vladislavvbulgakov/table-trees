import styles from "./Table.module.css";
const TableBody = ({ data, columns }) => {
    const renderCell = (item, column) => {
        const col = columns[column];
        if (col.component) return col.component(item);
        return item[col.path];
    };

    return (
        <tbody>
            {data.map((item) => (
                <tr key={item.id} className={styles.tbodyRow}>
                    {Object.keys(columns).map((column) => (
                        <td key={column} className={styles.td}>
                            {renderCell(item, column)}
                        </td>
                    ))}
                </tr>
            ))}
        </tbody>
    );
};

export default TableBody;
