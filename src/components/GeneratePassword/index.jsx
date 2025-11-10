import { useState, useEffect } from "react";
import Button from "../Button";
import { back } from "../../assets";

const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const GeneratePassword = ({ setPassword, setIsGeneratePassword }) => {
    const [settingsGenerate, setSettingGenerate] = useState({'letters': false, 'numbers': false, 'symbols': false, 'register': 'random'});
    const [lengthPassword, setLengthPassword] = useState(0);
    const [lettersForPassword, setLettersForPassword] = useState('');
    const [disabledFields, setDisabledFields] = useState(false);

    const handleChangeLength = (e) => {
        const value = Number(e.target.value);
        if(!isNaN(value)){
          setLengthPassword(value)  
        }
    }

    const handleChangeSettings = (type) => {
        setSettingGenerate({...settingsGenerate, [type]: !settingsGenerate[type]});
    };
    
    const handleChangeSelect = (e) => {
        setSettingGenerate({...settingsGenerate, 'register': e.target.value});
    };

    const handleChangeLettersPassword = (e) => {
        const value = e.target.value;
        if (value.length > 0){
            setDisabledFields(true);
            setLettersForPassword(value);
        }
        else{
            setDisabledFields(false);
            setLettersForPassword('');
        }
    };

    const handleGenerate = () => {
        setPassword('');
        let allSymbols = '';
        if(disabledFields){
            allSymbols = lettersForPassword;
        }
        else{
            if(settingsGenerate['letters']){
                if(settingsGenerate['register'] === 'top') allSymbols += UPPERCASE;
                else if(settingsGenerate['register'] === 'down') allSymbols += LOWERCASE;
                else if(settingsGenerate['register'] === 'random') allSymbols += (LOWERCASE + UPPERCASE);
            }
            if(settingsGenerate['numbers']) allSymbols += NUMBERS;
            if(settingsGenerate['symbols']) allSymbols += SYMBOLS;
        }

        for (let i=0; i < lengthPassword; i++){
            const randomIndex = Math.floor(Math.random() * allSymbols.length);
            setPassword((prev) => prev + allSymbols[randomIndex])
        }
        setIsGeneratePassword(false);
    };

    return (
        <div>
            <img className='mb-2 bg-gray-200 rounded-lg p-0.5 cursor-pointer' 
                src={back} width={23} title='Вернуться назад' onClick={() => setIsGeneratePassword(false)} />
            <div className="flex flex-col gap-y-3">
                <div>
                    <p className='text-gray-500 text-sm'>Длина пароля</p>
                    <input type='text' className='px-2 py-1 border border-gray-200 rounded-lg w-full'
                        value={lengthPassword} onChange={handleChangeLength}/>
                </div>
                <div className='flex gap-2'>
                    <input type='checkbox' disabled={disabledFields}
                        onChange={() => handleChangeSettings('letters')} value={settingsGenerate['letters']}/>
                    <p>Использование букв</p>
                </div>
                <div className='flex gap-2'>
                    <input type='checkbox' disabled={disabledFields}
                        onChange={() => handleChangeSettings('numbers')} value={settingsGenerate['numbers']}/>
                    <p>Использование цифр</p>
                </div>
                <div className='flex gap-2'>
                    <input type='checkbox' disabled={disabledFields}
                        onChange={() => handleChangeSettings('symbols')} value={settingsGenerate['symbols']}/>
                    <p>Использование спецсимволов</p>
                </div>
                <select className={`px-2 py-1 border border-gray-200 rounded-lg w-full ${disabledFields && 'bg-gray-200'}`} disabled={disabledFields}    
                    value={settingsGenerate['register']} onChange={handleChangeSelect}>
                    <option value='random'>Случайный регистр</option>
                    <option value='top'>Верхний регистр</option>
                    <option value='down'>Нижний регистр</option>
                </select>
                <div>
                    <p className='text-gray-500 text-sm'>Набор символов</p>
                    <input className='px-2 py-1 border border-gray-200 rounded-lg w-full'
                        type='text' value={lettersForPassword} onChange={handleChangeLettersPassword} /> 
                </div>
                <div className="w-fit self-end">
                    <Button content='Сгенерировать пароль' onClick={handleGenerate} />
                </div>
            </div>
        </div>
    );
};

export default GeneratePassword;