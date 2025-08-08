// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
function Alert(props) {
    const {text,bgColor,iconImg} = props
    return (
        <div css={css`
            background-color:${bgColor};
            color: black;
            font-size: 1.6em;
            font-weight: 800;
            padding: 1.2em 1.5em;
            margin: 50px;
            border-radius: 10px;
            border: none;
            text-align: start;
        `}> <img src={iconImg} alt="icon" /> {text}
        </div>
    )
}

export default Alert;