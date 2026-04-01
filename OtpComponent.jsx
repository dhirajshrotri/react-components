import React, { useState, useRef } from "react";

function OTPComponentInput({
  numberOfFields,
  handleSubmit,
  inputState,
  setInputState,
}) {
  const inputRef = useRef(Array(numberOfFields).fill(null));
  const submitBtnRef = useRef(null);

  const handleInputChange = (value, index) => {
    const digit = value.slice(-1);
    const newState = [...inputState];
    newState[index] = digit;
    setInputState([...newState]);

    if (digit.length === 1 && index < numberOfFields - 1) {
      inputRef.current[index + 1]?.focus();
    }

    if (index === numberOfFields - 1 && digit.length === 1) {
      submitBtnRef.current?.focus();
    }
  };

  const handleKeyPress = (event, index) => {
    if (event.code === "Delete" || event.code === "Backspace") {
      event.preventDefault();
      handleInputChange("", index);
      if (index > 0) inputRef.current[index - 1]?.focus();
    }
  };

  const handlePasteEvent = (event) => {
    event.preventDefault();
    const value = event.clipboardData.getData("text").trim();
    const digits = value
      .replace(/\D/g, "")
      .split("")
      .slice(0, numberOfFields);
    const newState = [...inputState];
    digits.forEach((digit, index) => {
      newState[index] = digit;
    });
    setInputState(newState);
    const focusIndex = Math.min(digits.length, numberOfFields) - 1;
    inputRef.current[focusIndex]?.focus();
  };

  const isComplete = inputState.every((d) => d !== "" && d !== undefined);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "28px",
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h2
          style={{
            fontSize: "22px",
            fontWeight: 700,
            color: "var(--text-primary, #1a1a2e)",
            margin: "0 0 6px 0",
            letterSpacing: "-0.3px",
          }}
        >
          Verification Code
        </h2>
        <p
          style={{
            fontSize: "14px",
            color: "var(--text-secondary, #6b7280)",
            margin: 0,
          }}
        >
          Enter the {numberOfFields}-digit code sent to your device
        </p>
      </div>

      <div style={{ display: "flex", gap: "12px" }}>
        {Array.from({ length: numberOfFields }, (_, i) => (
          <input
            key={i}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={inputState[i] ?? ""}
            ref={(ref) => (inputRef.current[i] = ref)}
            onChange={(e) => handleInputChange(e.target.value, i)}
            onKeyDown={(e) => handleKeyPress(e, i)}
            onPaste={handlePasteEvent}
            style={{
              width: "56px",
              height: "64px",
              borderRadius: "12px",
              border: `2px solid ${
                inputState[i] ? "var(--accent, #6366f1)" : "var(--border, #e2e4e9)"
              }`,
              background: inputState[i]
                ? "var(--input-filled, rgba(99,102,241,0.06))"
                : "var(--input-bg, #f8f9fb)",
              fontSize: "24px",
              fontWeight: 700,
              textAlign: "center",
              color: "var(--text-primary, #1a1a2e)",
              outline: "none",
              transition: "all 0.2s ease",
              caretColor: "var(--accent, #6366f1)",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "var(--accent, #6366f1)";
              e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.15)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = inputState[i]
                ? "var(--accent, #6366f1)"
                : "var(--border, #e2e4e9)";
              e.target.style.boxShadow = "none";
            }}
          />
        ))}
      </div>

      <button
        ref={submitBtnRef}
        onClick={handleSubmit}
        onKeyDown={(e) => {
          if (e.code === "Enter") handleSubmit();
        }}
        style={{
          width: "100%",
          maxWidth: `${numberOfFields * 68}px`,
          height: "48px",
          borderRadius: "12px",
          border: "none",
          background: isComplete
            ? "var(--accent, #6366f1)"
            : "var(--disabled, #d1d5db)",
          color: "#fff",
          fontSize: "15px",
          fontWeight: 600,
          cursor: isComplete ? "pointer" : "not-allowed",
          transition: "all 0.2s ease",
          letterSpacing: "0.3px",
        }}
      >
        Verify Code
      </button>
    </div>
  );
}

export default function App() {
  const otpLength = 4;
  const [otp, setOtp] = useState(Array.from({ length: otpLength }).fill(""));
  const [status, setStatus] = useState(null);

  const handleOTPSubmit = () => {
    const code = otp.join("");
    if (code.length === otpLength) {
      setStatus("success");
      setTimeout(() => setStatus(null), 2000);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--page-bg, linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%))",
        padding: "24px",
      }}
    >
      <div
        style={{
          background: "var(--card-bg, #ffffff)",
          borderRadius: "20px",
          padding: "40px 36px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04)",
        }}
      >
        <OTPComponentInput
          numberOfFields={otpLength}
          handleSubmit={handleOTPSubmit}
          inputState={otp}
          setInputState={setOtp}
        />
        {status === "success" && (
          <p
            style={{
              textAlign: "center",
              color: "#10b981",
              fontWeight: 600,
              marginTop: "16px",
              fontSize: "14px",
            }}
          >
            Code verified successfully!
          </p>
        )}
      </div>
    </div>
  );
}
