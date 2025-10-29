import React, { useContext, useEffect, useRef, useState } from "react";
import { AntdIcon } from "../AntdIcon";
import { useExtraInfoTooltip } from "../../providers";
import { ThemeContext } from "../../providers/ThemeProvider";
interface HotelRoomInterface {
  photo: string;
  price: string;
  price_base: string;
  beds: [];
  sleeps: string;
  room_name: string;
  extra_info: any;
}

const fontSizeForStyle1 = 10;
const fontSizeForStyle2 = 12;
const fontSizeForStyle3 = 14;
const fontSizeForStyle4 = 16;
const fontSizeForStyle5 = 18;
const fontSizeForStyle6 = 20;

export const HotelRoom = ({ component }: { component: any }) => {
  const { theme, fontScale } = useContext(ThemeContext);
  const ref = useRef(null);
  const { openExtraInfo } = useExtraInfoTooltip();
  const iconColor = "#888888";
  const args: HotelRoomInterface = component.args;
  const bedstr = args.beds.join();
  const uiArgs = component.ui_args ?? {}
  const onIconClicked = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (ref) {
      openExtraInfo(args.extra_info, ref.current.getBoundingClientRect());
    }
  };

  return (
    <div className="p-[5px] font-calibri min-w-max" style={uiArgs}>
      <div className="flex gap-[10px]">
        <div className="w-[120px] h-[90px] flex items-center justify-center overflow-hidden">
          <img src={args.photo} />
        </div>

        <div className="flex-grow">
          <div className="flex gap-[5px] justify-between">
            <div
              className="relative cursor-pointer"
              ref={ref}
              onClick={onIconClicked}
              style={{ color: iconColor }}
            >
              <AntdIcon type={`InfoCircle`} style={{ fontSize: fontSizeForStyle6 * fontScale }}/>
            </div>

            <div>
              <div
                className="text-right font-medium"
                style={{ color: theme.colors.textPrimary, fontSize: fontSizeForStyle3 * fontScale }}
              >
                {args.price || ""}
              </div>
              <div
                className=" text-right"
                style={{ color: theme.colors.textSecondary, fontSize: fontSizeForStyle1 * fontScale  }}
              >
                {args.price_base || ""}
              </div>
            </div>
          </div>
          <div>
            <div
              style={{ color: theme.colors.textPrimary,  fontSize: fontSizeForStyle4 * fontScale  }}
            >
              {bedstr || ""}
            </div>
            <div
              style={{ color: theme.colors.textSecondary, fontSize: fontSizeForStyle2 * fontScale  }}
            >
              {args.sleeps || ""}
            </div>
          </div>
        </div>
      </div>

      <div
        className="font-medium leading-[20px] max-w-[250px]"
        style={{ color: theme.colors.textPrimary,  fontSize: fontSizeForStyle5 * fontScale  }}
      >
        {args.room_name}
      </div>
    </div>
  );
};
