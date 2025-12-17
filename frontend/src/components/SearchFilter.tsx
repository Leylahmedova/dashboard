import * as React from 'react';
import { useState, useEffect } from 'react';

type SortKey = "clicks" | "playCount";
type SortDir = "asc" | "desc";
type SortOption = `${SortKey}-${SortDir}`;

type Props = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortOption: SortOption | "";
  onSortChange: (value: SortOption | "") => void;
  selectedDate?: string | null;
  onDateChange?: (value: string) => void;
  onReset: () => void;
};

export default React.memo(function SearchFilter({
  searchTerm,
  onSearchChange,
  sortOption,
  onSortChange,
  selectedDate,
  onDateChange,
  onReset,
}: Props) {
  const [inputValue, setInputValue] = useState(searchTerm);

  // Debounce 
  useEffect(() => {
    const handler = setTimeout(() => {
      onSearchChange(inputValue);
    }, 300); // 300ms gecikmə

    return () => clearTimeout(handler); 
  }, [inputValue, onSearchChange]);

  const handleSortChange = (key: SortKey, dir: SortDir | "") => {
    if (dir === "") {
      onSortChange("");
    } else {
      onSortChange(`${key}-${dir}` as SortOption);
    }
  };

  const getSortDir = (key: SortKey): SortDir | "" => {
    if (sortOption.startsWith(key)) {
      return sortOption.split('-')[1] as SortDir;
    }
    return "";
  };

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search game name.."
       
        // value={searchTerm}
        //  onChange={(e) => onSearchChange(e.target.value)}
        //  debounce
         value={inputValue}
         onChange={(e) => setInputValue(e.target.value)}
      />

      <select
        value={getSortDir("playCount")}
        onChange={e => handleSortChange("playCount", e.target.value as SortDir | "")}
      >
        <option value="">Playcount: </option>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>

      <select
        value={getSortDir("clicks")}
        onChange={e => handleSortChange("clicks", e.target.value as SortDir | "")}
      >
        <option value="">Clicks: </option>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>
      {onDateChange && (
        <input
          type="date"
          value={selectedDate || ""}
          onChange={(e) => onDateChange(e.target.value)}
        />
      )}

      <button onClick={onReset}>Reset all filters</button>
    </div>
  );
});
