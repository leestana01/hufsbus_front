import React from "react";
import { Tabs, TabButton } from "../BusLocation.styled";

interface TabsProps {
  activeTab: "up" | "down";
  onTabClick: (tab: "up" | "down") => void;
}

const TabsComponent: React.FC<TabsProps> = ({ activeTab, onTabClick }) => {
  return (
    <Tabs>
      <TabButton active={activeTab === "up"} onClick={() => onTabClick("up")}>
        상행
      </TabButton>
      <TabButton active={activeTab === "down"} onClick={() => onTabClick("down")}>
        하행
      </TabButton>
    </Tabs>
  );
};

export default TabsComponent;
