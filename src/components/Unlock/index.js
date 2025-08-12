import {useState} from 'react'

import {
  AppContainer,
  MainContainer,
  Image,
  Text,
  Button,
} from './styledComponents'

const Unlock = () => {
  const [isLocked, setLock] = useState(true)
  const onChangeLock = () => {
    setLock(prevState => !prevState)
  }

  return (
    <>
      {isLocked ? (
        <AppContainer>
          <MainContainer>
            <Image
              src="https://assets.ccbp.in/frontend/hooks/lock-img.png"
              alt="lock"
            />
            <Text>Your Device is Locked</Text>
          </MainContainer>
          <Button type="button" onClick={onChangeLock}>
            Unlock
          </Button>
        </AppContainer>
      ) : (
        <AppContainer>
          <MainContainer>
            <Image
              src="https://assets.ccbp.in/frontend/hooks/unlock-img.png"
              alt="unlock"
            />
            <Text>Your Device is Unlocked</Text>
          </MainContainer>
          <Button type="button" onClick={onChangeLock}>
            Lock
          </Button>
        </AppContainer>
      )}
    </>
  )
}

export default Unlock
