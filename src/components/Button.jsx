// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
function Button(props) {
    const {bgColor,borderRadius,text} = props
    return (    
        <button css={css`
            background-color: ${bgColor};
            font-size: 2em;
            color: white;
            padding: 1.6em 170px;
            margin: 100px;
            border-radius: ${borderRadius};
            border: none;
        `}> {text}
        </button>
    )
}

export default Button;