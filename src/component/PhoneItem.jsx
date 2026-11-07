
const PhoneItem = ({ info, onRemove }) => {
    const handleRemove = () => {
        console.log(info);
        onRemove(info.id);
    }
    return (
        <div>
            <div>id : {info.id}</div>
            <div>name : {info.name}</div>
            <div>phone : {info.phone}</div>
            {<button onClick={handleRemove}>삭제</button>}
        </div>
    )

}
export default PhoneItem;