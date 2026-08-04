import React from "react";
import { COLORS } from "../constants/colors";

interface MonthNavigationProps {
  currentMonth: number;
  currentYear: number;
  onMonthChange: (month: number, year: number) => void;
}

const MONTHS = [
  { label: "Jan", value: 1 },
  { label: "Feb", value: 2 },
  { label: "Mar", value: 3 },
  { label: "Apr", value: 4 },
  { label: "May", value: 5 },
  { label: "Jun", value: 6 },
  { label: "Jul", value: 7 },
  { label: "Aug", value: 8 },
  { label: "Sep", value: 9 },
  { label: "Oct", value: 10 },
  { label: "Nov", value: 11 },
  { label: "Dec", value: 12 },
];

export function MonthNavigation({
  currentMonth,
  currentYear,
  onMonthChange,
}: MonthNavigationProps) {
  // ⭐️ NEW: Determine actual today's year and month
  const today = new Date();
  const actualYear = today.getFullYear();
  const actualMonth = today.getMonth() + 1; // 1-indexed (8 for August)

  const isNextDisabled =
    currentYear > actualYear ||
    (currentYear === actualYear && currentMonth >= actualMonth);

  const handlePreviousMonth = () => {
    if (currentMonth === 1) {
      onMonthChange(12, currentYear - 1);
    } else {
      onMonthChange(currentMonth - 1, currentYear);
    }
  };

  const handleNextMonth = () => {
    if (!isNextDisabled) {
      if (currentMonth === 12) {
        onMonthChange(1, currentYear + 1);
      } else {
        onMonthChange(currentMonth + 1, currentYear);
      }
    }
  };

  const wrapperStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "16px 0",
  };

  const containerStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(12, 1fr)",
    gap: "12px",
    maxWidth: "900px",
    marginRight: "32px",
    flex: 1,
  };

  const navigationButtonStyle = (disabled: boolean): React.CSSProperties => ({
    padding: "12px 16px",
    fontSize: "16px",
    fontWeight: 500,
    border: "none",
    borderRadius: "8px",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1,
    transition: "all 0.2s",
    background: COLORS.primary.p05,
    color: "white",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    minWidth: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  });

  const getMonthButtonStyle = (month: number): React.CSSProperties => {
    const isFutureMonth =
      currentYear > actualYear ||
      (currentYear === actualYear && month > actualMonth);

    return {
      padding: "12px 20px",
      fontSize: "16px",
      fontWeight: 500,
      border: "none",
      borderRadius: "8px",
      cursor: isFutureMonth ? "not-allowed" : "pointer",
      opacity: isFutureMonth ? 0.4 : 1,
      transition: "all 0.2s",
      background: currentMonth === month ? COLORS.primary.p05 : "white",
      color: currentMonth === month ? "white" : COLORS.secondary.s08,
      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    };
  };

  return (
    <div style={wrapperStyle}>
      <button
        style={navigationButtonStyle(false)}
        onClick={handlePreviousMonth}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = COLORS.primary.p04;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = COLORS.primary.p05;
        }}
        title="Previous month"
      >
        ←
      </button>
      <div style={containerStyle}>
        {MONTHS.map((month) => {
          // ⭐️ NEW: Check if month is in the future
          const isFutureMonth =
            currentYear > actualYear ||
            (currentYear === actualYear && month.value > actualMonth);

          return (
            <button
              key={month.value}
              disabled={isFutureMonth} // ⭐️ Disable future month buttons
              style={getMonthButtonStyle(month.value)}
              onClick={() =>
                !isFutureMonth && onMonthChange(month.value, currentYear)
              }
              onMouseEnter={(e) => {
                if (!isFutureMonth && currentMonth !== month.value) {
                  e.currentTarget.style.background = COLORS.secondary.s02;
                }
              }}
              onMouseLeave={(e) => {
                if (!isFutureMonth && currentMonth !== month.value) {
                  e.currentTarget.style.background = "white";
                }
              }}
            >
              {month.label}
            </button>
          );
        })}
      </div>
      <button
        style={navigationButtonStyle(isNextDisabled)}
        disabled={isNextDisabled} // ⭐️ Disable right arrow for future months
        onClick={handleNextMonth}
        onMouseEnter={(e) => {
          if (!isNextDisabled) {
            e.currentTarget.style.background = COLORS.primary.p04;
          }
        }}
        onMouseLeave={(e) => {
          if (!isNextDisabled) {
            e.currentTarget.style.background = COLORS.primary.p05;
          }
        }}
        title="Next month"
      >
        →
      </button>
    </div>
  );
}
