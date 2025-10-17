import styled, {css} from "styled-components";


type StyledBtnPropsType = {
  color?: string;
  primary?: boolean;
  outlined?: boolean;
  btnType: "primary" | "outlined";
}

export const StyledBtn = styled.button<StyledBtnPropsType>`
     
     border: none;
     margin: 0;
     padding: 0;
     border-radius: 5px;
     font-size: 10px;
     font-weight: 700;
     font-family: Inter, sans-serif;
     line-height: 20px;
     width: 86px;
     height: 30px;
 
     
 
 // outlined
      ${props => props.btnType === "outlined" && css<StyledBtnPropsType>`

       background-color: transparent;
       border: solid 2px ${props=> props.color || "#4E71FE"};
       color: ${props=>props.color || "#4E71FE"} ;
       
      `};
 
 // primary
      ${props => props.btnType === "primary" && css<StyledBtnPropsType>`
       background-color: ${props=> props.color || "#4E71FE"};
       color: #FFFFFF;
      `}
 
 `
//  export const SeeMoreBtn = styled(StyledBtn)`
//     background-color: #4E71FE;
//     color: #FFFFFF;
//
// `
//
// export const SaveBtn = styled(StyledBtn)`
//     background-color: transparent;
//     border: solid 2px #4E71FE;
//     color: #4E71FE;
//
// `