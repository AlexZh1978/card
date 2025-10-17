import {createGlobalStyle} from "styled-components";

export const GlobalStyles = createGlobalStyle`
    *,
    *:before,
    *:after {
        margin: 0;
        padding: 0;
        // По умолчанию (content-box), CSS считает ширину и высоту только для содержимого, 
        // а padding и border добавляются снаружи, увеличивая общий размер.
        // С box-sizing: border-box; — всё наоборот:
        // Ширина и высота включают в себя padding и border, не выходя за заданные размеры.
        //
        //
        //
        box-sizing: border-box;
    }
`