import { useEffect, useState } from "react";
import { getDatas } from "../lib/datas";
export function useDatas(category) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getDatas(category).then((rows) => {
      if (active) {
        setItems(rows);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [category]);

  return { items, loading };
}
