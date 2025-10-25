import trash from './assets/trash.svg';
import light from './assets/light.svg';
import dark from './assets/dark.svg'
import { useState } from 'react';

import {
    Wrap,
    MainContainer,
    Form,
    UsernameInput,
    EmailInput,
    SubmitButton,
    Table,
    DeleteButton,
    TrashImg,
    ThemeButton,
    ThemeIcon,
} from './appStyle'

const App = () => {
    const [form, setForm] = useState({ name: "", email: "" })
    const [users, setUsers] = useState([])
    const [darkMode, setDarkMode] = useState(false)
    const hero = darkMode ? dark : light;

    const isValidEmail = (v) => /\S+@\S+\.\S+/.test(v);

    const addUser = () => {
        const name = form.name.trim();
        const email = form.email.trim();
        if (!name) {
            alert("Please enter your name")
        }
        if (!isValidEmail(email)) {
            alert("please enter valid email");
            return;
        }
        setUsers(prev => [...prev, { id: Date.now(), name, email, selected: false }])
        setForm({ name: "", email: "" })
    }

    const toggleSelect = (id) => {
        setUsers(prev =>
            prev.map(user =>
                user.id === id ? { ...user, selected: !user.selected } : user))
    }

    const deleteSelected = () => {
        setUsers(prev => prev.filter(user => !user.selected))
    }

    const deleteAll = () => {
        setUsers([])
    }

    return (
        <>
            <Wrap $darkMode={darkMode}>
                <MainContainer $darkMode={darkMode}>
                    <Form onSubmit={(e) => e.preventDefault()}>
                        <ThemeButton type="button" onClick={() => setDarkMode(!darkMode)}>
                            <ThemeIcon src={hero} />
                        </ThemeButton>
                        <UsernameInput
                            $darkMode={darkMode}
                            type="text"
                            placeholder='User Name'
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })} />
                        <EmailInput
                            $darkMode={darkMode}
                            type="email"
                            placeholder='Email'
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })} />
                        <SubmitButton onClick={addUser} type='button'>Add</SubmitButton>
                        <DeleteButton
                            type="button"
                            onClick={deleteSelected}
                            onDoubleClick={deleteAll}>
                            <TrashImg src={trash} />
                        </DeleteButton>
                    </Form>
                    <Table $darkMode={darkMode}>
                        <thead>
                            <tr>
                                <th>/</th>
                                <th>ID</th>
                                <th>User Name</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u, index) => (
                                <tr key={u.id}>
                                    <td>
                                        <input type='checkbox'
                                            checked={u.selected}
                                            onChange={() => toggleSelect(u.id)} />
                                    </td>
                                    <td>{index + 1}</td>
                                    <td>{u.name}</td>
                                    <td>{u.email}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </MainContainer>
            </Wrap>

        </>
    )
}

export default App