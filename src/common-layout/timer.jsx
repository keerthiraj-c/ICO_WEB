"use client";

import { useMemo, useEffect, useState } from "react";
import Countdown from "react-countdown";

export default function Timer({ startAt, endAt, onSaleStatusChange }) {
  const [saleStatus, setSaleStatus] = useState("nosale"); // upcoming, live, ended, nosale
  const [targetDate, setTargetDate] = useState(null);

  const now = Date.now();

  // Parse dates safely
  const startDate = useMemo(() => (startAt ? new Date(startAt).getTime() : null), [startAt]);
  const endDate = useMemo(() => (endAt ? new Date(endAt).getTime() : null), [endAt]);

  useEffect(() => {
    if (!startDate || !endDate || isNaN(startDate) || isNaN(endDate)) {
      setSaleStatus("nosale");
      setTargetDate(null);
    } else if (now < startDate) {
      setSaleStatus("upcoming");
      setTargetDate(startDate); // countdown until sale starts
    } else if (now >= startDate && now <= endDate) {
      setSaleStatus("live");
      setTargetDate(endDate); // countdown until sale ends
    } else if (now > endDate) {
      setSaleStatus("ended");
      setTargetDate(null);
    }
  }, [startDate, endDate, now]);

  // Notify parent of status
  useEffect(() => {
    if (onSaleStatusChange) onSaleStatusChange(saleStatus);
  }, [saleStatus]);

  const renderer = ({ days = 0, hours = 0, minutes = 0, seconds = 0, completed }) => {
  if (completed) {
    if (saleStatus === "upcoming") {
      setSaleStatus("live");
      setTargetDate(endDate);
      return null;
    } else if (saleStatus === "live") {
      setSaleStatus("ended");
      setTargetDate(null);
      return null;
    }
  }

  if (saleStatus === "nosale" || saleStatus === "ended") return null;

  const timeUnits = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="flex flex-col items-center gap-2 w-fit mx-auto">
      <p className="text-lg font-semibold text-[#007CFF]">
        {saleStatus === "upcoming" ? "Starts In" : "Ends In"}
      </p>

      <div className="flex items-center gap-2">
        {timeUnits.map(({ label, value }, index) => (
          <div
            key={label}
            className="border border-[#8BB3EE] bg-[#C5D9F7] min-w-[3.5rem] lg:min-w-[6rem] min-h-[4rem] lg:min-h-[6rem] rounded-lg text-center flex flex-col justify-center items-center"
          >
            <p className="text-xl font-bold text-[#007CFF]">{String(value ?? 0).padStart(2, "0")}</p>
            <p className="text-xs uppercase text-[#007CFF]">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

  return targetDate ? <Countdown date={targetDate} renderer={renderer} /> : null;
}
