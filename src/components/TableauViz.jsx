import React, { useEffect, useRef } from "react";

const TableauViz = ({ url }) => {
  const containerRef = useRef(null);
  const vizRef = useRef(null);

  useEffect(() => {
    const initViz = () => {
      if (!window.tableau || !containerRef.current) return;
      if (vizRef.current) vizRef.current.dispose();

      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;

      vizRef.current = new window.tableau.Viz(containerRef.current, url, {
        hideTabs: true,
        hideToolbar: true,
        width: width + "px",
        height: height + "px",
      });
    };

    initViz();

    const resizeObserver = new ResizeObserver((entries) => {
      if (vizRef.current && entries[0]) {
        const { width, height } = entries[0].contentRect;
        vizRef.current.setFrameSize(width, height);
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      if (vizRef.current) vizRef.current.dispose();
      resizeObserver.disconnect();
    };
  }, [url]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        minHeight: "600px",
        backgroundColor: "white",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      }}
    />
  );
};

export default TableauViz;
