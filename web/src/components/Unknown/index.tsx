import React from "react";

interface UnknownProps {
  component: any;
}

export const Unknown = (props: UnknownProps) => {
  const { component } = props;
  return (
    <div
      className="w-full bg-red-500 text-white p-4 text-base break-words whitespace-pre-wrap"
      key={`div-${component.comp_id}`}
    >
      {JSON.stringify(component, null, 2)}
    </div>
  );
};
