import styles from "./StatusFilter.module.css";
import { STATUS_ITEMS } from "../../utils/statusItems";

const StatusFilter = ({ selected, onSelect, onClear }) => {
    return (
        <div className={styles.container}>
            <ul className={styles.list}>
                {STATUS_ITEMS.map((item) => (
                    <li
                        key={item.id}
                        className={`${styles.item} ${
                            selected === item.id ? styles.active : ""
                        }`}
                        onClick={() => onSelect(item.id)}
                        role="button"
                    >
                        {item.label}
                    </li>
                ))}
            </ul>

            <button className={styles.clear} onClick={onClear}>
                Сбросить
            </button>
        </div>
    );
};

export default StatusFilter;
