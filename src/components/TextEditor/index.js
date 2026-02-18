import {useState} from 'react'
import {VscBold} from 'react-icons/vsc'
import {GoItalic} from 'react-icons/go'
import {AiOutlineUnderline} from 'react-icons/ai'

import {
  AppCotainer,
  Heading,
  Image,
  EditorContainer,
  ButtonsList,
  ButtonItem,
  IconButton,
  TextArea,
} from './styledComponents'

const TextEditor = () => {
  const [isBold, setBold] = useState(false)
  const [isItalic, setItalic] = useState(false)
  const [isUnderline, setUnderline] = useState(false)

  const onClickBold = () => {
    setBold(prev => !prev)
  }

  const onClickItalic = () => {
    setItalic(prev => !prev)
  }

  const onClickUnderline = () => {
    setUnderline(prev => !prev)
  }

  return (
    <AppCotainer>
      <Heading>Text Editor</Heading>

      <Image
        src="https://assets.ccbp.in/frontend/react-js/text-editor-img.png"
        alt="text editor"
      />

      <EditorContainer>
        <ButtonsList>
          <ButtonItem>
            <IconButton
              type="button"
              data-testid="bold"
              onClick={onClickBold}
              active={isBold}
            >
              <VscBold size={25} />
            </IconButton>
          </ButtonItem>

          <ButtonItem>
            <IconButton
              type="button"
              data-testid="italic"
              onClick={onClickItalic}
              active={isItalic}
            >
              <GoItalic size={25} />
            </IconButton>
          </ButtonItem>

          <ButtonItem>
            <IconButton
              type="button"
              data-testid="underline"
              onClick={onClickUnderline}
              active={isUnderline}
            >
              <AiOutlineUnderline size={25} />
            </IconButton>
          </ButtonItem>
        </ButtonsList>

        <TextArea
          data-testid="text-area"
          isBold={isBold}
          isItalic={isItalic}
          isUnderline={isUnderline}
        />
      </EditorContainer>
    </AppCotainer>
  )
}

export default TextEditor
