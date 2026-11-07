

import { useState } from 'react'
const PhoneForm = ({onInsert}) => {
    const [form, setForm] = useState({ name: '', phone: '' })

    const handleSubmit = (e) => {
        e.preventDefault()
        onInsert(form.name, form.phone)
        setForm({ name: '', phone: '' })
    }
    const handleChange = (e) => {
        console.log(e.target.name + ":" + e.target.value)

    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input placeholder="이름" name="name" onChange={handleChange} ></input>
                <input placeholder="전화번호" name="phone" onChange={handleChange} ></input>
                <button>추가</button>
            </form>
        </div>
    )
}
export default PhoneForm;