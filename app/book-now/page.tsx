"use client";
import React, { useEffect } from "react";
import { useCalendlyEventListener, InlineWidget } from "react-calendly";
import { useSearchParams } from "next/navigation";

const BookNowPage = () => {
  const searchParams = useSearchParams();
  useCalendlyEventListener({
    onProfilePageViewed: (e) => {},
    onDateAndTimeSelected: () => {},
    onEventTypeViewed: () => console.log("onEventTypeViewed"),
    onEventScheduled: (e) => {
      triggerAppointmentEmail();
    },
    onPageHeightResize: (e) => console.log(e.data.payload.height),
  });


  const triggerAppointmentEmail = () => {
    fetch("https://backend.leafwater.in:8001/appointment/create", {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        serviceName: searchParams.get("service") as string,
        serviceAmount: Number(searchParams.get("price") as string),
        paymentLink: searchParams.get("paymentLink") as string,
        email: searchParams.get("email") as string,
        
      }),
    }).then((response)=>response.json()).then((res)=>{console.log(res)}).catch((error)=>{
      console.log(error);
    });
  };

  return (
    <>
      <InlineWidget
        iframeTitle={`${searchParams.get("service") as string} Appointment`}
        prefill={{
          name: searchParams.get("name") as string,
          email: (searchParams.get("email") as string) || "",
        }}
        url="https://calendly.com/reachleafwater/30min"
      />
    </>
  );
};

export default BookNowPage;
