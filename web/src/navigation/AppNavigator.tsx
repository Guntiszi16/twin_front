import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ChatScreen } from "../screens";

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ChatScreen />} />
      </Routes>
    </BrowserRouter>
  );
};
