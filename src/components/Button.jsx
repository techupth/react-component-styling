// Start coding here
 let bgColor = "undefined";
 if (props.color === "primary") {
    bgColor = "#074ee8";
 } else if (props.color === "secondary") { 
    bgColor = "#07a4e8";
 }
 return (
    <button 
    css={ css`
        display: block;
        background-color: ${bgColor};
        margin: 10px;
        width: 170px;
        height: 50px;
        border: none;
        border-radius: 4px;
        color: white;
        font-weigh: 400;
        font-size: 16px;
        font-family: "sarabun", sans-serif;
        `}
 >
    {props.text}
    </button>
 )
function Button() {}
