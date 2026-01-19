import React, { useState, createContext, useContext } from "react";

const TabsContext = createContext();

export function Tabs({ children, defaultValue, value, onValueChange }) {
  const [internalValue, setInternalValue] = useState(defaultValue || "");

  // Compute active tab: controlled or internal
  const activeTab = value !== undefined ? value : internalValue;

  const setActiveTab = (val) => {
    setInternalValue(val);       // updates internal state if uncontrolled
    if (onValueChange) onValueChange(val); // always call callback
  };

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className="w-full">{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children }) {
  return <div className="flex border-b border-gray-200 dark:border-gray-700">{children}</div>;
}

export function TabsTrigger({ value, children }) {
  const { activeTab, setActiveTab } = useContext(TabsContext);
  const isActive = activeTab === value;

  return (
    <button
      className={`px-4 py-2 -mb-px font-medium text-sm rounded-t-md transition-colors ${
        isActive
          ? "border-b-2 border-blue-600 text-blue-600 dark:text-blue-400"
          : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
      }`}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children }) {
  const { activeTab } = useContext(TabsContext);
  return activeTab === value ? <div className="p-4">{children}</div> : null;
}
