// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { SuccessIcon, ErrorIcon, WarningIcon, InfoIcon } from "./Icons"; 

function Alert({ type, message }) {
  // 1. แยกส่วน "สี" (CSS) ออกมา
  let alertStyle = css``;
  let icon = null;

  if (type === "success") {
    alertStyle = css`
      color: #03543F;
      background-color: #DEF7EC;
      border-top: 4px solid #059669;
    `;
    icon = <SuccessIcon />;
  } else if (type === "error") {
    alertStyle = css`
      color: #9B1C1C;
      background-color: #FDE8E8;
      border-top: 4px solid #E02424;
    `;
    icon = <ErrorIcon />;
  } else if (type === "warning") {
    alertStyle = css`
      color: #723B13;
      background-color: #FDF6B2;
      border-top: 4px solid #D97706;
    `;
    icon = <WarningIcon />;
  } else {
    alertStyle = css`
      color: #1E429F;
      background-color: #E1EFFE;
      border-top: 4px solid #3F83F8;
    `;
    icon = <InfoIcon />;
  }

  // 2. ส่วนแสดงผล (ใช้ CSS Prop ตรงๆ)
  return (
    <div
      css={css`
        display: flex;
        align-items: center;
        padding: 16px;
        margin-bottom: 16px;
        border-radius: 8px;
        font-size: 14px;
        ${alertStyle} /* เอาสีที่เลือกไว้มาใส่ตรงนี้ */
      `}
    >
      <span css={css`margin-right: 10px; display: flex;`}>
        {icon}
      </span>
      <div css={css`font-weight: 500;`}>
        {message}
      </div>
    </div>
  );
}

export default Alert;