"use client";
import React from "react";
import ContainerComponent from "../shared/container/ContainerComponent";

const LightInstaWidget = () => {
  return (
    <ContainerComponent maxWidth="xl" showPadding={false} paddingBottom="0px">
      <iframe
        src="//lightwidget.com/widgets/d997072292a15852937381d7e8ee63ca.html"
        scrolling="no"
        allowTransparency={true}
        className="lightwidget-widget"
        style={{
          willChange: "100vw",
          border: 0,
          overflow: "hidden",
          width: "100%",
        }}
      ></iframe>
    </ContainerComponent>
  );
};

export default LightInstaWidget;
