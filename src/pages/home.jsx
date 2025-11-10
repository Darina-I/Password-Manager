import { useEffect, useState } from 'react';
import PasswordTable from '../components/PasswordTable';
import Search from '../components/Search';
import AddingPassword from '../components/AddingPassword';

const MainPage = () => {
    const [allPassword, setAllPassword] = useState([]);
    const [listPassword, setListPassword] = useState([]);
    const [updatePasswords, setUpdatePasswords] = useState(0);

    useEffect(() => {
        const array = [];
        for (let i=0; i < localStorage.length; i++){
            const record = getRecord(localStorage.key(i));
            if(record.key !== 'token'){
                array.push(record)
            }
        }
        setAllPassword(array);
        setListPassword(array);
    },[updatePasswords]);

    const getRecord = (key) => {
        const value = localStorage.getItem(key);
        return {'key': key, 'value': value};
    };

    return (
        <div className=' h-screen flex justify-center items-start mt-44'>
            <div className='flex flex-col justify-center items-center w-full'>
                <AddingPassword setUpdatePasswords={setUpdatePasswords} />
                <Search allItems={allPassword} setList={setListPassword} />
                <PasswordTable list={listPassword} updateList={() => setUpdatePasswords(updatePasswords + 1)} />
            </div>
        </div>
    )
};  

export default MainPage;