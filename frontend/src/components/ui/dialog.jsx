import React, { useState } from "react";

// Main Dialog wrapper
export function Dialog({ children, open: controlledOpen, onOpenChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenChange = (value) => {
    setIsOpen(value);
    if (onOpenChange) onOpenChange(value);
  };

  const open = controlledOpen !== undefined ? controlledOpen : isOpen;

  return (
    <>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { open, setOpen: handleOpenChange })
      )}
    </>
  );
}

// Dialog Trigger Button
export function DialogTrigger({ children, setOpen }) {
  return React.cloneElement(children, {
    onClick: () => setOpen(true),
  });
}

// Dialog Content (modal body)
export function DialogContent({ open, setOpen, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 w-full max-w-md relative">
        {children}
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>
      </div>
    </div>
  );
}

// Dialog Header
export function DialogHeader({ children }) {
  return <div className="mb-4">{children}</div>;
}

// Dialog Title
export function DialogTitle({ children }) {
  return <h2 className="text-lg font-semibold">{children}</h2>;
}

// Dialog Description
export function DialogDescription({ children }) {
  return <p className="text-sm text-gray-600 dark:text-gray-400">{children}</p>;
}

// Dialog Footer
export function DialogFooter({ children }) {
  return <div className="mt-4 flex justify-end space-x-2">{children}</div>;
}
