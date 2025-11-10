const Button = ({content, onClick}) => {
    return (
        <div className='px-4 py-1 bg-blue-600 text-white rounded-lg cursor-pointer' onClick={onClick}>
            {content}
        </div>
    );
};  

export default Button;