import React from "react";
import ReactECharts from "echarts-for-react";

const CurrencyChart = ({ history, from, to }) => {
  const option = {
    title: { text: `Histórico: ${from} a ${to}` },
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      data: history.map((item) => item.date)
    },
    yAxis: { type: "value" },
    series: [
      {
        data: history.map((item) => item.value),
        type: "line",
        smooth: true,
        areaStyle: {}
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: "400px" }} />;
};

export default CurrencyChart;
