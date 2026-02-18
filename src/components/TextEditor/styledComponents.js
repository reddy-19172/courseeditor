import styled from 'styled-components'

export const AppCotainer = styled.div`
  min-height: 100vh;
  background-color: #25262c;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`

export const Heading = styled.h1`
  color: #ffffff;
  font-family: 'Roboto';
`

export const Image = styled.img`
  width: 100%;
  margin-bottom: 20px;
`

export const EditorContainer = styled.div`
  background-color: #1b1c22;
  width: 80%;
  max-width: 700px;
  padding: 20px;
`

export const ButtonsList = styled.ul`
  list-style-type: none;
  display: flex;
  padding: 0px;
  margin-bottom: 10px;
`

export const ButtonItem = styled.li`
  margin-right: 10px;
`

export const IconButton = styled.button`
  background-color: transparent;
  border: none;
  font-size: 18px;
  color: ${props => (props.active ? '#faff00' : '#f1f5f9')};
  cursor: pointer;
`

export const TextArea = styled.textarea`
  width: 100%;
  height: 200px;
  background-color: transparent;
  border: 1px solid #334155;
  color: #ffffff;
  outline: none;
  padding: 10px;
  font-family: 'Roboto';

  font-weight: ${props => (props.isBold ? 'bold' : 'normal')};
  font-style: ${props => (props.isItalic ? 'italic' : 'normal')};
  text-decoration: ${props =>
    props.isUnderline ? 'underline' : 'none'};
`
