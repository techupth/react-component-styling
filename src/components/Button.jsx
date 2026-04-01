// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";


function Button({ type, label }) {
    //กำหนด style พื้นฐานที่เหมือนกัน
    const baseStyle = css`
            padding: 10px 20px;
            border-radius: 8px;
            border: none;
            cursor: pointer;
            font-size: 16px;
            font-weight: bold;
            transition: 0.3s;
            `;
    //2. สร้าง "คลังสไตล์" แยกตามประเภท (Primary / Secondary)
    const styles ={
        primary: css`

        ${baseStyle}; 
           
        background-color: #007bff;
        color: white;
        `,
        secondary: css`
        ${baseStyle};
        background-color: #6c757d;
        color: white;
        `,
    }
    // 3. เลือกสไตล์ (ถ้าไม่มี type ตรงตัว ให้เอา primary)
    const selectedStyle = styles[type] || styles.primary;

    return (
    // 4. แสดงผล: ตอนนี้ selectedStyle มี baseStyle ผสมอยู่ข้างในแล้ว
    <button css={selectedStyle}>
        {label}
    </button>

    )
}

export default Button;