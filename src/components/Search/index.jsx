import { useEffect, useState } from "react";

const Search = ({allItems, setList}) => {
    const [searchValue, setSearchValue] = useState('');

    useEffect(() => {
        setList(allItems.filter((item) => item.key.includes(searchValue)));
    },[searchValue]);


    return (
        <div className="w-1/3 mt-4">
            <input type='search' placeholder='Поиск' value={searchValue} onChange={(e) => setSearchValue(e.target.value)}
                className="px-2 py-1 border border-gray-200 rounded-lg w-full" />
        </div>
    );
};

export default Search;