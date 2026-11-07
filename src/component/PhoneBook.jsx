import PhoneForm from "./PhoneForm";
import PhoneList from "./PhoneList";
import { useState } from 'react'
const PhoneBook = () => {
    const [data, setData] = useState({
        id: 2,
        information: [
            {
                id: 0,
                name: 'name1',
                phone: '0000'
            },
            {
                id: 1,
                name: 'name2',
                phone: '0011'
            }
        ]
    });
    const handleInsert = (name, phone) => {
        setData((prev) => ({
            ...prev,
            id: prev.id + 1,
            information: [...prev.information, { id: prev.id, name, phone }],
        }))
    }
    const handleRemove = (id) => {
        const { information } = data
        setData({
            ...data,
            information: information.filter(info => info.id != id)
        })
    }
    return (
        <div>
            <PhoneForm data={data} onInsert={handleInsert}>
            </PhoneForm>
            <PhoneList data={data} onRemove={handleRemove}>
            </PhoneList>
        </div>
    )
}
export default PhoneBook;