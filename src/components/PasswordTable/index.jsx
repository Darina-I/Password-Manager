import { useEffect, useState } from "react";
import { copy, trash } from "../../assets";

const PasswordTable = ({list, updateList}) => {
    const [forDelete, setForDelete] = useState([]);
    const [errorDelete, setErrorDelete] = useState([]);
    const [successDelete, setSuccessDelete] = useState([]);

    useEffect(() => {
        if(errorDelete?.length > 0){
            const timer = setTimeout(() => {
                setErrorDelete([]);
            }, 3000);
        }
    },[errorDelete]);

    useEffect(() => {
        if(successDelete?.length > 0){
            const timer = setTimeout(() => {
                setSuccessDelete([]);
            }, 3000);
        }
    },[successDelete]);

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
    };

    const handleChangeDelete = (key) => {
        if (forDelete.includes(key)){
            setForDelete((prev) => prev.filter((item) => item != key));
        }
        else {
            setForDelete((prev) => [...prev, key]);
        }
    };

    const handleDeleteAll = () => {
        setErrorDelete([]);
        setSuccessDelete([]);
        forDelete?.map((item) => {
            setTimeout(() => {
                const isSuccess = Math.random() < 0.5;
                if (isSuccess) {
                    localStorage.removeItem(item);
                    setSuccessDelete((prev) => [...prev, item])
                    updateList();
                }
                else{
                    setErrorDelete((prev) => [...prev, item]);
                }
            }, [1000]);
        })
        setForDelete([]);
    };

    return (
        <div className="flex flex-col w-1/3 relative">
            <div className=" border rounded-lg mt-5">
                <table className="w-full border border-collapse rounded-lg overflow-hidden">
                    <thead>
                        <tr>
                            <th className="border p-1 bg-gray-200 w-10">
                                {forDelete?.length !== 0 && 
                                    <div className="flex justify-center cursor-pointer" title='Удалить всё'>
                                        <img src={trash} width={25} onClick={handleDeleteAll}/>
                                    </div>
                                }
                            </th>
                            <th className="border p-1 bg-gray-200">Сервис</th>
                            <th className="border bg-gray-200">Пароль</th>
                        </tr>
                    </thead>
                    <tbody>
                        {list?.map((item) => (
                            <tr key={item.key}>
                                <td className="border">
                                    <div className="flex justify-center">
                                        <input className='cursor-pointer' type='checkbox' checked={forDelete?.includes(item.key)}
                                            onChange={() => handleChangeDelete(item.key)}/>
                                    </div>
                                </td>
                                <td className="border p-2">{item.key}</td>  
                                <td className="border p-2">
                                    <div className="flex justify-between items-center">
                                    {item.value}
                                        <img className="hover:bg-gray-200 rounded-lg p-0.5 cursor-pointer"
                                            onClick={() => handleCopy(item.value)} title='Скопировать'
                                            src={copy} width={30} />  
                                    </div>
                                    
                                </td>
                            </tr>
                        ))
                        }
                    </tbody>
                </table>
            </div>
            <div>
                {errorDelete?.length > 0 && 
                    <div className="bg-red-200 text-red-700 px-2 py-1 text-sm w-fit rounded-lg mt-2">
                        При удалении <b>{errorDelete.join(', ')}</b> произошла ошибка
                    </div>
                }
                {successDelete?.length > 0 && 
                    <div className="bg-green-200 text-green-700 px-2 py-1 text-sm w-fit rounded-lg mt-2">
                        Удаление <b>{successDelete.join(', ')}</b> прошло успешно
                    </div>
                }
            </div>
        </div>
    );
};

export default PasswordTable;