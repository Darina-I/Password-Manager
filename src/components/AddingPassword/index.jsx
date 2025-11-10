import { useEffect, useState } from "react";
import GeneratePassword from "../GeneratePassword";
import { eye } from "../../assets";
import Button from "../Button";
import Popup from "../Popup";

const AddingPassword = ({ setUpdatePasswords }) => {
    const [nameService, setNameService] = useState('');
    const [password, setPassword] = useState('');

    const [isError, setIsError] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isShowPassword, setIsShowPassword] = useState(false);
    const [isOpenAdding, setIsOpenAdding] = useState(false);
    const [isGeneratePassword, setIsGeneratePassword] = useState();

    const handleSendPassword = () => {
        console.log('Отправка данных на сервер...');

        setTimeout(() => {
            const isSuccess = Math.random() < 0.5;
            if (isSuccess) {
                localStorage.setItem(nameService, password);
                setNameService('');
                setPassword('');
                setUpdatePasswords((prev) => prev + 1);
                setIsSuccess(true);

                const timer = setTimeout(() => {
                    setIsSuccess(false);
                },[2000]);
            }
            else{
                setIsError(true);

                const timer = setTimeout(() => {
                    setIsError(false);
                },[2000]);
            }
        }, [1000]);
    };

    return (
        <>
            <Button content='Добавить сервис' onClick={() => setIsOpenAdding(true)} />
            <Popup isOpenPopup={isOpenAdding} setIsOpenPopup={setIsOpenAdding} header='Добавление пароля'>
                <div className='pt-3 flex flex-col gap-y-3'>
                    {!isGeneratePassword ?
                        <>
                            <div>
                                <p className='text-gray-500 text-sm'>Наименование сервиса</p>
                                <input type='text'
                                    className='px-2 py-1 border border-gray-200 rounded-lg w-full'
                                    value={nameService} onChange={(e) => setNameService(e.target.value)}/> 
                            </div>
                            <div>
                                <p className='text-gray-500 text-sm'>Пароль</p>
                                <div className='relative'>
                                    <input type={!isShowPassword ? 'password' : 'text'}
                                        className='px-2 py-1 border border-gray-200 rounded-lg w-full'
                                        value={password} onChange={(e) => setPassword(e.target.value)}/>
                                    <img className='absolute top-1 right-1 cursor-pointer' 
                                        src={eye} width={24} onClick={() => setIsShowPassword(!isShowPassword)} />
                                </div>
                                <div className='w-fit text-blue-600 underline text-sm underline-offset-1 cursor-pointer mt-1'
                                    onClick={() => setIsGeneratePassword(true)}>
                                    Сгенерировать пароль
                                </div>
                            </div>
                            {isError &&
                                <div className='bg-red-200 text-red-700 px-2 py-1 text-sm w-fit rounded-lg'>При сохранении пароля произошла ошибка</div>
                            }
                            {isSuccess &&
                                <div className='bg-green-200 text-green-700 px-2 py-1 text-sm w-fit rounded-lg'>Пароль был успешно сохранен</div>
                            }
                            <div className='self-end mt-2'><Button content='Сохранить пароль' onClick={handleSendPassword} /></div>
                        </>
                        :
                        <GeneratePassword setPassword={setPassword} setIsGeneratePassword={setIsGeneratePassword} />
                    }
                </div>
            </Popup>
        </>
    );
};

export default AddingPassword;