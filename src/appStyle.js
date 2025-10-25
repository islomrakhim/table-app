import styled from 'styled-components';

export const Wrap = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: ${({ $darkMode }) => ($darkMode ? "#111" : "white")};
`

export const MainContainer = styled(Wrap)`
    width: 800px;
    height: 800px;
    justify-content: start;
    padding-top: 100px;
    background-color: ${({ $darkMode }) => ($darkMode ? "#111" : "white")};
`
export const Form = styled.form`
    display: flex;
    width: 90%;
    justify-content: space-between;
`

export const UsernameInput = styled.input`
    width: 250px;
    height: 40px;
    padding-left: 15px;
    font-family: arial, sans-serif;
    font-size: 15px;
    border: 1px solid #dddddd;
    border-radius: 3px;
    background-color: ${({ $darkMode }) => ($darkMode ? "transparent" : "white")};
    color: ${({ $darkMode }) => ($darkMode ? "white" : "black")};
`

export const EmailInput = styled(UsernameInput)`
`

export const SubmitButton = styled.button`
    width: 110px;
    border: none;
    background-color: dodgerblue;
    color: white;
    font-family: arial, sans-serif;
    font-size: 15px;
    border-radius: 3px;
`

export const DeleteButton = styled(SubmitButton)`
    width: 50px;
    background-color: crimson;
    align-items: center;
    justify-content: center;
`
export const ThemeButton = styled(SubmitButton)`
    width: 40px;
    height: 40px;
    background-color: darkslateblue;
`

export const ThemeIcon = styled.img`
    width: 20px;
    fill:white;
`

export const TrashImg = styled.img`
    align-self: center;
    align-items: center;
    justify-content: center;
    width: 20px;
`

export const Table = styled.table`
    border-collapse:collapse;
    width: 90%;
    font-family: arial, sans-serif;
    margin-top: 20px;

    td, th{
        border: 1px solid #dddddd;
        text-align: center;
        padding: 10px;
        color: ${({ $darkMode }) => ($darkMode ? "white" : "black")}

    }
`




