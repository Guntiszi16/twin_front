import React, { useContext } from "react";
import { ThemeContext } from "../../providers";


const fontSizeForStyle2 = 10;
export const ExtraInfo = ({ info }: { info: any }) => {
  const { theme, fontScale } = useContext(ThemeContext);

  if (!info) return <></>;
  const keys = Object.keys(info);

  return (
    <div
      className="grid grid-cols-2 p-[10px]"
      style={{ backgroundColor: theme.isDark ? "#444c48" : "white", width: 250 + (250 * (fontScale - 1)) }}
    >
      {keys.map((idxstr, index) => {
        return (
          <div key={`${idxstr}_${index}`}>
            <div className="font-bold max-w-[320px] truncate">{idxstr}</div>
            {info[idxstr] instanceof Array &&
              info[idxstr].map((feature, index) => {
                return (
                  <div
                    key={index}
                    className="truncate"
                    style={{ fontSize: fontSizeForStyle2 * fontScale }}
                  >
                    {`✓ ${feature}`}
                  </div>
                );
              })}
          </div>
        );
      })}
    </div>
  );
};
