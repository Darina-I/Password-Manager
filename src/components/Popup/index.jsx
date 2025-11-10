import { close } from '../../assets'

const Popup = ({children, isOpenPopup, setIsOpenPopup, header}) => {

    const closePopup = () => {
        setIsOpenPopup(false);
    };

    return(
    <>
        {isOpenPopup &&
            <div className='fixed inset-0 flex items-center justify-center z-40'>
                <div className='fixed inset-0 bg-black/30 h-full w-full' onClick={closePopup}/>
                <div className='bg-white rounded-lg min-h-28 min-w-1/3 z-50 p-4'>
                    <div className='border-b border-gray-400 pb-2 flex justify-between'>
                        <div className='font-medium text-xl'>{header}</div>
                        <img className='cursor-pointer'
                            onClick={() => setIsOpenPopup(false)}
                            src={close} width={25} />
                    </div>
                    {children}
                </div>
            </div>
        }
    </>
    );
};

export default Popup; 