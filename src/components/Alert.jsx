// Start coding here
import { css } from "@emotion/react";

import ErrorIcon from "../assets/icons/frown.jsx";
import SuccessIcon from "../assets/icons/check-circle.jsx";
import WarningIcon from "../assets/icons/exclamation-triangle.jsx";
import InfoIcon from "../assets/icons/info-circle.jsx";

function Alert(props) {
    const { severity, message } = props;

    let bgColor = "#f9ebc8 ";
    let AlertIcon = InFoIcon;

    if (severity === "error") {
        bgColor = "#F9C8C8";
        AlertIcon = ErrorIcon; 
    } else if (severity === "warning") {
        bgColor = "#F9E5C8";
        AlertIcon = WarningIcon;
    } else if (severity === "success") {
        bgColor = "#CEF7CD";
        AlertIcon = SuccessIcon;
    }

return (
    <div
        css={css`
            margin: 10px;
            display: flex;
            align-items: center;
            background-color: ${bgColor};
            justify-content: start;
            padding-left: 20px;
            width: 650px;
            height: 76px;
            font-family: "Kanit", sans-serif;
            font-weight: 700;
            font-size: 20px;
            color: #444444;
            border-radius: 10px;
            background-color: ${bgColor};
        `}
    >
        <div
        css={css`
            margin.right: 20px;
            `}
        >
            <AlertIcon />
        </div>
        {props.message}
        </div>
    );
}

export default Alert;