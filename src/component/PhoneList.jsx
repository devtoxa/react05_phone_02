import PhoneItem from "./PhoneItem";
const PhoneList = ({ data, onRemove }) => {

    return (
        <div>
            <h3>PhoneList</h3>
            {
                data.information.map((info) => {
                    console.log(info);
                    return (
                        <PhoneItem info={info}
                            key={info.id} onRemove={onRemove} />
                    )
                })
            }
        </div>
    )
}
export default PhoneList;