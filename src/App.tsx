
import './App.css'
// import styled from "styled-components";

import card_picture from '@/assets/card_picture.jpg';
import {StyledBtn} from "./components/Button.styled.tsx";
import {StyledBodyBoxCard, StyledBoxButtons, StyledBoxCard} from "./components/Box.styled.tsx";
import {StyledImage} from "./components/Image.styled.tsx";
import {StyledTitle} from "./components/Title.styled.tsx";
import {StyledText} from "./components/Text.styled.tsx";
import {myTheme} from "./styles/Theme.styled.tsx";

function App() {
  return (
    <div className={"App"}>
       <StyledBodyBoxCard>
        <StyledBoxCard>
            <StyledImage src={card_picture} alt={"Card picture"}></StyledImage>
            <StyledTitle>Headline</StyledTitle>
            <StyledText>Faucibus. Faucibus. Sit sit sapien sit tempusrisu ut. Sit molestie ornare in venen.</StyledText>
            <StyledBoxButtons>
                {/*<SeeMoreBtn>See more</SeeMoreBtn>*/}
                {/*<SaveBtn>Save</SaveBtn>*/}
                <StyledBtn color={myTheme.colors.primary} btnType={"primary"} >See more</StyledBtn>
                <StyledBtn color={myTheme.colors.outlined}  btnType={"outlined"} >Save</StyledBtn>
            </StyledBoxButtons>
        </StyledBoxCard>
       </StyledBodyBoxCard>
    </div>
  )
}

export default App;

// Adaptive syntax sample
//  const StyledTitle = styled.h2`
//     align-self: flex-start; // left alignment
//     width: 70px;
//     height: 19px;
//     margin-top: 20px;
//     margin-left: 10px;
//     margin-bottom: 0;
//     font-size: 16px;
//     font-weight: 700;
//     font-family: Inter, sans-serif;
//     line-height: 1;
//     пишем медиа запросы в самом низу компоненты
//    @media screen and (max-width: 800px) {
//     flex-direction: column;
//    }
//       @media ${MyTmeme.media.tablet} {
//     flex-direction: column;
//
//}
//
// `








