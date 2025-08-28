"use client";

import React from "react";

export const BentoGrid = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-fr ${className}`}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  title,
  description,
  header,
  icon,
  className = "",
}: {
  title: string;
  description: React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white p-4 flex flex-col ${className}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold text-gray-800">{title}</h4>
          <div className="mt-2 text-sm text-gray-500">{description}</div>
        </div>
        {icon && <div className="ml-4 text-gray-400">{icon}</div>}
      </div>
      {header && <div className="mt-4">{header}</div>}
    </div>
  );
};
