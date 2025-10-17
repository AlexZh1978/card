import styled from "styled-components";

export const StyledBodyBoxCard = styled.div`
    border: none;
    background-color: lightgray;
    display: flex;
    justify-content: center;
    align-items: center;  
    width: 100vw;
    height: 100vh;
`
export const StyledBoxCard = styled.div`
    border-radius: 15px;
    display: flex;
    flex-direction: column;
    padding: 10px 10px 22px 10px;
    background-color: #FFFFFF;
    width: 300px;
    height: 350px;
    
    button {
        cursor: pointer;
    }
    
    // синтаксис обращения к другому компоненту
    // $ {SeeMoreBtn} {
    //     cursor: zoom-out;
    // }
    // синтаксис стилизации стандартного тега
    //ul {
    //    list-style: none;
    //}
    //li > a {
    //    color: green;
    //}
`
export const StyledBoxButtons =  styled.div`
    display: flex;
    flex-direction: row;
    align-self: center; // center alignment according to StyledBoxCard
    width: 260px;
    gap: 12px;
    margin-top: 19px;
    
`