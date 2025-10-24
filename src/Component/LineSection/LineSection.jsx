import React from "react";
import "./LineSection.css";

export const LineSection = ({ title }) => (
  <div class="section-title">
    <div class="line"></div>
    <h3>{title}</h3>
    <div class="line"></div>
  </div>
);
